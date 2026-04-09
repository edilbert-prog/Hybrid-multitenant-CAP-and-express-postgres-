let csrfToken = null;

async function getCsrfToken() {
  if (csrfToken) return csrfToken;

  const res = await fetch("/backend/orders", {
    method: "GET",
    headers: {
      "X-CSRF-Token": "Fetch"
    }
  });

  csrfToken = res.headers.get("x-csrf-token");
  return csrfToken;
}

export async function apiFetch(url, options = {}) {
  const method = options.method || "GET";

  if (method !== "GET") {
    const token = await getCsrfToken();

    options.headers = {
      ...(options.headers || {}),
      "X-CSRF-Token": token
    };
  }

  const res = await fetch(url, options);

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  return res.json();
}