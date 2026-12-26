-- Kraton Digital: Skema Database & Storage Bucket Supabase
-- Jalankan file ini sekali di Supabase Dashboard > SQL Editor > New Query > Run.

create table if not exists public.invitations (
  id text primary key,
  slug text unique not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  tier text not null default 'kraton' check (tier in ('madya', 'utama', 'kraton')),
  config jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_invitations_slug on public.invitations (slug);

create table if not exists public.rsvps_wishes (
  id text primary key,
  slug text not null references public.invitations (slug) on update cascade on delete cascade,
  guest_name text not null,
  attendance text not null check (attendance in ('hadir', 'tidak_hadir', 'ragu')),
  pax integer not null default 1,
  session_choice text,
  message text not null,
  is_visible boolean not null default true,
  created_at text not null
);

create index if not exists idx_rsvps_slug on public.rsvps_wishes (slug);

-- Row Level Security (RLS)
alter table public.invitations enable row level security;
alter table public.rsvps_wishes enable row level security;

-- Tamu publik boleh membaca undangan aktif & ucapan yang ditampilkan,
-- serta mengirim RSVP baru. Perubahan admin ditangani lewat server API (service_role).
drop policy if exists "Public read published invitations" on public.invitations;
create policy "Public read published invitations"
  on public.invitations
  for select
  using (status = 'published');

drop policy if exists "Public read visible rsvps" on public.rsvps_wishes;
create policy "Public read visible rsvps"
  on public.rsvps_wishes
  for select
  using (is_visible = true);

drop policy if exists "Public insert rsvps" on public.rsvps_wishes;
create policy "Public insert rsvps"
  on public.rsvps_wishes
  for insert
  with check (true);

-- Storage Bucket untuk upload foto & MP3 klien
insert into storage.buckets (id, name, public)
values ('invitation-media', 'invitation-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read invitation media" on storage.objects;
create policy "Public read invitation media"
  on storage.objects
  for select
  using (bucket_id = 'invitation-media');
