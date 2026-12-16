import NextAuth from "next-auth";
import bcrypt from "bcryptjs";
import { model, Types } from "mongoose";
import { connectToDatabase } from "./lib/mongoose";

const Admin = model("Admin", {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: "admin" },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Connect to MongoDB
connectToDatabase();

export const authOptions = {
  // Include user ID in the JWT session
  session: {
    strategy: "jwt",
  },
  // Secret key for signing JWT tokens
  secret: process.env.NEXTAUTH_SECRET || "jeweller-secret-key-2026",
  providers: [
    // Email/password credentials provider for admin login
    {
      id: "admin-credentials",
      name: "Admin Credentials",
      type: "credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "admin@dsquarejewellers.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        // Connect if not already connected
        await connectToDatabase();

        const admin = await Admin.findOne({
          email: credentials.email,
        });

        if (!admin || !admin.isActive) {
          throw new Error("Invalid credentials or inactive account");
        }

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          admin.passwordHash
        );

        if (!passwordMatch) {
          throw new Error("Invalid credentials");
        }

        // Return user object (will be stored in JWT)
        return {
          id: admin._id.toString(),
          name: admin.name,
          email: admin.email,
          role: admin.role,
        };
      },
    },
  ],
  // Custom JWT session callback
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = (user as any).id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.role = token.role as string;
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  // Pages configuration
  pages: {
    signIn: "/admin/login",
    // signOut: "/admin/signout",
    // error: "/admin/login/error",
    // newUser: "/admin/login/new-user",
  },
  // Debug mode
  debug: process.env.NODE_ENV === "development",
};

export const GET = NextAuth(authOptions, { allowedMethods: ["GET"] });
export const POST = NextAuth(authOptions, { allowedMethods: ["POST"] });