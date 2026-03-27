import Link from "next/link"

const items = [
  {
    title: "N1 Form Engine",
    status: "in_progress",
    description: "إنهاء النموذج المعقد الحالي بمنطق صفحات واضحة وحفظ وتحقيق وانتقال صحيح.",
  },
  {
    title: "Lawyer House Structure",
    status: "in_progress",
    description: "تنظيم الملفات، العملاء، الإجراءات، والنماذج داخل Lawyer House.",
  },
  {
    title: "Project Product Structure",
    status: "active",
    description: "تثبيت roadmap, modules, priorities, وmanagement hub داخل المشروع.",
  },
  {
    title: "Academy Preparation",
    status: "planned",
    description: "تحضير بنية أكاديمية الحقوق والعلوم السياسية كمرحلة تالية.",
  },
] as const

export default function ProjectExecutionPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-white px-4 py-6 text-[#1f3128] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#6c7c72]">Project Management</p>
            <h1 className="mt-1 text-3xl font-bold text-[#2f4639]">Execution Focus</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/project-management" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Project Management Hub</Link>
            <Link href="/project-roadmap" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Project Roadmap</Link>
            <Link href="/project-modules" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Project Modules Map</Link>
            <Link href="/project-priorities" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Current Priorities</Link>
            <Link href="/dashboard" className="rounded-2xl border border-[#354f40] px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#354f40] hover:text-white">العودة إلى Dashboard</Link>
          </div>
        </div>

        <div className="grid gap-4">
          {items.map((item) => (
            <section key={item.title} className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-[#2f4639]">{item.title}</h2>
                <span className="rounded-xl bg-[#f3f6f4] px-3 py-1 text-xs font-semibold text-[#5f6d64]">{item.status}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#627067]">{item.description}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
