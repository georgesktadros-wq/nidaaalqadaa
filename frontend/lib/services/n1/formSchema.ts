export type FormFieldDefinition = {
  id: string
  key: string
  sectionId: string
  page: number
  type:
    | "text"
    | "textarea"
    | "number"
    | "date_single"
    | "date_parts"
    | "checkbox"
    | "radio"
    | "select"
    | "select_dynamic"
    | "static_text"
    | "computed"
  label: string
  placeholder?: string
  required?: boolean
  defaultValue?: unknown
  options?: Array<{
    label: string
    value: string
  }>
  dependsOn?: {
    fieldKey: string
    mode: "equals" | "not_equals" | "has_value"
    value?: string
  }
  ui?: {
    dir?: "ltr" | "rtl"
    width?: "full" | "half" | "third"
    adminOnly?: boolean
    hidden?: boolean
  }
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
    allowUnknownDay?: boolean
    allowUnknownMonth?: boolean
  }
}

export const n1FormSchema: FormFieldDefinition[] = [
  {
    id: "header-region",
    key: "meta.region",
    sectionId: "header",
    page: 1,
    type: "text",
    label: "Region",
    required: true,
    defaultValue: "",
    ui: { dir: "ltr", width: "half" },
  },
  {
    id: "header-deceased-display-name",
    key: "meta.deceasedDisplayName",
    sectionId: "header",
    page: 1,
    type: "text",
    label: "Deceased Name in Header",
    required: true,
    defaultValue: "",
    ui: { dir: "ltr", width: "full" },
  },
  {
    id: "header-death-date",
    key: "meta.deathDateHeader",
    sectionId: "header",
    page: 1,
    type: "date_single",
    label: "Death Date in Header",
    required: true,
    defaultValue: "",
    ui: { dir: "ltr", width: "half" },
  },
  {
    id: "deceased-first-name",
    key: "deceased.firstName",
    sectionId: "deceased",
    page: 2,
    type: "text",
    label: "First Name",
    required: true,
    defaultValue: "",
    ui: { dir: "ltr", width: "half" },
  },
  {
    id: "deceased-last-name",
    key: "deceased.lastName",
    sectionId: "deceased",
    page: 2,
    type: "text",
    label: "Last Name",
    required: true,
    defaultValue: "",
    ui: { dir: "ltr", width: "half" },
  },
  {
    id: "deceased-gender",
    key: "deceased.gender",
    sectionId: "deceased",
    page: 2,
    type: "radio",
    label: "Gender",
    required: true,
    defaultValue: "ذكر",
    options: [
      { label: "Male", value: "ذكر" },
      { label: "Female", value: "أنثى" },
    ],
    ui: { dir: "ltr", width: "half" },
  },
  {
    id: "deceased-nationality",
    key: "deceased.nationality",
    sectionId: "deceased",
    page: 2,
    type: "select",
    label: "Nationality",
    required: true,
    defaultValue: "لبناني",
    ui: { dir: "ltr", width: "half" },
  },
  {
    id: "deceased-birth-date",
    key: "deceased.birthDate",
    sectionId: "deceased",
    page: 2,
    type: "date_single",
    label: "Birth Date",
    defaultValue: "",
    ui: { dir: "ltr", width: "half" },
    validation: {
      allowUnknownDay: true,
      allowUnknownMonth: true,
    },
  },
  {
    id: "deceased-death-date",
    key: "deceased.dateOfDeath",
    sectionId: "deceased",
    page: 2,
    type: "date_single",
    label: "Death Date",
    defaultValue: "",
    ui: { dir: "ltr", width: "half" },
    validation: {
      allowUnknownDay: true,
      allowUnknownMonth: true,
    },
  },
]
