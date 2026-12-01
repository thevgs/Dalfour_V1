export interface BeautyProduct {
  id: string;
  name: string;
  description: string;
  usage_instructions: string;
  image_url: string[];
  created_at: string;
  usedCodesCount?: number;
  unusedCodesCount?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  published: boolean;
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}
