import Home from "../../src/Page-Components/Home.jsx";
import CmsPage from "../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Expo Brand Wakers | Exhibition Stand Design & Digital Branding",
  description: "Exhibition stand design and fabrication, graphic design, brand identity, websites and digital branding by Expo Brand Wakers.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CmsPage contentKey="home" fallback={<Home />} />;
}
