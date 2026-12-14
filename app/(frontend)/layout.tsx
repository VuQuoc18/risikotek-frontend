import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AnnouncementPopup, type Announcement } from "@/components/announcement-popup";
import { JsonLd } from "@/components/json-ld";
import { MotionEffects } from "@/components/motion-effects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSettings } from "@/lib/cms";
import { SITE_NAME, SITE_URL, socialMeta } from "@/lib/seo";

const defaultTitle = "RisikoTek | Financial Crime Intelligence & Investigations";
const defaultDescription =
  "AMALIA investigation software, Investigation Galaxy immersive intelligence and specialist services for complex financial crime, compliance and recovery work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: defaultTitle,
  description: defaultDescription,
  applicationName: SITE_NAME,
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
  ...socialMeta({ title: defaultTitle, description: defaultDescription, path: "/" }),
};

export const viewport: Viewport = { themeColor: "#123D65" };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://risikotek.com/#organization",
      name: "RisikoTek",
      legalName: "RisikoTek Pte. Ltd.",
      url: "https://risikotek.com/",
      logo: "https://risikotek.com/icons/icon-512.png",
      email: "info@risikotek.com",
      telephone: "+65 9734 9222",
      address: { "@type": "PostalAddress", addressCountry: "SG" },
      description:
        "RisikoTek combines investigation software and specialist services for complex financial crime, intelligence and compliance work.",
    },
    {
      "@type": "WebSite",
      "@id": "https://risikotek.com/#website",
      name: "RisikoTek",
      url: "https://risikotek.com/",
      publisher: { "@id": "https://risikotek.com/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      name: "AMALIA",
      url: "https://risiko.ai/",
      applicationCategory: "BusinessApplication",
      creator: { "@id": "https://risikotek.com/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Investigation Galaxy",
      alternateName: "RisikoVR Intelligence Platform",
      url: "https://risikotek.com/investigation-galaxy",
      applicationCategory: "BusinessApplication",
      creator: { "@id": "https://risikotek.com/#organization" },
    },
  ],
};

export default async function FrontendLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const s = await getSettings();
  return (
    <html lang="en">
      <body>
        <JsonLd data={orgJsonLd} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader nav={s.navigation ?? []} action={s.headerAction} />
        <main id="main">{children}</main>
        <SiteFooter
          tagline={s.tagline}
          taglineStrong={s.taglineStrong}
          columns={s.columns ?? []}
          bottomLeft={s.bottomLeft}
          bottomRight={s.bottomRight}
        />
        <AnnouncementPopup data={s.announcement as Announcement | undefined} />
        <MotionEffects />
      </body>
    </html>
  );
}
