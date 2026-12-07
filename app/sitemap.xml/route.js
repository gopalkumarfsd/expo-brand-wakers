import { NextResponse } from "next/server";
import presenceCountries from "../../src/data/presenceCountries.js";
export const dynamic = "force-dynamic";
export async function GET() {
 const base = process.env.NEXT_PUBLIC_SITE_URL;
 if (!base) return new NextResponse("Set NEXT_PUBLIC_SITE_URL before deployment.", { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } });
 const urls = ["/", "/about", "/contact", "/services/exhibition-stand-design", "/services/graphic-design-brand-identity", "/services/web-social-digital-branding", "/services/exhibition-stand-design/gallery", "/services/graphic-design-brand-identity/gallery", "/services/web-social-digital-branding/gallery", "/our-presence", ...presenceCountries.map(({ slug }) => `/our-presence/${slug}`), "/faqpage", "/our-work", "/privacy", "/terms"];
 const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(path => `<url><loc>${new URL(path, base).toString()}</loc></url>`).join("")}</urlset>`;
 return new NextResponse(body, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600, s-maxage=3600" } });
}
