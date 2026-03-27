export const services = [
  {
    id: "bayan-qayd-fardi",
    category: "bayanat-qayd",
    title_ar: "بيان قيد فردي",
    title_fr: "Extrait individuel d’état civil",
    title_en: "Individual Civil Record",
    summary_ar: "استخراج بيان قيد فردي من دوائر الأحوال الشخصية في لبنان.",
    summary_fr:
      "Obtention d’un extrait individuel d’état civil auprès des services libanais de l’état civil.",
    summary_en:
      "Obtaining an individual civil record from the Lebanese civil status authorities.",
    steps_ar: [
      "تحديد القلم أو المختار المختص",
      "تقديم طلب بيان قيد فردي",
      "دفع الرسم إذا وجد",
      "استلام بيان القيد",
    ],
    steps_fr: [
      "Identifier le bureau compétent ou le mokhtar concerné",
      "Présenter une demande d’extrait individuel d’état civil",
      "Payer les frais s’il y en a",
      "Recevoir l’extrait d’état civil",
    ],
    steps_en: [
      "Identify the competent office or the relevant mokhtar",
      "Submit a request for an individual civil record",
      "Pay the fee if applicable",
      "Receive the civil record extract",
    ],
    documents_ar: [
      "هوية لبنانية أو مستند تعريف",
      "الطلب المخصص إذا لزم",
      "أي مستند إضافي تطلبه الجهة المختصة",
    ],
    documents_fr: [
      "Carte d’identité libanaise ou document d’identification",
      "Formulaire de demande si nécessaire",
      "Tout document complémentaire exigé par l’autorité compétente",
    ],
    documents_en: [
      "Lebanese ID or identification document",
      "Required application form if needed",
      "Any additional document requested by the competent authority",
    ],
    legal_basis_ar: [
      "قانون الأحوال الشخصية اللبناني",
      "تعليمات المديرية العامة للأحوال الشخصية",
    ],
    legal_basis_fr: [
      "Loi libanaise sur le statut personnel",
      "Instructions de la Direction générale de l’état civil",
    ],
    legal_basis_en: [
      "Lebanese personal status law",
      "Instructions of the General Directorate of Civil Status",
    ],
    related_laws: ["personal-status-law", "civil-status-regulations"],
    related_terms: ["bayan-qayd"],
  },
  {
    id: "bayan-qayd-aaili",
    category: "bayanat-qayd",
    title_ar: "بيان قيد عائلي",
    title_fr: "Extrait familial d’état civil",
    title_en: "Family Civil Record",
    summary_ar:
      "استخراج بيان قيد عائلي يتضمن أفراد الأسرة المسجلين في القيد.",
    summary_fr:
      "Obtention d’un extrait familial d’état civil comprenant les membres de la famille inscrits au registre.",
    summary_en:
      "Obtaining a family civil record including the family members registered in the record.",
    steps_ar: [
      "تحديد الجهة المختصة",
      "تقديم طلب بيان قيد عائلي",
      "إبراز المستندات المطلوبة",
      "استلام بيان القيد العائلي",
    ],
    steps_fr: [
      "Identifier l’autorité compétente",
      "Présenter une demande d’extrait familial d’état civil",
      "Présenter les documents requis",
      "Recevoir l’extrait familial d’état civil",
    ],
    steps_en: [
      "Identify the competent authority",
      "Submit a request for a family civil record",
      "Present the required documents",
      "Receive the family civil record",
    ],
    documents_ar: [
      "هوية أو إخراج قيد سابق عند الاقتضاء",
      "طلب المعاملة",
      "أي مستند إضافي تطلبه الإدارة",
    ],
    documents_fr: [
      "Carte d’identité ou ancien extrait si nécessaire",
      "Demande de procédure",
      "Tout document complémentaire exigé par l’administration",
    ],
    documents_en: [
      "ID card or previous civil extract when applicable",
      "Application request",
      "Any additional document requested by the administration",
    ],
    legal_basis_ar: [
      "قانون الأحوال الشخصية اللبناني",
      "تعليمات الأحوال الشخصية",
    ],
    legal_basis_fr: [
      "Loi libanaise sur le statut personnel",
      "Instructions relatives à l’état civil",
    ],
    legal_basis_en: [
      "Lebanese personal status law",
      "Civil status instructions",
    ],
    related_laws: ["personal-status-law", "civil-status-regulations"],
    related_terms: ["bayan-qayd", "ikhraj-qayd-aaili"],
  },
  {
    id: "tasjil-wilade",
    category: "tasjil-wiladat",
    title_ar: "تسجيل الولادة",
    title_fr: "Enregistrement de naissance",
    title_en: "Birth Registration",
    summary_ar:
      "تسجيل ولادة الطفل لدى دوائر الأحوال الشخصية اللبنانية ضمن المهلة القانونية.",
    summary_fr:
      "Enregistrement de la naissance de l’enfant auprès des services libanais de l’état civil dans le délai légal.",
    summary_en:
      "Registering the birth of a child with the Lebanese civil status authorities within the legal deadline.",
    steps_ar: [
      "الحصول على إفادة ولادة من الطبيب أو القابلة القانونية",
      "تنظيم شهادة الولادة لدى المختار",
      "تقديم المعاملة إلى دائرة النفوس أو أمانة السجل",
      "استكمال التسجيل ضمن المهلة القانونية",
    ],
    steps_fr: [
      "Obtenir une attestation de naissance du médecin ou de la sage-femme autorisée",
      "Faire établir l’acte de naissance auprès du mokhtar",
      "Déposer la demande auprès du registre d’état civil compétent",
      "Achever l’enregistrement dans le délai légal",
    ],
    steps_en: [
      "Obtain a birth certificate from the doctor or licensed midwife",
      "Prepare the birth certificate through the mokhtar",
      "Submit the application to the civil registry office",
      "Complete the registration within the legal deadline",
    ],
    documents_ar: [
      "إفادة ولادة",
      "هوية الوالدين أو بيانات قيدهما",
      "شهادة زواج عند الاقتضاء",
      "أي مستندات إضافية تطلبها الإدارة",
    ],
    documents_fr: [
      "Attestation de naissance",
      "Pièces d’identité des parents ou leurs extraits d’état civil",
      "Acte de mariage si nécessaire",
      "Tout document complémentaire exigé par l’administration",
    ],
    documents_en: [
      "Birth certificate",
      "Parents’ IDs or their civil record details",
      "Marriage certificate when applicable",
      "Any additional documents requested by the administration",
    ],
    legal_basis_ar: [
      "قانون الأحوال الشخصية اللبناني",
      "قواعد تسجيل الولادات في السجلات الرسمية",
    ],
    legal_basis_fr: [
      "Loi libanaise sur le statut personnel",
      "Règles d’enregistrement des naissances dans les registres officiels",
    ],
    legal_basis_en: [
      "Lebanese personal status law",
      "Rules for registering births in official records",
    ],
    related_laws: ["personal-status-law", "civil-status-regulations"],
    related_terms: ["tasjil-wilade"],
  },
];