export function formatArabicDate(value: string): string {
  const normalized = value.trim()
  if (!normalized) return ""

  const match = normalized.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return normalized

  const [, year, month, day] = match
  const latin = `${day} / ${month} / ${year}`

  return latin.replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])
}
