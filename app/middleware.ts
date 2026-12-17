import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    // Optional: verify the JWT carries the "admin" role
    if (pathname.startsWith("/admin") && token?.role !== "admin") {
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("error", "AccessDenied");
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => Boolean(token),
    },
    pages: {
      signIn: "/admin/login",
    },
    secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
  },
);

export const config = {
  matcher: [
    "/admin/dashboard/:path*",
    "/admin/rates/:path*",
    "/admin/settings/:path*",
  ],
};
