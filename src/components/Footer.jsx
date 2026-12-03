"use client";
import React, { useState, useEffect } from "react";
import Link from "./NextLink.jsx";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const LinkedinIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-1.15.22-2.28 1.63-2.28 1.39 0 1.41 1.3 1.41 2.36v4.85h2.8M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const FacebookIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const PinterestIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.065-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
  </svg>
);

const footerKeywords = [
  "EXHIBITIONS",
  "BRANDING",
  "SPACES",
  "BEYOND BORDERS",
];

export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const [stats, setStats] = useState({
    count: "Loading...",
    lastUpdated: "...",
  });

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisitedExpo");

    if (!hasVisited) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/increment`, { method: "POST" })
        .then((res) => res.json())
        .then((data) => {
          if (data) {
            setStats({
              count: data.count,
              lastUpdated: data.lastUpdated,
            });
            sessionStorage.setItem("hasVisitedExpo", "true");
          }
        })
        .catch(() => console.log("Backend offline"));
    } else {
      fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/stats`)
        .then((res) => res.json())
        .then((data) => {
          if (data) {
            setStats({
              count: data.count,
              lastUpdated: data.lastUpdated,
            });
          }
        })
        .catch(() => console.log("Backend offline"));
    }
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/subscribers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ text: t("Subscribed successfully!"), type: "success" });
        setEmail("");
      } else {
        setMessage({
          text: t("Something went wrong"),
          type: "error",
        });
      }
    } catch {
      setMessage({
        text: t("Server error. Please try again later."),
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const marqueeItems = [...footerKeywords, ...footerKeywords, ...footerKeywords, ...footerKeywords];

  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b] pt-12 font-sans text-white sm:pt-16 lg:pt-20">
      <style>
        {`
          @keyframes keywordTicker {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .keyword-marquee {
            display: flex;
            width: max-content;
            animation: keywordTicker 30s linear infinite;
            will-change: transform;
          }

          .keyword-marquee:hover {
            animation-play-state: paused;
          }

          @media (max-width: 640px) {
            .keyword-marquee {
              animation-duration: 20s;
            }
          }
        `}
      </style>

      {/* ==================================================
          1. WIDER & ATTRACTIVE NEWSLETTER BANNER
      ================================================== */}
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
        <div
          className="
            mb-12
            flex
            flex-col
            items-center
            justify-between
            gap-8
            rounded-2xl
            border
            border-white/10
            bg-[#121212]
            p-8
            sm:mb-14
            sm:p-10
            lg:p-12
            lg:flex-row
          "
        >
          <div className="flex w-full min-w-0 items-center gap-5 lg:flex-1">
            <div
              className="
                flex
                h-14
                w-14
                shrink-0
                items-center
                justify-center
                rounded-2xl
                border
                border-[#ef4f25]/30
                bg-[#ef4f25]/10
                text-[#ef4f25]
                sm:h-16
                sm:w-16
              "
            >
              <Mail size={28} strokeWidth={1.8} />
            </div>

            <div>
              <h4
                className="
                  text-[clamp(1.3rem,0.5vw+1.1rem,1.8rem)]
                  font-bold
                  leading-tight
                  tracking-[-0.02em]
                  text-white
                "
              >
                {t("Get exhibition updates")}
              </h4>

              <p
                className="
                  mt-1.5
                  text-[clamp(1rem,0.3vw+0.8rem,1.2rem)]
                  font-medium
                  leading-relaxed
                  text-gray-400
                "
              >
                {t("Subscribe for exhibition tips, design ideas and project updates.")}
              </p>
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-2.5 lg:w-[560px] xl:w-[620px]">
            <form
              onSubmit={handleSubscribe}
              className="
                flex
                w-full
                items-center
                gap-2.5
                rounded-xl
                border
                border-white/15
                bg-[#181818]
                p-2
                shadow-xl
                transition-all
                focus-within:border-[#ef4f25]/60
                focus-within:ring-2
                focus-within:ring-[#ef4f25]/20
              "
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("Enter your email address")}
                required
                className="
                  w-full
                  bg-transparent
                  px-4
                  py-3
                  text-[15px]
                  font-medium
                  text-white
                  placeholder-gray-500
                  focus:outline-none
                  sm:text-[16px]
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  inline-flex
                  shrink-0
                  items-center
                  gap-2
                  rounded-lg
                  bg-[#ef4f25]
                  px-6
                  py-3.5
                  text-[14px]
                  font-bold
                  uppercase
                  leading-5
                  tracking-[0.06em]
                  text-white
                  transition-all
                  hover:bg-[#d8431f]
                  hover:scale-[1.02]
                  active:scale-[0.98]
                  disabled:opacity-50
                  sm:px-8
                "
              >
                {loading ? t("Subscribing...") : t("Subscribe")}
                <ArrowRight size={16} strokeWidth={2.2} />
              </button>
            </form>

            {message.text && (
              <p
                className={`text-xs font-semibold px-2 ${
                  message.type === "success"
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {message.text}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ==================================================
          2. FULL-WIDTH ANIMATED CATEGORY TICKER BAR (Edge-to-Edge)
      ================================================== */}
      <div className="relative mb-12 w-full overflow-hidden border-y border-white/10 py-5 sm:mb-14 sm:py-6">
        <div className="keyword-marquee flex items-center gap-8 sm:gap-12 lg:gap-16">
          {marqueeItems.map((keyword, index) => (
            <div
              key={index}
              className="flex items-center gap-8 sm:gap-12 lg:gap-16 shrink-0"
            >
              <span
                className="
                  cursor-pointer
                  text-[13px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-[#ef4f25]
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:text-[#f5f5f6]
                  sm:text-[15px]
                  lg:text-[16px]
                "
              >
                {t(keyword)}
              </span>
              <span className="text-xs font-light text-[#ef4f25]">|</span>
            </div>
          ))}
        </div>
      </div>

      {/* ==================================================
          3. FOOTER LINKS GRID & COPYRIGHT (Inside Max-Width Container)
      ================================================== */}
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] pb-8 sm:pb-10 lg:pb-12">
        <div
          className="
            mb-12
            grid
            grid-cols-1
            gap-8
            divide-y
            divide-white/5
            sm:grid-cols-2
            sm:divide-y-0
            md:grid-cols-4
            lg:gap-10
            2xl:gap-14
          "
        >
          {/* Quick Links */}
          <div className="pt-6 first:pt-0 sm:pt-0">
            <div className="mb-5 inline-flex items-center gap-2">
              <span className="h-3 w-[3px] bg-[#ef4f25]" />
              <h5 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                {t("Quick Links")}
              </h5>
            </div>

            <ul className="space-y-3 text-[15px] font-medium leading-6 text-gray-400 sm:text-[16px]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  {t("Home")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  {t("About Us")}
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="transition hover:text-white">
                  {t("Our Work")}
                </Link>
              </li>
              <li>
                <Link to="/our-presence" className="transition hover:text-white">
                  {t("Our Presence")}
                </Link>
              </li>
              <li>
                <Link to="/faqpage" className="transition hover:text-white">
                  {t("FAQs")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  {t("Contact Us")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="pt-6 first:pt-0 sm:pt-0">
            <div className="mb-5 inline-flex items-center gap-2">
              <span className="h-3 w-[3px] bg-[#ef4f25]" />
              <h5 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                {t("Our Services")}
              </h5>
            </div>

            <ul className="space-y-3 text-[15px] font-medium leading-6 text-gray-400 sm:text-[16px]">
              <li>
                <Link to="/services/exhibition-stand-design" className="transition hover:text-white">
                  {t("Exhibition Stand Design & Fabrication")}
                </Link>
              </li>
              <li>
                <Link to="/services/graphic-design-brand-identity" className="transition hover:text-white">
                  {t("Graphic Design & Brand Identity")}
                </Link>
              </li>
              <li>
                <Link to="/services/web-social-digital-branding" className="transition hover:text-white">
                  {t("Web, Social Media & Digital Branding")}
                </Link>
              </li>
              
            </ul>
          </div>

          {/* Our Presence */}
          <div className="pt-6 first:pt-0 sm:pt-0">
            <div className="mb-5 inline-flex items-center gap-2">
              <span className="h-3 w-[3px] bg-[#ef4f25]" />
              <h5 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                {t("Our Presence")}
              </h5>
            </div>

            <ul className="space-y-2.5 text-[15px] font-medium leading-6 text-gray-400 sm:text-[16px]">
              {["India", "Germany", "France", "Poland", "Netherlands", "UK", "USA", "UAE", "Italy", "Spain"].map((country) => (
                <li key={country}>{t(country)}</li>
              ))}
            </ul>
          </div>

          {/* Let's Connect + Visitor Stats */}
          <div className="pt-6 first:pt-0 sm:pt-0">
            <div className="mb-5 inline-flex items-center gap-2">
              <span className="h-3 w-[3px] bg-[#ef4f25]" />
              <h5 className="text-[13px] font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                {t("Let's Connect")}
              </h5>
            </div>

            <ul className="space-y-4 text-[15px] font-medium leading-6 text-gray-400 sm:text-[16px]">
              {/* Head Office */}
              <li className="flex items-start gap-3">
                <div
                  className="
                    mt-0.5
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-[#ef4f25]/20
                    bg-[#ef4f25]/10
                    text-[#ef4f25]
                  "
                >
                  <MapPin size={15} />
                </div>
                <div>
                  <span className="block text-[14px] font-bold leading-5 text-white sm:text-[16px]">
                    {t("Head Office")}
                  </span>
                  {t("Ahmedabad, Gujarat, India")}
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-[#ef4f25]/20
                    bg-[#ef4f25]/10
                    text-[#ef4f25]
                  "
                >
                  <Phone size={15} />
                </div>
                <a
                  href="tel:7011130408"
                  className="text-[15px] font-bold leading-6 transition hover:text-white sm:text-[16px]"
                >
                  7011130408
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-[#ef4f25]/20
                    bg-[#ef4f25]/10
                    text-[#ef4f25]
                  "
                >
                  <Mail size={15} />
                </div>
                <a
                  href="mailto:hello@brandwakers.com"
                  className="break-all text-[15px] font-semibold leading-6 transition hover:text-white sm:text-[16px]"
                >
                  hello@brandwakers.com
                </a>
              </li>

              {/* Working Hours */}
              <li className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-[#ef4f25]/20
                    bg-[#ef4f25]/10
                    text-[#ef4f25]
                  "
                >
                  <Clock size={16} />
                </div>
                <span className="text-[14px] font-medium leading-5 sm:text-[15px]">
                  {t("Mon - Fri: 10:00 AM - 6:00 PM")}
                </span>
              </li>
            </ul>

            {/* Real-Time Visitor & Stats Widget */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#121212] p-4 text-xs leading-5 shadow-md">
              <div className="flex items-start justify-between gap-3 text-gray-400">
                <span>{t("Last updated:")}</span>
                <span className="text-right font-semibold text-white">
                  {stats.lastUpdated}
                </span>
              </div>

              <div className="mt-1.5 flex items-start justify-between gap-3 text-gray-400">
                <span>{t("Visitor:")}</span>
                <span className="text-right font-semibold text-[#ef4f25]">
                  {stats.count}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================
            4. BOTTOM COPYRIGHT & SOCIAL BAR
        ================================================== */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-5
            border-t
            border-white/10
            pt-6
            text-[13px]
            font-medium
            leading-5
            text-gray-400
            md:flex-row
            md:text-sm
          "
        >
          <div>{t("© 2026 Expo Brand Wakers. All rights reserved.")}</div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-[13px] sm:text-sm">
              <Link to="/privacy" className="transition hover:text-white">
                {t("Privacy Policy")}
              </Link>
              <span className="text-[#ef4f25]">|</span>
              <Link to="/terms" className="transition hover:text-white">
                {t("Terms & Conditions")}
              </Link>
              <span className="text-[#ef4f25]">|</span>
              <Link to="/faqpage" className="transition hover:text-white">
                {t("FAQs")}
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/company/expobrandwakers/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-white transition hover:border-[#ef4f25] hover:text-[#ef4f25] sm:h-9 sm:w-9"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>

              <a
                href="https://www.instagram.com/expobrandwakers/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-white transition hover:border-[#ef4f25] hover:text-[#ef4f25] sm:h-9 sm:w-9"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="https://www.youtube.com/@expobrandwakers"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-white transition hover:border-[#ef4f25] hover:text-[#ef4f25] sm:h-9 sm:w-9"
                aria-label="YouTube"
              >
                <YoutubeIcon size={16} />
              </a>

              <a
                href="https://www.facebook.com/expobrandwakers/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-white transition hover:border-[#ef4f25] hover:text-[#ef4f25] sm:h-9 sm:w-9"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>

              <a
                href="https://in.pinterest.com/expobrandwakers/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-white transition hover:border-[#ef4f25] hover:text-[#ef4f25] sm:h-9 sm:w-9"
                aria-label="Pinterest"
              >
                <PinterestIcon size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}