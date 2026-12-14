import { ContactSection } from "@/components/public/contact-section";
import { Footer } from "@/components/public/footer";
import { Header } from "@/components/public/header";

export const metadata = {
  title: "Contact Us - Jewellery Rate Management",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-12">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}