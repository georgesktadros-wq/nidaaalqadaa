import Link from "next/link";
import { servicesData } from "../../data/services/servicesData";

export default function ServicesPage() {
  return (
    <main
      dir="rtl"
      style={{
        padding: "40px",
        background: "#020617",
        minHeight: "100vh",
        color: "#e5e7eb",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>الخدمات القانونية</h1>

      {servicesData.map((category) => (
        <div key={category.id} style={{ marginBottom: "30px" }}>
          <h2 style={{ color: "#cabb9f" }}>{category.title}</h2>

          <div style={{ marginTop: "10px" }}>
            {category.items.map((service) => (
              <div key={service.id} style={{ marginBottom: "10px" }}>
                <Link
                  href={`/lawyer-house/matters/new?service=${service.id}`}
                  style={{
                    display: "inline-block",
                    padding: "10px 16px",
                    background: "#111827",
                    borderRadius: "10px",
                    textDecoration: "none",
                    color: "#e5e7eb",
                    border: "1px solid #1f2937",
                  }}
                >
                  {service.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}