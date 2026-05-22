import BACKEND_URL from "./config";

const BASE = BACKEND_URL;

export async function authFetch(url, options = {}) {
  // Allow passing absolute urls (like from BACKEND_URL) or relative ones
  const fullUrl = url.startsWith('http') ? url : BASE + url;

  // Prepare headers, ensuring default Content-Type is JSON and auth-token is automatically attached
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = localStorage.getItem("token");
  if (token) {
    headers["auth-token"] = token;
  }

  const fetchOptions = {
    ...options,
    headers,
    credentials: "include",
  };

  let res = await fetch(fullUrl, fetchOptions);

  if (res.status === 401) {
    // Try to get a new access token silently
    const refresh = await fetch(`${BASE}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    if (refresh.ok) {
      const { authtoken } = await refresh.json();
      localStorage.setItem("token", authtoken);

      // Retry the original request with new token
      res = await fetch(fullUrl, {
        ...fetchOptions,
        headers: {
          ...headers,
          "auth-token": authtoken,
        },
      });
    } else {
      // Refresh also failed — force logout
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  }
  return res;
}

