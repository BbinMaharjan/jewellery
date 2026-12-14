import { authOptions } from "@/lib/auth";
import NextAuth from "next-auth";

export const GET = NextAuth(authOptions, { GET });
export const POST = NextAuth(authOptions, { POST });