create extension if not exists pgcrypto;

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  command_name text not null,
  operating_system text not null check (operating_system in ('macos', 'windows', 'linux')),
  example_command text not null,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.recent_searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  query text not null,
  operating_system text check (operating_system in ('macos', 'windows', 'linux')),
  result_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists community_posts_created_at_idx on public.community_posts (created_at desc);
create index if not exists community_posts_user_id_idx on public.community_posts (user_id);
create index if not exists recent_searches_user_id_created_at_idx on public.recent_searches (user_id, created_at desc);

alter table public.community_posts enable row level security;
alter table public.recent_searches enable row level security;

grant select on public.community_posts to anon;
grant select, insert, update, delete on public.community_posts to authenticated;
grant select, insert, delete on public.recent_searches to authenticated;

drop policy if exists "community_posts_public_read" on public.community_posts;
create policy "community_posts_public_read"
on public.community_posts
for select
to anon, authenticated
using (true);

drop policy if exists "community_posts_insert_own" on public.community_posts;
create policy "community_posts_insert_own"
on public.community_posts
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "community_posts_update_own" on public.community_posts;
create policy "community_posts_update_own"
on public.community_posts
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "community_posts_delete_own" on public.community_posts;
create policy "community_posts_delete_own"
on public.community_posts
for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "recent_searches_select_own" on public.recent_searches;
create policy "recent_searches_select_own"
on public.recent_searches
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "recent_searches_insert_own" on public.recent_searches;
create policy "recent_searches_insert_own"
on public.recent_searches
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "recent_searches_delete_own" on public.recent_searches;
create policy "recent_searches_delete_own"
on public.recent_searches
for delete
to authenticated
using (auth.uid() = user_id);
