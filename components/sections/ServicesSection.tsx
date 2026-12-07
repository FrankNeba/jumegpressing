import Link from "next/link";
import { services } from "@/lib/site";

type Props = {
  isHome?: boolean;
};

export default function ServicesSection({ isHome = false }: Props) {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Services &amp; Pricing</p>
            <h2>Everything we clean and care for</h2>
            <p className="sec-sub">
              Prices start from 500 frs and depend on quantity and fabric. Designer pieces, bed spreads and blinds cost more, but stay moderate.
            </p>
          </div>
          {isHome && (
            <Link className="btn ghost small" href="/services">
              Open Services Page
            </Link>
          )}
        </div>

        <ul className="grid">
          {services.map((s, i) => (
            <li key={s.title} className="card">
              <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>

        <div className="turnaround-box">
          <div>
            <p className="kicker">Turnaround &amp; Packages</p>
            <h3>Choose the speed that fits your week</h3>
            <p>
              Whether it is routine weekly laundry or an urgent outfit for tomorrow morning, every order is registered with a receipt and agreed delivery date.
            </p>
          </div>
          <div className="plans">
            <div>
              <h4>Normal Service</h4>
              <p><b>3 to 5 working days</b></p>
            </div>
            <div>
              <h4>Express Service</h4>
              <p><b>6 to 24 hours</b></p>
            </div>
            <div className="wide">
              <h4>Discounts and packages</h4>
              <p>
                Discount on your first drop-off, special packages for long-time clients, and bulk rates for large-scale laundry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
