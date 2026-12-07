import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { site, waLink } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800"],
});
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Jumeg Pressing | Laundry, Ironing & Dry Cleaning in Nkwen, Bamenda",
    template: "%s | Jumeg Pressing Bamenda",
  },
  description:
    "Trusted laundry, ironing, dry cleaning, wedding gowns, carpets and blinds in Nkwen, Bamenda since 2009. Express 6–24h service & pickup/delivery across Bamenda and Bambili.",
  keywords: [
    "Jumeg Pressing",
    "laundry in Bamenda",
    "dry cleaning Bamenda",
    "pressing Nkwen Bamenda",
    "ironing service Bamenda",
    "laundry pickup and delivery Bamenda",
    "laundry Bambili",
    "wedding gown cleaning Bamenda",
    "carpet cleaning Bamenda",
    "Ghana Street Nkwen laundry",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CM",
    url: site.url,
    siteName: site.name,
    title: "Jumeg Pressing | Laundry, Ironing & Dry Cleaning in Bamenda",
    description:
      "Fresh clothes, fresh life. Washing, ironing, dry cleaning, carpets and wedding gowns in Nkwen, Bamenda since 2009. Free pickup for regular clients.",
    images: [
      {
        url: "/images/flyer-2.jpg",
        width: 707,
        height: 1000,
        alt: "Jumeg Pressing laundry and dry cleaning services in Bamenda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jumeg Pressing | Laundry, Ironing & Dry Cleaning in Bamenda",
    description:
      "Trusted laundry, ironing, dry cleaning, carpets and wedding gowns in Nkwen, Bamenda since 2009.",
    images: ["/images/flyer-2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f6e68",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <LocalBusinessJsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          className="fab"
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          WhatsApp
        </a>
      </body>
    </html>
  );
}
