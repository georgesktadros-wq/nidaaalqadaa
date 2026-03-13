import Link from "next/link";

export default function MadaniPage() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      
      <h1>Jurixa</h1>

      <Link href="/ahwal">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h2>
        مدني
        <br />
        État Civil
        <br />
        Civil Status
      </h2>

      <p>
        اختر القسم المدني الذي تريد الدخول إليه
        <br />
        Choisissez la section civile
        <br />
        Choose the civil section
      </p>

      <br />

      <Link href="/bayanat-qayd">
        <button
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            marginRight: "10px",
            marginBottom: "10px",
          }}
        >
          بيانات قيد — Données d’état civil — Civil Records
        </button>
      </Link>

      <Link href="/tasjil-wiladat">
        <button
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            marginBottom: "10px",
          }}
        >
          تسجيل ولادة — Enregistrement de naissance — Birth Registration
        </button>
      </Link>

    </main>
  );
}