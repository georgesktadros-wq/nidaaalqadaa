import Link from "next/link"

export default function MatterNewPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-white px-4 py-8 text-[#1f3128] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-6 shadow-sm">
          <p className="text-sm font-semibold text-[#6c7c72]">qadaa.ai</p>
          <h1 className="mt-2 text-3xl font-bold text-[#2f4639]">مساحة تعبئة النموذج</h1>
          <p className="mt-3 text-sm leading-7 text-[#627067]">
            تم إصلاح صفحة الدخول بشكل آمن. تابع الشغل من صفحات التعبئة والكاليبرايشن مباشرة.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/lawyer-house/matters/new/fill"
              className="rounded-2xl bg-[#354f40] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              الصفحة 1 — تعبئة
            </Link>

            <Link
              href="/lawyer-house/matters/new/fill/page-2"
              className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]"
            >
              الصفحة 2 — تعبئة
            </Link>

            <Link
              href="/lawyer-house/matters/new/fill/page-2/calibrate"
              className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]"
            >
              Calibration — Page 2
            </Link>

            <a
              href="/forms/n1/n1-template.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]"
            >
              Empty form
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
