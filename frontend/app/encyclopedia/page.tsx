import Link from "next/link";
import { encyclopedia } from "../../data/encyclopedia";

export default function EncyclopediaPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>Jurixa</h1>

      <Link href="/">
        <button style={{ marginBottom: "20px" }}>
          ← الرئيسية — Home
        </button>
      </Link>

      <h2>الموسوعة القانونية</h2>
      <h3>Legal Encyclopedia</h3>

      <p style={{ marginBottom: "30px" }}>
        شرح المفاهيم القانونية الأساسية في القانون اللبناني.
      </p>

      {encyclopedia.map((item) => (
        <Link key={item.id} href={`/encyclopedia/${item.id}`}>
          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
              cursor: "pointer",
            }}
          >
            <h3>{item.title_ar}</h3>

            <p>{item.title_fr}</p>

            <p>{item.title_en}</p>

            <p>{item.description_ar}</p>
          </div>
        </Link>
      ))}
    </main>
  );
}