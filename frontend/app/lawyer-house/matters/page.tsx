"use client";

import Link from "next/link";

const PRIMARY = "#354f40";
const SECONDARY = "#cabb9f";

export default function MattersPage() {
  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#020617",
        fontFamily: "Arial, sans-serif",
        color: "#e5e7eb",
        textAlign: "right",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ marginBottom: "20px" }}>
          <Link
            href="/lawyer-house"
            style={{
              color: SECONDARY,
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            العودة إلى بيت المحامي
          </Link>
        </div>

        <div
          style={{
            background: "#111827",
            border: "1px solid #1f2937",
            borderRadius: "18px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: `linear-gradient(90deg, ${PRIMARY} 0%, ${SECONDARY} 100%)`,
              padding: "28px",
              color: "#ffffff",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: "8px",
              }}
            >
              الملفات / القضايا
            </div>

            <h1
              style={{
                fontSize: "34px",
                margin: 0,
              }}
            >
              Legal Matters
            </h1>
          </div>

          <div style={{ padding: "24px" }}>
            <div
              style={{
                background: "#0f172a",
                border: "1px solid #1f2937",
                borderRadius: "14px",
                padding: "16px",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "8px",
                }}
              >
                حالة القسم
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                هذه أول نسخة من قسم الملفات / القضايا. في الخطوات التالية سنضيف
                إنشاء ملف جديد، ربطه بالعميل، وتحديد نوع الملف وحالته.
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <div
                style={{
                  background: "#0f172a",
                  border: "1px solid #1f2937",
                  borderRadius: "14px",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: "13px",
                    marginBottom: "8px",
                  }}
                >
                  الملفات المفتوحة
                </div>

                <div
                  style={{
                    color: "#e5e7eb",
                    fontSize: "18px",
                    fontWeight: 700,
                  }}
                >
                  0
                </div>
              </div>

              <div
                style={{
                  background: "#0f172a",
                  border: "1px solid #1f2937",
                  borderRadius: "14px",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: "13px",
                    marginBottom: "8px",
                  }}
                >
                  الملفات المقفلة
                </div>

                <div
                  style={{
                    color: "#e5e7eb",
                    fontSize: "18px",
                    fontWeight: 700,
                  }}
                >
                  0
                </div>
              </div>
            </div>

            <div style={{ marginTop: "16px" }}>
              <Link
                href="/lawyer-house/matters/new"
                style={{
                  display: "inline-block",
                  background: PRIMARY,
                  color: "#ffffff",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                إنشاء ملف جديد
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}