import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RisikoTek | Financial Intelligence Infrastructure for Complex Investigations",
  description:
    "RisikoTek is a financial crime detection software and services company. Its AMALIA platform supports plain-English data analysis, network analysis, entity resolution, sanctions investigations, typology-led detection and case collaboration.",
  keywords: [
    "RisikoTek",
    "AMALIA",
    "Financial Crime Detection",
    "AML Investigations",
    "Trade-Based Money Laundering",
    "TBML",
    "Entity Resolution",
    "Sanctions Screening",
    "Network Graph Analytics",
  ],
  authors: [{ name: "RisikoTek Pte Ltd" }],
  openGraph: {
    title: "RisikoTek | Financial Intelligence Infrastructure for Complex Investigations",
    description:
      "Enterprise software (AMALIA) and expert practitioner services for high-stakes AML, TBML, and sanctions investigations.",
    url: "https://risikotek.com",
    siteName: "RisikoTek",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RisikoTek | Financial Intelligence Infrastructure",
    description:
      "Enterprise software (AMALIA) and expert practitioner services for high-stakes AML, TBML, and sanctions investigations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://risikotek.com/#organization",
        name: "RisikoTek Pte Ltd",
        url: "https://risikotek.com",
        logo: "https://risikotek.com/logo.png",
        description:
          "Financial crime detection software and expert advisory services provider.",
        knowsAbout: [
          "Anti-Money Laundering (AML)",
          "Trade-Based Money Laundering (TBML)",
          "Entity Resolution",
          "Sanctions 50% Rule Screening",
          "Network Graph Intelligence",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://risikotek.com/#amalia",
        name: "AMALIA Investigation Platform",
        operatingSystem: "Cloud / SaaS / On-Premise",
        applicationCategory: "BusinessApplication",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description:
          "Investigation intelligence platform enabling plain-English querying, multi-hop entity resolution, network graphing, and automated typology detection.",
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink text-gray-200 antialiased selection:bg-orange selection:text-ink">
        {children}
      </body>
    </html>
  );
}
