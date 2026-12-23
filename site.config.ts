import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "DOXAZO",
  shortName: "DOXAZO",
  tagline: "Homemade, authentic Nigerian dishes and freshly grilled food in Oshawa and Durham.",
  category: "Nigerian home food",
  schemaType: "FoodEstablishment",
  area: "Oshawa, ON",
  siteUrl: "https://doxazo-foods-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "warm-food",
    colors: { accent: "#e07b1f" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Nigerian home food in Oshawa and Durham",
    headline: "The true taste of Nigeria",
    subhead: "DOXAZO makes homemade, authentic Nigerian local dishes, including grill boxes with grilled fish, turkey, shrimp and roasted corn, freshly made to order. We deliver, and you can DM to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/doxazo_foods" },
    images: [
      { src: "/images/post-1.jpg", alt: "DOXAZO grill box with grilled fish, turkey, shrimp, roasted corn and yam", width: 1448, height: 1931 },
      { src: "/images/post-6.jpg", alt: "Grill box packed with grilled fish, corn, shrimp and fried sides", width: 1448, height: 1931 },
      { src: "/images/post-5.jpg", alt: "DOXAZO box with grilled fish, corn and sides", width: 3145, height: 4096 },
    ],
    secondaryCta: { label: "See the food", href: "#gallery" },
  },

  highlights: [
    "Grill boxes",
    "Grilled fish and turkey",
    "Grilled shrimp and roasted corn",
    "Freshly made to order",
    "Delivery available",
  ],

  about: {
    title: "Fresh off the grill, packed with care",
    body: [
      "DOXAZO brings you the true taste of Nigeria with homemade and authentic local dishes, from Nigerian style grilled fish, turkey, shrimp and corn to hearty sides.",
      "Every DOXAZO box is prepared fresh to order. Whether you are at home, at work, or just do not feel like cooking, we deliver.",
    ],
    image: { src: "/images/post-4.jpg", alt: "Assorted Nigerian grilled food and sides in a box", width: 3072, height: 4096 },
  },

  menu: {
    label: "Menu",
    title: "Grill boxes",
    variant: "list",
    showPrices: false,
    priceNote: "Send us a DM to pre order and ask about the current menu and prices.",
    groups: [
      {
        title: "Grill box favourites",
        items: [
          { name: "Grilled fish", description: "Freshly grilled Nigerian style fish." },
          { name: "Grilled turkey", description: "Juicy grilled turkey." },
          { name: "Grilled shrimp", description: "Grilled shrimp, done nicely." },
          { name: "Roasted corn", description: "Sweet roasted corn." },
        ],
      },
    ],
    footnote: "Oshawa and Durham. Delivery available. DM to order.",
  },

  gallery: {
    title: "From our grill",
    items: [
      { src: "/images/post-1.jpg", width: 1448, height: 1931, alt: "Grill box with grilled fish, turkey, shrimp, corn and yam", caption: "Grill box", href: "https://www.instagram.com/p/DdrNiW_RUB7/" },
      { src: "/images/post-6.jpg", width: 1448, height: 1931, alt: "Grill box with grilled fish, corn and shrimp", caption: "Fresh off the grill", href: "https://www.instagram.com/p/DavDSWdxzps/" },
      { src: "/images/post-7.jpg", width: 3072, height: 4096, alt: "Grill box with grilled fish, corn, yam and sides", caption: "Grill box with sides", href: "https://www.instagram.com/p/DaaqYUvkRva/" },
      { src: "/images/post-5.jpg", width: 3145, height: 4096, alt: "DOXAZO box with grilled fish and corn", caption: "Packed with care", href: "https://www.instagram.com/p/Da0GcTUx6Np/" },
      { src: "/images/post-4.jpg", width: 3072, height: 4096, alt: "Assorted grilled food and sides", caption: "Assorted grill box", href: "https://www.instagram.com/p/Dbbp1kMhEi5/" },
      { src: "/images/post-3.jpg", width: 720, height: 1280, alt: "Grilled fish on the grill", caption: "On the grill", href: "https://www.instagram.com/p/DctR6GCxBRn/" },
      { src: "/images/post-2.jpg", width: 640, height: 1136, alt: "Grilled fish on the grill with a message", caption: "Grilling", href: "https://www.instagram.com/p/DdO5UekR2H9/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "doxazo_foods",
    embeds: ["https://www.instagram.com/p/DdrNiW_RUB7/", "https://www.instagram.com/p/DavDSWdxzps/", "https://www.instagram.com/p/DctR6GCxBRn/"],
  },

  order: {
    label: "Order",
    title: "Order your grill box",
    intro: "Send us a DM to pre order your grill box. Delivery is available.",
    headerCtaLabel: "Order",
    dmMessage: "Hi DOXAZO! I would like to place an order.\nItems:\nDate:\nDelivery or pickup:",
    links: [
      { label: "DM to order", href: "https://ig.me/m/doxazo_foods" },
    ],
    note: "Oshawa and Durham, ON. DM to order.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send us a DM to pre order." },
    { q: "What is in a grill box?", a: "Grill boxes feature grilled fish, grilled turkey, grilled shrimp and roasted corn, with sides." },
    { q: "Do you deliver?", a: "Yes, we deliver." },
    { q: "Where are you based?", a: "Oshawa and Durham, ON." },
  ],

  contact: {
    title: "Contact",
    area: "Oshawa and Durham, ON",
    socials: [
    ],
  },

  seo: {
    title: "DOXAZO | Nigerian homemade grilled food in Oshawa",
    description: "Homemade, authentic Nigerian local dishes in Oshawa and Durham, including grill boxes with grilled fish, turkey, shrimp and roasted corn. Delivery available. DM to order.",
    keywords: ["Nigerian food Oshawa", "grilled fish Oshawa", "Nigerian grill box Durham", "DOXAZO"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
