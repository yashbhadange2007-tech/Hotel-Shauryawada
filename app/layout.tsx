import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  // Set SITE_URL to the live address (for example on Vercel) so link previews resolve.
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: `${site.name}, ${site.city}: raan and village thalis in a stone wada`,
  description: site.description,
  openGraph: {
    title: `${site.name}, ${site.city}`,
    description: site.description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "The stone gate of Hotel Shauryawada at night, with its lit signboard" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#120d0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/rozha-one-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/rozha-one-deva.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/anek-devanagari-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
