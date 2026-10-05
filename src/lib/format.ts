export function toNumber(value: string): number {
  const digits = value.replace(/[^\d]/g, "");
  if (!digits) return 0;
  return Number.parseInt(digits, 10);
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "0";
  return Math.floor(value).toLocaleString("en-US");
}

export function formatPKR(value: number): string {
  return `PKR ${formatNumber(value)}`;
}
