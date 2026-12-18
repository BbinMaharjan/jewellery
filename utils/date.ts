/**
 * Date helpers for formatting and parsing Gregorian (AD) dates.
 */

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
 * Gets formatted English date strings for a given date.
 */
export function getDateStrings(date: Date = new Date()) {
  return {
    english: formatEnglishDate(date),
  };
}

export interface RateDateLabels {
  adDateLabel: string;
  adWeekday: string;
}

/**
 * Builds AD display labels for a rate date.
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
  };
}
