/*
  # Create Files Table

  1. New Tables
    - `files`
      - `id` (uuid, primary key) - Unique identifier for each file
      - `file_name` (text) - Name of the uploaded file
      - `file_url` (text) - Storage URL for the file
      - `file_type` (text) - MIME type (PDF or image)
      - `uploaded_date` (timestamptz) - When the file was uploaded
      - `uploaded_by` (text, optional) - Username of uploader
      - `created_at` (timestamptz) - Record creation timestamp
  
  2. Security
    - Enable RLS on `files` table
    - Add policy for public read access (suitable for demo app)
    - Add policy for public insert access (suitable for demo app)
*/

CREATE TABLE IF NOT EXISTS files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name text NOT NULL,
  file_url text NOT NULL,
  file_type text NOT NULL,
  uploaded_date timestamptz DEFAULT now(),
  uploaded_by text DEFAULT 'user',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view files"
  ON files
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert files"
  ON files
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can delete files"
  ON files
  FOR DELETE
  TO public
  USING (true);

CREATE INDEX IF NOT EXISTS idx_files_uploaded_date ON files(uploaded_date DESC);
CREATE INDEX IF NOT EXISTS idx_files_file_name ON files(file_name);