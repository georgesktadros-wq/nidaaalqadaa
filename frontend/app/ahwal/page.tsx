import Link from "next/link";

export default function AhwalPage() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <Link href="/">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← الرئيسية — Accueil — Home
        </button>
      </Link>

      <h1>
        Jurixa
        <br />
        الأحوال الشخصية
        <br />
        Statut Personnel
        <br />
        Personal Status
      </h1>

      <p>
        اختر القسم الذي تريد الدخول إليه
        <br />
        Choisissez la section
        <br />
        Choose the section
      </p>

      <br />

      <Link href="/madani">
        <button style={{ padding: "10px 20px", fontSize: "16px" }}>
          مدني — État Civil — Civil Status
        </button>
      </Link>
    </main>
  );
}