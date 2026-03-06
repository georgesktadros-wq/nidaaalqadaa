import Link from "next/link";

export default function BayanatQaydPage() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <Link href="/madani">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h1>
        بيانات قيد<br />
        Données d’état civil<br />
        Civil Status Records
      </h1>

      <p>
        اختر نوع بيان القيد<br />
        Choisissez le type de relevé<br />
        Choose the type of record
      </p>

      <br />

      <Link href="/bayan-qayd-fardi">
        <button style={{ padding: "10px 20px", fontSize: "16px", marginRight: "10px" }}>
          بيان قيد فردي — Extrait individuel — Individual Record
        </button>
      </Link>

      <Link href="/bayan-qayd-aaili">
        <button style={{ padding: "10px 20px", fontSize: "16px" }}>
          بيان قيد عائلي — Extrait familial — Family Record
        </button>
      </Link>
    </main>
  );
}