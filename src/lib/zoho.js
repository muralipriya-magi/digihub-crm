const tokenCache = {
  accessToken: null,
  expiresAt: 0,
};

function getEnv(name, fallback = "") {
  return process.env[name] || fallback;
}

function readJsonSafely(payload) {
  if (!payload) {
    return {};
  }

  try {
    return JSON.parse(payload);
  } catch {
    return { raw: payload };
  }
}

function buildUrl(base, pathname, query) {
  const url = new URL(pathname, base);

  Object.entries(query || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

function getZohoErrorMessage(response, data) {
  return (
    data.error_description ||
    data.error ||
    data.message ||
    data.details?.message ||
    `Zoho request failed with status ${response.status}`
  );
}

function validateZohoConfig() {
  const required = [
    "ZOHO_OWNER_NAME",
    "ZOHO_APP_NAME",
    "ZOHO_FORM_NAME",
  ];

  const missing = required.filter((name) => !process.env[name]);

  if (missing.length) {
    throw new Error(
      `Missing required Zoho environment variables: ${missing.join(", ")}`
    );
  }
}

function validateZohoAuthConfig() {
  if (process.env.ZOHO_ACCESS_TOKEN) {
    return;
  }

  const authRequired = ["ZOHO_REFRESH_TOKEN", "ZOHO_CLIENT_ID", "ZOHO_CLIENT_SECRET"];
  const missing = authRequired.filter((name) => !process.env[name]);

  if (missing.length) {
    throw new Error(
      "Zoho token setup is incomplete. Provide ZOHO_ACCESS_TOKEN or ZOHO_REFRESH_TOKEN with ZOHO_CLIENT_ID and ZOHO_CLIENT_SECRET."
    );
  }
}

async function requestZohoToken(params) {
  const accountsUrl = getEnv("ZOHO_ACCOUNTS_URL", "https://accounts.zoho.in");
  const response = await fetch(`${accountsUrl}/oauth/v2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(params),
    cache: "no-store",
  });

  const text = await response.text();
  const data = readJsonSafely(text);

  if (!response.ok || data.error) {
    throw new Error(getZohoErrorMessage(response, data));
  }

  return data;
}

export function getZohoConfig() {
  validateZohoConfig();

  return {
    baseUrl: getEnv("ZOHO_BASE_URL", "https://www.zohoapis.in"),
    accountsUrl: getEnv("ZOHO_ACCOUNTS_URL", "https://accounts.zoho.in"),
    ownerName: getEnv("ZOHO_OWNER_NAME"),
    appName: getEnv("ZOHO_APP_NAME"),
    formName: getEnv("ZOHO_FORM_NAME", "Leads"),
    reportName: getEnv(
      "ZOHO_REPORT_NAME",
      `All_${getEnv("ZOHO_FORM_NAME", "Leads")}`
    ),
  };
}

export async function getZohoAccessToken() {
  if (tokenCache.accessToken && tokenCache.expiresAt > Date.now() + 60_000) {
    return tokenCache.accessToken;
  }

  if (process.env.ZOHO_ACCESS_TOKEN) {
    tokenCache.accessToken = process.env.ZOHO_ACCESS_TOKEN;
    tokenCache.expiresAt = Date.now() + 60_000;
    return tokenCache.accessToken;
  }

  validateZohoConfig();
  validateZohoAuthConfig();

  const clientId = getEnv("ZOHO_CLIENT_ID");
  const clientSecret = getEnv("ZOHO_CLIENT_SECRET");
  const tokenData = await requestZohoToken({
    refresh_token: getEnv("ZOHO_REFRESH_TOKEN"),
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "refresh_token",
  });

  tokenCache.accessToken = tokenData.access_token;
  tokenCache.expiresAt =
    Date.now() + Number(tokenData.expires_in || 3600) * 1000;

  return tokenCache.accessToken;
}

export async function zohoRequest(pathname, options = {}) {
  const { method = "GET", query = {}, body, headers = {} } = options;
  const { baseUrl } = getZohoConfig();
  const accessToken = await getZohoAccessToken();
  const url = buildUrl(baseUrl, pathname, query);

  const response = await fetch(url.toString(), {
    method,
    headers: {
      Authorization: `Zoho-oauthtoken ${accessToken}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const text = await response.text();
  const data = readJsonSafely(text);

  if (!response.ok || data.code >= 3000 || data.error) {
    throw new Error(getZohoErrorMessage(response, data));
  }

  return data;
}

export async function zohoCreatorRequest(pathname, options = {}) {
  return zohoRequest(pathname, options);
}
