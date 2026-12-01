
import { supabase } from "@/integrations/supabase/client";
import { BeautyProduct } from "@/lib/types";

export async function getProductById(id: string): Promise<BeautyProduct | null> {
  const { data, error } = await supabase
    .from("beauty_products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }

  return data;
}

export async function getAllProducts(): Promise<BeautyProduct[]> {
  const { data, error } = await supabase
    .from("beauty_products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching products:", error);
    return [];
  }

  return data || [];
}

export async function createProduct(product: Omit<BeautyProduct, 'id' | 'created_at'>): Promise<BeautyProduct | null> {
  const { data, error } = await supabase
    .from("beauty_products")
    .insert([product])
    .select()
    .single();

  if (error) {
    console.error("Error creating product:", error);
    return null;
  }

  return data;
}

export async function updateProduct(id: string, updates: Partial<BeautyProduct>): Promise<BeautyProduct | null> {
  const { data, error } = await supabase
    .from("beauty_products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating product:", error);
    return null;
  }

  return data;
}
