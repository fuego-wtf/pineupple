import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";

import { Analytics } from "@/components/analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pineupple.com"),
  applicationName: "Pineupple",
  title: {
    default: "Pineupple - The conversation you can't have with anyone else",
    template: "%s | Pineupple",
  },
  description:
    "Pineupple is a private reflection partner. A quiet place to say the thing you haven't said yet.",
  keywords: [
    "Pineupple",
    "reflection partner",
    "private journaling",
    "encrypted reflection",
    "mental wellness",
    "self reflection",
    "personal growth",
  ],
  authors: [{ name: "Pineupple Team", url: "https://pineupple.com" }],
  creator: "Pineupple Team",
  publisher: "Pineupple",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://pineupple.com",
    siteName: "Pineupple",
    title: "Pineupple - The conversation you can't have with anyone else",
    description:
      "A private reflection partner. Quiet, encrypted, and built for real inner work.",
    locale: "en_US",
    images: [
      {
        url: "https://pineupple.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Pineupple — private reflection partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pineupple - The conversation you can't have with anyone else",
    description:
      "A private reflection partner. Quiet, encrypted, and built for real inner work.",
    images: [
      {
        url: "https://pineupple.com/twitter-image",
        alt: "Pineupple — private reflection partner",
      },
    ],
    creator: "@pineupple",
    site: "@pineupple",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  category: "wellness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable} ${jetBrainsMono.variable}`}>
      <body>
        <Analytics />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
