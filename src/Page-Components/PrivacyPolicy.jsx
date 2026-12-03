"use client";
import React, { useEffect, useState } from "react";
import Link from "../components/NextLink.jsx";
import {
  ShieldCheck,
  Lock,
  Eye,
  FileText,
  Mail,
  ArrowLeft,
  Database,
  Share2,
  Cookie,
  UserCheck,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    icon: FileText,
    paragraphs: [
      "Welcome to Expo Brand Wakers. We respect your privacy and are committed to handling personal information responsibly when you visit our website, contact our team, or enquire about our exhibition stand design and related services.",
      "This policy explains what information you may provide to us, how we may use it, and the choices available to you. It should be read alongside any relevant project agreement or service terms.",
    ],
  },
  {
    id: "information",
    title: "Information We Collect",
    icon: Database,
    paragraphs: [
      "The information we collect depends on how you interact with our website and services. It may include:",
    ],
    bullets: [
      [
        "Contact information", 
        "Name, email address, telephone number, company name, and other details you submit through enquiry or subscription forms.",
      ],
      [
        "Project information",
        "Exhibition name, stall dimensions, design requirements, budget information, project timelines, and other details you choose to share.",
      ],
      [
        "Technical information",
        "Browser type, device information, approximate usage data, and diagnostic information that may be collected through website technologies or server logs.",
      ],
      [
        "Communications",
        "Messages, feedback, and correspondence you send to our team.",
      ],
    ],
  },
  {
    id: "usage",
    title: "How We Use Your Information",
    icon: Eye,
    paragraphs: ["We may use the information you provide to:"],
    bullets: [
      [
        "Respond to enquiries",
        "Understand your requirements and contact you about requested services.",
      ],
      [
        "Deliver our services",
        "Prepare proposals, discuss concepts, coordinate projects, and communicate relevant updates.",
      ],
      [
        "Improve our website",
        "Understand website performance, troubleshoot technical issues, and improve user experience.",
      ],
      [
        "Send relevant communications",
        "Provide updates or promotional information where appropriate and permitted by applicable law. You can ask us to stop promotional messages.",
      ],
      [
        "Protect our business",
        "Prevent misuse, address security concerns, and meet applicable legal obligations.",
      ],
    ],
  },
  {
    id: "sharing",
    title: "Sharing & Disclosure",
    icon: Share2,
    paragraphs: [
      "We do not treat the personal information you provide as information for public distribution. We may share relevant information only when reasonably necessary, such as with trusted service providers who help operate our website or deliver requested services, when required by law, or to protect our legitimate rights and security.",
      "Where third parties process information on our behalf, their handling of that information may also be governed by their own privacy terms. We do not claim that information transmitted over the internet is completely risk-free.",
    ],
  },
  {
    id: "security",
    title: "Data Security & Retention",
    icon: Lock,    
    paragraphs: [  
      "We take reasonable technical and organizational measures intended to protect personal information against unauthorized access, loss, misuse, alteration, or disclosure.",
      "We retain information for as long as reasonably necessary to respond to enquiries, manage projects, maintain relevant records, resolve disputes, and comply with legal obligations. Retention periods may vary depending on the type of information and the circumstances.",
    ], 
  },  
  {
    id: "cookies",
    title: "Cookies & Website Technologies",
    icon: Cookie,
    paragraphs: [
      "Our website or its service providers may use cookies or similar technologies to support essential website functions, understand usage, and improve performance where applicable.",
      "You can manage cookies through your browser settings. Disabling certain cookies may affect some website features. We do not claim to use a particular analytics or advertising tool unless it is actually implemented on our website.",
    ],
  },
  {
    id: "rights", 
    title: "Your Choices & Requests",
    icon: UserCheck,
    paragraphs: [
      "You may contact us to request access to, correction of, or deletion of personal information you have provided, subject to applicable law and legitimate record-retention requirements.",
      "You may also ask us to stop sending promotional communications. We may need to verify your identity or request additional information before acting on certain requests.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy", 
    icon: ShieldCheck,
    paragraphs: [
      "Our website and services are intended for business and professional audiences, not for children. If you believe a child has provided personal information to us, please contact our team so that we can review the matter and take appropriate action.",
    ],
  },
  {
    id: "updates",
    title: "Changes to This Policy",
    icon: RefreshCw,
    paragraphs: [
      "We may update this Privacy Policy when our services, website practices, or legal requirements change. Any revised version will be published on this page with an updated revision date.",
      "We encourage you to review this page periodically so that you remain informed about our privacy practices.",
    ],
  },
];

