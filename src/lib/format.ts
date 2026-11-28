/** Date and time helpers. Event times are shown in the venue's time zone. */

export interface EventDateParts {
  weekday: string;
  day: string;
  month: string;
  monthYear: string;
  time: string;
}

export function formatEventDate(iso: string, timeZone: string): EventDateParts {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone, ...options }).format(date);
  return {
    weekday: part({ weekday: "long" }),
    day: part({ day: "numeric" }),
    month: part({ month: "long" }),
    monthYear: part({ month: "long", year: "numeric" }),
    time: part({ hour: "numeric", minute: "2-digit", timeZoneName: "short" }),
  };
}

/** Format a YYYY-MM-DD date without shifting it across time zones. */
export function formatIsoDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function yearOf(date: string): string {
  return date.slice(0, 4);
}
