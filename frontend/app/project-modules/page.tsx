import Link from "next/link"
import { getModulesByCategory } from "@/lib/project/getModulesByCategory"

export default function ProjectModulesPage() {
  const sections = [
    {
      key: "knowledge",
      title: "Knowledge",
      description: "وحدات المحتوى والمعرفة القانونية.",
      modules: getModulesByCategory("knowledge"),
    },
    {
      key: "operations",
      title: "Operations",
      description: "وحدات التشغيل والتنفيذ العملي.",
      modules: getModulesByCategory("operations"),
    },
    {
      key: "client",
      title: "Client",
      description: "وحدات متابعة العميل ومساحته الخاصة.",
      modules: getModulesByCategory("client"),
    },
    {
      key: "education",
      title: "Education",
      description: "الوحدات التعليمية والأكاديمية.",
      modules: getModulesByCategory("education"),
    },
  ] as const

  return (
    <main dir="rtl" className="min-h-screen bg-white px-4 py-6 text-[#1f3128] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#6c7c72]">Project Management</p>
            <h1 className="mt-1 text-3xl font-bold text-[#2f4639]">Project Modules Map</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/project-management" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Project Management Hub</Link>
            <Link href="/project-roadmap" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Project Roadmap</Link>
            <Link href="/project-priorities" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Current Priorities</Link>
            <Link href="/project-execution" className="rounded-2xl border border-[#cfd8d2] bg-white px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#f3f7f5]">Execution Focus</Link>
            <Link href="/dashboard" className="rounded-2xl border border-[#354f40] px-4 py-2.5 text-sm font-semibold text-[#354f40] transition hover:bg-[#354f40] hover:text-white">العودة إلى Dashboard</Link>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {sections.map((section) => (
            <section key={section.key} className="rounded-3xl border border-[#e3e9e6] bg-[#f9fbfa] p-5 shadow-sm">
              <h2 className="text-xl font-bold text-[#2f4639]">{section.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#627067]">{section.description}</p>

              <div className="mt-4 space-y-3">
                {section.modules.map((module) => (
                  <div key={module.id} className="rounded-2xl border border-[#dfe6e2] bg-white p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base font-bold text-[#2f4639]">{module.name}</h3>
                      <span className="rounded-xl bg-[#f3f6f4] px-2 py-1 text-xs font-semibold text-[#5f6d64]">{module.status}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#627067]">{module.description}</p>
                    <p className="mt-2 text-xs font-semibold text-[#7b8a80]">{module.route}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
