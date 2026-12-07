import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import GallerySection from "@/components/sections/GallerySection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and flyers showcasing Jumeg Pressing laundry, ironing, and dry cleaning services in Nkwen, Bamenda.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Jumeg Pressing Bamenda",
    description: "A look at Jumeg Pressing in Nkwen, Bamenda.",
    url: "/gallery",
  },
};

export default function Gallery() {
  return (
    <>
      <BreadcrumbJsonLd name="Gallery" path="/gallery" />
      <PageHero title="Gallery" text="A look at Jumeg Pressing." />
      <GallerySection />
      <CtaBand />
    </>
  );
}
