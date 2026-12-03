"use client";
import React, { useState, useEffect, useRef } from "react";

import {
  User,
  Building2,
  Mail,
  Phone,
  Globe2,
  MessageSquare,
  ChevronDown,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Zap,
  Headphones,
  Layers3,
  Handshake,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  defaultCountries,
  parseCountry,
  FlagImage,
} from "react-international-phone";
import "react-international-phone/style.css";
import Link from "../components/NextLink.jsx";
import contactHero from "../assets/Our Vision Image.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../i18n/LanguageProvider";

/* =========================================================
   COUNTRY + DIAL CODE DATA FROM react-international-phone
========================================================= */

const countrySource = [...defaultCountries];

const ensureCountry = (iso2, name, dialCode) => {
  const exists = countrySource.some((entry) => {
    const parsed = parseCountry(entry);
    return parsed.iso2.toLowerCase() === iso2.toLowerCase();
  });

  if (!exists) countrySource.push([iso2, name, dialCode]);
};

ensureCountry("ae", "United Arab Emirates", "971");
ensureCountry("nz", "New Zealand", "64");
ensureCountry("in", "India", "91");

const parsedCountries = countrySource.map((country) => parseCountry(country));

const countries = [...new Set(parsedCountries.map(({ name }) => name))].sort(
  (a, b) => a.localeCompare(b),
);

const phoneCodes = parsedCountries.map(({ name, dialCode, iso2 }) => ({
  country: name,
  code: `+${dialCode}`,
  iso2,
}));

const countryPhoneCodes = Object.fromEntries(
  phoneCodes.map(({ country, code }) => [country, code]),
);

const countryAliases = {
  UAE: "United Arab Emirates",
  AE: "United Arab Emirates",
  NZ: "New Zealand",
  NZL: "New Zealand",
  AUCKLAND: "New Zealand",
  USA: "United States",
  US: "United States",
  UK: "United Kingdom",
  GB: "United Kingdom",
  "UNITED STATES OF AMERICA": "United States",
  "CABO VERDE": "Cape Verde",
  "CÔTE D'IVOIRE": "Ivory Coast",
  "COTE D'IVOIRE": "Ivory Coast",
  CZECHIA: "Czech Republic",
  "DEMOCRATIC REPUBLIC OF THE CONGO": "DR Congo",
  "CONGO (CONGO-BRAZZAVILLE)": "Congo",
  "HOLY SEE": "Vatican City",
  "HOLY SEE (VATICAN CITY)": "Vatican City",
  "MICRONESIA (FEDERATED STATES OF)": "Micronesia",
  "ESWATINI (FORMERLY SWAZILAND)": "Eswatini",
  "MYANMAR (FORMERLY BURMA)": "Myanmar",
  "TIMOR-LESTE (EAST TIMOR)": "Timor-Leste",
  "TURKEY (TÜRKIYE)": "Turkey",
};

const resolveCountryName = (country = "") => {
  const trimmed = country.trim();
  const alias = countryAliases[trimmed.toUpperCase()];
  if (alias) return alias;
  return (
    countries.find((item) => item.toLowerCase() === trimmed.toLowerCase()) ||
    trimmed
  );
};

const getPhoneCode = (country) =>
  countryPhoneCodes[resolveCountryName(country)] || "";

const getCountryIso2 = (country, dialCode) => {
  const resolvedCountry = resolveCountryName(country);
  return (
    phoneCodes.find(
      (item) =>
        item.country === resolvedCountry &&
        (!dialCode || item.code === dialCode),
    )?.iso2 ||
    phoneCodes.find((item) => item.code === dialCode)?.iso2 ||
    "in"
  );
};

/* =========================================================
   INITIAL FORM
\========================================================= */
const initialForm = {
  name: "",
  company: "",
  email: "",
  phoneCode: "+91",
  phone: "",
  country: "",
  projectType: "",
  message: "",
};

