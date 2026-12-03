"use client";
import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Building2,
  Palette,
  Globe2,
} from "lucide-react";
import Link from "./NextLink.jsx";
import { usePathname } from "next/navigation";
import { languages } from "../i18n/translations";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const location = { pathname: pathname || "/" };

  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* =======================================================
     SCROLL
  ======================================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =======================================================
     CLOSE MOBILE MENU ON ROUTE CHANGE
  ======================================================= */

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  /* =======================================================
     BODY LOCK
  ======================================================= */

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* =======================================================
     NAV ITEMS
  ======================================================= */

  const navItems = [
    {
      label: "Home",
      href: "/home",
    },
    {
      label: "About Us",
      href: "/about",
    },
    {
      label: "Services",
      href: "services",
      dropdown: true,
    },
    {
      label: "Our Work",
      href: "/our-work",
    },
    {
      label: "Our Presence",
      href: "/our-presence",
    },
    {
      label: "FAQs",
      href: "/faqpage",
    },
    {
      label: "Contact Us",
      href: "/contact",
    },
  ];

  /* =======================================================
     SERVICES
  ======================================================= */

  const services = [
    {
      title: "Exhibition Stand Design & Fabrication",
      description:
        "Creative exhibition spaces from concept and 3D design to fabrication, branding and installation.",
      icon: Building2,
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=90",
      link: "/services/exhibition-stand-design",
    },
    {
      title: "Graphic Design & Brand Identity",
      description:
        "Strong visual identities, creative communication and brand materials designed to make your brand memorable.",
      icon: Palette,
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=90",
      link: "/services/graphic-design-brand-identity",
    },
    {
      title: "Web, Social Media & Digital Branding",
      description:
        "Digital experiences, websites and social media creatives that keep your brand consistent and connected.",
      icon: Globe2,
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
      link: "/services/web-social-digital-branding",
    },
  ];

  /* =======================================================
     ACTIVE STATE
  ======================================================= */

  const isActive = (item) => {
    if (item.label === "Home") {
      return location.pathname === "/" || location.pathname === "/home";
    }

    if (item.label === "About Us") {
      return location.pathname === "/about";
    }

    if (item.label === "Contact Us") {
      return location.pathname === "/contact";
    }

    if (item.label === "Services") {
      return location.pathname.startsWith("/services");
    }

    if (item.label === "Our Work") {
      return location.pathname === "/our-work";
    }

    if (item.label === "Our Presence") {
      return location.pathname === "/our-presence";
    }

    if (item.label === "FAQs") {
      return location.pathname === "/faqpage";
    }

    return false;
  };

  /* =======================================================
     HEADER STYLE
  ======================================================= */

  const isContactPage = location.pathname === "/contact";
  const isAboutPage = location.pathname === "/about";

  const showGlass = scrolled || isContactPage || isAboutPage;

  return (
    <>
      {/* ===================================================
          NAVBAR
      =================================================== */}

      <header
        className={`
          fixed left-0 top-0 z-[1000] w-full
          transition-all duration-500
          ${
            showGlass
              ? "border-b border-white/10 bg-[#080808]/88 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
              : "border-b border-white/5 bg-black/15 backdrop-blur-[5px]"
          }
        `}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] xl:h-[82px] items-center justify-between px-[clamp(1.25rem,5vw,6rem)]">

          {/* =================================================
              LOGO
          ================================================= */}

          <Link
            to="/"
            className="relative z-[1002] flex shrink-0 items-center"
          >
            <img
              src={showGlass ? "/images/logo-coloured.png" : "/images/logo-white.png"}
              alt="Expo Brand Wakers LLP"
              className="h-auto w-[140px] object-contain transition-all duration-300 sm:w-[155px] xl:w-[165px]"
            />
          </Link>

          {/* =================================================
              DESKTOP NAV
          ================================================= */}

          <nav className="hidden items-center gap-6 xl:flex 2xl:gap-10">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  if (item.dropdown) {
                    setServicesOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (item.dropdown) {
                    setServicesOpen(false);
                  }
                }}
              >
                {/* ================================
                    NAV ITEM
                ================================= */}

                {item.dropdown ? (
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`
                      group relative flex items-center gap-1.5
                      py-7
                      text-[clamp(0.9rem,0.6vw+0.6rem,1.05rem)]
                      font-semibold
                      leading-5
                      tracking-[-0.01em]
                      transition-colors
                      duration-300
                      ${
                        isActive(item)
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                      }
                    `}
                  >
                    <span>{t("Services")}</span>

                    <ChevronDown
                      size={14}
                      strokeWidth={2}
                      className={`
                        transition-transform duration-300
                        ${servicesOpen ? "rotate-180" : ""}
                      `}
                    />

                    <span
                      className={`
                        absolute bottom-[17px] left-0 h-[2px]
                        bg-[#ef4f25]
                        transition-all duration-300
                        ${
                          isActive(item)
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }
                      `}
                    />
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className={`
                      group relative flex items-center gap-1.5
                      py-7
                      text-[clamp(0.9rem,0.6vw+0.6rem,1.05rem)]
                      font-semibold
                      leading-5
                      tracking-[-0.01em]
                      transition-colors
                      duration-300
                      ${
                        isActive(item)
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                      }
                    `}
                  >
                    <span>{t(item.label)}</span>

                    <span
                      className={`
                        absolute bottom-[17px] left-0 h-[2px]
                        bg-[#ef4f25]
                        transition-all duration-300
                        ${
                          isActive(item)
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }
                      `}
                    />
                  </Link>
                )}

                {/* =================================================
                    SERVICES MEGA MENU (FIXED POSITIONING)
                ================================================= */}

                {item.dropdown && servicesOpen && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[900px] max-w-[95vw]">
                    <div
                      className="
                        overflow-hidden
                        rounded-[24px]
                        border border-white/10
                        bg-[#0d0d0d]
                        p-6 2xl:p-7
                        shadow-[0_30px_100px_rgba(0,0,0,0.65)]
                        backdrop-blur-2xl
                      "
                    >
                      {/* MENU HEADER */}

                      <div className="mb-6 flex items-end justify-between border-b border-white/10 px-3 pb-5">
                        <div>
                          <p className="mb-1 text-[11px] 2xl:text-[12px] font-bold uppercase leading-4 tracking-[0.2em] text-[#ef4f25]">
                            {t("Our Services")}
                          </p>

                          <h3 className="text-[clamp(1.4rem,2vw+0.6rem,2.2rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                            {t("Everything your brand needs.")}
                          </h3>
                        </div>
                      </div>

                      {/* THREE CARDS */}

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {services.map((service, index) => {
                          const Icon = service.icon;

                          return (
                            <Link
                              key={index}
                              to={service.link}
                              onClick={() => setServicesOpen(false)}
                              className="
                                group
                                relative
                                overflow-hidden
                                rounded-2xl
                                border border-white/10
                                bg-[#151515]
                                transition-all
                                duration-500
                                hover:-translate-y-1
                                hover:border-[#ef4f25]/60
                              "
                            >
                              {/* VIDEO */}

                              <div className="relative h-[180px] 2xl:h-[210px] overflow-hidden">
                                <video
                                  src="/videos/Compressed.mp4"
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="metadata"
                                  aria-label={service.title}
                                  className="
                                    h-full
                                    w-full
                                    object-cover
                                    transition-transform
                                    duration-700
                                    group-hover:scale-110
                                  "
                                />

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                                {/* ICON */}

                                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#ef4f25] text-white">
                                  <Icon size={18} strokeWidth={1.9} />
                                </div>
                              </div>

                              {/* CONTENT */}

                              <div className="p-5">
                                <h4 className="text-[clamp(1rem,0.5vw+0.8rem,1.2rem)] font-bold leading-snug tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-[#ef4f25]">
                                  {t(service.title)}
                                </h4>

                                <p className="mt-2 line-clamp-3 text-[clamp(0.85rem,0.4vw+0.6rem,0.95rem)] font-medium leading-relaxed text-white/50">
                                  {service.description}
                                </p>

                                {/* EXPLORE */}

                                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                  <span className="text-[11px] 2xl:text-[12px] font-bold uppercase leading-4 tracking-[0.16em] text-white/60 transition-colors group-hover:text-white">
                                    {t("Explore Service")}
                                  </span>

                                  <span
                                    className="
                                      flex h-8 w-8
                                      items-center justify-center
                                      rounded-full
                                      border border-white/15
                                      text-white/60
                                      transition-all
                                      duration-300
                                      group-hover:border-[#ef4f25]
                                      group-hover:bg-[#ef4f25]
                                      group-hover:text-white
                                    "
                                  >
                                    <ArrowUpRight size={14} strokeWidth={2.2} />
                                  </span>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <label className="hidden xl:block">
            <span className="sr-only">{t("Select language")}</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="max-w-[125px] rounded-full border border-white/20 bg-[#111] px-3 py-2 text-sm font-semibold text-white outline-none focus:border-[#ef4f25]"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeLabel}
                </option>
              ))}
            </select>
          </label>

          {/* =================================================
              LET'S TALK
          ================================================= */}

          <Link
            to="/contact"
            className="
              group
              hidden
              items-center
              gap-2
              rounded-full
              border
              border-[#ef4f25]/60
              bg-[#ef4f25]/10
              px-6
              py-2.5
              text-[15px]
              font-bold
              leading-5
              tracking-[-0.01em]
              text-white
              transition-all
              duration-300
              hover:border-[#ef4f25]
              hover:bg-[#ef4f25]
              xl:flex
            "
          >
            <span>{t("Let's Talk")}</span>

            <ArrowUpRight
              size={16}
              strokeWidth={2.2}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>

          {/* =================================================
              MOBILE BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="relative z-[1002] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white xl:hidden"
            aria-label={t(open ? "Close menu" : "Open menu")}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* ===================================================
          MOBILE MENU
      =================================================== */}

      <div
        className={`
          fixed inset-0 z-[999] xl:hidden
          transition-all duration-500
          ${
            open
              ? "pointer-events-auto visible"
              : "pointer-events-none invisible"
          }
        `}
      >
        <div
          className={`
            absolute inset-0 bg-black/70 backdrop-blur-md
            transition-opacity duration-500
            ${open ? "opacity-100" : "opacity-0"}
          `}
          onClick={() => setOpen(false)}
        />

        <div
          className={`
            absolute right-0 top-0 h-full w-[88%] max-w-[390px]
            overflow-y-auto
            border-l border-white/10
            bg-[#090909]
            px-5 pb-8 pt-24 sm:px-6 sm:pt-28
            shadow-[-20px_0_70px_rgba(0,0,0,0.5)]
            transition-transform duration-500
            ${open ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="flex min-h-full flex-col justify-between">
            <div className="space-y-2">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.dropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setServicesOpen((prev) => !prev)
                        }
                        className="
                          flex
                          w-full
                          items-center
                          justify-between
                          rounded-xl
                          px-4
                          py-3.5
                          text-[16px]
                          font-semibold
                          leading-6
                          tracking-[-0.01em]
                          text-white/80
                          transition-colors
                          hover:bg-white/5
                          hover:text-white
                        "
                      >
                        <span>{t("Services")}</span>

                        <ChevronDown
                          size={17}
                          strokeWidth={2}
                          className={`
                            transition-transform duration-300
                            ${servicesOpen ? "rotate-180" : ""}
                          `}
                        />
                      </button>

                      <div
                        className={`
                          overflow-hidden
                          transition-all
                          duration-300
                          ${
                            servicesOpen
                              ? "max-h-[800px] opacity-100"
                              : "max-h-0 opacity-0"
                          }
                        `}
                      >
                        <div className="space-y-2 px-2 pb-2">
                          {services.map((service, index) => (
                            <Link
                              key={index}
                              to={service.link}
                              onClick={() => {
                                setOpen(false);
                                setServicesOpen(false);
                              }}
                              className="
                                group
                                flex
                                items-center
                                gap-3
                                rounded-xl
                                border
                                border-white/10
                                bg-white/[0.03]
                                p-3
                                transition-all
                                hover:border-[#ef4f25]/50
                                hover:bg-[#ef4f25]/10
                              "
                            >
                              <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                                <video
                                  src="/videos/Compressed.mp4"
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="metadata"
                                  aria-label={service.title}
                                  className="h-full w-full object-cover"
                                />

                                <div className="pointer-events-none absolute inset-0 bg-black/30" />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="text-[14px] font-bold leading-5 tracking-[-0.01em] text-white">
                                  {t(service.title)}
                                </p>

                                <p className="mt-1 text-[11px] font-bold uppercase leading-4 tracking-[0.12em] text-[#ef4f25]">
                                  {t("Explore Service")}
                                </p>
                              </div>

                              <ArrowUpRight
                                size={16}
                                strokeWidth={2.2}
                                className="shrink-0 text-white/40 transition-colors group-hover:text-[#ef4f25]"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => setOpen(false)}
                      className={`
                        flex
                        items-center
                        justify-between
                        rounded-xl
                        px-4
                        py-3.5
                        text-[16px]
                        font-semibold
                        leading-6
                        tracking-[-0.01em]
                        transition-colors
                        ${
                          isActive(item)
                            ? "bg-[#ef4f25]/10 text-[#ef4f25]"
                            : "text-white/80 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >
                      <span>{t(item.label)}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4">
              <label className="mb-3 block">
                <span className="sr-only">{t("Select language")}</span>
                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3.5 text-[16px] font-semibold text-white outline-none focus:border-[#ef4f25]"
                >
                  {languages.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.nativeLabel}
                    </option>
                  ))}
                </select>
              </label>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#ef4f25]
                  px-5
                  py-4
                  text-[16px]
                  font-bold
                  leading-5
                  tracking-[-0.01em]
                  text-white
                  transition-transform
                  hover:-translate-y-1
                "
              >
                <span>{t("Let's Talk")}</span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={2.2}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}