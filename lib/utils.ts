export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatMonthYear(month: number, year: number): string {
  const d = new Date(year, month - 1, 1);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function formatMonthYearRange(
  startMonth?: number,
  startYear?: number,
  endMonth?: number,
  endYear?: number
): string {
  if (!startMonth || !startYear) return "";
  const start = formatMonthYear(startMonth, startYear);
  if (!endMonth || !endYear) return `${start} - Present`;
  return `${start} - ${formatMonthYear(endMonth, endYear)}`;
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
