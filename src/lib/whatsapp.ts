import { shopConfig } from '../config';
import type { Product } from './products';
import { formatPrice } from './products';

function waLink(message: string): string {
  const digits = shopConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * WhatsApp chat link pre-filled with an enquiry for one product.
 * wa.me can only pre-fill text, so the product photo goes along as a
 * link — WhatsApp previews it in the chat once the message is sent.
 */
export function getProductWhatsAppUrl(product: Product): string {
  const price = product.price === null ? '' : ` (${formatPrice(product.price)})`;
  const photoUrl = new URL(product.imageUrl, window.location.href).href;
  return waLink(
    `Hi ${shopConfig.name}! I'm interested in *${product.name}*${price}. Is it available?\n\n` +
      `📷 Product photo: ${photoUrl}`,
  );
}

/** Generic "start a chat" link for header / footer / floating buttons. */
export function getShopWhatsAppUrl(): string {
  return waLink(`Hi ${shopConfig.name}! I'd like to know more about your products.`);
}
