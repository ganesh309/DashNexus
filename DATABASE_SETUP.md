# Database Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login and create a new project
3. Wait for the project to be ready

## 2. Get Your Credentials

1. Go to Project Settings > API
2. Copy your Project URL
3. Copy your Service Role Key (not the anon key)

## 3. Set Environment Variables

Create a `.env.local` file in your project root:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
\`\`\`

## 4. Run Database Scripts

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the scripts in order:
   - First: `scripts/01-create-tables.sql`
   - Second: `scripts/02-seed-data.sql`

## 5. Verify Setup

Check that all tables are created:
- admin
- users  
- marketing
- company_data

## Default Login Credentials

- **Admin**: admin / password
- **User**: user@example.com / password  
- **Marketing**: marketing@example.com / password

## Security Notes

- All passwords are hashed using bcrypt
- Row Level Security (RLS) is enabled
- Service role key allows full database access
- In production, consider additional security measures
