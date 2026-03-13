import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Jurixa</h1>

      <p>Lebanon Legal Platform</p>

      <br />

      <Link href="/search">
        <button style={{ padding: "10px 20px", fontSize: "16px", marginBottom: "20px" }}>
          البحث القانوني — Legal Search
        </button>
      </Link>

      <br />

      <h2>Platform Sections</h2>

      <br />

      <Link href="/ahwal">
        <button style={{ padding: "10px 20px", fontSize: "16px", marginBottom: "10px" }}>
          الإجراءات القانونية — Legal Procedures
        </button>
      </Link>

      <br />

      <Link href="/encyclopedia">
        <button style={{ padding: "10px 20px", fontSize: "16px", marginBottom: "10px" }}>
          الموسوعة القانونية — Legal Encyclopedia
        </button>
      </Link>

      <br />

      <Link href="/library">
        <button style={{ padding: "10px 20px", fontSize: "16px", marginBottom: "10px" }}>
          المكتبة الحقوقية — Legal Library
        </button>
      </Link>

      <br />

      <button style={{ padding: "10px 20px", fontSize: "16px", marginBottom: "10px" }}>
        المجتمع القانوني — Legal Community
      </button>

      <br />

      <button style={{ padding: "10px 20px", fontSize: "16px", marginBottom: "10px" }}>
        المتجر — Store
      </button>
    </main>
  );
}