"use client";
import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const testimonials = [
  {
    name: "Rajesh Sharma",
    company: "EV Motion Dynamics",
    role: "Marketing Head",
    feedback:
      "Brand Wakers handled our exhibition stall from concept to execution. The 3D design was impressive and the final stall looked exactly as planned.",
  },
  {
    name: "Ananya Verma",
    company: "BioPharma Health",
    role: "Business Development",
    feedback:
      "The team understood our requirements quickly and delivered a professional exhibition setup. Coordination and on-site execution were smooth.",
  },
  {
    name: "Vikram Mehta",
    company: "Apex Industrial Tools",
    role: "Director",
    feedback:
      "We were looking for a modern and functional stall that could handle product demonstrations and meetings. Brand Wakers delivered a solution that worked very well for us.",
  },
];

export default function Testimonials() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonials.length;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="
        relative
        overflow-hidden
        bg-black
        py-16
        sm:py-20
        lg:py-24
        2xl:py-28
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[280px] sm:h-[500px]
          w-full max-w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#ef4f25]/10
          blur-[160px]
        "
      />

      {/* Responsive Container optimized for mobile to 4K displays */}
      <div className="relative mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
        {/* ================= HEADING ================= */}

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#ef4f25]" />

            <p
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-[#ef4f25]
                sm:text-xs
                lg:text-sm
                2xl:text-[15px]
              "
            >
              {t("What Clients Say?")}
            </p>

            <span className="h-[2px] w-12 bg-[#ef4f25]" />
          </div>

          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Real Stories.")}{" "}
            <span className="text-[#ef4f25]">{t("Real Results.")}</span>
          </h2>

          <p
            className="
              mt-5
              text-[clamp(1rem,0.8vw+0.6rem,1.35rem)]
              font-medium
              leading-relaxed
              text-white/60
            "
          >
            {t("Trusted partnerships. Meaningful outcomes.")}
          </p>
        </div>

        {/* ================= CAROUSEL ================= */}

        <div
          className="
            relative
            mx-auto
            mt-12
            max-w-4xl
            sm:mt-16
          "
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label={t("Previous testimonial")}
            className="
              absolute
              -left-6
              top-[45%]
              z-20
              hidden
              h-12
              w-12
              2xl:h-14
              2xl:w-14
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/10
              text-white
              backdrop-blur-md
              transition-all
              duration-300
              hover:border-[#ef4f25]
              hover:bg-[#ef4f25]
              sm:flex
              lg:-left-20
            "
          >
            <ChevronLeft size={22} className="2xl:w-6 2xl:h-6" />
          </button>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label={t("Next testimonial")}
            className="
              absolute
              -right-6
              top-[45%]
              z-20
              hidden
              h-12
              w-12
              2xl:h-14
              2xl:w-14
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/10
              text-white
              backdrop-blur-md
              transition-all
              duration-300
              hover:border-[#ef4f25]
              hover:bg-[#ef4f25]
              sm:flex
              lg:-right-20
            "
          >
            <ChevronRight size={22} className="2xl:w-6 2xl:h-6" />
          </button>

          {/* ================= OUTER BOX ================= */}

          <div
            className="
              rounded-[32px]
              border
              border-white/10
              bg-[#1a1c1d]
              p-6
              shadow-[0_30px_80px_rgba(0,0,0,0.6)]
              backdrop-blur-sm
              sm:p-10
              2xl:p-12
            "
          >
            {/* ================= MAIN TESTIMONIAL CARD ================= */}

            <div
              className="
                rounded-[24px]
                border
                border-white/5
                bg-white
                p-6
                shadow-[0_15px_40px_rgba(0,0,0,0.15)]
                sm:p-8
                lg:p-10
                2xl:p-12
              "
            >
              {/* TOP */}
              <div className="flex items-start justify-between gap-5">
                {/* QUOTE */}
                <div
                  className="
                    flex
                    h-12
                    w-12
                    2xl:h-14
                    2xl:w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#ef4f25]/10
                    text-[#ef4f25]
                  "
                >
                  <Quote size={26} className="2xl:w-7 2xl:h-7" />
                </div>

                {/* STARS */}
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={18}
                      className="fill-[#f7b500] text-[#f7b500] 2xl:w-5 2xl:h-5"
                    />
                  ))}
                </div>
              </div>

              {/* FEEDBACK */}
              <div className="mt-8">
                <p
                  key={current}
                  className="
                    text-[clamp(1.15rem,0.6vw+0.9rem,1.5rem)]
                    font-medium
                    leading-relaxed
                    text-[#25313d]
                  "
                >
                  “                  {t(testimonial.feedback)}”
                </p>
              </div>

              {/* DIVIDER */}
              <div className="my-8 h-px bg-black/10" />

              {/* CLIENT */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4.5">
                  {/* INITIAL */}
                  <div
                    className="
                      flex
                      h-13
                      w-13
                      2xl:h-15
                      2xl:w-15
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#ef4f25]
                      text-[19px]
                      2xl:text-[22px]
                      font-bold
                      text-white
                      shadow-md
                      shadow-[#ef4f25]/25
                    "
                  >
                    {testimonial.name.charAt(0)}
                  </div>

                  {/* INFO */}
                  <div>
                    <h3
                      className="
                        text-[clamp(1.1rem,0.4vw+0.8rem,1.35rem)]
                        font-bold
                        leading-tight
                        text-[#1f2933]
                      "
                    >
                      {testimonial.name}
                    </h3>

                    <p
                      className="
                        mt-1
                        text-[clamp(0.9rem,0.3vw+0.6rem,1.05rem)]
                        font-medium
                        leading-6
                        text-[#68727d]
                      "
                    >
                      {t(testimonial.role)}
                    </p>

                    <p
                      className="
                        mt-0.5
                        text-[clamp(0.9rem,0.3vw+0.6rem,1.05rem)]
                        font-semibold
                        leading-6
                        text-[#ef4f25]
                      "
                    >
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* MOBILE ARROWS */}
                <div className="flex gap-2.5 self-end sm:hidden">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label={t("Previous testimonial")}
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-slate-200
                      bg-slate-50
                      text-slate-700
                      transition
                      hover:border-[#ef4f25]
                      hover:bg-[#ef4f25]
                      hover:text-white
                    "
                  >
                    <ChevronLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label={t("Next testimonial")}
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-slate-200
                      bg-slate-50
                      text-slate-700
                      transition
                      hover:border-[#ef4f25]
                      hover:bg-[#ef4f25]
                      hover:text-white
                    "
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </div>

            {/* ================= DOTS & COUNTER ================= */}

            <div className="mt-6 flex flex-col items-center gap-2.5">
              <div className="flex items-center justify-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    className={`
                      h-2
                      rounded-full
                      transition-all
                      duration-300
                      ${
                        current === index
                          ? "w-8 bg-[#ef4f25]"
                          : "w-2 bg-white/30"
                      }
                    `}
                  />
                ))}
              </div>

              <p className="text-[12px] font-medium tracking-wider text-white/50">
                {current + 1} / {total}
              </p>
            </div>
          </div>
        </div>

        {/* ================= CTA ================= */}

        <div className="mt-14 text-center sm:mt-16">
          <p className="text-[clamp(1rem,0.8vw+0.6rem,1.35rem)] font-medium leading-relaxed text-white/70">
            {t("Planning an exhibition project?")}
          </p>

          <a
            href="contact"
            className="
              mt-5
              inline-flex
              items-center
              justify-center
              rounded-2xl
              bg-[#ef4f25]
              px-8
              py-4
              text-[18px]
              2xl:text-[19px]
              font-bold
              leading-6
              text-white
              shadow-[0_10px_30px_rgba(239,79,37,0.35)]
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-white
              hover:text-[#3d3d3d]
            "
          >
            {t("Discuss Your Project")}
          </a>
        </div>
      </div>
    </section>
  );
}