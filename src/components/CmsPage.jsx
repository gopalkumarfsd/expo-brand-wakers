"use client";

import React, { useEffect, useState } from "react";
import CmsPageRenderer from "./CmsPageRenderer";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

export default function CmsPage({ contentKey, fallback }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContent() {
      try {
        const response = await fetch(`${API_BASE}/api/content/${contentKey}`, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data?.content) {
            setContent(result.data.content);
          }
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(`CMS content load failed (${contentKey}):`, error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadContent();
    return () => controller.abort();
  }, [contentKey]);

  useEffect(() => {
    if (!content?.seo) return;

    if (content.seo.title) {
      document.title = content.seo.title;
    }

    if (content.seo.description) {
      let description = document.querySelector('meta[name="description"]');

      if (!description) {
        description = document.createElement("meta");
        description.setAttribute("name", "description");
        document.head.appendChild(description);
      }

      description.setAttribute("content", content.seo.description);
    }
  }, [content]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#ef4f25]" />
      </div>
    );
  }

  return content ? <CmsPageRenderer content={content} /> : fallback;
}
