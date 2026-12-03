import ServiceGalleryPage from "../../../../src/components/gallery/ServiceGalleryPage.jsx";

export const metadata = {
  title: "Graphic Design & Brand Identity Gallery | Expo Brand Wakers",
  description: "Explore visual identities, brand systems, print design and creative work for brands.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ServiceGalleryPage category={"Graphic Design & Brand Identity"} title={"Graphic Design & Brand Identity"} description={"Explore visual identities, brand systems, print design and creative work for brands."} backHref={"/services/graphic-design-brand-identity"} />;
}
