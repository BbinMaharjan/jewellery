"use client";

import { fetchShopSettings } from "@/lib/api";
import { Card } from "antd";
import { useState, useEffect } from "react";

export function AboutSection() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetchShopSettings();
        setSettings(response.data);
      } catch (error: any) {
        console.error("Error loading shop settings:", error);
      }
    }

    loadSettings();
  }, []);

  const shopName = settings?.shopName || "Premium Jewellery Shop";
  const address = settings?.address || "Kathmandu, Nepal";
  const description = settings?.aboutDescription || "";

  return (
    <Card bordered={true} style={{ padding: "32px", marginBottom: "24px" }}>
      <h3 style={{ marginBottom: "16px", fontSize: "18px", fontWeight: "bold", color: "#18181b" }}>About the Shop</h3>
      <div style={{ color: "#6b7280" }}>
        <p style={{ marginBottom: "12px" }}>{description}</p>
        <p style={{ marginBottom: "8px" }}>
          <strong>Location:</strong> {address}
        </p>
        <p>{shopName}</p>
      </div>
    </Card>
  );
}
