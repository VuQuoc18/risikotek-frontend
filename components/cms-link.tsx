import Link from "next/link";
import type { ReactNode } from "react";
import { isExternal } from "@/lib/site-links";

export type LinkData = { label?: string | null; href?: string | null; newTab?: boolean | null };

/** Renders a CMS link: site paths use client-side navigation, anything else a plain anchor. */
export function CmsLink({
  href,
  newTab,
  className,
  children,
  onClick,
}: {
  href?: string | null;
  newTab?: boolean | null;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (!href) return null;
  const tab = newTab ? { target: "_blank", rel: "noopener" } : {};
  if (href.startsWith("/") && !href.startsWith("//") && !isExternal(href)) {
    return (
      <Link href={href} className={className} onClick={onClick} {...tab}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} onClick={onClick} {...tab}>
      {children}
    </a>
  );
}

export type ButtonData = LinkData & { style?: string | null; id?: string | null };

export function Actions({ actions, className = "actions" }: { actions?: ButtonData[] | null; className?: string }) {
  if (!actions?.length) return null;
  return (
    <div className={className}>
      {actions.map((a, i) => (
        <CmsLink key={a.id ?? i} href={a.href} newTab={a.newTab} className={`btn btn-${a.style || "primary"}`}>
          {a.label}
        </CmsLink>
      ))}
    </div>
  );
}
