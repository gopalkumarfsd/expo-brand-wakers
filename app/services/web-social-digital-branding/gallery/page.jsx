import ServiceGalleryPage from "../../../../src/components/gallery/ServiceGalleryPage.jsx";

export const metadata = {
  title: "Web, Social Media & Digital Branding Gallery | Expo Brand Wakers",
  description: "Explore website design, digital experiences, social media creatives and online brand systems.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ServiceGalleryPage category={"Web, Social Media & Digital Branding"} title={"Web, Social Media & Digital Branding"} description={"Explore website design, digital experiences, social media creatives and online brand systems."} backHref={"/services/web-social-digital-branding"} />;
}
