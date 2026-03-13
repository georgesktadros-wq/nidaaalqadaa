import Link from "next/link";
import { services } from "../../../data/services";
import { library } from "../../../data/library";
import { encyclopedia } from "../../../data/encyclopedia";

export default async function ServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const service = services.find((item) => item.id === id);

  if (!service) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>الخدمة غير موجودة</h1>

        <Link href="/">
          <button style={{ marginTop: "20px" }}>
            ← رجوع — Retour — Back
          </button>
        </Link>
      </main>
    );
  }

  const relatedLaws = library.filter((item) =>
    service.related_laws.includes(item.id)
  );

  const relatedTerms = encyclopedia.filter((item) =>
    service.related_terms.includes(item.id)
  );

  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <Link href="/">
        <button style={{ marginBottom: "20px" }}>
          ← رجوع — Retour — Back
        </button>
      </Link>

      <h1>{service.title_ar}</h1>
      <h3>{service.title_fr}</h3>
      <h3>{service.title_en}</h3>

      <p style={{ marginTop: "20px" }}>{service.summary_ar}</p>

      <h2 style={{ marginTop: "30px" }}>خطوات المعاملة</h2>
      <ol>
        {service.steps_ar.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <h2 style={{ marginTop: "30px" }}>المستندات المطلوبة</h2>
      <ul>
        {service.documents_ar.map((doc, index) => (
          <li key={index}>{doc}</li>
        ))}
      </ul>

      <h2 style={{ marginTop: "30px" }}>المصدر القانوني</h2>
      <ul>
        {service.legal_basis_ar.map((law, index) => (
          <li key={index}>{law}</li>
        ))}
      </ul>

      {(relatedLaws.length > 0 || relatedTerms.length > 0) && (
        <section style={{ marginTop: "40px" }}>
          <h2>روابط معرفية</h2>
        </section>
      )}

      {relatedLaws.length > 0 && (
        <section style={{ marginTop: "20px" }}>
          <h2>المراجع القانونية المرتبطة</h2>

          {relatedLaws.map((item) => (
            <div key={item.id} style={{ marginBottom: "12px" }}>
              <Link href={`/library/${item.id}`}>
                {item.title_ar} — {item.title_en}
              </Link>
            </div>
          ))}
        </section>
      )}

      {relatedTerms.length > 0 && (
        <section style={{ marginTop: "20px" }}>
          <h2>المصطلحات المرتبطة</h2>

          {relatedTerms.map((item) => (
            <div key={item.id} style={{ marginBottom: "12px" }}>
              <Link href={`/encyclopedia/${item.id}`}>
                {item.title_ar} — {item.title_en}
              </Link>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}