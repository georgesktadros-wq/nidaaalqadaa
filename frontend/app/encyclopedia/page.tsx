import Link from "next/link";
import { encyclopedia } from "@/data/encyclopedia";

export default function EncyclopediaPage() {
  return (
    <main
      dir="rtl"
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <Link href="/">
        <button style={{ marginBottom: "20px" }}>رجوع إلى لوحة التحكم</button>
      </Link>

      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        الموسوعة القانونية
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {encyclopedia.map((item) => (
          <Link key={item.id} href={`/encyclopedia/${item.id}`}>
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "16px",
                background: "#fff",
              }}
            >
              <h2 style={{ margin: "0 0 10px 0" }}>
                {item.title_ar || item.title_fr || item.title_en}
              </h2>
              <p style={{ margin: 0 }}>
                {item.summary_ar ||
                  item.description_ar ||
                  item.summary_fr ||
                  item.description_fr ||
                  item.summary_en ||
                  item.description_en ||
                  ""}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}