"use client";

import { Header } from "@/components/public/header";
import { HeroSection } from "@/components/public/hero-section";
import { TodayGoldRate } from "@/components/public/today-gold-rate";
import { TodaySilverRate } from "@/components/public/today-silver-rate";
import { RateInfo } from "@/components/public/rate-info";
import { Footer } from "@/components/public/footer";
import { useState, useEffect } from "react";

export function HistoryContent() {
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
      <div>
        <Header />
        <main>
          <HeroSection />
          <div className="py-12">
            <TodayGoldRate rates={null} />
            <TodaySilverRate rates={null} />
            <RateInfo />
          </div>
          <Footer />
        </main>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <div className="py-12">
          <TodayGoldRate rates={rates?.[0] ?? null} />
          <TodaySilverRate rates={rates?.[0] ?? null} />
          <RateInfo />
        </div>
        <Footer />
      </main>
    </div>
  );
}