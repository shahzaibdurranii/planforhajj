export type TimeframeKey = "1y" | "3y" | "5y" | "custom";

export const DEFAULT_TARGET = 1_300_000;

export const TIMEFRAMES: {
  key: TimeframeKey;
  label: string;
  months: number;
  caption: string;
}[] = [
  { key: "1y", label: "1 Year", months: 12, caption: "Intense & focused" },
  { key: "3y", label: "3 Years", months: 36, caption: "Balanced pace" },
  { key: "5y", label: "5 Years", months: 60, caption: "Effortless & steady" },
];

export const CUSTOM_MONTHS_MIN = 3;
export const CUSTOM_MONTHS_MAX = 120;

export function monthsToDays(months: number): number {
  return Math.max(1, Math.round((months * 365) / 12));
}

export interface HajjPlan {
  target: number;
  months: number;
  days: number;
  daily: number;
  monthly: number;
  weekly: number;
}

export function computePlan(target: number, months: number): HajjPlan {
  const safeTarget = Math.max(0, Math.floor(target));
  const safeMonths = Math.max(1, Math.floor(months));
  const days = monthsToDays(safeMonths);

  return {
    target: safeTarget,
    months: safeMonths,
    days,
    daily: Math.ceil(safeTarget / days),
    monthly: Math.ceil(safeTarget / safeMonths),
    weekly: Math.ceil(safeTarget / (days / 7)),
  };
}

export function getMonths(key: TimeframeKey, customMonths: number): number {
  if (key === "custom") return customMonths;
  return TIMEFRAMES.find((t) => t.key === key)?.months ?? 12;
}

export function describeMonths(months: number): string {
  if (months < 12) return `${months} months`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (rest === 0) return `${years} ${years === 1 ? "year" : "years"}`;
  return `${years}y ${rest}m`;
}
