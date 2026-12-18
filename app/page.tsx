export const metadata = {
  title: "D Square Jewellers | Gold, Silver & Diamonds",
  description: "Daily Gold 24K and Silver market rates in Kirtipur, Kathmandu.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
  },
};

import { Landing } from "@/app/public/landing";

export default function HomePage() {
  return <Landing />;
}
