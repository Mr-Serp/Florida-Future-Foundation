const get = id => document.getElementById('workspace-' + id);
const status = get('status');
const coursePicker = get('course');
const materials = get('materials');
const submissions = get('submissions');
const management = get('management');
const empty = 'No courses have been assigned to this account.';
let client, role, courses, user, generation = 0;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function box(title) {
  const section = element('article', '', 'box');
  section.append(element('h2', title));
  return section;
}

async function query(request) {
  const {data, error} = await request;
  if (error) throw new Error(error.message);
  return data;
}

async function run(button, action, success) {
  button.disabled = true;
  try {
    await action();
    if (success) status.textContent = success;
  } catch (error) {
    status.textContent = 'Could not complete that action. ' + error.message;
  } finally {
    button.disabled = false;
  }
}

function button(label, action, success) {
  const node = element('button', label, 'quiet');
  node.type = 'button';
  node.addEventListener('click', () => void run(node, action, success));
  return node;
}

function field(label, control, attributes = {}) {
  Object.assign(control, attributes);
  const wrapper = element('label', label);
  wrapper.append(control);
  return wrapper;
}

function form(label, action, success) {
  const node = element('form');
  const submit = element('button', label, 'action');
  submit.type = 'submit';
  node.addEventListener('submit', event => {
    event.preventDefault();
    void run(submit, () => action(new FormData(node), node), success);
  });
  return {node, submit};
}

function options(select, values) {
  select.replaceChildren(...values.map(([value, label]) => {
    const option = element('option', label);
    option.value = value;
    return option;
  }));
}

async function attachment(file, required = false) {
  if (!file?.size) {
    if (required) throw new Error('Choose a PDF.');
    return {};
  }
  if (file.size > 4194304) throw new Error('PDFs must be 4 MiB or smaller.');
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') throw new Error('Choose a valid PDF.');
  return {filename: file.name.slice(0, 180), file_bytes: '\\x' + bytes.toHex()};
}

