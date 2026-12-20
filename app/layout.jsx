/* eslint-disable @next/next/no-page-custom-font */
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/data/site";
import { publicAsset } from "@/lib/site-assets";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Isunga Cultural Community Tours | Kibale, Uganda",
    template: "%s | Isunga Community Tours"
  },
  description: site.description,
  keywords: [
    "Uganda cultural tours",
    "Kibale National Park tours",
    "Fort Portal community tourism",
    "Isunga tours",
    "Batooro culture",
    "Bakiga culture",
    "Uganda crater lakes"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: site.url,
    siteName: site.name,
    title: "Isunga Cultural Community Tours",
    description: site.description,
    images: [{ url: publicAsset("/images/slide-1.jpg"), width: 1920, height: 960, alt: "Isunga landscape near Kibale National Park" }]
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [publicAsset("/images/slide-1.jpg")]
  },
  icons: { icon: publicAsset("/images/isunga.png"), apple: publicAsset("/images/isunga.png") }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
