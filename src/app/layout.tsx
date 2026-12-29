import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { copy } from "@/lib/i18n";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: copy.en.metaTitle,
  description: copy.en.metaDescription,
  applicationName: siteConfig.name,
  openGraph: {
    title: copy.en.metaTitle,
    description: copy.en.metaDescription,
    type: "website",
    locale: "en_US",
  },
  other: {
    "geo.placename": "Miami, FL",
    "business:contact_data:locality": "Miami",
    "business:contact_data:region": "FL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
