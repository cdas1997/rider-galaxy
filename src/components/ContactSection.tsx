import { getDirectionsUrl, shopConfig } from '../config';
import { customBannerUrl } from '../lib/brand';
import { useReveal } from '../hooks/useReveal';
import { getShopWhatsAppUrl } from '../lib/whatsapp';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './icons';

export function ContactSection() {
  const headRef = useReveal<HTMLElement>();
  const panelRef = useReveal<HTMLDivElement>();
  return (
    <section className="contact" id="contact">
      <div className="container">
        <header ref={headRef} className="section-head reveal">
          <p className="section-head__eyebrow">Find us</p>
          <h2>Visit the Store</h2>
          <p>Come see the full range, or message us first — we reply fast on WhatsApp.</p>
        </header>

        <div ref={panelRef} className="contact__panel reveal">
          {customBannerUrl !== null ? (
            <div className="contact__banner">
              <img
                src={customBannerUrl}
                alt={`${shopConfig.name} shop banner — riding gears and all bike modification accessories available here`}
                width={1280}
                height={460}
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : null}

          <div className="contact__details">
            <a
              className="contact__row"
              href={getDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__row-icon">
                <PinIcon size={18} />
              </span>
              <span className="contact__row-text">
                <strong>Address</strong>
                {shopConfig.address}
                <em>Get directions →</em>
              </span>
            </a>

            <a className="contact__row" href={`tel:+${shopConfig.whatsappNumber}`}>
              <span className="contact__row-icon">
                <PhoneIcon size={18} />
              </span>
              <span className="contact__row-text">
                <strong>Call us</strong>
                {shopConfig.phoneDisplay}
                <em>Tap to call →</em>
              </span>
            </a>

            <a className="contact__row" href={`mailto:${shopConfig.email}`}>
              <span className="contact__row-icon">
                <MailIcon size={18} />
              </span>
              <span className="contact__row-text">
                <strong>Email</strong>
                {shopConfig.email}
                <em>Write to us →</em>
              </span>
            </a>

            <div className="contact__row contact__row--static">
              <span className="contact__row-icon">
                <ClockIcon size={18} />
              </span>
              <span className="contact__row-text">
                <strong>Opening hours</strong>
                {shopConfig.openingHours}
              </span>
            </div>

            <a
              className="btn btn--whatsapp btn--lg contact__button"
              href={getShopWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
