"use client";

import React, { useState } from "react";
import Link from "./NextLink.jsx";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingContact from "./FloatingContact";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

function CmsContactForm({ config = {} }) {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSubmitting(true);
    setStatus("");

    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      service: String(form.get("service") || "General Inquiry"),
      message: String(form.get("message") || ""),
    };

    try {
      const response = await fetch(`${API_BASE}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit enquiry.");
      }

      formElement.reset();
      setStatus(config.successMessage || "Thank you. We will contact you soon.");
    } catch (error) {
      setStatus(error.message || "Unable to submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-xl">
      <input required name="name" placeholder={config.nameLabel || "Your name"} className="rounded-xl border px-4 py-3" />
      <input required type="email" name="email" placeholder={config.emailLabel || "Email"} className="rounded-xl border px-4 py-3" />
      <input name="phone" placeholder={config.phoneLabel || "Phone"} className="rounded-xl border px-4 py-3" />
      <input name="service" placeholder={config.serviceLabel || "Service"} className="rounded-xl border px-4 py-3" />
      <textarea required name="message" rows="5" placeholder={config.messageLabel || "Tell us about your project"} className="rounded-xl border px-4 py-3" />
      <button disabled={submitting} className="rounded-xl bg-[#ef4f25] px-5 py-3 font-bold text-white disabled:opacity-60">
        {submitting ? "Sending..." : config.buttonLabel || "Send enquiry"}
      </button>
      {status && <p className="text-sm">{status}</p>}
    </form>
  );
}

function CmsButton({ button, primary = false }) {
  if (!button?.label) return null;

  const className = primary
    ? "rounded-full bg-[#ef4f25] px-6 py-3 font-bold text-white"
    : "rounded-full border border-slate-300 px-6 py-3 font-bold";

  return button.href ? (
    <Link href={button.href} className={className}>{button.label}</Link>
  ) : (
    <span className={className}>{button.label}</span>
  );
}

export default function CmsPageRenderer({ content }) {
  const hero = content?.hero || {};
  const sections = Array.isArray(content?.sections) ? content.sections : [];
  const cta = content?.cta || {};

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
          {hero.image && (
            <img src={hero.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          )}
          <div className="relative mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#ef4f25]">
              {hero.eyebrow || content?.eyebrow}
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
              {hero.title || content?.title}
            </h1>
            {(hero.subtitle || content?.subtitle) && (
              <p className="mt-6 max-w-3xl text-lg text-slate-200">{hero.subtitle || content?.subtitle}</p>
            )}
            {hero.description && <p className="mt-4 max-w-3xl text-slate-300">{hero.description}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <CmsButton button={hero.primaryButton} primary />
              <CmsButton button={hero.secondaryButton} />
            </div>
          </div>
        </section>

        {sections.map((section, sectionIndex) => (
          <section key={section.id || sectionIndex} className={`px-6 py-16 ${sectionIndex % 2 ? "bg-slate-50" : "bg-white"}`}>
            <div className="mx-auto max-w-6xl">
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div>
                  {section.eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#ef4f25]">{section.eyebrow}</p>}
                  {section.title && <h2 className="text-3xl font-black sm:text-4xl">{section.title}</h2>}
                  {section.description && <p className="mt-5 whitespace-pre-line leading-7 text-slate-600">{section.description}</p>}
                </div>
                {section.image && <img src={section.image} alt={section.imageAlt || section.title || ""} className="w-full rounded-3xl object-cover shadow-xl" />}
              </div>

              {Array.isArray(section.items) && section.items.length > 0 && (
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item, itemIndex) => (
                    <article key={item.id || itemIndex} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      {item.image && <img src={item.image} alt={item.imageAlt || item.title || ""} className="mb-5 h-48 w-full rounded-xl object-cover" />}
                      {item.title && <h3 className="text-xl font-bold">{item.title}</h3>}
                      {item.description && <p className="mt-3 whitespace-pre-line text-slate-600">{item.description}</p>}
                      {item.link?.href && <Link href={item.link.href} className="mt-4 inline-block font-bold text-[#ef4f25]">{item.link.label || "Learn more"}</Link>}
                    </article>
                  ))}
                </div>
              )}

              {section.contactForm && (
                <div className="mt-10 max-w-2xl">
                  <CmsContactForm config={section.contactForm} />
                </div>
              )}
            </div>
          </section>
        ))}

        {(cta.title || cta.description) && (
          <section className="bg-[#ef4f25] px-6 py-16 text-white">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                {cta.title && <h2 className="text-3xl font-black">{cta.title}</h2>}
                {cta.description && <p className="mt-3 max-w-2xl text-white/90">{cta.description}</p>}
              </div>
              <CmsButton button={cta.button} />
            </div>
          </section>
        )}
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
