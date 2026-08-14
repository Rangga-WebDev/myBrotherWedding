/** @format */

type ClassValue = string | number | null | false | undefined;

/** Minimal className combiner (no external dependency). */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Format an ISO date into an Indonesian long date, e.g. "12 September 2026". */
export function formatDate(
  iso: string,
  locale = "id-ID",
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(iso));
}
