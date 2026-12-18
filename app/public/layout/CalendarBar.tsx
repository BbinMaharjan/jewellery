"use client";

import React, { useState, useEffect } from "react";
import { Skeleton } from "antd";
import { formatEnglishDate } from "../../../utils/date";
import { useLandingData } from "../landing-data";

function DateSkeleton({ width }: { width: number }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <Skeleton.Input active size="small" style={{ width, height: 18 }} />
      <Skeleton.Input
        active
        size="small"
        style={{ width: Math.round(width * 0.45), height: 12 }}
      />
    </div>
  );
}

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
      <rect x="6.5" y="12" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="11" y="12" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="15.5" y="12" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="6.5" y="16" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="11" y="16" width="2" height="2" fill="#4A0E0E" stroke="none" />
      <rect x="15.5" y="16" width="2" height="2" fill="#4A0E0E" stroke="none" />
    </svg>
  );
}

function splitDateAndDay(raw: string, fallbackDay: string) {
  // Handles formats like "December 14, 2026 (Monday)" or "December 14, 2026, Monday"
  const parenMatch = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    return { date: parenMatch[1].trim(), day: parenMatch[2].trim() };
  }
  return { date: raw.trim(), day: fallbackDay };
}

export function CalendarBar() {
  const { rate, isRateLoading } = useLandingData();

  // Initial state is deterministic so the page can be prerendered with
  // Cache Components. The current date is read after mount in the effect.
  const [today, setToday] = useState<{
    english: string;
    englishWeekday: string;
  } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setToday({
        english: formatEnglishDate(now),
        englishWeekday: now.toLocaleDateString("en-US", {
          weekday: "long",
        }),
      });
    };

    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, []);

  const stripOuterParens = (value: string) =>
    value.trim().replace(/^\((.*)\)$/, "$1").trim();

  // Prefer the date attached to the latest published rate; fall back to the
  // browser's current date while the API data is loading or unavailable.
  const english = splitDateAndDay(
    rate.adDateLabel || today?.english || "",
    stripOuterParens(rate.adWeekday) || today?.englishWeekday || "",
  );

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
          <div className="flex items-center justify-center gap-4 bg-[#F6E6CE] border border-[#E5CFA8] rounded-full px-10 py-3.5 shadow-sm min-w-[340px]">
            <CalendarGridIcon className="w-7 h-7 shrink-0" />
            <div className="text-center">
              {isRateLoading ? (
                <DateSkeleton width={150} />
              ) : (
                <>
                  <p
                    className="text-lg font-bold text-[#4A0E0E] leading-snug"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    {english.date}
                  </p>
                  <p
                    className="text-xs font-medium text-[#4A0E0E]/80"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    ({english.day})
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right Gold Line */}
          <div className="flex-1 max-w-[140px] h-[1px] bg-gradient-to-l from-transparent via-[#D99B26] to-[#D99B26]" />
        </div>

        {/* MOBILE VIEW: Single Pill */}
        <div className="flex md:hidden">
          <div className="w-full flex items-center justify-center gap-3.5 bg-[#F6E6CE] border border-[#E5CFA8] rounded-full px-6 py-2.5 shadow-sm">
            <CalendarGridIcon className="w-6 h-6 shrink-0" />
            <div className="text-center">
              {isRateLoading ? (
                <DateSkeleton width={140} />
              ) : (
                <>
                  <p
                    className="text-base font-bold text-[#4A0E0E] leading-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {english.date}
                  </p>
                  <p
                    className="text-[11px] font-medium text-[#4A0E0E]/80"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    ({english.day})
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
