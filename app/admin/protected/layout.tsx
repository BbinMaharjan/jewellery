import { AdminProviders } from "@/components/admin/admin-providers";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // Redirect to login if not authenticated
  if (!session || !session.user?.id) {
    return redirect("/admin/login");
  }

  // Render with session provider for child components to use useSession()
  return <AdminProviders session={session}>{children}</AdminProviders>;
}

export default AdminLayout;