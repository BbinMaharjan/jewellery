"use client";

import { Card, Table, Button } from "antd";
import { useState, useEffect } from "react";

export function HistoricalRatePreview() {
  const [rates, setRates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await fetch("/api/rates/history?page=1&limit=5", {
          method: "GET",
          credentials: "include",
        });
        const data = await response.json();
        setRates(data.data || []);
      } catch (error: any) {
        console.error("Error loading history:", error);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "80px",
        }}
      >
        <div
          style={{
            animation: "spin 1s linear infinite",
            border: "2px solid #1890ff",
            borderTop: "2px solid transparent",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
          }}
        />
      </div>
    );
  }

  if (rates.length === 0) {
    return null;
  }

  const columns = [
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "24K Gold/Tola",
      dataIndex: "gold24KPerTola",
      key: "gold24KPerTola",
      align: "right",
    },
    {
      title: "22K Gold/Tola",
      dataIndex: "gold22KPerTola",
      key: "gold22KPerTola",
      align: "right",
    },
    {
      title: "Silver/Tola",
      dataIndex: "silverPerTola",
      key: "silverPerTola",
      align: "right",
    },
  ];

  return (
    <Card bordered={true} style={{ padding: "24px", marginBottom: "24px" }}>
      <h3
        style={{
          marginBottom: "16px",
          fontSize: "18px",
          fontWeight: "bold",
          color: "#18181b",
        }}
      >
        Recent Rate History
      </h3>
      <Table
        columns={columns as any}
        dataSource={rates}
        style={{ margin: 0 }}
        pagination={false}
      >
        {columns.map(
          (column: any): React.ReactNode => ({
            ...column,
            render: (text: any, record: any) => {
              if (
                column.dataIndex === "gold24KPerTola" ||
                column.dataIndex === "gold22KPerTola" ||
                column.dataIndex === "silverPerTola"
              ) {
                return (
                  <span style={{ color: "#1890ff" }}>
                    {text ? `NPR ${text}` : "N/A"}
                  </span>
                );
              }
              return text;
            },
          }),
        )}
      </Table>
    </Card>
  );
}