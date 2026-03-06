import Link from "next/link";

export default function BayanQaydAailiPage() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <Link href="/bayanat-qayd">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h1>
        بيان قيد عائلي
        <br />
        Extrait familial d’état civil
        <br />
        Family Civil Record
      </h1>

      <h2>خطوات المعاملة</h2>

      <ol>
        <li>تحديد القلم أو المختار المختص</li>
        <li>تقديم طلب بيان قيد عائلي</li>
        <li>دفع الرسم إذا وجد</li>
        <li>استلام بيان القيد</li>
      </ol>

      <h2>المستندات المطلوبة</h2>

      <ul>
        <li>هوية لبنانية أو مستند تعريف</li>
        <li>الطلب المخصص إذا لزم</li>
        <li>أي مستند إضافي تطلبه الجهة المختصة</li>
      </ul>

      <h2>المصدر القانوني</h2>

      <ul>
        <li>قانون الأحوال الشخصية اللبناني</li>
        <li>تعليمات المديرية العامة للأحوال الشخصية</li>
      </ul>
    </main>
  );
}