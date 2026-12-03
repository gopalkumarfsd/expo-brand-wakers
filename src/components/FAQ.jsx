"use client";
import { useState } from "react";
import { Plus, Minus, ChevronRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const faqs = [
  {
    id: 1,
    question: "What exhibition services do you offer?",
    answer:
      "We provide end-to-end exhibition services including 3D stand design, custom fabrication, modular exhibition stands, graphics production, AV integration, and complete show management.",
  },
  {
    id: 2,
    question: "Can you customize a stand as per our brand guidelines?",
    answer:
      "Yes, absolutely. Every stand is tailor-made according to your brand colors, typography, marketing objectives, and specific space guidelines.",
  },
  {
    id: 3,
    question: "Do you work across Europe and other countries?",
    answer:
      "Yes, we have an extensive global network covering major exhibition venues across Europe, USA, UAE, India, UK, and APAC regions.",
  },
  {
    id: 4,
    question: "Do you offer 3D design and visualizations?",
    answer:
      "Yes. Before production, we provide detailed 3D photorealistic renders, walkthrough videos, and structural drawings for your review and approval.",
  },
  {
    id: 5,
    question: "Can you handle design, fabrication and installation?",
    answer:
      "Yes, we handle the entire lifecycle: concept design, factory fabrication, logistics, on-site setup, installation, and dismantling post-event.",
  },
  {
    id: 6,
    question: "What information do you need to provide a quotation?",
    answer:
      "We need your floor plan/booth size, open sides, budget, event name/city, design requirements, and brand guidelines.",
  },
  {
    id: 7,
    question: "How early should we start planning a project?",
    answer:
      "We recommend starting 6 to 8 weeks before the event for smooth design iterations, venue approvals, and cost optimization.",
  },
  {
    id: 8,
    question: "Can you manage multiple exhibitions in different cities?",
    answer:
      "Yes, our global infrastructure allows us to execute re-usable modular stands or simultaneous custom setups across multiple international cities.",
  },
  {
    id: 9,
    question: "Do you provide on-site support during the event?",
    answer:
      "Yes. Our project manager and technical team remain available on-site throughout the exhibition duration to assist with any immediate needs.",
  },
  {
    id: 10,
    question: "What happens after the exhibition is over?",
    answer:
      "We manage complete booth dismantling, graphics packing, recycling, or safe storage of reusable booth elements in our local warehouses.",
  },
];

function FAQ() {
  const { t } = useLanguage();
  const [active, setActive] = useState(null);

  const toggleFAQ = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="bg-[#f5f5f6] py-16 sm:py-20 lg:py-24 2xl:py-28 text-white"
    >
      {/* Responsive Container optimized for mobile to 4K displays */}
      <div className="mx-auto max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)]">
        {/* ========================================
            HEADER
        ======================================== */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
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
                2xl:text-[15px]
              "
            >
              {t("FAQs")}
            </span>

            <span className="h-[2px] w-12 bg-[#ef4f25]" />
          </div>

          <h2 className="font-bold leading-[1.05] tracking-[-0.04em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Your Questions.")}{" "}
            <span className="text-[#ef4f25]">
              {t("Our Answers.")}
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              text-[clamp(1rem,0.8vw+0.6rem,1.35rem)]
              font-medium
              leading-relaxed
              text-[#3d3d3d]/75
            "
          >
            {t("Find answers to the most common questions about our exhibition services, process and global support.")}
          </p>
        </div>

        {/* ========================================
            FAQ GRID
        ======================================== */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 2xl:gap-6">
          {faqs.map((faq) => {
            const isOpen = active === faq.id;

            return (
              <div
                key={faq.id}
                className="
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/5
                  bg-[#141414]
                  transition-all
                  duration-300
                  hover:bg-[#1a1a1a]
                  hover:border-[#ef4f25]/20
                "
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="
                    flex
                    w-full
                    cursor-pointer
                    items-center
                    justify-between
                    gap-4
                    p-5
                    text-left
                    focus:outline-none
                    sm:p-6
                  "
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    {/* Orange Circular Icon */}
                    <span
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#ef4f25]
                        text-white
                        shadow-md
                        transition-transform
                        duration-300
                      "
                    >
                      {isOpen ? (
                        <Minus size={18} strokeWidth={2.4} />
                      ) : (
                        <Plus size={18} strokeWidth={2.4} />
                      )}
                    </span>

                    <span
                      className="
                        text-[clamp(1.05rem,0.4vw+0.85rem,1.25rem)]
                        font-bold
                        leading-tight
                        tracking-[-0.01em]
                        text-white
                      "
                    >
                      {t(faq.question)}
                    </span>
                  </div>

                  {/* Right Chevron */}
                  <ChevronRight
                    size={19}
                    strokeWidth={2}
                    className={`
                      shrink-0
                      text-gray-500
                      transition-all
                      duration-300
                      ${
                        isOpen
                          ? "rotate-90 text-[#ef4f25]"
                          : ""
                      }
                    `}
                  />
                </button>

                {/* Answer */}
                <div
                  className={`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 px-6 pb-6 pt-1"
                        : "grid-rows-[0fr] opacity-0 px-6 pb-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <p
                      className="
                        border-l-2
                        border-[#ef4f25]/50
                        pl-[42px]
                        text-[clamp(0.95rem,0.3vw+0.75rem,1.1rem)]
                        font-medium
                        leading-relaxed
                        text-gray-300
                      "
                    >
                      {t(faq.answer)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;