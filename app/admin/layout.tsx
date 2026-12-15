import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "D Square Jewellers Admin Dashboard",
  description: "Admin dashboard ",
};

export default function AdminLayout() {
  return <div className="min-h-screen bg-background p-4" />;
}
