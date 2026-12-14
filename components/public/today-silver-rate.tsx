"use client";

import { Card, Table } from "antd";

interface SilverRate {
  perTola: number;
  per10Gram: number;
}

interface TodaySilverRateProps {
  rates: {
    silver: SilverRate;
  };
}

export function TodaySilverRate({ rates }: TodaySilverRateProps) {
  const silver = rates?.silver;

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
        Today's Silver Rate
      </h3>
      <Table
        columns={[
          { title: "Silver Type", dataIndex: "type", key: "type" },
          {
            title: "Per Tola",
            dataIndex: "perTola",
            key: "perTola",
            align: "right",
          },
          {
            title: "Per 10 Gram",
            dataIndex: "per10Gram",
            key: "per10Gram",
            align: "right",
          },
        ]}
        dataSource={silver}
        style={{ margin: 0 }}
        pagination={false}
      >
        {silver?.map(
          (column: any): React.ReactNode => ({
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
          }),
        )}
      </Table>
    </Card>
  );
}