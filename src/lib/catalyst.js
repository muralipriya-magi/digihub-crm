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

function resolveCatalystFunctionUrl(functionName) {
  const byName =
    process.env[`ZOHO_CATALYST_${functionName.toUpperCase()}_URL`] || "";

  if (byName) {
    return byName;
  }

  const base = process.env.ZOHO_CATALYST_FUNCTIONS_BASE_URL || "";

  if (!base) {
    return "";
  }

  return `${base.replace(/\/$/, "")}/${functionName}`;
}

export function getCatalystConfig() {
  return {
    projectId: process.env.ZOHO_CATALYST_PROJECT_ID || "",
    environment: process.env.ZOHO_CATALYST_ENVIRONMENT || "Development",
    apiKey: process.env.ZOHO_CATALYST_API_KEY || "",
    functionsBaseUrl: process.env.ZOHO_CATALYST_FUNCTIONS_BASE_URL || "",
  };
}

export function hasCatalystFunction(functionName) {
  return Boolean(resolveCatalystFunctionUrl(functionName));
}

export async function invokeCatalystFunction(functionName, payload = {}) {
  const config = getCatalystConfig();
  const functionUrl = resolveCatalystFunctionUrl(functionName);

  if (!functionUrl) {
    throw new Error(
      `Catalyst function URL is not configured for "${functionName}".`
    );
  }

  const response = await fetch(functionUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(config.apiKey ? { "x-zc-project-key": config.apiKey } : {}),
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const text = await response.text();
  const data = readJsonSafely(text);

  if (!response.ok) {
    throw new Error(
      data.message ||
        data.error ||
        `Catalyst function "${functionName}" failed with status ${response.status}`
    );
  }

  return data;
}
