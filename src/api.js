const BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

export async function authFetch(url, options = {}) {
  // Allow passing absolute urls (like from BACKEND_URL) or relative ones
  const fullUrl = url.startsWith('http') ? url : BASE + url;

  let res = await fetch(fullUrl, { ...options, credentials: 'include' });

  if (res.status === 401) {
    // Try to get a new access token silently
    const refresh = await fetch(`${BASE}/api/auth/refresh`, { method: 'POST', credentials: 'include' });
    if (refresh.ok) {
      const { authtoken } = await refresh.json();
      localStorage.setItem('token', authtoken);
      
      // Retry the original request with new token
      res = await fetch(fullUrl, {
        ...options,
        credentials: 'include',
        headers: { ...options.headers, 'auth-token': authtoken },
      });
    } else {
      // Refresh also failed — force logout
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  }
  return res;
}
