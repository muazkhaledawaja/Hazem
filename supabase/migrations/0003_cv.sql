-- CV download: single-row table + public PDF bucket.
-- Used by src/app/(admin)/admin/cv/actions.ts and getCv() in src/lib/data.ts.
-- Run this once in the Supabase SQL editor.

create table if not exists public.cv (
  id int primary key check (id = 1), -- only one CV at a time
  filename text not null,
  file_url text not null,
  uploaded_at timestamptz not null default now()
);

alter table public.cv enable row level security;

drop policy if exists "public read cv" on public.cv;
create policy "public read cv" on public.cv for select using (true);

insert into storage.buckets (id, name, public)
values ('portfolio-cv', 'portfolio-cv', true)
on conflict (id) do nothing;

drop policy if exists "public read portfolio cv" on storage.objects;
create policy "public read portfolio cv"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portfolio-cv');
