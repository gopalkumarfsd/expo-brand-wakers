"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw, Save } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

const PAGE_KEYS = [
  "home",
  "about",
  "contact",
  "faq",
  "privacy",
  "terms",
  "our-presence",
  "our-work",
  "exhibition-stand-design",
  "graphic-design-brand-identity",
  "web-social-digital-branding",
];

const DEFAULT_JSON = `{
  "title": "Page title",
  "subtitle": "Short introduction",
  "hero": {
    "eyebrow": "Expo Brand Wakers",
    "title": "Dynamic page headline",
    "description": "Describe this page.",
    "primaryButton": { "label": "Contact us", "href": "/contact" }
  },
  "sections": [
    {
      "title": "Section title",
      "description": "Section content",
      "items": [
        { "title": "Item title", "description": "Item description" }
      ]
    }
  ],
  "cta": {
    "title": "Ready to start?",
    "description": "Tell us about your project.",
    "button": { "label": "Get in touch", "href": "/contact" }
  }
}`;

function authHeaders(json = false) {
  const token = sessionStorage.getItem("adminToken");
  return {
    ...(json ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export default function ContentManagement() {
  const [items, setItems] = useState([]);
  const [key, setKey] = useState(PAGE_KEYS[0]);
  const [jsonText, setJsonText] = useState(DEFAULT_JSON);
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/api/content/admin/all`, {
        headers: authHeaders(),
        credentials: "include",
        cache: "no-store",
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to load website content.");
      }

      setItems(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadItems, 0);
    return () => window.clearTimeout(timer);
  }, [loadItems]);

  function selectKey(nextKey) {
    setKey(nextKey);
    setMessage("");
    setError("");

    const item = items.find((entry) => entry.key === nextKey);
    if (item) {
      setJsonText(JSON.stringify(item.content, null, 2));
      setPublished(item.published !== false);
    } else {
      setJsonText(DEFAULT_JSON);
      setPublished(true);
    }
  }

  async function saveContent(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const content = JSON.parse(jsonText);
      const response = await fetch(`${API_BASE}/api/content/${key}`, {
        method: "PUT",
        headers: authHeaders(true),
        credentials: "include",
        body: JSON.stringify({ content, published }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to save website content.");
      }

      setMessage(result.message || "Website content saved.");
      await loadItems();
    } catch (err) {
      setError(err instanceof SyntaxError ? "JSON is invalid. Check commas and brackets." : err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-[28px] border border-white/10 bg-[#131313] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">Website Content CMS</h2>
          <p className="mt-2 text-sm text-gray-400">Edit page JSON. Published content appears immediately on the website.</p>
        </div>
        <button type="button" onClick={loadItems} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-white">
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      <form onSubmit={saveContent} className="mt-6 grid gap-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">Page key</label>
            <input value={key} onChange={(event) => setKey(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white" />
          </div>
          <label className="flex items-center gap-3 self-end rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-300">
            <input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} />
            Published
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {PAGE_KEYS.map((pageKey) => (
            <button type="button" key={pageKey} onClick={() => selectKey(pageKey)} className={`rounded-lg px-3 py-2 text-xs ${key === pageKey ? "bg-[#ef4f25] text-white" : "bg-white/[0.06] text-gray-300"}`}>
              {pageKey}
            </button>
          ))}
        </div>

        <textarea
          value={jsonText}
          onChange={(event) => setJsonText(event.target.value)}
          rows={24}
          spellCheck="false"
          className="w-full rounded-2xl border border-white/10 bg-[#090909] p-5 font-mono text-sm leading-6 text-emerald-300 outline-none focus:border-[#ef4f25]"
        />

        {message && <p className="text-sm text-emerald-400">{message}</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}

        <button disabled={saving} className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#ef4f25] px-5 py-3 font-bold text-white disabled:opacity-60">
          <Save size={16} /> {saving ? "Saving..." : "Save page content"}
        </button>
      </form>

      {items.length > 0 && (
        <p className="mt-5 text-xs text-gray-500">Saved keys: {items.map((item) => item.key).join(", ")}</p>
      )}
    </section>
  );
}
