import type { FormTemplateDefinition } from "@/lib/forms/template-engine/types"
import { n1TemplateDefinition } from "@/lib/services/n1/templateDefinition"

export const n1Template: FormTemplateDefinition = {
  id: n1TemplateDefinition.id,
  title: n1TemplateDefinition.title,
  pdfPath: n1TemplateDefinition.systemPdfPath,
  previewWidth: n1TemplateDefinition.previewWidth,
  pages: [
    {
      page: 1,
      width: 580,
      height: 820,
      backgroundPdfPageNumber: 1,
      fields: [
        { id: "deceased-display-name", key: "meta.deceasedDisplayName", page: 1, x: 277, y: 170, width: 190, fontSize: 13, align: "right", weight: "medium" },
        { id: "region", key: "meta.region", page: 1, x: 276, y: 206, width: 190, fontSize: 11, align: "right", weight: "medium" },
        { id: "death-date-header", key: "meta.deathDateHeader", page: 1, x: 278, y: 242, width: 190, fontSize: 11, align: "right", weight: "medium" }
      ],
    },
    {
      page: 2,
      width: 580,
      height: 820,
      backgroundPdfPageNumber: 2,
      fields: [
        { id: "p2-deceased-first-name", key: "deceased.firstName", page: 2, x: 512, y: 36, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-last-name", key: "deceased.lastName", page: 2, x: 488, y: 38, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-father-name", key: "deceased.fatherName", page: 2, x: 452, y: 37, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-mother-name", key: "deceased.motherName", page: 2, x: 411, y: 38, width: 88, fontSize: 6, align: "right", weight: "medium" },

        { id: "p2-deceased-male-check", key: "deceased.gender", page: 2, x: 386, y: 43, width: 12, fontSize: 6, align: "center", weight: "bold" },
        { id: "p2-deceased-female-check", key: "deceased.gender", page: 2, x: 356, y: 42, width: 12, fontSize: 6, align: "center", weight: "bold" },
        { id: "p2-deceased-nationality", key: "deceased.nationality", page: 2, x: 511, y: 53, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-birth-date-single", key: "deceased.birthYear", page: 2, x: 464, y: 52, width: 58, fontSize: 6, align: "center", weight: "medium" },
        { id: "p2-deceased-birth-place", key: "deceased.birthPlace", page: 2, x: 412, y: 52, width: 88, fontSize: 6, align: "right", weight: "medium" },

        { id: "p2-deceased-registry-number", key: "deceased.registryNumber", page: 2, x: 399, y: 53, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-registry-place", key: "deceased.registryPlace", page: 2, x: 336, y: 52, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-identity-number", key: "deceased.identityNumber", page: 2, x: 267, y: 56, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-occupation", key: "deceased.occupation", page: 2, x: 513, y: 71, width: 88, fontSize: 5, align: "right", weight: "medium" },
        { id: "p2-deceased-residence-before-death", key: "deceased.residenceBeforeDeath", page: 2, x: 429, y: 69, width: 192, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-deceased-death-date-single", key: "deceased.deathYear", page: 2, x: 384, y: 67, width: 61, fontSize: 6, align: "center", weight: "medium" },
        { id: "p2-deceased-place-of-death", key: "deceased.placeOfDeath", page: 2, x: 345, y: 71, width: 88, fontSize: 6, align: "right", weight: "medium" },

        { id: "p2-declarant-first-name", key: "declarant.firstName", page: 2, x: 405, y: 334, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-last-name", key: "declarant.lastName", page: 2, x: 301, y: 334, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-father-name", key: "declarant.fatherName", page: 2, x: 197, y: 334, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-mother-name", key: "declarant.motherName", page: 2, x: 93, y: 334, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-governorate", key: "declarant.governorate", page: 2, x: 405, y: 370, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-district", key: "declarant.district", page: 2, x: 301, y: 370, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-area", key: "declarant.area", page: 2, x: 197, y: 370, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-neighborhood", key: "declarant.neighborhood", page: 2, x: 93, y: 370, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-street", key: "declarant.street", page: 2, x: 405, y: 406, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-building", key: "declarant.building", page: 2, x: 301, y: 406, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-floor", key: "declarant.floor", page: 2, x: 197, y: 406, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-phone", key: "declarant.phone", page: 2, x: 93, y: 406, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-principal-name", key: "declarant.principalName", page: 2, x: 301, y: 442, width: 192, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-proxy-issuer", key: "declarant.proxyIssuer", page: 2, x: 197, y: 442, width: 88, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-declarant-proxy-number", key: "declarant.proxyNumber", page: 2, x: 93, y: 442, width: 88, fontSize: 6, align: "right", weight: "medium" },

        { id: "p2-heirs-block-1", key: "meta.heirsBlock1", page: 2, x: 93, y: 586, width: 400, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-heirs-block-2", key: "meta.heirsBlock2", page: 2, x: 93, y: 622, width: 400, fontSize: 6, align: "right", weight: "medium" },
        { id: "p2-heirs-block-3", key: "meta.heirsBlock3", page: 2, x: 93, y: 658, width: 400, fontSize: 6, align: "right", weight: "medium" }
      ],
    },
  ],
}
