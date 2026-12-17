"use client";

import React from "react";
import { Skeleton } from "antd";
import { useLandingData } from "../landing-data";

function formatNrs(value: number): string {
  return `NRs. ${value.toLocaleString("en-US")}`;
}

function BullionBarsIllustration({ variant }: { variant: "gold" | "silver" }) {
  const isGold = variant === "gold";
  const prefix = isGold ? "gold-real" : "silver-real";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 230 130"
      fill="none"
      className="w-36 sm:w-44 md:w-48 h-auto shrink-0 select-none overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {/* Subtle Brushed Metal Micro-Grain Filter */}
        <filter
          id={`${prefix}-grain`}
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            seed={isGold ? 12 : 42}
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0"
            in="noise"
            result="coloredNoise"
          />
          <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" />
        </filter>

        {/* Soft Gaussian Blur for Ambient Occlusion Shadows */}
        <filter
          id={`${prefix}-blur`}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
        <filter
          id={`${prefix}-tight-blur`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="2.2" />
        </filter>

        {/* Top Face Studio Gradient */}
        <linearGradient
          id={`${prefix}-top`}
          x1="15%"
          y1="0%"
          x2="85%"
          y2="100%"
        >
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#FFF6B3" />
              <stop offset="28%" stopColor="#FCD34D" />
              <stop offset="65%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#FDE047" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#F1F5F9" />
              <stop offset="68%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#F8FAFC" />
            </>
          )}
        </linearGradient>

        {/* Diagonal Specular Reflection Band */}
        <linearGradient
          id={`${prefix}-specular`}
          x1="0%"
          y1="80%"
          x2="100%"
          y2="20%"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Left / Back Shaded Wall */}
        <linearGradient
          id={`${prefix}-wall-dark`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#9A4E04" />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="50%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="55%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </>
          )}
        </linearGradient>

        {/* Front / Right Lit Slope Wall */}
        <linearGradient
          id={`${prefix}-wall-lit`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="35%" stopColor="#B45309" />
              <stop offset="75%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#D97706" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="40%" stopColor="#94A3B8" />
              <stop offset="80%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </>
          )}
        </linearGradient>

        {/* Rounded Edge Chamfer Rim */}
        <linearGradient id={`${prefix}-rim`} x1="0%" y1="0%" x2="100%" y2="0%">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#FFFBEB" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* ================================================================= */}
      {/* GROUND CONTACT SHADOWS (Soft Diffused + Dark Core)                */}
      {/* ================================================================= */}
      <g filter={`url(#${prefix}-blur)`}>
        <ellipse
          cx="78"
          cy="113"
          rx="66"
          ry="9"
          fill="#1C0A00"
          opacity="0.55"
        />
        <ellipse
          cx="148"
          cy="115"
          rx="68"
          ry="10"
          fill="#1C0A00"
          opacity="0.6"
        />
      </g>
      <g filter={`url(#${prefix}-tight-blur)`}>
        <ellipse
          cx="74"
          cy="112"
          rx="52"
          ry="4.5"
          fill="#0F0500"
          opacity="0.65"
        />
        <ellipse
          cx="152"
          cy="114"
          rx="54"
          ry="5"
          fill="#0F0500"
          opacity="0.7"
        />
      </g>

      {/* ================================================================= */}
      {/* BAR 1 (LEFT / BOTTOM INGOT - MATCHING MOCKUP POSE)               */}
      {/* ================================================================= */}
      <g>
        {/* Left Trapezoid Wall */}
        <path
          d="M 14 96 L 26 70 Q 28 67 32 68 L 62 80 Q 64 81 63 85 L 54 111 Q 53 113 49 112 L 16 100 Q 13 99 14 96 Z"
          fill={`url(#${prefix}-wall-dark)`}
        />

        {/* Front / Right Trapezoid Wall */}
        <path
          d="M 62 80 L 144 62 Q 147 61 149 65 L 156 87 Q 157 90 153 91 L 54 112 Q 51 113 53 109 L 62 80 Z"
          fill={`url(#${prefix}-wall-lit)`}
        />

        {/* Top Flat Face */}
        <path
          d="M 28 68 L 106 51 Q 110 50 114 51 L 145 61 Q 148 62 144 64 L 63 82 Q 59 83 55 81 L 28 70 Q 25 69 28 68 Z"
          fill={`url(#${prefix}-top)`}
        />

        {/* Specular Light Reflection */}
        <path
          d="M 28 68 L 106 51 Q 110 50 114 51 L 145 61 Q 148 62 144 64 L 63 82 Q 59 83 55 81 L 28 70 Q 25 69 28 68 Z"
          fill={`url(#${prefix}-specular)`}
        />

        {/* Smooth Chamfered Edge Highlights */}
        <path
          d="M 28 68 L 106 51 Q 110 50 114 51 L 145 61"
          stroke={`url(#${prefix}-rim)`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 28 69 L 59 81 L 145 62"
          stroke={isGold ? "#FFFBEB" : "#FFFFFF"}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />
        <line
          x1="60"
          y1="82"
          x2="52"
          y2="111"
          stroke={isGold ? "#FDE68A" : "#FFFFFF"}
          strokeWidth="1.3"
          opacity="0.7"
        />
      </g>

      {/* ================================================================= */}
      {/* AMBIENT OCCLUSION SHADOW CAST BY TOP BAR ONTO BOTTOM BAR          */}
      {/* ================================================================= */}
      <g filter={`url(#${prefix}-tight-blur)`}>
        <polygon
          points="74,77 122,64 142,84 84,102"
          fill="#1A0900"
          opacity="0.58"
        />
      </g>

      {/* ================================================================= */}
      {/* BAR 2 (TOP RIGHT DIAGONAL INGOT WITH STAMPED MARKINGS)            */}
      {/* ================================================================= */}
      <g>
        {/* Left Long Sloped Wall */}
        <path
          d="M 76 47 L 89 23 Q 91 20 95 22 L 162 76 Q 165 78 164 82 L 154 111 Q 153 114 149 111 L 77 53 Q 74 51 76 47 Z"
          fill={`url(#${prefix}-wall-dark)`}
        />

        {/* Bottom / Front Short Wall */}
        <path
          d="M 162 77 L 212 58 Q 215 57 216 61 L 216 85 Q 216 88 212 90 L 154 112 Q 151 113 152 109 L 162 77 Z"
          fill={`url(#${prefix}-wall-lit)`}
        />

        {/* Top Polished Face */}
        <path
          d="M 91 21 L 136 9 Q 140 8 144 10 L 213 56 Q 216 58 212 60 L 164 78 Q 160 79 156 76 L 91 24 Q 88 22 91 21 Z"
          fill={`url(#${prefix}-top)`}
        />

        {/* Glossy Studio Sheen */}
        <path
          d="M 91 21 L 136 9 Q 140 8 144 10 L 213 56 Q 216 58 212 60 L 164 78 Q 160 79 156 76 L 91 24 Q 88 22 91 21 Z"
          fill={`url(#${prefix}-specular)`}
        />

        {/* Recessed Mint Stamp Border */}
        <path
          d="M 103 23 L 137 14 L 199 55 L 162 69 Z"
          fill="none"
          stroke={isGold ? "#92400E" : "#475569"}
          strokeWidth="0.9"
          opacity="0.45"
        />
        <path
          d="M 104 24 L 138 15 L 200 56"
          fill="none"
          stroke={isGold ? "#FEF9C3" : "#FFFFFF"}
          strokeWidth="0.8"
          opacity="0.7"
        />

        {/* Rounded Metallic Rim Highlights */}
        <path
          d="M 91 21 L 136 9 Q 140 8 144 10 L 213 56"
          stroke={`url(#${prefix}-rim)`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 90 23 L 160 77 L 213 58"
          stroke={isGold ? "#FFFBEB" : "#FFFFFF"}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.95"
        />
        <line
          x1="161"
          y1="78"
          x2="152"
          y2="111"
          stroke={isGold ? "#FDE68A" : "#FFFFFF"}
          strokeWidth="1.5"
          opacity="0.82"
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
  loading?: boolean;
}

function BullionCard({
  title,
  variant,
  tolaRate,
  tenGramRate,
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
        className={`relative px-4 sm:px-6 pt-3 pb-2 sm:pt-4 sm:pb-3 flex items-center justify-between gap-2 overflow-hidden ${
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
          className="relative z-10 flex-1 text-center text-3xl sm:text-4xl font-bold tracking-tight text-[#4A0E0E] drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]"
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
              className="w-full max-w-[210px] bg-[#4A0E0E] text-white font-bold text-lg sm:text-2xl md:text-[26px] py-2.5 sm:py-3 px-3 rounded-xl shadow-sm tracking-tight flex items-center justify-center"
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

          {/* Right Column: Per 10 Grams */}
          <div className="pl-3 sm:pl-5 flex flex-col items-center text-center">
            <p
              className="text-xs sm:text-sm md:text-[15px] font-bold text-[#4A0E0E] mb-2.5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Per 10 Grams
            </p>
            <div
              className="w-full max-w-[210px] bg-[#4A0E0E] text-white font-bold text-lg sm:text-2xl md:text-[26px] py-2.5 sm:py-3 px-3 rounded-xl shadow-sm tracking-tight flex items-center justify-center"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {loading ? (
                <Skeleton.Input
                  active
                  size="small"
                  style={{ width: "70%", height: 22 }}
                />
              ) : (
                tenGramRate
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
      className="py-4 md:py-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
          <BullionCard
            title="Gold 24K"
            variant="gold"
            loading={isRateLoading}
            tolaRate={formatNrs(rate.gold24K_perTola)}
            tenGramRate={formatNrs(rate.gold24K_per10Gram)}
          />

          <BullionCard
            title="Silver"
            variant="silver"
            loading={isRateLoading}
            tolaRate={formatNrs(rate.silver_perTola)}
            tenGramRate={formatNrs(rate.silver_per10Gram)}
          />
        </div>
      </div>
    </section>
  );
}
