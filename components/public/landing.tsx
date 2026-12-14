import { Header } from "./layout/Header";
import { CalendarBar } from "./layout/CalendarBar";
import { RateCards } from "./layout/RateCards";
import { DisclaimerBanner } from "./layout/DisclaimerBanner";
import { Footer } from "./layout/Footer";

export function Landing() {
  return (
    <div>
      <Header />
      <CalendarBar />
      <RateCards />
      {/* <DisclaimerBanner /> */}
      <Footer />
    </div>
  );
}
