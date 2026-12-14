"use client";

import { useState, useEffect } from "react";
import { Card, Input, Select, Button, message } from "antd";
import { usePathname, useRouter } from "next/navigation";

const { Option } = Select;

export default function AdminSettings() {
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    shopName: "",
    address: "",
    phone: "",
    email: "",
    facebookUrl: "",
    instagramUrl: "",
    googleMapsUrl: "",
    aboutDescription: "",
  });
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    async function fetchSettings() {
      try {
        const response = await fetch("/api/settings", {
          method: "GET",
          credentials: "include",
        });
        const data = await response.json();
        setSettings(data.data || data);
        setFormData({
          shopName: data?.shopName || "",
          address: data?.address || "",
          phone: data?.phone || "",
          email: data?.email || "",
          facebookUrl: data?.facebookUrl || "",
          instagramUrl: data?.instagramUrl || "",
          googleMapsUrl: data?.googleMapsUrl || "",
          aboutDescription: data?.aboutDescription || "",
        });
        setLoading(false);
      } catch (error: any) {
        console.error("Error fetching settings:", error);
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  const handleOpen = () => setFormVisible(true);
  const handleClose = () => setFormVisible(false);

  const handleSave = async () => {
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (result.success) {
        message.success({
          message: "Success",
          description: "Settings updated",
        });
        setFormVisible(false);
        fetchSettings();
      } else {
        message.error({
          message: "Error",
          description: result.message,
        });
      }
    } catch (error: any) {
      message.error({
        message: "Error",
        description: error.message,
      });
    }
  };

  if (loading) {
    return <Card style={{ height: "300px", background: "#f0f0f0" }} />;
  }

  if (!settings) {
    return <Card style={{ height: "300px", background: "#f0f0f0" }}>No settings found</Card>;
  }

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ marginBottom: "24px" }}>Shop Settings</h2>

      <Button onClick={handleOpen} style={{ marginBottom: "16px" }}>
        Update Settings
      </Button>

      {formVisible && (
        <Card bordered={true} style={{ padding: "24px", marginBottom: "24px" }}>
          <h3 style={{ marginBottom: "16px", fontSize: "18px", fontWeight: "bold", color: "#18181b" }}>
            Shop Settings
          </h3>
          <form>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Shop Name</label>
              <Input
                value={formData.shopName}
                onChange={(e) =>
                  setFormData({ ...formData, shopName: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Address</label>
              <Input
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Phone</label>
              <Input
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Email</label>
              <Input
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Facebook URL</label>
              <Input
                value={formData.facebookUrl}
                onChange={(e) =>
                  setFormData({ ...formData, facebookUrl: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Instagram URL</label>
              <Input
                value={formData.instagramUrl}
                onChange={(e) =>
                  setFormData({ ...formData, instagramUrl: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>Google Maps URL</label>
              <Input
                value={formData.googleMapsUrl}
                onChange={(e) =>
                  setFormData({ ...formData, googleMapsUrl: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "4px" }}>About Description</label>
              <Input
                value={formData.aboutDescription}
                onChange={(e) =>
                  setFormData({ ...formData, aboutDescription: e.target.value })
                }
                style={{ width: "100%", padding: "8px" }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
              <button type="button" onClick={handleClose} style={{ padding: "8px 16px" }}>
                Cancel
              </button>
              <button type="button" onClick={handleSave}
                style={{ padding: "8px 16px", background: "#1890ff", color: "#fff" }}
              >
                Save
              </button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}