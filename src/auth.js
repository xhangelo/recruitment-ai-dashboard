// Demo-only credential check. These credentials ship in the browser bundle,
// so this is not real security: replace with a server-side login before production.
const ADMIN_EMAIL = 'admin@admin.com';
const ADMIN_PASSWORD = 'admin@123';
const SESSION_KEY = 'xn-portal-admin-session';

export function login(email, password) {
  const ok = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
  if (ok) sessionStorage.setItem(SESSION_KEY, '1');
  return ok;
}

export function isLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === '1';
}
