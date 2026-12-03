import {
  Search,
  Lightbulb,
  PenTool,
  RefreshCw,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategize",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Design",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Refine",
    icon: RefreshCw,
  },
  {
    number: "05",
    title: "Deliver",
    icon: CheckCircle2,
  },
  {
    number: "06",
    title: "Grow",
    icon: TrendingUp,
  },
];

function Process() {
  const { t } = useLanguage();
  return (
    <section
      id="process"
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
      {/* Orange Glow */}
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
        {/* ========================================
            HEADING
        ======================================== */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#ef4f25]" />

            <p
              className="
                whitespace-nowrap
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
              {t("How We Work")}
            </p>

            <span className="h-[2px] w-12 bg-[#ef4f25]" />
          </div>

          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("From Idea to")}{" "}
            <span className="text-[#ef4f25]">
              {t("Impact.")}
            </span>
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
            {t("From first brief to final delivery.")}
          </p>
        </div>

        {/* ========================================
            PROCESS STEPS
        ======================================== */}
        <div className="mt-14 sm:mt-16 lg:mt-20 2xl:mt-24">
          <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-3 sm:gap-y-16 lg:grid-cols-6 lg:gap-y-0 lg:gap-x-4 2xl:gap-x-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* White Bold Arrow */}
                  {index < processSteps.length - 1 && (
                    <div className="absolute left-[calc(50%+48px)] top-9 hidden w-[calc(100%-96px)] items-center lg:flex 2xl:left-[calc(50%+54px)] 2xl:w-[calc(100%-108px)]">
                      <div className="h-[3px] 2xl:h-[4px] flex-1 rounded-full bg-white/90" />

                      <ArrowRight
                        size={26}
                        strokeWidth={3.5}
                        className="shrink-0 text-white 2xl:w-8 2xl:h-8"
                      />
                    </div>
                  )}

                  {/* Orange Icon */}
                  <div
                    className="
                      relative
                      z-10
                      flex
                      h-18
                      w-18
                      2xl:h-22
                      2xl:w-22
                      items-center
                      justify-center
                      rounded-full
                      bg-[#ef4f25]
                      text-white
                      shadow-[0_10px_25px_rgba(239,79,37,0.35)]
                      transition-transform
                      duration-300
                      hover:scale-110
                      sm:h-20
                      sm:w-20
                    "
                  >
                    <Icon
                      size={32}
                      strokeWidth={1.8}
                      className="2xl:w-9 2xl:h-9"
                    />
                  </div>

                  {/* Number */}
                  <p
                    className="
                      mt-5
                      text-[12px]
                      2xl:text-[14px]
                      font-bold
                      tracking-[0.2em]
                      text-[#ef4f25]
                      sm:text-xs
                    "
                  >
                    {step.number}
                  </p>

                  {/* Step Title */}
                  <h3
                    className="
                      mt-2
                      text-[clamp(1.2rem,0.8vw+0.9rem,1.6rem)]
                      font-bold
                      leading-tight
                      tracking-[-0.02em]
                      text-white
                    "
                  >
                    {t(step.title)}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;