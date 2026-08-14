import { shopConfig } from '../config';
import { getShopWhatsAppUrl } from '../lib/whatsapp';
import { productCounts, products, Category } from '../lib/products';
import type { Product } from '../lib/products';
import { PinIcon, WhatsAppIcon } from './icons';

const featuredKeywords = ['2 way', 'arzr fog', 'guardian'];

function pickFeatured(): Product[] {
  const picks: Product[] = [];
  for (const keyword of featuredKeywords) {
    const match = products.find(
      (p) => !picks.includes(p) && p.name.toLowerCase().includes(keyword),
    );
    if (match) picks.push(match);
  }
  for (const product of products) {
    if (picks.length >= 3) break;
    if (!picks.includes(product)) picks.push(product);
  }
  return picks;
}

const featured = pickFeatured();

export function Hero() {
  const total = productCounts[Category.Accessories] + productCounts[Category.KeyRings];
  return (
    <section className="hero">
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <PinIcon size={14} /> Birati, Kolkata
          </p>
          <h1 className="hero__title">
            Gear up for <span>every ride.</span>
          </h1>
          <p className="hero__lead">{shopConfig.description}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#products">
              Browse products
            </a>
            <a
              className="btn btn--whatsapp"
              href={getShopWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp us</span>
            </a>
          </div>
          <dl className="hero__stats">
            <div>
              <dt>{total}+</dt>
              <dd>Products</dd>
            </div>
            <div>
              <dt>{productCounts[Category.Accessories]}</dt>
              <dd>Accessories</dd>
            </div>
            <div>
              <dt>{productCounts[Category.KeyRings]}</dt>
              <dd>Key rings</dd>
            </div>
          </dl>
        </div>
        <div className="hero__showcase" aria-hidden="true">
          {featured.map((product, index) => (
            <div
              key={product.id}
              className={`hero__showcase-card hero__showcase-card--${index + 1}`}
            >
              <img
                src={product.imageUrl}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          ))}
          <div className="hero__float hero__float--chat">
            <WhatsAppIcon size={16} /> Fast replies
          </div>
          <div className="hero__float hero__float--stock">{total}+ products in store</div>
        </div>
      </div>
    </section>
  );
}
