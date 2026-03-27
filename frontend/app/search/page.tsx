"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { encyclopedia } from "@/data/encyclopedia";
import { library } from "@/data/library";
import { journal } from "@/data/journal";
import { searchTranslations } from "@/data/searchTranslations";
import {
  Locale,
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  AVAILABLE_LOCALES,
  isValidLocale,
} from "@/data/locale";

type SearchItemType = "services" | "encyclopedia" | "library" | "journal";

type SearchItem = {
  id: string;
  title: string;
  description?: string;
  href: string;
  type: SearchItemType;
  searchableText: string;
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text: string, query: string) {
  if (!query.trim()) {
    return text;
  }

  const safeQuery = escapeRegExp(query.trim());
  const parts = text.split(new RegExp(`(${safeQuery})`, "gi"));

  return parts.map((part, index) =>
    part.toLowerCase() === query.trim().toLowerCase() ? (
      <mark
        key={`${part}-${index}`}
        className="rounded bg-yellow-200 px-1 text-inherit"
      >
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    )
  );
}

function pickFirstString(
  source: Record<string, unknown>,
  keys: string[]
): string {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return "";
}

function collectStringsDeep(value: unknown): string[] {
  if (typeof value === "string") {
    return value.trim() ? [value.trim()] : [];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => collectStringsDeep(item));
  }

  if (value && typeof value === "object") {
    return Object.values(value).flatMap((item) => collectStringsDeep(item));
  }

  return [];
}

