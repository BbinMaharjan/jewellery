/**
 * Nepali (Bikram Sambat) date helpers backed by `nepali-date-converter`
 * for accurate AD <-> BS conversions.
 */

import NepaliDate from "nepali-date-converter";

// Nepali month names in Nepali script, indexed by BS month (0 = Baishakh).
const NEPALI_MONTHS = [
  "बैशाख",
  "जेठ",
  "असार",
  "श्रावण",
  "भाद्र",
  "आश्विन",
  "कार्तिक",
  "मंसिर",
  "पौष",
  "माघ",
  "फाल्गुण",
  "चैत्र",
] as const;

// Nepali weekdays starting from Sunday.
export const NEPALI_WEEKDAYS = [
  "आइतबार",
  "सोमबार",
  "मंगलबार",
  "बुधबार",
  "बिहिबार",
  "शुक्रबार",
  "शनिबार",
] as const;

export interface NepaliDateInfo {
  year: number;
  month: number; // 1-12
  day: number;
  monthName: string;
}

function asValidDate(date: Date): Date {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new RangeError("Invalid Gregorian date");
  }
  return date;
}

/**
 * Parses a `YYYY-MM-DD` input value into a local Date at midnight,
 * avoiding UTC/local timezone day-shift issues.
 */
export function parseDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * Formats a Date as `YYYY-MM-DD` using local calendar fields for date inputs.
 */
export function formatDateInput(date: Date): string {
  const d = asValidDate(date);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

/**
 * Converts a Gregorian date to Nepali date.
 * Returns the Nepali date equivalent.
 */
export function gregorianToNepali(gregorianDate: Date): NepaliDateInfo {
  const bs = new NepaliDate(asValidDate(gregorianDate)).getBS();

  return {
    year: bs.year,
    month: bs.month + 1,
    day: bs.date,
    monthName: NEPALI_MONTHS[bs.month] ?? "",
  };
}

/**
 * Formats a Nepali date into a display string like "२९ मंसिर २०८३"
 */
export function formatNepaliDate(date: Date): string {
  return new NepaliDate(asValidDate(date)).format("D MMMM YYYY", "np");
}

/**
 * Formats a Nepali weekday name like "बिहिबार"
 */
export function formatNepaliWeekday(date: Date): string {
  return new NepaliDate(asValidDate(date)).format("ddd", "np");
}

/**
 * Formats English date like "December 14, 2026"
 */
export function formatEnglishDate(date: Date): string {
  const validDate = asValidDate(date);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return validDate.toLocaleDateString("en-US", options);
}

/**
 * Gets both English and Nepali date strings for a given date
 */
export function getDateStrings(date: Date = new Date()) {
  return {
    english: formatEnglishDate(date),
    nepali: formatNepaliDate(date),
  };
}

export interface RateDateLabels {
  adDateLabel: string;
  adWeekday: string;
  bsDateLabel: string;
  bsWeekday: string;
}

/**
 * Builds all AD/BS display labels for a rate date.
 * Accepts either a Date or a `YYYY-MM-DD` input value.
 */
export function getRateDateLabels(
  dateInput: Date | string,
): RateDateLabels | null {
  const date =
    typeof dateInput === "string" ? parseDateInput(dateInput) : dateInput;
  if (!date || Number.isNaN(date.getTime())) return null;

  return {
    adDateLabel: formatEnglishDate(date),
    adWeekday: date.toLocaleDateString("en-US", { weekday: "long" }),
    bsDateLabel: formatNepaliDate(date),
    bsWeekday: `(${formatNepaliWeekday(date)})`,
  };
}
