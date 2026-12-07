import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Laundry, Ironing & Dry Cleaning in Bamenda`,
    short_name: site.name,
    description:
      "Trusted laundry, ironing, dry cleaning, carpets and wedding gowns in Nkwen, Bamenda since 2009.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f6e68",
    icons: [
      {
        src: "/images/flyer-2.jpg",
        sizes: "707x1000",
        type: "image/jpeg",
      },
    ],
  };
}
