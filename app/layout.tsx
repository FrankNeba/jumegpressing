import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { defaultOgImage, site, waLink } from "@/lib/site";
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
    images: [defaultOgImage],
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
          title="Chat on WhatsApp"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.36-5.16-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19 0 .44-.07.69.53.25.61.86 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.21.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
