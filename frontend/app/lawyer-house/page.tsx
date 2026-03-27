import Link from "next/link";

const cardStyle = {
  background: "#111827",
  borderRadius: "16px",
  padding: "20px",
  border: "1px solid #1f2937",
  color: "#e5e7eb",
  fontSize: "17px",
  fontWeight: 600 as const,
};

export default function LawyerHousePage() {
  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#020617",
        fontFamily: "Arial, sans-serif",
        color: "#e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "34px",
            marginBottom: "10px",
            color: "#f8fafc",
          }}
        >
          بيت المحامي
        </h1>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            color: "#9ca3af",
            marginBottom: "40px",
            maxWidth: "700px",
          }}
        >
          مساحة عمل متقدمة لإدارة المكتب القانوني، تشمل العملاء، القضايا،
          الجلسات، والمستندات ضمن بيئة منظمة وآمنة.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          <Link href="/lawyer-house/new-client" style={{ textDecoration: "none" }}>
            <div style={{ ...cardStyle, cursor: "pointer" }}>
              فتح سجل client جديد
            </div>
          </Link>

          <Link href="/lawyer-house/clients" style={{ textDecoration: "none" }}>
            <div style={{ ...cardStyle, cursor: "pointer" }}>
              عرض ملفات clients
            </div>
          </Link>

          <div style={cardStyle}>القضايا</div>
          <div style={cardStyle}>الجلسات</div>
          <div style={cardStyle}>المستندات</div>
          <div style={cardStyle}>المهام</div>
        </div>
      </div>
    </main>
  );
}