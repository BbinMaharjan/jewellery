"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Select } from "antd";

interface RateFormValues {
  date: string;
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  gold22K_perTola: number;
  gold22K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  status: "draft" | "published";
  remarks?: string;
}

export default function AddRatePage() {
  const router = useRouter();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPublished, setIsPublished] = useState("draft");
  const [shopsettings, setShopSettings] = useState<any>(null);

  // Load shop settings for reference
  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetchShopSettings();
        setShopSettings(response.data);
      } catch (error: any) {
        console.error("Error loading settings:", error);
      }
    }

    loadSettings();
  }, []);

  const handleSubmit = async (values: RateFormValues) => {
    setShowSuccess(false);

    try {
      const response = await createRate({
        date: values.date,
        gold24K_perTola: values.gold24K_perTola,
        gold24K_per10Gram: values.gold24K_per10Gram,
        gold22K_perTola: values.gold22K_perTola,
        gold22K_per10Gram: values.gold22K_per10Gram,
        silver_perTola: values.silver_perTola,
        silver_per10Gram: values.silver_per10Gram,
        status: values.status,
        remarks: values.remarks,
        createdBy: "admin-session", // Will be replaced with actual admin ID
      });

      setShowSuccess(true);

      // Redirect after success
      setTimeout(() => {
        router.push("/admin/rates");
      }, 2000);
    } catch (error: any) {
      alert(error.message || "Failed to create rate");
    }
  };

  // Format date for Nepal timezone
  const formattedDate = new Date().toISOString().split("T")[0];

  return (
    <div style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "24px", fontSize: "20px", fontWeight: "bold", textAlign: "center" }}>
        {"showSuccess" ? "Rate Added Successfully" : "Add Daily Rate"}
      </h2>

      {showSuccess && (
        <div style={{ background: "#ecfdf5", borderRadius: "8px", padding: "24px", textAlign: "center" }}>
          <p style={{ color: "#059669", fontWeight: "500" }}>The rate has been added successfully.</p>
        </div>
      )}

      <Form onSubmit={handleSubmit} style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* General Information */}
        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px" }}
            type="date"
            defaultValue={formattedDate}
          />
        </Form.Item>

        <Form.Item
          style={{ marginBottom: "20px" }}
          label="Publication Status"
          rules={[{ required: true, message: "Please select publication status!" }]}
        >
          <Select
            style={{ width: "100%" }}
            defaultValue="draft"
          >
            <Select.Option value="draft">Draft</Select.Option>
            <Select.Option value="published">Published</Select.Option>
          </Select>
        </Form.Item>

        {/* Gold Rates */}
        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db" }}
            type="number"
            min="0"
            step="10"
          />
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4" }}>
            24K Gold per Tola (1 Tola = 11.6638 grams)
          </p>
        </Form.Item>

        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db" }}
            type="number"
            min="0"
            step="10"
          />
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4" }}>
            24K Gold per 10 Gram
          </p>
        </Form.Item>

        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db" }}
            type="number"
            min="0"
            step="10"
          />
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4" }}>
            22K Gold per Tola
          </p>
        </Form.Item>

        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db" }}
            type="number"
            min="0"
            step="10"
          />
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4" }}>
            22K Gold per 10 Gram
          </p>
        </Form.Item>

        {/* Silver Rates */}
        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db" }}
            type="number"
            min="0"
            step="10"
          />
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4" }}>
            Silver per Tola
          </p>
        </Form.Item>

        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db" }}
            type="number"
            min="0"
            step="10"
          />
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "4" }}>
            Silver per 10 Gram
          </p>
        </Form.Item>

        {/* Remarks */}
        <Form.Item style={{ marginBottom: "20px" }}>
          <Input
            style={{ marginBottom: "8px", width: "100%", borderRadius: "4px", border: "1px solid #d1d5db", padding: "8px" }}
            type="text"
          />
        </Form.Item>

        {/* Form Actions */}
        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <Button type="submit" style={{ flex: 1, background: "#1890ff", color: "#fff" }}>
            {isPublished ? "Publish and Save" : "Save as Draft"}
          </Button>

          <Button style={{ flex: 1 }} onClick={() => router.push("/admin/rates")}>
            Cancel
          </Button>
        </div>
      </Form>
    </div>
  );
}