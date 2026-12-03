"use client";
import React, { useState } from "react";
import Link from "../components/NextLink.jsx";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Lightbulb,
  ShieldCheck,
  Search,
  PenTool,
  Layers,
  Sparkles,
  FileText,
  Package,
  Printer,
  Megaphone,
  BarChart2,
  Layout,
  FileCode,
  Send,
  Users,
  Clock,
  Compass,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

import CarLogo from "../assets/CarLogo.png";
import AboutBgImage from "../assets/about_2.png";

/* =========================================================
   IMAGES & ASSETS
========================================================= */

const images = {
  hero: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=2400&q=95",

  services: [
    "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1400&q=95",
  ],

  work: [
    "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1542744094-3a31216914fc?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1500&q=95",
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1500&q=95",
  ],

  whyChoose:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=95",

  cta: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=2400&q=95",
};

/* =========================================================
   SERVICES DATA
========================================================= */

const services = [
  {
    title: "Logo Design",
    description: "Unique and memorable logos that define your brand.",
    icon: Sparkles,
    image: images.services[0],
  },
  {
    title: "Brand Identity Design",
    description:
      "Complete visual identity including color, typography and brand guidelines.",
    icon: Layers,
    image: images.services[1],
  },
  {
    title: "Marketing Collateral",
    description: "Brochures, catalogs, flyers, and company profiles.",
    icon: FileText,
    image: images.services[2],
  },
  {
    title: "Social Media Creatives",
    description: "Engaging visuals for social media campaigns and promotions.",
    icon: Megaphone,
    image: images.services[3],
  },
  {
    title: "Presentation Design",
    description: "Professional presentations for business events and pitches.",
    icon: Layout,
    image: images.services[4],
  },
  {
    title: "Packaging Design",
    description: "Product packaging that enhances brand value and visibility.",
    icon: Package,
    image: images.services[5],
  },
  {
    title: "Print Design",
    description: "Banners, hoardings, posters, and event print materials.",
    icon: Printer,
    image: images.services[6],
  },
  {
    title: "Digital Ads Design",
    description: "High-converting digital ads for campaigns and promotions.",
    icon: BarChart2,
    image: images.services[7],
  },
  {
    title: "Infographics & Visual Content",
    description: "Data-driven visuals to communicate information clearly.",
    icon: Compass,
    image: images.services[8],
  },
  {
    title: "Exhibition Collateral",
    description:
      "Design support for booths, displays, and on-site event materials.",
    icon: PenTool,
    image: images.services[9],
  },
  {
    title: "Brand Guidelines",
    description:
      "Detailed guidelines to maintain brand consistency across all platforms.",
    icon: ShieldCheck,
    image: images.services[10], 
  },
  {
    title: "Templates & Design Systems",
    description:
      "Editable templates for consistent and easy brand communication.",
    icon: FileCode,
    image: images.services[11],
  },
];

