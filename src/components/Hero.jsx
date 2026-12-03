"use client";

import React, { useEffect } from "react";
import Link from "./NextLink.jsx";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Palette,
  Monitor,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";



export default function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[680px] w-full items-center overflow-hidden bg-black sm:min-h-[760px] lg:min-h-screen"
    >
      {/* BACKGROUND VIDEO */}
      <video
  className="absolute inset-0 h-full w-full object-cover"
  src="/videos/Compressed.mp4"
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  aria-hidden="true"
/>

      {/* CINEMATIC OVERLAY */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-black/20" />

      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/85 to-transparent" />

      <div className="pointer-events-none absolute right-[-5%] top-[15%] h-[280px] w-full max-w-[500px] rounded-full bg-[#ef4f25]/15 blur-[140px] sm:h-[500px]" />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[760px] w-full max-w-[1600px] items-center px-[clamp(1.25rem,5vw,6rem)] pb-12 pt-[120px] lg:min-h-screen lg:pb-16 lg:pt-[140px]">
        <div className="w-full max-w-[1050px]">

          {/* TOP LABEL: WORD-BY-WORD ANIMATION */}
          <div className="mb-5 flex items-center gap-3 sm:mb-6">
            <span className="hero-label-line h-[2px] w-8 bg-[#ef4f25] sm:w-10 2xl:w-12" />

            <p className="hero-label hero-label-1 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.18em] text-white/90 sm:text-xs lg:text-sm 2xl:text-[15px]">
              {t("Innovative")}
            </p>

            <span className="text-sm font-medium text-white/40 sm:text-base">
              |
            </span>

            <p className="hero-label hero-label-2 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.18em] text-white/90 sm:text-xs lg:text-sm 2xl:text-[15px]">
              {t("Fabricate")}
            </p>

            <span className="text-sm font-medium text-white/40 sm:text-base">
              |
            </span>

            <p className="hero-label hero-label-3 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.18em] text-white/90 sm:text-xs lg:text-sm 2xl:text-[15px]">
              {t("Showcase")}
            </p>
          </div>

          {/* MAIN HEADING: EACH WORD REVEALS SLOWLY */}
          <h1 className="max-w-[1050px] font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,6.5rem)]">
            <span className="hero-word hero-word-1 text-[#ef4f25]">
              {t("Your Global Brand Partner.")}
            </span>
          </h1>
          {/* DESCRIPTION */}
          <p className="hero-reveal hero-delay-5 mt-6 max-w-[800px] text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/80 sm:mt-8">
            {t("We design experiences, build spaces and create brands that make an impact — everywhere in the world.")}
          </p>

          {/* SERVICE HIGHLIGHTS */}
          <div className="mt-9 grid max-w-[1000px] grid-cols-1 gap-4 border-t border-white/20 pt-7 sm:grid-cols-3 sm:gap-0">

            {/* SERVICE 1 */}
            <div className="hero-reveal hero-delay-6 group flex items-center gap-4 border-b border-white/15 pb-6 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6 2xl:pr-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/20 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#ef4f25]/30 2xl:h-12 2xl:w-12">
                <Building2 size={19} strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-[clamp(0.95rem,0.4vw+0.7rem,1.15rem)] font-semibold leading-snug tracking-[-0.01em] text-white">
                  {t("Exhibition Stand Design & Fabrication")}
                </p>
              </div>
            </div>

            {/* SERVICE 2 */}
            <div className="hero-reveal hero-delay-7 group flex items-center gap-4 border-b border-white/15 py-6 sm:border-b-0 sm:border-r sm:py-0 sm:px-6 2xl:px-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/20 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#ef4f25]/30 2xl:h-12 2xl:w-12">
                <Palette size={19} strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-[clamp(0.95rem,0.4vw+0.7rem,1.15rem)] font-semibold leading-snug tracking-[-0.01em] text-white">
                  {t("Graphic Design & Brand Identity")}
                </p>
              </div>
            </div>

            {/* SERVICE 3 */}
            <div className="hero-reveal hero-delay-8 group flex items-center gap-4 pt-6 sm:pt-0 sm:pl-6 2xl:pl-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/20 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#ef4f25]/30 2xl:h-12 2xl:w-12">
                <Monitor size={19} strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-[clamp(0.95rem,0.4vw+0.7rem,1.15rem)] font-semibold leading-snug tracking-[-0.01em] text-white">
                  {t("Web, Social Media & Digital Branding")}
                </p>
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="hero-reveal hero-delay-9 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* PRIMARY BUTTON */}
            <Link
              to="/contact"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#ef4f25] px-6 text-[16px] font-bold leading-5 tracking-[-0.01em] text-white shadow-[0_10px_30px_rgba(239,79,37,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#3d3d3d] sm:h-[52px] sm:px-7 sm:text-[17px] 2xl:h-14 2xl:px-8 2xl:text-[18px]"
            >
              {t("Get a Free Consultation")}

              <ArrowRight
                size={17}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* SECONDARY BUTTON */}
            <a
              href="/our-work"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/60 bg-black/20 px-6 text-[16px] font-bold leading-5 tracking-[-0.01em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-[#3d3d3d] sm:h-[52px] sm:px-7 sm:text-[17px] 2xl:h-14 2xl:px-8 2xl:text-[18px]"
            >
              {t("View Our Work")}

              <ArrowUpRight
                size={17}
                strokeWidth={2.4}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>

        {/* CINEMATIC ANIMATION CSS */}
      <style>{`
        
/* TOP LABEL */
.hero-label,
.hero-label-line {
  opacity: 0;
  transform: translate3d(0, 8px, 0);
  animation: labelReveal 300ms ease-out forwards;
  will-change: opacity, transform;
}

.hero-label-line {
  animation-delay: 0s;
}

.hero-label-1 {
  animation-delay: 0.05s;
}

.hero-label-2 {
  animation-delay: 0.12s;
}

.hero-label-3 {
  animation-delay: 0.19s;
}

/* MAIN HEADING WORDS */
.hero-word {
  display: inline-block;
  opacity: 0;
  transform: translate3d(0, 12px, 0);
  animation: wordReveal 400ms ease-out forwards;
  will-change: opacity, transform;
}

.hero-word-1 {
  animation-delay: 0.25s;
}

.hero-word-2 {
  animation-delay: 0.36s;
}

.hero-word-3 {
  animation-delay: 0.47s;
}

.hero-word-4 {
  animation-delay: 0.58s;
}

/* DESCRIPTION, SERVICES AND BUTTONS */
.hero-reveal {
  opacity: 0;
  transform: translate3d(0, 12px, 0);
  animation: heroReveal 400ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  will-change: opacity, transform;
}

.hero-delay-5 {
  animation-delay: 0.75s;
}

.hero-delay-6 {
  animation-delay: 0.9s;
}

.hero-delay-7 {
  animation-delay: 1s;
}

.hero-delay-8 {
  animation-delay: 1.1s;
}

.hero-delay-9 {
  animation-delay: 1.2s;
}

@keyframes labelReveal {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes wordReveal {
  from {
    opacity: 0;
    transform: translate3d(0, 12px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes heroReveal {
  from {
    opacity: 0;
    transform: translate3d(0, 12px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

/* ACCESSIBILITY */
@media (prefers-reduced-motion: reduce) {
  .hero-label,
  .hero-label-line,
  .hero-word,
  .hero-reveal {
    opacity: 1;
    transform: none;
    animation: none;
    will-change: auto;
  }
}

      `}</style>
    </section>
  );
}
