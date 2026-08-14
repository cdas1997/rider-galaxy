import { getDirectionsUrl, shopConfig } from '../config';
import { getShopWhatsAppUrl } from '../lib/whatsapp';
import { Logo } from './Logo';
import { WhatsAppIcon } from './icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col footer__col--brand">
          <div className="footer__brand">
            <Logo size={48} />
            <div>
              <strong>{shopConfig.name}</strong>
              <p>{shopConfig.tagline}</p>
            </div>
          </div>
          <p className="footer__blurb">{shopConfig.description}</p>
        </div>

        <div className="footer__col">
          <h2>Explore</h2>
          <a href="#products">All products</a>
          <a href="#about">Why us</a>
          <a href="#contact">Visit the store</a>
        </div>

        <div className="footer__col">
          <h2>Contact</h2>
          <a href={`tel:+${shopConfig.whatsappNumber}`}>{shopConfig.phoneDisplay}</a>
          <a href={`mailto:${shopConfig.email}`}>{shopConfig.email}</a>
          <a href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer">
            {shopConfig.address}
          </a>
          <p className="footer__hours">{shopConfig.openingHours}</p>
          <a
            className="btn btn--whatsapp footer__cta"
            href={getShopWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} />
            <span>Chat with us</span>
          </a>
        </div>
      </div>

      <div className="container footer__bar">
        <p>
          © {new Date().getFullYear()} {shopConfig.name} · {shopConfig.established}
        </p>
      </div>
    </footer>
  );
}
