-- Verify RigMarketing Database Setup
-- Run this script to check if all tables were created successfully

-- Check if admin table exists and has data
SELECT 'admin' as table_name, COUNT(*) as record_count FROM admin
UNION ALL
-- Check if users table exists and has data  
SELECT 'users' as table_name, COUNT(*) as record_count FROM users
UNION ALL
-- Check if marketing table exists and has data
SELECT 'marketing' as table_name, COUNT(*) as record_count FROM marketing  
UNION ALL
-- Check if company_data table exists and has data
SELECT 'company_data' as table_name, COUNT(*) as record_count FROM company_data;

-- List all tables in the public schema
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check table structures
SELECT table_name, column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
ORDER BY table_name, ordinal_position;
