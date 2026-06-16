create extension if not exists "pgcrypto";

create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  headline text,
  bio text,
  email text,
  github_url text,
  linkedin_url text,
  resume_url text,
  updated_at timestamptz not null default now()
);

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  type text not null check (type in ('hackathon','internship','research','project','custom')),
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.sections(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_views (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_view_sections (
  view_id uuid not null references public.portfolio_views(id) on delete cascade,
  section_id uuid not null references public.sections(id) on delete cascade,
  sort_order int not null default 0,
  primary key (view_id, section_id)
);

alter table public.profile enable row level security;
alter table public.sections enable row level security;
alter table public.entries enable row level security;
alter table public.portfolio_views enable row level security;
alter table public.portfolio_view_sections enable row level security;

create policy "public read profile" on public.profile for select using (true);
create policy "auth manage profile" on public.profile for all to authenticated using (true) with check (true);
create policy "public read sections" on public.sections for select using (true);
create policy "auth manage sections" on public.sections for all to authenticated using (true) with check (true);
create policy "public read entries" on public.entries for select using (true);
create policy "auth manage entries" on public.entries for all to authenticated using (true) with check (true);
create policy "public read views" on public.portfolio_views for select using (true);
create policy "auth manage views" on public.portfolio_views for all to authenticated using (true) with check (true);
create policy "public read view_sections" on public.portfolio_view_sections for select using (true);
create policy "auth manage view_sections" on public.portfolio_view_sections for all to authenticated using (true) with check (true);

insert into public.profile (full_name, headline, bio)
select 'Shajia Ali Anwar','Data Science · Analytics · AI','I''m very curious, love experimenting and am always up for a challenge. Interested in Data Science, Data Analytics and AI.'
where not exists (select 1 from public.profile);

insert into public.sections (slug, title, type, sort_order)
select * from (
  values
  ('hackathon-experience','Hackathon Experience','hackathon',1),
  ('internships','Internships','internship',2),
  ('research-work','Research Work','research',3),
  ('additional-projects','Additional Projects','project',4)
) as s(slug,title,type,sort_order)
where not exists (select 1 from public.sections);
