(() => {
  'use strict';
  const script = document.currentScript;
  const base = new URL('.', script.src);
  const supported = key => /^(?:quantum-gravity-(?:undergraduate-completed-v1|completed-terms-v1|(?:undergraduate-)?diagnostic-v1-\d+)|phynxt-(?:electives-completed-v1|weekly-completed-v[12]-(?:undergraduate|graduate)-\d+|elective-weeks-v1-[\w-]+|(?:diagnostic|test-out)-draft-v1-[\w-]+))$/.test(key);
  const isList = key => key.includes('completed') || key.includes('elective-weeks');
  let client, user = null, values = {}, pending = {}, ready = false, generation = 0;
  let loading = false, saving = false, timer, failure = '', storageFailure = false;
  const cacheKey = id => 'phynxt-student-cache-v1:' + id;
  const banner = document.createElement('aside');
  banner.className = 'student-sync wrap';
  banner.setAttribute('aria-label', 'Student progress saving');
  const message = document.createElement('span');
  message.setAttribute('role', 'status');
  const account = document.createElement('a');
  account.href = new URL('account.html', base).href;
  account.textContent = 'Student account';
  const retry = document.createElement('button');
  retry.type = 'button'; retry.textContent = 'Sync now';
  const importButton = document.createElement('button');
  importButton.type = 'button'; importButton.textContent = 'Import guest progress and drafts';
  banner.append(message, account, retry, importButton);
  (document.querySelector('header') || document.body.firstElementChild)?.after(banner);
  let locked = [];
  function lock() {
    for (const element of document.querySelectorAll('input[type="checkbox"], textarea:not([readonly])')) {
      if (!element.disabled) { element.disabled = true; locked.push(element); }
    }
  }
  function unlock() { locked.forEach(element => { element.disabled = false; }); locked = []; }
  function guestEntries() {
    const result = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (supported(key)) result[key] = localStorage.getItem(key);
    }
    return result;
  }
  function notify() {
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('phynxt-state'));
  }
  function render() {
    const dirty = Object.keys(pending).length > 0;
    message.textContent = !ready ? 'Loading your saved progress…' : !user
      ? (failure || 'Guest mode: progress stays in this browser. Sign in to save across devices.')
      : failure ? failure : saving ? 'Saving to your account…' : loading ? 'Refreshing your account…'
      : dirty ? 'Changes saved on this device; waiting to sync.' : 'Progress and drafts saved to your account.';
    retry.hidden = !user;
    retry.disabled = loading || saving;
    importButton.hidden = true;
    if (user && ready) {
      try { importButton.hidden = Object.keys(guestEntries()).length === 0; } catch { /* storage unavailable */ }
    }
    importButton.disabled = loading || saving;
  }
  function persist() {
    localStorage.setItem(cacheKey(user.id), JSON.stringify({values, pending}));
    storageFailure = false;
  }
  const store = {
    getItem(key) {
      if (!supported(key)) throw new Error('Unsupported student state key');
      if (!ready) return null;
      return user ? values[key] ?? null : localStorage.getItem(key);
    },
    setItem(key, value) {
      if (!ready || !supported(key) || typeof value !== 'string' || new TextEncoder().encode(value).length > 150000) {
        throw new Error('Student state is unavailable or too large');
      }
      if (!user) { localStorage.setItem(key, value); return; }
      const oldValues = values, oldPending = pending;
      values = {...values, [key]: value}; pending = {...pending, [key]: value};
      try { persist(); } catch (error) {
        values = oldValues; pending = oldPending; storageFailure = true;
        failure = 'This change could not be saved on this device. Free browser storage and try again.';
        render(); throw error;
      }
      render(); clearTimeout(timer); timer = setTimeout(flush, 700);
    },
    get signedIn() { return Boolean(user); },
    get ready() { return ready; },
  };
  window.phynxtStore = store;
  function cloudError(error) {
    return error?.code === 'PGRST205' || error?.code === '42P01'
      ? 'Account storage is not set up yet. Changes are saved on this device; try Sync now after setup.'
      : 'Cloud sync is unavailable. Changes are saved on this device; use Sync now to retry.';
  }
  async function flush() {
    if (!ready || !user || !client || loading || saving) return;
    const id = user.id, version = generation;
    saving = true; failure = ''; render();
    try {
      for (const [key, value] of Object.entries({...pending})) {
        if (version !== generation || user?.id !== id) return;
        const {error} = await client.from('student_state').upsert({user_id: id, key, value}, {onConflict: 'user_id,key'});
        if (version !== generation) return;
        if (error) throw error;
        if (pending[key] === value) delete pending[key];
        try { persist(); } catch { storageFailure = true; }
      }
      if (version === generation) failure = storageFailure ? 'Saved to your account. Browser cache could not be updated.' : '';
    } catch (error) {
      if (version === generation) failure = cloudError(error);
    } finally {
      if (version === generation) {
        saving = false; render();
        if (!failure && Object.keys(pending).length) timer = setTimeout(flush, 700);
      }
    }
  }
  async function refresh(nextUser = user) {
    const id = nextUser?.id ?? null;
    if (loading && user?.id === id) return;
    const version = ++generation;
    clearTimeout(timer); lock(); loading = true; saving = false; ready = false; failure = '';
    user = nextUser; values = {}; pending = {}; render();
    if (user) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey(id)) || '{}');
        for (const [key, value] of Object.entries(cached.values || {})) if (supported(key) && typeof value === 'string') values[key] = value;
        for (const [key, value] of Object.entries(cached.pending || {})) if (supported(key) && typeof value === 'string') pending[key] = value;
      } catch { storageFailure = true; }
      try {
        const cloud = {};
        for (let offset = 0; ; offset += 500) {
          const {data, error} = await client.from('student_state').select('key,value').eq('user_id', id).order('key').range(offset, offset + 499);
          if (version !== generation) return;
          if (error) throw error;
          for (const row of data) if (supported(row.key)) cloud[row.key] = row.value;
          if (data.length < 500) break;
        }
        values = {...cloud, ...pending};
        try { persist(); } catch { storageFailure = true; }
      } catch (error) {
        if (version !== generation) return;
        failure = cloudError(error);
      }
    }
    if (version !== generation) return;
    ready = true; loading = false; unlock(); render(); notify();
    if (!failure) await flush();
  }
  retry.addEventListener('click', () => refresh());
  importButton.addEventListener('click', async () => {
    try {
      for (const [key, guestValue] of Object.entries(guestEntries())) {
        const current = store.getItem(key);
        if (isList(key)) {
          const local = JSON.parse(guestValue), remote = JSON.parse(current || '[]');
          if (Array.isArray(local) && Array.isArray(remote)) store.setItem(key, JSON.stringify([...new Set([...remote, ...local])]));
        } else if (!current && guestValue) store.setItem(key, guestValue);
      }
      notify(); await flush();
    } catch { failure = 'Import could not finish. Your guest data is still in this browser.'; render(); }
  });
  window.addEventListener('online', () => refresh());
  window.addEventListener('focus', () => { if (ready && !loading && !saving) refresh(); });
  window.addEventListener('storage', event => {
    if (event.key && (event.key === cacheKey(user?.id) || (!user && supported(event.key)))) refresh();
  });
  lock(); render();
  window.phynxtClientPromise = (async () => {
    const response = await fetch(new URL('account-config.json', base), {cache:'no-store'});
    if (!response.ok) throw new Error('Account configuration unavailable');
    const {url, publishableKey} = await response.json();
    const endpoint = new URL(url);
    if (endpoint.protocol !== 'https:' || endpoint.pathname !== '/' || endpoint.search || endpoint.hash || endpoint.username || endpoint.password || !/^sb_publishable_[\w-]+$/.test(publishableKey)) throw new Error('Invalid account configuration');
    return window.supabase.createClient(endpoint.origin, publishableKey, {auth:{flowType:'pkce', detectSessionInUrl:false}});
  })();
  (async () => {
    try {
      client = await window.phynxtClientPromise;
      const {data, error} = await client.auth.getSession();
      if (error) throw error;
      await refresh(data.session?.user ?? null);
      client.auth.onAuthStateChange((_event, session) => {
        if ((session?.user.id ?? null) !== (user?.id ?? null)) {
          // Defer SDK requests until the auth callback releases its lock.
          setTimeout(() => refresh(session?.user ?? null), 0);
        }
      });
    } catch {
      user = null; ready = true; loading = false; unlock();
      failure = 'Accounts are unavailable. Guest progress stays in this browser.'; render(); notify();
    }
  })();
})();
