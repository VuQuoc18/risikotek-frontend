// Live RisikoTek navigation, preserved in its existing order.
// Investigation Galaxy is the only added (highlighted) item.
export const AMALIA_URL = "https://risiko.ai/";
export const CONTACT_URL = "https://risikotek.com/contact-us.html";
export const CASE_WORK_URL = "https://risikotek.com/case-work.html";
export const NEWS_URL = "https://risikotek.com/news-and-events.html";
export const GALAXY_PATH = "/investigation-galaxy";

export type NavLink = { label: string; href: string; highlight?: boolean };

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "https://risikotek.com/solutions.html" },
  { label: "Case work", href: CASE_WORK_URL },
  { label: "About Us", href: "https://risikotek.com/about-us.html" },
  { label: "News and Events", href: NEWS_URL },
  { label: "Contact us", href: CONTACT_URL },
  { label: "Report a Crime", href: "https://risikotek.com/report-crime.html" },
  { label: "Investigation Galaxy", href: GALAXY_PATH, highlight: true },
];

export const externalProps = { target: "_blank", rel: "noopener" } as const;
