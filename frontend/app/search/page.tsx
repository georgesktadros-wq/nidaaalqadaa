"use client";

import { useState } from "react";
import Link from "next/link";

import { services } from "../../data/services";
import { encyclopedia } from "../../data/encyclopedia";
import { library } from "../../data/library";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const serviceResults = services.filter(
    (item) =>
      item.title_ar.toLowerCase().includes(q) ||
      item.title_en.toLowerCase().includes(q)
  );

  const encyclopediaResults = encyclopedia.filter(
    (item) =>
      item.title_ar.toLowerCase().includes(q) ||
      item.title_en.toLowerCase().includes(q) ||
      item.title_fr.toLowerCase().includes(q)
  );

  const libraryResults = library.filter(
    (item) =>
      item.title_ar.toLowerCase().includes(q) ||
      item.title_en.toLowerCase().includes(q) ||
      item.title_fr.toLowerCase().includes(q)
  );

  const totalResults =
    serviceResults.length +
    encyclopediaResults.length +
    libraryResults.length;

  const noResults = q && totalResults === 0;

  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>نداء القضاء</h1>

      <Link href="/">
        <button style={{ padding: "8px 16px", marginBottom: "20px" }}>
          ← Home
        </button>
      </Link>

      <h2>Legal Search</h2>

      <input
        type="text"
        placeholder="ابحث عن مصطلح أو إجراء قانوني..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          marginBottom: "20px",
          fontSize: "16px",
        }}
      />

      {q && totalResults > 0 && (
        <p style={{ marginBottom: "20px", fontWeight: "bold" }}>
          عدد النتائج: {totalResults}
        </p>
      )}

      {q && serviceResults.length > 0 && (
        <section style={{ marginBottom: "30px" }}>
          <h3>Procedures</h3>

          {serviceResults.map((item) => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              <Link href={`/service/${item.id}`}>
                {item.title_ar} — {item.title_en}
              </Link>
            </div>
          ))}
        </section>
      )}

      {q && encyclopediaResults.length > 0 && (
        <section style={{ marginBottom: "30px" }}>
          <h3>Encyclopedia</h3>

          {encyclopediaResults.map((item) => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              <a href={`/encyclopedia/${item.id}`}>
                {item.title_ar} — {item.title_en}
              </a>
            </div>
          ))}
        </section>
      )}

      {q && libraryResults.length > 0 && (
        <section style={{ marginBottom: "30px" }}>
          <h3>Library</h3>

          {libraryResults.map((item) => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              <a href={`/library/${item.id}`}>
                {item.title_ar} — {item.title_en}
              </a>
            </div>
          ))}
        </section>
      )}

      {noResults && (
        <div style={{ marginTop: "40px", fontSize: "18px" }}>
          لا توجد نتائج لهذا البحث
        </div>
      )}
    </main>
  );
}