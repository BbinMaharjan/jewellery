import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";
import AdminHeader from "./admin-header";

// The auth check blocks rendering until the request arrives (cookies/session).
// `instant = false` allows this segment to block during navigation validation.
export const instant = false;

/**
 * Server-side guard for all protected admin pages.
 * Runs before the page is sent to the browser, so unauthenticated
 * users never receive the dashboard/rates/settings markup.
 */
export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Wait for an actual request before reading the session so the auth check
  // is never evaluated during prerendering (Cache Components).
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE]">
      <AdminHeader
        user={{
          name: session.user.name ?? null,
          email: session.user.email ?? null,
        }}
      />
      {children}
    </div>
  );
}
