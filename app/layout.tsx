import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cream.ae";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "St. Dalfour | Premium Skincare for Radiant Beauty",
    template: "%s | St. Dalfour",
  },
  description:
    "Discover St. Dalfour's premium skincare products that reveal your natural radiance with carefully crafted formulas for all skin types.",
  authors: [{ name: "St. Dalfour" }],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: siteUrl,
    siteName: "St. Dalfour",
    title: "St. Dalfour | Premium Skincare for Radiant Beauty",
    description:
      "Discover St. Dalfour's premium skincare products that reveal your natural radiance with carefully crafted formulas for all skin types.",
    images: [{ url: "/st.dalfour-logo.png", width: 512, height: 512, alt: "St. Dalfour" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "St. Dalfour | Premium Skincare for Radiant Beauty",
    description:
      "Discover St. Dalfour's premium skincare products that reveal your natural radiance.",
    images: ["/st.dalfour-logo.png"],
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
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
