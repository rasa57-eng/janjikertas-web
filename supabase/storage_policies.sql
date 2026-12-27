-- Buat bucket privat 'invitation-media' di Supabase Storage
-- Struktur path wajib: {owner_id}/{invitation_id}/{slot}/{filename}

create policy "owner_upload_own_media" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'invitation-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "owner_read_own_media" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'invitation-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "owner_delete_own_media" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'invitation-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
