-- Run once in the Supabase SQL Editor (already run for project dquuzrmukaepaiiiyynp).
-- Creates a private bucket and lets the browser ADD report files only.

insert into storage.buckets (id, name, public, file_size_limit)
values ('reports', 'reports', false, 204800)
on conflict (id) do nothing;

drop policy if exists "Upload feature reports" on storage.objects;

create policy "Upload feature reports"
on storage.objects for insert
to anon
with check (
  bucket_id = 'reports'
  and name like 'report-%.md'
);
