"use client";

import React from "react";
import Image from "next/image";
import { Skeleton } from "antd";
import { useLandingData } from "../landing-data";

function formatNrs(value: number): string {
  return `NRs. ${value.toLocaleString("en-US")}`;
}

function formatRateOrPlaceholder(value: number, placeholder: string): string {
  return value > 0 ? formatNrs(value) : `NRs. ${placeholder}`;
}

function BullionBarsIllustration({ variant }: { variant: "gold" | "silver" }) {
  const isGold = variant === "gold";

  return (
    <Image
      src={isGold ? "/images/gold-bar.png" : "/images/sliver-bar.png"}
      alt={isGold ? "Gold bars" : "Silver bars"}
      width={1376}
      height={768}
      priority
      className="w-32 sm:w-40 md:w-44 h-auto shrink-0 select-none object-contain drop-shadow-[0_8px_12px_rgba(74,14,14,0.25)]"
    />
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
  loading?: boolean;
}

function BullionCard({
  title,
  variant,
  tolaRate,
  loading = false,
}: RateCardProps) {
  const isGold = variant === "gold";

  return (
    <article
      className={`rounded-2xl overflow-hidden bg-white border ${
        isGold ? "border-[#D99B26]/80" : "border-[#B8BCC2]"
      } shadow-[0_6px_20px_rgba(74,14,14,0.08)] hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(74,14,14,0.14)] transition-all duration-300`}
    >
      {/* Top Metallic Header */}
      <div
        className={`relative px-4 sm:px-5 pt-2.5 pb-1.5 sm:pt-3 sm:pb-2 flex items-center justify-between gap-2 overflow-hidden ${
          isGold
            ? "bg-gradient-to-r from-[#C87D0A] via-[#F2C357] to-[#D48D12]"
            : "bg-gradient-to-r from-[#ADB2B9] via-[#E6E9ED] to-[#B7BCC3]"
        }`}
      >
        {/* Subtle Radial Glow Behind Bars */}
        <div
          className={`pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 w-48 h-28 rounded-full blur-xl opacity-60 ${
            isGold ? "bg-[#FFF3B0]" : "bg-white"
          }`}
        />

        <div className="relative z-10 translate-y-1">
          <BullionBarsIllustration variant={variant} />
        </div>

        <h3
          className="relative z-10 flex-1 text-center text-2xl sm:text-3xl font-bold tracking-tight text-[#4A0E0E] drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {title}
        </h3>
      </div>

      {/* Centered Diamond Icon Overlapping Seam */}
      <SeamDiamondIcon variant={variant} />

      {/* Bottom White Rate Body */}
      <div className="px-4 sm:px-5 pt-2 pb-4 sm:pb-5 bg-white">
        <div className="flex justify-center">
          {/* Per Tola */}
          <div className="flex flex-col items-center text-center">
            <p
              className="text-xs sm:text-sm md:text-[15px] font-bold text-[#4A0E0E] mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Per Tola (11.664 g)
            </p>
            <div
              className="w-full max-w-[210px] bg-[#4A0E0E] text-white font-bold text-lg sm:text-xl md:text-2xl py-2 sm:py-2.5 px-3 rounded-xl shadow-sm tracking-tight flex items-center justify-center"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {loading ? (
                <Skeleton.Input
                  active
                  size="small"
                  style={{ width: "70%", height: 22 }}
                />
              ) : (
                tolaRate
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function RateCards() {
  const { rate, isRateLoading } = useLandingData();

  return (
    <section
      id="rates"
      aria-label="Today's Bullion Rates"
      className="pb-5 md:pb-7 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          <BullionCard
            title="Gold 24K"
            variant="gold"
            loading={isRateLoading}
            tolaRate={formatRateOrPlaceholder(
              rate.gold24K_perTola,
              "XXXXXX",
            )}
          />

          <BullionCard
            title="Silver"
            variant="silver"
            loading={isRateLoading}
            tolaRate={formatRateOrPlaceholder(rate.silver_perTola, "XXXX")}
          />
        </div>
      </div>
    </section>
  );
}
