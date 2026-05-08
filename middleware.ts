import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // On récupère le token (ici on vérifie dans les cookies car le middleware 
  // Next.js côté serveur n'a pas accès au localStorage)
  const token = request.cookies.get('whaazz_token')?.value;
  const { pathname } = request.nextUrl;

  // 1. Si l'utilisateur est sur une page du dashboard sans token
  if (pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // 2. Si l'utilisateur est déjà connecté et tente d'aller sur login/register
  if ((pathname === '/auth/login' || pathname === '/auth/register') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// On définit sur quelles routes le middleware doit s'exécuter
export const config = {
  matcher: ['/dashboard/:path*', '/auth/login', '/auth/register'],
};