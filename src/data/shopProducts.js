export const shopCollections = [
  {
    slug: "stone-grinders",
    name: "Stone Grinders",
    description: "Traditional stone grinders for everyday cooking.",
    image: "/images/shop/collections/stone-grinders.jpg",
  },
  {
  slug: "stone-mortar",
  name: "Stone Mortars",
  description: "Handcrafted stone mortars for your kitchen.",
  image: "/images/shop/collections/stone-mortar.jpg",
},
  {
    slug: "garden-decor",
    name: "Garden Décor",
    description: "Stone pieces to bring character to gardens and courtyards.",
    image: "/images/shop/collections/garden-decor.jpg",
  },
  {
    slug: "mini-statues",
    name: "Mini Statues",
    description: "Small stone sculptures made for homes and gardens.",
    image: "/images/shop/collections/mini-statues.jpg",
  },
];

export const shopProducts = [
  {
    id: "mini-masala-grinder",
    collection: "stone-grinders",
    name: "Mini Masala Grinder",
    description: "A compact hand-carved grinder for fresh masalas.",
    image: "/images/shop/mini-masala-grinder.jpeg",
   sizes: [
  { name: "Small", originalPrice: 800, price: 650 },
  { name: "Medium", originalPrice: 1100, price: 900 },
],
  },
  {
    id: "classic-stone-grinder",
    collection: "stone-grinders",
    name: "Classic Stone Grinder",
    description: "A traditional grinder for regular kitchen use.",
    image: "/images/shop/classic-stone-grinder.jpg",
    sizes: [
      { name: "Medium", price: null },
      { name: "Large", price: null },
    ],
  },
  {
    id: "stone-planter",
    collection: "garden-decor",
    name: "Stone Planter",
    description: "A handcrafted stone planter for outdoor spaces.",
    image: "/images/shop/stone-planter.jpg",
    sizes: [
      { name: "Small", price: null },
      { name: "Large", price: null },
    ],
  },
  {
    id: "mini-stone-statue",
    collection: "mini-statues",
    name: "Mini Stone Statue",
    description: "A small decorative stone sculpture.",
    image: "/images/shop/mini-stone-statue.jpg",
    sizes: [
      { name: "Small", price: null },
      { name: "Medium", price: null },
    ],
  },
];