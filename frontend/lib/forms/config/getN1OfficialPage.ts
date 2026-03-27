import { N1_PAGES } from "@/lib/forms/config/n1Pages"

export function getN1OfficialPage(step: number) {
  return N1_PAGES.find((page) => page.step === step) ?? N1_PAGES[0]
}
