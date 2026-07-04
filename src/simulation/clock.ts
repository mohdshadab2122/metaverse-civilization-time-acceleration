import type { SimDate, TimeScale } from "./types";

export const MONTH_NAMES = [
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
  "Dec"
];

export function advanceOneMonth(date: SimDate): SimDate {
  const nextMonthIndex = date.monthIndex + 1;
  const month = nextMonthIndex % 12;
  const year = 242 + Math.floor(nextMonthIndex / 12);

  return {
    year,
    month,
    monthIndex: nextMonthIndex
  };
}

export function formatSimDate(date: SimDate): string {
  return `${MONTH_NAMES[date.month]} ${String(date.year).padStart(4, "0")}`;
}

export function getTickInterval(speed: TimeScale): number {
  const intervals: Record<TimeScale, number> = {
    1: 1000,
    10: 650,
    100: 320,
    1000: 120
  };

  return intervals[speed];
}

export function scaleLabel(speed: TimeScale): string {
  return `x${speed}`;
}
