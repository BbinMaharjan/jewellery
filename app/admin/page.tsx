import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";

export const instant = false;

/**
 * /admin index: authenticated users go to the dashboard,
 * unauthenticated users are sent to the login page.
 */
export default async function AdminIndexPage() {
  await connection();

  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  redirect("/admin/dashboard");
}
