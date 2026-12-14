import { Header } from "@/components/public/header";
import { HeroSection } from "@/components/public/hero-section";
import { TodayGoldRate } from "@/components/public/today-gold-rate";
import { TodaySilverRate } from "@/components/public/today-silver-rate";
import { RateInfo } from "@/components/public/rate-info";
import { HistoricalRatePreview } from "@/components/public/historical-rate-preview";
import { AboutSection } from "@/components/public/about-section";
import { ContactSection } from "@/components/public/contact-section";
import { Footer } from "@/components/public/footer";
import { useState, useEffect } from "react";

export const metadata = {
  title: "Jeweller Rate Management - Premium Rates",
  description: "Today's gold and silver rates in Nepal",
};

export default function HomePage() {
  const [goldRates, setGoldRates] = useState<any>(null);
  const [silverRates, setSilverRates] = useState<any>(null);
  const [latestRate, setLatestRate] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRates() {
      try {
        // Fetch latest published rates
        const rateResponse = await fetch("/api/rates/today", {
          method: "GET",
          credentials: "include",
        });
        const rateData = await rateResponse.json();
        setLatestRate(rateData.data);

        // Fetch gold and silver rates from the latest rate
        if (rateData.data) {
          setGoldRates({
            gold: {
              gold24K: {
                perTola: rateData.data.gold24K_perTola,
                per10Gram: rateData.data.gold24K_per10Gram,
              },
              gold22K: {
                perTola: rateData.data.gold22K_perTola,
                per10Gram: rateData.data.gold22K_per10Gram,
              },
            },
          });
          setSilverRates({
            silver: {
              perTola: rateData.data.silver_perTola,
              per10Gram: rateData.data.silver_per10Gram,
            },
          });
        }
      } catch (error: any) {
        console.error("Error fetching rates:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRates();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <HeroSection />
          <div className="py-12">
            <TodayGoldRate rates={goldRates} />
            <TodaySilverRate rates={silverRates} />
            <RateInfo />
            <HistoricalRatePreview />
            <AboutSection />
            <ContactSection />
          </div>
          <Footer />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main>
        <HeroSection />

        <div className="py-12">
          <TodayGoldRate rates={goldRates} />
          <TodaySilverRate rates={silverRates} />
          <RateInfo />

          <HistoricalRatePreview />

          <AboutSection />

          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
