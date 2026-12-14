"use client";

import { Header } from "@/components/public/header";
import { HeroSection } from "@/components/public/hero-section";
import { TodayGoldRate } from "@/components/public/today-gold-rate";
import { TodaySilverRate } from "@/components/public/today-silver-rate";
import { RateInfo } from "@/components/public/rate-info";
import { HistoricalRatePreview } from "@/components/public/historical-rate-preview";
import { AboutSection } from "@/components/public/about-section";
import { ContactSection } from "@/components/public/contact-section";
import { Footer } from "@/components/public/footer";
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
            <TodayGoldRate rates={null} />
            <TodaySilverRate rates={null} />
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
          <TodayGoldRate rates={data?.goldRates ?? null} />
          <TodaySilverRate rates={data?.silverRates ?? null} />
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