"use client";
import { ArrowRight } from "lucide-react";
import Link from "./NextLink.jsx";
import { useLanguage } from "../i18n/LanguageProvider";

function ContactCTA() {
  const { t } = useLanguage();

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#0a0a0a]
        py-16
        sm:py-20
        lg:py-24
        2xl:py-28
        text-white
      "
    >
      {/* ==================================================
          BACKGROUND DOT PATTERN
      ================================================== */}

      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(#ef4f25_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/30 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* ==================================================
          SOFT ORANGE GLOW
      ================================================== */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef4f25]/10 blur-[120px]" />

      {/* ==================================================
          CONTENT (Responsive container matching global design)
      ================================================== */}

      <div className="relative z-10 mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
        {/* ==================================================
            LABEL
        ================================================== */}

        <div className="mb-4 flex items-center justify-center gap-3 sm:mb-5">
          <span className="h-[2px] w-12 bg-[#ef4f25]" />

          <span
            className="
              whitespace-nowrap
              text-[11px]
              font-bold
              uppercase
              tracking-[0.2em]
              text-[#ef4f25]
              sm:text-xs
              lg:text-sm
            "
          >
            {t("Get In Touch")}
          </span>

          <span className="h-[2px] w-12 bg-[#ef4f25]" />
        </div>

        {/* ==================================================
            HEADING
        ================================================== */}

        <h2 className="mx-auto max-w-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
          {t("Let’s Build")}{" "}
          <span className="text-[#ef4f25]">
            {t("Extraordinary")}
          </span>{" "}
          {t("Together.")}
        </h2>

        {/* ==================================================
            SUBTITLE
        ================================================== */}

        <p
          className="
            mx-auto
            mt-4
            max-w-2xl
            text-[clamp(1rem,0.8vw+0.6rem,1.35rem)]
            font-medium
            leading-relaxed
            text-white/65
            sm:mt-5
          "
        >
          {t("Have a project in mind? Share your requirements and our team will get back to you shortly.")}
        </p>

        {/* ==================================================
            CTA BUTTON
        ================================================== */}

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            to="/contact"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="
              group
              inline-flex
              items-center
              gap-4
              rounded-full
              bg-[#ef4f25]
              py-2.5
              pl-7
              pr-2.5
              text-[16px]
              font-bold
              uppercase
              leading-5
              tracking-[0.06em]
              text-white
              shadow-[0_12px_35px_rgba(239,79,37,0.25)]
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-[#d8431f]
              hover:shadow-[0_18px_45px_rgba(239,79,37,0.35)]
              active:translate-y-0
              sm:text-[17px]
            "
          >
            <span>{t("Speak With Our Team")}</span>

            <span
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-white
                text-[#ef4f25]
                transition-all
                duration-300
                group-hover:translate-x-0.5
                group-hover:rotate-[-45deg]
              "
            >
              <ArrowRight
                size={18}
                strokeWidth={2.5}
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ContactCTA;