import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Correction : le nom de la fonction doit être 'proxy'
export function proxy(request: NextRequest) {
  const token = request.cookies.get('whaazz_token')?.value;
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  if ((pathname === '/auth/login' || pathname === '/auth/register') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}
``
export const config = {
  matcher: ['/dashboard/:path*', '/auth/login', '/auth/register'],
};
