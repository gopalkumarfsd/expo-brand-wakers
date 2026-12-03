
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ImagePlus,
  Link2,
  RefreshCw,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  Upload,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

const IMAGES_PER_PAGE = 8;

const CATEGORIES = [
  "Exhibition Stand Design & Fabrication",
  "Graphic Design & Brand Identity",
  "Web, Social Media & Digital Branding",
];

const SERVICES = [
  { category: CATEGORIES[0], serviceKey: "custom-stand-design", label: "Custom Stand Design — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/custom-stand-design" },
  { category: CATEGORIES[0], serviceKey: "double-decker-stand-design", label: "Double Decker Stand Design — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/double-decker-stand-design" },
  { category: CATEGORIES[0], serviceKey: "country-pavilion-stand-design", label: "Country Pavilion Stand Design — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/country-pavilion-stand-design" },
  { category: CATEGORIES[0], serviceKey: "modular-stand-design", label: "Modular Stand Design — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/modular-stand-design" },
  { category: CATEGORIES[0], serviceKey: "3d-design-visualisation", label: "3D Design & Visualisation — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/3d-design-visualisation" },
  { category: CATEGORIES[0], serviceKey: "stand-fabrication-construction", label: "Stand Fabrication & Construction — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/stand-fabrication-construction" },
  { category: CATEGORIES[0], serviceKey: "lighting-furniture-solutions", label: "Lighting & Furniture Solutions — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/lighting-furniture-solutions" },
  { category: CATEGORIES[0], serviceKey: "av-digital-display-integration", label: "AV & Digital Display Integration — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/av-digital-display-integration" },
  { category: CATEGORIES[0], serviceKey: "stall-installation-dismantling", label: "Stall Installation & Dismantling — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/stall-installation-dismantling" },
  { category: CATEGORIES[0], serviceKey: "logistics-on-site-coordination", label: "Logistics & On-Site Coordination — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/logistics-on-site-coordination" },
  { category: CATEGORIES[0], serviceKey: "project-management", label: "Project Management — Exhibition Stand Design & Fabrication", route: "/services/exhibition-stand-design/gallery/project-management" },

  { category: CATEGORIES[1], serviceKey: "logo-design", label: "Logo Design — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/logo-design" },
  { category: CATEGORIES[1], serviceKey: "brand-identity-design", label: "Brand Identity Design — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/brand-identity-design" },
  { category: CATEGORIES[1], serviceKey: "marketing-collateral", label: "Marketing Collateral — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/marketing-collateral" },
  { category: CATEGORIES[1], serviceKey: "social-media-creatives", label: "Social Media Creatives — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/social-media-creatives" },
  { category: CATEGORIES[1], serviceKey: "presentation-design", label: "Presentation Design — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/presentation-design" },
  { category: CATEGORIES[1], serviceKey: "packaging-design", label: "Packaging Design — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/packaging-design" },
  { category: CATEGORIES[1], serviceKey: "print-design", label: "Print Design — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/print-design" },
  { category: CATEGORIES[1], serviceKey: "digital-ads-design", label: "Digital Ads Design — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/digital-ads-design" },
  { category: CATEGORIES[1], serviceKey: "infographics-visual-content", label: "Infographics & Visual Content — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/infographics-visual-content" },
  { category: CATEGORIES[1], serviceKey: "exhibition-collateral", label: "Exhibition Collateral — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/exhibition-collateral" },
  { category: CATEGORIES[1], serviceKey: "brand-guidelines", label: "Brand Guidelines — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/brand-guidelines" },
  { category: CATEGORIES[1], serviceKey: "templates-design-systems", label: "Templates & Design Systems — Graphic Design & Brand Identity", route: "/services/graphic-design-brand-identity/gallery/templates-design-systems" },

  { category: CATEGORIES[2], serviceKey: "website-design-devlopment", label: "Website Design & Development — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/website-design-development" },
  { category: CATEGORIES[2], serviceKey: "social-media-strategy-management", label: "Social Media Strategy & Management — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/social-media-strategy-management" },
  { category: CATEGORIES[2], serviceKey: "content-creation-static-video", label: "Content Creation (Static & Video) — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/content-creation-static-video" },
  { category: CATEGORIES[2], serviceKey: "digital-branding-strategy", label: "Digital Branding Strategy — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/digital-branding-strategy" },
  { category: CATEGORIES[2], serviceKey: "ui-ux-design", label: "UI/UX Design — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/ui-ux-design" },
  { category: CATEGORIES[2], serviceKey: "seo-search-engine-optimization", label: "SEO (Search Engine Optimization) — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/seo-search-engine-optimization" },
  { category: CATEGORIES[2], serviceKey: "paid-advertising-meta-google-ads", label: "Paid Advertising (Meta & Google Ads) — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/paid-advertising-meta-google-ads" },
  { category: CATEGORIES[2], serviceKey: "email-marketing-automation", label: "Email Marketing & Automation — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/email-marketing-automation" },
  { category: CATEGORIES[2], serviceKey: "landing-page-design", label: "Landing Page Design — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/landing-page-design" },
  { category: CATEGORIES[2], serviceKey: "analytics-reporting", label: "Analytics & Reporting — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/analytics-reporting" },
  { category: CATEGORIES[2], serviceKey: "online-reputation-management", label: "Online Reputation Management — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/online-reputation-management" },
  { category: CATEGORIES[2], serviceKey: "digital-consultation-strategy", label: "Digital Consultation & Strategy — Web, Social Media & Digital Branding", route: "/services/web-social-digital-branding/gallery/digital-consultation-strategy" },
];

