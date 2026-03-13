import Link from "next/link";
import { encyclopedia } from "../../../data/encyclopedia";
import { services } from "../../../data/services";
import { library } from "../../../data/library";

export default async function EncyclopediaItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const item = encyclopedia.find((entry) => entry.id === id);

  if (!item) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>المصطلح غير موجود</h1>

        <Link href="/encyclopedia">
          <button style={{ marginTop: "20px" }}>العودة إلى الموسوعة</button>
        </Link>
      </main>
    );
  }

  const relatedServices = services.filter((service) =>
    item.related_services.includes(service.id)
  );

  const relatedLaws = library.filter((law) =>
    item.related_laws.includes(law.id)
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
      <Link href="/encyclopedia">
        <button style={{ marginBottom: "20px" }}>← Encyclopedia</button>
      </Link>

      <h1>{item.title_ar}</h1>
      <h3>{item.title_fr}</h3>
      <h3>{item.title_en}</h3>

      <p style={{ marginTop: "30px", fontSize: "18px", lineHeight: "1.7" }}>
        {item.description_ar}
      </p>

      {relatedServices.length > 0 && (
        <section style={{ marginTop: "40px" }}>
          <h2>الخدمات المرتبطة</h2>

          {relatedServices.map((service) => (
            <div key={service.id} style={{ marginBottom: "12px" }}>
              <Link href={`/service/${service.id}`}>
                {service.title_ar} — {service.title_en}
              </Link>
            </div>
          ))}
        </section>
      )}

      {relatedLaws.length > 0 && (
        <section style={{ marginTop: "40px" }}>
          <h2>المراجع القانونية المرتبطة</h2>

          {relatedLaws.map((law) => (
            <div key={law.id} style={{ marginBottom: "12px" }}>
              <Link href={`/library/${law.id}`}>
                {law.title_ar} — {law.title_en}
              </Link>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}