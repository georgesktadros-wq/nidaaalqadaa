import Link from "next/link";

const PRIMARY = "#354f40";
const SECONDARY = "#cabb9f";
const PAGE_BG = "#f7f4ec";
const WHITE = "#ffffff";
const BORDER = "#d9d0bd";
const MUTED = "#6b7280";

const cardStyle: React.CSSProperties = {
  background: WHITE,
  border: `1px solid ${BORDER}`,
  borderRadius: "18px",
  overflow: "hidden",
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
};

const cardHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "18px 20px",
  borderBottom: `1px solid ${BORDER}`,
};

const cardFooterStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 20px",
  borderTop: `1px solid ${BORDER}`,
};

const quickLinkStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "18px 16px",
  borderBottom: `1px solid ${BORDER}`,
  color: PRIMARY,
  textDecoration: "none",
  fontWeight: 700,
};

const statCardStyle: React.CSSProperties = {
  background: WHITE,
  border: `1px solid ${BORDER}`,
  borderRadius: "16px",
  padding: "18px 20px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const listBodyStyle: React.CSSProperties = {
  padding: "14px 16px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const itemStyle: React.CSSProperties = {
  border: `1px solid ${BORDER}`,
  borderRadius: "14px",
  padding: "14px 14px",
  background: "#fcfbf7",
};

