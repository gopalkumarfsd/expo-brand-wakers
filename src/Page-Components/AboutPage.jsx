"use client";
import React, { useEffect } from "react";
import Link from "../components/NextLink.jsx";
import {
  Globe2,
  Lightbulb,
  Layers,
  Sparkles,
  Users2,
  Target,
  Eye,
  Award,
  Zap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import missionImg from "../assets/Our Mission Image.jpg";
import visionImg from "../assets/Our Vision Image.jpg";
import WhoWeAreImg from "../assets/WHO WE ARE Image.jpg";
import CarLogo from "../assets/CarLogo.png";

import about from "../assets/aboutpage/about.jpg";
import india from "../assets/aboutpage/india.jpg";
import germany from "../assets/aboutpage/germany.jpg";
import france from "../assets/aboutpage/france.jpg";
import poland from "../assets/aboutpage/poland.jpg";
import netherlands from "../assets/aboutpage/netherlands.jpg";
import UK from "../assets/aboutpage/united kingdom.jpg";
import USA from "../assets/aboutpage/usa.jpg";
import UAE from "../assets/aboutpage/uae.jpg";
import italy from "../assets/aboutpage/italy.jpg";
import spain from "../assets/aboutpage/spain.jpg";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

/* --------------------------------------------------
   CLIENT LOGOS
-------------------------------------------------- */

const clients = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  name: `Client ${String(index + 1).padStart(2, "0")}`,
  logo: CarLogo,
}));

/* --------------------------------------------------
   WHY CHOOSE US
-------------------------------------------------- */

const whyChooseUs = [
  {
    icon: Globe2,
    title: "Global Expertise",
    desc: "Experience across international exhibition and creative markets.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    desc: "Ideas developed around your brand, audience and objectives.",
  },
  {
    icon: Layers,
    title: "End-to-End Execution",
    desc: "From concept and design to production and final delivery.",
  },
  {
    icon: Sparkles,
    title: "One Creative Partner",
    desc: "Exhibition, branding, graphic design and digital solutions under one roof.",
  },
  {
    icon: Users2,
    title: "Reliable Collaboration",
    desc: "Clear communication and coordinated project execution.",
  },
];

/* --------------------------------------------------
   VALUES
-------------------------------------------------- */

const values = [
  {
    icon: Lightbulb,
    title: "Creativity",
    desc: "We believe every brand deserves a distinctive creative approach.",
  },
  {
    icon: Users2,
    title: "Collaboration",
    desc: "We work closely with our clients to understand their goals and ideas.",
  },
  {
    icon: Award,
    title: "Quality",
    desc: "We focus on precision, consistency and attention to detail.",
  },
  {
    icon: Zap,
    title: "Innovation",
    desc: "We continuously explore new ideas, technologies and creative possibilities.",
  },
  {
    icon: ShieldCheck,
    title: "Commitment",
    desc: "We take responsibility for every stage of the project, from concept to delivery.",
  },
];

/* --------------------------------------------------
   GLOBAL PRESENCE
-------------------------------------------------- */

const countries = [
  { name: "India", image: india },
  { name: "Germany", image: germany },
  { name: "France", image: france },
  { name: "Poland", image: poland },
  { name: "Netherlands", image: netherlands },
  { name: "United Kingdom", image: UK },
  { name: "USA", image: USA },
  { name: "UAE", image: UAE },
  { name: "Italy", image: italy },
  { name: "Spain", image: spain },
];

