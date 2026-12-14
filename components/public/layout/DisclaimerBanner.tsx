"use client";

import React from "react";

export function DisclaimerBanner() {
  return (
    <section
      aria-label="Market Rate Disclaimer"
      className="py-4 md:py-5 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex justify-center">
        <div className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 bg-[#F6E6CE] border border-[#E5CFA8] rounded-full px-5 sm:px-8 py-2.5 shadow-2xs">
          {/* Solid Dark Maroon Info Circle with White 'i' */}
          <span
            className="w-5 h-5 rounded-full bg-[#4A0E0E] text-white flex items-center justify-center shrink-0 text-xs font-bold"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            aria-hidden="true"
          >
            i
          </span>

          <p
            className="text-xs sm:text-sm md:text-[15px] italic font-medium text-[#4A0E0E] text-center leading-snug"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Rates may vary slightly by local market conditions.
          </p>
        </div>
      </div>
    </section>
  );
}
