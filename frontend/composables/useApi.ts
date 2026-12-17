export function useApi() {
  const config = useRuntimeConfig();

  const request = async <T = any>(endpoint: string, options: RequestInit = {}): Promise<T> => {
    // If endpoint starts with /, prefix with nitro proxy or base
    const url = endpoint.startsWith('http')
      ? endpoint
      : endpoint.startsWith('/api')
      ? endpoint
      : `/api${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

    const headers = new Headers(options.headers || {});
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }

    // Attach portal-scoped token from localStorage if available (supports cookie-less / serverless proxies)
    if (typeof window !== 'undefined') {
      try {
        const isStaffPortal = window.location.pathname.startsWith('/staff');
        const token = isStaffPortal
          ? localStorage.getItem('burgundy_staff_token') || localStorage.getItem('burgundy_admin_token')
          : localStorage.getItem('burgundy_admin_token');
        if (token && !headers.has('Authorization')) {
          headers.set('Authorization', `Bearer ${token}`);
          headers.set('X-Admin-Token', token);
        }
      } catch {}
    }

    const response = await fetch(url, {
      cache: 'no-store',
      ...options,
      headers,
      credentials: 'include', // Ensures HTTP-only session cookies are sent
    });

    const text = await response.text();
    let data: any = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { message: text || `HTTP ${response.status}: ${response.statusText}` };
    }

    if (!response.ok) {
      const err: any = new Error(
        data.message || data.error || data.statusMessage || `HTTP ${response.status}: ${response.statusText}`
      );
      err.statusCode = response.status;
      throw err;
    }

    return data as T;
  };

  return { request };
}
