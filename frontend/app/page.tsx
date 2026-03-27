import Image from "next/image"
import Link from "next/link"

const PRIMARY = "#32493c"
const SECONDARY = "#cabb9f"
const TEXT = "#17201b"
const MUTED = "#5f6f66"
const BORDER = "#d8ded9"

const features = [
  {
    title: "Structured Legal Services",
    text: "A clear path for every service: data, preview, calibration, and final printing without chaos.",
  },
  {
    title: "Manageable Official Forms",
    text: "Smart official form management with a clear split between the manual version and the system version.",
  },
  {
    title: "Lawyer-Centered Workflow",
    text: "A platform designed for Lebanese legal work, from file to service to execution.",
  },
]

const steps = [
  "Choose the right legal service.",
  "Enter the data step by step.",
  "Preview the form before printing.",
  "Print or export the final version from the system.",
]

export default function HomePage() {
  return (
    <>
      <style>{`
        :root {
          --home-bg: #ffffff;
          --home-surface: #ffffff;
          --home-surface-alt: #f9faf8;
          --home-text: #17201b;
          --home-muted: #5f6f66;
          --home-border: #d8ded9;
        }

        @media (prefers-color-scheme: dark) {
          :root {
            --home-bg: #000000;
            --home-surface: #0f1411;
            --home-surface-alt: #111713;
            --home-text: #f3f5f4;
            --home-muted: #b9c3bd;
            --home-border: #243129;
          }
        }
      `}</style>

      <main
        dir="ltr"
        style={{
          minHeight: "100vh",
          background: "var(--home-bg)",
          color: "var(--home-text)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 30,
            backdropFilter: "blur(10px)",
            background: "color-mix(in srgb, var(--home-bg) 88%, transparent)",
            borderBottom: `1px solid var(--home-border)`,
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                style={{
                  background: "var(--home-surface)",
                  border: `1px solid var(--home-border)`,
                  borderRadius: "14px",
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image src="/brand/logo.png" alt="نداء القضاء" width={120} height={40} style={{ height: "40px", width: "auto" }} />
              </div>

              <div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: PRIMARY }}>
                  نداء القضاء
                </div>
                <div style={{ fontSize: "12px", color: "var(--home-muted)" }}>
                  Legal workflow platform
                </div>
              </div>
            </div>

            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <a href="#features" style={{ color: PRIMARY, textDecoration: "none", fontWeight: 700 }}>
                Features
              </a>
              <a href="#how-it-works" style={{ color: PRIMARY, textDecoration: "none", fontWeight: 700 }}>
                How it works
              </a>
              <Link href="/services" style={{ color: PRIMARY, textDecoration: "none", fontWeight: 700 }}>
                Services
              </Link>
              <Link href="/dashboard" style={{ color: PRIMARY, textDecoration: "none", fontWeight: 700 }}>
                Dashboard
              </Link>
            </nav>
          </div>
        </header>

        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 24px 40px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 0.8fr",
              gap: "28px",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "var(--home-surface-alt)",
                  border: `1px solid var(--home-border)`,
                  color: PRIMARY,
                  padding: "8px 14px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "18px",
                }}
              >
                Lebanese legal workflow platform
              </div>

              <h1
                style={{
                  fontSize: "56px",
                  lineHeight: 1.05,
                  margin: "0 0 18px",
                  color: PRIMARY,
                  fontWeight: 900,
                }}
              >
                نعيد تنظيم العمل القانوني
                <br />
                من الأساس
              </h1>

              <p
                style={{
                  fontSize: "20px",
                  lineHeight: 1.9,
                  color: "var(--home-muted)",
                  margin: "0 0 28px",
                  maxWidth: "760px",
                }}
              >
                qadaa.ai creates a clear path for every legal service: from data entry, to preview, to calibration, to final print — without the usual chaos that wastes time and energy.
              </p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                <Link
                  href="/dashboard"
                  style={{
                    background: PRIMARY,
                    color: "#fff",
                    textDecoration: "none",
                    padding: "14px 22px",
                    borderRadius: "16px",
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  Open Dashboard
                </Link>

                <Link
                  href="/services"
                  style={{
                    background: "var(--home-surface)",
                    color: PRIMARY,
                    textDecoration: "none",
                    padding: "14px 22px",
                    borderRadius: "16px",
                    border: `1px solid var(--home-border)`,
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  استكشف Services
                </Link>
              </div>
            </div>

            <div
              style={{
                background: "var(--home-surface)",
                border: `1px solid var(--home-border)`,
                borderRadius: "28px",
                padding: "20px",
                boxShadow: "0 14px 40px rgba(25,39,31,0.08)",
              }}
            >
              <div
                style={{
                  background: "var(--home-surface-alt)",
                  border: `1px solid var(--home-border)`,
                  borderRadius: "22px",
                  minHeight: "380px",
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "var(--home-surface)",
                    border: `1px solid var(--home-border)`,
                    borderRadius: "16px",
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Image
                      src="/brand/logo.png"
                      alt="نداء القضاء"
                      width={110}
                      height={36}
                      style={{ width: "110px", height: "auto", objectFit: "contain" }}
                      priority
                    />
                  </div>
                  <div
                    style={{
                      background: PRIMARY,
                      color: "#fff",
                      borderRadius: "999px",
                      padding: "6px 10px",
                      fontSize: "12px",
                      fontWeight: 800,
                    }}
                  >
                    Dashboard
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      background: "var(--home-surface)",
                      border: `1px solid var(--home-border)`,
                      borderRadius: "16px",
                      padding: "16px",
                    }}
                  >
                    <div style={{ fontSize: "12px", color: "var(--home-muted)", marginBottom: "8px", fontWeight: 700 }}>
                      ACTIVE SERVICE
                    </div>
                    <div style={{ fontSize: "20px", color: PRIMARY, fontWeight: 900, marginBottom: "8px" }}>
                      N1 Declaration
                    </div>
                    <div style={{ fontSize: "14px", color: "var(--home-muted)", lineHeight: 1.8 }}>
                      Structured legal workflow from data entry to final output.
                    </div>
                  </div>

                  <div
                    style={{
                      background: PRIMARY,
                      borderRadius: "16px",
                      padding: "16px",
                      color: "#fff",
                    }}
                  >
                    <div style={{ fontSize: "12px", opacity: 0.8, marginBottom: "8px", fontWeight: 700 }}>
                      WORKFLOW
                    </div>
                    <div style={{ fontSize: "26px", fontWeight: 900, marginBottom: "10px" }}>
                      4 Steps
                    </div>
                    <div style={{ fontSize: "14px", lineHeight: 1.8, color: "#ecf0ec" }}>
                      Fill → Preview → Calibrate → Print
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--home-surface)",
                    border: `1px solid var(--home-border)`,
                    borderRadius: "16px",
                    padding: "16px",
                    display: "grid",
                    gap: "10px",
                  }}
                >
                  <div style={{ height: "12px", width: "38%", background: "#e8ece8", borderRadius: "999px" }} />
                  <div style={{ height: "10px", width: "100%", background: "#eef2ef", borderRadius: "999px" }} />
                  <div style={{ height: "10px", width: "88%", background: "#eef2ef", borderRadius: "999px" }} />
                  <div style={{ height: "10px", width: "72%", background: "#eef2ef", borderRadius: "999px" }} />
                  <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                    <div style={{ height: "34px", flex: 1, background: "#eef2ef", borderRadius: "12px" }} />
                    <div style={{ height: "34px", flex: 1, background: "#dbe5de", borderRadius: "12px" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 72px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: SECONDARY, marginBottom: "10px" }}>
              FEATURES
            </div>
            <h2 style={{ fontSize: "40px", margin: 0, color: PRIMARY, fontWeight: 900 }}>
              Why this platform is different
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "18px",
            }}
          >
            {features.map((feature) => (
              <article
                key={feature.title}
                style={{
                  background: "var(--home-surface)",
                  border: `1px solid var(--home-border)`,
                  borderRadius: "24px",
                  padding: "24px",
                }}
              >
                <h3 style={{ fontSize: "22px", margin: "0 0 12px", color: PRIMARY, fontWeight: 800 }}>
                  {feature.title}
                </h3>
                <p style={{ margin: 0, color: "var(--home-muted)", lineHeight: 1.9, fontSize: "16px" }}>
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="how-it-works"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px 96px",
          }}
        >
          <div
            style={{
              background: "var(--home-surface)",
              border: `1px solid var(--home-border)`,
              borderRadius: "28px",
              padding: "32px",
            }}
          >
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "14px", fontWeight: 800, color: SECONDARY, marginBottom: "10px" }}>
                HOW IT WORKS
              </div>
              <h2 style={{ fontSize: "38px", margin: 0, color: PRIMARY, fontWeight: 900 }}>
                A clear workflow, service by service
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "16px" }}>
              {steps.map((step, index) => (
                <div
                  key={step}
                  style={{
                    border: `1px solid var(--home-border)`,
                    borderRadius: "20px",
                    padding: "20px",
                    background: "var(--home-surface-alt)",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: PRIMARY,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      marginBottom: "14px",
                    }}
                  >
                    {index + 1}
                  </div>
                  <p style={{ margin: 0, color: "var(--home-muted)", lineHeight: 1.8, fontWeight: 700 }}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
