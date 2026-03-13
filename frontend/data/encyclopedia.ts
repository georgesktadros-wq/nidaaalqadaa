export const encyclopedia = [
  {
    id: "bayan-qayd",
    title_ar: "بيان قيد",
    title_fr: "Extrait d’état civil",
    title_en: "Civil Status Record",
    description_ar:
      "مستند رسمي صادر عن دوائر الأحوال الشخصية يثبت قيود الفرد أو العائلة في سجلات النفوس.",
    related_services: ["bayan-qayd-fardi", "bayan-qayd-aaili"],
    related_laws: ["personal-status-law", "civil-status-regulations"],
  },
  {
    id: "tasjil-wilade",
    title_ar: "تسجيل الولادة",
    title_fr: "Enregistrement de naissance",
    title_en: "Birth Registration",
    description_ar:
      "معاملة قانونية تهدف إلى تسجيل ولادة الطفل أصولاً في سجلات الأحوال الشخصية اللبنانية.",
    related_services: ["tasjil-wilade"],
    related_laws: ["personal-status-law", "civil-status-regulations"],
  },
  {
    id: "ikhraj-qayd-aaili",
    title_ar: "إخراج قيد عائلي",
    title_fr: "Extrait familial d’état civil",
    title_en: "Family Civil Status Record",
    description_ar:
      "مستند رسمي يبيّن تكوين الأسرة كما هو مسجل في قيود الأحوال الشخصية.",
    related_services: ["bayan-qayd-aaili"],
    related_laws: ["personal-status-law", "civil-status-regulations"],
  },
];