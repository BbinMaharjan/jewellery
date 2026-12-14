"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Layout } from "antd";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <Layout.Footer
      style={{
        borderTop: "1px solid #e5e5e5",
        background: "#171717",
        color: "#fff",
      }}
    >
      <div
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <svg
            style={{ height: "36px", width: "36px", color: "#fff" }}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M12 3v1m0 12v1m7-7h-7m0 0h-7m7 7H5" />
          </svg>
          <span style={{ fontSize: "24px", fontWeight: "bold", color: "#fff" }}>
            Jewellery
          </span>
        </div>

        <nav style={{ display: "flex", gap: "32px", marginBottom: "24px" }}>
          <Link
            href="/"
            style={{
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Home
          </Link>
          <Link
            href="/rates"
            style={{
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Rates
          </Link>
          <Link
            href="/rates/history"
            style={{
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            History
          </Link>
          <Link
            href="/about"
            style={{
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            About
          </Link>
          <Link
            href="/contact"
            style={{
              color: "rgba(255,255,255,0.6)",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Contact
          </Link>
        </nav>

        <div
          style={{
            marginTop: "24px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <p style={{ fontSize: "13px", opacity: "0.8" }}>
            © {currentYear} Jewellery Rate Management System. All rights
            reserved.
          </p>
          <p style={{ fontSize: "13px", opacity: "0.8" }}>
            NPR - Nepalese Rupee
          </p>
        </div>
      </div>
    </Layout.Footer>
  );
}
