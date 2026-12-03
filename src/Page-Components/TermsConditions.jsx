"use client";
import React, { useEffect, useState } from "react";
import Link from "../components/NextLink.jsx";
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Handshake,
  ClipboardCheck,
  Palette,
  CalendarClock,
  CreditCard,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  Copyright,
  Mail,
  Scale,
  BriefcaseBusiness,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";

const terms = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    icon: Handshake,
    paragraphs: [ 
      "Welcome to Expo Brand Wakers. These Terms & Conditions govern your access to and use of our website, communications, and exhibition stand design and related services.",
      "By browsing our website, submitting an enquiry, or engaging our services, you acknowledge that you have read and understood these terms. If you do not agree with them, please discontinue use of the website.",
      "Any project-specific proposal, quotation, or signed agreement may contain additional terms. Where applicable, those agreed terms will govern the relevant project.",
    ],
  },
  {
    id: "services",
    title: "Our Services",
    icon: BriefcaseBusiness,
    paragraphs: [
      "Expo Brand Wakers provides exhibition stand design and related services. Depending on the agreed project scope, these may include creative concepts, 3D visualisations, space planning, design development, fabrication coordination, and related project support.",
      "The exact deliverables, timelines, pricing, and responsibilities will be determined by the proposal or agreement accepted for your project.",
      "Submitting an enquiry does not automatically create a contract or guarantee that a particular service, date, or exhibition space can be accommodated.",
    ],
  },
  {
    id: "client",
    title: "Client Responsibilities",
    icon: ClipboardCheck,
    paragraphs: [
      "To help us deliver your project effectively, you agree to provide accurate information, timely feedback, and the materials reasonably required for the agreed work.",
    ],
    bullets: [
      "Provide correct company, event, venue, stall-size, and project information.",
      "Ensure that you have permission to share any logos, images, brand assets, plans, or other materials supplied to us.",
      "Review concepts, drawings, specifications, and proposals carefully before approving them.",
      "Provide decisions, approvals, and required information within agreed timelines.",
      "Inform us promptly of changes to project requirements, exhibition rules, or important deadlines.",
    ],
    ending:
      "Delays in receiving information, approvals, or materials may affect project schedules and delivery dates. Any resulting changes will be discussed with you.",
  },
  {
    id: "design",
    title: "Design Approval & Changes",
    icon: Palette,
    paragraphs: [
      "Design concepts, 3D renders, layouts, and visual presentations are prepared using the requirements and information available at the time of creation. Final execution may vary due to approved specifications, venue restrictions, material availability, technical requirements, or other practical considerations.",
      "You are responsible for reviewing and approving designs, dimensions, brand elements, and other project details before final production or implementation.",
      "Changes requested after approval may require additional time, revised pricing, or a change to the agreed scope. We will communicate material changes for approval where appropriate.",
    ],
    bullets: [
      "A concept or visualisation is not a guarantee that every detail will appear identical in the final physical build.",
      "Material samples, lighting, screen settings, and real-world conditions may affect colours and finishes.",
      "Additional revisions or work outside the agreed scope may be quoted separately.",
    ],
  },
  {
    id: "timelines",
    title: "Timelines & Project Delivery",
    icon: CalendarClock,
    paragraphs: [
      "Project schedules depend on the agreed scope, timely client approvals, availability of materials, venue access, event deadlines, and any third-party requirements.",
      "We will make reasonable efforts to meet agreed timelines. However, dates may need to change because of circumstances outside our reasonable control, including venue restrictions, supplier delays, transport disruptions, regulatory requirements, or unexpected events.",
      "If a delay or significant change is identified, we will aim to communicate relevant updates and discuss practical next steps.",
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Payments",
    icon: CreditCard,
    paragraphs: [
      "Pricing, payment schedules, taxes, inclusions, exclusions, and any applicable additional charges will be set out in the relevant quotation, invoice, or project agreement.",
      "Unless otherwise agreed in writing, work may be scheduled or commenced after the required proposal acceptance, advance payment, or other agreed formalities have been completed.",
    ],
    bullets: [ 
      "Review quotations carefully to understand the included services and deliverables.",
      "Payments must be made according to the agreed payment schedule.",
      "Additional work, scope changes, or third-party costs may incur additional charges where agreed or otherwise permitted by the applicable agreement and law.",
      "Any refund, cancellation charge, or payment adjustment will be handled according to the applicable written agreement and relevant law.",
    ],
    ending:
      "If you have a question about an invoice or payment, contact our team promptly so that it can be reviewed.",
  },
  {
    id: "cancellations",
    title: "Cancellations & Amendments",
    icon: RefreshCw,
    paragraphs: [
      "If you need to cancel, postpone, or materially change a project, please notify us in writing as soon as possible.",
      "The financial and practical consequences of a cancellation or change may depend on the stage of the project, work already completed, materials ordered, third-party commitments, and the terms agreed for that project.",
      "Any cancellation, rescheduling, or refund will be assessed under the applicable project agreement and relevant law. Please review your proposal or contract for project-specific conditions.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    icon: Copyright,
    paragraphs: [
      "Unless otherwise agreed in writing, the website and its original content, branding, graphics, text, and other materials are owned by Expo Brand Wakers or used with permission, and may be protected by applicable intellectual property laws.",
      "You may not reproduce, distribute, modify, publish, or commercially exploit our website content without appropriate permission, except where permitted by law.",
      "Ownership and permitted use of project-specific designs, concepts, drawings, renders, and deliverables will be governed by the applicable proposal or written agreement. Payment alone does not override any separate intellectual property terms agreed for a project.",
      "You remain responsible for ensuring that materials you provide to us do not unlawfully infringe another person's intellectual property rights.",
    ],
  },
  {
    id: "website",
    title: "Website Use & Accuracy",
    icon: ShieldCheck,
    paragraphs: [
      "We aim to keep our website content useful and up to date. However, descriptions, images, examples, and other website materials are provided for general information and may not always reflect the precise scope or specifications of a particular project.",
      "You agree not to misuse the website, attempt unauthorized access, interfere with its operation, introduce malicious code, or use it for unlawful purposes.",
      "We may update, change, suspend, or remove website content or features when reasonably necessary, subject to applicable law.",
    ],
  },
  {
    id: "liability",
    title: "Liability & External Factors",
    icon: AlertTriangle,
    paragraphs: [
      "To the extent permitted by applicable law, we are not responsible for losses arising from inaccurate information supplied by a client, unapproved changes, third-party actions, venue restrictions, or events outside our reasonable control.",
      "Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law. Any liability relating to a specific project will also be subject to the applicable written agreement and relevant legal requirements.",
      "If an issue arises, both parties should make reasonable efforts to communicate promptly and minimise avoidable disruption or loss.",
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    icon: Scale,
    paragraphs: [
      "Our website or projects may involve third-party websites, venues, suppliers, service providers, or platforms. These third parties may operate under their own terms, policies, and procedures.",
      "We do not control every third-party service or external website. Their availability, content, actions, and policies may be outside our control. Any arrangements with third parties will be subject to the applicable terms and responsibilities.",
    ],
  },
  {
    id: "updates",
    title: "Updates to These Terms",
    icon: FileText,
    paragraphs: [
      "We may revise these Terms & Conditions from time to time to reflect changes in our services, website, or applicable requirements.",
      "The updated version will be published on this page with a revised date where appropriate. Your use of the website after an update is subject to applicable law and the updated terms. Project-specific agreements already entered into will be interpreted according to their own terms and applicable law.",
    ],
  },
];

export default function TermsConditions() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState("acceptance");
  useEffect(() => {
    const sectionIds = [...terms.map((item) => item.id), "contact"];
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

      // Keep the final navigation item active when the page reaches its bottom.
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
              <FileText size={15} />
              {t("Legal Information")}
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
              {t("Clear terms.")}
              <span className="block text-[#ef4f25]">{t("Better partnerships.")}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              {t("These terms explain the general conditions for using the Expo Brand Wakers website and working with our exhibition design services. Project-specific proposals and written agreements may provide additional details.")}
            </p>  
             
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-gray-400">
              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                {t("Last updated: October 5, 2026")}
              </span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
          <aside className="rounded-2xl border border-[#ef4f25]/15 bg-[#0d0d0d] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.22)] lg:sticky lg:top-8">
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
              {t("Quick navigation")}
            </p> 
            

            <nav
              aria-label={t("Terms and conditions navigation")}
              className="space-y-1"
            >
              {terms.map((term) => (
                <a
                  key={term.id}
                  href={`#${term.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById(term.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    window.history.replaceState(null, "", `#${term.id}`);
                    setActiveSection(term.id);
                  }}
                  className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-300 ease-out ${
                    activeSection === term.id
                      ? "translate-x-0.5 bg-[#ef4f25]/[0.16] font-semibold text-[#ff704f] shadow-[inset_3px_0_0_0_#ef4f25] ring-1 ring-inset ring-[#ef4f25]/35"
                      : "text-gray-400 hover:translate-x-0.5 hover:bg-[#ef4f25]/[0.07] hover:text-[#ff9a82]"
                  }`}
                >
                  <span>{t(term.title)}</span>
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
                <span>{t("Contact Us")}</span>
                <ChevronRight
                  size={15}
                  className="text-gray-600 group-hover:text-[#ef4f25]"
                />
              </a>
            </nav>
          </aside>

          <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#101010]">
            {terms.map((term, index) => {
              const Icon = term.icon;

              return (
                <section
                  key={term.id}
                  id={term.id}
                  className={`scroll-mt-8 p-6 sm:p-9 lg:p-10 ${
                    index !== terms.length - 1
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
                        {t(term.title)}
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm leading-7 text-gray-400 sm:pl-[4.5rem] sm:text-base sm:leading-8">
                    {term.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{t(paragraph)}</p>
                    ))}

                    {term.bullets && (
                      <ul className="space-y-3 pt-1">
                        {term.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef4f25]" />
                            <span>{t(bullet)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {term.ending && <p>{t(term.ending)}</p>}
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
                    {t("LET'S TALK")}
                  </p>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    {t("Need clarification?")}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                    {t("If you have questions about these terms or a project proposal, contact our team for clarification.")}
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
            © {new Date().getFullYear()} Expo Brand Wakers. {t("All rights reserved.")}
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
