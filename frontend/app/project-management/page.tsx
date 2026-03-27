import Link from "next/link"

const items = [
  {
    title: "Project Roadmap",
    href: "/project-roadmap",
    description: "عرض مراحل المشروع بحسب now / next / later.",
  },
  {
    title: "Project Modules Map",
    href: "/project-modules",
    description: "خريطة وحدات المشروع بحسب category.",
  },
  {
    title: "Current Priorities",
    href: "/project-priorities",
    description: "الأولويات الحالية والتالية والمؤجلة.",
  },
  {
    title: "Execution Focus",
    href: "/project-execution",
    description: "عرض ما نعمل عليه الآن فعليًا داخل المشروع.",
  },
] as const

export default function ProjectManagementPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-white px-4 py-6 text-[#1f3128] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#6c7c72]">Project Management</p>
            <h1 className="mt-1 text-3xl font-bold text-[#2f4639]">Project Management Hub</h1>
          </div>

          <Link
            href="/dashboard"
            className="rounded-2xl border border-[#354f40] px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#354f40] hover:text-white"
          >
            العودة إلى Dashboard
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              <h2 className="text-xl font-bold text-[#2f4639]">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#627067]">{item.description}</p>
              <p className="mt-4 text-sm font-semibold text-[#354f40]">Open →</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
