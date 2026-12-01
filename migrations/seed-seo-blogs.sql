-- Create blogs table (if missing) + seed 2 SEO posts
-- Run this entire file in Supabase → SQL Editor

CREATE TABLE IF NOT EXISTS public.blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_published_at ON public.blogs(published_at DESC);

ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view published blogs" ON public.blogs;
CREATE POLICY "Anyone can view published blogs" ON public.blogs
  FOR SELECT USING (published = true OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.is_admin = true
  ));

DROP POLICY IF EXISTS "Admins can insert blogs" ON public.blogs;
CREATE POLICY "Admins can insert blogs" ON public.blogs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.is_admin = true
    )
  );

DROP POLICY IF EXISTS "Admins can update blogs" ON public.blogs;
CREATE POLICY "Admins can update blogs" ON public.blogs
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.is_admin = true
    )
  );

DROP POLICY IF EXISTS "Admins can delete blogs" ON public.blogs;
CREATE POLICY "Admins can delete blogs" ON public.blogs
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.is_admin = true
    )
  );

-- Ensure admin profile exists for admin@stdalfour.ae
INSERT INTO public.profiles (id, first_name, last_name, is_admin)
SELECT id, 'Admin', 'User', true
FROM auth.users
WHERE email = 'admin@stdalfour.ae'
ON CONFLICT (id) DO UPDATE SET is_admin = true;

UPDATE auth.users
SET email_confirmed_at = COALESCE(email_confirmed_at, now())
WHERE email = 'admin@stdalfour.ae';

-- Seed SEO posts
INSERT INTO public.blogs (
  title,
  slug,
  excerpt,
  content,
  cover_image,
  published,
  published_at,
  meta_title,
  meta_description,
  updated_at
) VALUES
(
  'How to Verify Authentic St. Dalfour Cream',
  'how-to-verify-authentic-st-dalfour-cream',
  'Learn how to check your St. Dalfour cream authenticity with the official verification code before you use the product.',
  $md$
Counterfeit skincare shows up in markets across the UAE. If you bought St. Dalfour cream, spend one minute verifying the code before you open the jar.

## Why authenticity checks matter

Fake creams can irritate skin, skip active ingredients, and waste money. St. Dalfour issues each genuine pack a unique verification code so you can confirm the product against our records.

## Where to find your verification code

Look on the product packaging or seal for a short alphanumeric code. Keep the packaging until you finish the verification steps below.

## How to verify on cream.ae

1. Open the [product verification page](/validate).
2. Enter the code from your pack.
3. Submit and read the result.

A valid code confirms the product is registered. If the code is missing, already used beyond its limit, or not found, stop using the product and contact the seller.

## Tips for buying St. Dalfour cream safely

- Buy from known retailers or the official St. Dalfour channels.
- Inspect seals and packaging print quality before purchase.
- Verify the code as soon as you receive the product.
- Browse our [beauty products](/beauty-products) to compare genuine item details.

## What to do if verification fails

Do not apply the cream. Keep your receipt and packaging, then reach us through the [contact page](/contact). Share the code, purchase location, and photos of the pack so we can investigate.

Authentic St. Dalfour cream should pass verification. Use [Validate](/validate) any time you need a quick check.
$md$,
  '/hero-image.jpg',
  true,
  NOW(),
  'How to Verify Authentic St. Dalfour Cream | UAE Guide',
  'Check your St. Dalfour cream authenticity with the official verification code. Step-by-step guide for buyers in the UAE.'
),
(
  'Simple Daily Skincare Routine for Radiant Skin',
  'daily-skincare-routine-for-radiant-skin',
  'A short morning and night skincare routine that fits UAE heat and helps your skin stay clear, calm, and hydrated.',
  $md$
Hot weather, AC, and dust stress skin. You do not need a ten-step shelf. A short routine done every day beats a long one you skip.

## Morning routine

1. **Cleanse** — Wash with lukewarm water and a gentle cleanser. Pat dry. Do not rub.
2. **Tone lightly (optional)** — Use a mild toner if your skin feels tight after cleansing.
3. **Moisturize** — Apply a thin layer of cream while skin is still slightly damp so hydration locks in.
4. **Sunscreen** — Finish with broad-spectrum SPF before you leave home. Reapply if you stay outdoors.

## Night routine

1. **Remove the day** — Cleanse thoroughly to clear SPF, oil, and city dust.
2. **Treat (optional)** — If you use a serum, apply it on clean skin and wait a minute.
3. **Cream** — Massage St. Dalfour cream over face and neck in upward strokes. Use enough to cover without a heavy film.

## How to apply cream for better results

- Use clean hands.
- Start with a pea-sized amount; add more only if your skin still feels dry.
- Focus on dry zones: cheeks, around the mouth, and neck.
- Give the cream a few minutes to settle before pillows or makeup.

## UAE climate tips

- Keep cream out of direct sun and hot cars.
- Drink water through the day; dry indoor AC pulls moisture from skin.
- If your skin stings or breaks out after a new product, stop and [contact us](/contact).

## Build the habit

Pick fixed times: after breakfast and before bed. Consistency matters more than extra products. Explore our [beauty products](/beauty-products) when you are ready to match cream to your routine, and [verify authenticity](/validate) on every new pack.
$md$,
  '/HeroBG.jpg',
  true,
  NOW() + INTERVAL '1 minute',
  'Daily Skincare Routine for Radiant Skin | St. Dalfour',
  'Follow a simple morning and night skincare routine for radiant skin in the UAE. Cleanse, moisturize, protect, and apply cream the right way.'
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  excerpt = EXCLUDED.excerpt,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  published = EXCLUDED.published,
  published_at = COALESCE(public.blogs.published_at, EXCLUDED.published_at),
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  updated_at = NOW();
