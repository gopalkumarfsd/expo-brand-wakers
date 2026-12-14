import ContactPage from "../../src/Page-Components/ContactPage.jsx";
import CmsPage from "../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Expo Brand Wakers",
  description: "Contact Expo Brand Wakers to discuss exhibition stand design, graphic design, brand identity or digital branding projects.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CmsPage contentKey="contact" fallback={<ContactPage />} />;
}
