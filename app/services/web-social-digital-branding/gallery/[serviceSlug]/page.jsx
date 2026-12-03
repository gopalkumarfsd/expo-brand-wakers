import ServiceGalleryPage from "../../../../../src/components/gallery/ServiceGalleryPage.jsx";

const CATEGORY = "Web, Social Media & Digital Branding";
const SERVICE_TITLES = {
  "website-design-development": "Website Design & Development",
  "social-media-strategy-management": "Social Media Strategy & Management",
  "content-creation-static-video": "Content Creation (Static & Video)",
  "digital-branding-strategy": "Digital Branding Strategy",
  "ui-ux-design": "UI/UX Design",
  "seo-search-engine-optimization": "SEO (Search Engine Optimization)",
  "paid-advertising-meta-google-ads": "Paid Advertising (Meta & Google Ads)",
  "email-marketing-automation": "Email Marketing & Automation",
  "landing-page-design": "Landing Page Design",
  "analytics-reporting": "Analytics & Reporting",
  "online-reputation-management": "Online Reputation Management",
  "digital-consultation-strategy": "Digital Consultation & Strategy",
};
const BASE_ROUTE = "/services/web-social-digital-branding";

export function generateStaticParams() {
  return Object.keys(SERVICE_TITLES).map((serviceSlug) => ({ serviceSlug }));
}

export async function generateMetadata({ params }) {
  const { serviceSlug } = await params;
  const title = SERVICE_TITLES[serviceSlug] || "Service";
  return { title: `${title} Gallery | Expo Brand Wakers`, };
}

export default async function Page({ params }) {
  const { serviceSlug } = await params;
  const title = SERVICE_TITLES[serviceSlug];
  if (!title) return null;
 return <ServiceGalleryPage category={CATEGORY} serviceKey={serviceSlug} title={title} backHref={BASE_ROUTE} />;
}