/* =========================================================
   WHATSAPP NUMBER
\========================================================= */

const WHATSAPP_NUMBER = "917011130408";

/* =========================================================
   CONTACT PAGE
\========================================================= */

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [phoneSearch, setPhoneSearch] = useState("");
  const phoneRef = useRef(null);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const countryRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* =========================================================
     COUNTRY PREFILL FROM OUR PRESENCE MAP
  ========================================================= */

  useEffect(() => {
    const applyCountryInquiry = (selectedCountry) => {
      if (!selectedCountry) return;

      const aliases = {
        USA: "United States",
        US: "United States",
        UK: "United Kingdom",
        GB: "United Kingdom",
        UAE: "United Arab Emirates",
        AE: "United Arab Emirates",
        NZ: "New Zealand",
        NZL: "New Zealand",
        AUCKLAND: "New Zealand",
      };

      const requestedCountry = selectedCountry.trim();

      const normalizedCountry =
        aliases[requestedCountry.toUpperCase()] || requestedCountry;

      const matchingCountry = countries.find(
        (country) => country.toLowerCase() === normalizedCountry.toLowerCase(),
      );

      if (!matchingCountry) return;

      setFormData((prev) => ({
        ...prev,

        country: matchingCountry,

        phoneCode: getPhoneCode(matchingCountry) || prev.phoneCode,

        message: prev.message.trim()
          ? prev.message
          : `I'm interested in discussing a project for ${matchingCountry}.`,
      }));

      setCountrySearch("");
      setCountryDropdownOpen(false);
      setSubmitted(false);
      setErrorMsg("");
      window.setTimeout(() => {
        document.getElementById("contact-inquiry-form")?.scrollIntoView({
          behavior: "smooth",

          block: "center",
        });
      }, 200);
    };

    const pendingCountry = sessionStorage.getItem("brandwakersInquiryCountry");

    if (pendingCountry) {
      sessionStorage.removeItem("brandwakersInquiryCountry");

      applyCountryInquiry(pendingCountry);
    }

    const handleCountryInquiry = (event) => {
      applyCountryInquiry(event.detail?.country);
    };

    window.addEventListener(
      "brandwakers:country-inquiry",

      handleCountryInquiry,
    );

    return () => {
      window.removeEventListener(
        "brandwakers:country-inquiry",

        handleCountryInquiry,
      );
    };
  }, []);

  /* =========================================================

     CLOSE DROPDOWNS WHEN CLICKING OUTSIDE

  ========================================================= */

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (phoneRef.current && !phoneRef.current.contains(event.target)) {
        setPhoneDropdownOpen(false);
      }

      if (countryRef.current && !countryRef.current.contains(event.target)) {
        setCountryDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  /* =========================================================
     FORM CHANGE HANDLER
     ========================================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => {
      if (name === "country") {
        return {
          ...prev,
          country: value,
          phoneCode: getPhoneCode(value) || prev.phoneCode,
        };
      }

      return {
        ...prev,

        [name]: value,
      };
    });

    if (submitted) setSubmitted(false);

    if (errorMsg) setErrorMsg("");
  };

  /* =========================================================

     WHATSAPP HANDLER

  ========================================================= */

  const handleWhatsApp = () => {
    if (!submittedData) return;

    const fullPhone = `${submittedData.phoneCode} ${submittedData.phone}`;

    const whatsappMessage = `Hello Expo Brand Wakers,


I have submitted an enquiry through your website.


Name: ${submittedData.name}

Company: ${submittedData.company || "N/A"}

Email: ${submittedData.email}

Phone: ${fullPhone}

Country: ${submittedData.country || "N/A"}

Project Type: ${submittedData.projectType || "General Inquiry"}


Message:

${submittedData.message || "N/A"}


Thank you.`;

    const whatsappUrl = `https\://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  /* =========================================================

     FORM SUBMISSION

  ========================================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);

    setErrorMsg("");

    try {
      const fullPhone = `${formData.phoneCode} ${formData.phone}`;

      const currentSubmission = { ...formData };

      const payload = {
        name: formData.name,

        email: formData.email,

        phone: fullPhone,

        service: formData.projectType || "General Inquiry",

        message: `Company: ${formData.company || "N/A"} | Country: ${
          formData.country || "N/A"
        } | Message: ${formData.message}`,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/inquiries`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmittedData(currentSubmission);

        setSubmitted(true);

        setFormData(initialForm);

        setPhoneSearch("");

        setCountrySearch("");

        setPhoneDropdownOpen(false);

        setCountryDropdownOpen(false);
      } else {
        setErrorMsg(data.error || "Something went wrong!");
      }
    } catch (error) {
      console.error("Contact form submission error:", error);

      setErrorMsg("Server error. Please ensure backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "relative min-h-[50px] sm:min-h-[56px] flex items-center gap-3 px-4 sm:px-5 rounded-xl bg-white/[0.035] border border-white/10 text-white/60 transition-all duration-300 hover:border-[#ef4f25]/40 hover:bg-[#ef4f25]/[0.02] focus-within:border-[#ef4f25] focus-within:bg-[#ef4f25]/[0.03] focus-within:ring-2 focus-within:ring-[#ef4f25]/20";

  // Search all countries from react-international-phone, including ISO2 and dial code.
  const filteredPhoneCodes = phoneCodes.filter((item) => {
    const query = phoneSearch.trim().toLowerCase();
    const aliasesForCountry = Object.entries(countryAliases)
      .filter(
        ([, canonical]) =>
          canonical.toLowerCase() === item.country.toLowerCase(),
      )
      .map(([alias]) => alias.toLowerCase());
    return (
      !query ||
      item.country.toLowerCase().includes(query) ||
      item.code.toLowerCase().includes(query) ||
      item.iso2.toLowerCase().includes(query) ||
      aliasesForCountry.some((alias) => alias.includes(query))
    );
  });

  // Keep every country supplied by the library; aliases such as UAE/Auckland are searchable too.
  const filteredCountries = countries.filter((country) => {
    const query = countrySearch.trim().toLowerCase();
    const aliasesForCountry = Object.entries(countryAliases)
      .filter(
        ([, canonical]) => canonical.toLowerCase() === country.toLowerCase(),
      )
      .map(([alias]) => alias.toLowerCase());
    return (
      !query ||
      country.toLowerCase().includes(query) ||
      aliasesForCountry.some((alias) => alias.includes(query))
    );
  });

  /* =========================================================

     PAGE UI

  ========================================================= */

  return (
    <div className="w-full min-h-screen bg-black font-sans text-white antialiased overflow-x-hidden selection:bg-[#ef4f25] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}

      <section className="relative isolate flex min-h-[460px] items-center justify-center overflow-hidden bg-black sm:min-h-[520px]">
        <div className="absolute inset-0">
          <img
            src={contactHero.src}
            alt={t("Expo Brand Wakers Contact Us")}
            className="h-full w-full object-cover object-center scale-[1.01]"
          />
        </div>

        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-black" />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef4f25]/15 blur-[90px]" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          <h1 className="font-bold leading-[0.95] tracking-[-0.045em] text-[#f5f5f6] text-[clamp(2.8rem,6vw+1rem,7.5rem)]">
            {t("Contact Us")}
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3 text-[14px] font-medium leading-5 text-white/75 sm:text-[16px]">
            <Link
              to="/"
              className="transition-colors duration-300 hover:text-[#ef4f25]"
            >
              {t("Home")}
            </Link>

            <span className="text-[#ef4f25]">|</span>

            <span className="text-white">{t("Contact Us")}</span>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}

      <section className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgba(239, 79, 37, 0.2) 1px, transparent 1px)",

            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
            <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#f5f5f6] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Let’s Build")}{" "}
              <span className="text-[#ef4f25]">{t("Something Great.")}</span>
            </h2>

            <p className="mt-4 text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
              {t("Got a project in mind or want to know more about our services? Fill out the form below and our team will get back to you shortly.")}
            </p>
          </div>

          <div
            id="contact-inquiry-form"
            className="relative mx-auto max-w-5xl p-6 sm:p-12 lg:p-14 rounded-2xl sm:rounded-3xl bg-[linear-gradient(145deg,rgba(239,79,37,0.06),rgba(255,255,255,0.015))] border border-[#ef4f25]/25 shadow-2xl backdrop-blur-xl"
          >
            <div className="absolute top-0 left-12 right-12 h-[2px] bg-gradient-to-r from-transparent via-[#ef4f25] to-transparent shadow-[0_0_10px_#ef4f25]" />

            {submitted && (
              <div className="mb-6 rounded-2xl border border-[#ef4f25]/30 bg-[#ef4f25]/10 p-5 text-left">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[#ef4f25]"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] sm:text-[16px] font-semibold leading-6 text-white">
                      {t("Inquiry Submitted Successfully!")}
                    </p>

                    <p className="mt-1 text-[14px] font-medium leading-relaxed text-white/60">
                      {t("Thank you for reaching out. We will contact you soon.")}
                    </p>
                  </div>
                </div>

                {submittedData && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="mb-3 text-[14px] font-medium leading-relaxed text-white/60">
                      {t("Want to continue the conversation directly on WhatsApp?")}
                    </p>

                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-6 py-3 text-[15px] font-bold text-white transition-all duration-300 hover:bg-emerald-600 hover:shadow-[0_8px_25px_rgba(16,185,129,0.3)] active:scale-[0.98]"
                    >
                      <MessageCircle
                        size={18}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />

                      <span>{t("Continue on WhatsApp")}</span>

                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                )}
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-left text-[15px] font-medium leading-relaxed text-red-400">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className={fieldClass}>
                  <User size={19} className="shrink-0 text-[#ef4f25]/80" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("Your Full Name *")}
                    required
                    className="w-full h-full bg-transparent text-white text-[15px] sm:text-[16px] font-medium outline-none placeholder:text-white/35"
                  />
                </div>

                <div className={fieldClass}>
                  <Building2 size={19} className="shrink-0 text-[#ef4f25]/80" />

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t("Company / Brand Name")}
                    className="w-full h-full bg-transparent text-white text-[15px] sm:text-[16px] font-medium outline-none placeholder:text-white/35"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className={fieldClass}>
                  <Mail size={19} className="shrink-0 text-[#ef4f25]/80" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("Email Address *")}
                    required
                    className="w-full h-full bg-transparent text-white text-[15px] sm:text-[16px] font-medium outline-none placeholder:text-white/35"
                  />
                </div>

                {/* COMPACT PHONE CODE + FLEXIBLE PHONE INPUT */}

                <div
                  ref={phoneRef}
                  className={`${fieldClass} !px-3 sm:!px-4 !gap-2 min-w-0`}
                >
                  <Phone size={19} className="shrink-0 text-[#ef4f25]/80" />

                  {/* Width fits the dial code instead of taking 125px/140px */}

                  <div className="relative flex w-fit shrink-0 items-center">
                    <button
                      type="button"
                      onClick={() => {
                        setPhoneDropdownOpen((open) => !open);

                        setCountryDropdownOpen(false);
                      }}
                      className="inline-flex w-fit shrink-0 items-center justify-start gap-1 py-1 text-[14px] sm:text-[15px] font-medium text-white/90 cursor-pointer select-none text-left"
                      aria-expanded={phoneDropdownOpen}
                      aria-label={t("Select phone dial code")}
                    >
                      <FlagImage
                        iso2={getCountryIso2(
                          formData.country,
                          formData.phoneCode,
                        )}
                        className="shrink-0 rounded-sm"
                      />
                      <span className="whitespace-nowrap">
                        {formData.phoneCode || "+91"}
                      </span>

                      <ChevronDown
                        size={13}
                        className="text-white/40 shrink-0"
                      />
                    </button>

                    {phoneDropdownOpen && (
                      <div className="absolute left-0 top-full mt-2 w-[260px] sm:w-[300px] rounded-xl border border-white/15 bg-[#141414] shadow-2xl z-50 overflow-hidden">
                        <div className="p-2 border-b border-white/10 flex items-center gap-2 bg-[#1a1a1a]">
                          <Search
                            size={14}
                            className="text-white/40 shrink-0"
                          />

                          <input
                            type="text"
                            placeholder={t("Search country or code...")}
                            value={phoneSearch}
                            onChange={(event) =>
                              setPhoneSearch(event.target.value)
                            }
                            autoFocus
                            className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-white/40"
                          />

                          {phoneSearch && (
                            <button
                              type="button"
                              onClick={() => setPhoneSearch("")}
                              aria-label={t("Clear phone code search")}
                            >
                              <X size={14} className="text-white/40" />
                            </button>
                          )}
                        </div>

                        <div className="max-h-56 overflow-y-auto p-1 divide-y divide-white/5">
                          {filteredPhoneCodes.length > 0 ? (
                            filteredPhoneCodes.map((item) => (
                              <button
                                type="button"
                                key={`${item.country}-${item.code}`}
                                onClick={() => {
                                  const matchingCountry = countries.find(
                                    (country) =>
                                      country.toLowerCase() ===
                                      item.country.toLowerCase(),
                                  );

                                  setFormData((prev) => ({
                                    ...prev,

                                    phoneCode: item.code,

                                    country: matchingCountry || item.country,
                                  }));

                                  setPhoneDropdownOpen(false);

                                  setPhoneSearch("");

                                  setSubmitted(false);

                                  setErrorMsg("");
                                }}
                                className={`w-full px-3 py-2 text-xs cursor-pointer flex items-center justify-start rounded-lg transition hover:bg-[#ef4f25]/20 ${
                                  formData.phoneCode === item.code &&
                                  formData.country === item.country
                                    ? "bg-[#ef4f25]/15 text-[#ef4f25] font-semibold"
                                    : "text-white/80"
                                }`}
                                title={item.country}
                                aria-label={`Select ${item.country} dial code ${item.code}`}
                              >
                                <FlagImage
                                  iso2={item.iso2}
                                  className="mr-2 shrink-0 rounded-sm"
                                />
                                <span className="mr-2 min-w-0 flex-1 truncate text-left">
                                  {item.country}
                                </span>
                                <span className="font-mono text-sm">
                                  {item.code}
                                </span>
                              </button>
                            ))
                          ) : (
                            <div className="py-4 text-center text-xs text-white/40">
                              {t("No results found")}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="w-px h-6 shrink-0 bg-white/15" />

                  {/* min-w-0 + flex-1 lets the phone input use remaining space */}

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t("Phone Number *")}
                    required
                    className="flex-1 min-w-0 w-full h-full bg-transparent text-white text-[15px] sm:text-[16px] font-medium outline-none placeholder:text-white/35"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* SEARCHABLE COUNTRY DROPDOWN */}

                <div ref={countryRef} className={`${fieldClass} relative`}>
                  <Globe2 size={19} className="shrink-0 text-[#ef4f25]/80" />

                  <button
                    type="button"
                    onClick={() => {
                      setCountryDropdownOpen((open) => !open);

                      setPhoneDropdownOpen(false);
                    }}
                    className="w-full h-full flex items-center justify-between text-[15px] sm:text-[16px] font-medium text-white/90 cursor-pointer select-none text-left"
                    aria-expanded={countryDropdownOpen}
                  >
                    <span
                      className={
                        formData.country
                          ? "text-[#f5f5f6]"
                          : "text-[#f5f5f6]/35"
                      }
                    >
                      {formData.country || t("Select Country *")}
                    </span>

                    <ChevronDown size={16} className="text-white/40 shrink-0" />
                  </button>

                  {countryDropdownOpen && (
                    <div className="absolute left-0 top-full mt-2 w-full rounded-xl border border-white/15 bg-[#141414] shadow-2xl z-50 overflow-hidden">
                      <div className="p-2 border-b border-white/10 flex items-center gap-2 bg-[#1a1a1a]">
                        <Search size={14} className="text-white/40" />

                        <input
                          type="text"
                          placeholder={t("Search country...")}
                          value={countrySearch}
                          onChange={(event) =>
                            setCountrySearch(event.target.value)
                          }
                          autoFocus
                          className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/40"
                        />

                        {countrySearch && (
                          <button
                            type="button"
                            onClick={() => setCountrySearch("")}
                            aria-label={t("Clear country search")}
                          >
                            <X size={14} className="text-white/40" />
                          </button>
                        )}
                      </div>

                      <div className="max-h-56 overflow-y-auto p-1 divide-y divide-white/5">
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,

                              country: "",

                              phoneCode: "+91",
                            }));

                            setCountryDropdownOpen(false);

                            setCountrySearch("");

                            setSubmitted(false);

                            setErrorMsg("");
                          }}
                          className="w-full text-left px-3 py-2 text-xs text-white/40 cursor-pointer hover:bg-white/5 rounded-lg"
                        >
                          {t("Select Country *")}
                        </button>

                        {filteredCountries.length > 0 ? (
                          filteredCountries.map((country) => (
                            <button
                              type="button"
                              key={country}
                              onClick={() => {
                                setFormData((prev) => ({
                                  ...prev,

                                  country,

                                  phoneCode:
                                    getPhoneCode(country) || prev.phoneCode,
                                }));

                                setCountryDropdownOpen(false);

                                setCountrySearch("");

                                setSubmitted(false);

                                setErrorMsg("");
                              }}
                              className={`w-full text-left px-3 py-2 text-xs cursor-pointer rounded-lg transition hover:bg-[#ef4f25]/20 ${
                                formData.country === country
                                  ? "bg-[#ef4f25]/15 text-[#ef4f25] font-semibold"
                                  : "text-white/80"
                              }`}
                            >
                              <span className="flex w-full items-center gap-2">
                                <FlagImage
                                  iso2={getCountryIso2(
                                    country,
                                    getPhoneCode(country),
                                  )}
                                  className="shrink-0 rounded-sm"
                                />
                                <span className="min-w-0 flex-1 truncate">
                                  {country}
                                </span>
                                <span className="shrink-0 font-mono text-white/45">
                                  {getPhoneCode(country) || ""}
                                </span>
                              </span>
                            </button>
                          ))
                        ) : (
                          <div className="py-4 text-center text-xs text-white/40">
                            {t("No results found")}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className={fieldClass}>
                  <Layers3 size={19} className="shrink-0 text-[#ef4f25]/80" />

                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full h-full bg-transparent text-white text-[15px] sm:text-[16px] font-medium outline-none cursor-pointer appearance-none [&>option]:bg-[#121212] [&>option]:text-white"
                  >
                    <option value="">{t("Select Project Type *")}</option>

                    <option value="Exhibition Stand Design & Fabrication">
                      {t("Exhibition Stand Design & Fabrication")}
                    </option>

                    <option value="Graphic Design & Brand Identity">
                      {t("Graphic Design & Brand Identity")}
                    </option>

                    <option value="Web, Social Media & Digital Branding">
                      {t("Web, Social Media & Digital Branding")}
                    </option>
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none shrink-0 text-white/40"
                  />
                </div>
              </div>

              <div className={`${fieldClass} !items-start !py-4`}>
                <MessageSquare
                  size={19}
                  className="mt-1 shrink-0 text-[#ef4f25]/80"
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("Tell us about your requirements, stall size, event date, or ideas...")}
                  rows={5}
                  maxLength={500}
                  className="w-full bg-transparent text-white text-[15px] sm:text-[16px] font-medium outline-none resize-none placeholder:text-white/35 leading-relaxed"
                />
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto min-h-[54px] px-10 rounded-full bg-[#ef4f25] text-white text-[16px] font-bold uppercase tracking-wide transition-all duration-300 hover:bg-[#d8431f] hover:shadow-[0_12px_35px_rgba(239,79,37,0.35)] active:scale-[0.98] disabled:opacity-50"
                >
                  <span>{loading ? t("Sending...") : t("Send Message")}</span>

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* REACH US CARDS */}

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24 isolation-auto bg-black">
        <div className="absolute inset-0">
          <img
            src={contactHero.src}
            alt={t("Contact Details Background")}
            className="h-full w-full object-cover object-center scale-105"
          />
        </div>

        <div className="absolute inset-0 bg-black/85" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/95" />

        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(239, 79, 37, 0.3) 1px, transparent 1px)",

            backgroundSize: "20px 20px",
          }}
        />

        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[250px] w-[250px] rounded-full bg-[#ef4f25]/15 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block rounded-full bg-[#ef4f25]/15 px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#ef4f25] border border-[#ef4f25]/30 shadow-[0_0_15px_rgba(239,79,37,0.2)] mb-3">
              {t("Contact Details")}
            </span>

            <h3 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#f5f5f6] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
              {t("Other Ways to Reach Us")}
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* OFFICE */}

            <div className="group relative p-6 sm:p-8 rounded-2xl bg-black/60 backdrop-blur-xl border border-[#ef4f25]/30 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25] hover:shadow-[0_15px_30px_rgba(239,79,37,0.2)]">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#ef4f25]/40 to-[#ef4f25]/10 border border-[#ef4f25]/50 text-[#ef4f25] mb-4 shadow-[0_0_12px_rgba(239,79,37,0.2)] transition-transform duration-300 group-hover:scale-110">
                <MapPin size={22} />
              </div>

              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#ef4f25]">
                {t("Office Address")}
              </p>

              <h4 className="text-[19px] sm:text-[20px] font-bold leading-tight text-white mt-1">
                {t("Head Office")}
              </h4>

              <p className="mt-2.5 text-[15px] sm:text-[16px] font-medium leading-relaxed text-white/70">
                {t("Ahmedabad, Gujarat, India")}
              </p>

              <a
                href="https\://www\.google.com/maps/search/?api=1&query=Ahmedabad%2C%20Gujarat%2C%20India"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-[#ef4f25] transition-all group-hover:translate-x-1"
              >
                <span>{t("Open in Maps")}</span>

                <ArrowRight size={14} />
              </a>
            </div>

            {/* CALL + WHATSAPP */}

            <div className="group relative p-6 sm:p-8 rounded-2xl bg-black/60 backdrop-blur-xl border border-[#ef4f25]/30 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25] hover:shadow-[0_15px_30px_rgba(239,79,37,0.2)]">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#ef4f25]/40 to-[#ef4f25]/10 border border-[#ef4f25]/50 text-[#ef4f25] mb-4 shadow-[0_0_12px_rgba(239,79,37,0.2)] transition-transform duration-300 group-hover:scale-110">
                <Phone size={22} />
              </div>

              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#ef4f25]">
                {t("Get In Touch")}
              </p>

              <h4 className="text-[19px] sm:text-[20px] font-bold leading-tight text-white mt-1">
                {t("Call & WhatsApp")}
              </h4>

              <div className="mt-2.5 space-y-1">
                <a
                  href="tel:+917011130408"
                  className="block text-[15px] sm:text-[16px] font-medium leading-relaxed text-white/80 hover:text-[#ef4f25] transition-colors"
                >
                  📞 +91 70111 30408
                </a>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="tel:+917011130408"
                  className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#ef4f25] transition-all hover:translate-x-0.5"
                >
                  <span>{t("Call Us")}</span>

                  <ArrowRight size={14} />
                </a>

                <span className="text-white/25">|</span>

                <a
                  href="https\://wa.me/917011130408"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] font-bold text-emerald-400 transition-all hover:translate-x-0.5"
                >
                  <MessageCircle size={14} />

                  <span>{t("WhatsApp")}</span>
                </a>
              </div>
            </div>

            {/* EMAIL */}

            <div className="group relative p-6 sm:p-8 rounded-2xl bg-black/60 backdrop-blur-xl border border-[#ef4f25]/30 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25] hover:shadow-[0_15px_30px_rgba(239,79,37,0.2)]">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#ef4f25]/40 to-[#ef4f25]/10 border border-[#ef4f25]/50 text-[#ef4f25] mb-4 shadow-[0_0_12px_rgba(239,79,37,0.2)] transition-transform duration-300 group-hover:scale-110">
                <Mail size={22} />
              </div>

              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#ef4f25]">
                {t("Email Support")}
              </p>

              <h4 className="text-[19px] sm:text-[20px] font-bold leading-tight text-white mt-1">
                {t("Drop a Mail")}
              </h4>

              <p className="mt-2.5 text-[15px] sm:text-[16px] font-medium leading-relaxed text-white/70">
                hello\@brandwakers.com
              </p>

              <a
                href="mailto:hello\@brandwakers.com"
                className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-[#ef4f25] transition-all group-hover:translate-x-1"
              >
                <span>{t("Send Email")}</span>

                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* SMALL FEATURE CARDS */}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            <div className="group relative p-5 sm:p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/50 hover:bg-[#ef4f25]/[0.05]">
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#ef4f25]/15 border border-[#ef4f25]/30 text-[#ef4f25] mb-4 transition-transform duration-300 group-hover:scale-110">
                <Zap size={20} />
              </div>

              <h5 className="text-[18px] font-bold leading-tight text-white">
                {t("Quick Response")}
              </h5>

              <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/60">
                {t("Fast communication for every enquiry.")}
              </p>
            </div>

            <div className="group relative p-5 sm:p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/50 hover:bg-[#ef4f25]/[0.05]">
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#ef4f25]/15 border border-[#ef4f25]/30 text-[#ef4f25] mb-4 transition-transform duration-300 group-hover:scale-110">
                <Headphones size={20} />
              </div>

              <h5 className="text-[18px] font-bold leading-tight text-white">
                {t("Expert Consultation")}
              </h5>

              <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/60">
                {t("Get guidance from our experienced team.")}
              </p>
            </div>
            <div className="group relative p-5 sm:p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/50 hover:bg-[#ef4f25]/[0.05]">
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#ef4f25]/15 border border-[#ef4f25]/30 text-[#ef4f25] mb-4 transition-transform duration-300 group-hover:scale-110">
                <Layers3 size={20} />
              </div>
              <h5 className="text-[18px] font-bold leading-tight text-white">
                {t("Custom Solutions")}
              </h5>
              <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/60">
                {t("Solutions designed around your brand.")}
              </p>
            </div>
            <div className="group relative p-5 sm:p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4f25]/50 hover:bg-[#ef4f25]/[0.05]">
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#ef4f25]/15 border border-[#ef4f25]/30 text-[#ef4f25] mb-4 transition-transform duration-300 group-hover:scale-110">
                <Handshake size={20} />
              </div>
              <h5 className="text-[18px] font-bold leading-tight text-white">
                {t("Trusted Partner")}
              </h5>
              <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/60">
                {t("Reliable exhibition & branding partner.")}
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
