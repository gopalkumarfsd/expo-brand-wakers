
"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";

const API_URL = `${(
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"
).replace(/\/$/, "")}/api/portfolio/featured`;

function ImageRow({
  images,
  reverse = false,
  name,
  size = "normal",
}) {
  const cardSize =
    size === "medium"
      ? "h-64 w-[300px] sm:h-72 sm:w-[340px] lg:h-80 lg:w-[370px]"
      : "h-48 w-[260px] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]";

  // Duplicate images to maintain the continuous marquee.
  
  const repeatedImages = Array.from({ length: 6 }, () => images).flat();

  return (
    <div className="portfolio-row relative w-full overflow-hidden">
      <style>
        {`
          .portfolio-marquee {
            display: flex;
            width: max-content;
            flex-wrap: nowrap;
            animation: portfolioMove 32s linear infinite;
            will-change: transform;
          }

          .portfolio-marquee-reverse {
            animation-name: portfolioMoveReverse;
            animation-duration: 36s;
          }

          .portfolio-row:hover .portfolio-marquee {
            animation-play-state: paused;
          }

          .portfolio-card img {
            backface-visibility: hidden;
          }

          @keyframes portfolioMove {
            from {
              transform: translate3d(0, 0, 0);
            }
            to {
              transform: translate3d(-50%, 0, 0);
            }
          }

          @keyframes portfolioMoveReverse {
            from {
              transform: translate3d(-50%, 0, 0);
            }
            to {
              transform: translate3d(0, 0, 0);
            }
          }

          @media (max-width: 640px) {
            .portfolio-marquee {
              animation-duration: 24s;
            }

            .portfolio-marquee-reverse {
              animation-duration: 27s;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .portfolio-marquee,
            .portfolio-marquee-reverse {
              animation-play-state: paused;
            }
          }
        `}
      </style>

      {/* Subtle edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-black via-black/70 to-transparent sm:w-12 lg:w-16" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-black via-black/70 to-transparent sm:w-12 lg:w-16" />

      <div
        className={`portfolio-marquee ${
          reverse ? "portfolio-marquee-reverse" : ""
        }`}
      >
        {[0, 1].map((setIndex) => (
          <div
            key={`${name}-set-${setIndex}`}
            className="flex w-max shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4 lg:gap-5 lg:pr-5"
            aria-hidden={setIndex === 1}
          >
            {repeatedImages.map((project, index) => (
              <div
                key={`${name}-${setIndex}-${project.id}-${index}`}
                className={`portfolio-card group relative shrink-0 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111] shadow-[0_8px_30px_rgba(0,0,0,0.22)] transition-[border-color,box-shadow] duration-500 hover:border-[#ef4f25]/70 hover:shadow-[0_12px_36px_rgba(239,79,37,0.10)] sm:rounded-[20px] ${cardSize}`}
              >
                <img
                  src={project.image}
                  alt={
                    setIndex === 0
                      ? project.title || `${name} project ${index + 1}`
                      : ""
                  }
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.visibility = "hidden";
                  }}
                />

                {/* Gentle overlay for a refined image finish */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/[0.02] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Orange hover outline */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-colors duration-500 group-hover:border-[#ef4f25]/70 sm:rounded-[20px]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Portfolio() {
  const { t } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProjects() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Portfolio projects load nahi ho paaye.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Portfolio API ka response sahi nahi hai.");
        }

        const formattedProjects = result.data
          .filter((project) => project.coverImage)
          .map((project) => ({
            id: project._id,
            title: project.title || "Our Project",
            category: project.category || "Other",
            image: project.coverImage,
          }));

        setProjects(formattedProjects);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Portfolio API error:", err);
            setError("Projects are temporarily unavailable. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProjects();

    return () => controller.abort();
  }, []);

  const exhibitionProjects = projects.filter((project) =>
    [
      "Exhibition Stand Design & Fabrication",
      "Exhibition Stall",
      "Exhibition Stall Design",
    ].includes(project.category)
  );

  const graphicProjects = projects.filter((project) =>
    [
      "Graphic Design & Brand Identity",
      "Graphic Design",
      "Branding",
    ].includes(project.category)
  );

  const digitalProjects = projects.filter((project) =>
    [
      "Web, Social Media & Digital Branding",
      "Digital Solution",
    ].includes(project.category)
  );

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-black py-8 sm:py-10 lg:py-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-4 h-64 w-64 -translate-x-1/2 rounded-full bg-[#ef4f25]/[0.06] blur-[110px]" />

      <div className="relative">
        {/* Section heading */}
        <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[#ef4f25]" />

            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("Our Work")}
            </p>

            <span className="h-[2px] w-9 bg-[#ef4f25]" />
          </div>

          <h2 className="text-[clamp(2.2rem,4vw+1rem,4.5rem)] font-bold leading-tight tracking-[-0.04em] text-white">
            {t("Explore Our")}{" "}
            <span className="bg-gradient-to-r from-[#ef4f25] via-[#ff6338] to-[#ef4f25] bg-clip-text text-transparent">
              {t("Recent Projects.")}
            </span>
          </h2>

          <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/65">
            {t("Creative work that brings brands to life.")}
          </p>
        </div>

        {/* Three portfolio rows */}
        {loading ? (
          <div className="mt-10 flex min-h-[180px] items-center justify-center">
            <p className="text-sm text-white/60">
              {t("Loading projects...")}
            </p>
          </div>
        ) : error ? (
          <div className="mt-10 flex min-h-[180px] items-center justify-center px-5 text-center">
            <p className="max-w-xl text-sm text-white/60">
              {t(error)}
            </p>
          </div>
        ) : projects.length === 0 ? (
          <div className="mt-10 flex min-h-[180px] items-center justify-center px-5 text-center">
            <div>
              <p className="text-lg font-semibold text-white">
                {t("Projects coming soon")}
              </p>

              <p className="mt-2 text-sm text-white/60">
                {t("Our recent projects will appear here.")}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-5 sm:mt-9 sm:space-y-6 lg:mt-10 lg:space-y-7">
            {/* Row 1: Compact exhibition cards */}
            <ImageRow
              images={exhibitionProjects}
              name="Exhibition Stall"
            />

            {/* Row 2: Taller graphic design cards */}
            <ImageRow
              images={graphicProjects}
              name="Graphic Design"
              reverse
              size="medium"
            />

            {/* Row 3: Compact digital project cards */}
            <ImageRow
              images={digitalProjects}
              name="Digital Solution"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default Portfolio;
