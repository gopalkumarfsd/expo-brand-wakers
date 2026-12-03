import OurPresence from "../../src/Page-Components/OurPresence.jsx";

export const metadata = {
  alternates: { canonical: "/our-presence" },
  title: "Our Global Presence",
  description: "Explore the global presence and locations connected with Expo Brand Wakers.",
  robots: { index: true, follow: true },
};

export default function Page() { return <OurPresence />; }
