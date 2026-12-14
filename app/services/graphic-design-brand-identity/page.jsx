import GraphicDesignPage from "../../../src/Page-Components/GraphicDesignPage.jsx";
import CmsPage from "../../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/services/graphic-design-brand-identity" },
  title: "Graphic Design & Brand Identity",
  description: "Graphic design and brand identity services to build a consistent and recognizable brand.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <CmsPage
      contentKey="graphic-design-brand-identity"
      fallback={<GraphicDesignPage />}
    />
  );
}
