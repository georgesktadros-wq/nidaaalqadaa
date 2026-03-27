export type N1DeceasedSection = {
  firstName: string
  fatherName: string
  grandfatherName: string
  familyName: string
  registryNumber: string
  registryPlace: string
  dateOfDeath: string
  placeOfDeath: string
}

export type N1DeclarantSection = {
  fullName: string
  relationToDeceased: string
  phone: string
  address: string
}

export type N1Draft = {
  deceased: N1DeceasedSection
  declarant: N1DeclarantSection
}

export const emptyN1Draft: N1Draft = {
  deceased: {
    firstName: "",
    fatherName: "",
    grandfatherName: "",
    familyName: "",
    registryNumber: "",
    registryPlace: "",
    dateOfDeath: "",
    placeOfDeath: "",
  },
  declarant: {
    fullName: "",
    relationToDeceased: "",
    phone: "",
    address: "",
  },
}
