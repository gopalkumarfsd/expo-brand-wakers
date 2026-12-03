"use client";
import React, { useState } from "react";
import Link from "../components/NextLink.jsx";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Lightbulb,
  Search,
  PenTool,
  Layers,
  Megaphone,
  BarChart2,
  Layout,
  Globe,
  Video,
  Target,
  Mail,
  FileCode,
  TrendingUp,
  ShieldCheck,
  MessageSquare,
  Compass,
  CheckCircle2,
  Award,
  Users,
  Zap,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

// Local image imports
import CarLogo from "../assets/CarLogo.png";
import AboutBgImage from "../assets/about_3.png";

/* =========================================================
   ASSETS & DATA
========================================================= */

const images = {
  hero: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2400&q=95",
  services: [
    "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=95",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1400&q=95",
  ],
  whyChoose:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=95",
  cta: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=2400&q=95",
};

const row1Images = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=95",
];

const row2Images = [
  "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=95",
];

const row3Images = [
  "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1542744094-3a31727202b0?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=95",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=95",
];

const brandLogos = [
  { name: "Brand 1", image: CarLogo },
  { name: "Brand 2", image: CarLogo },
  { name: "Brand 3", image: CarLogo },
  { name: "Brand 4", image: CarLogo },
  { name: "Brand 5", image: CarLogo },
  { name: "Brand 6", image: CarLogo },
];

const services = [
  {
    title: "Website Design & Development",
    description:
      "Modern, responsive and SEO-friendly websites tailored to your business.",
    icon: Globe,
    image: images.services[0],
  },
  {
    title: "Social Media Strategy & Management",
    description:
      "Engaging content, consistent branding and growth-focused strategies.",
    icon: Megaphone,
    image: images.services[1],
  },
  {
    title: "Content Creation (Static & Video)",
    description:
      "High-quality creatives, reels, motion graphics and branded content.",
    icon: Video,
    image: images.services[2],
  },
  {
    title: "Digital Branding Strategy",
    description:
      "Build a strong and consistent brand presence across all digital platforms.",
    icon: Layers,
    image: images.services[3],
  },
  {
    title: "UI/UX Design",
    description:
      "User-focused designs for websites, web apps and digital platforms.",
    icon: Layout,
    image: images.services[4],
  },
  {
    title: "SEO (Search Engine Optimization)",
    description: "Improve visibility and rank higher on search engines.",
    icon: Search,
    image: images.services[5],
  },
  {
    title: "Paid Advertising (Meta & Google Ads)",
    description:
      "Targeted campaigns to generate leads, traffic and conversions.",
    icon: Target,
    image: images.services[6],
  },
  {
    title: "Email Marketing & Automation",
    description:
      "Build customer engagement with newsletter campaigns and automation.",
    icon: Mail,
    image: images.services[7],
  },
  {
    title: "Landing Page Design",
    description:
      "Conversion-focused landing pages for campaigns and product launches.",
    icon: FileCode,
    image: images.services[8],
  },
  {
    title: "Analytics & Reporting",
    description:
      "Track performance with detailed insights and actionable reports.",
    icon: BarChart2,
    image: images.services[9],
  },
  {
    title: "Online Reputation Management",
    description: "Monitor and enhance your brand's digital reputation.",
    icon: ShieldCheck,
    image: images.services[10],
  },
  {
    title: "Digital Consultation & Strategy",
    description:
      "Expert guidance to plan and grow your digital presence effectively.",
    icon: MessageSquare,
    image: images.services[11],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your goals, audience and requirements.",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategy",
    description: "Create a tailored digital strategy and roadmap.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Design & Plan",
    description: "Develop creative concepts and content plan.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Develop & Execute",
    description: "Build design and implement with precision.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Monitor & Grow",
    description: "Track performance and optimize for better results.",
    icon: TrendingUp,
  },
];

