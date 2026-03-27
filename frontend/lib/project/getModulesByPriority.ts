import { PROJECT_MODULES, type ProjectModulePriority } from "@/lib/project/modules"

export function getModulesByPriority(priority: ProjectModulePriority) {
  return PROJECT_MODULES.filter((module) => module.priority === priority)
}
