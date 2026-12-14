import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Protect admin routes
export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Public routes that don't need authentication
  const publicRoutes = [
    "/",
    "/rates",
    "/rates/history",
    "/about",
    "/contact",
    "/admin/login",
  ];

  // Allow public routes
  if (publicRoutes.includes(path)) {
    return NextResponse.next();
  }

  // Protect admin routes
  if (path.startsWith("/admin")) {
    // Get the session token from the cookie
    const token = request.cookies.get("next-auth.session-token")?.value;

    if (!token) {
      // Redirect to login
      const loginUrl = new URL("/admin/login", request.nextUrl.origin);
      loginUrl.searchParams.set("callback", request.nextUrl.href);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Verify the token
      const payload = await getToken({
        request: {
          headers: {
            cookie: `next-auth.session-token=${token}`,
          },
        },
      });

      // Check if the user is an admin
      if (!payload?.user?.role || payload.user.role !== "admin") {
        const unauthUrl = new URL("/admin/login", request.nextUrl.origin);
        unauthUrl.searchParams.set("error", "unauthorized");
        return NextResponse.redirect(unauthUrl);
      }

      return NextResponse.next();
    } catch (error) {
      // Token verification failed, redirect to login
      const loginUrl = new URL("/admin/login", request.nextUrl.origin);
      loginUrl.searchParams.set("error", "invalid_token");
      return NextResponse.redirect(loginUrl);
    }
  }

  // For any other routes, allow access
  return NextResponse.next();
}

// Use the recommended matcher format for Next.js 14+
export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};