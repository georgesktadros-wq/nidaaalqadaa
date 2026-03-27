"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const PRIMARY = "#354f40";
const SECONDARY = "#cabb9f";

export default function ClientPortalPage() {
  const params = useParams();
  const clientId = params.id;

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
      <div style={{ maxWidth: "950px", margin: "0 auto" }}>
        <div style={{ marginBottom: "20px" }}>
          <Link
            href="/lawyer-house/clients"
            style={{
              color: SECONDARY,
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            العودة إلى ملفات العملاء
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
            <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>
              مساحة العميل
            </div>

            <h1 style={{ fontSize: "34px", margin: 0 }}>
              Client Portal
            </h1>
          </div>

          <div style={{ padding: "24px", display: "grid", gap: "16px" }}>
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
                Client ID
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {String(clientId)}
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
                حالة المساحة
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                هذه أول نسخة من مساحة العميل. لاحقًا سنضيف تسجيل الدخول،
                المستندات، الإشعارات، والرسائل الخاصة بالمكتب.
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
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
                <div style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "8px" }}>
                  المستندات
                </div>
                <div style={{ color: "#e5e7eb", fontWeight: 700 }}>
                  غير مفعلة بعد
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
                <div style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "8px" }}>
                  الإشعارات
                </div>
                <div style={{ color: "#e5e7eb", fontWeight: 700 }}>
                  غير مفعلة بعد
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
                <div style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "8px" }}>
                  الرسائل
                </div>
                <div style={{ color: "#e5e7eb", fontWeight: 700 }}>
                  غير مفعلة بعد
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}