const faqs = [
  {
    question: "What digital services do you offer?",
    answer:
      "We offer end-to-end web design & development, social media management, content creation, paid advertising (Meta & Google Ads), SEO, UI/UX design, and digital branding strategy.",
  },
  {
    question: "Do you run paid advertising campaigns?",
    answer:
      "Yes, we create and manage high-converting ad campaigns across Google, Meta (Facebook & Instagram), LinkedIn, and other digital platforms.",
  },
  {
    question: "How long does it take to develop a website?",
    answer:
      "A standard business website typically takes 2-4 weeks, depending on complexity, features, and content requirements.",
  },
  {
    question: "Will I get full ownership of the website and content?",
    answer:
      "Yes, once the project is completed and final payments are cleared, you get 100% full ownership of all assets, codebase, and content.",
  },
  {
    question: "Do you manage social media accounts?",
    answer:
      "Yes, we handle complete social media strategy, content creation, scheduling, community management, and analytics reporting.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Absolutely. We offer flexible post-launch maintenance, technical support, content updates, and continuous campaign optimization.",
  },
  {
    question: "Can you create a digital strategy for my business?",
    answer:
      "Yes, we craft custom growth strategies tailored specifically to your industry, target audience, and business revenue goals.",
  },
  {
    question: "Can you help improve my brand's online visibility?",
    answer:
      "Through targeted SEO, performance marketing, ORM, and consistent digital branding, we significantly boost your brand's online reach and visibility.",
  },
];