/* =========================================================
   PROCESS DATA
========================================================= */

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your brand goals and requirements.",
    icon: Search,
  },
  {
    number: "02",
    title: "Research",
    description: "Analyze market, audience, and competitors.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Concept",
    description: "Explore ideas and creative directions.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Design",
    description: "Create refined designs with revisions.",
    icon: PenTool,
  },
  {
    number: "05",
    title: "Deliver",
    description: "Final files in all required formats with support.",
    icon: Send,
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const faqs = [
  {
    question: "What graphic design services do you offer?",
    answer:
      "We provide full-scope graphic design services including logo design, complete brand identity systems, marketing collateral, packaging, print graphics, digital ads, and social media creatives.",
  },
  {
    question: "How long does a branding project take?",
    answer:
      "Timelines depend on project scope. A standard logo design takes about 1-2 weeks, while full brand identity systems typically take 3-5 weeks.",
  },
  {
    question: "Can you create a complete brand identity?",
    answer:
      "Yes! We craft complete identity packages containing logo design, color palettes, typography systems, brand guidelines, and supporting brand assets.",
  },
  {
    question: "Will I receive editable source files?",
    answer:
      "Absolutely. Upon project completion, we deliver all high-resolution vector and raw source files (AI, EPS, PDF, PNG, SVG) along with font recommendations.",
  },
  {
    question: "Can you redesign my existing logo?",
    answer:
      "Yes, we offer both subtle logo modernizations and complete brand redesigns to align your visual identity with your evolving business goals.",
  },
  {
    question: "Do you work with businesses internationally?",
    answer:
      "Yes, we collaborate seamlessly with clients across global markets including Europe, USA, Middle East, and Asia.",
  },
  {
    question: "Do you offer packaging and marketing design?",
    answer:
      "Yes. We design high-impact product packaging, print brochures, flyers, event graphics, and exhibition booth artwork.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "We usually include 3 rounds of design refinements to ensure the final output completely aligns with your expectations.",
  },
];

/* =========================================================
   LOGOS DATA
========================================================= */

const logos = Array.from({ length: 10 }, (_, index) => ({
  id: index,
  image: CarLogo,
}));

/* =========================================================
   WORK ROWS
========================================================= */

const workRow1 = images.work.slice(0, 5);
const workRow2 = images.work.slice(5, 10);
const workRow3 = images.work.slice(10, 15);

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function GraphicDesignPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen overflow-hidden bg-black text-white antialiased selection:bg-[#ef4f25] selection:text-white font-sans">
      <style>{`
        @keyframes logoScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .logo-carousel {
          display: flex;
          width: max-content;
          animation: logoScroll 28s linear infinite;
        }

        .logo-carousel:hover {
          animation-play-state: paused;
        }

        @keyframes workRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @keyframes workLeft {
          from { transform: translateX(0); } 
          to { transform: translateX(-50%); }
        }

        .work-right { animation: workRight 35s linear infinite; }
        .work-left { animation: workLeft 35s linear infinite; }

        .work-right:hover,
        .work-left:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black isolate">
        <img
          src={images.hero}
          alt={t("Graphic Design & Brand Identity")}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-5 flex items-center justify-center gap-2.5 text-[14px] font-medium leading-5 text-white/85 sm:text-[16px]">
            <Link to="/" className="transition-colors hover:text-[#ef4f25]">
              {t("Home")}
            </Link>
            <span>|</span>
            <span className="text-[#ef4f25] font-semibold">{t("Services")}</span>
          </div>

          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Graphic Design &")}<br />
            <span className="text-[#ef4f25]">{t("Brand Identity")}</span>
          </h1>
        </div>
      </section>

      {/* STATS COUNTER SECTION */}
      <section className="border-b border-white/10 bg-black py-12 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid grid-cols-2 gap-y-6 text-center md:grid-cols-5 md:divide-x md:divide-white/20">
            <div className="flex flex-col items-center justify-center px-3 py-2">
              <span className="text-[clamp(2.2rem,3vw+1rem,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#ef4f25]">
                10+
              </span>
              <span className="mt-3 text-[12px] font-bold uppercase leading-5 tracking-[0.15em] text-white/85">
                {t("Year of Experience")}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center px-3 py-2">
              <span className="text-[clamp(2.2rem,3vw+1rem,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#ef4f25]">
                500+
              </span>
              <span className="mt-3 text-[12px] font-bold uppercase leading-5 tracking-[0.15em] text-white/85">
                {t("Project Delivered")}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center px-3 py-2">
              <span className="text-[clamp(2.2rem,3vw+1rem,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#ef4f25]">
                400+
              </span>
              <span className="mt-3 text-[12px] font-bold uppercase leading-5 tracking-[0.15em] text-white/85">
                {t("Happy Clients")}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center px-3 py-2">
              <span className="text-[clamp(2.2rem,3vw+1rem,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#ef4f25]">
                50+
              </span>
              <span className="mt-3 text-[12px] font-bold uppercase leading-5 tracking-[0.15em] text-white/85">
                {t("Awards & Excellence")}
              </span>
            </div>

            <div className="col-span-2 flex flex-col items-center justify-center px-3 py-2 md:col-span-1">
              <span className="text-[clamp(2.2rem,3vw+1rem,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#ef4f25]">
                03
              </span>
              <span className="mt-3 text-[12px] font-bold uppercase leading-5 tracking-[0.15em] text-white/85">
                {t("Creative Service Divisions")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BRANDS */}
      <section className="border-b border-gray-200 bg-white py-14 text-black sm:py-16">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center mb-10">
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
            {[...logos, ...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex h-20 w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:border-[#ef4f25] hover:shadow-md sm:h-24 sm:w-56"
              >
                <img
                  src={logo.image.src}
                  alt={logo.name}
                  className="block h-full w-full object-contain p-0 opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT THIS SERVICE */}
      <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
        <img
          src={AboutBgImage.src}
          alt={t("Brand Identity Mockup")}
          className="absolute inset-0 h-full w-full object-cover object-right opacity-40 sm:opacity-60"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("ABOUT THIS SERVICE")}
              </span>
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Designs That Define")} <br />
              <span className="text-[#ef4f25]">{t("Your Brand.")}</span>
            </h2>

            <div className="mt-6 space-y-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
              <p>
                {t("We create impactful graphic design and brand identity solutions that help your business look professional, communicate clearly, and stand out in competitive markets. From logo design to complete brand identity systems, we craft visuals that leave a lasting impression.")}
              </p>
              <p>
                {t("Our creative approach combines strategy, innovation, and thoughtful design to build a consistent brand presence across every touchpoint. Whether you're launching a new business or refreshing an existing identity, we transform your vision into distinctive visual experiences.")}
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/contact"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group inline-flex items-center gap-4 rounded-full bg-[#ef4f25] py-3.5 pl-7 pr-3 text-[16px] font-bold uppercase leading-5 tracking-[0.06em] text-white shadow-[0_12px_35px_rgba(239,79,37,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8431f] hover:shadow-[0_18px_45px_rgba(239,79,37,0.35)] active:translate-y-0 sm:text-[17px]"
              >
                <span>{t("Get a Free Consultation")}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#ef4f25] transition-all duration-300 group-hover:translate-x-0.5 group-hover:rotate-[-45deg]">
                  <ArrowUpRight size={18} strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("OUR SERVICES")}
              </p>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>

            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Complete Graphic Design &")}{" "}
              <span className="text-[#ef4f25]">{t("Branding Solutions.")}</span>
            </h2>

            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#3d3d3d]/65">
              {t("From strategy to final design, we provide creative solutions tailored to your brand and business goals.")}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  role="link"
                  tabIndex={0}
                  aria-label={`${t("View gallery for")} ${t(service.title)}`}
                  onClick={() => {
                    window.location.href = `/services/graphic-design-brand-identity/gallery/${service.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")}`;
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      window.location.href = `/services/graphic-design-brand-identity/gallery/${service.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}`;
                    }
                  }}
                  className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25] overflow-hidden rounded-2xl border border-black/5 bg-black p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:shadow-2xl"
                >
                  {/* SERVICE VIDEO */}
                  <div className="relative h-44 overflow-hidden rounded-xl bg-[#111]">
                    <video
                      src="/videos/Compressed.mp4"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={t(service.title)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Subtle overlay for a polished look */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  {/* SERVICE DETAILS */}
                  <div className="mt-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-md shadow-[#ef4f25]/20">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-[18px] font-bold leading-snug text-white transition-colors group-hover:text-[#ef4f25]">
                        {t(service.title)}
                      </h3>

                      <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60">
                        {t(service.description)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("OUR PROCESS")}
              </p>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>
            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("A Creative Process for")}{" "}
              <span className="text-[#ef4f25]">{t("Meaningful Results.")}</span>
            </h2>
            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
              {t("A structured creative workflow designed to deliver stunning branding with clarity and efficiency.")}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:bg-white/[0.06]"
                >
                  <span className="text-[28px] font-bold leading-none tracking-[-0.03em] text-[#ef4f25]">
                    {item.number}
                  </span>
                  <div className="mt-4 flex justify-center text-white group-hover:text-[#ef4f25] transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-white">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60">
                    {t(item.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR WORK (3 ROWS) */}
      <section className="overflow-hidden border-y border-white/10 bg-[#f5f5f6] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("OUR WORK")}
            </p>
            <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
          </div>
          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Explore Our")} <span className="text-[#ef4f25]">{t("Recent Projects.")}</span>
          </h2>
          <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#3d3d3d] sm:text-[17px]">
            {t("Creative work that brings brands to life.")}
          </p>
        </div>

        <div className="space-y-4">
          {/* Row 1 */}
          <div className="relative w-full overflow-hidden">
            <div className="work-right flex w-max gap-4">
              {[...workRow1, ...workRow1].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-48 w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#3d3d3d] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Design Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="relative w-full overflow-hidden">
            <div className="work-left flex w-max gap-4">
              {[...workRow2, ...workRow2].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-64 w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#3d3d3d] sm:h-72 sm:w-[340px] lg:h-80 lg:w-[370px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Design Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="relative w-full overflow-hidden">
            <div className="work-right flex w-max gap-4">
              {[...workRow3, ...workRow3].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-48 w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#3d3d3d] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Design Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EXPO BRAND WAKERS */}
      <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            {/* IMAGE SIDE */}
            <div className="lg:col-span-6">
              <div className="group relative h-full min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-[#111] shadow-2xl sm:min-h-[580px] lg:min-h-[640px]">
                <img
                  src={images.whyChoose}
                  alt={t("Why Choose Expo Brand Wakers")}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />

                <div className="absolute left-6 top-6 sm:left-8 sm:top-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#ef4f25]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white sm:text-xs">
                      Expo Brand Wakers
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
                  <div className="max-w-[560px]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs">
                      {t("CREATIVE BRAND PARTNER")}
                    </p>

                    <h3 className="mt-2 text-[32px] font-bold leading-tight tracking-[-0.035em] text-white sm:text-[40px] lg:text-[48px]">
                      {t("From Concept to")}{" "}
                      <span className="text-[#ef4f25]">{t("Impact.")}</span>
                    </h3>

                    <p className="mt-3 max-w-[500px] text-[15px] font-medium leading-relaxed text-white/70 sm:text-[16px]">
                      {t("Strategic thinking, distinctive design and reliable execution — bringing your brand identity together under one creative partner.")}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-black/65 p-4 backdrop-blur-xl sm:p-5">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ef4f25] text-white shadow-lg shadow-[#ef4f25]/20">
                        <Lightbulb size={22} />
                      </div>

                      <div>
                        <p className="text-[15px] font-bold leading-snug text-white sm:text-[16px]">
                          {t("Complete Brand Design Support")}
                        </p>
                        <p className="mt-1 text-[12px] font-medium leading-relaxed text-white/55 sm:text-[13px]">
                          {t("One partner. Consistent visual communication.")}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-[26px] font-bold tracking-[-0.04em] text-[#ef4f25] sm:text-[32px]">
                      360°
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENT SIDE */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="max-w-[650px]">
                <div className="mb-4 inline-flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                    {t("WHY CHOOSE EXPO BRAND WAKERS")}
                  </span>
                </div>

                <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
                  {t("More Than Designs.")}
                  <br />
                  <span className="text-[#ef4f25]">{t("Your Creative Partner.")}</span>
                </h2>

                <p className="mt-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
                  {t("We combine creative strategy, expert design talent and reliable delivery to build a stronger, more consistent brand presence across every touchpoint.")}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: Lightbulb,
                      title: "Creative & Strategic Designs",
                      description:
                        "Visually strong solutions built around your brand and business objectives.",
                    },
                    {
                      icon: Layers,
                      title: "Consistent Brand Identity",
                      description:
                        "Cohesive visual communication across print, digital and marketing touchpoints.",
                    },
                    {
                      icon: Users,
                      title: "Experienced Design Team",
                      description:
                        "Skilled creative professionals delivering thoughtful, tailored design solutions.",
                    },
                    {
                      icon: Clock,
                      title: "Reliable Delivery",
                      description:
                        "Professional execution with clear communication and dependable timelines.",
                    },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/60 hover:bg-white/[0.07]"
                      >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ef4f25]/10 text-[#ef4f25] transition-all duration-300 group-hover:bg-[#ef4f25] group-hover:text-white">
                          <Icon size={20} />
                        </div>
                        <h3 className="text-[19px] font-bold leading-snug text-white sm:text-[20px]">
                          {t(item.title)}
                        </h3>
                        <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/60 sm:text-[15px]">
                          {t(item.description)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white/75">
                    <span className="h-2 w-2 rounded-full bg-[#ef4f25]" />
                    {t("Creative-first approach")}
                  </div>
                  <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white/75">
                    <span className="h-2 w-2 rounded-full bg-[#ef4f25]" />
                    {t("Consistent brand systems")}
                  </div>
                  <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white/75">
                    <span className="h-2 w-2 rounded-full bg-[#ef4f25]" />
                    {t("Reliable support")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        
      {/* FAQ SECTION */}                     
    
      <section className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("FAQ")}
              </p>
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
            </div>
            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Your Questions.")}{" "}
              <span className="text-[#ef4f25]">{t("Our Answers.")}</span>
            </h2>
            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#3d3d3d]/65">
              {t("Find answers to common questions about our graphic design and brand identity services.")}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-black transition-all hover:border-white/20"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left text-[17px] font-semibold leading-snug text-white transition-colors hover:text-[#ef4f25] sm:text-[18px]"
                  >
                    <span>{t(faq.question)}</span>
                    <Plus
                      size={20}
                      className={`shrink-0 text-[#ef4f25] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 bg-white/5 p-6 text-[15px] font-medium leading-relaxed text-white/70 sm:text-[16px]">
                      {t(faq.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION (CTA) */}
      <section className="relative overflow-hidden py-20 text-center sm:py-24 lg:py-28">
        <img
          src={images.cta}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 sm:text-xs lg:text-sm">
            {t("READY TO MAKE YOUR BRAND STAND OUT")}
          </p>
          <h2 className="mx-auto mt-4 max-w-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Let's Build Something")}{" "}
            <span className="text-[#ef4f25]">{t("Extraordinary Together.")}</span>
          </h2>

          <div className="mt-8 flex justify-center">
            <Link
              to="/contact"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-4 rounded-full bg-[#ef4f25] py-3.5 pl-7 pr-3 text-[16px] font-bold uppercase leading-5 tracking-[0.06em] text-white shadow-[0_12px_35px_rgba(239,79,37,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d8431f] hover:shadow-[0_18px_45px_rgba(239,79,37,0.35)] active:translate-y-0 sm:text-[17px]"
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
