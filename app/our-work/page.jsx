import OurWorkPage from "../../src/Page-Components/OurWorkPage.jsx";
import CmsPage from "../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/our-work" },
  title: "Our Work & Portfolio",
  description: "Explore selected exhibition, graphic design and digital branding work by Expo Brand Wakers.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CmsPage contentKey="our-work" fallback={<OurWorkPage />} />;
}