export default function DashboardPage() {
  return (
    <main
      dir="ltr"
      style={{
        minHeight: "100vh",
        background: PAGE_BG,
        fontFamily: "Arial, sans-serif",
        color: PRIMARY,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "210px 1fr",
          minHeight: "100vh",
        }}
      >
        <aside
          style={{
            background: "#f3f1ec",
            borderRight: `1px solid ${BORDER}`,
            padding: "10px 8px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div
            style={{
              background: WHITE,
              border: `1px solid ${BORDER}`,
              borderRadius: "16px",
              padding: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                marginBottom: "10px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: PRIMARY,
                    color: WHITE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "12px",
                  }}
                >
                  GF
                </div>

                <div>
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: PRIMARY,
                      marginBottom: "4px",
                    }}
                  >
                    GEORGES&apos;s Law Firm
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      background: SECONDARY,
                      color: PRIMARY,
                      borderRadius: "8px",
                      padding: "3px 8px",
                      fontSize: "11px",
                      fontWeight: 700,
                    }}
                  >
                    SILVER
                  </div>
                </div>
              </div>

              <div style={{ color: PRIMARY, fontWeight: 700 }}>☰</div>
            </div>

            <div style={{ color: MUTED, fontSize: "12px", marginBottom: "10px" }}>
              1/1 Online
            </div>

            <button
              type="button"
              style={{
                width: "100%",
                padding: "11px 12px",
                borderRadius: "12px",
                border: `1px solid ${BORDER}`,
                background: "#f7f4ec",
                color: PRIMARY,
                fontWeight: 700,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              Change Workspace
            </button>
          </div>

          <nav
            style={{
              background: "transparent",
              borderRadius: "16px",
              padding: "0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <Link
              href="/dashboard"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                background: "#ece8df",
                color: PRIMARY,
                padding: "14px 14px",
                borderRadius: "12px",
                fontWeight: 700,
              }}
            >
              <span>🏠</span>
              <span>Dashboard</span>
            </Link>

            <Link
              href="/lawyer-house"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                background: WHITE,
                color: PRIMARY,
                padding: "14px 14px",
                borderRadius: "12px",
                fontWeight: 700,
                border: `1px solid ${BORDER}`,
              }}
            >
              <span>⚖️</span>
              <span>Lawyer House</span>
            </Link>

            <Link
              href="/lawyer-house/clients"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                background: WHITE,
                color: PRIMARY,
                padding: "14px 14px",
                borderRadius: "12px",
                fontWeight: 700,
                border: `1px solid ${BORDER}`,
              }}
            >
              <span>👤</span>
              <span>Clients</span>
            </Link>

            <Link
              href="/lawyer-house/new-client"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                background: WHITE,
                color: PRIMARY,
                padding: "14px 14px",
                borderRadius: "12px",
                fontWeight: 700,
                border: `1px solid ${BORDER}`,
              }}
            >
              <span>➕</span>
              <span>New Client</span>
            </Link>

            <Link
              href="/services"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                background: WHITE,
                color: PRIMARY,
                padding: "14px 14px",
                borderRadius: "12px",
                fontWeight: 700,
                border: `1px solid ${BORDER}`,
              }}
            >
              <span>📂</span>
              <span>Services</span>
            </Link>

            <Link
              href="/search"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                background: WHITE,
                color: PRIMARY,
                padding: "14px 14px",
                borderRadius: "12px",
                fontWeight: 700,
                border: `1px solid ${BORDER}`,
              }}
            >
              <span>🔎</span>
              <span>Search</span>
            </Link>
          </nav>

          <div style={{ marginTop: "auto" }}>
            <div
              style={{
                background: WHITE,
                border: `1px solid ${BORDER}`,
                borderRadius: "16px",
                padding: "16px",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "18px",
                  marginBottom: "8px",
                  color: PRIMARY,
                }}
              >
                Upgrade to Premium Plan
              </div>

              <div
                style={{
                  color: MUTED,
                  fontSize: "13px",
                  lineHeight: "1.7",
                  marginBottom: "14px",
                }}
              >
                Unlock more tools for office management and AI features.
              </div>

              <button
                type="button"
                style={{
                  width: "100%",
                  background: PRIMARY,
                  color: WHITE,
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Upgrade Plan
              </button>
            </div>
          </div>
        </aside>

        <section style={{ padding: "12px 16px 18px" }}>
          <div
            style={{
              background: WHITE,
              border: `1px solid ${BORDER}`,
              borderRadius: "16px",
              padding: "10px 12px",
              display: "grid",
              gridTemplateColumns: "220px 110px 1fr auto",
              gap: "12px",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: "12px",
                padding: "12px 14px",
                fontWeight: 700,
                color: PRIMARY,
                background: WHITE,
              }}
            >
              GEORGES&apos;s AI Twin
            </div>

            <div
              style={{
                border: `1px solid ${BORDER}`,
                borderRadius: "12px",
                padding: "12px 14px",
                background: WHITE,
                color: PRIMARY,
                fontWeight: 700,
              }}
            >
              All
            </div>

            <input
              placeholder="Search matters, contacts, tasks..."
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "12px",
                border: `1px solid ${BORDER}`,
                background: WHITE,
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
                color: PRIMARY,
              }}
            />

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                type="button"
                style={{
                  background: PRIMARY,
                  color: WHITE,
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 16px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                +
              </button>

              <button
                type="button"
                style={{
                  background: PRIMARY,
                  color: WHITE,
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 20px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Start Timer
              </button>

              <button
                type="button"
                style={{
                  background: PRIMARY,
                  color: WHITE,
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 16px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                💬
              </button>

              <button
                type="button"
                style={{
                  background: PRIMARY,
                  color: WHITE,
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 16px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                🔔
              </button>

              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "999px",
                  background: PRIMARY,
                  color: WHITE,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                GT
              </div>
            </div>
          </div>

          <div
            style={{
              background: `linear-gradient(90deg, ${PRIMARY} 0%, ${SECONDARY} 100%)`,
              borderRadius: "18px",
              padding: "26px 28px",
              color: WHITE,
              marginBottom: "16px",
              minHeight: "120px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: "34px", fontWeight: 700, marginBottom: "10px" }}>
              Good Afternoon, GEORGES
            </div>

            <div style={{ fontSize: "22px", opacity: 0.95 }}>
              Today is Thursday, March 19, 2026
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "16px",
              marginBottom: "16px",
            }}
          >
            <div style={statCardStyle}>
              <div style={{ color: MUTED, fontSize: "13px", fontWeight: 700 }}>
                CLIENTS
              </div>
              <div style={{ color: PRIMARY, fontSize: "30px", fontWeight: 700 }}>
                24
              </div>
              <div style={{ color: MUTED, fontSize: "13px" }}>
                Active client records
              </div>
            </div>

            <div style={statCardStyle}>
              <div style={{ color: MUTED, fontSize: "13px", fontWeight: 700 }}>
                LEGAL MATTERS
              </div>
              <div style={{ color: PRIMARY, fontSize: "30px", fontWeight: 700 }}>
                08
              </div>
              <div style={{ color: MUTED, fontSize: "13px" }}>
                Open matters this month
              </div>
            </div>

            <div style={statCardStyle}>
              <div style={{ color: MUTED, fontSize: "13px", fontWeight: 700 }}>
                DOCUMENTS
              </div>
              <div style={{ color: PRIMARY, fontSize: "30px", fontWeight: 700 }}>
                57
              </div>
              <div style={{ color: MUTED, fontSize: "13px" }}>
                Stored office documents
              </div>
            </div>

            <div style={statCardStyle}>
              <div style={{ color: MUTED, fontSize: "13px", fontWeight: 700 }}>
                NOTIFICATIONS
              </div>
              <div style={{ color: PRIMARY, fontSize: "30px", fontWeight: 700 }}>
                03
              </div>
              <div style={{ color: MUTED, fontSize: "13px" }}>
                New alerts waiting
              </div>
            </div>
          </div>

          <div
            style={{
              background: WHITE,
              border: `1px solid ${BORDER}`,
              borderRadius: "16px",
              padding: "18px 20px",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ color: MUTED, fontSize: "20px" }}>
              Click to start a conversation with AI assistant
            </div>

            <Link
              href="/search"
              style={{
                textDecoration: "none",
                width: "44px",
                height: "44px",
                borderRadius: "999px",
                background: "#f7f4ec",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: PRIMARY,
                fontWeight: 700,
                border: `1px solid ${BORDER}`,
              }}
            >
              →
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 0.95fr",
              gap: "20px",
            }}
          >
            <div style={{ display: "grid", gap: "20px" }}>
              <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <div style={{ fontWeight: 700, fontSize: "28px", color: PRIMARY }}>
                    Legal Matters
                  </div>
                </div>

                <div style={listBodyStyle}>
                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Corporate Registration File
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Status: In progress
                    </div>
                  </div>

                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Lease Agreement Review
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Status: Waiting for client
                    </div>
                  </div>
                </div>

                <div style={cardFooterStyle}>
                  <Link
                    href="/lawyer-house"
                    style={{
                      textDecoration: "none",
                      color: PRIMARY,
                      fontWeight: 700,
                    }}
                  >
                    View All
                  </Link>

                  <button
                    type="button"
                    style={{
                      background: PRIMARY,
                      color: WHITE,
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    + Create
                  </button>
                </div>
              </div>

              <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <div style={{ fontWeight: 700, fontSize: "28px", color: PRIMARY }}>
                    Hearings
                  </div>
                </div>

                <div style={listBodyStyle}>
                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Beirut Court Session
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Monday — 10:30 AM
                    </div>
                  </div>

                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Appeal Follow-up
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Wednesday — 12:00 PM
                    </div>
                  </div>
                </div>

                <div style={cardFooterStyle}>
                  <Link
                    href="/lawyer-house"
                    style={{
                      textDecoration: "none",
                      color: PRIMARY,
                      fontWeight: 700,
                    }}
                  >
                    View All
                  </Link>

                  <button
                    type="button"
                    style={{
                      background: PRIMARY,
                      color: WHITE,
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    + Create
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gap: "20px" }}>
              <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <div style={{ fontWeight: 700, fontSize: "28px", color: PRIMARY }}>
                    Calendar
                  </div>
                </div>

                <div style={listBodyStyle}>
                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Client Meeting
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Today — 3:00 PM
                    </div>
                  </div>

                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Document Submission
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Friday — 11:00 AM
                    </div>
                  </div>
                </div>

                <div style={cardFooterStyle}>
                  <Link
                    href="/lawyer-house"
                    style={{
                      textDecoration: "none",
                      color: PRIMARY,
                      fontWeight: 700,
                    }}
                  >
                    View All
                  </Link>

                  <button
                    type="button"
                    style={{
                      background: PRIMARY,
                      color: WHITE,
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    + Create
                  </button>
                </div>
              </div>

              <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <div style={{ fontWeight: 700, fontSize: "28px", color: PRIMARY }}>
                    Tasks
                  </div>
                </div>

                <div style={listBodyStyle}>
                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Review uploaded identity documents
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Priority: High
                    </div>
                  </div>

                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Send client portal credentials
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Priority: Medium
                    </div>
                  </div>
                </div>

                <div style={cardFooterStyle}>
                  <Link
                    href="/lawyer-house"
                    style={{
                      textDecoration: "none",
                      color: PRIMARY,
                      fontWeight: 700,
                    }}
                  >
                    View All
                  </Link>

                  <button
                    type="button"
                    style={{
                      background: PRIMARY,
                      color: WHITE,
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    + Create
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gap: "20px" }}>
              <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <div style={{ fontWeight: 700, fontSize: "28px", color: PRIMARY }}>
                    Quick Links
                  </div>
                </div>

                <div>
                  <Link href="/lawyer-house" style={quickLinkStyle}>
                    <span>Calendar</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link href="/lawyer-house/clients" style={quickLinkStyle}>
                    <span>Contacts</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link href="/lawyer-house/new-client" style={quickLinkStyle}>
                    <span>Documents</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link href="/services" style={quickLinkStyle}>
                    <span>Financial</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link href="/lawyer-house" style={quickLinkStyle}>
                    <span>Hearings</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link href="/lawyer-house" style={quickLinkStyle}>
                    <span>Leads</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link href="/lawyer-house" style={quickLinkStyle}>
                    <span>Legal Matters</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>

                  <Link
                    href="/dashboard"
                    style={{
                      ...quickLinkStyle,
                      borderBottom: "none",
                    }}
                  >
                    <span>Settings</span>
                    <span style={{ color: MUTED }}>›</span>
                  </Link>
                </div>
              </div>

              <div style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <div style={{ fontWeight: 700, fontSize: "28px", color: PRIMARY }}>
                    Notifications
                  </div>
                </div>

                <div style={listBodyStyle}>
                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      New document uploaded
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Client portal activity updated
                    </div>
                  </div>

                  <div style={itemStyle}>
                    <div style={{ fontWeight: 700, marginBottom: "6px" }}>
                      Hearing reminder
                    </div>
                    <div style={{ color: MUTED, fontSize: "13px" }}>
                      Beirut Court Session tomorrow
                    </div>
                  </div>
                </div>

                <div style={cardFooterStyle}>
                  <Link
                    href="/dashboard"
                    style={{
                      textDecoration: "none",
                      color: PRIMARY,
                      fontWeight: 700,
                    }}
                  >
                    View All
                  </Link>

                  <button
                    type="button"
                    style={{
                      background: PRIMARY,
                      color: WHITE,
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Open
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}