import { useReveal } from '../hooks/useReveal';
import { ShieldIcon, WrenchIcon, WhatsAppIcon } from './icons';

const highlights = [
  {
    title: 'Genuine riding gear',
    text: 'Helmets, gloves, knee & elbow guards and balaclavas from trusted brands — safety first, always.',
    Icon: ShieldIcon,
  },
  {
    title: 'Everything for your bike',
    text: 'Fog lights, mirrors, indicators, lever guards, phone holders, chargers, locks and more under one roof.',
    Icon: WrenchIcon,
  },
  {
    title: 'Order on WhatsApp',
    text: 'See something you like? One tap starts a WhatsApp chat with us — confirm availability and pick it up.',
    Icon: WhatsAppIcon,
  },
] as const;

export function AboutSection() {
  const headRef = useReveal<HTMLElement>();
  const gridRef = useReveal<HTMLDivElement>();
  return (
    <section className="about" id="about">
      <div className="container">
        <header ref={headRef} className="section-head reveal">
          <p className="section-head__eyebrow">Why us</p>
          <h2>Why Rider Galaxy</h2>
          <p>Riding gears &amp; all bike modification accessories available here.</p>
        </header>
        <div ref={gridRef} className="about__grid reveal-stagger">
          {highlights.map(({ title, text, Icon }) => (
            <article key={title} className="about__card">
              <span className="about__icon">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
