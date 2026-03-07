import Link from "next/link";
import { services } from "../../data/services";

export default function BayanatQaydPage() {

  const filteredServices = services.filter(
    (service) => service.category === "bayanat-qayd"
  );

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>

      <Link href="/madani">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h1>
        بيانات قيد
        <br />
        Données d’état civil
        <br />
        Civil Status Records
      </h1>

      <p>
        اختر نوع بيان القيد
        <br />
        Choisissez le type de relevé
        <br />
        Choose the type of record
      </p>

      <br />

      {filteredServices.map((service) => (
        <Link key={service.id} href={`/service/${service.id}`}>
          <button
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              marginRight: "10px",
              marginBottom: "10px",
            }}
          >
            {service.title_ar} — {service.title_fr} — {service.title_en}
          </button>
        </Link>
      ))}

    </main>
  );
}