export default function DigitalBrandingPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white antialiased selection:bg-[#ef4f25] selection:text-white">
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
          animation: scrollLeft 30s linear infinite;
        }

        .animate-scroll-right {
          display: flex;
          width: max-content;
          animation: scrollRight 30s linear infinite;
        }

        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center isolate">
        <img
          src={images.hero}
          alt={t("Web, Social Media & Digital Branding")}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <div className="mb-4 flex items-center justify-center gap-2.5 text-[14px] font-medium leading-5 text-white/85 sm:text-[16px]">
            <Link to="/" className="transition-colors hover:text-[#ef4f25]">
              {t("Home")}
            </Link>
            <span>|</span>
            <span className="text-[#ef4f25] font-semibold">{t("Services")}</span>
          </div>
          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Web, Social Media &")}<br />
            <span className="text-[#ef4f25]">{t("Digital Branding")}</span>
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

      {/* TRUSTED BRANDS LOGO SECTION */}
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
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

          <div className="logo-carousel items-center gap-6 sm:gap-8">
            {[...brandLogos, ...brandLogos, ...brandLogos].map(
              (logo, index) => (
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
              ),
            )}
          </div>
        </div>
      </section>

      {/* ABOUT THIS SERVICE SECTION */}
      <section className="relative overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
        <img
          src={AboutBgImage.src}
          alt={t("Digital Solutions Banner")}
          className="absolute inset-0 h-full w-full object-cover object-right opacity-40 sm:opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                {t("ABOUT THIS SERVICES")}
              </span>
            </div>
            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Digital Solutions That")} <br />
              <span className="text-[#ef4f25]">{t("Grow Your Brand.")}</span>
            </h2>
            <div className="mt-6 space-y-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/75">
              <p>
                {t("We create powerful digital experiences through modern websites, strategic social media, and result-driven digital branding. Our creative solutions help businesses build a strong online presence, connect with their target audience, and turn meaningful interactions into lasting growth.")}
              </p>
              <p>
                {t("From innovative website design to impactful digital campaigns, we combine creativity, strategy, and technology to help your brand stand out, engage customers, and thrive in today's competitive digital world.")}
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

      {/* OUR SERVICES GRID */}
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
              {t("Complete Web, Social Media &")}{" "}
              <span className="text-[#ef4f25]">
                {t("Digital Branding Solutions.")}
              </span>
            </h2>

            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#3d3d3d]">
              {t("From strategy to execution, we provide end-to-end digital solutions tailored to your brand and business goals.")}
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
                    window.location.href = `/services/web-social-digital-branding/gallery/${service.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")}`;
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      window.location.href = `/services/web-social-digital-branding/gallery/${service.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}`;
                    }
                  }}
                  className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25] overflow-hidden rounded-2xl border border-white/10 bg-black p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ef4f25]/70 hover:shadow-2xl"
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

      {/* OUR PROCESS SECTION */}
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

      {/* OUR WORK SECTION */}
      <section className="border-y border-white/10 bg-[#f5f5f6] py-16 lg:py-20 text-white overflow-hidden">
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
          <div className="relative w-full overflow-hidden">
            <div className="animate-scroll-left gap-4">
              {[...row1Images, ...row1Images].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-48 w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Digital Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="animate-scroll-right gap-4">
              {[...row2Images, ...row2Images].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-64 w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:h-72 sm:w-[340px] lg:h-80 lg:w-[370px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Digital Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="animate-scroll-left gap-4">
              {[...row3Images, ...row3Images].map((imgUrl, index) => (
                <div
                  key={index}
                  className="h-48 w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:h-52 sm:w-[290px] lg:h-56 lg:w-[310px]"
                >
                  <img
                    src={imgUrl}
                    alt={t("Digital Work")}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EXPO BRAND WAKERS */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#050505] to-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            <div className="relative lg:col-span-6">
              <div className="group relative h-full min-h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-[#111] shadow-[0_30px_90px_rgba(0,0,0,0.5)] sm:min-h-[580px] lg:min-h-[640px]">
                <img
                  src={images.whyChoose}
                  alt={t("Why Choose Expo Brand Wakers")}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/5 to-transparent" />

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
                      {t("CREATIVE DIGITAL PARTNER")}
                    </p>

                    <h3 className="mt-2 text-[32px] font-bold leading-tight tracking-[-0.035em] text-white sm:text-[40px] lg:text-[48px]">
                      {t("Digital ideas built to make your brand move forward.")}
                    </h3>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <span className="rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[12px] font-semibold text-white/85 backdrop-blur-md">
                        {t("Strategy-led")}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[12px] font-semibold text-white/85 backdrop-blur-md">
                        {t("Creative-first")}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[12px] font-semibold text-white/85 backdrop-blur-md">
                        {t("Growth-focused")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                  {t("WHY EXPO BRAND WAKERS")}
                </span>
              </div>

              <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
                {t("More Than Digital Solutions.")}
                <br />
                <span className="text-[#ef4f25]">
                  {t("Your Creative Growth Partner.")}
                </span>
              </h2>

              <p className="mt-5 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
                {t("We combine creative thinking, digital strategy, design and technical execution to build digital experiences that make your brand easier to discover, understand and remember.")}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Award,
                    title: "Creative & Strategic",
                    description:
                      "Digital solutions shaped around your brand, audience and business objectives.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Result-Driven Performance",
                    description:
                      "Focused execution designed to improve visibility, engagement and measurable growth.",
                  },
                  {
                    icon: Users,
                    title: "Experienced Digital Team",
                    description:
                      "Designers, developers and marketers working together under one creative direction.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "End-to-End Support",
                    description:
                      "From strategy and design to launch, optimization and ongoing digital support.",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={idx}
                      className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/70 hover:bg-white/[0.07]"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#ef4f25]/10 text-[#ef4f25] transition-colors group-hover:bg-[#ef4f25] group-hover:text-white">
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
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/60">
                  {t("Strategy-led execution")}
                </span>
                <span className="hidden h-1.5 w-1.5 rounded-full bg-[#ef4f25] sm:block" />
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/60">
                  {t("Dedicated support")}
                </span>
                <span className="hidden h-1.5 w-1.5 rounded-full bg-[#ef4f25] sm:block" />
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/60">
                  {t("Long-term partnership")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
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
            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#3d3d3d]">
              {t("Find answers to the most common questions about our Web, Social Media & Digital Branding services process and ongoing support.")}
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
                    className="flex w-full items-center justify-between gap-4 p-6 text-left text-[17px] font-semibold leading-snug text-white sm:text-[18px] transition-colors hover:text-[#ef4f25]"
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
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 sm:text-xs lg:text-sm">
            {t("READY TO ELEVATE YOUR DIGITAL PRESENCE?")}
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