async function parseResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.success) {
    throw new Error(result.error || "Request failed.");
  }

  return result;
}

export default function GalleryManagement() {
  const [serviceKey, setServiceKey] = useState(SERVICES[0].serviceKey);
  const selectedService =
    SERVICES.find((item) => item.serviceKey === serviceKey) || SERVICES[0];

  const category = selectedService.category;

  const [images, setImages] = useState([]);
  const [urls, setUrls] = useState("");
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editValues, setEditValues] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const authHeaders = useCallback((json = false) => {
    const token =
      typeof window !== "undefined"
        ? sessionStorage.getItem("adminToken")
        : "";

    return {
      ...(json ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(images.length / IMAGES_PER_PAGE));

  const visibleImages = useMemo(() => {
    const startIndex = (currentPage - 1) * IMAGES_PER_PAGE;
    return images.slice(startIndex, startIndex + IMAGES_PER_PAGE);
  }, [images, currentPage]);
     
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const changePage = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  };

  const loadImages = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE}/api/gallery/admin/all?category=${encodeURIComponent(
          category
        )}&serviceKey=${encodeURIComponent(serviceKey)}`,
        {
          headers: authHeaders(),
          credentials: "include",
          cache: "no-store",
        }
      );

      const result = await parseResponse(response);
      const data = result.data || [];

      setImages(data);
      setCurrentPage(1);
      setEditValues(
        Object.fromEntries(
          data.map((image) => [
            image._id,
            {
              title: image.title || "",
              altText: image.altText || "",
              imageUrl: image.imageUrl || "",
            },
          ])
        )
      );
    } catch (err) {
      setError(
        `${err.message} Admin login active hai aur backend running hai, ye check karein.`
      );
    } finally {
      setLoading(false);
    }
  }, [category, serviceKey, authHeaders]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  const addImage = async (imageUrl, extra = {}) => {
    const response = await fetch(`${API_BASE}/api/gallery`, {
      method: "POST",
      headers: authHeaders(true),
      credentials: "include",
      body: JSON.stringify({
        category,
        serviceKey,
        imageUrl,
        title: extra.title || title,
        altText: extra.altText || altText || extra.title || title,
      }),
    });

    return parseResponse(response);
  };

  const addUrls = async (event) => {
    event.preventDefault();

    const list = [
      ...new Set(
        urls
          .split(/\r?\n/)
          .map((item) => item.trim())
          .filter(Boolean)
      ),
    ];

    if (!list.length) {
      setError("Pehle ek ya zyada image URLs paste karo.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    let added = 0;
    const failures = [];

    for (const url of list) {
      try {
        await addImage(url);
        added += 1;
      } catch (err) {
        failures.push(`${url}: ${err.message}`); 
      }
    }

    setUrls("");
    setTitle("");
    setAltText("");

    await loadImages();
    setSaving(false);

    if (failures.length) {
      setError(
        `${added} image(s) added. ${failures.length} could not be added: ${failures[0]}`
      );
    } else {
      setMessage(`${added} image(s) gallery mein save ho gayi.`);
    }
  };

  const uploadFiles = async (event) => {
    event.preventDefault();

    if (!files.length) {
      setError("Upload karne ke liye photos select karo.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    let added = 0;
    const failures = [];

    for (const file of files) {
      try {
        if (!file.type.startsWith("image/")) {
          throw new Error("Only image files allowed.");
        }

        if (file.size > 5 * 1024 * 1024) {
          throw new Error("File 5 MB se badi hai.");       
        }

        const uploadResponse = await fetch(`${API_BASE}/api/portfolio/upload`, {
          method: "POST",
          headers: {
            ...authHeaders(),
            "Content-Type": file.type || "application/octet-stream",
          },
          credentials: "include",
          body: file,
        });

        const uploaded = await parseResponse(uploadResponse);

        await addImage(uploaded.url, {
          title: file.name.replace(/\.[^.]+$/, ""),
          altText: file.name.replace(/\.[^.]+$/, ""),
        });

        added += 1;
      } catch (err) {
        failures.push(`${file.name}: ${err.message}`);
      }
    }

    setFiles([]);
    const input = document.getElementById("gallery-file-upload");
    if (input) input.value = "";

    await loadImages();
    setSaving(false);

    if (failures.length) {
      setError(
        `${added} photo(s) uploaded. ${failures.length} failed: ${failures[0]}`
      );
    } else {
      setMessage(`${added} photo(s) uploaded and saved.`);
    }
  };

  const updateImage = async (image) => {
    const values = editValues[image._id] || {};

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_BASE}/api/gallery/${image._id}`, {
        method: "PUT",
        headers: authHeaders(true),
        credentials: "include",
        body: JSON.stringify({
          title: values.title,
          altText: values.altText,
          imageUrl: values.imageUrl,
        }),
      });

      await parseResponse(response);
      setMessage("Image details update ho gaye.");
      await loadImages();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };    


  const deleteImage = async (image) => {
    if (!window.confirm("Is image ko gallery se delete karna hai?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_BASE}/api/gallery/${image._id}`, {
        method: "DELETE",
        headers: authHeaders(),
        credentials: "include",
      });

      await parseResponse(response);

      setImages((current) =>
        current.filter((item) => item._id !== image._id)
      );

      setMessage("Image gallery se delete ho gayi.");
    } catch (err) {
      setError(err.message);
    }
  };

  const moveImage = async (image, direction) => {
    const index = images.findIndex((item) => item._id === image._id);
    const target = index + direction;

    if (index < 0 || target < 0 || target >= images.length) return;

    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];

    setImages(next);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_BASE}/api/gallery/reorder/bulk`, {
        method: "PUT",
        headers: authHeaders(true), 
        credentials: "include", 
        body: JSON.stringify({
          category, 
          serviceKey, 
          orderedIds: next.map((item) => item._id),
        }),
      });

      await parseResponse(response);
      setMessage("Gallery order saved.");
    } catch (err) {
      setError(err.message);
      await loadImages();
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#111] p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Gallery Management
          </h2>

        </div>

        <button
          type="button"
          onClick={loadImages}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-white hover:border-[#ef4f25]/60 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6">
        <label
          className="mb-2 block text-sm font-bold text-white"
          htmlFor="gallery-service"
        >
          Select individual service gallery
        </label>

        <select
          id="gallery-service"
          value={serviceKey}
          onChange={(event) => setServiceKey(event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25] sm:max-w-2xl"
        >
          {SERVICES.map((item) => (
            <option key={item.serviceKey} value={item.serviceKey}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <form
          onSubmit={addUrls}
          className="space-y-4 rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-[#ef4f25]/15 p-3 text-[#ef4f25]">
              <Link2 size={20} />
            </span>
            <div>
              <h3 className="font-bold text-white">Add by image URL</h3>
              
            </div>
          </div>

          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={150}
            placeholder="Optional title (single image)"
            className="w-full rounded-xl border border-white/10 bg-[#black] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25]"
          />

          <input
            value={altText}
            onChange={(event) => setAltText(event.target.value)}
            maxLength={250}
            placeholder="Optional alt text"
            className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25]"
          />

          <textarea
            value={urls}
            onChange={(event) => setUrls(event.target.value)}
            rows={5}
            placeholder={"https://example.com/photo.jpg"}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25]"
          />

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#ef4f25] px-5 py-3 text-sm font-bold text-white hover:bg-[#d9421b] disabled:opacity-50"
          >
            <ImagePlus size={17} />
            {saving ? "Saving..." : "Add image URL(s)"}
          </button>
        </form>

        <form
          onSubmit={uploadFiles}
          className="space-y-4 rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-[#ef4f25]/15 p-3 text-[#ef4f25]">
              <Upload size={20} />
            </span>
            <div>
              <h3 className="font-bold text-white">Upload from computer</h3>
              <p className="mt-1 text-xs text-white/45">
                JPG, PNG, WEBP or GIF · max 5 MB per file.
              </p>
            </div>
          </div>

          <input
            id="gallery-file-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={(event) =>
              setFiles(Array.from(event.target.files || []))
            }
            className="block w-full rounded-xl border border-white/10 bg-[#080808] p-3 text-sm text-white file:mr-4 file:rounded-lg file:border-0 file:bg-[#ef4f25] file:px-4 file:py-2 file:font-bold file:text-white"
          />

          {files.length > 0 && (
            <p className="text-xs text-white/55">
              {files.length} file(s) selected     
            </p>
          )}

          <button
            type="submit"
            disabled={saving || !files.length}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-white hover:border-[#ef4f25]/60 disabled:opacity-50"
          >
            <Upload size={17} />
            {saving ? "Uploading..." : "Upload selected photos"}
          </button>
        </form>
      </div>

      {message && (
        <p
          role="status"
          className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
        >
          {message}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </p>
      )}

      <div>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-xl font-black text-white">
              Saved gallery images
            </h3>
              {/* <p className="mt-1 text-sm text-white/50">
              {images.length === 0
                ? "0 images"
                : `Showing ${(currentPage - 1) * IMAGES_PER_PAGE + 1}–${Math.min(
                    currentPage * IMAGES_PER_PAGE,
                    images.length
                  )} of ${images.length} images`}
            </p> */}
          </div>
          {images.length > 0 && (
            <p className="text-sm text-white/45">
              Page {currentPage} of {totalPages}
            </p>
          )}
        </div>

        {loading ? (
          <div className="rounded-xl border border-white/10 p-8 text-center text-sm text-white/50">
            Loading images…
          </div>
        ) : images.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 p-10 text-center text-sm text-white/45">
            No images in this gallery yet. Add a URL or upload a photo above.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {visibleImages.map((image) => {
                const values = editValues[image._id] || {
                  title: image.title || "",
                  altText: image.altText || "",
                  imageUrl: image.imageUrl || "",
                };

                const imageIndex = images.findIndex(
                  (item) => item._id === image._id
                );

                return (
                  <article
                    key={image._id}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]"
                  >
                    <div className="aspect-[4/3] bg-black">
                      <img
                        src={image.imageUrl}
                        alt={image.altText || ""}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(event) => {
                          event.currentTarget.style.opacity = "0.25";
                        }}
                      />
                    </div>

                    <div className="space-y-3 p-4">
                      <label className="block text-xs font-bold text-white/55">
                        Image URL
                        <input
                          value={values.imageUrl}
                          onChange={(event) =>
                            setEditValues((state) => ({
                              ...state,
                              [image._id]: {
                                ...values,
                                imageUrl: event.target.value,
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-xs text-white outline-none focus:border-[#ef4f25]"
                        />
                      </label>

                      <label className="block text-xs font-bold text-white/55">
                        Title (optional)
                        <input
                          value={values.title}
                          maxLength={150}
                          onChange={(event) =>
                            setEditValues((state) => ({
                              ...state,
                              [image._id]: {
                                ...values,
                                title: event.target.value,
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-sm text-white outline-none focus:border-[#ef4f25]"
                        />
                      </label>

                      <label className="block text-xs font-bold text-white/55">
                        Alt text
                        <input
                          value={values.altText}
                          maxLength={250}
                          onChange={(event) =>
                            setEditValues((state) => ({
                              ...state,
                              [image._id]: {
                                ...values,
                                altText: event.target.value,
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-sm text-white outline-none focus:border-[#ef4f25]"
                        />
                      </label>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => updateImage(image)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#ef4f25] px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
                        >
                          <Save size={14} />
                          Save
                        </button>

                        <button
                          type="button"
                          disabled={saving || imageIndex === 0}
                          onClick={() => moveImage(image, -1)}
                          aria-label="Move image up"
                          title="Move image up"
                          className="rounded-lg border border-white/10 p-2 text-white hover:border-[#ef4f25] disabled:opacity-25"
                        >
                          <ArrowUp size={15} />
                        </button>

                        <button
                          type="button"
                          disabled={
                            saving || imageIndex === images.length - 1
                          }
                          onClick={() => moveImage(image, 1)}
                          aria-label="Move image down"
                          title="Move image down"
                          className="rounded-lg border border-white/10 p-2 text-white hover:border-[#ef4f25] disabled:opacity-25"
                        >
                          <ArrowDown size={15} />
                        </button>

                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => deleteImage(image)}
                          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-red-500/25 px-3 py-2 text-xs font-bold text-red-300 hover:bg-red-500/10 disabled:opacity-50"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Gallery pagination"
                className="mt-6 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#111] p-4"
              >
                <button
                  type="button"
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:border-[#ef4f25] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => changePage(page)}
                      aria-current={currentPage === page ? "page" : undefined}
                      className={`min-w-10 rounded-lg border px-3 py-2 text-sm font-bold transition ${
                        currentPage === page
                          ? "border-[#ef4f25] bg-[#ef4f25] text-white"
                          : "border-white/10 text-white hover:border-[#ef4f25]"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:border-[#ef4f25] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}
