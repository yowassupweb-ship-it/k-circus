import { next } from '@vercel/functions';

const BASIC_AUTH_USER = 'cat';
const BASIC_AUTH_PASSWORD = 'cat';

function isAuthorized(header: string | null): boolean {
  if (!header?.startsWith('Basic ')) return false;
  try {
    return atob(header.slice(6)) === `${BASIC_AUTH_USER}:${BASIC_AUTH_PASSWORD}`;
  } catch {
    return false;
  }
}

export default function middleware(request: Request) {
  if (isAuthorized(request.headers.get('authorization'))) {
    return next();
  }
  return new Response('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Kuklachev preview"',
      'Cache-Control': 'no-store',
    },
  });
}
