import ExhibitionStandPage from "../../../src/Page-Components/ExhibitionStandPage.jsx";
import CmsPage from "../../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/services/exhibition-stand-design" },
  title: "Exhibition Stand Design & Fabrication",
  description: "Explore exhibition stand design and fabrication services, including concepts, space planning, graphics and production coordination.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <CmsPage
      contentKey="exhibition-stand-design"
      fallback={<ExhibitionStandPage />}
    />
  );
}
