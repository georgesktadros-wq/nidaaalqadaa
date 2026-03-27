import { PROJECT_MODULES } from "@/lib/project/modules"
import { PROJECT_ROADMAP } from "@/lib/project/roadmap"

export function getRoadmapModules(bucket: "now" | "next" | "later") {
  const roadmapBucket = PROJECT_ROADMAP[bucket]

  return roadmapBucket.moduleIds
    .map((moduleId) => PROJECT_MODULES.find((module) => module.id === moduleId))
    .filter(Boolean)
}
