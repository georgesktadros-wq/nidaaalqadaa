"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { n1Template } from "@/lib/forms/templates/n1Template"
import { renderTemplatePage } from "@/lib/forms/renderers/renderTemplatePage"
import { N1_STORAGE_KEYS } from "@/lib/services/n1/storageKeys"

const PdfDocument = dynamic(
  async () => {
    const mod = await import("react-pdf")
    mod.pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url
    ).toString()
    return mod.Document
  },
  { ssr: false }
)

const PdfPage = dynamic(
  async () => {
    const mod = await import("react-pdf")
    return mod.Page
  },
  { ssr: false }
)

const N1_TEMPLATE_PDF_PATH = "/forms/n1/n1-system-template.pdf"
const FILL_PAGE_2_STORAGE_KEY = N1_STORAGE_KEYS.page2FillDraft
const PAGE_2_CALIBRATION_KEY = "qadaa:n1:calibration:page2"
const PAGE_2_PLACED_KEY = "qadaa:n1:calibration:page2:placed"
const PAGE_2_STATUS_KEY = "qadaa:n1:calibration:page2:status"
const PAGE_2_CALIBRATION_DRAFT_KEY = "qadaa:n1:calibration:page2:draft"
const PREVIEW_WIDTH = 760

type Page2Draft = {
  deceased: Record<string, string>
  declarant: Record<string, string>
  heirs: { block1: string; block2: string; block3: string }
}

type CalibrationField = {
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

function formatDate(day?: string, month?: string, year?: string) {
  const d = (day ?? "").trim()
  const m = (month ?? "").trim()
  const y = (year ?? "").trim()
  if (!d || !m || !y) return ""
  return `${d}/${m}/${y}`
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function textBoxWidth(field: CalibrationField, fontSizePx: number) {
  if (field.id.includes("-check")) return Math.max(fontSizePx + 6, 10)
  const text = (field.value || "").trim() || "X"
  return Math.max(text.length * fontSizePx * 0.62 + 8, 12)
}

function setValueAtPath(obj: any, path: string, value: string) {
  const parts = path.split(".")
  const clone = structuredClone(obj)
  let current = clone

  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]
    if (!current[part] || typeof current[part] !== "object") {
      current[part] = {}
    }
    current = current[part]
  }

  current[parts[parts.length - 1]] = value
  return clone
}

