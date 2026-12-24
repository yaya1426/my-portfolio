import type { Work, YearMonth } from "@/data/types";

// UTC keeps the output identical on the server and in the browser.
const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatMonth(value: YearMonth): string {
  const [year, month] = value.split("-").map(Number);
  return monthYear.format(new Date(Date.UTC(year, month - 1, 1)));
}

export function formatPeriod({ from, to, note }: Work["period"]): string {
  if (!from) return "";
  const start = note ? `${formatMonth(from)} (${note})` : formatMonth(from);
  if (from === to) return start;
  return `${start} – ${to ? formatMonth(to) : "Present"}`;
}
