import Link from "next/link";
import { services } from "../../data/services";

export default function TasjilWiladatPage() {

  const filteredServices = services.filter(
    (service) => service.category === "tasjil-wiladat"
  );

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>

      <Link href="/madani">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h1>
        تسجيل ولادة
        <br />
        Enregistrement de naissance
        <br />
        Birth Registration
      </h1>

      <p>
        اختر الخدمة
        <br />
        Choisissez le service
        <br />
        Choose the service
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