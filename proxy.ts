import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Règle de correspondance entre les URLs et les modules obligatoires
const MODULE_ROUTES_RESTRICTIONS = [
  { path: '/dashboard/products', requiredModule: 'salling_product' },
  { path: '/dashboard/orders', requiredModule: 'salling_product' },
  { path: '/dashboard/solde', requiredModule: 'salling_product' },
  { path: '/dashboard/event', requiredModule: 'booking_management' },
  { path: '/dashboard/booking', requiredModule: 'booking_management' },
];

// Payload du JWT, ou null s'il est illisible ou expiré (la signature est vérifiée par l'API)
function readToken(token: string): { modules?: string[] } | null {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const payload = JSON.parse(new TextDecoder().decode(bytes));
    return payload.exp && payload.exp * 1000 < Date.now() ? null : payload;
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const cookie = request.cookies.get('whaazz_token')?.value;
  const token = cookie ? readToken(cookie) : null;
  const { pathname } = request.nextUrl;

  // 1. Protection globale : Pas de token -> redirection login
  if ((pathname.startsWith('/dashboard') || pathname === '/bienvenue') && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // 2. Redirection si déjà connecté
  if ((pathname === '/auth/login' || pathname === '/auth/register') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 3. SÉCURITÉ DES MODULES VIA URL
  if (pathname.startsWith('/dashboard') && token) {
    const userModules = token.modules || [];

    // Vérifier si la route actuelle nécessite un module spécifique
    const restriction = MODULE_ROUTES_RESTRICTIONS.find(route =>
      pathname.startsWith(route.path)
    );

    // Si la route est restreinte et que l'utilisateur n'a pas le module -> Redirection vers l'accueil du dashboard
    if (restriction && !userModules.includes(restriction.requiredModule)) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/bienvenue', '/auth/login', '/auth/register'],
};