export type ServiceDefinition = {
  id: string
  title: string
  category: string
  totalPages: number
  paths: {
    manualPdfPath: string
    systemPdfPath: string
  }
  outputModes: {
    emptyForm: boolean
    preview: boolean
    finalPrint: boolean
  }
  sections: Array<{
    id: string
    title: string
    page: number
    order: number
  }>
  defaults: Record<string, unknown>
  features: {
    suggestions: boolean
    calibration: boolean
    partialDates: boolean
    dynamicSelects: boolean
  }
}

export const n1ServiceDefinition: ServiceDefinition = {
  id: "n1",
  title: "N1 Declaration Form",
  category: "civil-status",
  totalPages: 8,
  paths: {
    manualPdfPath: "/forms/n1/n1-template.pdf",
    systemPdfPath: "/forms/n1/n1-system-template.pdf",
  },
  outputModes: {
    emptyForm: true,
    preview: true,
    finalPrint: true,
  },
  sections: [
    { id: "header", title: "Header", page: 1, order: 1 },
    { id: "deceased", title: "Deceased", page: 2, order: 2 },
    { id: "declarant", title: "Declarant", page: 2, order: 3 },
    { id: "heirs", title: "Heirs and Legatees", page: 2, order: 4 },
  ],
  defaults: {},
  features: {
    suggestions: true,
    calibration: true,
    partialDates: true,
    dynamicSelects: true,
  },
}
