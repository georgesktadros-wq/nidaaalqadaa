function normalizeText(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

function normalizeKnownDatePart(value: unknown) {
  const normalized = normalizeText(value)
  return normalized === "غير معروف" ? "" : normalized
}

export function toArabicDigits(value: string) {
  const map = {
    "0": "٠",
    "1": "١",
    "2": "٢",
    "3": "٣",
    "4": "٤",
    "5": "٥",
    "6": "٦",
    "7": "٧",
    "8": "٨",
    "9": "٩",
  } as const

  return value.replace(/[0-9]/g, (digit) => map[digit as keyof typeof map])
}

export function buildArabicDate(day?: unknown, month?: unknown, year?: unknown) {
  const d = normalizeKnownDatePart(day)
  const m = normalizeKnownDatePart(month)
  const y = normalizeText(year)

  if (!d && !m && !y) return ""
  if (!d && !m && y) return toArabicDigits(y)
  if (d && m && y) return toArabicDigits(`${d}/${m}/${y}`)
  if (!d && m && y) return toArabicDigits(`${m}/${y}`)
  if (d && !m && y) return toArabicDigits(`${d}/${y}`)
  return toArabicDigits([d, m, y].filter(Boolean).join("/"))
}

export function resolveGenderCheckValue(gender: unknown, target: "male" | "female") {
  const normalized = normalizeText(gender)
  if (target === "male") return normalized === "ذكر" ? "✓" : ""
  return normalized === "أنثى" ? "✓" : ""
}
