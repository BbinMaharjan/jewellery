import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { HistoricalRatePreview } from "@/components/public/historical-rate-preview";
import { useState, useEffect } from "react";

export const metadata = {
  title: "Rate History",
  description: "Historical gold and silver rates",
};

export default function RatesHistoryPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await fetch("/api/rates/history?page=1&limit=10", {
          method: "GET",
          credentials: "include",
        });
        const data = await response.json();
        setLoading(false);
      } catch (error: any) {
        console.error("Error loading history:", error);
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="py-12">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "400px",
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
        </main>
        <Footer />
      </div>
    );
  }

  // Note: HistoricalRatePreview will fetch its own data
  // We just need to render it
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-12">
        <HistoricalRatePreview />
      </main>
      <Footer />
    </div>
  );
}