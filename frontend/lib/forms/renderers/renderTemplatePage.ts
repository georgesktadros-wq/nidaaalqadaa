import type { FormTemplateDefinition } from "@/lib/forms/template-engine/types"
import { getValueByPath } from "@/lib/forms/template-engine/getValueByPath"
import {
  buildArabicDate,
  resolveGenderCheckValue,
  toArabicDigits,
} from "@/lib/services/n1/renderRules"

type RenderedField = {
  id: string
  key: string
  page: number
  x: number
  y: number
  width: number
  fontSize: number
  align?: "right" | "left" | "center"
  weight?: "regular" | "medium" | "bold"
  value: string
}

function normalizeText(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

function getSpecialRenderedValue(draft: any, fieldId: string) {
  if (fieldId === "p2-deceased-male-check") {
    return resolveGenderCheckValue(draft?.deceased?.gender, "male")
  }

  if (fieldId === "p2-deceased-female-check") {
    return resolveGenderCheckValue(draft?.deceased?.gender, "female")
  }

  if (fieldId === "p2-deceased-birth-date-single") {
    return buildArabicDate(
      draft?.deceased?.birthDay,
      draft?.deceased?.birthMonth,
      draft?.deceased?.birthYear
    )
  }

  if (fieldId === "p2-deceased-death-date-single") {
    return buildArabicDate(
      draft?.deceased?.deathDay,
      draft?.deceased?.deathMonth,
      draft?.deceased?.deathYear
    )
  }

  return null
}

function getRenderedValue(draft: unknown, key: string, fieldId: string) {
  const special = getSpecialRenderedValue(draft, fieldId)
  if (special !== null) return special

  const rawValue = normalizeText(getValueByPath(draft, key))
  return /[0-9]/.test(rawValue) ? toArabicDigits(rawValue) : rawValue
}

export function renderTemplatePage(
  template: FormTemplateDefinition,
  pageNumber: number,
  draft: unknown
): RenderedField[] {
  const page = template.pages.find((item) => item.page === pageNumber)
  if (!page) return []

  return page.fields.map((field) => ({
    id: field.id,
    key: field.key,
    page: field.page,
    x: field.x,
    y: field.y,
    width: field.width,
    fontSize: field.fontSize,
    align: field.align,
    weight: field.weight,
    value: getRenderedValue(draft, field.key, field.id),
  }))
}
