import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";
import { absoluteUrl } from "@/lib/site";
import { BlogPost } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!data) {
    return { title: "Post Not Found" };
  }

  const blog = data as BlogPost;
  const title = blog.meta_title || blog.title;
  const description =
    blog.meta_description || blog.excerpt || blog.content.slice(0, 160);

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: absoluteUrl(`/blog/${slug}`),
      images: blog.cover_image ? [{ url: blog.cover_image }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!data) {
    notFound();
  }

  const blog = data as BlogPost;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.meta_title || blog.title,
    description:
      blog.meta_description || blog.excerpt || blog.content.slice(0, 160),
    image: blog.cover_image
      ? [blog.cover_image.startsWith("http")
          ? blog.cover_image
          : absoluteUrl(blog.cover_image)]
      : undefined,
    datePublished: blog.published_at || blog.created_at,
    dateModified: blog.updated_at,
    author: {
      "@type": "Organization",
      name: "St. Dalfour",
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: "St. Dalfour",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/st.dalfour-logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${blog.slug}`),
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md">
        <Header />
      </div>
      <article className="container mx-auto px-4 sm:px-6 pt-28 pb-16 max-w-3xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {blog.title}
          </h1>
          {blog.published_at ? (
            <p className="text-sm text-muted-foreground">
              {new Date(blog.published_at).toLocaleDateString()}
            </p>
          ) : null}
          {blog.excerpt ? (
            <p className="mt-4 text-lg text-muted-foreground">{blog.excerpt}</p>
          ) : null}
        </header>

        {blog.cover_image ? (
          <img
            src={blog.cover_image}
            alt={`${blog.title} — St. Dalfour skincare guide`}
            width={1200}
            height={640}
            className="w-full h-64 md:h-80 object-cover rounded-2xl mb-10"
          />
        ) : null}

        <div className="prose prose-lg max-w-none prose-headings:font-playfair prose-a:text-primary">
          <ReactMarkdown>{blog.content}</ReactMarkdown>
        </div>
      </article>
      <Footer />
    </div>
  );
}
