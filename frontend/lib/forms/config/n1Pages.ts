export type N1PageConfig = {
  step: number
  title: string
  pdfPage: number
  kind: "head" | "deceased" | "declarant" | "placeholder"
}

export const N1_PAGES: N1PageConfig[] = [
  { step: 1, title: "رأس النموذج", pdfPage: 1, kind: "head" },
  { step: 2, title: "القسم الأول: المتوفى", pdfPage: 2, kind: "deceased" },
  { step: 3, title: "القسم الثاني: المصرّح", pdfPage: 3, kind: "declarant" },
  { step: 4, title: "الصفحة 4", pdfPage: 4, kind: "placeholder" },
  { step: 5, title: "الصفحة 5", pdfPage: 5, kind: "placeholder" },
  { step: 6, title: "الصفحة 6", pdfPage: 6, kind: "placeholder" },
  { step: 7, title: "الصفحة 7", pdfPage: 7, kind: "placeholder" },
  { step: 8, title: "الصفحة 8", pdfPage: 8, kind: "placeholder" },
]