export default function PrivacyPolicy() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState("introduction");
  useEffect(() => {
    const sectionIds = [...sections.map((item) => item.id), "contact"];
    let frame = null;

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.32;
      let currentId = sectionIds[0];

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) {
          currentId = id;
        }
      }

       
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        currentId = sectionIds[sectionIds.length - 1];
      }

      setActiveSection((previous) =>
        previous === currentId ? previous : currentId,
      );
    };

    const handleScroll = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="min-h-screen bg-black py-12 font-sans text-gray-300 antialiased selection:bg-[#ef4f25] selection:text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-gray-300 transition hover:border-[#ef4f25]/50 hover:text-white"
        >
          <ArrowLeft size={17} />
          {t("Back to Home")}
        </Link>

        <header className="relative mb-12 overflow-hidden rounded-3xl border border-white/10 bg-[#101010] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#ef4f25]/10 blur-3xl" />

          <div className="relative max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ef4f25]/25 bg-[#ef4f25]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ef4f25]">
              <ShieldCheck size={15} />
              {t("Legal & Privacy")}
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
              {t("Privacy, Handled")}
              <span className="block text-[#ef4f25]">{t("With Care.")}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              {t("Your trust matters to us. Learn how Expo Brand Wakers may collect, use, protect, and manage information when you interact with our website and services.")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-gray-400">
              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                {t("Last updated: October 5, 2026")}
              </span>
              {/* <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                9 sections
              </span> */}
            </div>
          </div>
        </header>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
          <aside className="rounded-2xl border border-[#ef4f25]/15 bg-[#0d0d0d] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.22)] lg:sticky lg:top-8">
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
              {t("On this page")}
            </p>

            <nav aria-label={t("Privacy policy sections")} className="space-y-1">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById(section.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    window.history.replaceState(null, "", `#${section.id}`);
                    setActiveSection(section.id);
                  }}
                  className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-300 ease-out ${
                    activeSection === section.id
                      ? "translate-x-0.5 bg-[#ef4f25]/[0.16] font-semibold text-[#ff704f] shadow-[inset_3px_0_0_0_#ef4f25] ring-1 ring-inset ring-[#ef4f25]/35"
                      : "text-gray-400 hover:translate-x-0.5 hover:bg-[#ef4f25]/[0.07] hover:text-[#ff9a82]"
                  }`}
                >
                  <span>{t(section.title)}</span>
                  <ChevronRight
                    size={15}
                    className="shrink-0 text-gray-600 transition group-hover:translate-x-0.5 group-hover:text-[#ef4f25]"
                  />
                </a>
              ))}
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  window.history.replaceState(null, "", "#contact");
                  setActiveSection("contact");
                }}
                className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-300 ease-out ${
                  activeSection === "contact"
                    ? "translate-x-0.5 bg-[#ef4f25]/[0.16] font-semibold text-[#ff704f] shadow-[inset_3px_0_0_0_#ef4f25] ring-1 ring-inset ring-[#ef4f25]/35"
                    : "text-gray-400 hover:translate-x-0.5 hover:bg-[#ef4f25]/[0.07] hover:text-[#ff9a82]"
                }`}
              >
                <span>{t("Contact us")}</span>
                <ChevronRight
                  size={15}
                  className="text-gray-600 group-hover:text-[#ef4f25]"
                />
              </a>
            </nav>
          </aside>

          <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#101010]">
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-8 p-6 sm:p-9 lg:p-10 ${
                    index !== sections.length - 1
                      ? "border-b border-white/[0.08]"
                      : ""
                  }`}
                >
                  <div className="mb-5 flex items-start gap-4 sm:gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#ef4f25]/20 bg-[#ef4f25]/10 text-[#ef4f25] sm:h-14 sm:w-14">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 pt-1">
                      <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                        {t(section.title)}
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm leading-7 text-gray-400 sm:pl-[4.5rem] sm:text-base sm:leading-8">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{t(paragraph)}</p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-4 pt-1">
                        {section.bullets.map(([title, description]) => (
                          <li key={title} className="flex items-start gap-3">
                            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef4f25]" />
                            <p>
                              <strong className="font-semibold text-gray-200">
                                {t(title)}:
                              </strong>{" "}
                              {t(description)}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              );
            })}

            <section
              id="contact"
              className="scroll-mt-8 border-t border-white/10 bg-white/[0.02] p-6 sm:p-9 lg:p-10"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ef4f25] text-white sm:h-14 sm:w-14">
                  <Mail size={23} />
                </div>
                <div className="min-w-0">
                  <p className="mb-1 text-xs font-bold tracking-[0.18em] text-[#ef4f25]">
                    {t("GET IN TOUCH")}
                  </p>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    {t("Questions about your privacy?")}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                    {t("For questions or requests relating to this policy, contact our team using the email below.")}
                  </p>

                  <a
                    href="mailto:hello@brandwakers.com"    
                    className="mt-5 inline-flex max-w-full items-center gap-2 rounded-xl bg-[#ef4f25] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#d8431f] sm:text-base"
                  >
                    <Mail size={17} /> 
                    <span className="break-all">hello@brandwakers.com</span>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>

        <footer className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t("Expo Brand Wakers. All rights reserved.")}
          </p>
          <Link
            to="/"
            className="w-fit font-medium text-gray-400 transition hover:text-[#ef4f25]"
          >
            {t("Return to website")} →
          </Link>
        </footer>
      </div>
    </main>
  );
}
