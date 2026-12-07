import { notFound } from "next/navigation";
import CountryProjectsPage from "../../../src/components/CountryProjectsPage.jsx";
import presenceCountries from "../../../src/data/presenceCountries.js";

export function generateStaticParams() {
  return presenceCountries.map(({ slug }) => ({ country: slug }));
}

export async function generateMetadata({ params }) {
  const { country: slug } = await params;
  const country = presenceCountries.find((item) => item.slug === slug);
  if (!country) return { title: "Country not found | Expo Brand Wakers" };

  return {
    title: `${country.country} Projects | Expo Brand Wakers`,
    description: `Explore completed Expo Brand Wakers projects in ${country.country}.`,
  };
}

export default async function Page({ params }) {
  const { country: slug } = await params;
  const country = presenceCountries.find((item) => item.slug === slug);
  if (!country) notFound();

  return <CountryProjectsPage country={country} />;
}
