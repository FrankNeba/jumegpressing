import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import DeliverySection from "@/components/sections/DeliverySection";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pickup, Delivery & Online Order — Bamenda & Bambili",
  description:
    "Book laundry pickup and delivery across Bamenda and Bambili. Delivery from 500 frs, free for regular customers. Cash and mobile money accepted.",
  alternates: { canonical: "/delivery" },
  openGraph: pageOpenGraph(
    "Pickup & Delivery in Bamenda and Bambili | Jumeg Pressing",
    "Schedule laundry pickup or delivery across Bamenda and Bambili in seconds via WhatsApp.",
    "/delivery",
  ),
};

export default function Delivery() {
  return (
    <>
      <BreadcrumbJsonLd name="Pickup and delivery" path="/delivery" />
      <PageHero
        title="Pickup and delivery"
        text="We collect and return your laundry across Bamenda and Bambili."
      />
      <DeliverySection />
      <CtaBand />
    </>
  );
}
