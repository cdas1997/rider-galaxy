import { useMemo, useState } from 'react';
import type { Product } from '../lib/products';
import { Category, categoryLabels, products } from '../lib/products';
import { useReveal } from '../hooks/useReveal';
import { ProductCard } from './ProductCard';
import { SearchIcon } from './icons';

const categoryFilters = ['all', Category.Accessories, Category.KeyRings] as const;
export type CategoryFilter = (typeof categoryFilters)[number];

const sortOrders = ['featured', 'price-asc', 'price-desc', 'name'] as const;
type SortOrder = (typeof sortOrders)[number];

function isSortOrder(value: string): value is SortOrder {
  return (sortOrders as readonly string[]).includes(value);
}

function compareProducts(a: Product, b: Product, order: SortOrder): number {
  switch (order) {
    case 'price-asc':
      return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
    case 'price-desc':
      return (b.price ?? -1) - (a.price ?? -1);
    case 'name':
      return a.name.localeCompare(b.name);
    case 'featured':
      return 0;
  }
}

type ProductsSectionProps = {
  category: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
};

export function ProductsSection({ category, onCategoryChange }: ProductsSectionProps) {
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const headRef = useReveal<HTMLElement>();

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    const filtered = products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (text === '' || p.name.toLowerCase().includes(text)),
    );
    if (sortOrder === 'featured') return filtered;
    return [...filtered].sort((a, b) => compareProducts(a, b, sortOrder));
  }, [query, category, sortOrder]);

  return (
    <section className="products" id="products">
      <div className="container">
        <header ref={headRef} className="section-head reveal">
          <p className="section-head__eyebrow">Catalog</p>
          <h2>Our Products</h2>
          <p>Tap any product to order it directly on WhatsApp.</p>
        </header>

        <div className="products__toolbar">
          <div className="products__search">
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fog lights, mirrors, key rings…"
              aria-label="Search products"
            />
          </div>

          <div className="products__chips" role="group" aria-label="Filter by category">
            {categoryFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="chip"
                aria-pressed={category === filter}
                onClick={() => onCategoryChange(filter)}
              >
                {filter === 'all' ? `All (${products.length})` : categoryLabels[filter]}
              </button>
            ))}
          </div>

          <label className="products__sort">
            <span>Sort</span>
            <select
              value={sortOrder}
              onChange={(e) => {
                if (isSortOrder(e.target.value)) setSortOrder(e.target.value);
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>
        </div>

        <p className="products__count" role="status">
          Showing {visible.length} of {products.length} products
        </p>

        {visible.length > 0 ? (
          <div className="products__grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="products__empty">
            <p>
              No products match “{query.trim()}”
              {category !== 'all' ? ` in ${categoryLabels[category]}` : ''}.
            </p>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setQuery('');
                onCategoryChange('all');
              }}
            >
              {category !== 'all' ? 'Clear search & filters' : 'Clear search'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
