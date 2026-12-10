const PHONE = "8856998493";
const WHATSAPP = "918856998493";
const MAPS = "https://maps.app.goo.gl/N4PiSTtxJe2dZ5uY9?g_st=aw";

export interface NavItem {
  label: string;
  href: string;
}

export interface ProductItem {
  tag: string;
  brand: string;
  condition: string;
  storage: string;
  name: string;
  desc: string;
  price: number;
  mrp: number;
}

export const CONTENT = {
  brand: "SDM MOBILE",
  tagline: "Second-hand mobiles, accessories and trusted repairs with pickup & drop.",
  seo: {
    title: "SDM Mobile — Second-hand Mobiles, Accessories & Repair",
    description:
      "Buy trusted second-hand mobiles and accessories, daily offers, and book repairs with pickup & drop at SDM Mobile.",
  },

  contact: {
    phone: PHONE,
    whatsapp: WHATSAPP,
    mapsUrl: MAPS,
    address:
      "Shop No: 07, Ground Floor, Shyam Avenue, Opp. Navjivan Flat, Nr. Radhe Park, Old Asopalav Society Road, Vatva, Ahmedabad - 382440",
  },

  nav: [
    { label: "Buy Second-hand Phone", href: "/products" },
    { label: "Accessories", href: "/products" },
    { label: "Book Repair", href: "/bookrepair" },
    { label: "Daily Offers", href: "/offers" },
  ] as NavItem[],

  topBar: [
    { label: "Our Store", href: MAPS },
    { label: PHONE, href: `tel:${PHONE}` },
  ] as NavItem[],

  hero: {
    title: "Buy second-hand phone",
    subtitle: "Checked, trusted phones at the best price",
    cta: { label: "Buy Now", href: "/second-hand-mobile" },
  },

  services: [
    { label: "Buy Phone", href: "/products" },
    { label: "Accessories", href: "/products" },
    { label: "Book Repair", href: "/bookrepair" },
    { label: "Pickup & Drop", href: "/bookrepair" },
    { label: "Daily Offers", href: "/offers" },
    { label: "New Arrivals", href: "/products" },
  ] as NavItem[],

  newArrivals: [
    {
      tag: "New Arrival",
      brand: "Apple",
      condition: "Excellent",
      storage: "64GB",
      name: "iPhone 12 (64GB)",
      desc: "Battery 88%, original display, 3 months shop warranty",
      price: 28999,
      mrp: 45000,
    },
    {
      tag: "New Arrival",
      brand: "Samsung",
      condition: "Good",
      storage: "128GB",
      name: "Samsung Galaxy S21 FE",
      desc: "Minor scratches, full kit",
      price: 19499,
      mrp: 32000,
    },
    {
      tag: "New Arrival",
      brand: "Generic",
      condition: "New",
      storage: "",
      name: "Fast Charger 33W",
      desc: "Type-C fast charger with cable",
      price: 499,
      mrp: 999,
    },
  ] as ProductItem[],

  enquireMessage: (name: string, price: number) =>
    `Namaste! I am interested in ${name} (₹${price.toLocaleString("en-IN")}). Is it available?`,

  enquireLink: (name: string, price: number) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      `Namaste! I am interested in ${name} (₹${price.toLocaleString("en-IN")}). Is it available?`
    )}`,

  visitStore: { title: "Visit our store", cta: "Get Directions" },
  footer: {
    visit: "Visit us",
    contact: "Contact",
    owner: "Shop owner",
    copyright: "© 2026 SDM Mobile",
  },
};