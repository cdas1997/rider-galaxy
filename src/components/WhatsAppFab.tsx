import { getShopWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './icons';

/** Floating WhatsApp button, always in reach on mobile. */
export function WhatsAppFab() {
  return (
    <a
      className="whatsapp-fab"
      href={getShopWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rider Galaxy on WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
