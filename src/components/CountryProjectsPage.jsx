"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Globe2, Image as ImageIcon } from "lucide-react";
import Link from "./NextLink.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import { useLanguage } from "../i18n/LanguageProvider";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";
const PROJECTS_PER_PAGE = 12;

export default function CountryProjectsPage({ country }) {
  const { t } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `${API_BASE}/api/country-projects?country=${encodeURIComponent(country.slug)}&page=${page}&limit=${PROJECTS_PER_PAGE}`,
      { cache: "no-store", signal: controller.signal },
    )
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.error || "Unable to load country projects.");
        }
        setProjects(Array.isArray(result.data) ? result.data : []);
        setPages(result.pages || 1);
        setTotal(result.total || 0);
      })
      .catch((fetchError) => {
        if (fetchError.name === "AbortError") return;
        console.error("Country project gallery load failed:", fetchError);
        setError("Projects are temporarily unavailable. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [country.slug, page, reloadKey]);

  const changePage = (nextPage) => {
    setLoading(true);
    setError("");
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <Navbar />
      <main>
        <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(239,79,37,0.18),transparent_58%)]">
          <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
            <Link
              to="/our-presence"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-[#ef4f25]"
            >
              <ChevronLeft size={17} /> {t("Back to Our Presence")}
            </Link>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ef4f25]">
                  <Globe2 size={15} /> {t("Completed Projects")}
                </p>
                <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                  {t(country.country)}
                </h1>
              </div>
              <p className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/70">
                {total} {t(total === 1 ? "Project Completed" : "Projects Completed")}
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: PROJECTS_PER_PAGE }).map((_, index) => (
                <div key={index} className="aspect-[4/3] animate-pulse rounded-2xl bg-white/[0.06]" />
              ))}
            </div>
          ) : error ? (
            <div role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/5 p-8 text-center">
              <p className="font-semibold text-red-200">{t(error)}</p>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  setReloadKey((key) => key + 1);
                }}
                className="mt-4 rounded-full bg-[#ef4f25] px-5 py-2.5 text-sm font-bold text-white"
              >
                {t("Try again")}
              </button>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
              <ImageIcon className="mx-auto mb-4 text-[#ef4f25]" size={38} />
              <h2 className="text-xl font-bold">{t("No completed projects added for this country yet.")}</h2>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {projects.map((project) => (
                  <article
                    key={project._id}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition hover:border-[#ef4f25]/60"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={project.imageUrl}
                        alt={project.altText || project.title || `${country.country} completed project`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  </article>
                ))}
              </div>

              {pages > 1 && (
                <nav
                  className="mt-9 flex flex-wrap items-center justify-center gap-3"
                  aria-label={t("Project pages")}
                >
                  <button
                    type="button"
                    disabled={page <= 1 || loading}
                    onClick={() => changePage(page - 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#ef4f25] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft size={16} /> {t("Previous")}
                  </button>
                  <span className="px-2 text-sm text-white/60">
                    {t("Page")} {page} {t("of")} {pages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= pages || loading}
                    onClick={() => changePage(page + 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#ef4f25] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {t("Next")} <ChevronRight size={16} />
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
