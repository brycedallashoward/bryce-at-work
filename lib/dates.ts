export function daysUntil(isoDateStr: string): number {
  const target = new Date(isoDateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function isPast(isoDateStr: string): boolean {
  return daysUntil(isoDateStr) < 0;
}

export function isWithinDays(isoDateStr: string, days: number): boolean {
  const d = daysUntil(isoDateStr);
  return d >= 0 && d <= days;
}
