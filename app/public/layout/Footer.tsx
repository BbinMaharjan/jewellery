"use client";

import React from "react";
import Image from "next/image";
import { Skeleton } from "antd";
import { useLandingData } from "../landing-data";

function ScenicSkylineDivider() {
  return (
    <div className="relative w-full overflow-hidden leading-none select-none pointer-events-none pt-2 sm:pt-3">
      <svg
        viewBox="0 0 1440 165"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-20 sm:h-24 md:h-28 preserve-3d"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2B96C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#C98A2E" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="templeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C98A2E" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#9E6214" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Himalayan Mountain Range (Full Length) */}
        <g fill="url(#mountainGrad)">
          <path d="M 0 120 L 55 94 L 105 108 L 170 72 L 235 102 L 300 78 L 365 108 L 430 84 L 500 112 L 570 74 L 640 104 L 710 86 L 775 56 L 845 98 L 915 78 L 980 108 L 1050 70 L 1120 102 L 1190 62 L 1260 96 L 1330 78 L 1390 100 L 1440 86 L 1440 165 L 0 165 Z" />
          {/* Snow Highlights */}
          <path
            d="M 170 72 L 188 88 L 174 86 L 162 90 Z"
            fill="#F6E6C8"
            opacity="0.6"
          />
          <path
            d="M 775 56 L 796 76 L 780 73 L 766 78 Z"
            fill="#F6E6C8"
            opacity="0.6"
          />
          <path
            d="M 1050 70 L 1070 88 L 1055 85 L 1042 89 Z"
            fill="#F6E6C8"
            opacity="0.6"
          />
          <path
            d="M 1190 62 L 1210 81 L 1195 78 L 1182 82 Z"
            fill="#F6E6C8"
            opacity="0.6"
          />
        </g>

        {/* Kathmandu Valley Temple & Stupa Silhouettes (Full Length) */}
        <g fill="url(#templeGrad)">
          {/* Far Left Small Shrine */}
          <path d="M 20 120 L 55 94 L 90 120 Z" />
          <rect x="52" y="87" width="6" height="10" />
          <rect x="30" y="120" width="50" height="28" />

          {/* Left Multi-Tiered Pagoda */}
          <rect x="300" y="58" width="5" height="16" />
          <polygon points="302.5,48 297,58 308,58" />
          <path d="M 270 82 L 302.5 66 L 335 82 Z" />
          <rect x="283" y="82" width="39" height="14" />
          <path d="M 258 104 L 302.5 86 L 347 104 Z" />
          <rect x="272" y="104" width="61" height="18" />
          <path d="M 248 128 L 302.5 108 L 357 128 Z" />
          <rect x="262" y="128" width="81" height="28" />

          {/* Center-Left Stupa */}
          <path d="M 520 124 L 560 94 L 600 124 Z" />
          <rect x="556" y="82" width="8" height="14" />
          <rect x="532" y="124" width="56" height="28" />

          {/* Center Pagoda */}
          <rect x="752" y="64" width="5" height="14" />
          <polygon points="754.5,55 749,64 760,64" />
          <path d="M 722 88 L 754.5 72 L 787 88 Z" />
          <rect x="735" y="88" width="39" height="14" />
          <path d="M 710 112 L 754.5 94 L 799 112 Z" />
          <rect x="724" y="112" width="61" height="24" />

          {/* Right Stupa / Shrine */}
          <path d="M 945 128 L 975 104 L 1005 128 Z" />
          <rect x="972" y="95" width="6" height="10" />
          <rect x="955" y="128" width="40" height="22" />

          {/* Small Middle Temple */}
          <path d="M 1020 122 L 1052 100 L 1084 122 Z" />
          <path d="M 1028 106 L 1052 88 L 1076 106 Z" />
          <rect x="1050" y="79" width="4" height="10" />
          <rect x="1032" y="122" width="40" height="26" />

          {/* Tall Multi-Tiered Pagoda Temple */}
          <rect x="1152" y="26" width="5" height="14" />
          <polygon points="1154.5,18 1150,27 1159,27" />
          {/* Top Roof Tier */}
          <path d="M 1122 54 L 1154.5 34 L 1187 54 Z" />
          <rect x="1134" y="54" width="41" height="12" />
          {/* Middle Roof Tier */}
          <path d="M 1110 80 L 1154.5 58 L 1199 80 Z" />
          <rect x="1126" y="80" width="57" height="16" />
          {/* Lower Roof Tier */}
          <path d="M 1098 108 L 1154.5 86 L 1211 108 Z" />
          <rect x="1116" y="108" width="77" height="35" />
        </g>

        {/* Gold Rim Curve */}
        <path
          d="M 0 112 C 260 62, 540 128, 860 132 C 1120 136, 1300 118, 1440 94 L 1440 165 L 0 165 Z"
          fill="#D99B26"
        />

        {/* Deep Maroon Main Footer Wave */}
        <path
          d="M 0 118 C 260 68, 540 134, 860 138 C 1120 142, 1300 124, 1440 100 L 1440 165 L 0 165 Z"
          fill="#4A0E0E"
        />
      </svg>
    </div>
  );
}

function getTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `tel:+977${digits}`;
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function Footer() {
  const { settings, isSettingsLoading } = useLandingData();
  const taglineParts = settings.tagline
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
  const phoneNumbers = settings.phones
    .split("|")
    .map((phone) => phone.trim())
    .filter(Boolean);

  return (
    <footer id="contact" className="relative z-10">
      {/* Temple Wave Transition */}
      <ScenicSkylineDivider />

      {/* Main Maroon Footer Container */}
      <div className="bg-[#4A0E0E] text-[#FDF8F0] pt-2 pb-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 items-center">
            {/* Column 1: Brand Lockup */}
            <div className="flex items-center justify-center md:justify-end md:pr-10 gap-3.5">
              <Image
                src="/images/logo.png"
                alt="D Square Jewellers logo"
                width={240}
                height={160}
                className="h-12 sm:h-14 w-auto shrink-0 object-contain"
              />
              <div>
                {isSettingsLoading ? (
                  <div className="flex flex-col gap-2">
                    <Skeleton.Input
                      active
                      size="large"
                      style={{ width: 200, maxWidth: "70vw", height: 26 }}
                    />
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 160, maxWidth: "70vw" }}
                    />
                  </div>
                ) : (
                  <>
                    <h2
                      className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {settings.shopName}
                    </h2>
                    <p
                      className="mt-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#E8D5B7]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {taglineParts.map((part, index) => (
                        <React.Fragment key={`${part}-${index}`}>
                          {index > 0 && (
                            <>
                              {" "}
                              <span className="text-[#E5A93B]">|</span>{" "}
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

            {/* Column 2: Market Update Info & Contact Details */}
            <div className="md:border-l md:border-[#D99B26]/60 md:pl-10 flex justify-center md:justify-start">
              <ul
                className="space-y-2 text-xs sm:text-[13px] text-[#FDF8F0]/95 max-w-sm"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {/* Refresh / Update Schedule */}
                <li className="flex items-start gap-3">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A93B] shrink-0 mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                    <path d="M16 16h5v5" />
                  </svg>
                  {isSettingsLoading ? (
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 240, maxWidth: "100%", height: 34 }}
                    />
                  ) : (
                    <span className="leading-snug">
                      {settings.updateNotice}
                    </span>
                  )}
                </li>

                {/* Location */}
                <li className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A93B] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  {isSettingsLoading ? (
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 150, maxWidth: "100%" }}
                    />
                  ) : (
                    <span>{settings.address}</span>
                  )}
                </li>

                {/* Phone Numbers */}
                <li className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A93B] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                  {isSettingsLoading ? (
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 190, maxWidth: "100%" }}
                    />
                  ) : (
                    <div className="flex flex-wrap items-center gap-x-2">
                      {phoneNumbers.map((phone, index) => (
                        <React.Fragment key={`${phone}-${index}`}>
                          {index > 0 && (
                            <span className="text-[#E5A93B]">|</span>
                          )}
                          <a
                            href={getTelHref(phone)}
                            className="hover:text-[#E5A93B] transition-colors"
                          >
                            {phone}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </li>

                {/* Email */}
                <li className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A93B] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  {isSettingsLoading ? (
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ width: 220, maxWidth: "100%" }}
                    />
                  ) : (
                    <a
                      href={`mailto:${settings.email}`}
                      className="hover:text-[#E5A93B] transition-colors break-all"
                    >
                      {settings.email}
                    </a>
                  )}
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-5 pt-4 border-t border-[#D99B26]/60">
            <p
              className="text-center text-xs sm:text-sm text-[#FDF8F0]/90"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              © 2026 D Square Jewellers. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
