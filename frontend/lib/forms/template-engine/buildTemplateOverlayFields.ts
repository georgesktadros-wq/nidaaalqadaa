import type { FormTemplateDefinition } from "@/lib/forms/template-engine/types"
import { getValueByPath } from "@/lib/forms/template-engine/getValueByPath"

type N1LikeDraft = {
  meta: {
    deceasedDisplayName: string
    deathDateHeader: string
  }
  deceased: {
    firstName: string
    lastName: string
    dateOfDeath: string
  }
}

export function buildTemplateOverlayFields(
  template: FormTemplateDefinition,
  pageNumber: number,
  draft: N1LikeDraft
) {
  const page = template.pages.find((item) => item.page === pageNumber)
  if (!page) return []

  return page.fields.map((field) => {
    const rawValue = getValueByPath(draft, field.key)

    const value =
      field.key === "meta.deceasedDisplayName" && !rawValue.trim()
        ? [draft.deceased.firstName, draft.deceased.lastName]
            .filter(Boolean)
            .join(" ")
        : field.key === "meta.deathDateHeader" && !rawValue.trim()
          ? draft.deceased.dateOfDeath
          : rawValue

    return {
      ...field,
      value,
    }
  })
}
