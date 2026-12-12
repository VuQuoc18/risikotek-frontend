import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionEffects } from "@/components/motion-effects";

export const metadata: Metadata = {
  metadataBase: new URL("https://risikotek.com"),
  title: "RisikoTek | Financial Crime Intelligence & Investigation Technology",
  description:
    "RisikoTek combines AMALIA investigation software, Investigation Galaxy immersive intelligence and specialist financial crime services for complex investigations, compliance and recovery-related work.",
  openGraph: {
    siteName: "RisikoTek",
    type: "website",
    locale: "en_US",
    images: ["/assets/img/brand-gradient.jpg"],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MotionEffects />
      </body>
    </html>
  );
}
