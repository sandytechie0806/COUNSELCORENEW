/**
 * Unified Date Formatting Utility for CounselCore Corporate Portal
 * Standard format: DD-MMM-YYYY (e.g., 27-Nov-2026)
 */

export function formatDateDDMMMYYYY(d: Date | string = new Date()): string {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  let dateObj: Date;
  if (typeof d === "string") {
    // If already in DD-MMM-YYYY format, return as is
    if (/^\d{2}-[A-Za-z]{3}-\d{4}$/.test(d.trim())) {
      return d.trim();
    }
    dateObj = new Date(d);
    if (isNaN(dateObj.getTime())) {
      dateObj = new Date();
    }
  } else {
    dateObj = d;
  }

  const dd = String(dateObj.getDate()).padStart(2, "0");
  const mmm = months[dateObj.getMonth()];
  const yyyy = dateObj.getFullYear();
  return `${dd}-${mmm}-${yyyy}`;
}

export function formatRelativeOrDate(input: string): string {
  if (/\d{2}-[A-Za-z]{3}-\d{4}/.test(input)) return input;
  const now = new Date();
  const lower = input.toLowerCase();

  const daysMatch = lower.match(/(\d+)\s+day/);
  if (daysMatch) {
    now.setDate(now.getDate() - parseInt(daysMatch[1], 10));
  } else if (lower.includes("week")) {
    now.setDate(now.getDate() - 7);
  }

  const prefix = lower.startsWith("saved") ? "Saved" : lower.startsWith("closed") ? "Closed" : "Posted";
  return `${prefix} ${formatDateDDMMMYYYY(now)}`;
}
