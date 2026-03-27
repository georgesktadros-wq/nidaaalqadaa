export type Locale = "ar" | "fr" | "en";

const RLI = "\u2067";
const PDI = "\u2069";

const rtlSentence = (text: string) => `${RLI}${text}.${PDI}`;

export const homeTranslations = {
  ar: {
    dir: "rtl" as const,
    brand: "نداء القضاء",
    heroTitle: "منصة قانونية لبنانية منظّمة",
    heroDescription: rtlSentence(
      "تجمع بين الخدمات القانونية، الموسوعة، المكتبة، والمجلة ضمن تجربة واحدة واضحة وسريعة وقابلة للتوسّع لاحقاً"
    ),
    searchButton: "فتح البحث الشامل",
    startServicesButton: "البدء من قسم الخدمات",
    stats: {
      services: "خدمة وإجراء",
      encyclopedia: "مصطلح موسوعي",
      library: "مرجع في المكتبة",
      journal: "مادة في المجلة",
    },
    quickTitle: "وصول سريع",
    quickDescription: rtlSentence(
      "انتقل مباشرة إلى القسم الذي تريد العمل عليه داخل المنصة"
    ),
    quickLinks: {
      all: "جميع الأقسام",
      services: "الخدمات",
      encyclopedia: "الموسوعة",
      library: "المكتبة",
      journal: "المجلة",
    },
    latestTitle: "أحدث المحتوى",
    latestDescription: rtlSentence(
      "معاينة سريعة لعناصر من الأقسام المرتبطة بالمنصة"
    ),
    latestCategories: {
      services: "من الخدمات",
      encyclopedia: "من الموسوعة",
      library: "من المكتبة",
      journal: "من المجلة",
    },
    sections: {
      services: {
        title: "الخدمات والإجراءات",
        description: rtlSentence(
          "الوصول إلى الخدمات القانونية والإدارية مع شرح مبسط للمسارات والخطوات المطلوبة"
        ),
        button: "الدخول إلى الخدمات",
      },
      encyclopedia: {
        title: "الموسوعة القانونية",
        description: rtlSentence(
          "تصفّح المفاهيم والمصطلحات القانونية اللبنانية بطريقة منظمة وسهلة"
        ),
        button: "الدخول إلى الموسوعة",
      },
      library: {
        title: "المكتبة القانونية",
        description: rtlSentence(
          "الوصول إلى الكتب والمراجع والمصادر القانونية ضمن هيكل واضح وقابل للتوسّع"
        ),
        button: "الدخول إلى المكتبة",
      },
      journal: {
        title: "المجلة القانونية",
        description: rtlSentence(
          "متابعة المقالات والدراسات والمنشورات القانونية داخل قسم مخصص للمحتوى التحريري"
        ),
        button: "الدخول إلى المجلة",
      },
    },
    languageLabel: "اللغة",
    languageButtons: {
      ar: "العربية",
      fr: "Français",
      en: "English",
    },
  },
  fr: {
    dir: "ltr" as const,
    brand: "Nidaa Al Qadaa",
    heroTitle: "Plateforme juridique libanaise structurée",
    heroDescription:
      "Elle réunit les services juridiques, l’encyclopédie, la bibliothèque et la revue dans une expérience claire, rapide et évolutive.",
    searchButton: "Ouvrir la recherche globale",
    startServicesButton: "Commencer par les services",
    stats: {
      services: "Service et procédure",
      encyclopedia: "Terme encyclopédique",
      library: "Référence bibliothèque",
      journal: "Article de revue",
    },
    quickTitle: "Accès rapide",
    quickDescription:
      "Accédez directement à la section sur laquelle vous souhaitez travailler.",
    quickLinks: {
      all: "Toutes les sections",
      services: "Services",
      encyclopedia: "Encyclopédie",
      library: "Bibliothèque",
      journal: "Revue",
    },
    latestTitle: "Contenu récent",
    latestDescription:
      "Aperçu rapide d’éléments liés aux sections de la plateforme.",
    latestCategories: {
      services: "Depuis les services",
      encyclopedia: "Depuis l’encyclopédie",
      library: "Depuis la bibliothèque",
      journal: "Depuis la revue",
    },
    sections: {
      services: {
        title: "Services et procédures",
        description:
          "Accès aux services juridiques et administratifs avec une présentation simplifiée des étapes requises.",
        button: "Entrer dans les services",
      },
      encyclopedia: {
        title: "Encyclopédie juridique",
        description:
          "Parcourez les concepts et termes juridiques libanais de manière claire et structurée.",
        button: "Entrer dans l’encyclopédie",
      },
      library: {
        title: "Bibliothèque juridique",
        description:
          "Accès aux livres, références et sources juridiques dans une structure claire et évolutive.",
        button: "Entrer dans la bibliothèque",
      },
      journal: {
        title: "Revue juridique",
        description:
          "Suivez les articles, études et publications juridiques dans un espace éditorial dédié.",
        button: "Entrer dans la revue",
      },
    },
    languageLabel: "Langue",
    languageButtons: {
      ar: "العربية",
      fr: "Français",
      en: "English",
    },
  },
  en: {
    dir: "ltr" as const,
    brand: "Nidaa Al Qadaa",
    heroTitle: "Structured Lebanese legal platform",
    heroDescription:
      "It brings together legal services, the encyclopedia, the library, and the journal in one clear, fast, and expandable experience.",
    searchButton: "Open global search",
    startServicesButton: "Start with services",
    stats: {
      services: "Service and procedure",
      encyclopedia: "Encyclopedia term",
      library: "Library reference",
      journal: "Journal article",
    },
    quickTitle: "Quick access",
    quickDescription:
      "Go directly to the section you want to work with inside the platform.",
    quickLinks: {
      all: "All sections",
      services: "Services",
      encyclopedia: "Encyclopedia",
      library: "Library",
      journal: "Journal",
    },
    latestTitle: "Latest content",
    latestDescription:
      "A quick preview of items connected to the platform sections.",
    latestCategories: {
      services: "From services",
      encyclopedia: "From encyclopedia",
      library: "From library",
      journal: "From journal",
    },
    sections: {
      services: {
        title: "Services and procedures",
        description:
          "Access legal and administrative services with a simplified explanation of the required steps.",
        button: "Enter services",
      },
      encyclopedia: {
        title: "Legal encyclopedia",
        description:
          "Browse Lebanese legal concepts and terms in a clear and organized way.",
        button: "Enter encyclopedia",
      },
      library: {
        title: "Legal library",
        description:
          "Access books, references, and legal sources in a clear and expandable structure.",
        button: "Enter library",
      },
      journal: {
        title: "Legal journal",
        description:
          "Follow legal articles, studies, and publications in a dedicated editorial section.",
        button: "Enter journal",
      },
    },
    languageLabel: "Language",
    languageButtons: {
      ar: "العربية",
      fr: "Français",
      en: "English",
    },
  },
};