async function download(table, id) {
  const row = await query(client.from(table).select('filename,file_bytes').eq('id', id).single());
  const bytes = Uint8Array.fromHex(row.file_bytes.slice(2));
  const url = URL.createObjectURL(new Blob([bytes], {type: 'application/octet-stream'}));
  const link = element('a');
  link.href = url;
  link.download = row.filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function pdfInput() {
  return field('PDF attachment (up to 4 MiB)', element('input'), {
    name: 'pdf', type: 'file', accept: '.pdf,application/pdf',
  });
}

function submissionForm(courseCode, assignmentId) {
  const {node, submit} = form('Submit work', async (data, formNode) => {
    const body = data.get('body').trim();
    const file = await attachment(data.get('pdf'));
    if (!body && !file.filename) throw new Error('Enter a response or attach a PDF.');
    await query(client.from('f3_submissions').insert({course_code: courseCode, assignment_id: assignmentId, body, ...file}));
    formNode.reset();
    await loadCourse();
  }, 'Your work was submitted.');
  node.append(field('Your response', element('textarea'), {name: 'body', rows: 3, maxLength: 12000}), pdfInput(), submit);
  return node;
}

function materialCard(item, code) {
  const card = box(item.title);
  card.append(element('p', item.kind === 'assignment' ? 'Assignment' : 'Document'));
  if (role !== 'student') {
    card.append(element('p', {pending: 'Pending departmental approval', published: 'Published', returned: 'Returned'}[item.status], 'note'));
  }
  if (item.body) card.append(element('p', item.body, 'preserve-lines'));
  if (item.filename) card.append(button('Download ' + item.filename, () => download('f3_course_materials', item.id)));
  if (role === 'student' && item.kind === 'assignment') card.append(submissionForm(code, item.id));
  if (role === 'admin') {
    const actions = element('div', '', 'material-actions');
    for (const [next, label] of [['published', 'Approve and publish'], ['returned', 'Return for revision']]) {
      if (item.status !== next) actions.append(button(label, async () => {
        await query(client.from('f3_course_materials').update({status: next}).eq('id', item.id).select('id').single());
        await loadCourse();
      }, next === 'published' ? 'Material published.' : 'Material returned.'));
    }
    actions.append(button('Remove ' + item.kind, async () => {
      const extra = item.kind === 'assignment' ? ' and its submissions' : '';
      if (!confirm('Remove “' + item.title + '”' + extra + '?')) return;
      await query(client.from('f3_course_materials').delete().eq('id', item.id).select('id').single());
      await loadCourse();
      status.textContent = 'Material removed.';
    }));
    card.append(actions);
  }
  return card;
}

function materialForm(code) {
  const card = box(role === 'admin' ? 'Add course material' : 'Submit for departmental approval');
  const kind = element('select');
  kind.name = 'kind';
  options(kind, [['assignment', 'Assignment'], ['document', 'Document']]);
  const {node, submit} = form(role === 'admin' ? 'Publish material' : 'Submit for approval', async (data, formNode) => {
    const file = await attachment(data.get('pdf'), data.get('kind') === 'document');
    await query(client.from('f3_course_materials').insert({
      course_code: code, kind: data.get('kind'), title: data.get('title').trim(),
      body: data.get('body').trim(), status: role === 'admin' ? 'published' : 'pending', ...file,
    }));
    formNode.reset();
    await loadCourse();
  }, role === 'admin' ? 'Material published.' : 'Sent for departmental approval.');
  node.append(field('Type', kind), field('Title', element('input'), {name: 'title', required: true, maxLength: 160}),
    field('Instructions or description', element('textarea'), {name: 'body', rows: 4, maxLength: 12000}), pdfInput(), submit);
  card.append(node);
  return card;
}

function enrollmentPanel(code, members) {
  const card = box('Course access');
  const {node, submit} = form('Grant course access', async data => {
    await query(client.from('f3_course_members').insert({course_code: code, user_id: data.get('user_id').trim()}));
    await loadCourse();
  }, 'Course access granted.');
  node.append(field('Supabase account UUID', element('input'), {
    name: 'user_id', required: true, pattern: '[0-9a-fA-F\\-]{36}',
  }), submit);
  card.append(node);
  for (const {user_id: id} of members) {
    const row = element('p');
    row.append(element('code', id), document.createTextNode(' '),
      button('Revoke access', async () => {
        if (!confirm('Revoke this account’s access to this course?')) return;
        await query(client.from('f3_course_members').delete().eq('course_code', code).eq('user_id', id).select('user_id').single());
        await loadCourse();
        status.textContent = 'Course access revoked.';
      }));
    card.append(row);
  }
  return card;
}

function submissionCards(rows, items) {
  const heading = element('h2', role === 'student' ? 'Your submissions' : 'Student submissions');
  const names = new Map(items.map(item => [item.id, item.title]));
  return [heading, ...rows.map(row => {
    const card = element('article', '', 'box');
    card.append(element('h3', names.get(row.assignment_id) || 'Assignment'),
      element('p', new Date(row.created_at).toLocaleString(), 'note'));
    if (role !== 'student') card.append(element('p', 'Student ID ' + row.student_id, 'note'));
    if (row.body) card.append(element('p', row.body, 'preserve-lines'));
    if (row.filename) card.append(button('Download ' + row.filename, () => download('f3_submissions', row.id)));
    return card;
  })];
}

async function loadCourse() {
  const request = ++generation;
  const code = coursePicker.value;
  materials.replaceChildren();
  submissions.replaceChildren();
  if (!code) return;
  const [items, rows, members] = await Promise.all([
    query(client.from('f3_course_materials').select('id,kind,status,title,body,filename').eq('course_code', code).order('created_at')),
    query(client.from('f3_submissions').select('id,assignment_id,student_id,body,filename,created_at').eq('course_code', code).order('created_at', {ascending: false})),
    role === 'admin' ? query(client.from('f3_course_members').select('user_id').eq('course_code', code)) : [],
  ]);
  if (generation !== request) return;
  if (!items.length) materials.append(element('p', 'No course materials are available yet.'));
  for (const item of items) materials.append(materialCard(item, code));
  if (role !== 'student') materials.append(materialForm(code));
  if (role === 'admin') materials.append(enrollmentPanel(code, members));
  if (rows.length) submissions.append(...submissionCards(rows, items));
}

async function homepageEditor() {
  const result = await query(client.from('f3_site_content').select('slot,body'));
  const saved = new Map(result.map(({slot, body}) => [slot, body]));
  const card = box('Edit homepage content');
  const {node, submit} = form('Save homepage content', async data => {
    const updates = ['home-title', 'home-intro'].map(slot => ({slot, body: data.get(slot).trim()}));
    if (updates.some(({body}) => !body)) throw new Error('Enter a title and introduction.');
    await query(client.from('f3_site_content').upsert(updates));
  }, 'Homepage updated.');
  node.append(
    field('Homepage title', element('input'), {name: 'home-title', value: saved.get('home-title') ?? 'Florida Future Foundation', required: true, maxLength: 60}),
    field('Homepage introduction', element('textarea'), {name: 'home-intro', value: saved.get('home-intro') ?? 'An independent education in physics, engineering, and applied science. Work from first principles and test your ideas against what you can measure.', required: true, maxLength: 600, rows: 5}),
    submit,
  );
  management.append(card);
  card.append(node);
}

async function start() {
  client = await window.phynxtClientPromise;
  const {data, error} = await client.auth.getUser();
  if (!data.user && error?.name !== 'AuthSessionMissingError' && error) throw error;
  user = data.user;
  client.auth.onAuthStateChange((_event, session) => {
    if ((session?.user.id ?? null) !== (user?.id ?? null)) {
      generation++;
      management.replaceChildren();
      get('courses').hidden = true;
      get('role').hidden = true;
      location.reload();
    }
  });
  if (!user) {
    status.textContent = 'Sign in to access your courses.';
    get('sign-in').hidden = false;
    return;
  }
  role = await query(client.rpc('f3_role'));
  if (!['student', 'faculty', 'admin'].includes(role)) throw new Error('This account does not have workspace access.');
  const response = await fetch('course-workspace-catalog.json');
  if (!response.ok) throw new Error('The course catalog could not be loaded.');
  courses = await response.json();
  if (role !== 'admin') {
    const membership = await query(client.from('f3_course_members').select('course_code').eq('user_id', user.id));
    const allowed = new Set(membership.map(row => row.course_code));
    courses = courses.filter(([code]) => allowed.has(code));
  }
  get('role').textContent = {student: 'Student account', faculty: 'Faculty account', admin: 'Admin account'}[role];
  get('role').hidden = false;
  if (role === 'admin') await homepageEditor();
  if (!courses.length) {
    status.textContent = empty;
    return;
  }
  options(coursePicker, courses.map(([code, title]) => [code, code + ' · ' + title]));
  get('courses').hidden = false;
  status.textContent = '';
  await loadCourse();
}

coursePicker.addEventListener('change', () => {
  status.textContent = '';
  void loadCourse().catch(error => { status.textContent = error.message; });
});
void start().catch(error => { status.textContent = 'Workspace unavailable. ' + error.message; });
