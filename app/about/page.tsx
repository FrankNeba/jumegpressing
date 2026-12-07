import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import AboutSection from "@/components/sections/AboutSection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Serving Bamenda Since 2009",
  description:
    "Learn about Jumeg Pressing in Nkwen, Bamenda: trusted since 2009 by households, schools, CATUC, and customers across Bamenda and Bafoussam.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Jumeg Pressing | Serving Bamenda Since 2009",
    description:
      "Trusted laundry and dry cleaning in Nkwen, Bamenda since 2009 with receipt-backed garment protection.",
    url: "/about",
  },
};

export default function About() {
  return (
    <>
      <BreadcrumbJsonLd name="About" path="/about" />
      <PageHero
        title="About Jumeg Pressing"
        text={`A Bamenda laundry business serving customers since ${site.since}.`}
      />
      <AboutSection />
      <CtaBand />
    </>
  );
}
