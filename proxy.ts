import { NextResponse, type NextRequest } from 'next/server';
import { authenticateNeupIdToken, verifyNeupIdToken } from '@/logica/neupid';

const AUTH_COOKIE_NAME = 'auth_account';
const AUTH_START_URL = 'https://localhost:2226/account/auth/start';

function createAuthRedirect(request: NextRequest): NextResponse {
  const redirectUrl = new URL(AUTH_START_URL);
  redirectUrl.searchParams.set('autheticatesTo', request.nextUrl.href);
  return NextResponse.redirect(redirectUrl, 307);
}

async function isAuthenticated(token: string | undefined): Promise<boolean> {
  const publicKey = process.env.NEUPID_PUBLIC_KEY
    ?? process.env.NEUP_AUTH_PUBLIC_KEY
    ?? process.env.AUTH_PUBLIC_KEY;

  try {
    if (process.env.NEUP_AUTH_URL?.trim()) {
      const result = await authenticateNeupIdToken(token, {
        publicKey,
        verifyLocally: Boolean(publicKey?.trim()),
      });
      return result.authenticated;
    }

    const result = await verifyNeupIdToken(token, { publicKey });
    return result.valid;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (await isAuthenticated(token)) {
    return NextResponse.next();
  }

  return createAuthRedirect(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
