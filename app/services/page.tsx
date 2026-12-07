import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import ServicesSection from "@/components/sections/ServicesSection";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Prices — Washing, Ironing, Dry Cleaning, Carpets",
  description:
    "Laundry services in Bamenda starting from 500 frs: washing, ironing, dry cleaning, wedding gowns, blankets, carpets, stain removal, and bulk institutional laundry. Express 6–24h available.",
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph(
    "Services & Prices | Jumeg Pressing Bamenda",
    "Washing, ironing, dry cleaning, wedding gowns, carpets and blinds in Nkwen, Bamenda starting from 500 frs.",
    "/services",
  ),
};

export default function Services() {
  return (
    <>
      <BreadcrumbJsonLd name="Services" path="/services" />
      <PageHero
        title="Services and prices"
        text="Prices start from 500 frs and depend on quantity and fabric. Designer pieces, bed spreads and blinds cost more, but stay moderate."
      />
      <ServicesSection />
      <CtaBand />
    </>
  );
}
