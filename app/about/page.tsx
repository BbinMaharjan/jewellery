import { AboutSection } from "@/components/public/about-section";
import { Footer } from "@/components/public/footer";
import { Header } from "@/components/public/header";

export const metadata = {
  title: "About Us - Jewellery Rate Management",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-12">
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}