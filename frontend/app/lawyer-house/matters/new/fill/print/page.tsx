"use client"

import { useEffect, useMemo, useState } from "react"
import { n1Template } from "@/lib/forms/templates/n1Template"
import { TemplateOverlay } from "@/components/forms/TemplateOverlay"
import { renderTemplatePage } from "@/lib/forms/renderers/renderTemplatePage"
import dynamic from "next/dynamic"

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
const FILL_PAGE_1_STORAGE_KEY = "qadaa:n1:fill:page1"

type HeadDraft = {
  region: string
  deceasedDisplayName: string
  deathDay: string
  deathMonth: string
  deathYear: string
  declarationType: string
}

const INITIAL_HEAD_DRAFT: HeadDraft = {
  region: "",
  deceasedDisplayName: "",
  deathDay: "",
  deathMonth: "",
  deathYear: "",
  declarationType: "أساسي",
}

function formatDateForPreview(day: string, month: string, year: string) {
  const d = day.trim()
  const m = month.trim()
  const y = year.trim()
  if (!d || !m || !y) return ""
  return `${d}/${m}/${y}`
}

export default function MatterFillPrintPage() {
  const [headDraft, setHeadDraft] = useState<HeadDraft>(INITIAL_HEAD_DRAFT)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [isPdfReady, setIsPdfReady] = useState(false)
  const [didTriggerPrint, setDidTriggerPrint] = useState(false)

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
          declarationType: parsed.declarationType ?? "أساسي",
        })
      }
    } catch (error) {
      console.error(error)
    } finally {
      setHasLoaded(true)
    }
  }, [])

  const deathDateHeader = formatDateForPreview(
    headDraft.deathDay,
    headDraft.deathMonth,
    headDraft.deathYear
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

  useEffect(() => {
    if (!hasLoaded || !isPdfReady || didTriggerPrint) return

    const t = setTimeout(() => {
      window.print()
      setDidTriggerPrint(true)
    }, 250)

    return () => clearTimeout(t)
  }, [hasLoaded, isPdfReady, didTriggerPrint])

  return (
    <main dir="rtl" className="min-h-screen bg-white print:bg-white">
      <div className="mx-auto max-w-[760px] p-4 print:p-0">
        <div className="mb-4 print:hidden">
          <div className="rounded-2xl border border-[#dfe6e2] bg-white px-4 py-3 text-sm font-semibold text-[#6a736d]">
            {isPdfReady
              ? "النموذج جاهز. سيفتح مربع الطباعة تلقائيًا."
              : "جاري تحميل النموذج الرسمي..."}
          </div>
        </div>

        <div className="rounded-3xl border border-[#dfe6e2] bg-white p-2 print:border-0 print:p-0">
          <PdfDocument
            file={N1_TEMPLATE_PDF_PATH}
            onLoadSuccess={() => setIsPdfReady(false)}
            loading={
              <div className="rounded-2xl border border-[#e1e6e3] bg-white px-4 py-6 text-sm font-semibold text-[#6a736d]">
                جاري تحميل النموذج الرسمي...
              </div>
            }
          >
            <div className="mx-auto w-fit">
              <div className="relative">
                <PdfPage
                  pageNumber={1}
                  width={580}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  onRenderSuccess={() => setIsPdfReady(true)}
                />

                <TemplateOverlay
                  previewWidth={n1Template.previewWidth}
                  fields={headFields}
                />
              </div>
            </div>
          </PdfDocument>
        </div>
      </div>
    </main>
  )
}
