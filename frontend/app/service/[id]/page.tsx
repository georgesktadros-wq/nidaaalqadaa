import Link from "next/link";
import { servicesData } from "../../../data/services/servicesData";

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const service = servicesData
    .flatMap((category) => category.items)
    .find((item) => item.id === id);

  if (!service) {
    return (
      <main
        dir="rtl"
        style={{
          minHeight: "100vh",
          padding: "40px",
          background: "#020617",
          fontFamily: "Arial",
          color: "#e5e7eb",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <Link href="/services" style={{ color: "#cabb9f" }}>
            العودة إلى الخدمات
          </Link>

          <h1 style={{ marginTop: "20px" }}>
            الخدمة غير موجودة
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#020617",
        fontFamily: "Arial",
        color: "#e5e7eb",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <Link
          href="/services"
          style={{
            color: "#cabb9f",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          العودة إلى الخدمات
        </Link>

        <h1 style={{ marginTop: "20px", fontSize: "28px" }}>
          {service.title}
        </h1>

        <div
          style={{
            marginTop: "20px",
            background: "#0f172a",
            border: "1px solid #1f2937",
            borderRadius: "16px",
            padding: "20px",
            lineHeight: "1.8",
          }}
        >
          هذه صفحة مخصصة لهذه الخدمة.
          <br />
          لاحقًا ستحتوي على:
          <br />- الشرح القانوني
          <br />- المستندات المطلوبة
          <br />- الخطوات
          <br />- النماذج
        </div>

        <div style={{ marginTop: "20px" }}>
          <Link
            href={`/lawyer-house/matters/new?service=${service.id}`}
            style={{
              display: "inline-block",
              background: "#354f40",
              color: "#ffffff",
              padding: "12px 18px",
              borderRadius: "10px",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            تنفيذ هذه الخدمة داخل بيت المحامي
          </Link>
        </div>
      </div>
    </main>
  );
}