function getItemId(item: unknown, fallback: string): string {
  if (item && typeof item === "object" && "id" in item) {
    const value = (item as Record<string, unknown>).id;
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return fallback;
}

function getLocalizedValue(
  item: Record<string, unknown>,
  locale: Locale,
  arKey: string,
  frKey: string,
  enKey: string
): string {
  const localizedValue =
    locale === "fr"
      ? item[frKey]
      : locale === "en"
        ? item[enKey]
        : item[arKey];

  if (typeof localizedValue === "string" && localizedValue.trim()) {
    return localizedValue.trim();
  }

  const fallbackArabic = item[arKey];
  if (typeof fallbackArabic === "string" && fallbackArabic.trim()) {
    return fallbackArabic.trim();
  }

  return "";
}

function getServiceTitle(item: unknown, locale: Locale): string {
  if (!item || typeof item !== "object") {
    return "";
  }

  const record = item as Record<string, unknown>;

  return (
    getLocalizedValue(record, locale, "title_ar", "title_fr", "title_en") ||
    pickFirstString(record, ["title", "name", "label", "subject"])
  );
}

function getServiceDescription(item: unknown, locale: Locale): string {
  if (!item || typeof item !== "object") {
    return "";
  }

  const record = item as Record<string, unknown>;

  return (
    getLocalizedValue(record, locale, "summary_ar", "summary_fr", "summary_en") ||
    pickFirstString(record, ["summary", "description", "excerpt", "content"])
  );
}

function getLocalizedGenericTitle(item: unknown, locale: Locale): string {
  if (!item || typeof item !== "object") {
    return "";
  }

  const record = item as Record<string, unknown>;

  const localizedTitle = getLocalizedValue(
    record,
    locale,
    "title_ar",
    "title_fr",
    "title_en"
  );

  if (localizedTitle) {
    return localizedTitle;
  }

  const directTitle = pickFirstString(record, [
    "title",
    "name",
    "term",
    "question",
    "headline",
    "label",
    "subject",
  ]);

  if (directTitle) {
    return directTitle;
  }

  return collectStringsDeep(item)[0] ?? "";
}

function getLocalizedGenericDescription(item: unknown, locale: Locale): string {
  if (!item || typeof item !== "object") {
    return "";
  }

  const record = item as Record<string, unknown>;

  const localizedSummary = getLocalizedValue(
    record,
    locale,
    "summary_ar",
    "summary_fr",
    "summary_en"
  );

  if (localizedSummary) {
    return localizedSummary;
  }

  const localizedDescription = getLocalizedValue(
    record,
    locale,
    "description_ar",
    "description_fr",
    "description_en"
  );

  if (localizedDescription) {
    return localizedDescription;
  }

  const directDescription = pickFirstString(record, [
    "description",
    "summary",
    "excerpt",
    "content",
    "body",
    "definition",
    "details",
    "text",
  ]);

  if (directDescription) {
    return directDescription;
  }

  return collectStringsDeep(item).slice(1).join(" ").slice(0, 220);
}

function getServiceSearchableText(item: unknown): string {
  if (!item || typeof item !== "object") {
    return "";
  }

  const record = item as Record<string, unknown>;

  return [
    record.title_ar,
    record.title_fr,
    record.title_en,
    record.summary_ar,
    record.summary_fr,
    record.summary_en,
    ...(Array.isArray(record.steps_ar) ? record.steps_ar : []),
    ...(Array.isArray(record.steps_fr) ? record.steps_fr : []),
    ...(Array.isArray(record.steps_en) ? record.steps_en : []),
    ...(Array.isArray(record.documents_ar) ? record.documents_ar : []),
    ...(Array.isArray(record.documents_fr) ? record.documents_fr : []),
    ...(Array.isArray(record.documents_en) ? record.documents_en : []),
    ...(Array.isArray(record.legal_basis_ar) ? record.legal_basis_ar : []),
    ...(Array.isArray(record.legal_basis_fr) ? record.legal_basis_fr : []),
    ...(Array.isArray(record.legal_basis_en) ? record.legal_basis_en : []),
  ]
    .filter((value): value is string => typeof value === "string")
    .join(" ")
    .toLowerCase();
}

function getGenericSearchableText(item: unknown): string {
  return collectStringsDeep(item).join(" ").toLowerCase();
}

export default function SearchPage() {
  const [locale, setLocale] = useState<Locale | null>(null);
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);

    if (isValidLocale(savedLocale)) {
      setLocale(savedLocale);
    } else {
      setLocale(DEFAULT_LOCALE);
    }

    const savedRecent = localStorage.getItem("search-recent");
    if (savedRecent) {
      try {
        const parsed = JSON.parse(savedRecent);
        if (Array.isArray(parsed)) {
          setRecent(parsed.filter((item) => typeof item === "string"));
        }
      } catch {
        setRecent([]);
      }
    }
  }, []);

  useEffect(() => {
    if (locale) {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  }, [locale]);

  useEffect(() => {
    localStorage.setItem("search-recent", JSON.stringify(recent));
  }, [recent]);

  const activeLocale: Locale = locale ?? DEFAULT_LOCALE;
  const isLocaleReady = locale !== null;

  const t = searchTranslations[activeLocale];
  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;

  const allItems = useMemo<SearchItem[]>(() => {
    return [
      ...services.map((item, index) => {
        const id = getItemId(item, `service-${index}`);
        return {
          id,
          title: getServiceTitle(item, activeLocale) || `Service ${index + 1}`,
          description: getServiceDescription(item, activeLocale),
          href: `/service/${id}`,
          type: "services" as const,
          searchableText: getServiceSearchableText(item),
        };
      }),

      ...encyclopedia.map((item, index) => {
        const id = getItemId(item, `encyclopedia-${index}`);
        return {
          id,
          title: getLocalizedGenericTitle(item, activeLocale) || `Term ${index + 1}`,
          description: getLocalizedGenericDescription(item, activeLocale),
          href: `/encyclopedia/${id}`,
          type: "encyclopedia" as const,
          searchableText: getGenericSearchableText(item),
        };
      }),

      ...library.map((item, index) => {
        const id = getItemId(item, `library-${index}`);
        return {
          id,
          title: getLocalizedGenericTitle(item, activeLocale) || `Reference ${index + 1}`,
          description: getLocalizedGenericDescription(item, activeLocale),
          href: `/library/${id}`,
          type: "library" as const,
          searchableText: getGenericSearchableText(item),
        };
      }),

      ...journal.map((item, index) => {
        const id = getItemId(item, `journal-${index}`);
        return {
          id,
          title: getLocalizedGenericTitle(item, activeLocale) || `Article ${index + 1}`,
          description: getLocalizedGenericDescription(item, activeLocale),
          href: `/journal/${id}`,
          type: "journal" as const,
          searchableText: getGenericSearchableText(item),
        };
      }),
    ];
  }, [activeLocale]);

  const filteredItems = useMemo(() => {
    if (!hasQuery) {
      return [];
    }

    const q = trimmedQuery.toLowerCase();
    return allItems.filter((item) => item.searchableText.includes(q));
  }, [allItems, hasQuery, trimmedQuery]);

  const handleSearch = (value: string) => {
    setQuery(value);

    const cleaned = value.trim();
    if (!cleaned) {
      return;
    }

    setRecent((prev) =>
      [cleaned, ...prev.filter((entry) => entry !== cleaned)].slice(0, 5)
    );
  };

  if (!isLocaleReady) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-sm text-gray-500 animate-pulse">Loading...</div>
      </main>
    );
  }

  return (
    <main
      dir={t.dir}
      className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900"
    >
      <section
        className={`mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 md:px-10 lg:px-12 ${
          t.dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        <div className="flex flex-col gap-5">
          <div
            className={`flex flex-wrap gap-2 ${
              t.dir === "rtl" ? "justify-end" : "justify-start"
            }`}
          >
            {AVAILABLE_LOCALES.map((lng) => (
              <button
                key={lng}
                type="button"
                onClick={() => setLocale(lng)}
                className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  activeLocale === lng
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                {lng === "ar" ? "العربية" : lng === "fr" ? "Français" : "English"}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold tracking-[0.2em] text-slate-500">
              {t.title}
            </p>

            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
              {t.title}
            </h1>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <input
            value={query}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder={t.placeholder}
            className={`w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 ${
              t.dir === "rtl" ? "text-right" : "text-left"
            }`}
          />
        </div>

        {recent.length > 0 && !hasQuery && (
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold">{t.recentSearches}</h3>
              <button
                type="button"
                onClick={() => setRecent([])}
                className="text-sm font-semibold text-red-500"
              >
                {t.clear}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {recent.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setQuery(entry)}
                  className="rounded-lg bg-slate-100 px-3 py-1 text-sm transition hover:bg-slate-200"
                >
                  {entry}
                </button>
              ))}
            </div>
          </div>
        )}

        {!hasQuery && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
            <p className="text-base font-semibold text-slate-700">
              {activeLocale === "ar"
                ? "ابدأ بكتابة كلمة أو عبارة للبحث داخل المنصة."
                : activeLocale === "fr"
                  ? "Commencez par saisir un mot ou une expression pour lancer la recherche."
                  : "Start by typing a word or phrase to search across the platform."}
            </p>
          </div>
        )}

        {hasQuery && (
          <div>
            <h2 className="mb-3 text-xl font-bold">
              {t.results} ({filteredItems.length})
            </h2>

            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm leading-7 text-slate-600">{t.noResults}</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredItems.map((item) => (
                  <Link
                    key={`${item.type}-${item.id}`}
                    href={item.href}
                    className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="text-xs font-semibold text-slate-500">
                        {t.types[item.type]}
                      </div>

                      <div className="text-lg font-bold text-slate-900">
                        {highlightText(item.title, trimmedQuery)}
                      </div>

                      {item.description ? (
                        <p className="text-sm leading-7 text-slate-600">
                          {highlightText(item.description, trimmedQuery)}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}