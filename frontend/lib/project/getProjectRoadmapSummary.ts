import { PROJECT_ROADMAP } from "@/lib/project/roadmap"
import { getRoadmapModules } from "@/lib/project/getRoadmapModules"

export function getProjectRoadmapSummary() {
  return {
    now: {
      ...PROJECT_ROADMAP.now,
      modules: getRoadmapModules("now"),
    },
    next: {
      ...PROJECT_ROADMAP.next,
      modules: getRoadmapModules("next"),
    },
    later: {
      ...PROJECT_ROADMAP.later,
      modules: getRoadmapModules("later"),
    },
  }
}
