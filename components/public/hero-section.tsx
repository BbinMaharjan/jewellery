import { Suspense } from "react";
import { Button, Card, Typography } from "antd";

const { Title } = Typography;

export function HeroSection() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            background: "#f5f5f5",
            padding: "20px 0",
            marginBottom: "24px",
            textAlign: "center",
          }}
        >
          <div
            style={{ maxWidth: "768px", margin: "0 auto", padding: "0 20px" }}
          >
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <Title
                level={1}
                style={{
                  margin: "0 0 16px",
                  fontSize: "36px",
                  fontWeight: "800",
                  color: "#6b7280",
                }}
              >
                Today's Gold & Silver Rates
              </Title>
              <p
                style={{
                  margin: "0 0 24px",
                  fontSize: "14px",
                  color: "#9ca3af",
                }}
              >
                Stay updated with the latest gold and silver prices.
              </p>
            </div>
          </div>
        </div>
      }
    >
      <Card
        bordered={false}
        style={{
          background: "linear-gradient(to bottom, #fff, #f5f5f5)",
          padding: "20px 0",
          marginBottom: "24px",
        }}
      >
        <div style={{ maxWidth: "768px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <Title
              level={1}
              style={{
                margin: "0 0 16px",
                fontSize: "36px",
                fontWeight: "800",
                color: "#18181b",
              }}
            >
              Today's Gold & Silver Rates
            </Title>
            <p
              style={{
                margin: "0 0 24px",
                fontSize: "14px",
                color: "#666666",
                maxWidth: "540px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Stay updated with the latest gold and silver prices. View daily
              market rates in Tola and 10 Gram measurements.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <Button
                style={{
                  padding: "12px 24px",
                  borderRadius: "6px",
                  background: "#1890ff",
                  color: "#fff",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
                href="/rates"
              >
                View Today's Rates
              </Button>
              <Button
                style={{
                  padding: "12px 24px",
                  borderRadius: "6px",
                  border: "1px solid #d9d9d9",
                  color: "#666666",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
                href="/rates/history"
              >
                View History
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </Suspense>
  );
}
