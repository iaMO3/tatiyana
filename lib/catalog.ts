export type Category = {
  name: string;
  slug: string;
  description: string;
  image: string;
  position: number;
  subcategories: string[];
};

export type Product = {
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  compareAt?: number;
  categorySlug: string;
  images: string[];
  tags: string[];
  colors: string[];
  sizes: string[];
  variants: { color: string; size: string; stock: number }[];
  isFeatured?: boolean;
  isNew?: boolean;
  isSale?: boolean;
};

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const categories: Category[] = [
  {
    name: "PYJAMAS",
    slug: "pyjamas",
    description: "Sets doux, satin leger et ensembles confort pour le soir.",
    image: image("photo-1515886657613-9f3515b0c78f"),
    position: 1,
    subcategories: ["Haut + Pantalon", "3 pieces", "Pyjama long", "Peignoir", "Short", "Satin"]
  },
  {
    name: "SANDALES",
    slug: "sandales",
    description: "Mules, pantoufles et sandales d'interieur.",
    image: image("photo-1543163521-1bf539c55dd2"),
    position: 2,
    subcategories: ["Maison", "Plage", "Compensees", "Confort"]
  },
  {
    name: "BURKINI",
    slug: "burkini",
    description: "Tenues de bain couvrantes avec lignes modernes.",
    image: image("photo-1507525428034-b723cf961d3e"),
    position: 3,
    subcategories: ["Sport", "Classique", "Imprime", "Accessoires bain"]
  },
  {
    name: "ROBES",
    slug: "robes",
    description: "Robes fluides, longues, midi et detente.",
    image: image("photo-1496747611176-843222e1e57c"),
    position: 4,
    subcategories: ["Midi", "Longues", "Chemises", "Ete"]
  },
  {
    name: "ACCESSOIRES",
    slug: "accessoires",
    description: "Trousses, sacs, bandeaux et petits essentiels.",
    image: image("photo-1523779105320-d1cd346ff52b"),
    position: 5,
    subcategories: ["Sacs", "Trousses", "Cheveux", "Cadeaux"]
  },
  {
    name: "LINGERIE",
    slug: "lingerie",
    description: "Premieres couches, basics et pieces delicates.",
    image: image("photo-1515372039744-b8f02a3ae446"),
    position: 6,
    subcategories: ["Basics", "Dentelle", "Bodies", "Culottes"]
  },
  {
    name: "HOMME",
    slug: "homme",
    description: "Homewear masculin et pyjamas confort.",
    image: image("photo-1516826957135-700dedea698c"),
    position: 7,
    subcategories: ["Pyjamas", "T-shirts", "Shorts", "Peignoirs"]
  },
  {
    name: "SERVIETTES",
    slug: "serviettes",
    description: "Serviettes moelleuses pour bain, plage et enfants.",
    image: image("photo-1601001815894-4bb6c81416d7"),
    position: 8,
    subcategories: ["Bain", "Plage", "Kids", "Invites"]
  },
  {
    name: "SOLDES",
    slug: "soldes",
    description: "Selections a prix doux et series limitees.",
    image: image("photo-1607082349566-187342175e2f"),
    position: 9,
    subcategories: ["Dernieres tailles", "Offres", "Lots"]
  },
  {
    name: "KIDS",
    slug: "kids",
    description: "Pyjamas, serviettes et homewear pour enfants.",
    image: image("photo-1503919545889-aef636e10ad4"),
    position: 10,
    subcategories: ["Fille", "Garcon", "Bebe", "Bain"]
  },
  {
    name: "BELDI DRESS",
    slug: "beldi-dress",
    description: "Robes inspirees du vestiaire marocain contemporain.",
    image: image("photo-1529139574466-a303027c1d8b"),
    position: 11,
    subcategories: ["Caftan leger", "Broderie", "Maison", "Evenement"]
  }
];

const variants = (colors: string[], sizes: string[]) =>
  colors.flatMap((color, colorIndex) =>
    sizes.map((size, sizeIndex) => ({
      color,
      size,
      stock: (colorIndex + sizeIndex) % 4 === 1 ? 0 : 8 + colorIndex + sizeIndex
    }))
  );

