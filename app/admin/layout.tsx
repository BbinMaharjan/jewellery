import { Sidebar, Layout, Menu, Button } from "antd";
import { useSession, signIn, signOut } from "next-auth/react";

export const metadata = {
  title: "Admin Dashboard - Jewellery Rate Management",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();

  // Redirect to login if not authenticated
  if (status === "unauthenticated" || !session?.user?.id) {
    return signIn("admin", { redirectTo: "/admin/login" });
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <div style={{ display: "flex", width: "100%" }}>
        <Sidebar
          style={{
            width: "250px",
            background: "#18181b",
            height: "100vh",
            color: "#fff",
          }}
        >
          <div
            style={{
              padding: "24px 0",
              borderBottom: "1px solid #e5e5e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                color: "#fff",
                fontWeight: "800",
                fontSize: "18px",
                marginLeft: "12px",
              }}
            >
              Jewellery
            </span>
          </div>

          <div
            style={{
              flex: 1,
              padding: "20px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <AntdMenu
              mode="inline"
              selectedKeys={[]}
              style={{
                width: "100%",
                padding: "4px 0",
                background: "#18181b",
              }}
            >
              <AntdMenu.Item key="dashboard">
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="3" y1="15" x2="21" y2="9" />
                </svg>
                Dashboard
              </AntdMenu.Item>
              <AntdMenu.Item key="rates">
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="3" y1="15" x2="21" y2="9" />
                </svg>
                Rates
              </AntdMenu.Item>
              <AntdMenu.Item key="settings">
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Settings
              </AntdMenu.Item>
            </AntdMenu>
          </div>
        </Sidebar>

        <Layout style={{ flex: 1, padding: "24px" }}>
          <Menu mode="horizontal" style={{ marginBottom: "16px" }}>
            <Menu.Item key="dashboard" style={{ color: "#666", textDecoration: "none" }}>
              Dashboard
            </Menu.Item>
            <Menu.Item key="rates" style={{ color: "#666", textDecoration: "none" }}>
              Rates
            </Menu.Item>
          </Menu>
          <Button
            htmlType="button"
            style={{ marginLeft: "auto", float: "right" }}
            onClick={() => signOut({ redirectTo: "/" })}
          >
            Log out
          </Button>
          <main style={{ flex: 1, overflowY: "auto" }}>{children}</main>
        </Layout>
      </div>
    </div>
  );
}