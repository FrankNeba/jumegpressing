import { site, waLink } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="sec band">
      <div className="wrap ctaband">
        <h2>Ready to drop off your laundry?</h2>
        <div className="cta">
          <a className="btn light" href={waLink()} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
          <a className="btn outline" href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
