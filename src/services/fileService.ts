import { supabase } from "@/integrations/supabase/client";
import { v4 as uuidv4 } from "uuid";

const BUCKET_NAME = "product-images";

/**
 * Uploads a file to the Supabase storage bucket and returns the public URL
 * @param file - The file to upload
 * @returns The public URL of the uploaded file
 */
export async function uploadProductImage(file: File): Promise<string> {
  try {
    // Create a unique file name to prevent collisions
    const fileExt = file.name.split(".").pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const filePath = `${fileName}`;

    // Upload the file to Supabase storage
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Error uploading file:", error);
      throw new Error(`Error uploading file: ${error.message}`);
    }

    // Get the public URL for the uploaded file
    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error("Error in uploadProductImage:", error);
    throw error;
  }
}

/**
 * Uploads multiple files to Supabase storage and returns an array of public URLs
 * @param files - Array of files to upload
 * @returns Array of public URLs for the uploaded files
 */
export async function uploadMultipleProductImages(
  files: File[]
): Promise<string[]> {
  try {
    // Upload each file and collect the public URLs
    const uploadPromises = files.map((file) => uploadProductImage(file));
    return await Promise.all(uploadPromises);
  } catch (error) {
    console.error("Error uploading multiple files:", error);
    throw error;
  }
}