export const products: Product[] = [
  {
    sku: "TAT-18626",
    slug: "robe-luna-rayee",
    name: "Robe Luna rayee",
    subtitle: "Nouveaute",
    description: "Robe de detente fluide avec toucher doux, coupe droite et finitions contrastees.",
    price: 13000,
    categorySlug: "pyjamas",
    images: [image("photo-1539008835657-9e8e9680c956"), image("photo-1485968579580-b6d095142e6e"), image("photo-1529139574466-a303027c1d8b")],
    tags: ["nouveaute", "homewear", "rayures"],
    colors: ["Rose", "Vert"],
    sizes: ["M", "L", "XL", "XXL"],
    variants: variants(["Rose", "Vert"], ["M", "L", "XL", "XXL"]),
    isFeatured: true,
    isNew: true
  },
  {
    sku: "TAT-06063",
    slug: "midi-serein",
    name: "Midi Serein",
    subtitle: "Nouveaute",
    description: "Chemise de nuit midi respirante avec col souple et motif exclusif TATIYANA.",
    price: 7000,
    categorySlug: "pyjamas",
    images: [image("photo-1503342217505-b0a15ec3261c"), image("photo-1515886657613-9f3515b0c78f")],
    tags: ["midi", "coton"],
    colors: ["Bleu", "Ivoire"],
    sizes: ["S", "M", "L", "XL"],
    variants: variants(["Bleu", "Ivoire"], ["S", "M", "L", "XL"]),
    isNew: true
  },
  {
    sku: "TAT-13066",
    slug: "shorty-fraise",
    name: "Shorty Fraise",
    subtitle: "Nouveaute",
    description: "Ensemble court leger, pense pour les soirees chaudes et les matins tranquilles.",
    price: 3000,
    categorySlug: "pyjamas",
    images: [image("photo-1469334031218-e382a71b716b"), image("photo-1496747611176-843222e1e57c")],
    tags: ["short", "ete"],
    colors: ["Fraise", "Blanc"],
    sizes: ["S", "M", "L"],
    variants: variants(["Fraise", "Blanc"], ["S", "M", "L"]),
    isFeatured: true,
    isNew: true
  },
  {
    sku: "TAT-26002",
    slug: "ensemble-riviera",
    name: "Ensemble Riviera",
    subtitle: "Nouveaute",
    description: "Haut boutonne et pantalon ample dans une matiere fraiche facile a porter.",
    price: 10000,
    categorySlug: "pyjamas",
    images: [image("photo-1483985988355-763728e1935b"), image("photo-1529139574466-a303027c1d8b")],
    tags: ["ensemble", "rayures"],
    colors: ["Menthe", "Corail"],
    sizes: ["M", "L", "XL"],
    variants: variants(["Menthe", "Corail"], ["M", "L", "XL"]),
    isNew: true
  },
  {
    sku: "TAT-9298",
    slug: "comfy-nuage",
    name: "Comfy Nuage",
    subtitle: "Produit special",
    description: "Pyjama long en maille douce avec silhouette relax et taille elastique.",
    price: 14000,
    compareAt: 17000,
    categorySlug: "soldes",
    images: [image("photo-1515886657613-9f3515b0c78f"), image("photo-1539008835657-9e8e9680c956")],
    tags: ["soldes", "maille"],
    colors: ["Gris", "Rose"],
    sizes: ["S", "M", "L", "XL"],
    variants: variants(["Gris", "Rose"], ["S", "M", "L", "XL"]),
    isSale: true,
    isFeatured: true
  },
  {
    sku: "TAT-231208",
    slug: "pjs-cute-rayes",
    name: "PJS Cute rayes",
    subtitle: "Produit special",
    description: "Set coordonne a rayures fines, poche poitrine et pantalon droit.",
    price: 20000,
    categorySlug: "pyjamas",
    images: [image("photo-1485968579580-b6d095142e6e"), image("photo-1503342217505-b0a15ec3261c")],
    tags: ["premium", "rayures"],
    colors: ["Rose", "Bleu"],
    sizes: ["S", "M", "L", "XL"],
    variants: variants(["Rose", "Bleu"], ["S", "M", "L", "XL"]),
    isFeatured: true
  },
  {
    sku: "TAT-5211",
    slug: "alien-soft-set",
    name: "Alien Soft Set",
    subtitle: "Produit special",
    description: "Ensemble fun en coton souple, imprime original et coupe ample.",
    price: 20000,
    compareAt: 30000,
    categorySlug: "kids",
    images: [image("photo-1503919545889-aef636e10ad4"), image("photo-1519238263530-99bdd11df2ea")],
    tags: ["kids", "imprime", "soldes"],
    colors: ["Lavande", "Marine"],
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    variants: variants(["Lavande", "Marine"], ["4Y", "6Y", "8Y", "10Y"]),
    isSale: true
  },
  {
    sku: "TAT-SAN-12",
    slug: "sandale-cocon",
    name: "Sandale Cocon",
    subtitle: "Nouveaute",
    description: "Sandale matelassee pour la maison, semelle stable et toucher velours.",
    price: 9000,
    categorySlug: "sandales",
    images: [image("photo-1543163521-1bf539c55dd2"), image("photo-1525966222134-fcfa99b8ae77")],
    tags: ["sandales", "maison"],
    colors: ["Rose", "Noir"],
    sizes: ["36", "37", "38", "39", "40"],
    variants: variants(["Rose", "Noir"], ["36", "37", "38", "39", "40"]),
    isNew: true
  },
  {
    sku: "TAT-BUR-07",
    slug: "burkini-azure",
    name: "Burkini Azure",
    subtitle: "Essentiel",
    description: "Set de bain couvrant avec tissu extensible, sechage rapide et foulard assorti.",
    price: 26000,
    categorySlug: "burkini",
    images: [image("photo-1507525428034-b723cf961d3e"), image("photo-1500530855697-b586d89ba3ee")],
    tags: ["bain", "ete"],
    colors: ["Azure", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    variants: variants(["Azure", "Noir"], ["S", "M", "L", "XL"]),
    isFeatured: true
  },
  {
    sku: "TAT-ROB-42",
    slug: "robe-mira",
    name: "Robe Mira",
    subtitle: "Edition limitee",
    description: "Robe longue fluide avec manches courtes, ceinture amovible et coupe easy.",
    price: 18000,
    categorySlug: "robes",
    images: [image("photo-1496747611176-843222e1e57c"), image("photo-1529139574466-a303027c1d8b")],
    tags: ["robe", "ete"],
    colors: ["Terracotta", "Ivoire"],
    sizes: ["S", "M", "L", "XL"],
    variants: variants(["Terracotta", "Ivoire"], ["S", "M", "L", "XL"]),
    isNew: true
  },
  {
    sku: "TAT-SER-02",
    slug: "serviette-douceur",
    name: "Serviette Douceur",
    subtitle: "Maison",
    description: "Serviette epaisse en coton absorptive avec bordure graphique.",
    price: 5000,
    categorySlug: "serviettes",
    images: [image("photo-1601001815894-4bb6c81416d7"), image("photo-1590736969955-71cc94901144")],
    tags: ["bain", "maison"],
    colors: ["Aqua", "Rose"],
    sizes: ["S", "M", "L"],
    variants: variants(["Aqua", "Rose"], ["S", "M", "L"])
  },
  {
    sku: "TAT-BEL-04",
    slug: "beldi-noura",
    name: "Beldi Noura",
    subtitle: "Signature",
    description: "Robe d'interieur inspiree du caftan, broderie ton sur ton et coupe ample.",
    price: 24000,
    categorySlug: "beldi-dress",
    images: [image("photo-1529139574466-a303027c1d8b"), image("photo-1539008835657-9e8e9680c956")],
    tags: ["beldi", "broderie"],
    colors: ["Sauge", "Rose"],
    sizes: ["M", "L", "XL"],
    variants: variants(["Sauge", "Rose"], ["M", "L", "XL"]),
    isFeatured: true
  }
];

export const formatPrice = (price: number) => `${(price / 100).toFixed(2)} dhs`;

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);

export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);

export const getProductsByCategory = (slug: string) =>
  slug === "soldes"
    ? products.filter((product) => product.isSale || product.categorySlug === slug)
    : products.filter((product) => product.categorySlug === slug);
