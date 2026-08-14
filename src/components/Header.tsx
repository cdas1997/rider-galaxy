import { shopConfig } from '../config';
import { getShopWhatsAppUrl } from '../lib/whatsapp';
import { Logo } from './Logo';
import { WhatsAppIcon } from './icons';

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="header__brand" aria-label={`${shopConfig.name} — home`}>
          <Logo size={38} />
          <span className="header__title">
            {shopConfig.name}
            <small>{shopConfig.tagline}</small>
          </span>
        </a>
        <nav className="header__nav" aria-label="Main navigation">
          <a href="#products">Products</a>
          <a href="#about">Why Us</a>
          <a href="#contact">Visit Us</a>
        </nav>
        <a
          className="btn btn--whatsapp header__cta"
          href={getShopWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon size={18} />
          <span>Chat with us</span>
        </a>
      </div>
    </header>
  );
}
