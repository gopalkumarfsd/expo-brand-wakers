import FaqPage from "../../src/Page-Components/FaqPage.jsx";
import CmsPage from "../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/faqpage" },
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Expo Brand Wakers services and project enquiries.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CmsPage contentKey="faq" fallback={<FaqPage />} />;
}
