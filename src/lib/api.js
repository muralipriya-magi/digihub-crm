export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

async function parseJson(response) {
  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (!response.ok) {
    throw new ApiError(
      data?.error || data?.message || response.statusText || "Request failed.",
      response.status,
      data
    );
  }

  return data;
}

export async function getApi(path, options = {}) {
  const response = await fetch(path, {
    method: "GET",
    cache: options.cache ?? "no-store",
    signal: options.signal,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  return parseJson(response);
}

export async function postApi(path, body, options = {}) {
  const response = await fetch(path, {
    method: "POST",
    cache: options.cache ?? "no-store",
    signal: options.signal,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: JSON.stringify(body),
  });

  return parseJson(response);
}
