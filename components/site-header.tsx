"use client";

import Link from "next/link";
import { useState } from "react";
import { CmsLink, type LinkData } from "@/components/cms-link";
import { asset } from "@/lib/site-links";

export type NavItem = LinkData & { highlight?: boolean | null; id?: string | null };

export function SiteHeader({ nav, action }: { nav: NavItem[]; action?: LinkData | null }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="rt-rule" />
      <div className="container header-row">
        <Link className="logo-link" href="/" aria-label="RisikoTek home">
          <img src={asset("/assets/img/risiko-logo-official.png")} alt="RisikoTek" width={154} height={60} />
        </Link>
        <nav className="main-nav" aria-label="Primary navigation">
          {nav.map((item, i) => (
            <CmsLink
              key={item.id ?? i}
              href={item.href}
              newTab={item.newTab}
              className={item.highlight ? "galaxy-tab" : undefined}
            >
              {item.label}
            </CmsLink>
          ))}
        </nav>
        <div className="header-actions">
          {action?.href && (
            <CmsLink className="platform-link" href={action.href} newTab={action.newTab}>
              {action.label}
            </CmsLink>
          )}
          <button
            className="menu-btn"
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={`container mobile-nav${open ? " open" : ""}`}>
        <div className="mobile-nav-grid">
          {nav.map((item, i) => (
            <CmsLink
              key={item.id ?? i}
              href={item.href}
              newTab={item.newTab}
              className={item.highlight ? "galaxy-tab" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </CmsLink>
          ))}
          {action?.href && (
            <CmsLink href={action.href} newTab={action.newTab}>
              {action.label}
            </CmsLink>
          )}
        </div>
      </div>
    </header>
  );
}
