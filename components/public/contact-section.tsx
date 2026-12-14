"use client";

import { fetchShopSettings } from "@/lib/api";
import { Card } from "antd";
import { useState, useEffect } from "react";

export function ContactSection() {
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

  const settingsData = settings || {
    shopName: "Premium Jewellery Shop",
    phone: "+977-1-1234567",
    email: "info@jeweller.com",
    facebookUrl: "",
    instagramUrl: "",
    googleMapsUrl: "",
  };

  return (
    <Card bordered={true} style={{ padding: "32px", marginBottom: "24px" }}>
      <h3 style={{ marginBottom: "16px", fontSize: "18px", fontWeight: "bold", color: "#18181b" }}>Contact Information</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px", color: "#6b7280" }}>
        <div>
          <p style={{ marginBottom: "8px" }}>
            <strong>Address:</strong> {settingsData.address || "Kathmandu, Nepal"}
          </p>
          <p style={{ fontSize: "13px" }}>
            <strong>Phone:</strong> {settingsData.phone || "+977-1-1234567"}
          </p>
        </div>
        <div>
          <p style={{ marginBottom: "8px" }}>
            <strong>Email:</strong> {settingsData.email || "info@jeweller.com"}
          </p>
          {settingsData.facebookUrl && (
            <p style={{ marginBottom: "4px" }}>
              <strong>Facebook:</strong> <a
                href={settingsData.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#1890ff" }}
              >
                Facebook Page
              </a>
            </p>
          )}
          {settingsData.instagramUrl && (
            <p style={{ marginBottom: "4px" }}>
              <strong>Instagram:</strong> <a
                href={settingsData.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#1890ff" }}
              >
                Instagram Profile
              </a>
            </p>
          )}
          {settingsData.googleMapsUrl && (
            <p style={{ marginBottom: "4px" }}>
              <strong>Google Maps:</strong> <a
                href={settingsData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#1890ff" }}
              >
                View on Maps
              </a>
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}