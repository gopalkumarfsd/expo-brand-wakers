import PrivacyPolicy from "../../src/Page-Components/PrivacyPolicy.jsx";
import CmsPage from "../../src/components/CmsPage.jsx";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: "Read how Expo Brand Wakers handles information submitted through its website.",
  robots: { index: true, follow: true },
};

export default function Page() {
  return <CmsPage contentKey="privacy" fallback={<PrivacyPolicy />} />;
}
