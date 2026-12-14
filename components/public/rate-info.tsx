"use client";

import { Card } from "antd";
import { useState, useEffect } from "react";

interface RateData {
  date: Date | string | null;
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  gold22K_perTola: number;
  gold22K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  status: "draft" | "published";
}

export function RateInfo() {
  const [rate, setRate] = useState<RateData | null>(null);

  useEffect(() => {
    async function fetchRate() {
      try {
        const response = await fetch("/api/rates/today", {
          method: "GET",
          credentials: "include",
        });
        const data = await response.json();
        if (data.success && data.data) {
          setRate({
            date: data.data.date,
            gold24K_perTola: data.data.gold24K_perTola,
            gold24K_per10Gram: data.data.gold24K_per10Gram,
            gold22K_perTola: data.data.gold22K_perTola,
            gold22K_per10Gram: data.data.gold22K_per10Gram,
            silver_perTola: data.data.silver_perTola,
            silver_per10Gram: data.data.silver_per10Gram,
            status: data.data.status,
          });
        }
      } catch (error: any) {
        console.error("Error fetching today's rates:", error);
      }
    }

    fetchRate();
  }, []);

  if (!rate) {
    return (
      <Card bordered={true} style={{ padding: "32px", marginBottom: "24px" }}>
        <p style={{ fontSize: "14px", color: "#6b7280" }}>
          Rates are provided for informational purposes and may change according to
          market conditions. Please contact the shop to confirm the final applicable
          price.
        </p>
        <p style={{ fontSize: "14px", color: "#6b7280" }}>
          Effective date: <span style={{ color: "#1890ff", fontWeight: "500" }} id="effective-date">
            Loading...
          </span>
        </p>
      </Card>
    );
  }

  const formattedDate =
    typeof rate.date === "object"
      ? new Date(rate.date).toLocaleDateString("en-NP", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : rate.date
      ? new Date(rate.date).toLocaleDateString("en-NP", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Unknown";

  return (
    <Card bordered={true} style={{ padding: "32px", marginBottom: "24px" }}>
      <p style={{ fontSize: "14px", color: "#6b7280" }}>
        Rates are provided for informational purposes and may change according to
        market conditions. Please contact the shop to confirm the final applicable
        price.
      </p>
      <p style={{ fontSize: "14px", color: "#6b7280" }}>
        Effective date: <span style={{ color: "#1890ff", fontWeight: "500" }}>
          {formattedDate}
        </span>
      </p>
      <div style={{ margin: "16px 0", color: "#6b7280", fontSize: "14px" }}>
        <strong>24K Gold:</strong> <span style={{ color: "#1890ff" }}>
          NPR {rate.gold24K_perTola.toLocaleString()} per Tola,
          NPR {rate.gold24K_per10Gram.toLocaleString()} per 10 Gram
        </span>
      </div>
      <div style={{ margin: "8px 0", color: "#6b7280", fontSize: "14px" }}>
        <strong>22K Gold:</strong> <span style={{ color: "#1890ff" }}>
          NPR {rate.gold22K_perTola.toLocaleString()} per Tola,
          NPR {rate.gold22K_per10Gram.toLocaleString()} per 10 Gram
        </span>
      </div>
      <div style={{ margin: "8px 0", color: "#6b7280", fontSize: "14px" }}>
        <strong>Silver:</strong> <span style={{ color: "#1890ff" }}>
          NPR {rate.silver_perTola.toLocaleString()} per Tola,
          NPR {rate.silver_per10Gram.toLocaleString()} per 10 Gram
        </span>
      </div>
    </Card>
  );
}