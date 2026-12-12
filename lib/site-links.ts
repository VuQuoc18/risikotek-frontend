// Live RisikoTek navigation, preserved in its existing order.
// Investigation Galaxy is the only added (highlighted) item.
export const AMALIA_URL = "https://risiko.ai/";
export const SITE_URL = "https://risikotek.com";

export const SOLUTIONS_PATH = "/solutions";
export const CASE_WORK_PATH = "/case-work";
export const ABOUT_PATH = "/about-us";
export const NEWS_PATH = "/news-and-events";
export const CONTACT_PATH = "/contact-us";
export const REPORT_PATH = "/report-crime";
export const GALAXY_PATH = "/investigation-galaxy";

export const CONTACT_EMAIL = "info@risikotek.com";
export const CONTACT_PHONE = "+65 9734 9222";
export const CONTACT_PHONE_HREF = "tel:+6597349222";

export type NavLink = { label: string; href: string; highlight?: boolean };

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: SOLUTIONS_PATH },
  { label: "Case work", href: CASE_WORK_PATH },
  { label: "About Us", href: ABOUT_PATH },
  { label: "News and Events", href: NEWS_PATH },
  { label: "Contact us", href: CONTACT_PATH },
  { label: "Report a Crime", href: REPORT_PATH },
  { label: "Investigation Galaxy", href: GALAXY_PATH, highlight: true },
];

export const externalProps = { target: "_blank", rel: "noopener" } as const;

/** Prefix a /public file path with the deploy base path (empty unless statically exported to a sub-path). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
