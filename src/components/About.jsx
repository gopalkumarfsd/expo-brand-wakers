"use client";
import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "./NextLink.jsx";
import { useLanguage } from "../i18n/LanguageProvider";

import Image from "../assets/aboutus.jpg";

const highlights = [
  "Creative thinking with reliable execution",
  "End-to-end brand experience solutions",
  "Physical and digital brand capabilities",
];

function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="bg-[#080808] text-white"
    >
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-8 px-[clamp(1.25rem,5vw,6rem)] py-12 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 lg:py-24 2xl:gap-20 2xl:py-32">
        <div className="relative order-1 mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/30 lg:order-2 lg:max-w-none">
          <img
            src={Image.src}
            alt={t("Expo Brand Wakers creative exhibition experience")}
            className="block aspect-square h-auto w-full object-contain"
          />
        </div>

        <div className="order-2 lg:order-1">
          <div className="max-w-[680px]">
            {/* Label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#ef4f25] sm:w-10 2xl:w-12" />

              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#ef4f25] sm:text-xs lg:text-sm 2xl:text-[15px]">
                {t("About Company")}
              </p>
            </div>

            {/* Heading */}
            <h2 className="font-black leading-[1.04] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("We Don't Just Build Spaces.")}
              <br />
              <span className="text-[#ef4f25]">
                {t("We Build Brand Experiences.")}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-[570px] 2xl:max-w-[640px] text-[clamp(0.95rem,0.8vw+0.5rem,1.25rem)] leading-relaxed text-white/85 sm:mt-7">
              {t("Expo Brand Wakers is a global creative and exhibitions solutions company helping brands create memorable experiences across physical and digital spaces.")}
            </p>

            <p className="mt-4 max-w-[570px] 2xl:max-w-[640px] text-[clamp(0.95rem,0.8vw+0.5rem,1.25rem)] leading-relaxed text-white/75">
              {t("From exhibition stand design and fabrication to graphic design, branding, websites and digital solutions, we bring creative thinking and execution under one roof.")}
            </p>

            <div className="mt-6 space-y-3 sm:mt-7 2xl:space-y-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="group flex items-center gap-3 text-[clamp(0.9rem,0.4vw+0.6rem,1.1rem)] font-medium leading-6 text-white/90"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ef4f25]/15 transition-all duration-300 group-hover:bg-[#ef4f25] sm:h-7 sm:w-7 2xl:h-8 2xl:w-8">
                    <CheckCircle2
                      size={15}
                      strokeWidth={2.2}
                      className="text-[#ef4f25] transition-colors duration-300 group-hover:text-white sm:h-4 sm:w-4 2xl:h-5 2xl:w-5"
                    />
                  </span>

                  <span>{t(item)}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="group mt-7 inline-flex items-center gap-4 rounded-full bg-[#ef4f25] py-2 pl-6 pr-2 text-[15px] font-bold text-white shadow-lg shadow-[#ef4f25]/25 transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8431f] hover:shadow-xl hover:shadow-[#ef4f25]/30 sm:mt-8 sm:text-base lg:text-lg 2xl:text-[19px] 2xl:py-2.5 2xl:pl-7 2xl:pr-2.5"
            >
              <span>{t("Know More About Us")}</span>

              <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-full bg-white text-[#ef4f25] transition-all duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} strokeWidth={2.5} className="2xl:w-5 2xl:h-5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;