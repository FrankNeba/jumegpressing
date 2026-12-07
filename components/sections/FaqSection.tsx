import Link from "next/link";
import { faqs } from "@/lib/site";

type Props = {
  isHome?: boolean;
};

export default function FaqSection({ isHome = false }: Props) {
  return (
    <section id="faq" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">FAQ &amp; Policies</p>
            <h2>Questions and customer policies</h2>
            <p className="sec-sub">
              Clear answers on pricing, turnaround times, delivery areas, payment methods, and our receipt-backed garment guarantee.
            </p>
          </div>
          {isHome && (
            <Link className="btn ghost small" href="/faq">
              Open FAQ Page
            </Link>
          )}
        </div>

        <div className="faq-grid">
          {faqs.map((f) => (
            <details key={f.q} className="faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
