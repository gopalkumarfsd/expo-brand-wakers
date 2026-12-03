"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Award,
  BriefcaseBusiness,
  Users,
  Trophy,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const stats = [
  {
    number: 10,
    suffix: "+",
    label: "Years Experience",
    icon: Award,
  },
  {
    number: 500,
    suffix: "+",
    label: "Projects Delivered",
    icon: BriefcaseBusiness,
  },
  {
    number: 400,
    suffix: "+",
    label: "Happy Clients",
    icon: Users,
  },
  {
    number: 50,
    suffix: "+",
    label: "Awards & Excellence",
    icon: Trophy,
  },
];

// Counter Hook for 0 to target animation
function Counter({ end, suffix }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000; // 2 seconds animation duration
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function Stats() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-black py-12 sm:py-14 lg:py-16 2xl:py-20 border-y border-white/10">
      {/* Subtle orange glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-full max-w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef4f25]/10 blur-[120px]" />

      {/* Responsive Container optimized for mobile to 4K displays */}
      <div className="relative mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`group relative flex items-center gap-5 p-6 sm:p-7 lg:p-8 2xl:p-10 transition-colors duration-300 ${
                  index < 3
                    ? "lg:border-r lg:border-white/10"
                    : ""
                } border-b sm:border-b-0 ${
                  index < 2 ? "sm:border-b sm:border-white/10 lg:border-b-0" : ""
                } ${
                  index % 2 === 0
                    ? "sm:border-r sm:border-white/10 lg:border-r"
                    : ""
                }`}
              >
                {/* Icon */}
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 2xl:h-16 2xl:w-16 shrink-0 items-center justify-center rounded-2xl bg-[#ef4f25]/10 text-[#ef4f25] border border-[#ef4f25]/30 shadow-lg shadow-[#ef4f25]/10 transition-all duration-300 group-hover:bg-[#ef4f25] group-hover:text-white group-hover:scale-105">
                  <Icon
                    size={24}
                    strokeWidth={1.8}
                    className="2xl:w-7 2xl:h-7"
                  />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  {/* Fluid Theme Numbers with Count Animation */}
                  <p className="text-[clamp(2.2rem,3vw+1rem,3.25rem)] font-extrabold leading-none tracking-[-0.03em] text-[#ef4f25]">
                    <Counter end={stat.number} suffix={stat.suffix} />
                  </p>

                  <p className="mt-2 text-[clamp(0.85rem,0.3vw+0.6rem,1rem)] font-semibold tracking-[0.08em] text-white/70 whitespace-nowrap">
                    {t(stat.label)}
                  </p>
                </div>

                {/* Bottom Accent Line */}
                <span className="absolute bottom-0 left-6 h-[2px] w-6 bg-[#ef4f25] transition-all duration-300 group-hover:w-12 sm:left-7 lg:left-8 2xl:left-10" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Stats;