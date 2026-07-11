import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://studioarc.design"),
  title: {
    template: "%s | Studio Arc",
    default: "Studio Arc — Interior Design Studio | Dubai & Worldwide",
  },
  description:
    "An award-winning interior design studio crafting spaces of quiet luxury across the Middle East, Europe, and the Americas. Residential, commercial, and hospitality design.",
  keywords: [
    "interior design",
    "luxury interiors",
    "Dubai interior designer",
    "residential design",
    "commercial design",
    "hospitality design",
    "international interior design",
    "boutique design studio",
  ],
  authors: [{ name: "Studio Arc" }],
  creator: "Studio Arc",
  publisher: "Studio Arc",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://studioarc.design",
    siteName: "Studio Arc",
    title: "Studio Arc — Interior Design Studio | Dubai & Worldwide",
    description:
      "An award-winning interior design studio crafting spaces of quiet luxury across the Middle East, Europe, and the Americas.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=630&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Studio Arc Interior Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Arc — Interior Design Studio",
    description:
      "Crafting spaces of quiet luxury across the Middle East, Europe, and the Americas.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=630&fit=crop&q=80",
    ],
  },
  alternates: {
    canonical: "https://studioarc.design",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <CustomCursor />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
