export type ProjectModuleStatus = "active" | "in_progress" | "planned"
export type ProjectModulePriority = "now" | "next" | "later"
export type ProjectModuleCategory = "knowledge" | "operations" | "client" | "education"

export type ProjectModule = {
  id: string
  name: string
  route: string
  status: ProjectModuleStatus
  priority: ProjectModulePriority
  category: ProjectModuleCategory
  description: string
}

export const PROJECT_MODULES: ProjectModule[] = [
  {
    id: "services",
    name: "Services",
    route: "/services",
    status: "active",
    priority: "now",
    category: "knowledge",
    description: "المكتبة الأساسية للخدمات والإجراءات القانونية.",
  },
  {
    id: "search",
    name: "Search",
    route: "/search",
    status: "active",
    priority: "now",
    category: "knowledge",
    description: "البحث داخل الخدمات والمحتوى القانوني.",
  },
  {
    id: "encyclopedia",
    name: "Encyclopedia",
    route: "/encyclopedia",
    status: "active",
    priority: "now",
    category: "knowledge",
    description: "مرجع قانوني مبسّط ومنظم.",
  },
  {
    id: "library",
    name: "Library",
    route: "/library",
    status: "active",
    priority: "now",
    category: "knowledge",
    description: "مكتبة المحتوى والملفات القانونية.",
  },
  {
    id: "journal",
    name: "Journal",
    route: "/journal",
    status: "active",
    priority: "now",
    category: "knowledge",
    description: "المقالات والتحليلات والمذكرات.",
  },
  {
    id: "lawyer-house",
    name: "Lawyer House",
    route: "/lawyer-house",
    status: "in_progress",
    priority: "now",
    category: "operations",
    description: "مساحة التنفيذ العملي: الملفات، العملاء، الإجراءات، والنماذج.",
  },
  {
    id: "client-portal",
    name: "Client Portal",
    route: "/client-portal",
    status: "planned",
    priority: "later",
    category: "client",
    description: "مساحة متابعة العميل لاحقًا.",
  },
  {
    id: "academy",
    name: "Academy of Law and Political Science",
    route: "/academy",
    status: "planned",
    priority: "next",
    category: "education",
    description: "وحدة تعليمية للطلاب شبيهة بمنطق الصفوف والمتابعة.",
  },
]
