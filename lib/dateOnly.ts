// Dates saved without a time (leave days, comp-off days, birth date, joining date, issue date)
// arrive as 'YYYY-MM-DD'. new Date('YYYY-MM-DD') reads them as midnight UTC, so in a country
// behind UTC (for example Canada) they show as the day before. These helpers read them as a
// plain calendar day instead, so every viewer sees the date that was saved, wherever they are.

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/

// The saved day as a local Date at midnight, or null if the text is not a valid 'YYYY-MM-DD' day
export function parseDateOnly(value: string): Date | null {
  const m = DATE_ONLY.exec(value)
  if (!m) return null
  const year = Number(m[1])
  const month = Number(m[2]) - 1
  const day = Number(m[3])
  const d = new Date(year, month, day)
  // Reject days that do not exist (for example 2026-02-30 would roll over into March)
  if (d.getFullYear() !== year || d.getMonth() !== month || d.getDate() !== day) return null
  return d
}

// Formats a saved date for display, the same in every time zone.
// Anything that is not a plain 'YYYY-MM-DD' day is formatted exactly as the portal did before.
export function formatDateOnly(value: string, options?: Intl.DateTimeFormatOptions): string {
  const d = parseDateOnly(value) ?? new Date(value)
  return d.toLocaleDateString('en-IN', options)
}
