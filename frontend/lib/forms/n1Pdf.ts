import { PDFDocument } from "pdf-lib"
import { n1Template } from "@/lib/forms/templates/n1Template"
import { getValueByPath } from "@/lib/forms/template-engine/getValueByPath"

export type N1PdfDraft = {
  meta: {
    deceasedDisplayName: string
    fileNumber?: string
    year?: string
    governorate?: string
    registrationNumber?: string
    registrationDate?: string
    region?: string
    deathDateHeader?: string
    declarationType?: "أساسي" | "إضافي"
  }
  deceased: {
    firstName: string
    lastName: string
    fatherName?: string
    motherName?: string
    gender?: "ذكر" | "أنثى" | ""
    nationality?: string
    birthDate?: string
    birthPlace?: string
    registryNumber?: string
    registryPlace?: string
    identityNumber?: string
    occupation?: string
    residenceBeforeDeath?: string
    dateOfDeath?: string
    placeOfDeath?: string
  }
  declarant: {
    firstName?: string
    lastName?: string
    fatherName?: string
    motherName?: string
    governorate?: string
    district?: string
    area?: string
    neighborhood?: string
    street?: string
    building?: string
    floor?: string
    cadastralArea?: string
    propertyNumber?: string
    sectionNumber?: string
    phone?: string
    principalName?: string
    proxyIssuer?: string
    proxyNumber?: string
    proxyDate?: string
  }
}

function normalizeText(value?: string) {
  return (value ?? "").trim()
}

function joinParts(parts: Array<string | undefined>) {
  return parts.map((part) => normalizeText(part)).filter(Boolean).join(" ")
}

function toArabicDigits(value: string) {
  const map = {
    "0": "٠",
    "1": "١",
    "2": "٢",
    "3": "٣",
    "4": "٤",
    "5": "٥",
    "6": "٦",
    "7": "٧",
    "8": "٨",
    "9": "٩",
  } as const

  return value.replace(/[0-9]/g, (digit) => map[digit as keyof typeof map])
}

function formatArabicDate(value?: string) {
  const normalized = normalizeText(value)
  if (!normalized) return ""

  if (/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    const [year, month, day] = normalized.split("-")
    return toArabicDigits(`${day}/${month}/${year}`)
  }

  if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(normalized)) {
    return toArabicDigits(normalized)
  }

  return toArabicDigits(normalized)
}

function getFieldValue(draft: N1PdfDraft, key: string) {
  const rawValue = getValueByPath(draft, key)

  if (key === "meta.deceasedDisplayName") {
    const explicit = normalizeText(rawValue)
    if (explicit) return explicit
    return joinParts([draft.deceased.firstName, draft.deceased.lastName])
  }

  if (key === "meta.deathDateHeader") {
    const explicit = normalizeText(rawValue)
    if (explicit) return formatArabicDate(explicit)
    return formatArabicDate(draft.deceased.dateOfDeath)
  }

  return normalizeText(rawValue)
}

function ensureBrowserCanvas() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error("Canvas rendering is only available in the browser.")
  }
}

function createArabicTextPngDataUrl(text: string, fontSize = 28) {
  ensureBrowserCanvas()

  const scale = 4
  const paddingX = 18
  const paddingY = 10

  const measureCanvas = document.createElement("canvas")
  const measureContext = measureCanvas.getContext("2d")
  if (!measureContext) {
    throw new Error("Failed to create canvas context.")
  }

  measureContext.font = `700 ${fontSize}px Arial`
  const metrics = measureContext.measureText(text)
  const textWidth = Math.ceil(metrics.width)

  const canvas = document.createElement("canvas")
  canvas.width = (textWidth + paddingX * 2) * scale
  canvas.height = (fontSize + paddingY * 2) * scale

  const ctx = canvas.getContext("2d")
  if (!ctx) {
    throw new Error("Failed to create final canvas context.")
  }

  ctx.scale(scale, scale)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.direction = "rtl"
  ctx.textAlign = "right"
  ctx.textBaseline = "middle"
  ctx.font = `700 ${fontSize}px Arial`
  ctx.fillStyle = "#000000"
  ctx.fillText(text, textWidth + paddingX, (fontSize + paddingY * 2) / 2)

  return canvas.toDataURL("image/png")
}

async function drawArabicField(options: {
  pdfDoc: PDFDocument
  page: PDFDocument["getPages"][number]
  text: string
  x: number
  y: number
  width: number
  fontSize?: number
}) {
  const { pdfDoc, page, text, x, y, width, fontSize = 28 } = options

  const normalized = normalizeText(text)
  if (!normalized) return

  const pngDataUrl = createArabicTextPngDataUrl(normalized, fontSize)
  const pngImage = await pdfDoc.embedPng(pngDataUrl)

  const scale = Math.min(width / pngImage.width, 1)
  const imageWidth = pngImage.width * scale
  const imageHeight = pngImage.height * scale

  const drawX = x + width - imageWidth

  page.drawImage(pngImage, {
    x: drawX,
    y,
    width: imageWidth,
    height: imageHeight,
  })
}

export async function inspectN1PdfFields(templateBytes: ArrayBuffer) {
  const pdfDoc = await PDFDocument.load(templateBytes)
  const form = pdfDoc.getForm()
  const fields = form.getFields()

  return fields.map((field, index) => ({
    index: index + 1,
    name: field.getName(),
    type: field.constructor.name,
  }))
}

export async function buildN1Pdf(
  templateBytes: ArrayBuffer,
  draft: N1PdfDraft
) {
  const pdfDoc = await PDFDocument.load(templateBytes)
  const pages = pdfDoc.getPages()
  const templatePage = n1Template.pages.find((page) => page.page === 1)

  if (!templatePage) {
    throw new Error("N1 template page 1 definition is missing.")
  }

  const pdfPage = pages[templatePage.backgroundPdfPageNumber - 1]
  if (!pdfPage) {
    throw new Error("N1 template is missing page 1.")
  }

  const pdfWidth = pdfPage.getWidth()
  const pdfHeight = pdfPage.getHeight()

  const scaleX = pdfWidth / templatePage.width
  const scaleY = pdfHeight / templatePage.height

  for (const field of templatePage.fields) {
    const value = getFieldValue(draft, field.key)
    if (!value) continue

    const x = field.x * scaleX
    const width = field.width * scaleX
    const fontSize = Math.max(10, Math.round(field.fontSize * scaleY))

    // convert template top-left coords to pdf bottom-left coords
    const y = pdfHeight - ((field.y + field.fontSize + 2) * scaleY)

    await drawArabicField({
      pdfDoc,
      page: pdfPage,
      text: value,
      x,
      y,
      width,
      fontSize,
    })
  }

  return await pdfDoc.save()
}
