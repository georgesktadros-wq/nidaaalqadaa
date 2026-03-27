import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "qadaa.ai",
  description: "qadaa.ai — Legal workflow platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "var(--app-bg, #ffffff)",
          color: "var(--app-fg, #17201b)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <style>{`
          :root {
            --app-bg: #ffffff;
            --app-fg: #17201b;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              --app-bg: #000000;
              --app-fg: #f5f7f6;
            }
          }
        `}</style>
        {children}
      </body>
    </html>
  );
}