export default function AboutPage() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black font-sans text-white selection:bg-[#ef4f25] selection:text-white">
      <style>
        {`
          @keyframes logoScroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .logo-carousel {
            display: flex;
            width: max-content;
            animation: logoScroll 28s linear infinite;
          }

          .logo-carousel:hover {
            animation-play-state: paused;
          }

          @media (prefers-reduced-motion: reduce) {
            .logo-carousel {
              animation-play-state: paused;
            }
          }
        `}
      </style>

      {/* ==================================================
          NAVBAR
      ================================================== */}
      <Navbar />

      {/* ==================================================
          HERO
      ================================================== */}
      <section className="relative isolate flex h-screen min-h-[650px] items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img
            src={about.src}
            alt={t("Expo Brand Wakers About Us")}
            className="h-full w-full scale-[1.01] object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/50 to-black/85" />

        <div className="relative z-10 mx-auto mt-16 max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[14px] font-medium leading-5 text-white/75 sm:text-[16px]">
            <Link
              to="/"
              className="transition-colors duration-300 hover:text-[#ef4f25]"
            >
              {t("Home")}
            </Link>
            <span className="text-[#ef4f25]">|</span>
            <span className="text-white">{t("About Us")}</span>
          </div>

          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("About")} <span className="text-[#ef4f25]">{t("Us")}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
            {t("Trusted by Brands Across Industries.")}
          </p>
        </div>
      </section>

      
      {/* ==================================================
          CLIENT LOGOS
      ================================================== */}
      <section className="border-b border-gray-200 bg-white py-14 text-black sm:py-16">
        <div className="mx-auto mb-10 max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Trusted by Brands Across Industries.")}
          </h2>

          <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.18em] text-gray-500 sm:text-sm">
            {t("Creative partnerships across industries")}
          </p>
        </div>

        <div className="relative w-full overflow-hidden py-2">
          <div
            className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent"
            aria-hidden="true"
          />

          <div className="logo-carousel items-center gap-6 sm:gap-8">
            {[...clients, ...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="flex h-20 w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:border-[#ef4f25] hover:shadow-md sm:h-24 sm:w-56"
              >
                <img
                  src={client.logo.src}
                  alt={client.name}
                  className="block h-full w-full object-contain p-0 opacity-100 transition-opacity duration-300 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* ==================================================
          WHO WE ARE
      ================================================== */}
      <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
        <div className="relative mx-auto w-full overflow-hidden">
          <img
            src={WhoWeAreImg.src}
            alt={t("Expo Brand Wakers - Who We Are")}
            className="block h-[350px] w-full object-cover object-center sm:h-[620px] lg:h-[720px]"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
              <div className="max-w-[650px]">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[2px] w-10 bg-[#ef4f25]" />
                  <p className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                    {t("Who We Are")}
                  </p>
                </div>

                <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
                  {t("A Global Creative Partner for")}{" "}
                  <span className="text-[#ef4f25]">
                    {t("Forward-Thinking Brands.")}
                  </span>
                </h2>

                <p className="mt-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/85">
                  {t("Expo Brand Wakers is a global exhibition and creative solutions company helping brands create impactful experiences across physical and digital spaces.")}
                </p>

                <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
                  {t("From exhibition stand design and fabrication to graphic design, branding and digital solutions, we bring creativity and execution together under one roof.")}
                </p>

                <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
                  {t("We work with businesses across industries and international markets to create experiences that communicate their brand, engage audiences and leave a lasting impression.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          WHY CHOOSE US
      ================================================== */}
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto max-w-4xl text-center mb-12 sm:mb-16">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("Why Choose Expo Brand Wakers?")}
              </span>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Your")} <span className="text-[#ef4f25]">{t("Creative Partner.")}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 2xl:gap-6">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex flex-col items-center rounded-2xl border border-white/10 bg-black p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ef4f25]/10 text-[#ef4f25] transition-colors duration-300 group-hover:bg-[#ef4f25] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.9} />
                  </div>

                  <h3 className="mb-2 text-[18px] font-bold leading-tight tracking-[-0.01em] text-white">
                    {t(item.title)}
                  </h3>

                  <p className="text-[15px] font-medium leading-relaxed text-white/50">
                    {t(item.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          MISSION + VISION
      ================================================== */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto max-w-4xl text-center mb-12 sm:mb-16">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("Our Mission & Vision")}
              </span>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Our Purpose.")}{" "}
              <span className="text-[#ef4f25]">
                {t("Our Direction.")}
              </span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* MISSION */}
            <div className="group relative isolate min-h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <img
                src={missionImg.src}
                alt={t("Our Mission")}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-md">
                  <Target size={20} strokeWidth={1.9} />
                </div>

                <p className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs">
                  {t("Our Mission")}
                </p>

                <h3 className="mt-1 text-[clamp(1.35rem,0.6vw+1.1rem,1.8rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                  {t("To Create Meaningful")}{" "}
                  <span className="text-[#ef4f25]">
                    {t("Brand Experiences.")}
                  </span>
                </h3>

                <p className="mt-2 text-[clamp(0.95rem,0.3vw+0.75rem,1.1rem)] font-medium leading-relaxed text-white/80">
                  {t("We aim to help businesses communicate their identity effectively through exhibition spaces, visual design, branding and digital experiences.")}
                </p>
              </div>
            </div>

            {/* VISION */}
            <div className="group relative isolate min-h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <img
                src={visionImg.src}
                alt={t("Our Vision")}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-md">
                  <Eye size={20} strokeWidth={1.9} />
                </div>

                <p className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs">
                  {t("Our Vision")}
                </p>

                <h3 className="mt-1 text-[clamp(1.35rem,0.6vw+1.1rem,1.8rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                  {t("To Be a Globally Trusted")}{" "}
                  <span className="text-[#ef4f25]">
                    {t("Creative Partner.")}
                  </span>
                </h3>

                <p className="mt-2 text-[clamp(0.95rem,0.3vw+0.75rem,1.1rem)] font-medium leading-relaxed text-white/80">
                  {t("We envision a future where creative thinking, technology and execution come together to help brands stand out across every market.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          OUR VALUES
      ================================================== */}
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto max-w-4xl text-center mb-12 sm:mb-16">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("Our Values")}
              </span>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("The Beliefs That")}{" "}
              <span className="text-[#ef4f25]">
                {t("Drive Us.")}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 2xl:gap-6">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex flex-col items-center rounded-2xl border border-white/10 bg-black p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ef4f25]/10 text-[#ef4f25] transition-colors duration-300 group-hover:bg-[#ef4f25] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.9} />
                  </div>

                  <h3 className="mb-2 text-[18px] font-bold leading-tight tracking-[-0.01em] text-white">
                    {t(item.title)}
                  </h3>

                  <p className="text-[15px] font-medium leading-relaxed text-white/50">
                    {t(item.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          OUR PRESENCE
      ================================================== */}
      <section
        id="presence"
        className="bg-black py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto max-w-4xl text-center mb-12 sm:mb-16">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("Our Presence")}
              </span>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("One Global Vision.")}{" "}
              <span className="text-[#ef4f25]">
                {t("Local Understanding.")}
              </span>
            </h2>

            <p className="mt-3 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/60">
              {t("Creative partnerships across industries.")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 2xl:gap-5">
            {countries.map((country) => (
              <div
                key={country.name}
                className="group relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-lg"
              >
                <img
                  src={country.image.src}
                  alt={country.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-[18px] font-bold leading-tight tracking-[-0.01em] text-white">
                    {country.name}
                  </h3>

                  <div className="my-2 h-[2px] w-6 bg-[#ef4f25] transition-all duration-300 group-hover:w-12" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          FINAL CTA
      ================================================== */}
      <section className="relative py-20 text-center sm:py-24 lg:py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <p className="text-[11px] font-bold uppercase leading-4 tracking-[0.2em] text-white/70 sm:text-xs lg:text-sm">
            {t("Ready to Create Your Next Experience?")}
          </p>

          <h2 className="mx-auto mt-4 max-w-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Let's Build Something")}{" "}
            <span className="text-[#ef4f25]">
              {t("Extraordinary Together.")}
            </span>
          </h2>

          <div className="mt-8 flex justify-center">
            <Link
              to="/contact"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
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

      {/* ==================================================
          FOOTER
      ================================================== */}
      <Footer />
    </div>
  );
}