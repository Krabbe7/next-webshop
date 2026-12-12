export type ProductKind = {
  api: string; // endpoint til oprettelse og redigering
  extraFields: string[]; // felter ud over de fælles
  imageDir: string; // hvor billederne ligger i /public
};

// Felter, alle produkter har. Kategorien står først, fordi den styrer resten.
export const commonFields = [
  "category_id",
  "name",
  "description",
  "price",
  "image_url",
  "stock",
];

const defaultKind: ProductKind = {
  api: "products",
  extraFields: [],
  imageDir: "/images/products/",
};

// Kategorier med særlige felter (nøgle = kategoriens slug).
const kinds: Record<string, ProductKind> = {
  spil: {
    api: "games",
    extraFields: ["genreIds", "platformIds", "release_year"],
    imageDir: "/images/products/games/",
  },
};

export function getProductKind(slug: string | undefined): ProductKind {
  return (slug && kinds[slug]) || defaultKind;
}

export function getProductFields(kind: ProductKind): string[] {
  return [...commonFields, ...kind.extraFields];
}

// "games" og "products" åbner begge den dynamiske produktformular
export function isProductType(type: string): boolean {
  return type === "products" || type === "games";
}

export const ADMIN_PRODUCTS_PATH = "/admin/produkter";
