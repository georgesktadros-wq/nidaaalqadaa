export type TemplateFieldDefinition = {
  id: string
  key: string
  page: number
  x: number
  y: number
  width: number
  fontSize: number
  align?: "right" | "left" | "center"
  weight?: "regular" | "medium" | "bold"
  type?: "text" | "checkbox" | "date_single" | "date_parts"
}

export type TemplatePageDefinition = {
  page: number
  title: string
  backgroundPdfPageNumber: number
  width: number
  height: number
  sectionIds: string[]
  fields: TemplateFieldDefinition[]
}

export type TemplateDefinition = {
  id: string
  title: string
  previewWidth: number
  manualPdfPath: string
  systemPdfPath: string
  pages: TemplatePageDefinition[]
}

export const n1TemplateDefinition: TemplateDefinition = {
  id: "n1",
  title: "N1 Declaration Form",
  previewWidth: 580,
  manualPdfPath: "/forms/n1/n1-template.pdf",
  systemPdfPath: "/forms/n1/n1-system-template.pdf",
  pages: [
    {
      page: 1,
      title: "Header",
      backgroundPdfPageNumber: 1,
      width: 580,
      height: 820,
      sectionIds: ["header"],
      fields: [],
    },
    {
      page: 2,
      title: "Deceased / Declarant / Heirs",
      backgroundPdfPageNumber: 2,
      width: 580,
      height: 820,
      sectionIds: ["deceased", "declarant", "heirs"],
      fields: [],
    },
  ],
}
