import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from './lib/supabase-middleware'

/**
 * doserapp.com is a marketing site for now. The old web app (sign-in,
 * dashboard, calculator, pricing, checkout) is still in the codebase but
 * switched off here. Set WEB_APP_ENABLED to true to bring it back.
 */
const WEB_APP_ENABLED = false

/** Pages and endpoints that stay reachable while the web app is off. */
const MARKETING_PATHS = new Set(['/', '/privacy', '/support', '/terms'])
const OPEN_PREFIXES = [
  '/api/subscribe', // email signup on the home page
  '/api/webhooks/', // payment provider callbacks — keep answering them
  '/monitoring', // Sentry tunnel
]
const HAS_FILE_EXTENSION = /\.[a-z0-9]+$/i // files in public/ (screenshots, logo, robots.txt)

function isOpen(pathname: string): boolean {
  if (MARKETING_PATHS.has(pathname) || HAS_FILE_EXTENSION.test(pathname)) return true
  return OPEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!WEB_APP_ENABLED && !isOpen(pathname)) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.redirect(new URL('/', request.url))
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
