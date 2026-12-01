import { supabase } from "@/integrations/supabase/client";
import { BlogPost } from "@/lib/types";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }

  return (data as BlogPost[]) || [];
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error) {
    console.error("Error fetching blog:", error);
    return null;
  }

  return data as BlogPost;
}

export async function getAllBlogsAdmin(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("Error fetching admin blogs:", error);
    return [];
  }

  return (data as BlogPost[]) || [];
}

export async function createBlog(
  blog: Omit<BlogPost, "id" | "created_at" | "updated_at">
): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blogs")
    .insert([blog])
    .select()
    .single();

  if (error) {
    console.error("Error creating blog:", error);
    throw error;
  }

  return data as BlogPost;
}

export async function updateBlog(
  id: string,
  updates: Partial<BlogPost>
): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blogs")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating blog:", error);
    throw error;
  }

  return data as BlogPost;
}

export async function deleteBlog(id: string): Promise<void> {
  const { error } = await supabase.from("blogs").delete().eq("id", id);
  if (error) {
    console.error("Error deleting blog:", error);
    throw error;
  }
}
