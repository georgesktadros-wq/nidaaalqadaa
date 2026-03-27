"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("clients") || "[]");
    setClients(stored);
  }, []);

  const getClientFullName = (client: Client) => {
    if (client.firstName || client.fatherName || client.lastName) {
      return [client.firstName, client.fatherName, client.lastName]
        .filter(Boolean)
        .join(" ");
    }

    return client.name || "Client";
  };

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
        <h1
          style={{
            fontSize: "32px",
            marginBottom: "20px",
          }}
        >
          ملفات العملاء
        </h1>

        <p
          style={{
            color: "#9ca3af",
            marginBottom: "30px",
          }}
        >
          إدارة العملاء المسجلين داخل المكتب.
        </p>

        {clients.length === 0 ? (
          <div style={{ color: "#9ca3af" }}>لا يوجد عملاء حتى الآن.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {clients.map((client) => (
              <Link
                key={client.id}
                href={`/lawyer-house/clients/${client.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "#111827",
                    padding: "20px",
                    borderRadius: "12px",
                    border: "1px solid #1f2937",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      fontSize: "18px",
                      marginBottom: "14px",
                      fontWeight: 600,
                      color: "#e5e7eb",
                    }}
                  >
                    {getClientFullName(client)}
                  </div>

                  <div
                    dir="ltr"
                    style={{
                      color: "#9ca3af",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      gap: "8px",
                      textAlign: "left",
                    }}
                  >
                    <span>{client.phone}</span>
                    <span>📞</span>
                  </div>

                  <div
                    dir="ltr"
                    style={{
                      color: "#9ca3af",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      gap: "8px",
                      textAlign: "left",
                      marginTop: "8px",
                    }}
                  >
                    <span>{client.email}</span>
                    <span>✉️</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}