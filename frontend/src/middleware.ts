import { NextRequest, NextResponse } from 'next/server';
import { COOKIE_NAME, verifySessionToken } from '@/admin/lib/auth';

const PUBLIC_ADMIN_PATHS = [
  '/admin/authentication/sign-in',
  '/admin/authentication/sign-up',
  '/admin/authentication/forget-password',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname.startsWith('/admin');
  const isAdminApi = pathname.startsWith('/api/admin');

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);

  if (isAdminPage && PUBLIC_ADMIN_PATHS.some((p) => pathname.startsWith(p))) {
    if (session && pathname.startsWith('/admin/authentication/sign-in')) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    if (isAdminApi) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const signInUrl = new URL('/admin/authentication/sign-in', request.url);
    if (pathname !== '/admin') {
      signInUrl.searchParams.set('from', pathname);
    }
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
