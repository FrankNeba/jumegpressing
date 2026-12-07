import Link from "next/link";
import { site } from "@/lib/site";

type Props = {
  isHome?: boolean;
};

export default function AboutSection({ isHome = false }: Props) {
  const years = new Date().getFullYear() - site.since;

  return (
    <section id="about" className="sec alt">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">About Jumeg Pressing</p>
            <h2>Trusted in Bamenda for {years} years</h2>
            <p className="sec-sub">
              Serving households, busy professionals, schools, universities and businesses since {site.since}.
            </p>
          </div>
          {isHome && (
            <Link className="btn ghost small" href="/about">
              Open About Page
            </Link>
          )}
        </div>

        <div className="two">
          <div>
            <h3>Our story</h3>
            <p>
              Jumeg Pressing opened in Nkwen, Bamenda in {site.since}. In {years} years we have grown from a neighbourhood pressing shop into a full-service laundry that handles everything from small garments to large household items.
            </p>
            <p>
              If it is made of fabric and needs washing, we take it: dresses for every occasion, wedding gowns, uniforms, blankets, bed covers, carpets and blinds.
            </p>
            <p>
              We also serve schools, universities and other institutions, and advise people who want to start or improve a laundry business.
            </p>

            <div className="stat-row">
              <div className="stat-card">
                <b>Since {site.since}</b>
                <span>{years}+ years of care</span>
              </div>
              <div className="stat-card">
                <b>CATUC &amp; more</b>
                <span>Trusted by institutions</span>
              </div>
              <div className="stat-card">
                <b>Up to 10×</b>
                <span>Receipt-backed protection</span>
              </div>
            </div>
          </div>

          <div className="panel">
            <h3>Why customers choose us</h3>
            <ul className="policy">
              <li>Trusted by institutions, schools and universities, including CATUC.</li>
              <li>Customers travel from other towns, such as Bafoussam.</li>
              <li>Fair, moderate prices, with discounts for first-time and large-scale clients.</li>
              <li>Express service in 6 to 24 hours when you need clothes fast.</li>
              <li>Receipts, and compensation if we lose or damage your item.</li>
              <li>Business consultation for people starting or running a laundry business.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
