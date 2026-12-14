"use client";

import { useState, useEffect } from "react";
import { getDateStrings } from "../../utils/nepali-date";

export function CalendarBar() {
  const [englishDate, setEnglishDate] = useState(new Date());
  const [nepaliDate, setNepaliDate] = useState(() => getDateStrings());

  // Update English date every second for real-time clock
  useEffect(() => {
    const interval = setInterval(() => {
      setEnglishDate(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update Nepali date every minute (Nepali date changes based on Gregorian date)
  useEffect(() => {
    const interval = setInterval(() => {
      setNepaliDate(getDateStrings());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-8 md:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0 bg-[#F6E6CE] border-2 border-[#E5CFA8] rounded-full p-4">
        {/* Left Calendar - English with real-time clock */}
        <div className="flex flex-col items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D99B26"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="9" x2="21" y2="9" />
          </svg>
          <span className="font-bold text-lg" style={{ color: "#4A0E0E", fontFamily: "'Playfair Display', serif" }}>
            {englishDate.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="text-sm text-gray-600" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
            ({englishDate.toLocaleDateString("en-US", { weekday: "long" })})
          </span>
        </div>

        {/* Gold Vertical Divider (Desktop only) */}
        <div className="hidden md:block w-px h-14 bg-gradient-to-b from-[#D99B26] to-transparent"></div>

        {/* Right Calendar - Nepali Bikram Sambat with daily conversion */}
        <div className="flex flex-col items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D99B26"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="9" x2="21" y2="9" />
          </svg>
          <span className="font-bold text-lg" style={{ color: "#4A0E0E", fontFamily: "'Playfair Display', serif" }}>
            {nepaliDate.nepali}
          </span>
          <span className="text-sm text-gray-600" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
            (सोमबार)
          </span>
        </div>
      </div>
    </div>
  );
}