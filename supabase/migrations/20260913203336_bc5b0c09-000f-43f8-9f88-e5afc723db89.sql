CREATE TABLE public.contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  work_email text NOT NULL CHECK (char_length(work_email) BETWEEN 5 AND 254),
  company text NOT NULL CHECK (char_length(company) BETWEEN 2 AND 160),
  website text CHECK (website IS NULL OR char_length(website) <= 300),
  project_type text NOT NULL CHECK (char_length(project_type) BETWEEN 2 AND 100),
  budget text NOT NULL CHECK (char_length(budget) BETWEEN 2 AND 100),
  timeline text NOT NULL CHECK (char_length(timeline) BETWEEN 2 AND 100),
  project_details text NOT NULL CHECK (char_length(project_details) BETWEEN 20 AND 3000),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.contact_inquiries TO anon, authenticated;
GRANT ALL ON public.contact_inquiries TO service_role;

ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a contact enquiry"
ON public.contact_inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 120
  AND char_length(work_email) BETWEEN 5 AND 254
  AND char_length(company) BETWEEN 2 AND 160
  AND char_length(project_type) BETWEEN 2 AND 100
  AND char_length(budget) BETWEEN 2 AND 100
  AND char_length(timeline) BETWEEN 2 AND 100
  AND char_length(project_details) BETWEEN 20 AND 3000
);