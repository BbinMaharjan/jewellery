"use client";

import { useState, useEffect } from "react";

function CalendarGridIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#4A0E0E"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="17" rx="2.5" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="3" y1="9" x2="21" y2="9" />
      {/* Mini date grid squares */}
      <rect x="6.5" y="12" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="11" y="12" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="15.5" y="12" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="6.5" y="16" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="11" y="16" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="15.5" y="16" width="2" height="2" fill="#4A0E0E" stroke="none" />
    </svg>
  );
}

export function CalendarBar() {
  const [dateInfo, setDateInfo] = useState({
    fullDate: "December 14, 2026",
    weekday: "Monday",
  });

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      setDateInfo({
        fullDate: now.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        weekday: now.toLocaleDateString("en-US", { weekday: "long" }),
      });
    };

    updateDate();
    // Refresh once every minute instead of every second to avoid unnecessary re-renders
    const interval = setInterval(updateDate, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="Current Date"
      className="py-5 md:py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* DESKTOP VIEW: Single Unified Pill with Flanking Gold Lines */}
        <div className="hidden md:flex items-center justify-center gap-6">
          {/* Left Gold Line */}
          <div className="flex-1 max-w-[140px] h-[1px] bg-gradient-to-r from-transparent via-[#D99B26] to-[#D99B26]" />

          {/* Unified Pill Container */}
          <div className="flex items-center justify-between bg-[#F6E6CE] border border-[#E5CFA8] rounded-full px-10 py-3.5 shadow-sm min-w-[660px]">
            {/* English Date */}
            <div className="flex items-center gap-4 pr-8">
              <CalendarGridIcon className="w-7 h-7 shrink-0" />
              <div className="text-center">
                <p
                  className="text-lg font-bold text-[#4A0E0E] leading-snug"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {dateInfo.fullDate}
                </p>
                <p
                  className="text-xs font-medium text-[#4A0E0E]/80"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  ({dateInfo.weekday})
                </p>
              </div>
            </div>

            {/* Center Vertical Divider */}
            <div className="w-[1px] h-10 bg-[#8C6D46]/40 shrink-0" />

            {/* Nepali Bikram Sambat Date */}
            <div className="flex items-center gap-4 pl-8">
              <CalendarGridIcon className="w-7 h-7 shrink-0" />
              <div className="text-center">
                <p
                  className="text-lg font-bold text-[#4A0E0E] leading-snug"
                  style={{
                    fontFamily: "'Noto Sans Devanagari', sans-serif",
                  }}
                >
                  २९ मंसिर २०८३
                </p>
                <p
                  className="text-xs font-medium text-[#4A0E0E]/80"
                  style={{
                    fontFamily: "'Noto Sans Devanagari', sans-serif",
                  }}
                >
                  (सोमबार)
                </p>
              </div>
            </div>
          </div>

          {/* Right Gold Line */}
          <div className="flex-1 max-w-[140px] h-[1px] bg-gradient-to-l from-transparent via-[#D99B26] to-[#D99B26]" />
        </div>

        {/* MOBILE VIEW: Two Stacked Separate Pills with Diamond Divider */}
        <div className="flex md:hidden flex-col items-center gap-2.5">
          {/* Top Pill - English Date */}
          <div className="w-full flex items-center justify-center gap-3.5 bg-[#F6E6CE] border border-[#E5CFA8] rounded-full px-6 py-2.5 shadow-sm">
            <CalendarGridIcon className="w-6 h-6 shrink-0" />
            <div className="text-center">
              <p
                className="text-base font-bold text-[#4A0E0E] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {dateInfo.fullDate}
              </p>
              <p
                className="text-[11px] font-medium text-[#4A0E0E]/80"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                ({dateInfo.weekday})
              </p>
            </div>
          </div>

          {/* Subtle Horizontal Gold Line with Center Diamond Dot */}
          <div className="w-full flex items-center justify-center gap-2 px-4">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#D99B26]/70" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D99B26]" />
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#D99B26]/70" />
          </div>

          {/* Bottom Pill - Nepali Date */}
          <div className="w-full flex items-center justify-center gap-3.5 bg-[#F6E6CE] border border-[#E5CFA8] rounded-full px-6 py-2.5 shadow-sm">
            <CalendarGridIcon className="w-6 h-6 shrink-0" />
            <div className="text-center">
              <p
                className="text-base font-bold text-[#4A0E0E] leading-tight"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
              >
                २९ मंसिर २०८३
              </p>
              <p
                className="text-[11px] font-medium text-[#4A0E0E]/80"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
              >
                (सोमबार)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
