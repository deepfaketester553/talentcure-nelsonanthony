
-- Remove departments table and all related data
DROP TABLE IF EXISTS public.departments CASCADE;

-- Remove any references to departments in other tables
ALTER TABLE public.interviews DROP COLUMN IF EXISTS department_id;

-- Remove department column from jobs table if it exists as a foreign key reference
-- Note: The jobs table has a department column but it appears to be text, not a foreign key
-- So we'll leave it as is since it might be used for department names as text
