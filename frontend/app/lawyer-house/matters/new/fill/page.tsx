"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { useEffect, useMemo, useState } from "react"
import { n1Template } from "@/lib/forms/templates/n1Template"
import { TemplateOverlay } from "@/components/forms/TemplateOverlay"
import { buildN1Pdf } from "@/lib/forms/n1Pdf"
import { renderTemplatePage } from "@/lib/forms/renderers/renderTemplatePage"
import { n1ServiceDefinition } from "@/lib/services/n1/serviceDefinition"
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

const N1_TEMPLATE_PDF_PATH = n1ServiceDefinition.paths.systemPdfPath
const FILL_PAGE_1_STORAGE_KEY = N1_STORAGE_KEYS.page1FillDraft
const FILL_PAGE_1_SUGGESTIONS_KEY = N1_STORAGE_KEYS.page1Suggestions

function Field({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
  dir = "rtl",
  suggestions = [],
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  type?: string
  dir?: "rtl" | "ltr"
  suggestions?: string[]
}) {
  const dataListId = `${label}-suggestions`

  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[#2f4639]">
        {label}
        {required ? "*" : ""}
      </span>
      <input
        dir={dir}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        list={suggestions.length ? dataListId : undefined}
        className="h-12 rounded-2xl border border-[#cfd8d2] bg-white px-4 text-sm text-[#24372c] outline-none transition focus:border-[#354f40] focus:ring-2 focus:ring-[#d8e2db]"
      />
      {suggestions.length ? (
        <datalist id={dataListId}>
          {suggestions.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      ) : null}
    </label>
  )
}

type HeadDraft = {
  region: string
  deceasedDisplayName: string
  deathDay: string
  deathMonth: string
  deathYear: string
  declarationType: string
}

type HeadSuggestions = {
  region: string[]
  deceasedDisplayName: string[]
  deathDay: string[]
  deathMonth: string[]
  deathYear: string[]
}

const INITIAL_HEAD_DRAFT: HeadDraft = {
  region: "",
  deceasedDisplayName: "",
  deathDay: "",
  deathMonth: "",
  deathYear: "",
  declarationType: "Basic",
}

const INITIAL_SUGGESTIONS: HeadSuggestions = {
  region: [],
  deceasedDisplayName: [],
  deathDay: [],
  deathMonth: [],
  deathYear: [],
}

function formatDateForPreview(day: string, month: string, year: string) {
  const d = day.trim()
  const m = month.trim()
  const y = year.trim()
  if (!d || !m || !y) return ""
  return `${d}/${m}/${y}`
}

function mergeSuggestionValue(list: string[], value: string) {
  const clean = value.trim()
  if (!clean) return list
  return Array.from(new Set([clean, ...list])).slice(0, 6)
}

export default function MatterFillPage() {
  const [headDraft, setHeadDraft] = useState<HeadDraft>(INITIAL_HEAD_DRAFT)
  const [suggestions, setSuggestions] = useState<HeadSuggestions>(INITIAL_SUGGESTIONS)
  const [hasLoadedDraft, setHasLoadedDraft] = useState(false)
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")

  useEffect(() => {
    if (typeof window === "undefined") return

    try {
      const rawDraft = window.localStorage.getItem(FILL_PAGE_1_STORAGE_KEY)
      if (rawDraft) {
        const parsed = JSON.parse(rawDraft) as Partial<HeadDraft>
        setHeadDraft({
          region: parsed.region ?? "",
          deceasedDisplayName: parsed.deceasedDisplayName ?? "",
          deathDay: parsed.deathDay ?? "",
          deathMonth: parsed.deathMonth ?? "",
          deathYear: parsed.deathYear ?? "",
          declarationType: parsed.declarationType ?? "Basic",
        })
      }

      const rawSuggestions = window.localStorage.getItem(FILL_PAGE_1_SUGGESTIONS_KEY)
      if (rawSuggestions) {
        const parsedSuggestions = JSON.parse(rawSuggestions) as Partial<HeadSuggestions>
        setSuggestions({
          region: parsedSuggestions.region ?? [],
          deceasedDisplayName: parsedSuggestions.deceasedDisplayName ?? [],
          deathDay: parsedSuggestions.deathDay ?? [],
          deathMonth: parsedSuggestions.deathMonth ?? [],
          deathYear: parsedSuggestions.deathYear ?? [],
        })
      }
    } catch (error) {
      console.error(error)
    } finally {
      setHasLoadedDraft(true)
    }
  }, [])

  useEffect(() => {
    if (typeof window === "undefined" || !hasLoadedDraft) return
    window.localStorage.setItem(FILL_PAGE_1_STORAGE_KEY, JSON.stringify(headDraft))
  }, [headDraft, hasLoadedDraft])

  useEffect(() => {
    if (typeof window === "undefined" || !hasLoadedDraft) return

    const nextSuggestions: HeadSuggestions = {
      region: mergeSuggestionValue(suggestions.region, headDraft.region),
      deceasedDisplayName: mergeSuggestionValue(
        suggestions.deceasedDisplayName,
        headDraft.deceasedDisplayName
      ),
      deathDay: mergeSuggestionValue(suggestions.deathDay, headDraft.deathDay),
      deathMonth: mergeSuggestionValue(suggestions.deathMonth, headDraft.deathMonth),
      deathYear: mergeSuggestionValue(suggestions.deathYear, headDraft.deathYear),
    }

    window.localStorage.setItem(FILL_PAGE_1_SUGGESTIONS_KEY, JSON.stringify(nextSuggestions))
    setSuggestions(nextSuggestions)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    headDraft.region,
    headDraft.deceasedDisplayName,
    headDraft.deathDay,
    headDraft.deathMonth,
    headDraft.deathYear,
    hasLoadedDraft,
  ])

  const deathDateHeader = formatDateForPreview(
    headDraft.deathDay,
    headDraft.deathMonth,
    headDraft.deathYear
  )

  const headSectionReady = Boolean(
    headDraft.region.trim() &&
      headDraft.deceasedDisplayName.trim() &&
      headDraft.deathDay.trim() &&
      headDraft.deathMonth.trim() &&
      headDraft.deathYear.trim()
  )

  const headFields = useMemo(() => {
    return renderTemplatePage(n1Template, 1, {
      meta: {
        deceasedDisplayName: headDraft.deceasedDisplayName,
        region: headDraft.region,
        deathDateHeader,
        declarationType: headDraft.declarationType,
      },
      deceased: {
        firstName: "",
        lastName: "",
      },
      declarant: {},
    })
  }, [headDraft, deathDateHeader])

  const handleGenerateFilledPdf = async () => {
    try {
      setIsGeneratingPdf(true)
      setSaveMessage("")

      const response = await fetch(N1_TEMPLATE_PDF_PATH)
      if (!response.ok) {
        throw new Error("Failed to load the original form PDF.")
      }

      const templateBytes = await response.arrayBuffer()

      const generatedBytes = await buildN1Pdf(templateBytes, {
        meta: {
          deceasedDisplayName: headDraft.deceasedDisplayName,
          region: headDraft.region,
          deathDateHeader,
          declarationType: headDraft.declarationType as "Basic" | "Additional",
        },
        deceased: {
          firstName: "",
          lastName: "",
        },
        declarant: {},
      })

      const blob = new Blob([generatedBytes], { type: "application/pdf" })
      const url = window.URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.href = url
      link.download = "n1-filled-preview.pdf"
      document.body.appendChild(link)
      link.click()
      link.remove()

      setSaveMessage("تم توليد PDF المعبّأ بنجاح")
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error(error)
      setSaveMessage("فشل توليد PDF المعبّأ.")
    } finally {
      setIsGeneratingPdf(false)
    }
  }

  return (
    <main dir="ltr" className="min-h-screen bg-white px-4 py-6 text-[#1f3128] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl text-left">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#6c7c72]">qadaa.ai</p>
            <h1 className="mt-1 text-3xl font-bold text-[#2f4639]">Form Filling Workspace</h1>
            <p className="mt-2 text-sm leading-6 text-[#627067]">
              Calm and clear filling, one page at a time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/lawyer-house/matters/new"
              className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]"
            >
              Back to Builder
            </Link>

            <Link
              href="/dashboard"
              className="rounded-2xl border border-[#354f40] px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#354f40] hover:text-white"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>

        <section className="mb-4 rounded-3xl border border-[#e3e9e6] bg-[#f8fbf9] p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#7b8a80]">Official Form</p>
              <h2 className="mt-1 text-xl font-bold text-[#2f4639]">Page 1 of 8 — Form Header</h2>
            </div>

            <div className="rounded-2xl border border-[#dfe6e2] bg-white px-4 py-2.5 text-sm font-semibold text-[#6a736d]">
              {headSectionReady ? "Page is ready for print and next step" : "Complete the required fields first"}
            </div>
          </div>
        </section>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_630px]">
          <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm">
            <h3 className="text-xl font-bold text-[#2f4639]">Page 1: Form Header</h3>
            <p className="mt-2 text-sm leading-6 text-[#627067]">
              This page is only for the basic header data before moving to the next page.
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Field
                label="المنطقة / Region"
                required
                value={headDraft.region}
                onChange={(value) => setHeadDraft((prev) => ({ ...prev, region: value }))}
                placeholder="أدخل Region"
                suggestions={suggestions.region}
              />

              <Field
                label="اسم المتوفى / Deceased Name"
                required
                value={headDraft.deceasedDisplayName}
                onChange={(value) => setHeadDraft((prev) => ({ ...prev, deceasedDisplayName: value }))}
                placeholder="أدخل الاسم كما يجب أن يظهر"
                suggestions={suggestions.deceasedDisplayName}
              />

              <div className="md:col-span-2">
                <div className="mb-2 text-sm font-semibold text-[#2f4639]">Death Date in Header*</div>
                <div className="grid gap-3 md:grid-cols-3">
                  <Field
                    label="اليوم / Day"
                    required
                    dir="ltr"
                    value={headDraft.deathDay}
                    onChange={(value) => setHeadDraft((prev) => ({ ...prev, deathDay: value.replace(/\D/g, "").slice(0, 2) }))}
                    placeholder="DD"
                    suggestions={suggestions.deathDay}
                  />
                  <Field
                    label="الشهر / Month"
                    required
                    dir="ltr"
                    value={headDraft.deathMonth}
                    onChange={(value) => setHeadDraft((prev) => ({ ...prev, deathMonth: value.replace(/\D/g, "").slice(0, 2) }))}
                    placeholder="MM"
                    suggestions={suggestions.deathMonth}
                  />
                  <Field
                    label="السنة / Year"
                    required
                    dir="ltr"
                    value={headDraft.deathYear}
                    onChange={(value) => setHeadDraft((prev) => ({ ...prev, deathYear: value.replace(/\D/g, "").slice(0, 4) }))}
                    placeholder="YYYY"
                    suggestions={suggestions.deathYear}
                  />
                </div>
              </div>

              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="text-sm font-semibold text-[#2f4639]">Declaration Type</span>
                <select
                  dir="rtl"
                  value={headDraft.declarationType}
                  onChange={(event) =>
                    setHeadDraft((prev) => ({ ...prev, declarationType: event.target.value }))
                  }
                  className="h-12 rounded-2xl border border-[#cfd8d2] bg-white px-4 text-sm text-[#24372c] outline-none transition focus:border-[#354f40] focus:ring-2 focus:ring-[#d8e2db]"
                >
                  <option value="Basic">أساسي</option>
                  <option value="Additional">إضافي</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e3e9e6] bg-white p-4">
              <div className="text-sm font-semibold text-[#6a736d]">Current step: Page 1 of 8</div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/lawyer-house/matters/new/fill/print"
                  aria-disabled={!headSectionReady}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                    headSectionReady
                      ? "bg-[#cabb9f] text-[#24372c] hover:opacity-90"
                      : "pointer-events-none bg-[#cabb9f] text-[#24372c] opacity-50"
                  }`}
                >
                  Print Page 1
                </Link>

                <button
                  type="button"
                  onClick={handleGenerateFilledPdf}
                  disabled={!headSectionReady || isGeneratingPdf}
                  className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isGeneratingPdf ? "جاري توليد PDF..." : "Download Test PDF"}
                </button>

                <Link
                  href="/lawyer-house/matters/new/fill/page-2"
                  aria-disabled={!headSectionReady}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                    headSectionReady
                      ? "bg-[#354f40] text-white hover:opacity-90"
                      : "pointer-events-none bg-[#354f40] text-white opacity-50"
                  }`}
                >
                  Next Page
                </Link>
              </div>
            </div>

            {saveMessage ? (
              <div className="mt-3 rounded-2xl border border-[#dfe6e2] bg-white px-4 py-3 text-sm font-semibold text-[#6a736d]">
                {saveMessage}
              </div>
            ) : null}
          </section>

          <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-4 shadow-sm">
            <h3 className="text-xl font-bold text-[#2f4639]">Current Preview</h3>
            <p className="mt-2 text-sm leading-6 text-[#627067]">
              This is a direct preview of page 1 itself, based on the positions fixed in the template.
            </p>

            <div className="mt-4 rounded-3xl border border-[#dfe6e2] bg-white p-2">
              <PdfDocument
                file={N1_TEMPLATE_PDF_PATH}
                loading={
                  <div className="rounded-2xl border border-[#e1e6e3] bg-white px-4 py-6 text-sm font-semibold text-[#6a736d]">
                    جاري تحميل Official Form...
                  </div>
                }
              >
                <div className="overflow-auto rounded-2xl border border-[#e1e6e3] bg-white p-2">
                  <p className="mb-2 text-sm font-bold text-[#2f4639]">Page 1</p>
                  <div className="mx-auto w-fit">
                    <div className="relative">
                      <PdfPage
                        pageNumber={1}
                        width={580}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />

                      <TemplateOverlay
                        previewWidth={n1Template.previewWidth}
                        fields={headFields}
                      />
                    </div>
                  </div>
                </div>
              </PdfDocument>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
