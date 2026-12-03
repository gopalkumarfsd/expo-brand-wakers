"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "../NextLink.jsx";
import { ArrowLeft, ChevronLeft, ChevronRight, Play, Pause, Plus, Minus, X, Image as ImageIcon, ExternalLink } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageProvider";

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:5001";

export default function ServiceGalleryPage({ category, serviceKey = "general", title, description, backHref }) {
  const { t } = useLanguage();
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalImages, setTotalImages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [zoom, setZoom] = useState(1);
  const [slideshow, setSlideshow] = useState(false);
  const [failedImages, setFailedImages] = useState({}); 

  const selectedImage = selectedIndex >= 0 ? images[selectedIndex] : null;

  const loadGallery = useCallback(async () => {
    setLoading(true);
    setError(""); 
    try {
      const response = await fetch(`${API_BASE}/api/gallery?category=${encodeURIComponent(category)}&serviceKey=${encodeURIComponent(serviceKey)}&page=${page}&limit=40`, { cache: "no-store" });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Gallery load nahi ho paayi.");
      setImages(Array.isArray(result.data) ? result.data : []);
      setTotalPages(result.pages || 1);
      setTotalImages(result.total ?? result.count ?? 0);
    } catch (err) {
      console.error("Gallery load error:", err);
      setError("Gallery is temporarily unavailable. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [category, serviceKey, page]);

  useEffect(() => { loadGallery(); }, [loadGallery]);

  const move = useCallback((direction) => {
    setSelectedIndex((current) => {
      if (!images.length) return -1;
      const base = current < 0 ? 0 : current;
      return (base + direction + images.length) % images.length;
    });
    setZoom(1);
  }, [images.length]);
  
  useEffect(() => {
    if (!slideshow || selectedIndex < 0 || images.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setSelectedIndex((current) => (current + 1) % images.length);
      setZoom(1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [slideshow, selectedIndex, images.length]);

  useEffect(() => {
    if (!selectedImage) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") { setSelectedIndex(-1); setSlideshow(false); setZoom(1); }
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "+" || event.key === "=") setZoom((value) => Math.min(3, value + 0.25));
      if (event.key === "-") setZoom((value) => Math.max(1, value - 0.25));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage, move]);

  const imageGrid = useMemo(() => images, [images]);
   
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(239,79,37,0.16),transparent_58%)]">
        <div className="mx-auto max-w-[1800px] px-5 pb-10 pt-8 sm:px-8 sm:pb-14 lg:px-12 lg:pt-12">
          <Link href={backHref} className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-[#ef4f25]">
            <ArrowLeft size={17} /> {t("Back to service")}
          </Link>
          {/* <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#ef4f25]">EXPO BRAND WAKERS · PORTFOLIO</p> */}
          <h1 className="max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">{t(title)} <span className="text-[#ef4f25]">{t("Gallery")}</span></h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/60 sm:text-base">{t(description)}</p>
          {/* <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/55">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">{totalImages} {totalImages === 1 ? "project image" : "project images"}</span>
            <span>Click any image to view, zoom or start slideshow.</span>
          </div> */}
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="aspect-[4/3] animate-pulse rounded-2xl bg-white/[0.06]" />)}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-8 text-center">
            <p className="font-semibold text-red-200">{t(error)}</p>
            <button onClick={loadGallery} className="mt-4 rounded-full bg-[#ef4f25] px-5 py-2.5 text-sm font-bold text-white">{t("Try again")}</button>
          </div>
        ) : imageGrid.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
            <ImageIcon className="mx-auto mb-4 text-[#ef4f25]" size={38} />
            <h2 className="text-xl font-bold">{t("Gallery coming soon")}</h2> 
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-white/55">{t("Images for this service have not been added yet. Please check back soon.")}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {imageGrid.map((image) => (
                <button key={image._id} type="button" onClick={() => { setSelectedIndex(imageGrid.findIndex((item) => item._id === image._id)); setZoom(1); setSlideshow(false); }} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#151515] text-left shadow-lg shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4f25]">
                  {failedImages[image._id] ? (
                    <span className="flex h-full flex-col items-center justify-center gap-2 text-white/45"><ImageIcon size={28} /><span className="text-xs">{t("Image unavailable")}</span></span>
                  ) : (
                    <img src={image.imageUrl} alt={image.altText || image.title || title} loading="lazy" onError={() => setFailedImages((state) => ({ ...state, [image._id]: true }))} className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-80" />
                  )}
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="inline-flex items-center gap-2 text-sm font-bold">{t("View image")} <ExternalLink size={15} /></span>
                  </span>
                </button>
              ))}
            </div>
            {totalPages > 1 && (
              <nav aria-label={t("Gallery pages")} className="mt-9 flex flex-wrap items-center justify-center gap-2">
                <button type="button" disabled={page <= 1 || loading} onClick={() => { setPage((value) => Math.max(1, value - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#ef4f25] disabled:cursor-not-allowed disabled:opacity-30">{t("Previous")}</button>
                <span className="px-3 text-sm text-white/55">{t("Page")} {page} {t("of")} {totalPages}</span>
                <button type="button" disabled={page >= totalPages || loading} onClick={() => { setPage((value) => Math.min(totalPages, value + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#ef4f25] disabled:cursor-not-allowed disabled:opacity-30">{t("Next")}</button>
              </nav>
            )}
          </>
        )}
      </section>

      {selectedImage && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-3 backdrop-blur-md sm:p-6" role="dialog" aria-modal="true" aria-label={`${t(title)} ${t("Image preview")}`} onClick={(event) => { if (event.target === event.currentTarget) { setSelectedIndex(-1); setSlideshow(false); setZoom(1); } }}>
          <button type="button" aria-label={t("Close image preview")} onClick={() => { setSelectedIndex(-1); setSlideshow(false); setZoom(1); }} className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/70 p-3 text-white hover:bg-[#ef4f25]"><X size={22} /></button>
          <button type="button" aria-label={t("Previous image")} onClick={() => move(-1)} className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-3 hover:bg-[#ef4f25] sm:left-6"><ChevronLeft size={24} /></button>
          <div className="flex h-full w-full max-w-[1500px] flex-col items-center justify-center overflow-hidden">
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
              <button type="button" onClick={() => setZoom((value) => Math.max(1, value - 0.25))} aria-label={t("Zoom out")} className="rounded-full border border-white/20 bg-white/10 p-2.5 hover:bg-white/20"><Minus size={18} /></button>
              <span className="min-w-14 text-center text-xs font-semibold text-white/70">{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom((value) => Math.min(3, value + 0.25))} aria-label={t("Zoom in")} className="rounded-full border border-white/20 bg-white/10 p-2.5 hover:bg-white/20"><Plus size={18} /></button>
              <button type="button" onClick={() => setSlideshow((value) => !value)} className="ml-1 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold hover:bg-[#ef4f25]">{slideshow ? <Pause size={16} /> : <Play size={16} />}{slideshow ? t("Pause slideshow") : t("Play slideshow")}</button>
              <span className="ml-1 text-xs text-white/50">{selectedIndex + 1} / {images.length}</span>
            </div>
            <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-auto">
              <img src={selectedImage.imageUrl} alt={selectedImage.altText || selectedImage.title || title} className="max-h-full max-w-full object-contain transition-transform duration-200" style={{ transform: `scale(${zoom})` }} />
            </div>
            {/* {selectedImage.title && <p className="mt-3 text-center text-sm text-white/65">{selectedImage.title}</p>} */}
          </div>
          <button type="button" aria-label={t("Next image")} onClick={() => move(1)} className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-3 hover:bg-[#ef4f25] sm:right-6"><ChevronRight size={24} /></button>
        </div>
      )}
    </main>
  );
}
