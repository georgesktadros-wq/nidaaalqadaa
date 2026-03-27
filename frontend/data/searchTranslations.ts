import { Locale } from "./locale";

export const searchTranslations = {
  ar: {
    dir: "rtl" as const,
    title: "البحث القانوني",
    placeholder: "ابحث عن خدمة، مصطلح، كتاب أو مقالة...",
    noResults: "لا توجد نتائج",
    results: "النتائج",
    recentSearches: "عمليات البحث الأخيرة",
    clear: "مسح",
    types: {
      services: "الخدمات",
      encyclopedia: "الموسوعة",
      library: "المكتبة",
      journal: "المجلة",
    },
  },

  fr: {
    dir: "ltr" as const,
    title: "Recherche juridique",
    placeholder: "Rechercher un service, terme, livre ou article...",
    noResults: "Aucun résultat",
    results: "Résultats",
    recentSearches: "Recherches récentes",
    clear: "Effacer",
    types: {
      services: "Services",
      encyclopedia: "Encyclopédie",
      library: "Bibliothèque",
      journal: "Revue",
    },
  },

  en: {
    dir: "ltr" as const,
    title: "Legal search",
    placeholder: "Search for a service, term, book, or article...",
    noResults: "No results",
    results: "Results",
    recentSearches: "Recent searches",
    clear: "Clear",
    types: {
      services: "Services",
      encyclopedia: "Encyclopedia",
      library: "Library",
      journal: "Journal",
    },
  },
};