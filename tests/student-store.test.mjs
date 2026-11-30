import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source = readFileSync(new URL('../dist/student-store.js', import.meta.url), 'utf8');
const progressKey = 'phynxt-elective-weeks-v1-real-analysis-i';
const draftKey = 'phynxt-diagnostic-draft-v1-real-analysis-i';
class Element extends EventTarget {
  children = []; hidden = false; disabled = false; textContent = '';
  setAttribute() {} append(...children) { this.children.push(...children); }
  after(element) { this.afterElement = element; }
  click() { this.dispatchEvent(new Event('click')); }
}
const settle = async () => { for (let i = 0; i < 15; i++) await new Promise(resolve => setImmediate(resolve)); };
function browser({id = 'alice', database = new Map(), disk = new Map()} = {}) {
  const window = new EventTarget(), timers = new Map(), writes = [];
  let timerId = 0, callback, fail = false, quota = false, gate = null;
  const localStorage = {
    get length() { return disk.size; }, key(i) { return [...disk.keys()][i]; },
    getItem(key) { return disk.get(key) ?? null; },
    setItem(key, value) { if (quota) throw new Error('quota'); disk.set(key, String(value)); },
  };
  const header = new Element();
  const document = {
    currentScript: {src:'https://mr-serp.github.io/Florida-Future-Foundation/student-store.js'},
    createElement: () => new Element(), querySelector: () => header,
    querySelectorAll: () => [], body: {firstElementChild:header},
  };
  const client = {
    auth: {
      getSession: async () => ({data:{session:id ? {user:{id}} : null}, error:null}),
      onAuthStateChange(fn) { callback = fn; },
    },
    from(table) {
      assert.equal(table, 'student_state');
      return {
        select() { return {eq(_column, owner) { return {order() { return {range:async () => {
          if (gate) await gate;
          return fail ? {error:{code:'PGRST205'}} : {data:[...database.values()].filter(row => row.user_id === owner), error:null};
        }}; }}; }}; },
        async upsert(row, options) {
          assert.equal(options.onConflict, 'user_id,key');
          writes.push({...row});
          if (fail) return {error:{code:'PGRST205'}};
          database.set(row.user_id + ':' + row.key, {...row}); return {error:null};
        },
      };
    },
  };
  window.supabase = {createClient: () => client};
  vm.runInNewContext(source, {
    window, document, localStorage, URL, Event, TextEncoder,
    fetch: async () => ({ok:true,json:async () => ({url:'https://example.supabase.co',publishableKey:'sb_publishable_test'})}),
    setTimeout(fn, delay) { const n = ++timerId; timers.set(n, {fn, delay}); return n; },
    clearTimeout(n) { timers.delete(n); },
  });
  return {
    window, disk, database, writes, store:window.phynxtStore,
    get banner() { return header.afterElement; },
    fail(value) { fail = value; }, quota(value) { quota = value; }, gate(value) { gate = value; },
    async tick(delay) { for (const [n, timer] of [...timers]) if (timer.delay === delay) { timers.delete(n); await timer.fn(); } await settle(); },
    async switchUser(owner) { callback('SIGNED_IN', owner ? {user:{id:owner}} : null); await this.tick(0); },
  };
}

test('saves remotely and restores progress and drafts in a separate browser', async () => {
  const first = browser(); await settle();
  first.store.setItem(progressKey, '[1,2]'); first.store.setItem(draftKey, 'My derivation');
  await first.tick(700);
  const second = browser({database:first.database}); await settle();
  assert.equal(second.store.getItem(progressKey), '[1,2]');
  assert.equal(second.store.getItem(draftKey), 'My derivation');
  assert.match(first.banner.children[0].textContent, /saved to your account/);
});

test('isolates account caches and guest records on account switches', async () => {
  const app = browser(); await settle();
  app.disk.set(progressKey, '[9]');
  app.store.setItem(progressKey, '[1]'); await app.tick(700);
  await app.switchUser('bob'); assert.equal(app.store.getItem(progressKey), null);
  app.store.setItem(progressKey, '[2]'); await app.tick(700);
  await app.switchUser('alice'); assert.equal(app.store.getItem(progressKey), '[1]');
  await app.switchUser(null); assert.equal(app.store.getItem(progressKey), '[9]');
  assert.deepEqual(app.writes.map(row => row.user_id), ['alice','bob']);
});

test('imports only when requested and preserves existing cloud drafts', async () => {
  const app = browser(); app.disk.set(progressKey, '[1,2]'); app.disk.set(draftKey, 'Guest draft');
  app.database.set('alice:' + progressKey, {user_id:'alice',key:progressKey,value:'[3]'});
  app.database.set('alice:' + draftKey, {user_id:'alice',key:draftKey,value:'Cloud draft'});
  await settle(); assert.equal(app.store.getItem(progressKey), '[3]'); assert.equal(app.writes.length, 0);
  app.banner.children[3].click(); await settle(); await app.tick(700);
  assert.equal(app.store.getItem(progressKey), '[3,1,2]');
  assert.equal(app.store.getItem(draftKey), 'Cloud draft');
  assert.equal(app.disk.get(progressKey), '[1,2]');
});

test('retains pending edits across reload and retries after database setup', async () => {
  const app = browser(); await settle(); app.fail(true);
  app.store.setItem(progressKey, '[4]'); await app.tick(700);
  assert.match(app.banner.children[0].textContent, /not set up/);
  assert.equal(app.database.size, 0);
  const reload = browser({database:app.database,disk:app.disk}); await settle();
  assert.equal(reload.database.get('alice:' + progressKey).value, '[4]');
  assert.equal(JSON.parse(reload.disk.get('phynxt-student-cache-v1:alice')).pending[progressKey], undefined);
});

test('does not claim a change was saved if durable local queue fails', async () => {
  const app = browser(); await settle(); app.quota(true);
  assert.throws(() => app.store.setItem(progressKey, '[1]'), /quota/);
  assert.equal(app.store.getItem(progressKey), null);
  assert.match(app.banner.children[0].textContent, /could not be saved/);
  assert.equal(app.writes.length, 0);
});

test('discards a late response for a signed-out account', async () => {
  const app = browser(); await settle();
  let release; app.gate(new Promise(resolve => { release = resolve; }));
  app.banner.children[2].click(); await settle();
  await app.switchUser(null);
  release(); await settle();
  assert.equal(app.store.signedIn, false);
  assert.equal(app.store.getItem(progressKey), null);
  assert.match(app.banner.children[0].textContent, /Guest mode/);
});
