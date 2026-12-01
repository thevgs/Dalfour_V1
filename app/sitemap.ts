import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/beauty-products",
    "/blog",
    "/contact",
    "/validate",
  ].map((path) => ({
    url: absoluteUrl(path || "/"),
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  try {
    const supabase = await createClient();

    const [{ data: products }, { data: blogs }] = await Promise.all([
      supabase.from("beauty_products").select("id, created_at"),
      supabase
        .from("blogs")
        .select("slug, updated_at, published_at")
        .eq("published", true),
    ]);

    const productRoutes: MetadataRoute.Sitemap = (products || []).flatMap(
      (product) => [
        {
          url: absoluteUrl(`/beauty-product/${product.id}`),
          lastModified: product.created_at
            ? new Date(product.created_at)
            : new Date(),
          changeFrequency: "monthly",
          priority: 0.8,
        },
        {
          url: absoluteUrl(`/product/${product.id}`),
          lastModified: product.created_at
            ? new Date(product.created_at)
            : new Date(),
          changeFrequency: "monthly",
          priority: 0.8,
        },
      ]
    );

    const blogRoutes: MetadataRoute.Sitemap = (blogs || []).map((blog) => ({
      url: absoluteUrl(`/blog/${blog.slug}`),
      lastModified: new Date(blog.updated_at || blog.published_at || Date.now()),
      changeFrequency: "weekly",
      priority: 0.6,
    }));

    return [...staticRoutes, ...productRoutes, ...blogRoutes];
  } catch {
    return staticRoutes;
  }
}
