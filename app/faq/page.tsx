import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ & Customer Policies — Pricing, Turnaround & Guarantee",
  description:
    "Answers to common questions about Jumeg Pressing in Bamenda: prices from 500 frs, 6–24h express service, discounts, delivery areas, mobile money, and 10x receipt protection.",
  alternates: { canonical: "/faq" },
  openGraph: pageOpenGraph(
    "FAQ & Customer Policies | Jumeg Pressing Bamenda",
    "Pricing, turnaround times, delivery areas, payment methods, and garment protection policy.",
    "/faq",
  ),
};

export default function Faq() {
  return (
    <>
      <BreadcrumbJsonLd name="FAQ" path="/faq" />
      <FaqJsonLd />
      <PageHero
        title="Questions and policies"
        text="Answers on prices, delivery, payment, and what happens if something goes wrong."
      />
      <FaqSection />
      <CtaBand />
    </>
  );
}
