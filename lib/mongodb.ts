// Nepal timezone offset: UTC+5:45
// 5 hours 45 minutes in milliseconds
const NEPAL_TZ_OFFSET = 5.75 * 60 * 60 * 1000;

// Timezone helper: Normalize a Date to Nepal's local date
// This ensures the date is stored consistently without UTC shifting
export function normalizeToNepalDate(date: Date): Date {
  // Get the local time and add Nepal offset to counteract UTC conversion
  const nepalTime = new Date(date.getTime() + NEPAL_TZ_OFFSET);
  // Set hours, minutes, seconds, milliseconds to 0 to get the start of the day
  nepalTime.setUTCHours(0, 0, 0, 0);
  return nepalTime;
}

// Get the current date normalized to Nepal time
export function getNepalToday(): Date {
  return normalizeToNepalDate(new Date());
}

// Get Nepal date from a Date object, normalized to Nepal time
export function getNepalTodayFromDate(date: Date): Date | null {
  if (!date) return null;
  try {
    return normalizeToNepalDate(date);
  } catch (error) {
    console.error("Error normalizing date:", error);
    return null;
  }
}

// Normalize a date string to Nepal's local date
// Expected format: ISO string or Date string
export function getNepalDateFromString(dateString: string): Date | null {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return null;
    }
    return normalizeToNepalDate(date);
  } catch (error) {
    console.error("Error parsing date string:", error);
    return null;
  }
}