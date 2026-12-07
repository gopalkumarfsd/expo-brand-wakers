"use client";

import { useEffect, useState } from "react";
import {
  X,
  Building2,
  Phone,
  Mail,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import Link from "./NextLink.jsx";
import { useRouter } from "next/navigation";

import mapImg from "../assets/Map.png";
import { useLanguage } from "../i18n/LanguageProvider";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

const locations = [
  {
    id: "usa",
    name: "USA",
    country: "United States",
    top: "32%",
    left: "15.5%",
    address: "New York, NY, United States",
    phone: "+1 (555) 019-2834",
    email: "usa@expobrandwakers.com",
  },
  {
    id: "uk",
    name: "UK",
    country: "United Kingdom",
    top: "24%",
    left: "40.5%",
    address: "London, United Kingdom",
    phone: "+44 20 7946 0912",
    email: "uk@expobrandwakers.com",
  },
  {
    id: "france",
    name: "France",
    country: "France",
    top: "35%",
    left: "40.5%",
    address: "Paris, France",
    phone: "+33 1 42 68 53 00",
    email: "france@expobrandwakers.com",
  },
  {
    id: "spain",
    name: "Spain",
    country: "Spain",
    top: "42%",
    left: "44.5%",
    address: "Madrid / Barcelona, Spain",
    phone: "+34 91 123 4567",
    email: "spain@expobrandwakers.com",
  },
  {
    id: "germany",
    name: "Germany",
    country: "Germany",
    top: "26%",
    left: "46%",
    address: "Frankfurt, Germany",
    phone: "+49 69 1234 5678",
    email: "germany@expobrandwakers.com",
  },
  {
    id: "netherlands",
    name: "Netherlands",
    country: "Netherlands",
    top: "16%",
    left: "48.5%",
    address: "Amsterdam, Netherlands",
    phone: "+31 20 123 4567",
    email: "netherlands@expobrandwakers.com",
  },
  {
    id: "poland",
    name: "Poland",
    country: "Poland",
    top: "32%",
    left: "53%",
    address: "Warsaw, Poland",
    phone: "+48 22 123 4567",
    email: "poland@expobrandwakers.com",
  },
  {
    id: "uae",
    name: "UAE",
    country: "United Arab Emirates",
    top: "46%",
    left: "63%",
    address: "Dubai World Trade Centre, UAE",
    phone: "+971 4 123 4567",
    email: "uae@expobrandwakers.com",
  },
  {
    id: "india",
    name: "India",
    country: "India",
    top: "52%",
    left: "69%",
    address: "New Delhi / Mumbai, India",
    phone: "+91 98765 43210",
    email: "india@expobrandwakers.com",
  },
  {
    id: "italy",
    name: "Italy",
    country: "Italy",
    top: "58%",
    left: "75.5%",
    address: "Milan, Italy",
    phone: "+39 02 1234 5678",
    email: "italy@expobrandwakers.com",
  },
];

// Invisible clickable areas over existing country names in Map.png.
const countryHitAreas = {
  usa: { top: "32%", left: "15.5%", width: "9%", height: "7%" },
  uk: { top: "24%", left: "40.5%", width: "7%", height: "7%" },
  france: { top: "35%", left: "40.5%", width: "9%", height: "7%" },
  spain: { top: "42%", left: "44.5%", width: "8%", height: "7%" },
  germany: { top: "26%", left: "46%", width: "10%", height: "7%" },
  netherlands: {
    top: "16%",
    left: "48.5%",
    width: "13%",
    height: "7%",
  },
  poland: { top: "32%", left: "53%", width: "8%", height: "7%" },
  uae: { top: "46%", left: "63%", width: "7%", height: "7%" },
  india: { top: "52%", left: "69%", width: "8%", height: "7%" },
  italy: { top: "58%", left: "75.5%", width: "7%", height: "7%" },
};

const point = (location) => ({
  x: parseFloat(location.left) * 10,
  y: parseFloat(location.top) * 5,
});

const connections = [
  ["usa", "uk"],
  ["usa", "india"],
  ["uk", "uae"],
  ["netherlands", "india"],
  ["germany", "uae"],
  ["france", "india"],
  ["spain", "italy"],
  ["uae", "india"],
];

function Presence() {
  const { t } = useLanguage();
  const [activeLoc, setActiveLoc] = useState(null);
  const [projectCounts, setProjectCounts] = useState(null);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/country-projects/counts`, { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.error || "Unable to load project counts.");
        }
        if (active) setProjectCounts(result.data);
      })
      .catch((error) => {
        console.error("Presence project count load failed:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activeLoc) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveLoc(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLoc]);

  const handleCountryInquiry = () => {
    if (!activeLoc) return;

    // Store the actual country name used by ContactPage's dropdown.
    sessionStorage.setItem(
      "brandwakersInquiryCountry",
      activeLoc.country
    );

    setActiveLoc(null);
    router.push("/contact");
  };

  return (
    <section
      id="presence"
      className="relative overflow-hidden bg-[#3d3d3d] py-16 text-[#3d3d3d] sm:py-20 lg:py-24 2xl:py-28"
    >
      <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#ef4f25] sm:w-12" />
            <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("Our Presence")}
            </span>
            <span className="h-[2px] w-10 bg-[#ef4f25] sm:w-12" />
          </div>

          <h2 className="text-[clamp(2.2rem,4vw+1rem,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[#f5f5f6]">
            {t("One Global Vision.")}{" "}
            <span className="text-[#ef4f25]">
              {t("Local Understanding.")}
            </span>
          </h2>

          <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-[#f5f5f6]">
            {t("Global reach, local expertise.")}
          </p>
        </div>

        {/* Interactive world map */}
        <div className="mx-auto mt-12 max-w-[1400px] sm:mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-[#292929] bg-[#111315] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:p-4 lg:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #777 0.7px, transparent 0.8px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative aspect-[16/10] min-h-[300px] w-full sm:aspect-[16/9] sm:min-h-[440px] lg:min-h-[560px]">
              <img
                src={mapImg.src}
                alt={t("World map showing Expo Brand Wakers global locations")}
                draggable="false"
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
              />

              {/* Curved orange connection routes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="presenceLineGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#ef4f25" stopOpacity="0.12" />
                    <stop offset="45%" stopColor="#ff8a60" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#ef4f25" stopOpacity="0.25" />
                  </linearGradient>
                </defs>

                {connections.map(([fromId, toId], index) => {
                  const fromLocation = locations.find(
                    (loc) => loc.id === fromId
                  );
                  const toLocation = locations.find(
                    (loc) => loc.id === toId
                  );

                  const from = point(fromLocation);
                  const to = point(toLocation);

                  const middleX = (from.x + to.x) / 2;
                  const distance = Math.abs(to.x - from.x);
                  const curveHeight = Math.min(95, 24 + distance * 0.16);

                  const middleY =
                    (from.y + to.y) / 2 -
                    (index % 2 === 0 ? curveHeight : curveHeight * 0.55);

                  const path = `M ${from.x} ${from.y} Q ${middleX} ${middleY} ${to.x} ${to.y}`;

                  return (
                    <g key={`${fromId}-${toId}`}>
                      <path
                        d={path}
                        fill="none"
                        stroke="#ef4f25"
                        strokeWidth="3.5"
                        strokeOpacity="0.08"
                        strokeLinecap="round"
                      />

                      <path
                        d={path}
                        fill="none"
                        stroke="url(#presenceLineGradient)"
                        strokeWidth="1.35"
                        strokeDasharray="3 7"
                        strokeLinecap="round"
                        className="presence-route"
                      />

                      <circle r="1.8" fill="#ff986e">
                        <animateMotion
                          dur={`${6 + (index % 4)}s`}
                          begin={`${index * -0.8}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Clickable areas; no extra country labels or marker circles */}
              {locations.map((loc) => {
                const area = countryHitAreas[loc.id];
                const isActive = activeLoc?.id === loc.id;

                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveLoc(loc)}
                    aria-label={t("View {country} office details").replace("{country}", t(loc.name))}
                    aria-pressed={isActive}
                    title={t("View {country} office details").replace("{country}", t(loc.name))}
                    style={{
                      top: area.top,
                      left: area.left,
                      width: area.width,
                      height: area.height,
                      transform: "translate(-50%, -50%)",
                    }}
                    className="absolute z-20 cursor-pointer rounded-md bg-transparent transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25]"
                  />
                );
              })}
            </div>

            <div className="relative mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-2 py-3 sm:px-3">
              <p className="text-[10px] font-medium text-white/65 sm:text-xs">
                {t("Select a country name to explore our presence")}
              </p>

              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45 sm:text-xs">
                <Globe size={14} className="text-[#ef4f25]" />
                <span>{t("Global Network")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Office details popup */}
      {activeLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveLoc(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="presence-modal-title"
            className="relative w-full max-w-md animate-in fade-in zoom-in duration-200 rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setActiveLoc(null)}
              aria-label={t("Close office details")}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-[#1a1a1a]"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ef4f25]/10 text-[#ef4f25]">
                <Globe size={28} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 pr-7">
                <h3
                  id="presence-modal-title"
                  className="text-2xl font-bold leading-tight tracking-tight text-[#1a1a1a]"
                >
                  {t(activeLoc.name)} {t("Office")}
                </h3>

                <Link
                  to={`/our-presence/${activeLoc.id}`}
                  onClick={() => setActiveLoc(null)}
                  className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-[#ef4f25] transition-colors hover:text-[#d8431f]"
                >
                  {projectCounts
                    ? projectCounts[activeLoc.id] || 0
                    : "…"}{" "}
                  {t("Projects Completed")}
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-gray-200 pt-5 text-sm font-medium leading-6 text-gray-600 sm:text-base">
              <div className="flex items-start gap-3">
                <Building2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#ef4f25]"
                />
                <span>{t(activeLoc.address)}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={20} className="shrink-0 text-[#ef4f25]" />
                <a
                  href={`tel:${activeLoc.phone.replace(/[^\d+]/g, "")}`}
                  className="transition-colors hover:text-[#ef4f25]"
                >
                  {activeLoc.phone}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={20}
                  className="mt-0.5 shrink-0 text-[#ef4f25]"
                />
                <a
                  href={`mailto:${activeLoc.email}`}
                  className="break-all transition-colors hover:text-[#ef4f25]"
                >
                  {activeLoc.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCountryInquiry}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ef4f25] px-6 py-4 text-base font-bold text-white shadow-[0_10px_25px_rgba(239,79,37,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d8431f] hover:shadow-lg"
            >
              {t("Inquire for {country}").replace("{country}", t(activeLoc.name))}
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        .presence-route {
          animation: presence-dash 26s linear infinite;
        }

        @keyframes presence-dash {
          to {
            stroke-dashoffset: -160;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .presence-route {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default Presence;
