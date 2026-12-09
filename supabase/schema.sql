-- =============================================================================
-- The Lost & Found Detective — Supabase PostgreSQL Schema & Storage Policies
-- Run this script once in Supabase Dashboard -> SQL Editor.
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. Profiles (extends auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Automatically provision a profile row on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 2. Lost & Found Items
-- -----------------------------------------------------------------------------
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in ('lost', 'found')),
  title text not null,
  category text not null,
  description text not null,
  image_url text,
  location_name text not null,
  latitude double precision,
  longitude double precision,
  event_timestamp timestamptz not null,
  status text not null default 'open' check (
    status in ('open', 'under_review', 'matched', 'verified', 'recovered', 'closed')
  ),
  ai_tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists items_type_status_idx on public.items (type, status);
create index if not exists items_user_id_idx on public.items (user_id);
create index if not exists items_created_at_idx on public.items (created_at desc);

alter table public.items enable row level security;

drop policy if exists "Anyone can browse open items" on public.items;
create policy "Anyone can browse open items"
  on public.items for select
  using (true);

drop policy if exists "Authenticated users can insert own items" on public.items;
create policy "Authenticated users can insert own items"
  on public.items for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own items" on public.items;
create policy "Users can update own items"
  on public.items for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own items" on public.items;
create policy "Users can delete own items"
  on public.items for delete
  to authenticated
  using (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 3. Private Item Verification Traits (never exposed in public browse queries)
-- -----------------------------------------------------------------------------
create table if not exists public.item_secrets (
  item_id uuid primary key references public.items(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  hidden_traits text not null,
  created_at timestamptz not null default now()
);

alter table public.item_secrets enable row level security;

drop policy if exists "Submitter can read own item secrets" on public.item_secrets;
create policy "Submitter can read own item secrets"
  on public.item_secrets for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Submitter can insert own item secrets" on public.item_secrets;
create policy "Submitter can insert own item secrets"
  on public.item_secrets for insert
  to authenticated
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 4. AI Match Candidates
-- -----------------------------------------------------------------------------
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  lost_item_id uuid not null references public.items(id) on delete cascade,
  found_item_id uuid not null references public.items(id) on delete cascade,
  confidence_score numeric(5,2) not null check (confidence_score >= 0 and confidence_score <= 100),
  visual_score numeric(5,2) not null default 0,
  semantic_score numeric(5,2) not null default 0,
  spatiotemporal_score numeric(5,2) not null default 0,
  reasoning_summary text not null,
  status text not null default 'pending_review' check (
    status in ('pending_review', 'verification_requested', 'verified', 'rejected')
  ),
  created_at timestamptz not null default now(),
  unique (lost_item_id, found_item_id)
);

create index if not exists matches_lost_idx on public.matches (lost_item_id);
create index if not exists matches_found_idx on public.matches (found_item_id);

alter table public.matches enable row level security;

drop policy if exists "Involved users can view their matches" on public.matches;
create policy "Involved users can view their matches"
  on public.matches for select
  to authenticated
  using (
    exists (
      select 1 from public.items i
      where i.id in (matches.lost_item_id, matches.found_item_id)
        and i.user_id = auth.uid()
    )
  );

-- -----------------------------------------------------------------------------
-- 5. Ownership Verification Challenges
-- -----------------------------------------------------------------------------
create table if not exists public.verification_challenges (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matches(id) on delete cascade,
  claimant_id uuid not null references public.profiles(id) on delete cascade,
  questions jsonb not null default '[]'::jsonb,
  answers jsonb,
  evaluation_notes text,
  status text not null default 'pending' check (status in ('pending', 'passed', 'failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.verification_challenges enable row level security;

drop policy if exists "Claimant or finder can view verification challenges" on public.verification_challenges;
create policy "Claimant or finder can view verification challenges"
  on public.verification_challenges for select
  to authenticated
  using (
    auth.uid() = claimant_id
    or exists (
      select 1
      from public.matches m
      join public.items i on i.id in (m.lost_item_id, m.found_item_id)
      where m.id = verification_challenges.match_id
        and i.user_id = auth.uid()
    )
  );

-- -----------------------------------------------------------------------------
-- 6. User Notifications
-- -----------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  is_read boolean not null default false,
  action_url text,
  created_at timestamptz not null default now()
);

create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);

alter table public.notifications enable row level security;

drop policy if exists "Users can view own notifications" on public.notifications;
create policy "Users can view own notifications"
  on public.notifications for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can update own notifications" on public.notifications;
create policy "Users can update own notifications"
  on public.notifications for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 7. Supabase Storage Bucket for Item Images
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('item-images', 'item-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read access to item images" on storage.objects;
create policy "Public read access to item images"
  on storage.objects for select
  using (bucket_id = 'item-images');

drop policy if exists "Authenticated users can upload item images to own folder" on storage.objects;
create policy "Authenticated users can upload item images to own folder"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'item-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can delete own item images" on storage.objects;
create policy "Users can delete own item images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'item-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
