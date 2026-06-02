const STORAGE_KEY = "digihub_admin_session";
export const ADMIN_EMAIL = "admin@digihub.com";
export const ADMIN_PASSWORD = "123456";

function buildAdminUser() {
  return {
    name: "Digihub Admin",
    email: ADMIN_EMAIL,
    role: "Workspace Admin",
  };
}

export function saveSession(user) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function getSession() {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function isLoggedIn() {
  return Boolean(getSession());
}

export function loginAdmin({ email, password }) {
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    throw new Error("Invalid admin credentials. Use admin@digihub.com / 123456.");
  }

  const user = buildAdminUser();
  saveSession(user);
  return user;
}
