export const Category = {
  Accessories: 'accessories',
  KeyRings: 'key-rings',
} as const;
export type Category = (typeof Category)[keyof typeof Category];

export type Product = {
  id: string;
  /** Display name parsed from the image filename */
  name: string;
  /** Price in ₹ parsed from the filename; null when the filename has no price */
  price: number | null;
  category: Category;
  imageUrl: string;
};

export const categoryLabels: Record<Category, string> = {
  [Category.Accessories]: 'Accessories',
  [Category.KeyRings]: 'Key Rings',
};

/**
 * Product images are the catalog. Drop a photo into
 *   src/assets/products/accessories/  or  src/assets/products/key-rings/
 * named  `PRODUCT NAME-PRICE.jpeg`  (e.g. `LED HEAD LIGHT-520.jpeg`)
 * and it appears on the site on the next build — no code changes needed.
 */
const accessoryImages = import.meta.glob('../assets/products/accessories/*.{jpeg,jpg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const keyRingImages = import.meta.glob('../assets/products/key-rings/*.{jpeg,jpg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

/** Brand initialisms that should stay uppercase in display names. */
const acronyms = new Set([
  'HJG', 'LGP', 'LED', 'MG', 'MH', 'MT', 'RCB', 'RE', 'RP',
  'SC', 'TA', 'ARZR', 'BSDDP', 'RQZ', 'HLG',
]);

function toDisplayName(raw: string): string {
  const lower = raw.toLowerCase().replace(/\s+/g, ' ').trim();
  // Capitalize every letter-run so names like "(RE)HANDLE" become "(RE)Handle".
  return lower.replace(/[a-z]+/g, (run: string, offset: number) => {
    const upper = run.toUpperCase();
    if (acronyms.has(upper)) return upper;
    if (run === 's' && offset > 0 && /[,'’]/.test(lower.charAt(offset - 1))) return run;
    return run.charAt(0).toUpperCase() + run.slice(1);
  });
}

/**
 * Parses `SOME PRODUCT NAME-1250` out of a file path.
 * The price is whatever follows the LAST hyphen, so names may
 * themselves contain hyphens (`HJG-M CHARGER-230`). A missing or
 * non-numeric price yields `price: null` ("ask for price").
 */
export function parseProductFile(path: string): { name: string; price: number | null } {
  const base = (path.split('/').pop() ?? path).replace(/\.[a-z0-9]+$/i, '');
  const match = /^(.+)-\s*(\d+)\s*$/.exec(base);
  if (!match || match[1] === undefined || match[2] === undefined) {
    return { name: toDisplayName(base.replace(/-\s*$/, '')), price: null };
  }
  return { name: toDisplayName(match[1].trim()), price: Number(match[2]) };
}

function toProducts(images: Record<string, string>, category: Category): Product[] {
  return Object.entries(images).map(([path, imageUrl]) => {
    const { name, price } = parseProductFile(path);
    return { id: `${category}/${path.split('/').pop() ?? path}`, name, price, category, imageUrl };
  });
}

export const products: Product[] = [
  ...toProducts(accessoryImages, Category.Accessories),
  ...toProducts(keyRingImages, Category.KeyRings),
];

export const productCounts: Record<Category, number> = {
  [Category.Accessories]: products.filter((p) => p.category === Category.Accessories).length,
  [Category.KeyRings]: products.filter((p) => p.category === Category.KeyRings).length,
};

export function formatPrice(price: number | null): string {
  if (price === null) return 'Ask for price';
  return `₹${price.toLocaleString('en-IN')}`;
}
