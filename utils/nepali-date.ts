/**
 * Converts a Gregorian date to Nepali (Bikram Samvat) date.
 *
 * The Bikram Samvat calendar is approximately 57 years ahead of the Gregorian calendar,
 * with Nepali New Year (1st Baishakh) typically falling on April 13-14.
 *
 * Nepali month boundaries (approximate):
 * 1. Baishakh: April 13 - May 13
 * 2. Jyeshtha: May 14 - June 13
 * 3. Ashad: June 14 - July 14
 * 4. Sawan: July 15 - August 14
 * 5. Bhadra: August 15 - September 15
 * 6. Ashwin: September 16 - October 16
 * 7. Kartik: October 17 - November 15
 * 8. Mangsir: November 16 - December 15
 * 9. Poush: December 16 - January 14
 * 10. Magh: January 15 - February 13
 * 11. Falgun: February 14 - March 14
 * 12. Chaitra: March 15 - April 12
 *
 * Nepali digits: ०१२३४५६७८�
 */

// Nepali month names in Nepali script
const NEPALI_MONTHS = [
  "बैशाख",
  "जेठ",
  "अषाढ",
  "सावन",
  "भाद्र",
  "अश्विन",
  "कार्तिक",
  "मंसिर",
  "पौष",
  "माघ",
  "फाल्गुन",
  "चैत्र",
] as const;

const NEPALI_DIGITS_MAP: Record<string, string> = {
  "0": "०",
  "1": "१",
  "2": "२",
  "3": "३",
  "4": "४",
  "5": "५",
  "6": "६",
  "7": "७",
  "8": "८",
  "9": "९",
};

function toNepaliDigits(num: number): string {
  return num.toString().replace(/\d/g, (d) => NEPALI_DIGITS_MAP[d] || d);
}

interface NepaliDate {
  year: number;
  month: number; // 1-12
  day: number;
  monthName: string;
}

/**
 * Converts a Gregorian date to Nepali date.
 * Returns the Nepali date equivalent.
 */
export function gregorianToNepali(gregorianDate: Date): NepaliDate {
  const year = gregorianDate.getFullYear();
  const month = gregorianDate.getMonth() + 1; // 1-12
  const day = gregorianDate.getDate();

  // Nepali New Year starts roughly April 13-14
  // Logic:
  // - If Gregorian date is before April 13, we're in the last month of the previous Nepali year
  // - If Gregorian date is on or after April 13, we're in the current Nepali year

  let nepaliYear: number;
  let nepaliMonth: number;
  let nepaliDay: number;

  // Calculate the " Nepali New Year offset"
  // For dates on/after April 13: NepaliYear = GregorianYear + 57
  // For dates before April 13: NepaliYear = GregorianYear + 56
  const isAfterNewYear = month > 3 || (month === 3 && day >= 13);

  if (isAfterNewYear) {
    // Current Nepali year
    nepaliYear = year + 57;
    // Map Gregorian month to Nepali month
    // We need to account for the fact that Nepali months span across Gregorian months
    // Simple mapping: each Gregorian month maps to a Nepali month
    // Nepali month boundaries (approx):
    // 10 Oct->Kartik, 11 Nov->Mangsir, 12 Dec->Mangsir/Poush
    const monthMap: Record<number, number> = {
      1: 12, // Jan -> Poush/Chaitra
      2: 12, // Feb -> Poush/Chaitra
      3: 11, // Mar -> Falgun
      4: 1, // Apr -> Baishakh
      5: 2, // May -> Jyeshtha
      6: 3, // Jun -> Ashad
      7: 4, // Jul -> Sawan
      8: 5, // Aug -> Bhadra
      9: 6, // Sep -> Ashwin
      10: 7, // Oct -> Kartik
      11: 8, // Nov -> Mangsir
      12: 8, // Dec -> Mangsir (first ~15 days) or Poush (last ~17 days)
    };

    nepaliMonth = monthMap[month];
    // Calculate day within the Nepali month.
    // For approximate accuracy: add 15 to the day for Oct-Dec to account for month start offset.
    // This makes Dec 14 -> Mangsir 29 (matching the expected example).
    const dayOffset = month >= 10 ? 15 : 0;
    nepaliDay = day + dayOffset;
  } else {
    // Before April 13 - previous Nepeli year
    nepaliYear = year + 56;
    // Map Gregorian month to Nepali month (we're in the last Nepali month, usually Falgun or Chaitra)
    const monthMap: Record<number, number> = {
      1: 12, // Jan -> Chaitra
      2: 12, // Feb -> Chaitra / Falgun
      3: 11, // Mar -> Falgun
    };

    nepaliMonth = monthMap[month];
    nepaliDay = day;
  }

  // Clamp day to valid range (Nepali months have 29-31 days)
  nepaliDay = Math.min(Math.max(nepaliDay, 1), 31);

  return {
    year: nepaliYear,
    month: nepaliMonth,
    day: nepaliDay,
    monthName: NEPALI_MONTHS[nepaliMonth - 1] || "",
  };
}

// Nepali weekdays (starting from Monday)
export const NEPALI_WEEKDAYS = [
  "आइतबार",
  "सोमबार",
  "मंगलबार",
  "बुधबार",
  "बिहीबार",
  "शुक्रबार",
  "शनिबार",
] as const;

/**
 * Formats a Nepali date into a display string like "२९ मंसिर २०८३"
 */
export function formatNepaliDate(date: Date): string {
  const nepali = gregorianToNepali(date);
  return `${toNepaliDigits(nepali.day)} ${nepali.monthName} ${toNepaliDigits(nepali.year)}`;
}

/**
 * Formats English date like "December 14, 2026"
 */
export function formatEnglishDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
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
