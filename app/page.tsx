export const metadata = {
  title: "D Square Jewellers",
  description: "Daily Gold 24K and Silver market rates in Kirtipur, Kathmandu.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: "/images/logo.png",
  },
};

import { Landing } from "@/app/public/landing";

export default function HomePage() {
  return <Landing />;
}
