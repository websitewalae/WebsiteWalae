-- Run in the Supabase SQL Editor before enabling article image uploads.
-- Article covers are public assets. Uploads use the dashboard's authenticated role.
begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('article-covers', 'article-covers', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

drop policy if exists "Authenticated users can upload article covers" on storage.objects;
create policy "Authenticated users can upload article covers"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'article-covers');

commit;