export default function MatterFillPage2CalibratePage() {
  const [draft, setDraft] = useState<Page2Draft>({
    deceased: {},
    declarant: {},
    heirs: { block1: "", block2: "", block3: "" },
  })
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null)
  const [overrides, setOverrides] = useState<Record<string, { x: number; y: number; width: number; fontSize: number }>>({})
  const [placedFields, setPlacedFields] = useState<string[]>([])
  const [copied, setCopied] = useState("")
  const [saveMessage, setSaveMessage] = useState("")
  const [lastSavedAt, setLastSavedAt] = useState("")
  const dragRef = useRef<{ id: string; startX: number; startY: number; originX: number; originY: number } | null>(null)

  const persistAll = (
    nextOverrides: typeof overrides,
    nextPlacedFields: typeof placedFields,
    nextDraft: Page2Draft
  ) => {
    try {
      window.localStorage.setItem(PAGE_2_CALIBRATION_KEY, JSON.stringify(nextOverrides))
      window.localStorage.setItem(PAGE_2_PLACED_KEY, JSON.stringify(nextPlacedFields))
      window.localStorage.setItem(PAGE_2_CALIBRATION_DRAFT_KEY, JSON.stringify(nextDraft))

      const stamp = new Date().toLocaleString("ar-LB")
      window.localStorage.setItem(PAGE_2_STATUS_KEY, stamp)
      setLastSavedAt(stamp)
      setSaveMessage("تم حفظ التعديلات")
      window.setTimeout(() => setSaveMessage(""), 1500)
    } catch (error) {
      console.error(error)
      setSaveMessage("فشل الحفظ")
      window.setTimeout(() => setSaveMessage(""), 1500)
    }
  }

  useEffect(() => {
    try {
      const rawCalibrationDraft = window.localStorage.getItem(PAGE_2_CALIBRATION_DRAFT_KEY)
      const rawFillDraft = window.localStorage.getItem(FILL_PAGE_2_STORAGE_KEY)
      const rawOverrides = window.localStorage.getItem(PAGE_2_CALIBRATION_KEY)
      const rawPlaced = window.localStorage.getItem(PAGE_2_PLACED_KEY)
      const rawStatus = window.localStorage.getItem(PAGE_2_STATUS_KEY)

      if (rawCalibrationDraft) {
        setDraft(JSON.parse(rawCalibrationDraft))
      } else if (rawFillDraft) {
        setDraft(JSON.parse(rawFillDraft))
      }

      if (rawOverrides) setOverrides(JSON.parse(rawOverrides))
      if (rawPlaced) setPlacedFields(JSON.parse(rawPlaced))
      if (rawStatus) setLastSavedAt(rawStatus)
    } catch (error) {
      console.error(error)
    }
  }, [])

  useEffect(() => {
    persistAll(overrides, placedFields, draft)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overrides, placedFields, draft])

  const fields = useMemo(() => {
    return renderTemplatePage(n1Template, 2, {
      meta: {
        heirsBlock1: draft.heirs?.block1 ?? "",
        heirsBlock2: draft.heirs?.block2 ?? "",
        heirsBlock3: draft.heirs?.block3 ?? "",
      },
      deceased: {
        ...(draft.deceased ?? {}),
        birthDate: formatDate(draft.deceased?.birthDay, draft.deceased?.birthMonth, draft.deceased?.birthYear),
        dateOfDeath: formatDate(draft.deceased?.deathDay, draft.deceased?.deathMonth, draft.deceased?.deathYear),
      },
      declarant: {
        ...(draft.declarant ?? {}),
      },
    })
  }, [draft])

  useEffect(() => {
    if (!selectedFieldId && fields.length) setSelectedFieldId(fields[0].id)
  }, [fields, selectedFieldId])

  const selectedField = fields.find((f) => f.id === selectedFieldId) ?? null
  const scale = PREVIEW_WIDTH / n1Template.previewWidth

  const startDrag = (field: CalibrationField, event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
    setSelectedFieldId(field.id)

    dragRef.current = {
      id: field.id,
      startX: event.clientX,
      startY: event.clientY,
      originX: overrides[field.id]?.x ?? field.x,
      originY: overrides[field.id]?.y ?? field.y,
    }
  }

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag) return

    const dx = (event.clientX - drag.startX) / scale
    const dy = (event.clientY - drag.startY) / scale

    setOverrides((prev) => {
      const baseField = fields.find((f) => f.id === drag.id)
      if (!baseField) return prev

      return {
        ...prev,
        [drag.id]: {
          x: Math.round(drag.originX + dx),
          y: Math.round(drag.originY + dy),
          width: prev[drag.id]?.width ?? baseField.width,
          fontSize: prev[drag.id]?.fontSize ?? baseField.fontSize,
        },
      }
    })
  }

  const stopDrag = () => {
    dragRef.current = null
  }

  const setFont = (delta: number) => {
    if (!selectedField) return
    setOverrides((prev) => ({
      ...prev,
      [selectedField.id]: {
        x: prev[selectedField.id]?.x ?? selectedField.x,
        y: prev[selectedField.id]?.y ?? selectedField.y,
        width: prev[selectedField.id]?.width ?? selectedField.width,
        fontSize: clamp((prev[selectedField.id]?.fontSize ?? selectedField.fontSize) + delta, 3, 18),
      },
    }))
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!selectedField) return

      const current = overrides[selectedField.id] ?? {
        x: selectedField.x,
        y: selectedField.y,
        width: selectedField.width,
        fontSize: selectedField.fontSize,
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault()
        setOverrides((prev) => ({ ...prev, [selectedField.id]: { ...current, x: current.x - 1 } }))
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        setOverrides((prev) => ({ ...prev, [selectedField.id]: { ...current, x: current.x + 1 } }))
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        setOverrides((prev) => ({ ...prev, [selectedField.id]: { ...current, y: current.y - 1 } }))
      } else if (event.key === "ArrowDown") {
        event.preventDefault()
        setOverrides((prev) => ({ ...prev, [selectedField.id]: { ...current, y: current.y + 1 } }))
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault()
        setFont(1)
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault()
        setFont(-1)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedField, overrides])

  const placeSelected = () => {
    if (!selectedField) return
    setPlacedFields((prev) => (prev.includes(selectedField.id) ? prev : [...prev, selectedField.id]))
  }

  const removePlaced = (id: string) => {
    setPlacedFields((prev) => prev.filter((x) => x !== id))
    setSelectedFieldId(id)
  }

  const saveNow = () => {
    persistAll(overrides, placedFields, draft)
  }

  const restoreSaved = () => {
    try {
      const rawDraft = window.localStorage.getItem(PAGE_2_CALIBRATION_DRAFT_KEY)
      const rawOverrides = window.localStorage.getItem(PAGE_2_CALIBRATION_KEY)
      const rawPlaced = window.localStorage.getItem(PAGE_2_PLACED_KEY)

      setDraft(rawDraft ? JSON.parse(rawDraft) : { deceased: {}, declarant: {}, heirs: { block1: "", block2: "", block3: "" } })
      setOverrides(rawOverrides ? JSON.parse(rawOverrides) : {})
      setPlacedFields(rawPlaced ? JSON.parse(rawPlaced) : [])
      setSaveMessage("تم استرجاع آخر حفظ")
      window.setTimeout(() => setSaveMessage(""), 1500)
    } catch (error) {
      console.error(error)
      setSaveMessage("فشل الاسترجاع")
      window.setTimeout(() => setSaveMessage(""), 1500)
    }
  }

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(overrides, null, 2))
      setCopied("تم نسخ calibration")
      setTimeout(() => setCopied(""), 2000)
    } catch {
      setCopied("تعذر النسخ")
      setTimeout(() => setCopied(""), 2000)
    }
  }

  const updateFieldValue = (field: CalibrationField, value: string) => {
    setDraft((prev) => setValueAtPath(prev, field.key, value))
  }

  const placedOnCanvas = fields.filter((f) => placedFields.includes(f.id))

  return (
    <main dir="rtl" className="min-h-screen bg-white px-3 py-4 text-[#1f3128]">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#6c7c72]">qadaa.ai</p>
            <h1 className="mt-1 text-2xl font-bold text-[#2f4639]">Calibration — الصفحة 2</h1>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setFont(-1)} className="rounded-2xl border border-[#cfd8d2] bg-white px-3 py-2 text-sm font-semibold text-[#354f40]">A-</button>
            <button type="button" onClick={() => setFont(1)} className="rounded-2xl border border-[#cfd8d2] bg-white px-3 py-2 text-sm font-semibold text-[#354f40]">A+</button>
            <button type="button" onClick={placeSelected} disabled={!selectedField} className="rounded-2xl bg-[#cabb9f] px-4 py-2 text-sm font-semibold text-[#24372c] disabled:opacity-50">تثبيت</button>
            <button type="button" onClick={saveNow} className="rounded-2xl border border-[#354f40] px-4 py-2 text-sm font-semibold text-[#354f40]">حفظ الآن</button>
            <button type="button" onClick={restoreSaved} className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2 text-sm font-semibold text-[#354f40]">استرجاع</button>
            <button type="button" onClick={copyJson} className="rounded-2xl bg-[#354f40] px-4 py-2 text-sm font-semibold text-white">Copy calibration</button>
            <Link href="/lawyer-house/matters/new/fill/page-2" className="rounded-2xl border border-[#354f40] px-4 py-2 text-sm font-semibold text-[#354f40]">رجوع</Link>
          </div>
        </div>

        <div className="mb-3 rounded-2xl border border-[#dfe6e2] bg-white px-4 py-3 text-sm font-semibold text-[#6a736d]">
          فيك تعدّل الداتا من العمود اليمين، وهي تنحفظ مع الكاليبرايشين.
          {lastSavedAt ? ` — آخر حفظ: ${lastSavedAt}` : ""}
          {saveMessage ? ` — ${saveMessage}` : ""}
          {copied ? ` — ${copied}` : ""}
        </div>

        <div className="grid gap-4 lg:grid-cols-[420px_minmax(0,1fr)]">
          <aside className="rounded-3xl border border-[#dfe6e2] bg-white p-3">
            <p className="mb-3 text-sm font-bold text-[#2f4639]">الخانات + الداتا</p>
            <div className="max-h-[78vh] overflow-auto space-y-2">
              {fields.map((field) => {
                const placed = placedFields.includes(field.id)
                const selected = field.id === selectedFieldId

                return (
                  <div
                    key={field.id}
                    className={`rounded-2xl border px-3 py-2 text-xs ${
                      selected
                        ? "border-red-500 bg-red-50"
                        : placed
                          ? "border-[#dfe6e2] bg-[#f7f7f7] opacity-80"
                          : "border-[#dfe6e2] bg-white"
                    }`}
                  >
                    <div className="font-semibold text-[#2f4639]">{field.id}</div>
                    <div className="mt-2">
                      <input
                        dir="rtl"
                        value={field.value ?? ""}
                        onChange={(e) => updateFieldValue(field, e.target.value)}
                        className="w-full rounded-xl border border-[#cfd8d2] px-3 py-2 text-xs text-[#24372c] outline-none focus:border-[#354f40]"
                        placeholder={field.key}
                      />
                    </div>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedFieldId && !placedFields.includes(selectedFieldId)) {
                            setPlacedFields((prev) => [...prev, selectedFieldId])
                          }
                          setSelectedFieldId(field.id)
                        }}
                        className="rounded-xl border border-[#cfd8d2] px-2 py-1 font-semibold text-[#354f40]"
                      >
                        اختيار
                      </button>
                      {placed ? (
                        <button
                          type="button"
                          onClick={() => removePlaced(field.id)}
                          className="rounded-xl border border-[#cfd8d2] px-2 py-1 font-semibold text-[#354f40]"
                        >
                          رجّعو
                        </button>
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </div>
          </aside>

          <section className="rounded-3xl border border-[#dfe6e2] bg-white p-3">
            <PdfDocument
              file={N1_TEMPLATE_PDF_PATH}
              loading={
                <div className="rounded-2xl border border-[#e1e6e3] bg-white px-4 py-6 text-sm font-semibold text-[#6a736d]">
                  جاري تحميل النموذج الرسمي...
                </div>
              }
            >
              <div className="mx-auto w-fit">
                <div className="relative" onPointerMove={onMove} onPointerUp={stopDrag} onPointerCancel={stopDrag}>
                  <PdfPage pageNumber={2} width={PREVIEW_WIDTH} renderTextLayer={false} renderAnnotationLayer={false} />
                  <div className="absolute inset-0 overflow-visible">
                    {placedOnCanvas.map((field) => {
                      const x = overrides[field.id]?.x ?? field.x
                      const y = overrides[field.id]?.y ?? field.y
                      const font = overrides[field.id]?.fontSize ?? field.fontSize
                      const selected = field.id === selectedFieldId
                      const boxWidth = textBoxWidth(field, font * scale)

                      return (
                        <div
                          key={field.id}
                          onPointerDown={(e) => startDrag(field, e)}
                          onClick={() => setSelectedFieldId(field.id)}
                          className={`absolute rounded cursor-move ${
                            selected
                              ? "border-2 border-red-600 bg-red-500/10 opacity-100"
                              : "border border-red-200 bg-red-500/5 opacity-35"
                          }`}
                          style={{
                            left: x * scale,
                            top: y * scale,
                            width: boxWidth,
                            minHeight: Math.max(font * scale + 3, 10),
                            padding: "1px 3px",
                            direction: "rtl",
                            textAlign: field.id.includes("-check") ? "center" : "right",
                            fontSize: font * scale,
                            lineHeight: 1.05,
                            userSelect: "none",
                            touchAction: "none",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {field.value || field.id}
                        </div>
                      )
                    })}

                    {selectedField && !placedFields.includes(selectedField.id) ? (
                      <div
                        onPointerDown={(e) => startDrag(selectedField, e)}
                        className="absolute cursor-move rounded border-2 border-red-600 bg-red-500/10"
                        style={{
                          left: (overrides[selectedField.id]?.x ?? selectedField.x) * scale,
                          top: (overrides[selectedField.id]?.y ?? selectedField.y) * scale,
                          width: textBoxWidth(selectedField, (overrides[selectedField.id]?.fontSize ?? selectedField.fontSize) * scale),
                          minHeight: Math.max(((overrides[selectedField.id]?.fontSize ?? selectedField.fontSize) * scale) + 3, 10),
                          padding: "1px 3px",
                          direction: "rtl",
                          textAlign: selectedField.id.includes("-check") ? "center" : "right",
                          fontSize: (overrides[selectedField.id]?.fontSize ?? selectedField.fontSize) * scale,
                          lineHeight: 1.05,
                          userSelect: "none",
                          touchAction: "none",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {selectedField.value || selectedField.id}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </PdfDocument>
          </section>
        </div>
      </div>
    </main>
  )
}
