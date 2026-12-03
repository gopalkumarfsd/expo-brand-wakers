import { NextResponse } from "next/server";
export async function GET() { const base = process.env.NEXT_PUBLIC_SITE_URL; const body = `User-agent: *\nAllow: /\nDisallow: /admin\n${base ? `Sitemap: ${base.replace(/\/$/, "")}/sitemap.xml\n` : ""}`; return new NextResponse(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } }); }
