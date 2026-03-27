"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { useEffect, useMemo, useState } from "react"
import { n1Template } from "@/lib/forms/templates/n1Template"
import { TemplateOverlay } from "@/components/forms/TemplateOverlay"
import { renderTemplatePage } from "@/lib/forms/renderers/renderTemplatePage"
import { N1_STORAGE_KEYS } from "@/lib/services/n1/storageKeys"
import { LEBANESE_GOVERNORATES, getAreas, getDistricts } from "@/lib/forms/data/lebanonAddress"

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

const DAY_OPTIONS = ["غير معروف", ...Array.from({ length: 31 }, (_, i) => String(i + 1))]
const MONTH_OPTIONS = ["غير معروف", ...Array.from({ length: 12 }, (_, i) => String(i + 1))]

const NATIONALITIES = [
  "لبناني","سوري","فلسطيني","أردني","مصري","عراقي","سعودي","إماراتي","قطري","كويتي","عماني","بحريني",
  "يمني","ليبي","تونسي","جزائري","مغربي","تركي","إيراني","فرنسي","ألماني","إيطالي","إسباني","بريطاني",
  "أميركي","كندي","أسترالي","روسي","أوكراني","برازيلي","أرجنتيني","مكسيكي","هندي","باكستاني","بنغلادشي",
  "صيني","ياباني","كوري جنوبي","إثيوبي","سوداني","نيجيري","جنسية أخرى",
]

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  dir = "rtl",
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: string
  dir?: "rtl" | "ltr"
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[#2f4639]">{label}</span>
      <input
        dir={dir}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-12 rounded-2xl border border-[#cfd8d2] bg-white px-4 text-sm text-[#24372c] outline-none transition focus:border-[#354f40] focus:ring-2 focus:ring-[#d8e2db]"
      />
    </label>
  )
}

