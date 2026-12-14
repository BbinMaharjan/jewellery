import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { IAdmin } from "../models/Admin";

// Extend the Built-in JWT and Session types
declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    name?: string;
    role: "admin";
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name?: string;
      role: "admin";
    };
  }
}

export const authOptions = {
  // Configure the providers
  providers: [
    // Credentials provider for admin login
    CredentialsProvider({
      id: "admin-login",
      name: "Admin Login",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "admin@jewellery.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials: any) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        // Connect to database and find admin
        const admin = (await import("../models/Admin")).default.findOne(
          { email: credentials.email },
          "+password"
        ) as IAdmin | null;

        if (!admin) {
          throw new Error("No admin found with this email");
        }

        if (!admin.isActive) {
          throw new Error("Admin account is inactive");
        }

        // Compare password using the model method
        const isValid = await admin.comparePassword(credentials.password);

        if (!isValid) {
          throw new Error("Invalid password");
        }

        // Return user object for session
        return {
          id: admin._id.toString(),
          email: admin.email,
          name: admin.name,
          role: admin.role,
        };
      },
    }),
  ],

  // Session strategy: use JWT
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // JWT configuration
  jwt: {
    maxAge: 30 * 24 * 60 * 60,
  },

  // Callbacks for passing data between JWT and Session
  callbacks: {
    // Populate the JWT token with user data
    async jwt({ token, user }) {
      // Initial signin
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role;
      }
      return token;
    },

    // Populate the session from JWT
    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.id as string,
          email: token.email as string,
          name: token.name as string,
          role: token.role as string,
        };
      }
      return session;
    },
  },

  // Pages configuration
  pages: {
    signIn: "/admin/login",
    signOut: "/admin/dashboard",
    error: "/admin/login",
  },

  // Secret for JWT signing - required
  secret: process.env.NEXTAUTH_SECRET || "jewellery-shop-admin-secret-key-change-in-production",

  // Debug mode
  debug: process.env.NODE_ENV === "development",
};

// Export GET and POST handlers for Next.js App Router
export const GET = NextAuth(authOptions, { GET });
export const POST = NextAuth(authOptions, { POST });

// Helper types
export type { IAdmin };