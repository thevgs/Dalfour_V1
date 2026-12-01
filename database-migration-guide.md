# Database Migration Guide - Dalfore Project

## Overview
This guide will help you migrate from Supabase to your preferred database. The current application uses:
- PostgreSQL database (via Supabase)
- Authentication system
- File storage for product images
- Three main tables: beauty_products, verification_codes, profiles

## Migration Options

### Option 1: PostgreSQL + Prisma (Recommended)
**Pros:** Most similar to current setup, excellent TypeScript support, easy migration
**Cons:** Requires PostgreSQL server setup

### Option 2: MySQL + Prisma
**Pros:** Popular, well-supported, good performance
**Cons:** Different SQL syntax, requires MySQL server

### Option 3: MongoDB + Mongoose
**Pros:** NoSQL flexibility, easy scaling
**Cons:** Complete rewrite of queries, different data structure

### Option 4: SQLite + Prisma
**Pros:** No server setup, perfect for development
**Cons:** Not suitable for production scaling

## Current Database Schema

### Tables:
1. **beauty_products**
   - id (string, primary key)
   - name (string)
   - description (string)
   - usage_instructions (string)
   - image_url (string array)
   - created_at (timestamp)

2. **verification_codes**
   - id (string, primary key)
   - code (string, unique)
   - customer_name (string, nullable)
   - product_id (string, foreign key to beauty_products)
   - max_validations (number, nullable)
   - validation_count (number, nullable)
   - status (string, nullable)
   - created_at (timestamp)

3. **profiles**
   - id (string, primary key)
   - first_name (string, nullable)
   - last_name (string, nullable)
   - is_admin (boolean, nullable)
   - created_at (timestamp)
   - updated_at (timestamp)

## Next Steps
Choose your preferred database option and follow the specific migration guide in the corresponding folder.
