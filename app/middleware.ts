import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  // Middleware present but relies on page-level auth check below
  // This file exists for Next.js middleware convention but primary protection
  // is handled via getServerSession in each admin page's server component
  return NextResponse.next();
}

export const config = {
  matcher: [],
};