
"use client";
import { ArrowUpRight, Building2, Palette, Monitor } from "lucide-react";
import Link from "./NextLink.jsx";
import { useLanguage } from "../i18n/LanguageProvider";

const services = [
  {
    title: "Exhibition Stand Design & Fabrication",
    description:
      "From concept and 3D design to fabrication, branding, installation and final execution, we create exhibition spaces that make your brand impossible to ignore.",
    button: "Explore Service",
    icon: Building2,
    link: "/services/exhibition-stand-design",
  },
  {
    title: "Graphic Design & Brand Identity",
    description:
      "We build strong visual identities through logo design, brand systems, brochures, catalogues, presentations, packaging and complete creative communication.",
    button: "Explore Service",
    icon: Palette,
    link: "/services/graphic-design-brand-identity",
  },
  {
    title: "Web, Social Media & Digital Branding",
    description:
      "We connect your brand with the digital world through websites, landing pages, social media creatives, campaigns and consistent digital experiences.",
    button: "Explore Service",
    icon: Monitor,
    link: "/services/web-social-digital-branding",
  },
];

function Services() {
  const { t } = useLanguage();
  const handleServiceClick = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#f5f5f6] py-16 sm:py-20 lg:py-24 2xl:py-28"
    >
      {/* Ambient background glows for rich contrast */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#ef4f25]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#ef4f25]/10 blur-[140px]" />

      {/* Responsive Container optimized for mobile to 4K displays */}
      <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#ef4f25]" />
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#ef4f25] sm:text-xs lg:text-sm 2xl:text-[15px]">
              {t("Our Services")}
            </p>
            <span className="h-[2px] w-12 bg-[#ef4f25]" />
          </div>

          <h2 className="font-extrabold leading-[1.05] tracking-[-0.03em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Three Creative Capabilities.")}
            <br />
            <span className="text-[#ef4f25]">{t("One Global Partner.")}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl 2xl:max-w-3xl text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-normal leading-relaxed text-[#3d3d3d]">
            {t("From physical brand experiences to visual communication and digital presence, we bring every part of your brand together.")}
          </p>
        </div>

        {/* ================= SERVICE CARDS ================= */}
        <div className="mt-12 grid gap-8 md:grid-cols-3 lg:mt-16 2xl:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={index}
                className="group relative flex flex-col overflow-hidden rounded-[32px] bg-[#141414] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2 hover:border-[#ef4f25]/50 hover:shadow-[0_30px_70px_rgba(239,79,37,0.2)]"
              >
                {/* VIDEO CONTAINER WITH CINEMATIC OVERLAY */}
                <div className="relative h-[260px] sm:h-[280px] 2xl:h-[320px] w-full shrink-0 overflow-hidden">
                  <video
                    src="/videos/Compressed.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Subtle dark gradient overlay to blend video nicely */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/20 to-transparent" />

                  {/* Floating Action Badge */}
                  <div className="absolute right-5 top-5 flex h-11 w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-full bg-[#ef4f25] text-white shadow-lg transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={20} strokeWidth={2.4} />
                  </div>
                </div>

                {/* CONTENT BODY */}
                <div className="flex flex-1 flex-col px-7 pb-8 pt-6 sm:px-8 2xl:px-10 2xl:pb-10 2xl:pt-8">
                  {/* Icon Badge */}
                  <div className="mb-5 flex h-12 w-12 2xl:h-14 2xl:w-14 items-center justify-center rounded-2xl bg-[#ef4f25]/10 border border-[#ef4f25]/30 text-[#ef4f25] transition-all duration-300 group-hover:bg-[#ef4f25] group-hover:text-white">
                    <Icon size={22} strokeWidth={2} />
                  </div>

                  {/* Title */}
                  <h3 className="text-[clamp(1.2rem,0.8vw+0.9rem,1.6rem)] font-bold leading-[1.15] tracking-tight text-white">
                    {t(service.title)}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-[clamp(0.95rem,0.4vw+0.7rem,1.1rem)] font-normal leading-relaxed text-white/70">
                    {t(service.description)}
                  </p>

                  {/* Action Link Button */}
                  <div className="mt-8 pt-4 border-t border-white/10">
                    <Link
                      to={service.link}
                      onClick={handleServiceClick}
                      className="inline-flex items-center gap-3 text-[16px] font-semibold text-white transition-colors duration-300 group-hover:text-[#ef4f25] 2xl:text-[17px]"
                    >
                      <span>{t(service.button)}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-[#ef4f25] group-hover:translate-x-1">
                        <ArrowUpRight size={16} strokeWidth={2.5} />
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Bottom glowing accent bar */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ef4f25] transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
