import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FDF8F0] via-[#FAF1E2] to-[#F4E4CC] px-4 py-12 text-[#2B1412]">
      {/* Decorative Background Glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#D99B26]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#4A0E0E]/10 blur-3xl" />

      {/* Top & Bottom Gold Trims */}
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#B87D14] via-[#F2C96B] to-[#B87D14]" />
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#B87D14] via-[#F2C96B] to-[#B87D14]" />

      <div className="relative w-full max-w-xl text-center">
        <Image
          src="/images/logo.png"
          alt="D Square Jewellers logo"
          width={240}
          height={160}
          priority
          className="mx-auto h-24 w-auto object-contain sm:h-28"
        />

        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E5CFA8] bg-[#F6E6CE] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A611C] shadow-xs">
          Page Not Found
        </span>

        <h1
          className="mt-3 text-7xl font-bold leading-none tracking-tight text-[#4A0E0E] drop-shadow-[0_2px_0_rgba(255,255,255,0.65)] sm:text-8xl"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          404
        </h1>

        <div className="mx-auto mt-5 flex max-w-xs items-center justify-center gap-2">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D99B26]" />
          <span className="h-2 w-2 rotate-45 bg-[#D99B26]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D99B26]" />
        </div>

        <h2
          className="mt-5 text-2xl font-bold text-[#3A0A08] sm:text-3xl"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          This page has slipped away.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600 sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been
          moved. Return to the homepage to view today&apos;s Gold 24K and Silver
          rates.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C9932C] to-[#E5B84B] px-6 py-3 text-sm font-semibold text-[#2B1412] shadow-md transition hover:from-[#D8A136] hover:to-[#F0C860] sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <p className="mt-10 text-xs text-stone-500">
          © 2026 D Square Jewellers · Kirtipur, Kathmandu
        </p>
      </div>
    </main>
  );
}
