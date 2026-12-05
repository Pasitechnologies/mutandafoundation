create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'editor')),
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  bucket text not null,
  kind text not null check (kind in ('image', 'document')),
  original_filename text not null,
  content_type text not null,
  size_bytes bigint not null,
  alt_text text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table public.leadership (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  biography text,
  image_asset_id uuid references public.media_assets(id) on delete set null,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('project', 'activity')),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text,
  location text,
  start_date date,
  end_date date,
  image_asset_id uuid references public.media_assets(id) on delete set null,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text not null,
  cover_asset_id uuid references public.media_assets(id) on delete set null,
  published_at timestamptz,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  category text,
  publication_date date,
  cover_asset_id uuid references public.media_assets(id) on delete set null,
  document_asset_id uuid not null references public.media_assets(id),
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.media_assets enable row level security;
alter table public.site_settings enable row level security;
alter table public.leadership enable row level security;
alter table public.projects enable row level security;
alter table public.news_posts enable row level security;
alter table public.resources enable row level security;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('admin', 'editor')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger site_settings_updated_at before update on public.site_settings
for each row execute function public.set_updated_at();
create trigger leadership_updated_at before update on public.leadership
for each row execute function public.set_updated_at();
create trigger projects_updated_at before update on public.projects
for each row execute function public.set_updated_at();
create trigger news_posts_updated_at before update on public.news_posts
for each row execute function public.set_updated_at();
create trigger resources_updated_at before update on public.resources
for each row execute function public.set_updated_at();

-- Published public reads.
create policy "public can read published leadership"
on public.leadership for select
to anon, authenticated
using (is_published);

create policy "public can read published projects"
on public.projects for select
to anon, authenticated
using (is_published);

create policy "public can read published news"
on public.news_posts for select
to anon, authenticated
using (is_published);

create policy "public can read published resources"
on public.resources for select
to anon, authenticated
using (is_published);

-- Staff may read all records in content tables.
create policy "staff can read leadership" on public.leadership for select
to authenticated using (public.is_staff());
create policy "staff can insert leadership" on public.leadership for insert
to authenticated with check (public.is_staff());
create policy "staff can update leadership" on public.leadership for update
to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff can delete leadership" on public.leadership for delete
to authenticated using (public.is_staff());

create policy "staff can read projects" on public.projects for select
to authenticated using (public.is_staff());
create policy "staff can insert projects" on public.projects for insert
to authenticated with check (public.is_staff());
create policy "staff can update projects" on public.projects for update
to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff can delete projects" on public.projects for delete
to authenticated using (public.is_staff());

create policy "staff can read news" on public.news_posts for select
to authenticated using (public.is_staff());
create policy "staff can insert news" on public.news_posts for insert
to authenticated with check (public.is_staff());
create policy "staff can update news" on public.news_posts for update
to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff can delete news" on public.news_posts for delete
to authenticated using (public.is_staff());

create policy "staff can read resources" on public.resources for select
to authenticated using (public.is_staff());
create policy "staff can insert resources" on public.resources for insert
to authenticated with check (public.is_staff());
create policy "staff can update resources" on public.resources for update
to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff can delete resources" on public.resources for delete
to authenticated using (public.is_staff());

-- Profile reads are restricted; staff can read their own profile and admins may read all.
create policy "staff can read own profile" on public.profiles for select
to authenticated using (id = auth.uid());
create policy "admins can read all profiles" on public.profiles for select
to authenticated using (public.is_admin());
create policy "admins can update profiles" on public.profiles for update
to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins can insert profiles" on public.profiles for insert
to authenticated with check (public.is_admin());
create policy "admins can delete profiles" on public.profiles for delete
to authenticated using (public.is_admin());

-- Public media metadata is exposed only for assets used by published content or hero settings.
create policy "public can read published media" on public.media_assets for select
to anon, authenticated
using (
  exists (select 1 from public.leadership l where l.image_asset_id = id and l.is_published)
  or exists (select 1 from public.projects p where p.image_asset_id = id and p.is_published)
  or exists (select 1 from public.news_posts n where n.cover_asset_id = id and n.is_published)
  or exists (select 1 from public.resources r where (r.cover_asset_id = id or r.document_asset_id = id) and r.is_published)
  or exists (
    select 1 from public.site_settings s
    where s.key = 'homepage_hero'
      and s.value->>'mediaAssetId' = media_assets.id::text
  )
);

create policy "staff can read media" on public.media_assets for select
to authenticated using (public.is_staff());
create policy "staff can insert media" on public.media_assets for insert
to authenticated with check (public.is_staff());
create policy "staff can update media" on public.media_assets for update
to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff can delete media" on public.media_assets for delete
to authenticated using (public.is_staff());

-- Only admins may read or change protected site settings.
create policy "public can read homepage hero"
on public.site_settings for select
to anon, authenticated
using (key = 'homepage_hero');
create policy "public cannot read arbitrary settings" on public.site_settings for select
to anon using (false);
create policy "admins can read site settings" on public.site_settings for select
to authenticated using (public.is_admin());
create policy "admins can insert site settings" on public.site_settings for insert
to authenticated with check (public.is_admin());
create policy "admins can update site settings" on public.site_settings for update
to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins can delete site settings" on public.site_settings for delete
to authenticated using (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('site-images', 'site-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('public-documents', 'public-documents', false, 20971520, array['application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "public can read public images"
on storage.objects for select
to anon, authenticated
using (
  bucket_id = 'site-images'
  and exists (
    select 1
    from public.media_assets m
    where m.bucket = 'site-images'
      and m.storage_path = storage.objects.name
      and (
        exists (select 1 from public.leadership l where l.image_asset_id = m.id and l.is_published)
        or exists (select 1 from public.projects p where p.image_asset_id = m.id and p.is_published)
        or exists (select 1 from public.news_posts n where n.cover_asset_id = m.id and n.is_published)
        or exists (select 1 from public.resources r where r.cover_asset_id = m.id and r.is_published)
        or exists (
          select 1
          from public.site_settings s
          where s.key = 'homepage_hero'
            and s.value->>'mediaAssetId' = m.id::text
        )
      )
  )
);

create policy "staff can read public documents"
on storage.objects for select
to authenticated
using (bucket_id = 'public-documents' and public.is_staff());

create policy "staff can upload public images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'site-images' and public.is_staff());

create policy "staff can replace public images"
on storage.objects for update
to authenticated
using (bucket_id = 'site-images' and public.is_staff())
with check (bucket_id = 'site-images' and public.is_staff());

create policy "staff can delete public images"
on storage.objects for delete
to authenticated
using (bucket_id = 'site-images' and public.is_staff());

create policy "staff can upload public documents"
on storage.objects for insert
to authenticated
with check (bucket_id = 'public-documents' and public.is_staff());

create policy "staff can replace public documents"
on storage.objects for update
to authenticated
using (bucket_id = 'public-documents' and public.is_staff())
with check (bucket_id = 'public-documents' and public.is_staff());

create policy "staff can delete public documents"
on storage.objects for delete
to authenticated
using (bucket_id = 'public-documents' and public.is_staff());
