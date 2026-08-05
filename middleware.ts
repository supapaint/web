import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Passwortsperre fuer die gesamte Seite. Das Passwort steht in der
// Umgebungsvariable SITE_PASSWORD (Vercel), nicht im Code.
const COOKIE = 'site_auth'
const MAX_AGE = 60 * 60 * 24 * 30 // 30 Tage

const FORM = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>supapaint</title></head>
<body>
<form method="POST">
  <input type="password" name="password" autofocus aria-label="Password">
  <button type="submit">Enter</button>
</form>
</body>
</html>`

export async function middleware(request: NextRequest) {
  const password = process.env.SITE_PASSWORD
  if (!password) return NextResponse.next()

  if (request.cookies.get(COOKIE)?.value === password) {
    return NextResponse.next()
  }

  if (request.method === 'POST') {
    const data = await request.formData()
    if (data.get('password') === password) {
      const response = NextResponse.redirect(new URL(request.nextUrl.pathname, request.url), 303)
      response.cookies.set(COOKIE, password, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: MAX_AGE,
      })
      return response
    }
  }

  return new NextResponse(FORM, {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
