import type { Metadata } from "next";
import AdminLoginPage from "./login/page";

export const metadata: Metadata = {
  title: "D Square Jewellers Admin Dashboard",
  description: "Admin dashboard ",
};

export default function AdminLayout() {
  return (
    <div className="min-h-screen">
      <AdminLoginPage />
    </div>
  );
}
