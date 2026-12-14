"use client";

import { Menu as AntdMenu, Button, Drawer } from "antd";
import { Menu as MenuIcon } from "lucide-react";
import { Suspense, useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { key: "rates", label: "Today's Rates", to: "/rates" },
    { key: "history", label: "History", to: "/rates/history" },
    { key: "about", label: "About", to: "/about" },
    { key: "contact", label: "Contact", to: "/contact" },
  ];

  return (
    <Suspense
      fallback={
        <div
          style={{
            padding: "24px",
            borderBottom: "1px solid #e5e5e5",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100px",
          }}
        >
          <span
            style={{
              color: "#6b7280",
              fontWeight: "800",
              fontSize: "18px",
            }}
          >
            Jeweller
          </span>
        </div>
      }
    >
      <Drawer
        open={isMenuOpen}
        placement="right"
        onClose={() => setIsMenuOpen(false)}
        style={{
          width: "250px",
          height: "100vh",
          background: "#18181b",
          color: "#fff",
        }}
      >
        <div
          style={{
            padding: "24px",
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
            Jeweller
          </span>
          <Button
            onClick={() => setIsMenuOpen(false)}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              padding: "4px",
            }}
          >
            <MenuIcon
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            />
          </Button>
        </div>

        <div
          style={{
            padding: "20px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {menuItems.map((item) => (
            <AntdMenu.Item
              key={item.key}
              style={{
                color: "#a0a0a0",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 12px",
                borderRadius: "6px",
                transition: "background-color 0.2s",
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              <MenuIcon
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              />
              {item.label}
            </AntdMenu.Item>
          ))}
        </div>
      </Drawer>
    </Suspense>
  );
}
