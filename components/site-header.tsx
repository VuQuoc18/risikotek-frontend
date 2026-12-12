"use client";

import Link from "next/link";
import { useState } from "react";
import { AMALIA_URL, asset, externalProps, primaryNav } from "@/lib/site-links";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="rt-rule" />
      <div className="container header-row">
        <Link className="logo-link" href="/" aria-label="RisikoTek home">
          <img src={asset("/assets/img/risiko-logo-official.png")} alt="RisikoTek" width={154} height={60} />
        </Link>
        <nav className="main-nav" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <Link key={item.label} href={item.href} className={item.highlight ? "galaxy-tab" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="platform-link" href={AMALIA_URL} {...externalProps}>
            Open AMALIA
          </a>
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
          {primaryNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.highlight ? "galaxy-tab" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a href={AMALIA_URL} {...externalProps}>
            Open AMALIA Platform
          </a>
        </div>
      </div>
    </header>
  );
}
