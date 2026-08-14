import type { Product } from '../lib/products';
import { formatPrice } from '../lib/products';
import { getProductWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './icons';

type ProductCardProps = { product: Product };

export function ProductCard({ product }: ProductCardProps) {
  return (
    <a
      className="product-card"
      href={getProductWhatsAppUrl(product)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${product.name}, ${formatPrice(product.price)} — order on WhatsApp`}
    >
      <div className="product-card__media">
        <img
          src={product.imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          width={300}
          height={300}
        />
        <span className="product-card__price">{formatPrice(product.price)}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <span className="product-card__cta">
          <WhatsAppIcon size={15} />
          Order<span className="product-card__cta-long"> on WhatsApp</span>
        </span>
      </div>
    </a>
  );
}
