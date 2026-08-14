const items = [
  'Helmets',
  'Fog Lights',
  'Mirrors',
  'Phone Holders',
  'Lever Guards',
  'Key Rings',
  'Riding Gloves',
  'Indicators',
  'Helmet Locks',
  'Chargers',
] as const;

/** Decorative auto-scrolling keyword strip (two copies for a seamless loop). */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee__group">
            {items.map((item) => (
              <span key={item} className="marquee__item">
                {item}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
