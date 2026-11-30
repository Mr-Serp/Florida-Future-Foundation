const status = document.querySelector('#account-status');
const accessPanel = document.querySelector('#access-panel');
const recoveryPanel = document.querySelector('#recovery-panel');
const sessionPanel = document.querySelector('#session-panel');
const accessForm = document.querySelector('#access-form');
const recoveryForm = document.querySelector('#recovery-form');
const username = document.querySelector('#account-username');
const email = document.querySelector('#account-email');
const password = document.querySelector('#account-password');
const newPassword = document.querySelector('#new-password');
const passwordField = document.querySelector('#password-field');
const submit = document.querySelector('#access-submit');
const modes = [...document.querySelectorAll('[data-mode]')];
const signOut = document.querySelector('#sign-out');
const callbackUrl = new URL('account.html', location.href).href;

const actions = {
  signin: ['Sign in', 'Sign in'],
  signup: ['Create an account', 'Create account'],
  request: ['Reset your password', 'Send reset link'],
};

let mode = 'signin';
let busy = false;

function showPanel(panel) {
  for (const candidate of [accessPanel, recoveryPanel, sessionPanel]) {
    candidate.hidden = candidate !== panel;
  }
}

function selectMode(next, message = '') {
  mode = next;
  const [title, action] = actions[next];
  document.querySelector('#access-title').textContent = title;
  submit.textContent = action;
  username.disabled = next === 'request';
  username.required = !username.disabled;
  document.querySelector('#username-field').hidden = username.disabled;
  email.disabled = next === 'signin';
  email.required = !email.disabled;
  document.querySelector('#email-field').hidden = email.disabled;
  passwordField.hidden = next === 'request';
  password.disabled = next === 'request';
  password.required = next !== 'request';
  password.minLength = next === 'signup' ? 12 : 0;
  password.autocomplete = next === 'signup' ? 'new-password' : 'current-password';
  password.value = '';
  for (const button of modes) button.hidden = button.dataset.mode === next;
  showPanel(accessPanel);
  status.textContent = message || (next === 'signup' ? 'Choose a password with at least 12 characters.' : '');
}

function showUser(user) {
  document.querySelector('#session-email').textContent = user.email ?? '';
  showPanel(sessionPanel);
  status.textContent = '';
}

async function perform(button, operation, fallback) {
  if (busy) return;
  busy = true;
  button.disabled = true;
  for (const option of modes) option.disabled = true;
  status.textContent = 'Working…';
  try {
    await operation();
  } catch {
    status.textContent = fallback;
  } finally {
    busy = false;
    button.disabled = false;
    for (const option of modes) option.disabled = false;
  }
}

async function initializeAccount() {
  const params = new URLSearchParams(location.search);
  const code = params.get('code');
  const callbackFailed = params.has('error') || params.has('error_code') || params.has('error_description');
  let client, auth;
  try {
    client = await window.phynxtClientPromise;
    ({auth} = client);
  } catch {
    history.replaceState(null, '', callbackUrl);
    status.textContent = 'Student accounts are not available yet.';
    return;
  }

  for (const button of modes) {
    button.addEventListener('click', () => {
      selectMode(button.dataset.mode);
      (username.disabled ? email : username).focus();
    });
  }

  auth.onAuthStateChange(event => {
    if (event === 'SIGNED_OUT' && !busy) selectMode('signin', 'You’re signed out.');
  });

  accessForm.addEventListener('submit', event => {
    event.preventDefault();
    if (busy) return;
    const address = email.value.trim().toLowerCase();
    const name = username.value.trim().toLowerCase();
    const secret = password.value;
    password.value = '';
    void perform(submit, async () => {
      if (mode === 'request') {
        const {error} = await auth.resetPasswordForEmail(address, {redirectTo: callbackUrl});
        if (error && error.status !== 429 && error.code !== 'user_not_found') throw error;
        status.textContent = 'If an account exists, look for a reset link. Open it in this browser.';
      } else if (mode === 'signup') {
        const {data, error} = await auth.signUp({
          email: address,
          password: secret,
          options: {emailRedirectTo: callbackUrl, data: {username: name}},
        });
        if (error) {
          status.textContent = error.code === 'weak_password'
            ? 'Use a stronger password and try again.'
            : 'Could not create an account. Choose another username or use password reset for an existing account.';
        } else if (data.session && data.user) {
          showUser(data.user);
        } else {
          selectMode('signin', 'If this address is available, look for a confirmation link. Open it in this browser.');
        }
      } else {
        const endpoint = new URL('/functions/v1/username-sign-in', client.supabaseUrl);
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({username: name, password: secret}),
        });
        const result = await response.json();
        if (!response.ok) {
          status.textContent = result.error || 'Could not sign in.';
          return;
        }
        const {data, error} = await auth.setSession({
          access_token: result.access_token,
          refresh_token: result.refresh_token,
        });
        if (error || !data.user) throw error ?? new Error('Session unavailable.');
        showUser(data.user);
      }
    }, 'Could not complete the request. Try again later.');
  });

  recoveryForm.addEventListener('submit', event => {
    event.preventDefault();
    if (busy) return;
    const secret = newPassword.value;
    newPassword.value = '';
    void perform(recoveryForm.querySelector('button'), async () => {
      const {data, error} = await auth.updateUser({password: secret});
      if (error || !data.user) {
        status.textContent = 'Could not update your password. Try a stronger password or request a new reset link.';
        return;
      }
      showUser(data.user);
      status.textContent = 'Password updated.';
    }, 'Could not update your password. Try again.');
  });

  signOut.addEventListener('click', () => {
    void perform(signOut, async () => {
      const {error} = await auth.signOut({scope: 'local'});
      if (error) throw error;
      selectMode('signin', 'You’re signed out.');
    }, 'Could not sign out. Try again.');
  });

  if (code || callbackFailed || location.hash) {
    try {
      if (!code || callbackFailed) throw new Error('Invalid sign-in link.');
      const {data, error} = await auth.exchangeCodeForSession(code);
      if (error || !data.user) throw error ?? new Error('Session unavailable.');
      if (data.redirectType === 'recovery') {
        showPanel(recoveryPanel);
        status.textContent = 'Choose a new password for your account.';
        newPassword.focus();
      } else {
        showUser(data.user);
      }
    } catch {
      selectMode('signin', 'This link is invalid or expired. Use the same browser or request a new link.');
    } finally {
      history.replaceState(null, '', callbackUrl);
    }
    return;
  }

  try {
    const {data, error} = await auth.getUser();
    if (data.user) showUser(data.user);
    else selectMode('signin', error && error.name !== 'AuthSessionMissingError'
      ? 'Could not verify your session. Try signing in again.'
      : '');
  } catch {
    selectMode('signin', 'Could not verify your session. Try signing in again.');
  }
}

void initializeAccount();
