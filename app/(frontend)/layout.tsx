import type { Metadata } from "next";
import "./globals.css";
import { AnnouncementPopup, type Announcement } from "@/components/announcement-popup";
import { JsonLd } from "@/components/json-ld";
import { MotionEffects } from "@/components/motion-effects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSettings } from "@/lib/cms";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || "https://risikotek.com"),
  title: "RisikoTek | Financial Crime Intelligence & Investigation Technology",
  description:
    "RisikoTek combines AMALIA investigation software, Investigation Galaxy immersive intelligence and specialist financial crime services for complex investigations, compliance and recovery-related work.",
  openGraph: { siteName: "RisikoTek", type: "website", locale: "en_US", images: ["/assets/img/brand-gradient.jpg"] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://risikotek.com/#organization",
      name: "RisikoTek",
      legalName: "RisikoTek Pte. Ltd.",
      url: "https://risikotek.com/",
      description:
        "RisikoTek combines investigation software and specialist services for complex financial crime, intelligence and compliance work.",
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
