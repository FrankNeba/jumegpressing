import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <div>
          <h3>{site.name}</h3>
          <p>{site.address}</p>
          <p>Serving Bamenda, Bambili and beyond since {site.since}.</p>
        </div>
        <div>
          <h3>Pages</h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Direct Contact</h3>
          <p>
            Phone: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          </p>
          {site.whatsapp.map((w) => (
            <p key={w.number}>
              WhatsApp:{" "}
              <a
                href={`https://wa.me/${w.number}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {w.display}
              </a>
            </p>
          ))}
          {site.emails.map((e) => (
            <p key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </p>
          ))}
        </div>
        <div>
          <h3>Opening Hours</h3>
          {site.hours.map((h) => (
            <p key={h.days}>
              {h.days}: {h.time}
            </p>
          ))}
        </div>
      </div>
      <div className="wrap copy">
        <span>
          © {new Date().getFullYear()} {site.name}. Your clothes deserve it.
        </span>
        <span>Nkwen, Bamenda · Cameroon</span>
      </div>
    </footer>
  );
}
