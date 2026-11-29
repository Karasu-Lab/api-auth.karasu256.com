export function rewriteLegacyApiPath(pathname: string): string | null {
  if (pathname === '/api/version') return null;
  if (pathname === '/api/auth' || pathname.startsWith('/api/auth/')) return null;
  if (pathname === '/api/v1' || pathname.startsWith('/api/v1/')) return null;
  if (pathname === '/api') return '/api/v1';
  if (pathname.startsWith('/api/')) return `/api/v1/${pathname.slice('/api/'.length)}`;
  return null;
}

export function rewriteLegacyApiRequest(request: Request): Request {
  const url = new URL(request.url);
  const rewritten = rewriteLegacyApiPath(url.pathname);
  if (rewritten === null) return request;
  url.pathname = rewritten;
  return new Request(url, request);
}
