import ServiceGalleryPage from "../../../../../src/components/gallery/ServiceGalleryPage.jsx";

const CATEGORY = "Graphic Design & Brand Identity";
const SERVICE_TITLES = {
  "logo-design": "Logo Design",
  "brand-identity-design": "Brand Identity Design",
  "marketing-collateral": "Marketing Collateral",
  "social-media-creatives": "Social Media Creatives",
  "presentation-design": "Presentation Design",
  "packaging-design": "Packaging Design",
  "print-design": "Print Design",
  "digital-ads-design": "Digital Ads Design",
  "infographics-visual-content": "Infographics & Visual Content",
  "exhibition-collateral": "Exhibition Collateral",
  "brand-guidelines": "Brand Guidelines",
  "templates-design-systems": "Templates & Design Systems",
};
const BASE_ROUTE = "/services/graphic-design-brand-identity";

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
