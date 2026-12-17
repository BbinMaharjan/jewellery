import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Routes under /admin that require an authenticated session.
// /admin/login is the public authentication page.
const LOGIN_PATH = "/admin/login";
const DASHBOARD_PATH = "/admin/dashboard";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Decode & verify the NextAuth JWT session cookie.
  const secret = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
  const token = await getToken({ req: request, secret });
  const isAuthenticated = Boolean(token);

  // /admin/login: authenticated users don't need the login page.
  if (pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`)) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL(DASHBOARD_PATH, request.url));
    }
    return NextResponse.next();
  }

  // /admin: send authenticated users to the dashboard, others to login.
  if (pathname === "/admin" || pathname === "/admin/") {
    return NextResponse.redirect(
      new URL(isAuthenticated ? DASHBOARD_PATH : LOGIN_PATH, request.url),
    );
  }

  // Every other /admin/* route is protected: unauthenticated users are
  // redirected to the login page and never see the protected page.
  if (!isAuthenticated) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
