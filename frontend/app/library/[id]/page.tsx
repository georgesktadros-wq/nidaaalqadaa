import Link from "next/link";
import { library } from "../../../data/library";
import { services } from "../../../data/services";
import { encyclopedia } from "../../../data/encyclopedia";

export default async function LibraryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const item = library.find((entry) => entry.id === id);

  if (!item) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>المرجع غير موجود</h1>

        <Link href="/library">
          <button style={{ marginTop: "20px" }}>العودة إلى المكتبة</button>
        </Link>
      </main>
    );
  }

  const relatedServices = services.filter((service) =>
    service.related_laws.includes(item.id)
  );

  const relatedTerms = encyclopedia.filter((term) =>
    item.related_terms.includes(term.id)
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
      <Link href="/library">
        <button style={{ marginBottom: "20px" }}>← Library</button>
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

      {relatedTerms.length > 0 && (
        <section style={{ marginTop: "40px" }}>
          <h2>المصطلحات المرتبطة</h2>

          {relatedTerms.map((term) => (
            <div key={term.id} style={{ marginBottom: "12px" }}>
              <Link href={`/encyclopedia/${term.id}`}>
                {term.title_ar} — {term.title_en}
              </Link>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}