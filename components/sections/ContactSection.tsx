import Link from "next/link";
import { site } from "@/lib/site";

type Props = {
  isHome?: boolean;
};

export default function ContactSection({ isHome = false }: Props) {
  return (
    <section id="contact" className="sec alt">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Visit or Contact Us</p>
            <h2>Find us in Nkwen, Bamenda</h2>
            <p className="sec-sub">
              Visit the shop, call us directly, send an email, or message us on WhatsApp.
            </p>
          </div>
          {isHome && (
            <Link className="btn ghost small" href="/contact">
              Open Contact Page
            </Link>
          )}
        </div>

        <div className="contact">
          <div>
            <div className="contact-cards">
              <div className="contact-item">
                <strong>Address</strong>
                <p>{site.address}</p>
              </div>
              <div className="contact-item">
                <strong>Phone</strong>
                <p>
                  <a className="link" href={`tel:${site.phone}`}>
                    Call {site.phoneDisplay}
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <strong>WhatsApp</strong>
                <p>
                  {site.whatsapp.map((w, i) => (
                    <span key={w.number}>
                      {i ? " · " : ""}
                      <a
                        className="link"
                        href={`https://wa.me/${w.number}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {w.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
              <div className="contact-item">
                <strong>Email</strong>
                <p>
                  {site.emails.map((e, i) => (
                    <span key={e}>
                      {i ? " · " : ""}
                      <a className="link" href={`mailto:${e}`}>
                        {e}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <h3>Opening hours</h3>
            <dl className="hours">
              {site.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>

            <a
              className="btn"
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>

          <iframe
            title="Map to Jumeg Pressing"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
          />
        </div>
      </div>
    </section>
  );
}
