import ServiceGalleryPage from "../../../../../src/components/gallery/ServiceGalleryPage.jsx";

const CATEGORY = "Exhibition Stand Design & Fabrication";
const SERVICE_TITLES = {
  "custom-stand-design": "Custom Stand Design",
  "double-decker-stand-design": "Double Decker Stand Design",
  "country-pavilion-stand-design": "Country Pavilion Stand Design",
  "modular-stand-design": "Modular Stand Design",
  "3d-design-visualisation": "3D Design & Visualisation",
  "stand-fabrication-construction": "Stand Fabrication & Construction",
  "lighting-furniture-solutions": "Lighting & Furniture Solutions",
  "av-digital-display-integration": "AV & Digital Display Integration",
  "stall-installation-dismantling": "Stall Installation & Dismantling",
  "logistics-on-site-coordination": "Logistics & On-Site Coordination",
  "project-management": "Project Management",
};
const BASE_ROUTE = "/services/exhibition-stand-design";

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
