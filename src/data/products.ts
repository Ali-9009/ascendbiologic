// Prices, stock, and badges are fictional development data and must be replaced with verified data before production.
// =====================================
// ASCEND BIOLOGIC PRODUCT DATA
// =====================================

import type { Product, ProductVariant } from "@/types";

// [dosage, image file, price, compare-at price, extra image files]
type VariantRow = [
  dosage: string,
  filename: string,
  price: number,
  compareAt: number,
  alternateImages?: string[],
];

// Helper to generate product variants
const createVariants = (slug: string, variants: VariantRow[]): ProductVariant[] =>
  variants.map(
    ([dosage, filename, price, compareAt, alternateImages = []]) => ({
      id: `${slug}-${dosage.toLowerCase().replace(/\s+/g, "")}`,
      label: dosage,
      price,
      compareAt,
      inStock: true,
      image: `/products/${filename}`,

      ...(alternateImages.length
        ? {
            images: [filename, ...alternateImages].map(
              (name) => `/products/${name}`
            ),
          }
        : {}),
    })
  );

const catalog: Product[] = [
  // =====================================
  // 1. AMINO-1MQ
  // =====================================
  {
    id: "1",
    slug: "amino-1mq",
    name: "Amino-1MQ",
    category: "Research Compounds",
    description:
      "Amino-1MQ listed for laboratory research and scientific analysis only.",
    image: "/products/amino-1mq.webp",
    badge: "Featured",

    variants: createVariants("amino-1mq", [
      ["10mg", "amino-1mq.webp", 49, 64, ["amino-1mq-2.webp"]],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 2. AOD-9604
  // =====================================
  {
    id: "2",
    slug: "aod-9604",
    name: "AOD-9604",
    category: "Research Peptides",
    description:
      "AOD-9604 listed for laboratory research and scientific analysis only.",
    image: "/products/aod-9604.webp",
    badge: "New",

    variants: createVariants("aod-9604", [
      ["5mg", "aod-9604.webp", 39, 52, ["aod-9604-2.webp"]],
      ["10mg", "aod-9604.webp", 68, 84, ["aod-9604-2.webp"]],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 3. BPC-157
  // =====================================
  {
    id: "3",
    slug: "bpc-157",
    name: "BPC-157",
    category: "Research Peptides",
    description:
      "BPC-157 listed for laboratory research and scientific analysis only.",
    image: "/products/bpc-157.webp",
    badge: "Best Seller",

    variants: createVariants("bpc-157", [["10mg", "bpc-157.webp", 45, 59]]),

    defaultVariant: 0,
  },

  // =====================================
  // 4. CAGRILINTIDE
  // =====================================
  {
    id: "4",
    slug: "cagrilintide",
    name: "Cagrilintide",
    category: "Research Peptides",
    description:
      "Cagrilintide listed for laboratory research and scientific analysis only.",
    image: "/products/cagrilintide.webp",
    badge: null,

    variants: createVariants("cagrilintide", [
      ["10mg", "cagrilintide.webp", 92, 115],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 5. CJC-1295 NO DAC
  // =====================================
  {
    id: "5",
    slug: "cjc-1295-no-dac",
    name: "CJC-1295 No DAC",
    category: "Research Peptides",
    description:
      "CJC-1295 No DAC listed for laboratory research and scientific analysis only.",
    image: "/products/cjc-1295-no-dac.webp",
    badge: null,

    variants: createVariants("cjc-1295-no-dac", [
      ["10mg", "cjc-1295-no-dac.webp", 54, 69],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 6. DSIP
  // =====================================
  {
    id: "6",
    slug: "dsip",
    name: "DSIP",
    category: "Research Peptides",
    description:
      "DSIP listed for laboratory research and scientific analysis only.",
    image: "/products/dsip.webp",
    badge: null,

    variants: createVariants("dsip", [["5mg", "dsip.webp", 35, 47]]),

    defaultVariant: 0,
  },

  // =====================================
  // 7. EPITHALON
  // =====================================
  {
    id: "7",
    slug: "epithalon",
    name: "Epithalon",
    category: "Research Peptides",
    description:
      "Epithalon listed for laboratory research and scientific analysis only.",
    image: "/products/epithalon.webp",
    badge: null,

    variants: createVariants("epithalon", [["10mg", "epithalon.webp", 49, 63]]),

    defaultVariant: 0,
  },

  // =====================================
  // 8. GHK-CU
  // =====================================
  {
    id: "8",
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Research Peptides",
    description:
      "GHK-Cu listed for laboratory research and scientific analysis only.",
    image: "/products/ghk-cu.webp",
    badge: "Sale",

    variants: createVariants("ghk-cu", [
      ["50mg", "ghk-cu.webp", 42, 56, ["ghk-cu-2.webp"]],
      ["100mg", "ghk-cu.webp", 72, 89, ["ghk-cu-2.webp"]],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 9. GLOW
  // =====================================
  {
    id: "9",
    slug: "glow",
    name: "Glow",
    category: "Research Peptides",
    description:
      "Glow listed for laboratory research and scientific analysis only.",
    image: "/products/glow.webp",
    badge: null,

    variants: createVariants("glow", [["70mg", "glow.webp", 79, 99]]),

    defaultVariant: 0,
  },

  // =====================================
  // 10. GLUTATHIONE
  // =====================================
  {
    id: "10",
    slug: "glutathione",
    name: "Glutathione",
    category: "Research Compounds",
    description:
      "Glutathione listed for laboratory research and scientific analysis only.",
    image: "/products/glutathione.webp",
    badge: null,

    variants: createVariants("glutathione", [
      ["1500mg", "glutathione.webp", 64, 82],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 11. GONADORELIN
  // =====================================
  {
    id: "11",
    slug: "gonadorelin",
    name: "Gonadorelin",
    category: "Research Peptides",
    description:
      "Gonadorelin listed for laboratory research and scientific analysis only.",
    image: "/products/gonadorelin.webp",
    badge: null,

    variants: createVariants("gonadorelin", [
      ["5mg", "gonadorelin.webp", 38, 51],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 12. HCG
  // =====================================
  {
    id: "12",
    slug: "hcg",
    name: "HCG",
    category: "Research Peptides",
    description:
      "HCG listed for laboratory research and scientific analysis only.",
    image: "/products/hcg.webp",
    badge: null,

    variants: createVariants("hcg", [["5000 IU", "hcg.webp", 58, 74]]),

    defaultVariant: 0,
  },

  // =====================================
  // 13. IGF-1 LR3
  // =====================================
  {
    id: "13",
    slug: "igf-1-lr3",
    name: "IGF-1 LR3",
    category: "Research Peptides",
    description:
      "IGF-1 LR3 listed for laboratory research and scientific analysis only.",
    image: "/products/igf-1-lr3.webp",
    badge: null,

    variants: createVariants("igf-1-lr3", [["1mg", "igf-1-lr3.webp", 89, 109]]),

    defaultVariant: 0,
  },

  // =====================================
  // 14. IPAMORELIN
  // =====================================
  {
    id: "14",
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "Research Peptides",
    description:
      "Ipamorelin listed for laboratory research and scientific analysis only.",
    image: "/products/ipamorelin.webp",
    badge: null,

    variants: createVariants("ipamorelin", [
      ["10mg", "ipamorelin.webp", 52, 67],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 15. KLOW
  // =====================================
  {
    id: "15",
    slug: "klow",
    name: "Klow",
    category: "Research Peptides",
    description:
      "Klow listed for laboratory research and scientific analysis only.",
    image: "/products/klow.webp",
    badge: null,

    variants: createVariants("klow", [["80mg", "klow.webp", 84, 105]]),

    defaultVariant: 0,
  },

  // =====================================
  // 16. KPV
  // =====================================
  {
    id: "16",
    slug: "kpv",
    name: "KPV",
    category: "Research Peptides",
    description:
      "KPV listed for laboratory research and scientific analysis only.",
    image: "/products/kpv.webp",
    badge: null,

    variants: createVariants("kpv", [["10mg", "kpv.webp", 43, 57]]),

    defaultVariant: 0,
  },

  // =====================================
  // 17. L-CARNITINE
  // =====================================
  {
    id: "17",
    slug: "l-carnitine",
    name: "L-Carnitine",
    category: "Research Compounds",
    description:
      "L-Carnitine listed for laboratory research and scientific analysis only.",
    image: "/products/l-carnitine.webp",
    badge: null,

    variants: createVariants("l-carnitine", [
      ["600mg", "l-carnitine.webp", 48, 62],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 18. MELANOTAN II
  // =====================================
  {
    id: "18",
    slug: "melanotan-ii",
    name: "Melanotan II",
    category: "Research Peptides",
    description:
      "Melanotan II listed for laboratory research and scientific analysis only.",
    image: "/products/melanotan-ii.webp",
    badge: null,

    variants: createVariants("melanotan-ii", [
      ["10mg", "melanotan-ii.webp", 46, 61],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 19. MOTS-C
  // =====================================
  {
    id: "19",
    slug: "mots-c",
    name: "MOTS-C",
    category: "Research Peptides",
    description:
      "MOTS-C listed for laboratory research and scientific analysis only.",
    image: "/products/mots-c.webp",
    badge: null,

    variants: createVariants("mots-c", [["10mg", "mots-c.webp", 78, 96]]),

    defaultVariant: 0,
  },

  // =====================================
  // 20. NAD+
  // =====================================
  {
    id: "20",
    slug: "nad-plus",
    name: "NAD+",
    category: "Research Compounds",
    description:
      "NAD+ listed for laboratory research and scientific analysis only.",
    image: "/products/nad-plus.webp",
    badge: null,

    variants: createVariants("nad-plus", [["500mg", "nad-plus.webp", 67, 85]]),

    defaultVariant: 0,
  },

  // =====================================
  // 21. PT-141
  // =====================================
  {
    id: "21",
    slug: "pt-141",
    name: "PT-141",
    category: "Research Peptides",
    description:
      "PT-141 listed for laboratory research and scientific analysis only.",
    image: "/products/pt-141.webp",
    badge: null,

    variants: createVariants("pt-141", [["10mg", "pt-141.webp", 51, 65]]),

    defaultVariant: 0,
  },

  // =====================================
  // 22. RETATRUTIDE
  // =====================================
  {
    id: "22",
    slug: "retatrutide",
    name: "Retatrutide",
    category: "Research Peptides",
    description:
      "Retatrutide listed for laboratory research and scientific analysis only.",
    image: "/products/retatrutide.webp",
    badge: "Featured",

    variants: createVariants("retatrutide", [
      [
        "10mg",
        "retatrutide.webp",
        99,
        125,
        ["retatrutide-2.webp", "retatrutide-3.webp"],
      ],
      [
        "20mg",
        "retatrutide.webp",
        169,
        209,
        ["retatrutide-2.webp", "retatrutide-3.webp"],
      ],
      [
        "30mg",
        "retatrutide.webp",
        229,
        279,
        ["retatrutide-2.webp", "retatrutide-3.webp"],
      ],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 23. SELANK
  // =====================================
  {
    id: "23",
    slug: "selank",
    name: "Selank",
    category: "Research Peptides",
    description:
      "Selank listed for laboratory research and scientific analysis only.",
    image: "/products/selank.webp",
    badge: null,

    variants: createVariants("selank", [["10mg", "selank.webp", 48, 63]]),

    defaultVariant: 0,
  },

  // =====================================
  // 24. SEMAGLUTIDE
  // =====================================
  {
    id: "24",
    slug: "semaglutide",
    name: "Semaglutide",
    category: "Research Peptides",
    description:
      "Semaglutide listed for laboratory research and scientific analysis only.",
    image: "/products/semaglutide.webp",
    badge: "Best Seller",

    variants: createVariants("semaglutide", [
      ["10mg", "semaglutide.webp", 88, 110],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 25. SEMAX
  // =====================================
  {
    id: "25",
    slug: "semax",
    name: "Semax",
    category: "Research Peptides",
    description:
      "Semax listed for laboratory research and scientific analysis only.",
    image: "/products/semax.webp",
    badge: null,

    variants: createVariants("semax", [["10mg", "semax.webp", 47, 61]]),

    defaultVariant: 0,
  },

  // =====================================
  // 26. SERMORELIN ACETATE
  // =====================================
  {
    id: "26",
    slug: "sermorelin-acetate",
    name: "Sermorelin Acetate",
    category: "Research Peptides",
    description:
      "Sermorelin Acetate listed for laboratory research and scientific analysis only.",
    image: "/products/sermorelin-acetate.webp",
    badge: null,

    variants: createVariants("sermorelin-acetate", [
      ["10mg", "sermorelin-acetate.webp", 57, 73],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 27. SLU-PP-332
  // =====================================
  {
    id: "27",
    slug: "slu-pp-332",
    name: "SLU-PP-332",
    category: "Research Compounds",
    description:
      "SLU-PP-332 listed for laboratory research and scientific analysis only.",
    image: "/products/slu-pp-332.webp",
    badge: null,

    variants: createVariants("slu-pp-332", [
      ["10mg", "slu-pp-332.webp", 69, 87],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 28. SNAP-8
  // =====================================
  {
    id: "28",
    slug: "snap-8",
    name: "SNAP-8",
    category: "Research Peptides",
    description:
      "SNAP-8 listed for laboratory research and scientific analysis only.",
    image: "/products/snap-8.webp",
    badge: null,

    variants: createVariants("snap-8", [["10mg", "snap-8.webp", 44, 58]]),

    defaultVariant: 0,
  },

  // =====================================
  // 29. TB-500
  // =====================================
  {
    id: "29",
    slug: "tb-500",
    name: "TB-500",
    category: "Research Peptides",
    description:
      "TB-500 listed for laboratory research and scientific analysis only.",
    image: "/products/tb-500.webp",
    badge: null,

    variants: createVariants("tb-500", [["10mg", "tb-500.webp", 53, 68]]),

    defaultVariant: 0,
  },

  // =====================================
  // 30. TESAMORELIN
  // =====================================
  {
    id: "30",
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "Research Peptides",
    description:
      "Tesamorelin listed for laboratory research and scientific analysis only.",
    image: "/products/tesamorelin.webp",
    badge: null,

    variants: createVariants("tesamorelin", [
      ["10mg", "tesamorelin.webp", 81, 103],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 31. TIRZEPATIDE
  // =====================================
  {
    id: "31",
    slug: "tirzepatide",
    name: "Tirzepatide",
    category: "Research Peptides",
    description:
      "Tirzepatide listed for laboratory research and scientific analysis only.",
    image: "/products/tirzepatide.webp",
    badge: "New",

    variants: createVariants("tirzepatide", [
      ["10mg", "tirzepatide.webp", 91, 114],
    ]),

    defaultVariant: 0,
  },

  // =====================================
  // 32. WOLVERINE STACK
  // =====================================
  {
    id: "32",
    slug: "wolverine-stack",
    name: "Wolverine Stack",
    category: "Research Peptides",
    description:
      "Wolverine Stack listed for laboratory research and scientific analysis only.",
    image: "/products/wolverine-stack.webp",
    badge: "Sale",

    variants: createVariants("wolverine-stack", [
      ["10mg", "wolverine-stack.webp", 79, 99, ["wolverine-stack-2.webp"]],
      ["20mg", "wolverine-stack.webp", 139, 169, ["wolverine-stack-2.webp"]],
    ]),

    defaultVariant: 0,
  },
];

// =====================================
// SELLING ORDER
// =====================================

// Top sellers, highest first. These get the "Best Seller" badge and lead
// every product list (home grid, shop "Featured" sort, search).
const BEST_SELLERS = [
  "retatrutide",
  "tirzepatide",
  "semaglutide",
  "cagrilintide",
  "bpc-157",
  "tb-500",
  "wolverine-stack",
  "ghk-cu",
];

// Strong sellers that come next, before the rest of the catalog.
const POPULAR = [
  "nad-plus",
  "ipamorelin",
  "cjc-1295-no-dac",
  "tesamorelin",
  "mots-c",
  "klow",
  "glow",
];

const SELLING_ORDER = [...BEST_SELLERS, ...POPULAR];

const sellingRank = (product: Product): number => {
  const rank = SELLING_ORDER.indexOf(product.slug);
  return rank === -1 ? SELLING_ORDER.length : rank;
};

// Stable sort: everything not ranked keeps its alphabetical order.
export const products: Product[] = catalog
  .map((product) =>
    BEST_SELLERS.includes(product.slug)
      ? { ...product, badge: "Best Seller" }
      : product
  )
  .sort((a, b) => sellingRank(a) - sellingRank(b));

// =====================================
// PRODUCT HELPERS
// =====================================

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = (): Product[] =>
  products.filter((product) => product.badge === "Featured");
