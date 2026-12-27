-- JanjiKertas Phase 5 — Initial Multi-Tenant PostgreSQL Schema + RLS
-- Packages: Silver (Rp 50.000) & Gold (Rp 80.000)
-- Active Add-ons: privacy, livestream (Silver & Gold), split (Gold only)
-- Coming Soon: bilingual, registry, dresscode, qrcheckin

create extension if not exists "pgcrypto";

create table if not exists public.packages (
  id text primary key, -- 'silver' | 'gold'
  name text not null,
  price_idr integer not null check (price_idr >= 0),
  duration_months integer not null default 6,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.addon_catalog (
  code text primary key, -- 'privacy' | 'livestream' | 'split' | 'bilingual' | ...
  name text not null,
  description text not null,
  release_status text not null check (release_status in ('available', 'coming_soon')),
  included_in_packages text[] not null default '{}'
);

create table if not exists public.templates (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null,
  color text not null,
  badges text[] not null default '{}',
  theme_config jsonb not null default '{}'::jsonb,
  version text not null default '1.0',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  package_id text not null references public.packages(id),
  template_id text not null references public.templates(id),
  slug text unique not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  expires_at timestamptz,

  -- Profil Mempelai (terpisah untuk ayah, ibu, urutan anak)
  bride_name text not null,
  bride_nick text not null,
  bride_father text,
  bride_mother text,
  bride_child_order text,
  groom_name text not null,
  groom_nick text not null,
  groom_father text,
  groom_mother text,
  groom_child_order text,
  show_parents boolean not null default true,

  -- Identitas, Kutipan, Acara, Hadiah
  quote text,
  event_date date not null,
  akad_venue text,
  akad_time text,
  resepsi_venue text,
  resepsi_time text,
  address text,
  bank_name text,
  bank_number text,
  bank_holder text,

  -- Live Streaming (aktif di Silver & Gold)
  livestream_enabled boolean not null default false,
  livestream_platform text,
  livestream_schedule text,
  livestream_url text,

  section_visibility jsonb not null default '{"quote":true,"story":true,"gallery":true,"livestream":true,"gift":true}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.story_milestones (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  year text not null,
  title text not null,
  description text not null,
  sort_order integer not null default 0
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  slot text not null check (slot in ('cover', 'bride', 'groom', 'gallery')),
  storage_path text not null,
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp')),
  size_bytes integer not null check (size_bytes <= 2097152),
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.invitation_variants (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  internal_name text not null,
  description text,
  is_main boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.invitation_variant_section_overrides (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.invitation_variants(id) on delete cascade,
  greeting_override text,
  event_note_override text,
  session_mode text not null default 'all' check (session_mode in ('all', 'akad_first', 'resepsi_only')),
  updated_at timestamptz not null default now(),
  unique(variant_id)
);

create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  variant_id uuid references public.invitation_variants(id) on delete set null,
  token text unique not null default encode(gen_random_bytes(16), 'hex'),
  name text not null,
  category text not null default 'Tamu Umum',
  is_vip boolean not null default false,
  link_status text not null default 'not_shared' check (link_status in ('not_shared', 'shared_manual', 'opened', 'rsvp', 'revoked')),
  rsvp_status text not null default 'pending' check (rsvp_status in ('pending', 'attending', 'maybe', 'declined')),
  guest_count integer not null default 1 check (guest_count between 0 and 10),
  created_at timestamptz not null default now()
);

create table if not exists public.rsvp_messages (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_id uuid references public.guests(id) on delete set null,
  sender_name text not null,
  status text not null check (status in ('attending', 'maybe', 'declined')),
  message text not null,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- Privacy: NEVER store plaintext passcodes! Only hashed_passcode.
create table if not exists public.invitation_access_settings (
  invitation_id uuid primary key references public.invitations(id) on delete cascade,
  access_mode text not null default 'link_only' check (access_mode in ('public', 'link_only', 'passcode')),
  passcode_hash text,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  package_id text not null references public.packages(id),
  template_id text not null references public.templates(id),
  subtotal_idr integer not null,
  discount_idr integer not null default 0,
  total_idr integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'expired', 'refunded')),
  created_at timestamptz not null default now()
);

create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  order_number text not null,
  transaction_id text unique not null, -- idempotency key
  transaction_status text not null,
  raw_payload jsonb not null,
  received_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid references public.invitations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null, -- never log plaintext passcodes or tokens
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS) on all tenant tables
alter table public.invitations enable row level security;
alter table public.story_milestones enable row level security;
alter table public.media_assets enable row level security;
alter table public.invitation_variants enable row level security;
alter table public.invitation_variant_section_overrides enable row level security;
alter table public.guests enable row level security;
alter table public.rsvp_messages enable row level security;
alter table public.invitation_access_settings enable row level security;
alter table public.orders enable row level security;
alter table public.audit_logs enable row level security;

-- Owner-only policies (example baseline)
create policy "owners_manage_invitations" on public.invitations
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "owners_manage_orders" on public.orders
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "owners_manage_guests" on public.guests
  for all using (
    exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid())
  );

create policy "owners_manage_media" on public.media_assets
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "owners_manage_access_settings" on public.invitation_access_settings
  for all using (
    exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid())
  );
