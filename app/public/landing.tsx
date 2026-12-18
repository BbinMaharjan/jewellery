import { Header } from "./layout/Header";
import { CalendarBar } from "./layout/CalendarBar";
import { RateCards } from "./layout/RateCards";
import { Footer } from "./layout/Footer";
import { LandingDataProvider } from "./landing-data";

export function Landing() {
  return (
    <LandingDataProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-gradient-to-b from-[#FDF8F0] via-[#FAF1E2] to-[#F6E9D3]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-28 z-0 h-64 w-64 rounded-full bg-[#D99B26]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 z-0 h-72 w-72 rounded-full bg-[#4A0E0E]/5 blur-3xl"
        />

        <Header />
        <main className="relative z-10 flex-1">
          <CalendarBar />
          <RateCards />
        </main>
        <Footer />
      </div>
    </LandingDataProvider>
  );
}
