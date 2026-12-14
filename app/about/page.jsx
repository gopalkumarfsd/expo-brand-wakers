import AboutPage from "../../src/Page-Components/AboutPage.jsx";
import CmsPage from "../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About Expo Brand Wakers",
  description: "Learn about Expo Brand Wakers, our creative approach, and exhibition, design and digital branding services.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CmsPage contentKey="about" fallback={<AboutPage />} />;
}
