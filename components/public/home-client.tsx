"use client";

import { AboutSection } from "@/components/public/about-section";
import { ContactSection } from "@/components/public/contact-section";
import { Footer } from "@/components/public/footer";
import { HeroSection } from "@/components/public/hero-section";
import { HistoricalRatePreview } from "@/components/public/historical-rate-preview";
import { RateInfo } from "@/components/public/rate-info";
import { TodayGoldRate } from "@/components/public/today-gold-rate";
import { TodaySilverRate } from "@/components/public/today-silver-rate";
import { useTodayRate } from "@/hooks/use-today-rate";

export function HomeClient() {
  const { data, isLoading, isError } = useTodayRate();

  if (isLoading) {
    return null;
  }

  if (isError) {
    console.error("Error fetching today's rates");
    // Still render the page with null rates
    return (
      <>
        <main>
          <HeroSection />
          <div className="py-12">
            <TodayGoldRate
              rates={{
                gold: {
                  gold24K: { perTola: 0, per10Gram: 0 },
                  gold22K: { perTola: 0, per10Gram: 0 },
                },
              }}
            />
            <TodaySilverRate rates={{ silver: { perTola: 0, per10Gram: 0 } }} />
            <RateInfo />
            <HistoricalRatePreview />
            <AboutSection />
            <ContactSection />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main>
        <HeroSection />
        <div className="py-12">
          <TodayGoldRate
            rates={
              data?.goldRates ?? {
                gold: {
                  gold24K: { perTola: 0, per10Gram: 0 },
                  gold22K: { perTola: 0, per10Gram: 0 },
                },
              }
            }
          />
          <TodaySilverRate
            rates={
              data?.silverRates ?? { silver: { perTola: 0, per10Gram: 0 } }
            }
          />
          <RateInfo />
          <HistoricalRatePreview />
          <AboutSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
