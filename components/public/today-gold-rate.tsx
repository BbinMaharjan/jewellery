"use client";

import { Card, Table } from "antd";

interface GoldRate {
  perTola: number;
  per10Gram: number;
}

interface Gold24K {
  perTola: number;
  per10Gram: number;
}

interface Gold22K {
  perTola: number;
  per10Gram: number;
}

interface TodayGoldRateProps {
  rates: {
    gold: {
      gold24K: Gold24K;
      gold22K: Gold22K;
    };
  };
}

export function TodayGoldRate({ rates }: TodayGoldRateProps) {
  const gold24K = rates?.gold?.gold24K;
  const gold22K = rates?.gold?.gold22K;

  const columns = [
    { title: "Gold Type", dataIndex: "type", key: "type" },
    { title: "Per Tola", dataIndex: "perTola", key: "perTola", align: "right" },
    {
      title: "Per 10 Gram",
      dataIndex: "per10Gram",
      key: "per10Gram",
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
        Today's Gold Rate
      </h3>
      <Table
        columns={columns as any}
        dataSource={
          rates
            ? [
                {
                  type: "24K Gold",
                  perTola: gold24K?.perTola ? gold24K.perTola.toLocaleString() : "NPR 0",
                  per10Gram: gold24K?.per10Gram ? gold24K.per10Gram.toLocaleString() : "NPR 0",
                },
                {
                  type: "22K Gold",
                  perTola: gold22K?.perTola ? gold22K.perTola.toLocaleString() : "NPR 0",
                  per10Gram: gold22K?.per10Gram ? gold22K.per10Gram.toLocaleString() : "NPR 0",
                },
              ]
            : []
        }
        style={{ margin: 0 }}
        pagination={false}
      >
        {columns?.map((column: any) => ({
          ...column,
          render: (text: any, record: any) => {
            if (
              column.dataIndex === "perTola" ||
              column.dataIndex === "per10Gram"
            ) {
              return (
                <span style={{ color: "#1890ff" }}>
                  {text ? `NPR ${text}` : "NPR 0"}
                </span>
              );
            }
            return text;
          },
        }))}
      </Table>
    </Card>
  );
}