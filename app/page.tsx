import type { Metadata } from "next";
import Index from "@/views/Index";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "St. Dalfour",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/st.dalfour-logo.png"),
    description:
      "Premium skincare products crafted to reveal your natural radiance.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Index />
    </>
  );
}
