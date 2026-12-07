"use client";

import React, { useEffect } from "react";
import Link from "../components/NextLink.jsx";
import {
  ArrowRight,
  Globe2,
  MapPin,
  Award,
  Users,
  Briefcase,
  Layers,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ExpoBrand from "../assets/EXPO Brand.png";
import { useLanguage } from "../i18n/LanguageProvider";
import presenceCountryData from "../data/presenceCountries.js";

const images = {
  hero:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2400&q=95",
  cta:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2400&q=95",
};

const presenceCountries = [
  {
    country: "India",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "Germany",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "Poland",
    image:
      "https://plus.unsplash.com/premium_photo-1689248943653-37ab70151a9f?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    country: "Netherlands",
    image:
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "UK",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "USA",
    image:
      "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "Italy",
    image:
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1000&q=95",
  },
  {
    country: "Spain",
    image:
      "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1000&q=95",
  },
];

const clientLogos = Array.from({ length: 7 }, (_, i) => ({
  name: `Expo Brand Wakers ${i + 1}`,
  image: ExpoBrand,
}));

export default function OurPresencePage() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    ["10+", "Year of Experience", Briefcase],
    ["500+", "Projects Delivered", MapPin],
    ["400+", "Happy Clients", Users],
    ["50+", "Awards & Excellence", Award],
    ["03", "Creative Service Divisions", Layers],
  ];

  return (
    <div className="min-h-screen bg-black text-white antialiased selection:bg-[#ef4f25] selection:text-white">
      <style>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes scrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .animate-scroll-left {
          display: flex;
          width: max-content;
          animation: scrollLeft 28s linear infinite;
        }

        .animate-scroll-right {
          display: flex;
          width: max-content;
          animation: scrollRight 28s linear infinite;
        }

        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <Navbar />

      {/* HERO - PRESERVED */}
      <section className="relative isolate flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img
            src={images.hero}
            alt={t("Our Presence Hero")}
            className="h-full w-full scale-[1.02] object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[14px] font-medium leading-5 text-white/75 sm:text-[16px]">
            <Link
              to="/"
              className="transition-colors hover:text-[#ef4f25]"
            >
              {t("Home")}
            </Link>

            <span className="text-[#ef4f25]">|</span>

            <span className="text-white">{t("Our Presence")}</span>
          </div>

          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Our Presence")}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
            {t("Exploring global footprints and building extraordinary spaces across the world.")}
          </p>
        </div>
      </section>

      {/* STATS - PRESERVED */}
      <section className="border-y border-white/10 bg-[#0a0a0a] py-12 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 2xl:gap-6">
            {stats.map(([value, label, Icon], idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center rounded-2xl border border-white/5 bg-white/[0.02] p-6 text-center transition-all hover:border-[#ef4f25]/40"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ef4f25]/10 text-[#ef4f25]">
                  <Icon size={22} />
                </div>

                <span className="text-[clamp(2rem,3vw+1rem,3.2rem)] font-bold leading-none tracking-[-0.03em] text-[#ef4f25]">
                  {value}
                </span>

                <span className="mt-3 text-[12px] font-bold uppercase tracking-[0.15em] text-white/80">
                  {t(label)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTRIES - ONLY IMAGE AND COUNTRY NAME */}
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 2xl:gap-6">
            {presenceCountries.map((item) => {
              const slug = presenceCountryData.find(
                (country) => country.country === item.country,
              )?.slug;
              return (
              <Link
                key={item.country}
                to={`/our-presence/${slug}`}
                aria-label={`${t("View projects in")} ${t(item.country)}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f0f] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:shadow-2xl hover:shadow-[#ef4f25]/15"
              >
                <div className="relative h-48 overflow-hidden sm:h-52">
                  <img
                    src={item.image}
                    alt={item.country}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#ef4f25] backdrop-blur-md">
                    <Globe2 size={13} />
                    {t(item.country)}
                  </div>
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/85 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                    {t("View Projects")} <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLIENTS - PRESERVED */}
      <section className="overflow-hidden border-t border-white/10 bg-[#080808] py-16 sm:py-20">
        <div className="mx-auto mb-12 max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />

            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("Our Clients")}
            </p>

            <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
          </div>

          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Trusted by Brands")}{" "}
            <span className="text-[#ef4f25]">
              {t("Across Industries.")}
            </span>
          </h2>

          <p className="mt-3 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/55">
            {t("Creative partnerships across global industries and landmark events.")}
          </p>
        </div>

        <div className="w-full space-y-4">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="relative w-full overflow-hidden"
            >
              <div
                className={`${
                  row === 1
                    ? "animate-scroll-right"
                    : "animate-scroll-left"
                } gap-4`}
              >
                {[...clientLogos, ...clientLogos, ...clientLogos].map(
                  (logo, index) => (
                    <div
                      key={`${row}-${index}`}
                       className="flex h-20 w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-0 transition-all hover:border-[#ef4f25]/70 hover:bg-white/[0.07]"
                    >
                      <img
                        src={logo.image.src}
                        alt={logo.name}
                        className="h-full w-full object-fill opacity-100 transition-opacity hover:opacity-100"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA - PRESERVED */}
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-black sm:min-h-[520px]">
        <img
          src={images.cta}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/85" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 sm:text-xs lg:text-sm">
            {t("Ready to expand your brand globally?")}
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
