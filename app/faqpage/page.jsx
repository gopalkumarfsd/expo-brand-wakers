import FaqPage from "../../src/Page-Components/FaqPage.jsx";

export const metadata = {
  alternates: { canonical: "/faqpage" },
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Expo Brand Wakers services and project enquiries.",
  robots: { index: true, follow: true },
};

export default function Page() { return <FaqPage />; }
