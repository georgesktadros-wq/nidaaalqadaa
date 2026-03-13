import Link from "next/link";
import { journal } from "../../../data/journal";
import { services } from "../../../data/services";
import { encyclopedia } from "../../../data/encyclopedia";

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const article = journal.find((item) => item.id === id);

  if (!article) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1>المقال غير موجود</h1>

        <Link href="/journal">
          <button style={{ marginTop: "20px" }}>العودة إلى المجلة</button>
        </Link>
      </main>
    );
  }

  const categoryLabel =
    article.category === "ahwal-shakhsiyya"
      ? "الأحوال الشخصية"
      : article.category === "tasjil-wiladat"
      ? "تسجيل الولادات"
      : article.category;

  const relatedServices = services.filter((service) =>
    article.related_services.includes(service.id)
  );

  const relatedTerms = encyclopedia.filter((term) =>
    article.related_terms.includes(term.id)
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
      <Link href="/journal">
        <button style={{ marginBottom: "20px" }}>
          ← المجلة الحقوقية — Journal
        </button>
      </Link>

      <h1>{article.title_ar}</h1>
      <h3>{article.title_fr}</h3>
      <h3>{article.title_en}</h3>

      <p style={{ marginTop: "20px" }}>
        <strong>التصنيف:</strong> {categoryLabel}
      </p>

      <p>
        <strong>الكاتب:</strong> {article.author_ar}
      </p>

      <p>
        <strong>التاريخ:</strong> {article.date}
      </p>

      <p style={{ marginTop: "30px", fontSize: "18px", lineHeight: "1.8" }}>
        {article.content_ar}
      </p>

      {relatedServices.length > 0 && (
        <section style={{ marginTop: "40px" }}>
          <h2>الإجراءات المرتبطة</h2>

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