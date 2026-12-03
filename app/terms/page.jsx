import TermsConditions from "../../src/Page-Components/TermsConditions.jsx";

export const metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms & Conditions",
  description: "Review the terms and conditions for using the Expo Brand Wakers website.",
  robots: { index: true, follow: true },
};

export default function Page() { return <TermsConditions />; }
