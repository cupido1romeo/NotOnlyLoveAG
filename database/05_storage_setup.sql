-- Supabase Storage Setup for NotOnlyLove
-- Execute this in Supabase SQL Editor after setting up storage bucket

-- Create storage bucket for user photos (do this in Supabase Dashboard first)
-- 1. Go to Storage in Supabase Dashboard
-- 2. Create a new bucket called 'user-photos'
-- 3. Set it to public
-- 4. Then run the policies below

-- Storage policies for user-photos bucket
CREATE POLICY "Users can view all photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'user-photos');

CREATE POLICY "Users can upload their own photos" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'user-photos' AND 
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update their own photos" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'user-photos' AND 
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete their own photos" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'user-photos' AND 
    (storage.foldername(name))[1] = auth.uid()::text
  );