import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { copy } from "@/lib/i18n";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Northgate Retail Partners",
  url: "https://northgate-retail-partners.netlify.app",
  logo: "https://northgate-retail-partners.netlify.app/icon.svg",
  email: "northgateretailpartners@gmail.com",
  description:
    "Northgate Retail Partners is a commercial intermediary for US brands, manufacturers, and suppliers, offering commission-based Amazon brand representation, authorized FBM wholesale, and B2B commercial brokerage.",
  areaServed: "US",
  sameAs: [
    "https://www.linkedin.com/company/northgate-retail-partners/",
    "https://www.instagram.com/northgate.retailpartners/",
    "https://www.facebook.com/profile.php?id=61598035419886",
    "https://www.tiktok.com/@northgateretailpa",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://northgate-retail-partners.netlify.app"),
  title: copy.en.metaTitle,
  description: copy.en.metaDescription,
  applicationName: siteConfig.name,
  verification: { google: "qjzqrZaUeQOQDHhh1xfaGTHKpf6nkbEK7dbLV-oyr4o" },
  openGraph: {
    title: copy.en.metaTitle,
    description: copy.en.metaDescription,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    url: "https://northgate-retail-partners.netlify.app",
    images: [
      {
        url: "/images/og-northgate-v2.png",
        width: 1200,
        height: 630,
        alt: "Northgate Retail Partners — Amazon Brand Representation, Authorized FBM & B2B Brokerage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: copy.en.metaTitle,
    description: copy.en.metaDescription,
    images: ["/images/og-northgate-v2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <noscript>
          <style>{`.nrp-reveal, .nrp-hero-in, .nrp-hero-word, .nrp-accent-line { opacity: 1 !important; transform: none !important; animation: none !important; }`}</style>
        </noscript>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HXDFDYYNR8"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-HXDFDYYNR8');
          `}
        </Script>
      </body>
    </html>
  );
}
