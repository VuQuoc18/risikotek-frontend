"use client";

import { useState } from "react";

export type Faq = { q: string; a: string };

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={item.q} className={`faq-item${isOpen ? " open" : ""}`}>
            <button className="faq-q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => toggle(i)}>
              <span>{item.q}</span>
              <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div id={`faq-a-${i}`} className="faq-a">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
