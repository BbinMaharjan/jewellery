"use client";

import React from "react";

function BullionBarsIllustration({ variant }: { variant: "gold" | "silver" }) {
  const isGold = variant === "gold";

  const topFace = isGold ? "#FFE484" : "#F8FAFC";
  const frontFace = isGold ? "#D9910D" : "#9CA3AF";
  const sideFace = isGold ? "#A66905" : "#6B7280";
  const highlight = isGold ? "#FFF5C0" : "#FFFFFF";
  const stampColor = isGold ? "#9A5E04" : "#4B5563";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 105"
      fill="none"
      className="w-32 sm:w-36 md:w-40 h-auto shrink-0 drop-shadow-[0_8px_10px_rgba(0,0,0,0.28)]"
      aria-hidden="true"
    >
      {/* Ground Contact Shadow */}
      <ellipse cx="90" cy="92" rx="74" ry="8" fill="rgba(0,0,0,0.25)" />

      {/* Back/Left Flat Bar */}
      <g transform="translate(8, 28)">
        {/* Top bevel */}
        <polygon
          points="14,14 66,4 88,16 36,28"
          fill={topFace}
          stroke={highlight}
          strokeWidth="0.8"
        />
        {/* Left side */}
        <polygon points="8,24 14,14 36,28 32,42" fill={sideFace} />
        {/* Front/right slope */}
        <polygon points="36,28 88,16 94,28 32,42" fill={frontFace} />
        {/* Subtle engraved lines */}
        <line
          x1="34"
          y1="15"
          x2="58"
          y2="10"
          stroke={stampColor}
          strokeWidth="1.2"
          opacity="0.55"
        />
      </g>

      {/* Top Diagonal Bar Resting Across */}
      <g transform="translate(64, 8)">
        {/* Top face */}
        <polygon
          points="12,18 42,4 96,46 66,64"
          fill={topFace}
          stroke={highlight}
          strokeWidth="0.9"
        />
        {/* Left vertical bevel */}
        <polygon points="6,32 12,18 66,64 62,78" fill={sideFace} />
        {/* Front/bottom bevel */}
        <polygon points="66,64 96,46 98,60 62,78" fill={frontFace} />
        {/* Specular shine edge */}
        <line
          x1="12"
          y1="18"
          x2="66"
          y2="64"
          stroke={highlight}
          strokeWidth="1.4"
          opacity="0.9"
        />
        {/* Engraved stamp detail */}
        <line
          x1="34"
          y1="17"
          x2="46"
          y2="11"
          stroke={stampColor}
          strokeWidth="1.4"
          opacity="0.6"
        />
        <line
          x1="39"
          y1="21"
          x2="51"
          y2="15"
          stroke={stampColor}
          strokeWidth="1.2"
          opacity="0.5"
        />
      </g>
    </svg>
  );
}

function SeamDiamondIcon({ variant }: { variant: "gold" | "silver" }) {
  const strokeColor = variant === "gold" ? "#6B3E08" : "#4A0E0E";
  const fillColor = variant === "gold" ? "#F7D98C" : "#E5E7EB";

  return (
    <div className="relative z-10 -my-3 flex items-center justify-center">
      <div className="bg-white/95 px-1.5 py-0.5 rounded-full shadow-xs">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 28 24"
          fill="none"
          className="w-5 h-4"
          aria-hidden="true"
        >
          <polygon
            points="7,3 21,3 26,9 14,21 2,9"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="2"
            y1="9"
            x2="26"
            y2="9"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <polyline
            points="7,3 10,9 14,21 18,9 21,3"
            stroke={strokeColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

interface RateCardProps {
  title: string;
  variant: "gold" | "silver";
  tolaRate: string;
  tenGramRate: string;
}

function BullionCard({ title, variant, tolaRate, tenGramRate }: RateCardProps) {
  const isGold = variant === "gold";

  return (
    <article
      className={`rounded-2xl overflow-hidden bg-white border ${
        isGold ? "border-[#D99B26]/80" : "border-[#B8BCC2]"
      } shadow-[0_6px_20px_rgba(74,14,14,0.08)] hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(74,14,14,0.14)] transition-all duration-300`}
    >
      {/* Top Metallic Header */}
      <div
        className={`px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 ${
          isGold
            ? "bg-gradient-to-r from-[#D58E0D] via-[#F2C357] to-[#C8820A]"
            : "bg-gradient-to-r from-[#B3B7BD] via-[#E4E7EB] to-[#A6ABB3]"
        }`}
      >
        <BullionBarsIllustration variant={variant} />

        <h3
          className="flex-1 text-center text-3xl sm:text-4xl font-bold tracking-tight text-[#4A0E0E] drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {title}
        </h3>
      </div>

      {/* Centered Diamond Icon Overlapping Seam */}
      <SeamDiamondIcon variant={variant} />

      {/* Bottom White Rate Body */}
      <div className="px-4 sm:px-6 pt-3 pb-5 sm:pb-6 bg-white">
        <div className="grid grid-cols-2 items-center divide-x divide-[#D5C3A8]">
          {/* Left Column: Per Tola */}
          <div className="pr-3 sm:pr-5 flex flex-col items-center text-center">
            <p
              className="text-xs sm:text-sm md:text-[15px] font-bold text-[#4A0E0E] mb-2.5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Per Tola (11.664 g)
            </p>
            <div
              className="w-full max-w-[210px] bg-[#4A0E0E] text-white font-bold text-lg sm:text-2xl md:text-[26px] py-2.5 sm:py-3 px-3 rounded-xl shadow-sm tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {tolaRate}
            </div>
          </div>

          {/* Right Column: Per 10 Grams */}
          <div className="pl-3 sm:pl-5 flex flex-col items-center text-center">
            <p
              className="text-xs sm:text-sm md:text-[15px] font-bold text-[#4A0E0E] mb-2.5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Per 10 Grams
            </p>
            <div
              className="w-full max-w-[210px] bg-[#4A0E0E] text-white font-bold text-lg sm:text-2xl md:text-[26px] py-2.5 sm:py-3 px-3 rounded-xl shadow-sm tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {tenGramRate}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function RateCards() {
  return (
    <section
      id="rates"
      aria-label="Today's Bullion Rates"
      className="py-4 md:py-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
          <BullionCard
            title="Gold 24K"
            variant="gold"
            tolaRate="NRs. 196,200"
            tenGramRate="NRs. 168,500"
          />

          <BullionCard
            title="Silver"
            variant="silver"
            tolaRate="NRs. 2,150"
            tenGramRate="NRs. 1,842"
          />
        </div>
      </div>
    </section>
  );
}
