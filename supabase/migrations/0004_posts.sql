-- ---------- posts (flexible content: images, articles, links, notes) ----------
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  kind text not null default 'article' check (kind in ('image', 'article', 'link', 'note')),
  title text not null,
  excerpt text,
  body text,
  image_url text,
  link_url text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger posts_set_updated_at before update on public.posts
  for each row execute function public.set_updated_at();

alter table public.posts enable row level security;
create policy "public read published posts" on public.posts for select using (published);
