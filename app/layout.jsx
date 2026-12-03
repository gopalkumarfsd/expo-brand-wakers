import "../src/index.css";
import { LanguageProvider } from "../src/i18n/LanguageProvider";
import PublicWebsiteChatbot from "../src/components/PublicWebsiteChatbot";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Expo Brand Wakers | Exhibition, Design & Digital Branding", template: "%s | Expo Brand Wakers" },
  description: "Expo Brand Wakers delivers exhibition stand design and fabrication, graphic design and brand identity, and web, social media and digital branding services.",
  applicationName: "Expo Brand Wakers",
  referrer: "strict-origin-when-cross-origin",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", siteName: "Expo Brand Wakers", title: "Expo Brand Wakers | Exhibition, Design & Digital Branding", description: "Exhibition stand design, brand identity, and digital branding services." },
  twitter: { card: "summary_large_image", title: "Expo Brand Wakers", description: "Exhibition stand design, brand identity, and digital branding services." },
  icons: {
  icon: "/icon.png",
  apple: "/icon.png",
},
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ef4f25" };

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Expo Brand Wakers",
  url: siteUrl,
  description: "Exhibition stand design and fabrication, graphic design and brand identity, and web, social media and digital branding services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          {children}
          <PublicWebsiteChatbot />
        </LanguageProvider>
      </body>
    </html>
  );
}
