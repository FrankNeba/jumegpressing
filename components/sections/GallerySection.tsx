import Link from "next/link";
import { gallery } from "@/lib/site";

type Props = {
  isHome?: boolean;
};

export default function GallerySection({ isHome = false }: Props) {
  return (
    <section id="gallery" className="sec alt">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Gallery</p>
            <h2>A look at Jumeg Pressing</h2>
            <p className="sec-sub">
              Our flyers, services showcase and updates from the Nkwen shop.
            </p>
          </div>
          {isHome && (
            <Link className="btn ghost small" href="/gallery">
              Open Gallery Page
            </Link>
          )}
        </div>

        <ul className="gal">
          {gallery.map((g) => (
            <li key={g.src}>
              {g.type === "video" ? (
                <video src={g.src} controls preload="metadata" />
              ) : (
                <img src={g.src} alt={g.alt} loading="lazy" />
              )}
              <p className="gal-cap">{g.alt}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
