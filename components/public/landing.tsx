import { Header } from "./layout/Header";
import { CalendarBar } from "./layout/CalendarBar";
import { RateCards } from "./layout/RateCards";
import { Footer } from "./layout/Footer";
import { LandingDataProvider } from "./landing-data";

export function Landing() {
  return (
    <LandingDataProvider>
      <div>
        <Header />
        <CalendarBar />
        <RateCards />
        <Footer />
      </div>
    </LandingDataProvider>
  );
}
