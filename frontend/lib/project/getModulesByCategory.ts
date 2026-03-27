import { PROJECT_MODULES, type ProjectModuleCategory } from "@/lib/project/modules"

export function getModulesByCategory(category: ProjectModuleCategory) {
  return PROJECT_MODULES.filter((module) => module.category === category)
}