function SelectField({
  label,
  value,
  onChange,
  options,
  disabled = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  disabled?: boolean
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[#2f4639]">{label}</span>
      <select
        dir="rtl"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className="h-12 rounded-2xl border border-[#cfd8d2] bg-white px-4 text-sm text-[#24372c] outline-none transition focus:border-[#354f40] focus:ring-2 focus:ring-[#d8e2db] disabled:opacity-50"
      >
        <option value="">اختر</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

function DatePartSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[#2f4639]">{label}</span>
      <select
        dir="rtl"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 rounded-2xl border border-[#cfd8d2] bg-white px-4 text-sm text-[#24372c] outline-none transition focus:border-[#354f40] focus:ring-2 focus:ring-[#d8e2db]"
      >
        <option value="">اختر</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

type Page2Draft = {
  deceased: {
    firstName: string
    lastName: string
    fatherName: string
    motherName: string
    gender: string
    nationality: string
    birthDay: string
    birthMonth: string
    birthYear: string
    birthPlace: string
    registryNumber: string
    registryPlace: string
    identityNumber: string
    occupation: string
    residenceBeforeDeath: string
    deathDay: string
    deathMonth: string
    deathYear: string
    placeOfDeath: string
  }
  declarant: {
    firstName: string
    lastName: string
    fatherName: string
    motherName: string
    nationality: string
    governorate: string
    district: string
    area: string
    neighborhood: string
    street: string
    building: string
    floor: string
    phone: string
    principalName: string
    proxyIssuer: string
    proxyNumber: string
  }
  heirs: {
    block1: string
    block2: string
    block3: string
  }
}

const INITIAL_DRAFT: Page2Draft = {
  deceased: {
    firstName: "",
    lastName: "",
    fatherName: "",
    motherName: "",
    gender: "ذكر",
    nationality: "لبناني",
    birthDay: "غير معروف",
    birthMonth: "غير معروف",
    birthYear: "",
    birthPlace: "",
    registryNumber: "",
    registryPlace: "",
    identityNumber: "",
    occupation: "",
    residenceBeforeDeath: "",
    deathDay: "غير معروف",
    deathMonth: "غير معروف",
    deathYear: "",
    placeOfDeath: "",
  },
  declarant: {
    firstName: "",
    lastName: "",
    fatherName: "",
    motherName: "",
    nationality: "لبناني",
    governorate: "",
    district: "",
    area: "",
    neighborhood: "",
    street: "",
    building: "",
    floor: "",
    phone: "",
    principalName: "",
    proxyIssuer: "",
    proxyNumber: "",
  },
  heirs: {
    block1: "",
    block2: "",
    block3: "",
  },
}

function normalizeDatePart(value: string) {
  return value === "غير معروف" ? "" : value
}

export default function MatterFillPage2() {
  const [draft, setDraft] = useState<Page2Draft>(INITIAL_DRAFT)
  const [hasLoadedDraft, setHasLoadedDraft] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    try {
      const raw = window.localStorage.getItem(FILL_PAGE_2_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Page2Draft>
        setDraft({
          deceased: { ...INITIAL_DRAFT.deceased, ...(parsed.deceased ?? {}) },
          declarant: { ...INITIAL_DRAFT.declarant, ...(parsed.declarant ?? {}) },
          heirs: { ...INITIAL_DRAFT.heirs, ...(parsed.heirs ?? {}) },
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
    window.localStorage.setItem(FILL_PAGE_2_STORAGE_KEY, JSON.stringify(draft))
  }, [draft, hasLoadedDraft])

  const declarantDistrictOptions =
    draft.declarant.nationality === "لبناني" ? getDistricts(draft.declarant.governorate) : []

  const declarantAreaOptions =
    draft.declarant.nationality === "لبناني"
      ? getAreas(draft.declarant.governorate, draft.declarant.district)
      : []

  const renderedFields = useMemo(() => {
    return renderTemplatePage(n1Template, 2, {
      meta: {
        heirsBlock1: draft.heirs.block1,
        heirsBlock2: draft.heirs.block2,
        heirsBlock3: draft.heirs.block3,
      },
      deceased: {
        ...draft.deceased,
        birthDay: normalizeDatePart(draft.deceased.birthDay),
        birthMonth: normalizeDatePart(draft.deceased.birthMonth),
        deathDay: normalizeDatePart(draft.deceased.deathDay),
        deathMonth: normalizeDatePart(draft.deceased.deathMonth),
      },
      declarant: {
        ...draft.declarant,
      },
    })
  }, [draft])

  return (
    <main dir="rtl" className="min-h-screen bg-white px-4 py-6 text-[#1f3128] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#6c7c72]">qadaa.ai</p>
            <h1 className="mt-1 text-3xl font-bold text-[#2f4639]">مساحة تعبئة النموذج</h1>
            <p className="mt-2 text-sm leading-6 text-[#627067]">
              الصفحة 2 من 8 — المتوفى / المصرّح / الورثة والموصى لهم
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/lawyer-house/matters/new/fill"
              className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]"
            >
              العودة إلى الصفحة الأولى
            </Link>

            <Link
              href="/lawyer-house/matters/new/fill/page-2/calibrate"
              className="rounded-2xl bg-[#cabb9f] px-4 py-2.5 text-sm font-semibold text-[#24372c]"
            >
              Calibration الصفحة 2
            </Link>
          </div>
        </div>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_630px]">
          <section className="space-y-4">
            <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm">
              <h3 className="text-xl font-bold text-[#2f4639]">القسم الأول: المعلومات الشخصية المتعلقة بالمتوفى</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Field label="الاسم" value={draft.deceased.firstName} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, firstName: value } }))} />
                <Field label="الشهرة" value={draft.deceased.lastName} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, lastName: value } }))} />
                <Field label="اسم الأب" value={draft.deceased.fatherName} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, fatherName: value } }))} />
                <Field label="اسم الأم" value={draft.deceased.motherName} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, motherName: value } }))} />

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-[#2f4639]">الجنس</span>
                  <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#cfd8d2] bg-white px-4 py-3">
                    <label className="flex items-center gap-2 text-sm font-semibold text-[#24372c]">
                      <input type="radio" name="deceased-gender" value="ذكر" checked={draft.deceased.gender === "ذكر"} onChange={(e) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, gender: e.target.value } }))} />
                      ذكر
                    </label>
                    <label className="flex items-center gap-2 text-sm font-semibold text-[#24372c]">
                      <input type="radio" name="deceased-gender" value="أنثى" checked={draft.deceased.gender === "أنثى"} onChange={(e) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, gender: e.target.value } }))} />
                      أنثى
                    </label>
                  </div>
                </div>

                <SelectField label="الجنسية" value={draft.deceased.nationality} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, nationality: value } }))} options={NATIONALITIES} />

                <div className="md:col-span-2">
                  <div className="mb-2 text-sm font-semibold text-[#2f4639]">تاريخ الولادة</div>
                  <div className="grid gap-3 md:grid-cols-3">
                    <DatePartSelect label="اليوم" value={draft.deceased.birthDay} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, birthDay: value } }))} options={DAY_OPTIONS} />
                    <DatePartSelect label="الشهر" value={draft.deceased.birthMonth} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, birthMonth: value } }))} options={MONTH_OPTIONS} />
                    <Field label="السنة" dir="ltr" value={draft.deceased.birthYear} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, birthYear: value.replace(/\D/g, "").slice(0, 4) } }))} />
                  </div>
                </div>

                <Field label="مكان الولادة" value={draft.deceased.birthPlace} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, birthPlace: value } }))} />
                <Field label="رقم السجل" value={draft.deceased.registryNumber} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, registryNumber: value } }))} />
                <Field label="مكان السجل" value={draft.deceased.registryPlace} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, registryPlace: value } }))} />
                <Field label="رقم بطاقة الهوية" dir="ltr" value={draft.deceased.identityNumber} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, identityNumber: value } }))} />
                <Field label="نوع العمل" value={draft.deceased.occupation} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, occupation: value } }))} />
                <Field label="محل السكن قبل الوفاة" value={draft.deceased.residenceBeforeDeath} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, residenceBeforeDeath: value } }))} />

                <div className="md:col-span-2">
                  <div className="mb-2 text-sm font-semibold text-[#2f4639]">تاريخ الوفاة</div>
                  <div className="grid gap-3 md:grid-cols-3">
                    <DatePartSelect label="اليوم" value={draft.deceased.deathDay} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, deathDay: value } }))} options={DAY_OPTIONS} />
                    <DatePartSelect label="الشهر" value={draft.deceased.deathMonth} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, deathMonth: value } }))} options={MONTH_OPTIONS} />
                    <Field label="السنة" dir="ltr" value={draft.deceased.deathYear} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, deathYear: value.replace(/\D/g, "").slice(0, 4) } }))} />
                  </div>
                </div>

                <Field label="مكان الوفاة" value={draft.deceased.placeOfDeath} onChange={(value) => setDraft((prev) => ({ ...prev, deceased: { ...prev.deceased, placeOfDeath: value } }))} />
              </div>
            </section>

            <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm">
              <h3 className="text-xl font-bold text-[#2f4639]">القسم الثاني: المعلومات الشخصية المتعلقة بالمصرّح</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Field label="الاسم" value={draft.declarant.firstName} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, firstName: value } }))} />
                <Field label="الشهرة" value={draft.declarant.lastName} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, lastName: value } }))} />
                <Field label="اسم الأب" value={draft.declarant.fatherName} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, fatherName: value } }))} />
                <Field label="اسم الأم" value={draft.declarant.motherName} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, motherName: value } }))} />
                <SelectField label="الجنسية" value={draft.declarant.nationality} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, nationality: value, governorate: value === "لبناني" ? prev.declarant.governorate : "", district: value === "لبناني" ? prev.declarant.district : "", area: value === "لبناني" ? prev.declarant.area : "" } }))} options={NATIONALITIES} />

                {draft.declarant.nationality === "لبناني" ? (
                  <>
                    <SelectField label="المحافظة" value={draft.declarant.governorate} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, governorate: value, district: "", area: "" } }))} options={LEBANESE_GOVERNORATES} />
                    <SelectField label="القضاء" value={draft.declarant.district} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, district: value, area: "" } }))} options={declarantDistrictOptions} disabled={!draft.declarant.governorate} />
                    <SelectField label="المنطقة" value={draft.declarant.area} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, area: value } }))} options={declarantAreaOptions} disabled={!draft.declarant.district} />
                  </>
                ) : (
                  <Field label="المنطقة / الدولة" value={draft.declarant.area} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, area: value } }))} />
                )}

                <Field label="الحي" value={draft.declarant.neighborhood} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, neighborhood: value } }))} />
                <Field label="الشارع" value={draft.declarant.street} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, street: value } }))} />
                <Field label="المبنى" value={draft.declarant.building} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, building: value } }))} />
                <Field label="الطابق" value={draft.declarant.floor} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, floor: value } }))} />
                <Field label="الهاتف" dir="ltr" value={draft.declarant.phone} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, phone: value } }))} />
                <Field label="اسم الموكل" value={draft.declarant.principalName} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, principalName: value } }))} />
                <Field label="منظم التوكيل" value={draft.declarant.proxyIssuer} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, proxyIssuer: value } }))} />
                <Field label="رقم التوكيل" dir="ltr" value={draft.declarant.proxyNumber} onChange={(value) => setDraft((prev) => ({ ...prev, declarant: { ...prev.declarant, proxyNumber: value } }))} />
              </div>
            </section>

            <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm">
              <h3 className="text-xl font-bold text-[#2f4639]">القسم الثالث: المعلومات المتعلقة بالورثة والموصى لهم</h3>
              <div className="mt-5 grid gap-4">
                <Field label="البلوك 1" value={draft.heirs.block1} onChange={(value) => setDraft((prev) => ({ ...prev, heirs: { ...prev.heirs, block1: value } }))} />
                <Field label="البلوك 2" value={draft.heirs.block2} onChange={(value) => setDraft((prev) => ({ ...prev, heirs: { ...prev.heirs, block2: value } }))} />
                <Field label="البلوك 3" value={draft.heirs.block3} onChange={(value) => setDraft((prev) => ({ ...prev, heirs: { ...prev.heirs, block3: value } }))} />
              </div>
            </section>
          </section>

          <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-4 shadow-sm">
            <h3 className="text-xl font-bold text-[#2f4639]">المعاينة الحالية</h3>
            <div className="mt-4 rounded-3xl border border-[#dfe6e2] bg-white p-2">
              <PdfDocument
                file={N1_TEMPLATE_PDF_PATH}
                loading={
                  <div className="rounded-2xl border border-[#e1e6e3] bg-white px-4 py-6 text-sm font-semibold text-[#6a736d]">
                    جاري تحميل النموذج الرسمي...
                  </div>
                }
              >
                <div className="overflow-auto rounded-2xl border border-[#e1e6e3] bg-white p-2">
                  <p className="mb-2 text-sm font-bold text-[#2f4639]">الصفحة 2</p>
                  <div className="mx-auto w-fit">
                    <div className="relative">
                      <PdfPage pageNumber={2} width={580} renderTextLayer={false} renderAnnotationLayer={false} />
                      <TemplateOverlay previewWidth={n1Template.previewWidth} fields={renderedFields} />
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
