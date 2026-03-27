export type RoadmapBucket = {
  title: string
  description: string
  moduleIds: string[]
}

export const PROJECT_ROADMAP = {
  now: {
    title: "Now",
    description: "الأولوية الحالية التي يجب إنهاؤها قبل التوسع.",
    moduleIds: ["lawyer-house", "services", "search", "encyclopedia", "library", "journal"],
  },
  next: {
    title: "Next",
    description: "الوحدات التالية بعد تثبيت الأساس الحالي.",
    moduleIds: ["academy"],
  },
  later: {
    title: "Later",
    description: "وحدات لاحقة بعد استقرار التشغيل والمنتج الأولي.",
    moduleIds: ["client-portal"],
  },
} satisfies Record<"now" | "next" | "later", RoadmapBucket>
