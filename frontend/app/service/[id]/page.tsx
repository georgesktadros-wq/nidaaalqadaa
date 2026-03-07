import Link from "next/link";
import { services } from "../../../data/services";

export default async function ServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const service = services.find((s) => s.id === id);

  if (!service) {
    return <div style={{ padding: "40px" }}>Service not found</div>;
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <Link href="/bayanat-qayd">
        <button style={{ padding: "8px 16px", fontSize: "14px", marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h1>
        {service.title_ar}
        <br />
        {service.title_fr}
        <br />
        {service.title_en}
      </h1>

      <h2>خطوات المعاملة</h2>

      <ol>
        {service.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <h2>المستندات المطلوبة</h2>

      <ul>
        {service.documents.map((doc, index) => (
          <li key={index}>{doc}</li>
        ))}
      </ul>

      <h2>المصدر القانوني</h2>

      <ul>
        {service.legal_sources.map((src, index) => (
          <li key={index}>{src}</li>
        ))}
      </ul>
    </main>
  );
}