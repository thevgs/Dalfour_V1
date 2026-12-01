import type { Metadata } from "next";
import BeautyProductDetail from "@/views/BeautyProductDetail";
import { createClient } from "@/lib/supabase/server";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("beauty_products")
    .select("name, description, image_url")
    .eq("id", id)
    .single();

  if (!data) {
    return { title: "Product Not Found" };
  }

  const image = data.image_url?.[0];

  return {
    title: data.name,
    description: data.description?.slice(0, 160),
    alternates: { canonical: `/beauty-product/${id}` },
    openGraph: {
      title: data.name,
      description: data.description?.slice(0, 160),
      images: image ? [{ url: image }] : undefined,
      url: absoluteUrl(`/beauty-product/${id}`),
    },
  };
}

export default async function BeautyProductDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("beauty_products")
    .select("name, description, image_url")
    .eq("id", id)
    .single();

  const jsonLd = data
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: data.name,
        description: data.description,
        image: data.image_url?.[0],
        brand: { "@type": "Brand", name: "St. Dalfour" },
      }
    : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <BeautyProductDetail />
    </>
  );
}
