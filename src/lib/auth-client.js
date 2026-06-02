const STORAGE_KEY = "digihub-user";

export function saveAuthUser(user) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function getAuthUser() {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearAuthUser() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export function buildUserProfile({ name, email, phone }) {
  return {
    name: name || email?.split("@")[0] || "Digihub User",
    email: email || "",
    phone: phone || "",
    role: "Workspace Admin",
  };
}
