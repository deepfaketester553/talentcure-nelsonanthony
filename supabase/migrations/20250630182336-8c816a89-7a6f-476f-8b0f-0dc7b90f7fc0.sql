
-- Insert application record when adding candidate to job pipeline
-- This function will be called when we add a candidate to a job
CREATE OR REPLACE FUNCTION add_candidate_to_job(
  p_candidate_id UUID,
  p_job_id UUID,
  p_status TEXT DEFAULT 'applied'
)
RETURNS UUID
LANGUAGE plpgsql
AS $$
DECLARE
  application_id UUID;
BEGIN
  -- Check if application already exists
  SELECT id INTO application_id
  FROM applications 
  WHERE candidate_id = p_candidate_id AND job_id = p_job_id;
  
  -- If not exists, create new application
  IF application_id IS NULL THEN
    INSERT INTO applications (candidate_id, job_id, status, applied_at)
    VALUES (p_candidate_id, p_job_id, p_status, NOW())
    RETURNING id INTO application_id;
  END IF;
  
  RETURN application_id;
END;
$$;
