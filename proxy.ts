import { NextResponse, type NextRequest } from 'next/server';
import { verifyNeupIdToken } from '@/logica/neupid';


// Authentication start URL for NeupID
const AUTH_START_URL = 'https://localhost:2226/account/auth/start';


// Function to create a redirect response to the NeupID authentication start URL
function createAuthRedirect(request: NextRequest): NextResponse {
  const redirectUrl = new URL(AUTH_START_URL);
  redirectUrl.searchParams.set('app', 'neup.mail');
  redirectUrl.searchParams.set('authenticatesTo', request.url);
  return NextResponse.redirect(redirectUrl, 307);
}


// Function to check if the provided token is valid by verifying it with the public key
async function isTokenValid(token: string | undefined): Promise<boolean> {
  const publicKey = process.env.NEUP_AUTH_PUBLIC_KEY;

  try {
    const result = await verifyNeupIdToken(token, { publicKey });
    return result.valid;
  } catch {
    return false;
  }
}


// Main proxy function that checks for the auth_account cookie and verifies the token
export async function proxy(request: NextRequest) {
  // Retrieve the token from the auth_account cookie
  const token = request.cookies.get("auth_account")?.value;

  if (await isTokenValid(token)) {
    return NextResponse.next();
  }

  return createAuthRedirect(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
