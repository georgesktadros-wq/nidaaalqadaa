"use client";

import { useState } from "react";

export default function AdminPage() {
  const [serviceForm, setServiceForm] = useState({
    id: "",
    category: "",
    title_ar: "",
    title_fr: "",
    title_en: "",
    steps: "",
    documents: "",
    legal_sources: "",
  });

  const [encyclopediaForm, setEncyclopediaForm] = useState({
    id: "",
    category: "",
    title_ar: "",
    title_fr: "",
    title_en: "",
    content_ar: "",
    content_en: "",
  });

  const [libraryForm, setLibraryForm] = useState({
    id: "",
    category: "",
    title_ar: "",
    title_fr: "",
    title_en: "",
    description_ar: "",
    description_en: "",
  });

  const [audienceForm, setAudienceForm] = useState({
    id: "",
    type: "",
    name_ar: "",
    name_en: "",
    description_ar: "",
    description_en: "",
  });

  return (
    <main style={{ padding: "40px", fontFamily: "Arial", maxWidth: "1000px", margin: "0 auto" }}>
      <h1>Jurixa Admin</h1>
      <p>Internal data entry forms for building the Jurixa database.</p>

      <section style={{ marginTop: "40px", padding: "20px", border: "1px solid #ddd", borderRadius: "12px" }}>
        <h2>1. Service Form</h2>
        <p>Use this form to add legal procedures and services.</p>

        <div style={{ display: "grid", gap: "12px" }}>
          <input
            type="text"
            placeholder="id"
            value={serviceForm.id}
            onChange={(e) => setServiceForm({ ...serviceForm, id: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="category"
            value={serviceForm.category}
            onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_ar"
            value={serviceForm.title_ar}
            onChange={(e) => setServiceForm({ ...serviceForm, title_ar: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_fr"
            value={serviceForm.title_fr}
            onChange={(e) => setServiceForm({ ...serviceForm, title_fr: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_en"
            value={serviceForm.title_en}
            onChange={(e) => setServiceForm({ ...serviceForm, title_en: e.target.value })}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="steps (one per line)"
            value={serviceForm.steps}
            onChange={(e) => setServiceForm({ ...serviceForm, steps: e.target.value })}
            rows={5}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="documents (one per line)"
            value={serviceForm.documents}
            onChange={(e) => setServiceForm({ ...serviceForm, documents: e.target.value })}
            rows={5}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="legal_sources (one per line)"
            value={serviceForm.legal_sources}
            onChange={(e) => setServiceForm({ ...serviceForm, legal_sources: e.target.value })}
            rows={4}
            style={{ padding: "12px" }}
          />

          <button style={{ padding: "12px 20px", fontSize: "16px", width: "fit-content" }}>
            Save Service
          </button>
        </div>
      </section>

      <section style={{ marginTop: "40px", padding: "20px", border: "1px solid #ddd", borderRadius: "12px" }}>
        <h2>2. Encyclopedia Form</h2>
        <p>Use this form to add legal concepts and definitions.</p>

        <div style={{ display: "grid", gap: "12px" }}>
          <input
            type="text"
            placeholder="id"
            value={encyclopediaForm.id}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, id: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="category"
            value={encyclopediaForm.category}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, category: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_ar"
            value={encyclopediaForm.title_ar}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, title_ar: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_fr"
            value={encyclopediaForm.title_fr}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, title_fr: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_en"
            value={encyclopediaForm.title_en}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, title_en: e.target.value })}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="content_ar"
            value={encyclopediaForm.content_ar}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, content_ar: e.target.value })}
            rows={5}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="content_en"
            value={encyclopediaForm.content_en}
            onChange={(e) => setEncyclopediaForm({ ...encyclopediaForm, content_en: e.target.value })}
            rows={5}
            style={{ padding: "12px" }}
          />

          <button style={{ padding: "12px 20px", fontSize: "16px", width: "fit-content" }}>
            Save Encyclopedia Entry
          </button>
        </div>
      </section>

      <section style={{ marginTop: "40px", padding: "20px", border: "1px solid #ddd", borderRadius: "12px" }}>
        <h2>3. Library Form</h2>
        <p>Use this form to add laws, regulations, books, and references.</p>

        <div style={{ display: "grid", gap: "12px" }}>
          <input
            type="text"
            placeholder="id"
            value={libraryForm.id}
            onChange={(e) => setLibraryForm({ ...libraryForm, id: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="category"
            value={libraryForm.category}
            onChange={(e) => setLibraryForm({ ...libraryForm, category: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_ar"
            value={libraryForm.title_ar}
            onChange={(e) => setLibraryForm({ ...libraryForm, title_ar: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_fr"
            value={libraryForm.title_fr}
            onChange={(e) => setLibraryForm({ ...libraryForm, title_fr: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="title_en"
            value={libraryForm.title_en}
            onChange={(e) => setLibraryForm({ ...libraryForm, title_en: e.target.value })}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="description_ar"
            value={libraryForm.description_ar}
            onChange={(e) => setLibraryForm({ ...libraryForm, description_ar: e.target.value })}
            rows={4}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="description_en"
            value={libraryForm.description_en}
            onChange={(e) => setLibraryForm({ ...libraryForm, description_en: e.target.value })}
            rows={4}
            style={{ padding: "12px" }}
          />

          <button style={{ padding: "12px 20px", fontSize: "16px", width: "fit-content" }}>
            Save Library Item
          </button>
        </div>
      </section>

      <section style={{ marginTop: "40px", padding: "20px", border: "1px solid #ddd", borderRadius: "12px" }}>
        <h2>4. Audience Form</h2>
        <p>Use this form to add legal audience categories in Lebanon.</p>

        <div style={{ display: "grid", gap: "12px" }}>
          <input
            type="text"
            placeholder="id"
            value={audienceForm.id}
            onChange={(e) => setAudienceForm({ ...audienceForm, id: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="type (student / lawyer / professor / researcher...)"
            value={audienceForm.type}
            onChange={(e) => setAudienceForm({ ...audienceForm, type: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="name_ar"
            value={audienceForm.name_ar}
            onChange={(e) => setAudienceForm({ ...audienceForm, name_ar: e.target.value })}
            style={{ padding: "12px" }}
          />

          <input
            type="text"
            placeholder="name_en"
            value={audienceForm.name_en}
            onChange={(e) => setAudienceForm({ ...audienceForm, name_en: e.target.value })}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="description_ar"
            value={audienceForm.description_ar}
            onChange={(e) => setAudienceForm({ ...audienceForm, description_ar: e.target.value })}
            rows={4}
            style={{ padding: "12px" }}
          />

          <textarea
            placeholder="description_en"
            value={audienceForm.description_en}
            onChange={(e) => setAudienceForm({ ...audienceForm, description_en: e.target.value })}
            rows={4}
            style={{ padding: "12px" }}
          />

          <button style={{ padding: "12px 20px", fontSize: "16px", width: "fit-content" }}>
            Save Audience Entry
          </button>
        </div>
      </section>
    </main>
  );
}