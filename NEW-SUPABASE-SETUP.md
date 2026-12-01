# New Supabase Database Setup Guide

## 🚀 Quick Setup Steps

### 1. Create New Supabase Project
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Fill in project details:
   - **Name**: `dalfore-new` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users
4. Wait 2-3 minutes for setup to complete

### 2. Get Your Credentials
1. In your new project, go to **Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **Anon/Public Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 3. Set Up Database Schema
1. In your new Supabase project, go to **SQL Editor**
2. Copy and paste the entire contents of `supabase-schema.sql`
3. Click **Run** to create all tables and policies

### 4. Configure Your Project
1. Create `.env.local` file in your project root:
   ```bash
   touch .env.local
   ```

2. Add your Supabase credentials to `.env.local`:
   ```env
   VITE_SUPABASE_URL=https://mrjzzkbfjxjhkavnlrsg.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1yanp6a2JmanhqaGthdm5scnNnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc2MzA0NzIsImV4cCI6MjA3MzIwNjQ3Mn0.nJqtg2w_8dKCG5WcNfeKIQ6N_pXKstZ0U6uTKevoLKs
   ```

3. ✅ `supabase/config.toml` is already updated with your project ID

### 5. Set Up File Storage
1. In your Supabase project, go to **Storage**
2. You should see a `product-images` bucket (created by the schema)
3. If not, create it manually:
   - Click "New Bucket"
   - Name: `product-images`
   - Make it public: ✅

### 6. Create Admin User
1. Go to **Authentication** → **Users**
2. Click "Add User"
3. Create an admin user with email/password
4. Go to **SQL Editor** and run:
   ```sql
   UPDATE profiles 
   SET is_admin = true 
   WHERE id = 'your-user-id-here';
   ```

### 7. Test Your Setup
1. Start your development server:
   ```bash
   npm run dev
   ```
2. Try logging in with your admin account
3. Test adding a product and generating codes

## 🔧 Troubleshooting

### Common Issues:

**"Missing Supabase environment variables"**
- Make sure `.env.local` exists and has the correct values
- Restart your development server after adding environment variables

**"Invalid API key"**
- Double-check your credentials in `.env.local`
- Make sure there are no extra spaces or quotes

**"Permission denied" errors**
- Check that your user has `is_admin = true` in the profiles table
- Verify RLS policies are set up correctly

**File upload not working**
- Ensure the `product-images` bucket exists and is public
- Check storage policies in the SQL editor

## 📊 Database Schema

Your new database will have these tables:
- `profiles` - User profiles with admin flags
- `beauty_products` - Product catalog
- `verification_codes` - Authentication codes
- `storage.buckets` - File storage for product images

## 🔐 Security Features

- Row Level Security (RLS) enabled on all tables
- Public read access for products and verification codes
- Admin-only write access for products and codes
- Automatic profile creation on user signup
- Secure file storage with proper policies

## 🎉 You're Ready!

Your Dalfore application is now connected to a fresh Supabase database. All the existing functionality will work exactly the same, but with your own isolated database instance.
