"use client";
import React, { useState, useEffect } from "react";
import Link from "../components/NextLink.jsx";
import { ChevronDown, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

// Local Images / Unsplash Placeholders matching PDF visuals
const images = {
  hero: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2400&q=95",
  cta: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2400&q=95",
  catExhibition:
    "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=95",
  catBranding:
    "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=95",
  catDigital:
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=95",
};

/* =========================================================
FAQ DATA CATEGORIES (AS PER PDF CONTENT)
========================================================= */

const faqData = [
  {
    category: "Exhibition Stand Design & Fabrication",
    subtext:
      "Get answers to common questions about our exhibition stand design, fabrication, installation and on-site support.",
    image: images.catExhibition,
    items: [
      {
        q: "What services are included in an exhibition stand package?",
        a: "Our end-to-end service covers initial 3D stand design, structural engineering, high-quality fabrication, graphics printing, on-site installation, AV & lighting integration, project management, and dismantling after the event.",
      },
      {
        q: "How early should we start planning for a trade show?",
        a: "We recommend starting 2 to 4 months prior to the event date. This allows sufficient time for concept finalization, organizer approvals, custom fabrication, and seamless logistical planning.",
      },
      {
        q: "Do you handle international exhibitions?",
        a: "Yes! We have a strong global network and presence across major exhibition hubs including Germany, France, Poland, Netherlands, UK, USA, UAE, Italy, Spain, and India.",
      },
      {
        q: "Can you work with our existing stand design or brand guidelines?",
        a: "Absolutely. We can adapt your provided 3D render/layout to venue-specific technical specifications or build a fresh concept strictly following your brand guidelines.",
      },
      {
        q: "How long does it take to design and fabricate a stand?",
        a: "Initial 3D design concepts take 3-5 business days. Once approved, fabrication typically takes 2-3 weeks depending on complexity and materials chosen.",
      },
      {
        q: "Do you provide on-site installation and dismantling?",
        a: "Yes, our dedicated technical team handles complete on-site assembly before the show opens and safe dismantling post-event.",
      },
      {
        q: "What types of exhibition stands do you build?",
        a: "We design Custom Wooden Stands, Modular Systems, Double-Decker Pavilions, Country Pavilions, and Interactive Tech-driven Booths.",
      },
      {
        q: "How do you ensure quality and safety at the venue?",
        a: "We adhere strictly to international safety standards, fire-retardant material norms, static calculations, and venue-specific regulations certified by local safety engineers.",
      },
    ],
  },
  {
    category: "Graphic Design & Brand Identity",
    subtext:
      "Find answers about our graphic design services, brand identity development, creative process and deliverables.",
    image: images.catBranding,
    items: [
      {
        q: "What graphic design services do you offer?",
        a: "We offer complete brand identity systems, logo design, marketing collateral (brochures, catalogs, flyers), large-format exhibition graphics, packaging, and corporate stationery.",
      },
      {
        q: "Can you help create a complete brand identity from scratch?",
        a: "Yes, we work with startups and established brands to build cohesive identities from brand positioning, logo design, typography, color palettes, to brand books.",
      },
      {
        q: "What is included in a brand identity package?",
        a: "A typical package includes primary & secondary logos, typography system, color palette specifications, brand usage guidelines (brand book), business card & stationery templates, and social media assets.",
      },
      {
        q: "How many revisions are included in the design process?",
        a: "We provide 3 rounds of structured revisions during the conceptual phase to ensure the final design aligns perfectly with your vision.",
      },
      {
        q: "What file formats will we receive?",
        a: "You will receive vector source files (AI, EPS, PDF) for printing, along with web-optimized high-resolution raster files (PNG, JPG, SVG).",
      },
      {
        q: "Do you design for both print and digital use?",
        a: "Yes, all design deliverables are specifically tailored and color-formatted (CMYK for print, RGB for digital screens).",
      },
      {
        q: "Can you work with our existing brand colors and guidelines?",
        a: "Definitely. We maintain exact Pantone/CMYK matching to preserve your brand's existing identity across all touchpoints.",
      },
      {
        q: "How long does a typical design project take?",
        a: "Standard branding projects take between 2 to 4 weeks depending on the scope of deliverables.",
      },
    ],
  },
  {
    category: "Web, Social Media & Digital Branding",
    subtext:
      "Get answers about our website development, social media management and digital branding services.",
    image: images.catDigital,
    items: [
      {
        q: "What web development services do you provide?",
        a: "We build modern, responsive custom websites, corporate web portals, landing pages, and e-commerce platforms using cutting-edge tech stacks like React, Next.js, and WordPress.",
      },
      {
        q: "Do you create mobile-friendly and SEO-ready websites?",
        a: "Yes, every website we design is fully mobile-responsive, fast-loading, and optimized with on-page SEO best practices.",
      },
      {
        q: "Can you redesign our existing website?",
        a: "Yes, we revamp outdated websites with modern visual UI, improved UX/UI, faster performance, and updated branding.",
      },
      {
        q: "What is included in your social media management service?",
        a: "Our service includes content strategy, visual post & video reel design, copywriting, hashtag research, content scheduling, community engagement, and monthly analytics reports.",
      },
      {
        q: "How do you create content for social media?",
        a: "We create a monthly content calendar aligned with your business goals, featuring custom graphics, animations, 3D renders, and compelling copy.",
      },
      {
        q: "Which social media platforms do you manage?",
        a: "We manage LinkedIn, Instagram, Facebook, Twitter (X), YouTube, and Pinterest.",
      },
      {
        q: "Do you run paid ad campaigns?",
        a: "Yes, we plan, execute, and optimize lead generation and brand awareness ad campaigns across Google Ads, Meta Ads (Instagram/FB), and LinkedIn Ads.",
      },
      {
        q: "How do you measure the performance of digital campaigns?",
        a: "We track key performance indicators (KPIs) such as reach, engagement, click-through rates (CTR), conversion rates, and ROI, providing detailed monthly performance reports.",
      },
    ],
  },
];

export default function FaqPage() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [openItems, setOpenItems] = useState({ "0-0": true });

  const toggleAccordion = (sectionIdx, itemIdx) => {
    const key = `${sectionIdx}-${itemIdx}`;
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white antialiased selection:bg-[#ef4f25] selection:text-white">
      <Navbar />

      {/* =====================================================
          1. HERO SECTION
      ===================================================== */}

      <section className="relative isolate flex min-h-[500px] items-center justify-center overflow-hidden bg-black sm:min-h-[560px]">
        <img
          src={images.hero}
          alt={t("FAQs Hero")}
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          {/* Breadcrumb */}
          <div className="mb-5 flex items-center justify-center gap-3 text-[14px] font-medium leading-5 text-white/75 sm:text-[16px]">
            <Link
              to="/"
              className="transition-colors duration-300 hover:text-[#ef4f25]"
            >
              {t("Home")}
            </Link>

            <span className="text-[#ef4f25]">|</span>

            <span className="text-white">{t("FAQs")}</span>
          </div>

          {/* Hero Heading */}
          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-white text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Frequently Asked")} <span className="text-[#ef4f25]">{t("Questions")}</span>
          </h1>
        </div>
      </section>

      {/* =====================================================
          2. FAQ SECTIONS BY CATEGORY
      ===================================================== */}

      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] space-y-20">
          {faqData.map((cat, secIdx) => (
            <div
              key={secIdx}
              className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-start"
            >
              {/* Left Side */}
              <div className="lg:col-span-5 self-stretch">
                <div className="lg:sticky lg:top-28">
                  <div className="mb-4 inline-flex items-center gap-3">
                    <span className="h-[2px] w-8 bg-[#ef4f25] sm:w-10" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
                      {t("FAQs")}
                    </span>
                  </div>

                  <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
                    {t(cat.category)}
                  </h2>

                  <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
                    {t(cat.subtext)}
                  </p>

                  <div className="mt-8 hidden overflow-hidden rounded-2xl border border-white/10 shadow-lg lg:block">
                    <img
                      src={cat.image}
                      alt={cat.category}
                      className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Right Side Accordions */}
              <div className="space-y-4 lg:col-span-7">
                {cat.items.map((item, itemIdx) => {
                  const isOpen = !!openItems[`${secIdx}-${itemIdx}`];

                  return (
                    <div
                      key={itemIdx}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition-all duration-300 hover:border-white/20"
                    >
                      <button
                        onClick={() => toggleAccordion(secIdx, itemIdx)}
                        className="flex w-full items-center justify-between p-5 text-left text-[clamp(1.05rem,0.4vw+0.85rem,1.25rem)] font-bold leading-tight tracking-[-0.01em] text-white transition-colors hover:text-[#ef4f25] sm:p-6"
                      >
                        <span className="pr-4">{t(item.q)}</span>

                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#ef4f25] transition-transform duration-300 ${
                            isOpen ? "rotate-180 bg-[#ef4f25] text-white" : ""
                          }`}
                        >
                          <ChevronDown size={18} />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/5 bg-black/40 px-6 pb-6 pt-3 text-[clamp(0.95rem,0.3vw+0.75rem,1.1rem)] font-medium leading-relaxed text-white/70">
                          {t(item.a)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          3. CTA BANNER SECTION
      ===================================================== */}

      <section className="relative py-20 text-center sm:py-24 lg:py-28 overflow-hidden">
        <img
          src={images.cta}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
            {t("HAVE QUESTIONS? WE'RE HERE TO HELP")}
          </p>

          <h2 className="mx-auto mt-4 max-w-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Let's Build Something")}{" "}
            <span className="text-[#ef4f25]">{t("Extraordinary Together.")}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
            {t("Reach out to our team today to discuss your upcoming exhibition or branding project.")}
          </p>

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
