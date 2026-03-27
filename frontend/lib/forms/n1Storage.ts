import type { N1Draft } from "@/types/forms/n1"
import { emptyN1Draft } from "@/types/forms/n1"

export const N1_DRAFT_STORAGE_KEY = "nidaa:n1:draft"

export function loadN1Draft(): N1Draft {
  if (typeof window === "undefined") return emptyN1Draft

  try {
    const raw = window.localStorage.getItem(N1_DRAFT_STORAGE_KEY)
    if (!raw) return emptyN1Draft

    const parsed = JSON.parse(raw) as Partial<N1Draft>

    return {
      deceased: {
        ...emptyN1Draft.deceased,
        ...(parsed.deceased ?? {}),
      },
      declarant: {
        ...emptyN1Draft.declarant,
        ...(parsed.declarant ?? {}),
      },
    }
  } catch {
    return emptyN1Draft
  }
}

export function saveN1Draft(draft: N1Draft) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(N1_DRAFT_STORAGE_KEY, JSON.stringify(draft))
}

export function clearN1Draft() {
  if (typeof window === "undefined") return
  window.localStorage.removeItem(N1_DRAFT_STORAGE_KEY)
}
