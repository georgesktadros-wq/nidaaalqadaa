import Link from "next/link";
import { library } from "../../data/library";

export default function LibraryPage() {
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

      <h2>المكتبة الحقوقية</h2>
      <h3>Legal Library</h3>

      <p style={{ marginBottom: "30px" }}>
        مجموعة من القوانين والمراجع القانونية في لبنان.
      </p>

      {library.map((item) => (
        <Link key={item.id} href={`/library/${item.id}`}>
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