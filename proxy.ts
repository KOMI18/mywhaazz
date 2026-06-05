import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Règle de correspondance entre les URLs et les modules obligatoires
const MODULE_ROUTES_RESTRICTIONS = [
  { path: '/dashboard/products', requiredModule: 'salling_product' },
  { path: '/dashboard/orders', requiredModule: 'salling_product' },
  { path: '/dashboard/event', requiredModule: 'booking_management' },
  { path: '/dashboard/booking', requiredModule: 'booking_management' },
];

export function proxy(request: NextRequest) {
  const token = request.cookies.get('whaazz_token')?.value;
  const { pathname } = request.nextUrl;

  // 1. Protection globale : Pas de token -> redirection login
  if (pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // 2. Redirection si déjà connecté
  if ((pathname === '/auth/login' || pathname === '/auth/register') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 3. SÉCURITÉ DES MODULES VIA URL
  if (pathname.startsWith('/dashboard') && token) {
    try {
      // Décodage rapide et safe du Payload JWT sans vérification de signature complète (Edge compatible)
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      
      const payload = JSON.parse(jsonPayload);
      const userModules: string[] = payload.modules || [];

      // Vérifier si la route actuelle nécessite un module spécifique
      const restriction = MODULE_ROUTES_RESTRICTIONS.find(route => 
        pathname.startsWith(route.path)
      );

      // Si la route est restreinte et que l'utilisateur n'a pas le module -> Redirection vers l'accueil du dashboard
      if (restriction && !userModules.includes(restriction.requiredModule)) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }
    } catch (error) {
      console.error("Erreur décodage token dans middleware:", error);
      // En cas de token corrompu, on nettoie et on renvoie au login
      const response = NextResponse.redirect(new URL('/auth/login', request.url));
      response.cookies.delete('whaazz_token');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/login', '/auth/register'],
};