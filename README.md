# St. Dalfour Cream (Next.js)

Premium skincare site with product validation, admin tools, and a Supabase-backed blog.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (auth, products, verification codes, blogs)

## Environment

Copy `.env.example` to `.env.local` and set:

```env
NEXT_PUBLIC_SUPABASE_URL=https://soahkjwcitqezpqpfgvz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SITE_URL=https://cream.ae
```

## Blog table setup

Run [`migrations/create-blogs.sql`](migrations/create-blogs.sql) once in the Supabase SQL editor for project `soahkjwcitqezpqpfgvz` before using Manage Blogs in admin.

Admin users need `profiles.is_admin = true` in that same project.

## Scripts

```sh
npm install
npm run dev
npm run build
npm start
```

Dev server: [http://localhost:3000](http://localhost:3000)

## SEO

- Metadata API on key routes
- `/sitemap.xml` and `/robots.txt`
- JSON-LD for Organization, Product, and BlogPosting
- `/admin` and `/auth` are noindex
