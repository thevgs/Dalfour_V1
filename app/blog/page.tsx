import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";
import { BlogPost } from "@/lib/types";

export const metadata: Metadata = {
  title: "Skincare Blog | Tips, Routines & Product Guides",
  description:
    "Read St. Dalfour skincare tips, authenticity checks, and daily routines for radiant skin in the UAE.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "St. Dalfour Skincare Blog",
    description:
      "Authenticity guides, routines, and product tips from St. Dalfour.",
  },
};

export const revalidate = 60;

export default async function BlogIndexPage() {
  let blogs: BlogPost[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("blogs")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false });
    blogs = (data as BlogPost[]) || [];
  } catch {
    blogs = [];
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md">
        <Header />
      </div>
      <main className="container mx-auto px-4 sm:px-6 pt-28 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Blog</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Skincare tips, routines, and updates from St. Dalfour.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            No published posts yet. Check back soon.
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="group block overflow-hidden rounded-2xl bg-white shadow-md border border-gray-100 hover:shadow-xl transition-shadow"
              >
                {blog.cover_image ? (
                  <img
                    src={blog.cover_image}
                    alt={blog.title}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-48 w-full bg-gradient-to-br from-primary/10 to-accent/10" />
                )}
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-primary mb-2 group-hover:underline">
                    {blog.title}
                  </h2>
                  {blog.excerpt ? (
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {blog.excerpt}
                    </p>
                  ) : null}
                  {blog.published_at ? (
                    <p className="text-xs text-muted-foreground mt-4">
                      {new Date(blog.published_at).toLocaleDateString()}
                    </p>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
