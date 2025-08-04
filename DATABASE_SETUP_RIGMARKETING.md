# RigMarketing Database Setup Guide

## ⚠️ IMPORTANT: Fix "relation does not exist" Error

The error `relation "public.admin" does not exist` means the database tables haven't been created yet. Follow these steps:

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login and create a new project
3. **Project Name**: `rigmarketing` (or any name you prefer)
4. Wait for the project to be ready (this can take 2-3 minutes)

## 2. Get Your Credentials

1. Go to **Project Settings** > **API**
2. Copy your **Project URL** (looks like: `https://abcdefghijk.supabase.co`)
3. Copy your **Service Role Key** (NOT the anon key - this is the longer key)

## 3. Set Environment Variables

Create a `.env.local` file in your project root:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
\`\`\`

## 4. Create Database Tables (CRITICAL STEP)

1. Go to your Supabase dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the content from `scripts/01-create-tables.sql`
5. Click **Run** to execute
6. Create another new query
7. Copy and paste the content from `scripts/02-seed-data.sql`
8. Click **Run** to execute

## 5. Verify Setup

Visit `/setup` in your application to check if all tables were created successfully.

## 6. Test Login

Once tables are created, use these credentials:
- **Admin**: `admin` / `password`
- **User**: `user@rigmarketing.com` / `password`
- **Marketing**: `marketing@rigmarketing.com` / `password`

## Troubleshooting

### Error: "relation does not exist"
- ✅ **Solution**: Run the SQL scripts in Supabase SQL Editor

### Error: "Invalid credentials"
- ✅ **Check**: Environment variables are set correctly
- ✅ **Check**: SQL scripts were executed successfully

### Error: "Database connection error"
- ✅ **Check**: SUPABASE_SERVICE_ROLE_KEY is the service role key (not anon key)
- ✅ **Check**: Project URL is correct

### Still having issues?
1. Visit `/setup` to see detailed status
2. Check browser console for detailed error messages
3. Verify all environment variables are set
4. Ensure SQL scripts ran without errors

## Quick Setup Checklist

- [ ] Supabase project created
- [ ] Environment variables set in `.env.local`
- [ ] `01-create-tables.sql` executed in Supabase
- [ ] `02-seed-data.sql` executed in Supabase
- [ ] Visit `/setup` to verify
- [ ] Test login at `/admin/login`

---

**Database Name**: rigmarketing  
**Application**: Role-Based Marketing Data Management System
