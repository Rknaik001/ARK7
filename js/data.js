/*
========================================================
ARK 7 — DATA FILE
========================================================
ONLY put product/content data here.

When you add a new product:
1. Copy one product object.
2. Change id, name, slug, price, images, description, etc.
3. Save the file.
4. The Shop page will automatically show it.

You normally DO NOT need to touch app.js for a new product.
========================================================
*/

const SIZES = ["XS", "S", "M", "L", "XL"];

const COLORS = {
  neutral: [
    { name: "Black", hex: "#14161A" },
    { name: "Stone", hex: "#E2E0D9" }
  ],
  deep: [
    { name: "Charcoal", hex: "#0B0D0F" },
    { name: "Slate", hex: "#3F5964" }
  ]
};

const CATEGORY_LABELS = {
  tshirt: "T-Shirts",
  hoodie: "Hoodies",
  sweatshirt: "Sweatshirts"
};

function makeVariants(colors, stock = 12) {
  const variants = [];
  SIZES.forEach(size => {
    colors.forEach(color => {
      variants.push({
        size,
        color: color.name,
        stock
      });
    });
  });
  return variants;
}

const PRODUCTS = [
  {
    id: "p1",
    name: "Refuge Tee",
    slug: "refuge-tee",
    price: 42,
    images: [
      "https://picsum.photos/seed/ark7-p1-a/700/875",
      "https://picsum.photos/seed/ark7-p1-b/700/875"
    ],
    description: "A heavyweight cotton tee with a minimal chestprint, built for everyday wear.",
    category: "tshirt",
    sizes: SIZES,
    colors: COLORS.neutral,
    variants: makeVariants(COLORS.neutral),
    featured: true,
    newArrival: true
  },

  {
    id: "p2",
    name: "Horizon Hoodie",
    slug: "horizon-hoodie",
    price: 88,
    images: [
      "https://picsum.photos/seed/ark7-p2-a/700/875",
      "https://picsum.photos/seed/ark7-p2-b/700/875"
    ],
    description: "Brushed fleece hoodie in a relaxed fit, with subtle tonal detailing.",
    category: "hoodie",
    sizes: SIZES,
    colors: COLORS.neutral,
    variants: makeVariants(COLORS.neutral),
    featured: true,
    newArrival: false
  },

  {
    id: "p3",
    name: "Seven Crewneck",
    slug: "seven-crewneck",
    price: 76,
    images: [
      "https://picsum.photos/seed/ark7-p3-a/700/875",
      "https://picsum.photos/seed/ark7-p3-b/700/875"
    ],
    description: "Midweight crewneck sweatshirt with a small woven ARK 7 monogram at the cuff.",
    category: "sweatshirt",
    sizes: SIZES,
    colors: COLORS.deep,
    variants: makeVariants(COLORS.deep),
    featured: true,
    newArrival: false
  },

  {
    id: "p4",
    name: "Dawn Tee",
    slug: "dawn-tee",
    price: 42,
    images: [
      "https://picsum.photos/seed/ark7-p4-a/700/875",
      "https://picsum.photos/seed/ark7-p4-b/700/875"
    ],
    description: "Lightweight tee with a soft hand-feel and clean silhouette.",
    category: "tshirt",
    sizes: SIZES,
    colors: COLORS.neutral,
    variants: makeVariants(COLORS.neutral),
    featured: false,
    newArrival: true
  },

  {
    id: "p5",
    name: "Vessel Hoodie",
    slug: "vessel-hoodie",
    price: 92,
    images: [
      "https://picsum.photos/seed/ark7-p5-a/700/875",
      "https://picsum.photos/seed/ark7-p5-b/700/875"
    ],
    description: "Heavyweight hoodie in a boxier cut with dropped shoulders.",
    category: "hoodie",
    sizes: SIZES,
    colors: COLORS.deep,
    variants: makeVariants(COLORS.deep),
    featured: false,
    newArrival: true
  },

  {
    id: "p6",
    name: "Passage Tee",
    slug: "passage-tee",
    price: 44,
    images: [
      "https://picsum.photos/seed/ark7-p6-a/700/875",
      "https://picsum.photos/seed/ark7-p6-b/700/875"
    ],
    description: "Garment-dyed tee with a slightly cropped, boxy fit.",
    category: "tshirt",
    sizes: SIZES,
    colors: COLORS.deep,
    variants: makeVariants(COLORS.deep),
    featured: false,
    newArrival: false
  }
];
