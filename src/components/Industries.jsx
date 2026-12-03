"use client";
import React from "react";
import {
  Cpu,
  HeartPulse,
  CarFront,
  Factory,
  ShoppingBag,
  Building2,
  GraduationCap,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const industries = [
  { name: "Technology", icon: Cpu },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Automotive", icon: CarFront },
  { name: "Industrial", icon: Factory },
  { name: "FMCG", icon: ShoppingBag },
  { name: "Real Estate", icon: Building2 },
  { name: "Education", icon: GraduationCap },
];

function IndustryCard({ industry, t }) {
  const Icon = industry.icon;

  return (
    <div className="group flex w-[150px] shrink-0 flex-col items-center justify-center px-3 sm:w-[165px]">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3d3d3d]/15 bg-white transition-all duration-300 group-hover:border-[#ef4f25] group-hover:bg-[#ef4f25]">
        <Icon
          size={19}
          strokeWidth={1.7}
          className="text-[#3d3d3d] transition-colors duration-300 group-hover:text-white"
        />
      </div>

      <p className="mt-2.5 text-center text-[clamp(0.85rem,0.3vw+0.6rem,1rem)] font-semibold leading-5 text-[#3d3d3d] transition-colors duration-300 group-hover:text-[#ef4f25]">
        {t(industry.name)}
      </p>
    </div>
  );
}

function Industries() {
  const { t } = useLanguage();
  const marqueeSet = [
    ...industries,
    ...industries,
    ...industries,
    ...industries, // Seamless loop ke liye
  ];

  return (
    <section
      id="industries"
      className="w-full overflow-hidden bg-[#f5f5f6] py-10 sm:py-12 lg:py-16"
    >
      <style>
        {`
          .industry-marquee {
            display: flex;
            width: max-content;
            animation: industryScroll 35s linear infinite;
            will-change: transform;
          }

          .industry-marquee:hover {
            animation-play-state: paused;
          }

          .industry-track {
            display: flex;
            width: max-content;
            flex-shrink: 0;
          }

          @keyframes industryScroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          @media (max-width: 640px) {
            .industry-marquee {
              animation-duration: 25s;
            }
          }
        `}
      </style>

      <div className="w-full">
        {/* Responsive Heading Wrapper with global padding standard */}
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-2.5 flex items-center justify-center gap-2">
            <span className="h-[2px] w-7 bg-[#ef4f25]" />

            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("Our Expertise")}
            </p>

            <span className="h-[2px] w-7 bg-[#ef4f25]" />
          </div>

          <h2 className="font-bold leading-[1.1] tracking-[-0.03em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Trusted Across Industries")}
          </h2>
        </div>

        {/* ==================================================
            FULL WIDTH CONTINUOUS MARQUEE (Edge-to-Edge)
            ================================================== */}

        <div className="relative mt-7 w-full overflow-hidden sm:mt-9">
          <div className="industry-marquee">
            {/* FIRST TRACK */}
            <div className="industry-track">
              {marqueeSet.map((industry, index) => (
                <IndustryCard
                  key={`first-${industry.name}-${index}`}
                  industry={industry}
                  t={t}
                />
              ))}
            </div>

            {/* SECOND IDENTICAL TRACK */}
            <div
              className="industry-track"
              aria-hidden="true"
            >
              {marqueeSet.map((industry, index) => (
                <IndustryCard
                  key={`second-${industry.name}-${index}`}
                  industry={industry}
                  t={t}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Industries;