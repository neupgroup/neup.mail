import { NextResponse, type NextRequest } from 'next/server';
import { logica } from '@neup/logica';

type AuthPayload = {
  aid?: string;
  nid?: string;
  guest?: boolean | number;
};

const neupAuthStartUrl = 'https://neupgroup.com/account/account/auth/start';
const bridgeMethods = 'GET, POST, PUT, PATCH, DELETE, OPTIONS';
const bridgeHeaders = 'Content-Type, Authorization, X-Requested-With';
const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

// removeBasePath normalizes request paths before proxy route checks.
function removeBasePath(pathname: string): string {
  if (!basePath || !pathname.startsWith(`${basePath}/`) && pathname !== basePath) return pathname;
  return pathname.slice(basePath.length) || '/';
}

// Detects API bridge routes that provide their own request authentication.
function isBridgePath(pathname: string): boolean {
  return pathname.startsWith('/bridge/') || pathname.startsWith('/estate/bridge/');
}

// Adds the cross-origin headers required by public mailer bridge endpoints.
function addBridgeCorsHeaders(response: NextResponse): NextResponse {
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', bridgeMethods);
  response.headers.set('Access-Control-Allow-Headers', bridgeHeaders);
  response.headers.set('Access-Control-Max-Age', '86400');
  return response;
}

// Redirects an unauthenticated request through the NeupID sign-in handshake.
function redirectToNeupAuth(request: NextRequest): NextResponse {
  const destination = new URL(neupAuthStartUrl);
  destination.searchParams.set('app', 'neup.mail');
  destination.searchParams.set('authenticatesTo', request.url);
  return NextResponse.redirect(destination, 307);
}

// Verifies the auth cookie using the shared NeupID token verifier.
async function verifyAuthToken(token: string | undefined): Promise<AuthPayload | null> {
  if (!token) return null;

  try {
    const result = await logica.account.auth.verify(token.trim());
    if (!result.valid || !result.payload.aid) return null;
    return result.payload as AuthPayload;
  } catch {
    return null;
  }
}

// Applies shared auth behavior while leaving bridge and static routes accessible.
export async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;
  const routePath = removeBasePath(pathname);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-next-pathname', pathname);

  if (isBridgePath(routePath)) {
    if (request.method === 'OPTIONS') {
      return addBridgeCorsHeaders(new NextResponse(null, { status: 204 }));
    }

    return addBridgeCorsHeaders(NextResponse.next({ request: { headers: requestHeaders } }));
  }

  if (routePath.startsWith('/_next') || routePath === '/favicon.ico' || routePath.startsWith('/.well-known')) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const token = request.cookies.get('auth')?.value;
  const payload = await verifyAuthToken(token);
  if (!payload) return redirectToNeupAuth(request);

  requestHeaders.set('x-auth', token!.trim());
  requestHeaders.set('x-account-id', payload.aid!);
  if (payload.nid) requestHeaders.set('x-account-nid', payload.nid);
  requestHeaders.set('x-account-guest', payload.guest === 1 || payload.guest === true ? '1' : '0');

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
