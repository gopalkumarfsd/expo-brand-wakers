import WebDigitalBranding from "../../../src/Page-Components/WebDigitalBranding.jsx";
import CmsPage from "../../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/services/web-social-digital-branding" },
  title: "Web, Social Media & Digital Branding",
  description: "Website development, social media and digital branding services for a consistent online presence.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <CmsPage
      contentKey="web-social-digital-branding"
      fallback={<WebDigitalBranding />}
    />
  );
}
