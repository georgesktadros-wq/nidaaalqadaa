export type FormFieldFontWeight = "normal" | "medium" | "semibold" | "bold"
export type FormFieldAlign = "right" | "center" | "left"

export type FormFieldDefinition = {
  id: string
  key: string
  page: number
  x: number
  y: number
  width: number
  fontSize: number
  align?: FormFieldAlign
  weight?: FormFieldFontWeight
  lineHeight?: number
  letterSpacing?: number
  visible?: boolean
}

export type FormTemplatePageDefinition = {
  page: number
  width: number
  height: number
  backgroundPdfPageNumber: number
  fields: FormFieldDefinition[]
}

export type FormTemplateDefinition = {
  id: string
  title: string
  pdfPath: string
  previewWidth: number
  pages: FormTemplatePageDefinition[]
}
