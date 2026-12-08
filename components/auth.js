const USERS_KEY = "secureshop-users";
const SESSION_KEY = "secureshop-session";

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

async function hash(password) {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 0;
  for (const ch of password) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return `fallback-${h}`;
}

export const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export function currentUser() {
  return read(SESSION_KEY, null);
}

export async function signUp({ name, email, password }) {
  const clean = email.trim().toLowerCase();
  if (!validEmail(clean)) throw new Error("That email address does not look right.");
  if (password.length < 6) throw new Error("Use at least 6 characters for the password.");
  const users = read(USERS_KEY, {});
  if (users[clean]) throw new Error("An account with that email already exists on this device. Sign in instead.");
  const account = {
    name: (name || "").trim() || clean.split("@")[0],
    email: clean,
    hash: await hash(password),
    created: new Date().toISOString(),
  };
  users[clean] = account;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  const session = { name: account.name, email: clean };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function signIn({ email, password }) {
  const clean = email.trim().toLowerCase();
  const users = read(USERS_KEY, {});
  const account = users[clean];
  if (!account) throw new Error("No account with that email on this device yet. Create one first.");
  if (account.hash !== (await hash(password))) throw new Error("Wrong password. Try again.");
  const session = { name: account.name, email: clean };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function signOut() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {}
}
