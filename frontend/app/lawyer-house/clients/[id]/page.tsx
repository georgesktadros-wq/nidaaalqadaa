"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useParams } from "next/navigation";

type Client = {
  id: number;
  name?: string;
  firstName?: string;
  fatherName?: string;
  lastName?: string;
  phone: string;
  email: string;
  notes?: string;
};

const PRIMARY = "#354f40";
const SECONDARY = "#cabb9f";

export default function ClientDetailsPage() {
  const params = useParams();
  const clientId = Number(params.id);

  const clients: Client[] = JSON.parse(localStorage.getItem("clients") || "[]");

  const client = useMemo(() => {
    return clients.find((item) => item.id === clientId);
  }, [clients, clientId]);

  const fullName = useMemo(() => {
    if (!client) return "";

    if (client.firstName || client.fatherName || client.lastName) {
      return [client.firstName, client.fatherName, client.lastName]
        .filter(Boolean)
        .join(" ");
    }

    return client.name || "Client";
  }, [client]);

  const clientAccessId = useMemo(() => {
    if (!client) return "";
    return `NQ-CL-${String(client.id).slice(-6).padStart(6, "0")}`;
  }, [client]);

  const clientNumber = useMemo(() => {
    if (!client) return "";
    return `CL-${String(client.id).slice(-4).padStart(4, "0")}`;
  }, [client]);

  if (!client) {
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
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
            ملف العميل
          </h1>

          <p style={{ color: "#9ca3af", marginBottom: "24px" }}>
            لم يتم العثور على هذا العميل.
          </p>

          <Link
            href="/lawyer-house/clients"
            style={{
              display: "inline-block",
              background: PRIMARY,
              color: "#ffffff",
              padding: "12px 16px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            العودة إلى ملفات العملاء
          </Link>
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
        fontFamily: "Arial, sans-serif",
        color: "#e5e7eb",
        textAlign: "right",
      }}
    >
      <div style={{ maxWidth: "950px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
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

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              style={{
                background: "#0f172a",
                color: "#e5e7eb",
                border: "1px solid #1f2937",
                borderRadius: "10px",
                padding: "10px 14px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              تعديل الملف
            </button>

            <Link
              href={`/client-portal/${client.id}`}
              style={{
                display: "inline-block",
                background: PRIMARY,
                color: "#ffffff",
                borderRadius: "10px",
                padding: "10px 14px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              دخول مساحة العميل
            </Link>
          </div>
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
              ملف العميل
            </div>

            <h1
              style={{
                fontSize: "34px",
                margin: 0,
              }}
            >
              {fullName}
            </h1>
          </div>

          <div
            style={{
              padding: "24px",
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
                الاسم الكامل
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {fullName}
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
                رقم الهاتف
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {client.phone}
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
                البريد الإلكتروني
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                  wordBreak: "break-word",
                }}
              >
                {client.email}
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
                رقم العميل الداخلي
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {client.id}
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
                Client Number
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                {clientNumber}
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
                Client Access ID
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "18px",
                  fontWeight: 700,
                  wordBreak: "break-word",
                }}
              >
                {clientAccessId}
              </div>
            </div>
          </div>

          <div style={{ padding: "0 24px 24px" }}>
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
                حالة مساحة العميل
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                تم إنشاء مسار أولي لمساحة العميل، ويمكن الدخول إليه من الزر أعلاه.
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
                الملاحظات
              </div>

              <div
                style={{
                  color: "#e5e7eb",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                {client.notes?.trim() ? client.notes : "لا توجد ملاحظات."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}