export const collections = [
  {
    title: "Fluid Form",
    slug: "fluid-form",
    season: "Spring / Summer",
    intro:
      "A single length of silk travels from shoulder to hem. A bronze cuff holds the light at the wrist.",
    story: "The bias cut",
    body: "We began with a square of satin, hanging it from one corner overnight. By morning the centre had dropped a handspan. That small change gave us the line of the first dress.",
    end: "At the shoulder, folded silk takes the place of a fastening. The weight of the skirt keeps the fold in place. With each step a bright line moves across the grain.",
  },
  {
    title: "Soft Architecture",
    slug: "soft-architecture",
    season: "Autumn / Winter",
    intro:
      "A broad shoulder gives way to an unlined waist. Espresso wool meets the soft grain of folded leather.",
    story: "Inside the shoulder",
    body: "The first jacket stood upright on the cutting table. It took three fittings to find the right amount of structure for a shoulder that could carry that same line in motion.",
    end: "We took the canvas out below the chest and pressed a gentle curve into the back. The clutch borrows its shape from the space between sleeve and waist.",
  },
  {
    title: "Matter in Motion",
    slug: "matter-in-motion",
    season: "Spring / Summer",
    intro:
      "Copper organza gathers in translucent waves. A narrow sash anchors the volume close to the body.",
    story: "Layers of air",
    body: "One layer of copper organza looks almost colourless in the sun. Hold four layers against a window and the cloth takes on the colour of burnt sugar.",
    end: "In the studio we pinned loops of fabric around the neckline, leaving the edges free. A turn of the head brings those edges together and deepens the colour.",
  },
  {
    title: "The Silent Edit",
    slug: "silent-edit",
    season: "Autumn / Winter",
    intro:
      "Wine leather, a concealed closure and a single arc of gold. Four seams draw the coat into the waist.",
    story: "A quiet closure",
    body: "The sound of a metal clasp kept breaking the silence on set. We tried wrapping the hardware in leather, then replaced it with a long belt cut from the same hide.",
    end: "One polished hoop survived the final edit. In profile it catches the same narrow band of light as the raised collar.",
  },
];
const pieces = [
  [
    "Bias gown",
    "Dresses",
    "Champagne",
    "Silk satin",
    "A single draped shoulder and a long, fluid skirt cut across the grain.",
    18500,
  ],
  [
    "Contour jacket",
    "Tailoring",
    "Espresso",
    "Double wool",
    "Extended shoulders with a low single button and a curved back.",
    15900,
  ],
  [
    "Plume blouse",
    "Tops",
    "Copper",
    "Silk organza",
    "Clouds of sheer silk gathered around a high neckline.",
    7900,
  ],
  [
    "Column trench",
    "Outerwear",
    "Wine",
    "Lamb leather",
    "A full-length wrap coat with a wide collar and a self belt.",
    24000,
  ],
  [
    "Orbit cuff",
    "Jewellery",
    "Bronze",
    "Polished bronze",
    "An open cuff with two sweeping, hand-polished edges.",
    4500,
  ],
  [
    "Fold clutch",
    "Bags",
    "Espresso",
    "Calf leather",
    "A supple envelope folded around a concealed magnetic closure.",
    12500,
  ],
  [
    "Ripple sash",
    "Accessories",
    "Copper",
    "Silk satin",
    "A long silk wrap with fine pleats and tapered ties.",
    3500,
  ],
  [
    "Arc hoops",
    "Jewellery",
    "Gold",
    "Gold vermeil",
    "Hollow, tapered hoops with a soft mirror finish.",
    2900,
  ],
] as const;
export const products = pieces.map(
  ([name, category, color, material, description, price], id) => ({
    name,
    category,
    color,
    material,
    description,
    price,
    id,
    slug: name.toLowerCase().replace(" ", "-"),
    collection: collections[id % 4],
    sizes: id < 4 ? ["XS", "S", "M", "L", "XL"] : ["One size"],
    colors: [color, id === 1 || id === 5 ? "Sand" : "Espresso"],
    care: material.includes("leather")
      ? "Store in a cotton cover. Use a leather specialist."
      : material.includes("Silk") || id === 1
        ? "Professional dry clean only. Store away from sunlight."
        : "Polish with a soft dry cloth. Avoid water and perfume.",
  }),
);
export type Product = (typeof products)[number];
export const photo = (i: number) => "/" + i + ".webp";
export const number = (i: number) => String(i + 1).padStart(2, "0");
export const routes = [
  "collections",
  "shop",
  "about",
  "contact",
  "journal",
  "wishlist",
  "cart",
  "checkout",
  ...collections.flatMap((c) =>
    ["collections/", "lookbook/", "journal/"].map((x) => x + c.slug),
  ),
  ...products.map((p) => "product/" + p.slug),
];
export const titleFor = (path: string) => {
  const [kind, slug] = path.split("/"),
    c = collections.find((c) => c.slug === slug);
  return (
    (kind === "journal"
      ? c?.story
      : c?.title
        ? (kind === "lookbook" ? "Lookbook · " : "") + c.title
        : products.find((p) => p.slug === slug)?.name) ??
    (
      { cart: "Shopping bag", checkout: "Demo checkout" } as Record<
        string,
        string
      >
    )[kind] ??
    kind[0].toUpperCase() + kind.slice(1)
  );
};
