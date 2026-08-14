import { Category, categoryLabels, productCounts, products } from '../lib/products';
import { useReveal } from '../hooks/useReveal';

type CategoryTilesProps = {
  onSelect: (category: Category) => void;
};

const tiles = [
  {
    category: Category.Accessories,
    blurb: 'Fog lights, mirrors, guards, holders, riding gear & more.',
  },
  {
    category: Category.KeyRings,
    blurb: 'Guardian bells and rider key rings — great little gifts.',
  },
] as const;

/** Cover image for a tile: the first product photo in that category. */
function coverFor(category: Category): string | undefined {
  return products.find((p) => p.category === category)?.imageUrl;
}

export function CategoryTiles({ onSelect }: CategoryTilesProps) {
  const gridRef = useReveal<HTMLDivElement>();
  return (
    <section className="categories">
      <div className="container">
        <div ref={gridRef} className="categories__grid reveal-stagger">
          {tiles.map(({ category, blurb }) => {
            const cover = coverFor(category);
            return (
              <a
                key={category}
                className="category-tile"
                href="#products"
                onClick={() => onSelect(category)}
              >
                {cover ? <img src={cover} alt="" loading="lazy" decoding="async" /> : null}
                <div className="category-tile__body">
                  <span className="category-tile__count">
                    {productCounts[category]} products
                  </span>
                  <h2>{categoryLabels[category]}</h2>
                  <p>{blurb}</p>
                  <span className="category-tile__link">Shop now →</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
