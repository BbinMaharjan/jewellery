"use client";

import React from "react";
import { Skeleton } from "antd";
import { useLandingData } from "../landing-data";

function DiamondRingLogo({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 105"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Faceted Diamond Crown */}
      <polygon
        points="37,8 63,8 73,21 50,45 27,21"
        stroke="#D99B26"
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Diamond Horizontal Girdle */}
      <line
        x1="27"
        y1="21"
        x2="73"
        y2="21"
        stroke="#D99B26"
        strokeWidth="2.8"
      />
      {/* Diamond Internal Facets */}
      <polyline
        points="37,8 42,21 50,45 58,21 63,8"
        stroke="#D99B26"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="none"
      />
      <polyline
        points="42,21 50,8 58,21"
        stroke="#D99B26"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Outer Ring Band */}
      <path
        d="M 29 36 A 33 33 0 1 0 71 36"
        stroke="#D99B26"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Inner Ring Band */}
      <path
        d="M 33 42 A 25 25 0 1 0 67 42"
        stroke="#D99B26"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Header() {
  const { settings, isSettingsLoading } = useLandingData();
  const taglineParts = settings.tagline
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <header className="relative bg-gradient-to-b from-[#FDF8F0] to-[#FAF1E2] pt-5 pb-4 md:py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-10">
          {/* Left Horizontal Gold Line */}
          <div className="flex-1 max-w-[80px] sm:max-w-[160px] lg:max-w-[260px] h-[1px] bg-gradient-to-r from-transparent via-[#D99B26] to-[#D99B26]" />

          {/* Brand Lockup */}
          <div className="flex items-center gap-3 sm:gap-4 group focus:outline-none shrink-0">
            <DiamondRingLogo className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 transition-transform duration-300 group-hover:scale-105" />

            <div className="text-left sm:text-center">
              {isSettingsLoading ? (
                <div className="flex flex-col items-start gap-2 sm:items-center">
                  <Skeleton.Input
                    active
                    size="large"
                    style={{ width: 210, maxWidth: "60vw", height: 30 }}
                  />
                  <Skeleton.Input
                    active
                    size="small"
                    style={{ width: 170, maxWidth: "60vw" }}
                  />
                </div>
              ) : (
                <>
                  <h1
                    className="text-lg sm:text-2xl md:text-[2.15rem] font-bold leading-tight tracking-tight text-[#4A0E0E]"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    {settings.shopName}
                  </h1>
                  <p
                    className="mt-0.5 sm:mt-1 text-[9px] sm:text-xs md:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#4A0E0E]/85"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {taglineParts.map((part, index) => (
                      <React.Fragment key={`${part}-${index}`}>
                        {index > 0 && (
                          <>
                            {" "}
                            <span className="mx-0.5 sm:mx-1 text-[#D99B26]">
                              |
                            </span>{" "}
                          </>
                        )}
                        {part}
                      </React.Fragment>
                    ))}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right Horizontal Gold Line */}
          <div className="flex-1 max-w-[80px] sm:max-w-[160px] lg:max-w-[260px] h-[1px] bg-gradient-to-l from-transparent via-[#D99B26] to-[#D99B26]" />
        </div>
      </div>
    </header>
  );
}
