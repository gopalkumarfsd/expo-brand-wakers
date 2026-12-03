import PrivacyPolicy from "../../src/Page-Components/PrivacyPolicy.jsx";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: "Read how Expo Brand Wakers handles information submitted through its website.",
  robots: { index: true, follow: true },
};

export default function Page() { return <PrivacyPolicy />; }
