import { NextRequest, NextResponse } from 'next/server';
import { updateSession } from '@/utils/supabase/middleware';

const locales = ['en', 'hi', 'es', 'ja'];
const defaultLocale = 'en';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Traffic Cop: Universal Link Redirection for /p/, /checkout/, and /success
    // MOVED TO TOP to ensure it runs before anything else
    if (pathname.startsWith('/p/') || pathname.startsWith('/checkout/') || pathname.startsWith('/success')) {
        let locale = defaultLocale;
        const country = request.geo?.country || request.headers.get('x-vercel-ip-country');

        if (country) {
            switch (country.toUpperCase()) {
                case 'IN': locale = 'hi'; break;
                case 'JP': locale = 'ja'; break;
                case 'ES':
                case 'MX':
                case 'AR':
                case 'CO': locale = 'es'; break;
                default: locale = 'en';
            }
        }

        const newUrl = new URL(`/${locale}${pathname}`, request.url);
        return NextResponse.redirect(newUrl);
    }

    // First, update Supabase session and get user
    const { response: supabaseResponse, user } = await updateSession(request);

    // Check if user is authenticated for protected routes
    const isProtectedRoute = pathname.includes('/dashboard');

    if (isProtectedRoute && !user) {
        // Get current locale from path or default to 'en'
        const pathnameLocale = locales.find(
            (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
        );
        const locale = pathnameLocale || defaultLocale;

        // Redirect to login
        const loginUrl = new URL(`/${locale}/login`, request.url);
        return NextResponse.redirect(loginUrl);
    }

    // Then, handle i18n routing (Lingo middleware)
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) {
        return supabaseResponse;
    }

    // Redirect root to detected locale based on Geo-IP
    if (pathname === '/') {
        let locale = defaultLocale;

        // Geo-IP Detection
        const country = request.geo?.country || request.headers.get('x-vercel-ip-country');

        if (country) {
            switch (country.toUpperCase()) {
                case 'IN':
                    locale = 'hi';
                    break;
                case 'JP':
                    locale = 'ja';
                    break;
                case 'ES':
                case 'MX':
                case 'AR':
                case 'CO':
                    locale = 'es';
                    break;
                default:
                    locale = 'en';
            }
        }

        request.nextUrl.pathname = `/${locale}`;
        return NextResponse.redirect(request.nextUrl);
    }

    // For other paths without locale, assume it's a public username route
    // Rewrite to /store/[username] to handle it in app/store/[username]/page.tsx
    // We keep the original path in the rewrite so /alice becomes /store/alice
    return NextResponse.rewrite(new URL(`/store${pathname}`, request.url));
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - api (API routes)
         */
        '/((?!_next/static|_next/image|favicon.ico|api).*)',
    ],
};
