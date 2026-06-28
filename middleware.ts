import { NextRequest, NextResponse } from 'next/server';

const SUPPORTED_LOCALES = ['en', 'vi'];
const DEFAULT_LOCALE = 'en';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip static assets and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/public') ||
    pathname.startsWith('/api') ||
    /\.(json|png|svg|ico|jpg|jpeg|gif|webp|js|css)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Extract locale from pathname (e.g., /en/... or /vi/...)
  const segments = pathname.split('/').filter(Boolean);
  const locale = segments[0];

  // If no locale or invalid locale, redirect to /en + remaining path
  if (!locale || !SUPPORTED_LOCALES.includes(locale)) {
    // Remove the first segment (invalid locale) from pathname
    const pathSegments = pathname.split('/').filter(Boolean);
    const remainingPath = pathSegments.slice(1).join('/');
    const redirectPath = `/${DEFAULT_LOCALE}${remainingPath ? '/' + remainingPath : ''}`;
    return NextResponse.redirect(new URL(redirectPath, request.url));
  }

  return NextResponse.next();
}

// Configure middleware to run on all paths except static assets
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
