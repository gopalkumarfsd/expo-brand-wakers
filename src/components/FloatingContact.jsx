"use client";
import React, { useState } from "react";
import { Mail, Phone, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

/* =========================================================
   WHATSAPP ICON
========================================================= */
function WhatsAppIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 3.15C8.9 3.15 3.15 8.9 3.15 16c0 2.28.6 4.4 1.64 6.25L3.05 29l6.83-1.69A12.8 12.8 0 0 0 16 28.85c7.1 0 12.85-5.75 12.85-12.85S23.1 3.15 16 3.15Z"
        fill="white"
      />
      <path
        d="M11.35 8.92c.34-.36.76-.42 1.12-.22l2.04 1.1c.4.22.57.69.4 1.12l-.72 1.71c-.11.27-.08.58.1.81.47.62 1.04 1.21 1.67 1.75.64.54 1.34 1.01 2.08 1.38.28.14.61.1.84-.12l1.39-1.29c.31-.29.79-.3 1.13-.03l1.68 1.34c.36.29.44.79.18 1.17-.42.63-1.04 1.35-1.81 1.65-1.03.4-2.65-.1-4.48-1.1-1.55-.85-3.05-2.05-4.3-3.37-1.25-1.32-2.28-2.76-2.83-4.02-.65-1.49-.74-2.84-.34-3.75.24-.55.76-1.08 1.25-1.52Z"
        fill="#25D366"
      />
    </svg>
  );
}

/* =========================================================
   PHONE + MAIL TOGGLE ICON (Image 2 jaisa)
========================================================= */
function PhoneMailIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Phone Handset */}
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      {/* Envelope */}
      <rect x="11" y="4" width="11" height="8" rx="1" />
      <path d="m11 4 5.5 4L22 4" />
    </svg>
  );
}

/* =========================================================
   FLOATING CONTACT (LEFT SIDE)
========================================================= */
export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const phone = "917011130408";
  const email = "hello@brandwakers.com";
  const whatsappText = encodeURIComponent(
    t("Hello Expo Brand Wakers, I would like to discuss a project with you.")
  );

  return (
    <div
      className="
        fixed
        left-6
        bottom-6
        z-[9800]
        sm:left-5
        sm:bottom-6
        lg:left-6
        lg:bottom-6
        2xl:left-8
        2xl:bottom-8
      "
    >
      <div
        className="
          relative
          h-[112px]
          w-[112px]
          sm:h-[116px]
          sm:w-[116px]
        "
      >
        {/* ===================================================
            CALL (Opens upwards-right)
        =================================================== */}
        <a
          href={`tel:+${phone}`}
          aria-label={t("Call Expo Brand Wakers")}
          className={`
            absolute
            left-0
            top-0
            flex
            h-[42px]
            w-[42px]
            items-center
            justify-center
            rounded-full
            bg-[#10B981]
            text-white
            shadow-[0_5px_16px_rgba(0,0,0,0.22)]
            transition-all
            duration-300
            ease-out
            hover:scale-105
            hover:shadow-[0_7px_20px_rgba(0,0,0,0.26)]
            sm:h-[44px]
            sm:w-[44px]
            ${
              open
                ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-2 scale-75 opacity-0"
            }
          `}
          style={{
            transitionDelay: open ? "40ms" : "0ms",
          }}
        >
          <Phone size={20} strokeWidth={2.5} />
        </a>

        {/* ===================================================
            EMAIL / GMAIL (Opens to the right side)
        =================================================== */}
        <a
          href={`mailto:${email}`}
          aria-label={t("Email Expo Brand Wakers")}
          className={`
            absolute
            left-[50px]
            top-[21px]
            flex
            h-[42px]
            w-[42px]
            items-center
            justify-center
            rounded-full
            bg-[#ef4f25]
            text-white
            shadow-[0_5px_16px_rgba(0,0,0,0.22)]
            transition-all
            duration-300
            ease-out
            hover:scale-105
            hover:shadow-[0_7px_20px_rgba(0,0,0,0.26)]
            sm:h-[44px]
            sm:w-[44px]
            ${
              open
                ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-x-2 translate-y-2 scale-75 opacity-0"
            }
          `}
          style={{
            transitionDelay: open ? "80ms" : "0ms",
          }}
        >
          <Mail size={20} strokeWidth={2.35} />
        </a>

        {/* ===================================================
            WHATSAPP (Opens to the far right side)
        =================================================== */}
        <a
          href={`https://wa.me/${phone}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("WhatsApp Expo Brand Wakers")}
          className={`
            absolute
            right-0
            bottom-0
            flex
            h-[42px]
            w-[42px]
            items-center
            justify-center
            rounded-full
            bg-[#25D366]
            text-white
            shadow-[0_5px_16px_rgba(0,0,0,0.22)]
            transition-all
            duration-300
            ease-out
            hover:scale-105
            hover:shadow-[0_7px_20px_rgba(0,0,0,0.26)]
            sm:h-[44px]
            sm:w-[44px]
            ${
              open
                ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-x-1 translate-y-2 scale-75 opacity-0"
            }
          `}
          style={{
            transitionDelay: open ? "120ms" : "0ms",
          }}
        >
          <WhatsAppIcon size={22} />
        </a>

        {/* ===================================================
            MAIN TOGGLE BUTTON (Left Corner)
        =================================================== */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close contact options" : "Open contact options"}
          aria-expanded={open}
          className="
            absolute
            bottom-0
            left-0
            flex
            h-[50px]
            w-[50px]
            items-center
            justify-center
            rounded-full
            bg-[#ef4f25]
            text-white
            shadow-[0_7px_20px_rgba(0,0,0,0.26)]
            transition-all
            duration-300
            ease-out
            hover:scale-105
            hover:bg-[#d8431f]
            hover:shadow-[0_9px_24px_rgba(0,0,0,0.30)]
            active:scale-95
            sm:h-[52px]
            sm:w-[52px]
          "
        >
          <span
            className="
              flex
              items-center
              justify-center
              transition-transform
              duration-300
              ease-in-out
            "
          >
            {open ? (
              <X size={24} strokeWidth={2.5} />
            ) : (
              <PhoneMailIcon size={24} />
            )}
          </span>
        </button>
      </div>
    </div>
  );
}