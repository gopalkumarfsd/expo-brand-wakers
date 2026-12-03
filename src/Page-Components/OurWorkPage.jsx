"use client";

import React, { useState, useEffect } from "react";
import Link from "../components/NextLink.jsx";
import {
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

/* =========================================================
   PAGE IMAGES
========================================================= */

const images = {
  hero:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2400&q=95",

  cta:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2400&q=95",
};

const API_URL = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/portfolio`;

const categories = [
  "All",
  "Exhibition Stand Design & Fabrication",
  "Graphic Design & Brand Identity",
  "Web, Social Media & Digital Branding",
];

/* =========================================================
   CATEGORY NORMALIZATION
   Supports current and legacy category names.
========================================================= */

function normalizeCategory(value) {
  const category = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  const categoryMap = {
    "exhibition stand design & fabrication":
      "Exhibition Stand Design & Fabrication",
    "exhibition stall":
      "Exhibition Stand Design & Fabrication",
    "exhibition stall design":
      "Exhibition Stand Design & Fabrication",

    "graphic design & brand identity":
      "Graphic Design & Brand Identity",
    "graphic design":
      "Graphic Design & Brand Identity",
    branding:
      "Graphic Design & Brand Identity",

    "web, social media & digital branding":
      "Web, Social Media & Digital Branding",
    "digital solution":
      "Web, Social Media & Digital Branding",
  };

  return categoryMap[category] || "";
}

export default function OurWorkPage() {
  const { t } = useLanguage();

  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [projectsData, setProjectsData] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  const ITEMS_PER_PAGE = 12;

  /* =========================================================
     LOAD PORTFOLIO PROJECTS
  ========================================================= */

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        setProjectsLoading(true);
        setProjectsError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Portfolio API error (${response.status})`
          );
        }

        const result = await response.json();

        if (!result?.success || !Array.isArray(result.data)) {
          throw new Error("Portfolio API response is invalid");
        }

        const formattedProjects = result.data
          .filter(
            (project) => project.published === true
          )
          .map((project) => {
            const category = normalizeCategory(project.category);

            // Do not assign unknown categories to Digital Branding.
            if (!category) {
              console.warn(
                "Unknown portfolio category:",
                project.category,
                project.title
              );

              return null;
            }

            return {
              id: project._id,
              title: project.title || "Our Project",
              category,
              image: project.coverImage,
              description: project.description || "",
              clientName: project.clientName || "",
              location: project.location || "",
            };
          })
          .filter(Boolean);

        setProjectsData(formattedProjects);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Our Work portfolio loading failed:",
            error
          );

          setProjectsError(
            t("Projects could not be loaded. Please check the server and refresh the page.")
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setProjectsLoading(false);
        }
      }
    }

    loadProjects();

    return () => controller.abort();
  }, [t]);

  /* =========================================================
     SCROLL TO TOP
  ========================================================= */

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* =========================================================
     FILTER + PAGINATION
  ========================================================= */

  const filteredProjects = projectsData.filter((project) => {
    return (
      activeCategory === "All" ||
      project.category === activeCategory
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  );

  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;

  const currentProjects = filteredProjects.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  /* =========================================================
     PAGINATION HANDLER
  ========================================================= */

  const handlePageChange = (pageNumber) => {
    const safePage = Math.max(
      1,
      Math.min(pageNumber, totalPages)
    );

    setCurrentPage(safePage);

    const section = document.getElementById(
      "projects-grid-section"
    );

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  /* =========================================================
     CATEGORY HANDLER
  ========================================================= */

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setLightboxIndex(null);
  };

  /* =========================================================
     LIGHTBOX NAVIGATION
  ========================================================= */

  const handleNextImage = (event) => {
    event.stopPropagation();

    if (filteredProjects.length === 0) return;

    setLightboxIndex(
      (previous) => (previous + 1) % filteredProjects.length
    );
  };

  const handlePrevImage = (event) => {
    event.stopPropagation();

    if (filteredProjects.length === 0) return;

    setLightboxIndex(
      (previous) =>
        (previous - 1 + filteredProjects.length) %
        filteredProjects.length
    );
  };

  /* =========================================================
     KEYBOARD CONTROLS
  ========================================================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (lightboxIndex === null) return;

      if (event.key === "Escape") {
        setLightboxIndex(null);
      }

      if (event.key === "ArrowRight") {
        if (filteredProjects.length > 0) {
          setLightboxIndex(
            (previous) =>
              (previous + 1) % filteredProjects.length
          );
        }
      }

      if (event.key === "ArrowLeft") {
        if (filteredProjects.length > 0) {
          setLightboxIndex(
            (previous) =>
              (previous - 1 + filteredProjects.length) %
              filteredProjects.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, filteredProjects.length]);

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <div className="min-h-screen bg-black text-white antialiased selection:bg-[#ef4f25] selection:text-white">
      <Navbar />

      {/* =====================================================
          1. HERO SECTION
      ===================================================== */}

      <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img
            src={images.hero}
            alt={t("Our Work Hero")}
            className="h-full w-full scale-[1.02] object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[14px] font-medium leading-5 text-white/75 sm:text-[16px]">
            <Link
              to="/"
              className="transition-colors duration-300 hover:text-[#ef4f25]"
            >
              {t("Home")}
            </Link>

            <span className="text-[#ef4f25]">|</span>

            <span className="text-white">{t("Our Work")}</span>
          </div>

          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Our Work")}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
            {t("Explore our portfolio of successful global projects and creative excellence.")}
          </p>
        </div>
      </section>

      {/* =====================================================
          2. PORTFOLIO GRID SECTION
      ===================================================== */}

      <section
        id="projects-grid-section"
        className="bg-black py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          {/* Section Heading */}

          <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-16">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />

              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("Portfolio Showcase")}
              </p>

              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Explore Our")}{" "}
              <span className="text-[#ef4f25]">
                {t("Recent Projects.")}
              </span>
            </h2>
          </div>

          {/* CATEGORY TABS */}

          <div className="flex flex-wrap items-center justify-center gap-3 border-b border-white/10 pb-8 sm:gap-4 sm:pb-10">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`rounded-full px-5 py-2.5 text-[12px] font-bold tracking-wide transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm ${
                    isActive
                      ? "scale-[1.02] bg-[#ef4f25] text-white shadow-lg shadow-[#ef4f25]/30"
                      : "border border-white/10 bg-white/[0.04] text-white/70 hover:border-[#ef4f25]/50 hover:bg-[#ef4f25] hover:text-white"
                  }`}
                >
                  {t(category)}
                </button>
              );
            })}
          </div>

          {/* PROJECT GRID */}

          {projectsLoading ? (
            <div className="mt-12 py-16 text-center text-white/65">
              {t("Loading projects...")}
            </div>
          ) : projectsError ? (
            <div
              role="alert"
              className="mt-12 py-16 text-center text-red-300"
            >
              {projectsError}
            </div>
          ) : currentProjects.length === 0 ? (
            <div className="mt-12 py-16 text-center">
              <h3 className="text-xl font-semibold text-white">
                {t("No projects published yet")}
              </h3>

              <p className="mt-2 text-sm text-white/60">
                {t("No published projects are available yet. Please check back soon.")}
              </p>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:gap-6">
              {currentProjects.map((project) => {
                const globalIndex = filteredProjects.findIndex(
                  (item) => item.id === project.id
                );

                return (
                  <button
                    type="button"
                    key={project.id}
                    onClick={() => setLightboxIndex(globalIndex)}
                    aria-label={`View ${project.title}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:shadow-2xl hover:shadow-[#ef4f25]/20"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <span className="text-[10px] font-bold uppercase leading-4 tracking-[0.12em] text-[#ef4f25]">
                        {t(project.category)}
                      </span>
                      <h3 className="mt-2 text-lg font-bold leading-snug text-white">
                        {project.title}
                      </h3>
                      {project.location && (
                        <p className="mt-1 text-xs font-medium text-white/50">
                          {project.location}
                        </p>
                      )}
                      <p className="mt-3 line-clamp-4 text-sm leading-6 text-white/65">
                        {project.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* PAGINATION */}

          {!projectsLoading &&
            !projectsError &&
            totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3 sm:mt-16">
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold transition-all duration-300 ${
                      currentPage === page
                        ? "bg-[#ef4f25] text-white shadow-lg shadow-[#ef4f25]/30"
                        : "border border-white/10 bg-[#111] text-white/65 hover:border-[#ef4f25]/60 hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
        </div>
      </section>

      {/* =====================================================
          LIGHTBOX MODAL
      ===================================================== */}

      {lightboxIndex !== null &&
        filteredProjects[lightboxIndex] && (
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[99999] flex select-none flex-col justify-between bg-black/95"
          >
            {/* TOP BAR */}

            <div className="z-[100000] flex items-center justify-between bg-gradient-to-b from-black/85 to-transparent px-4 py-4 sm:px-6">
              <div className="max-w-[calc(100%-60px)] truncate pr-4 text-[13px] font-medium leading-5 text-white/90 sm:text-sm">
                {filteredProjects[lightboxIndex].title}
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
                aria-label={t("Close modal")}
              >
                <X size={24} />
              </button>
            </div>

            {/* MIDDLE CONTENT */}

            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 sm:px-12 md:px-16">
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label={t("Previous image")}
                className="absolute left-3 z-[100000] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white transition hover:bg-black/85 sm:left-5 sm:h-12 sm:w-12"
              >
                <ChevronLeft
                  size={28}
                  className="sm:h-8 sm:w-8"
                />
              </button>

              <div
                onClick={(event) => event.stopPropagation()}
                className="flex max-h-[80vh] max-w-[90vw] items-center justify-center"
              >
                <img
                  src={filteredProjects[lightboxIndex].image}
                  alt={filteredProjects[lightboxIndex].title}
                  className="max-h-[76vh] max-w-[84vw] rounded object-contain shadow-2xl"
                />
              </div>

              <button
                type="button"
                onClick={handleNextImage}
                aria-label={t("Next image")}
                className="absolute right-3 z-[100000] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white transition hover:bg-black/85 sm:right-5 sm:h-12 sm:w-12"
              >
                <ChevronRight
                  size={28}
                  className="sm:h-8 sm:w-8"
                />
              </button>
            </div>

            {/* BOTTOM COUNTER */}

            <div className="bg-gradient-to-t from-black/85 to-transparent py-3 text-center text-[11px] font-medium tracking-[0.12em] text-white/55 sm:text-xs">
              {lightboxIndex + 1} {t("of")} {filteredProjects.length}
              <p className="mx-auto mt-2 max-w-3xl px-5 text-sm leading-6 tracking-normal text-white/75">
                {filteredProjects[lightboxIndex].description}
              </p>
              {filteredProjects[lightboxIndex].location && (
                <p className="mt-1 text-xs tracking-normal text-white/45">
                  {filteredProjects[lightboxIndex].location}
                </p>
              )}
            </div>
          </div>
        )}

      {/* =====================================================
          3. CTA SECTION
      ===================================================== */}

      <section className="relative flex min-h-[460px] items-center justify-center overflow-hidden bg-black sm:min-h-[500px]">
        <img
          src={images.cta}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/80" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 sm:text-xs lg:text-sm">
            {t("Ready to explore our creative work?")}
          </p>

          <h2 className="mx-auto max-w-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Let's Build Something")}{" "}
            <span className="text-[#ef4f25]">
              {t("Extraordinary Together.")}
            </span>
          </h2>

          <div className="mt-8 flex justify-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 rounded-full bg-[#ef4f25] py-3 pl-7 pr-3 text-[16px] font-bold uppercase leading-5 tracking-[0.06em] text-white shadow-[0_12px_35px_rgba(239,79,37,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8431f] hover:shadow-[0_18px_45px_rgba(239,79,37,0.35)] active:translate-y-0 sm:text-[17px]"
            >
              <span>{t("Speak With Our Team")}</span>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#ef4f25] transition-all duration-300 group-hover:translate-x-0.5 group-hover:rotate-[-45deg]">
                <ArrowRight size={18} strokeWidth={2.5} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
