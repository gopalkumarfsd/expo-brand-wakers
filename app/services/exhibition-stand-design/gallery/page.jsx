import ServiceGalleryPage from "../../../../src/components/gallery/ServiceGalleryPage.jsx";

export const metadata = {
  title: "Exhibition Stand Design & Fabrication Gallery | Expo Brand Wakers",
  description: "From concept design to fabricated exhibition spaces, explore exhibition stand and event display inspiration.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ServiceGalleryPage category={"Exhibition Stand Design & Fabrication"} title={"Exhibition Stand Design & Fabrication"} description={"From concept design to fabricated exhibition spaces, explore exhibition stand and event display inspiration."} backHref={"/services/exhibition-stand-design"} />;
}
