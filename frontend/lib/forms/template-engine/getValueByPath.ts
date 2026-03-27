export function getValueByPath(source: unknown, path: string): string {
  if (!source || !path) return ""

  const value = path.split(".").reduce<unknown>((current, key) => {
    if (current && typeof current === "object" && key in (current as Record<string, unknown>)) {
      return (current as Record<string, unknown>)[key]
    }
    return ""
  }, source)

  return typeof value === "string" ? value : ""
}
