import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import ContactSection from "@/components/sections/ContactSection";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Location — Ghana Street, Nkwen, Bamenda",
  description:
    "Visit Jumeg Pressing on Ghana Street, Nkwen, Bamenda (opposite Vilen Pharmacy). Call 675 376 089, message on WhatsApp, or check opening hours and directions.",
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph(
    "Contact Jumeg Pressing | Ghana Street, Nkwen, Bamenda",
    "Visit us opposite Vilen Pharmacy on Ghana Street, Nkwen, Bamenda, or reach us by phone, WhatsApp, or email.",
    "/contact",
  ),
};

export default function Contact() {
  return (
    <>
      <BreadcrumbJsonLd name="Contact" path="/contact" />
      <PageHero title="Contact us" text="Visit the shop, call, or message us on WhatsApp." />
      <ContactSection />
      <CtaBand />
    </>
  );
}
