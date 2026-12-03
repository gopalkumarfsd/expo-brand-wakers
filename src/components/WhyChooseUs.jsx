"use client";
import {
  Globe2,
  Lightbulb,
  Workflow,
  Layers3,
  Clock3,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const reasons = [
  {
    icon: Globe2,
    title: "Global Expertise",
    description: "International experience across markets.",
  },
  {
    icon: Lightbulb,
    title: "Creative Solutions",
    description: "Ideas designed around your brand.",
  },
  {
    icon: Workflow,
    title: "End-to-End Execution",
    description: "From concept to final delivery.",
  },
  {
    icon: Layers3,
    title: "One Creative Partner",
    description: "Design, branding and digital under one roof.",
  },
  {
    icon: Clock3,
    title: "Reliable Delivery",
    description: "Clear, coordinated and on-time execution.",
  },
];

function WhyChooseUs() {
  const { t } = useLanguage();
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#f5f5f6] py-16 sm:py-20 lg:py-24 2xl:py-28"
    >
      {/* Background Subtle Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef4f25]/5 blur-[140px]" />

      {/* Expanded container optimized for mobile to 4K displays */}
      <div className="relative mx-auto max-w-[1700px] px-[clamp(1.25rem,5vw,6rem)]">
        
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#ef4f25]" />

            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25] sm:text-xs lg:text-sm">
              {t("Why Choose Us?")}
            </p>

            <span className="h-[2px] w-12 bg-[#ef4f25]" />
          </div>

          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("More Than a Service Provider.")}{" "} 
            <span className="block sm:inline text-[#ef4f25]">  
              {t("Your Creative Partner.")} 
            </span>
          </h2>
        </div>

        {/* 5 Cards in a Single Row on Desktop (lg:grid-cols-5) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 2xl:gap-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div 
                key={reason.title}     
                className="group relative flex flex-col items-center rounded-2xl border border-neutral-200/80 bg-white p-5 text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-2 hover:border-[#ef4f25]/40 hover:shadow-[0_20px_45px_rgba(239,79,37,0.08)] sm:p-6 xl:p-7"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 xl:h-14 xl:w-14 items-center justify-center rounded-xl bg-[#ef4f25]/10 border border-[#ef4f25]/20 transition-all duration-300 group-hover:bg-[#ef4f25] group-hover:shadow-lg group-hover:shadow-[#ef4f25]/25">
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    className="text-[#ef4f25] transition-colors duration-300 group-hover:text-white"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-4 text-[clamp(1.1rem,0.4vw+0.8rem,1.3rem)] font-bold leading-tight tracking-[-0.02em] text-[#3d3d3d] transition-colors duration-300 group-hover:text-[#ef4f25]">
                  {t(reason.title)}
                </h3>

                {/* Animated Bold Line Under Title */}
                <div className="mt-3 h-[2.5px] w-8 rounded-full bg-[#ef4f25]/30 transition-all duration-300 group-hover:w-12 group-hover:bg-[#ef4f25]" />

                {/* Description */}
                <p className="mt-3 text-[clamp(0.9rem,0.3vw+0.6rem,1rem)] font-medium leading-relaxed text-[#3d3d3d]/70">
                  {t(reason.description)}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;