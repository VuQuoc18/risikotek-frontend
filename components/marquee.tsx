/** Slow, endlessly scrolling ticker. Items are rendered twice so the loop is seamless. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  return (
    <section className="marquee" aria-label={label}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
