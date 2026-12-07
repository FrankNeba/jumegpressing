import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { FaqJsonLd } from "@/components/JsonLd";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import DeliverySection from "@/components/sections/DeliverySection";
import GallerySection from "@/components/sections/GallerySection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const years = new Date().getFullYear() - site.since;
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Nkwen, Bamenda · Since {site.since}</p>
            <h1>Fresh clothes, fresh life.</h1>
            <p className="lead">
              Washing, ironing and dry cleaning for everything from socks to wedding gowns and blinds. Trusted by schools and universities, including CATUC, and by customers as far as Bafoussam.
            </p>
            <div className="cta">
              <a className="btn" href={waLink()} target="_blank" rel="noopener noreferrer">
                Order on WhatsApp
              </a>
              <a className="btn ghost" href="#delivery">
                Book pickup &amp; delivery
              </a>
              <Link className="btn ghost" href="/services">
                Explore services
              </Link>
            </div>
            <ul className="facts">
              <li>
                <b>{years}+ years</b>
                <span>in business since {site.since}</span>
              </li>
              <li>
                <b>6 to 24 hours</b>
                <span>express turnaround</span>
              </li>
              <li>
                <b>Free pickup</b>
                <span>for regular clients</span>
              </li>
            </ul>
          </div>
          <div className="hero-img">
            <img
              src="/images/flyer-2.jpg"
              alt="Jumeg Pressing services"
              width={707}
              height={1000}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <ServicesSection isHome />
      <AboutSection isHome />
      <DeliverySection isHome />
      <GallerySection isHome />
      <FaqSection isHome />
      <ContactSection isHome />
      <CtaBand />
      <FaqJsonLd />
    </>
  );
}
