import Link from "next/link";
import { journal } from "../../data/journal";

export default function JournalPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>نداء القضاء</h1>

      <Link href="/">
        <button style={{ marginBottom: "20px" }}>
          ← الرئيسية — Home
        </button>
      </Link>

      <h2>المجلة الحقوقية</h2>
      <h3>Legal Journal</h3>

      <p style={{ marginBottom: "30px" }}>
        مقالات وتحليلات قانونية ضمن منصة نداء القضاء.
      </p>

      {journal.map((item) => {
        const categoryLabel =
          item.category === "ahwal-shakhsiyya"
            ? "الأحوال الشخصية"
            : item.category === "tasjil-wiladat"
            ? "تسجيل الولادات"
            : item.category;

        return (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <a
              href={`/journal/${item.id}`}
              style={{
                color: "inherit",
                textDecoration: "none",
                display: "block",
                cursor: "pointer",
              }}
            >
              <h3>{item.title_ar}</h3>
              <p>{item.title_fr}</p>
              <p>{item.title_en}</p>
              <p>{item.excerpt_ar}</p>

              <p>
                <strong>التصنيف:</strong> {categoryLabel}
              </p>

              <p>
                <strong>الكاتب:</strong> {item.author_ar}
              </p>

              <p>
                <strong>التاريخ:</strong> {item.date}
              </p>
            </a>
          </div>
        );
      })}
    </main>
  );
}