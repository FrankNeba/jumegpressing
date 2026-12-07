// Edit this file to update the whole website.
export type GalleryItem = { type: "image" | "video"; src: string; alt: string };
export type Service = { title: string; text: string };

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://jumegpressing.com");

export const site = {
  name: "Jumeg Pressing",
  tagline: "Fresh clothes, fresh life.",
  url: rawSiteUrl.replace(/\/$/, ""),
  since: 2009,
  address: "Ghana Street, Nkwen, Bamenda (opposite Vilen Pharmacy)",
  areaServed: ["Bamenda", "Nkwen", "Bambili", "Bafoussam"],
  mapQuery: "Jumeg Pressing, Ghana Street, Nkwen, Bamenda, Cameroon",
  phone: "+237675376089",
  phoneDisplay: "675 376 089",
  whatsapp: [
    { number: "237653151283", display: "653 151 283" },
    { number: "237670445507", display: "670 445 507" },
  ],
  emails: ["jumegpressing@gmail.com", "jumheidintsi5@gmail.com"],
  hours: [
    { days: "Tuesday to Saturday", time: "9:00 am – 6:00 pm" },
    { days: "Sunday", time: "12:00 pm – 6:00 pm" },
    { days: "Monday", time: "Closed" },
  ],
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pickup and delivery", href: "/delivery" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const services: Service[] = [
  { title: "Washing", text: "Everyday clothes, uniforms and linen, from socks to bed covers." },
  { title: "Ironing", text: "Crisp, neatly pressed shirts, trousers and dresses." },
  { title: "Dry cleaning", text: "Careful treatment for suits, designer pieces and delicate fabrics." },
  { title: "Wedding gowns and occasion dresses", text: "Dresses of every type, for every occasion." },
  { title: "Blankets, bed covers and blinds", text: "Large items that will not fit in a home machine." },
  { title: "Carpets", text: "Deep cleaning for carpets and rugs." },
  { title: "Stain removal", text: "Targeted treatment for tough stains." },
  { title: "Large-scale laundry", text: "Schools, institutions and businesses, with bulk discounts." },
  { title: "Business consultation", text: "Advice for people starting or running a laundry business." },
];

export const steps: Service[] = [
  { title: "Drop off or request pickup", text: "Come to the shop, call, send a WhatsApp or SMS, or book on this website." },
  { title: "We register your clothes", text: "Every order gets a receipt and an agreed delivery date." },
  { title: "We wash, press and finish", text: "Normal orders take 3 to 5 working days. Express takes 6 to 24 hours." },
  { title: "Collect or get delivery", text: "Pick up at the shop or we deliver to your chosen location." },
];

export const faqs: { q: string; a: string }[] = [
  { q: "How much does it cost?", a: "Prices start from 500 frs and depend on quantity and fabric. Designer pieces, bed spreads and blinds cost more, but stay moderate. Message us for a quote." },
  { q: "How long does an order take?", a: "Normal service takes 3 to 5 working days. Express service takes 6 to 24 hours." },
  { q: "Do you offer discounts?", a: "Yes. We give discounts on your first drop-off and on large-scale laundry, and special packages for long-time clients." },
  { q: "Which areas do you deliver to?", a: "All of Bamenda and Bambili. Delivery starts from 500 frs depending on your location, and is free for long-term customers. You can also send laundry from other towns." },
  { q: "How do I pay?", a: "We accept cash and mobile money." },
  { q: "What if you lose or damage my clothes?", a: "If you have your receipt, we pay for the loss or damage, up to 10 times the washing cost. For example, if washing costs 1,000 frs, we pay up to 10,000 frs for the item." },
  { q: "What if I do not collect my clothes?", a: "We are responsible for uncollected clothes for 6 days after the agreed delivery date." },
  { q: "How do I place an order?", a: "Drop off at the shop, call, send a WhatsApp or SMS, or use the order form on the Pickup and delivery page." },
];

export const gallery: GalleryItem[] = [
  // Add photos or videos here (files go in /public).
  { type: "image", src: "/images/flyer-2.jpg", alt: "Jumeg Pressing services flyer" },
  { type: "image", src: "/images/flyer-1.jpg", alt: "Jumeg Pressing: fresh clothes, fresh life" },
];

export const waLink = (text = "Hello Jumeg Pressing, I would like to place an order."): string =>
  `https://wa.me/${site.whatsapp[0].number}?text=${encodeURIComponent(text)}`;

export const defaultOgImage = {
  url: "/images/flyer-2.jpg",
  width: 707,
  height: 1000,
  type: "image/jpeg",
  alt: "Jumeg Pressing laundry and dry cleaning services in Bamenda",
};

export function pageOpenGraph(title: string, description: string, url: string) {
  return {
    type: "website" as const,
    locale: "en_CM",
    siteName: site.name,
    url,
    title,
    description,
    images: [defaultOgImage],
  };
}
