-- Green Capital Agro Private Limited - Backend Schema & Strict RLS Migration

create extension if not exists pgcrypto with schema extensions;

-- 1. Contact Inquiries
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_type text not null check (
    inquiry_type in ('general', 'investor', 'dealer', 'bulk_feed', 'molasafe_formulation')
  ),
  full_name text not null check (char_length(trim(full_name)) between 2 and 160),
  organization text check (organization is null or char_length(organization) <= 200),
  email text not null check (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254
  ),
  phone text not null check (char_length(trim(phone)) between 6 and 40),
  message text not null check (char_length(trim(message)) between 1 and 4000),
  source_page text not null default '/contact' check (char_length(source_page) <= 120),
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_inquiries_created_at
  on public.contact_inquiries (created_at desc);

-- 2. Quote Requests (Product Quick-View & Agro-Waste Calculator)
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  product_slug text check (product_slug is null or char_length(product_slug) <= 120),
  product_name text check (product_name is null or char_length(product_name) <= 160),
  by_product text check (by_product is null or char_length(by_product) <= 160),
  quantity_kg numeric(14, 2) check (
    quantity_kg is null or (quantity_kg > 0 and quantity_kg <= 10000000)
  ),
  estimated_output_kg numeric(14, 2) check (
    estimated_output_kg is null or estimated_output_kg >= 0
  ),
  estimated_value_min_inr numeric(16, 2) check (
    estimated_value_min_inr is null or estimated_value_min_inr >= 0
  ),
  estimated_value_max_inr numeric(16, 2) check (
    estimated_value_max_inr is null or estimated_value_max_inr >= 0
  ),
  full_name text not null check (char_length(trim(full_name)) between 2 and 160),
  company_name text check (company_name is null or char_length(company_name) <= 200),
  email text not null check (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254
  ),
  phone text not null check (char_length(trim(phone)) between 6 and 40),
  notes text check (notes is null or char_length(notes) <= 4000),
  status text not null default 'new' check (status in ('new', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_quote_requests_created_at
  on public.quote_requests (created_at desc);

-- 3. Investor Inquiries
create table if not exists public.investor_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 160),
  email text not null check (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254
  ),
  phone text not null check (char_length(trim(phone)) between 6 and 40),
  organization text check (organization is null or char_length(organization) <= 200),
  investor_type text check (investor_type is null or char_length(investor_type) <= 100),
  focus_area text check (focus_area is null or char_length(focus_area) <= 160),
  message text check (message is null or char_length(message) <= 4000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_investor_inquiries_created_at
  on public.investor_inquiries (created_at desc);

-- 4. Dealer Applications
create table if not exists public.dealer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 160),
  business_name text check (business_name is null or char_length(business_name) <= 200),
  district text not null check (char_length(trim(district)) between 2 and 120),
  state text check (state is null or char_length(state) <= 120),
  phone text not null check (char_length(trim(phone)) between 6 and 40),
  email text check (
    email is null or (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254)
  ),
  expected_monthly_volume text check (
    expected_monthly_volume is null or char_length(expected_monthly_volume) <= 100
  ),
  notes text check (notes is null or char_length(notes) <= 2000),
  status text not null default 'new' check (
    status in ('new', 'reviewed', 'approved', 'declined')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_dealer_applications_created_at
  on public.dealer_applications (created_at desc);

-- 5. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254
  ),
  subscribed_at timestamptz not null default now(),
  source_page text not null default '/' check (char_length(source_page) <= 120)
);

-- 6. Agro-Waste Calculator Telemetry Submissions
create table if not exists public.calculator_submissions (
  id uuid primary key default gen_random_uuid(),
  by_product text not null check (char_length(trim(by_product)) between 2 and 160),
  quantity_kg numeric(14, 2) not null check (quantity_kg > 0 and quantity_kg <= 10000000),
  estimated_output_kg numeric(14, 2) not null check (estimated_output_kg >= 0),
  estimated_value_min_inr numeric(16, 2) not null check (estimated_value_min_inr >= 0),
  estimated_value_max_inr numeric(16, 2) not null check (estimated_value_max_inr >= 0),
  waste_diverted_kg numeric(14, 2) not null check (waste_diverted_kg >= 0),
  created_at timestamptz not null default now()
);

-- 7. Products Catalog (Public Read-Only Active Rows)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null check (category in ('industrial', 'consumer')),
  name text not null,
  short_description text not null,
  use_case text not null,
  image_url text not null,
  target_buyer text not null,
  sort_order integer not null default 0,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_active_order
  on public.products (is_active, category, sort_order);

-- 8. Videos Catalog (Public Read-Only Active Rows)
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  category text not null check (category in ('molasafe', 'factory', 'farmer_stories')),
  duration_label text not null,
  thumbnail_url text not null,
  video_url text,
  summary text not null,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_videos_active_order
  on public.videos (is_active, sort_order);

-- 9. FAQs Catalog (Public Read-Only Active Rows)
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null unique,
  answer text not null,
  category text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_faqs_active_order
  on public.faqs (is_active, sort_order);

-- =====================================================================
-- Row Level Security (Strict Least-Privilege Access)
-- =====================================================================

alter table public.contact_inquiries enable row level security;
alter table public.quote_requests enable row level security;
alter table public.investor_inquiries enable row level security;
alter table public.dealer_applications enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.calculator_submissions enable row level security;
alter table public.products enable row level security;
alter table public.videos enable row level security;
alter table public.faqs enable row level security;

revoke all on table public.contact_inquiries from public, anon, authenticated;
revoke all on table public.quote_requests from public, anon, authenticated;
revoke all on table public.investor_inquiries from public, anon, authenticated;
revoke all on table public.dealer_applications from public, anon, authenticated;
revoke all on table public.newsletter_subscribers from public, anon, authenticated;
revoke all on table public.calculator_submissions from public, anon, authenticated;
revoke all on table public.products from public, anon, authenticated;
revoke all on table public.videos from public, anon, authenticated;
revoke all on table public.faqs from public, anon, authenticated;

-- Public Read-Only Catalog Grants & Policies
grant select on table public.products to anon, authenticated;
grant select on table public.videos to anon, authenticated;
grant select on table public.faqs to anon, authenticated;

create policy "public_read_active_products"
  on public.products for select
  to anon, authenticated
  using (is_active = true);

create policy "public_read_active_videos"
  on public.videos for select
  to anon, authenticated
  using (is_active = true);

create policy "public_read_active_faqs"
  on public.faqs for select
  to anon, authenticated
  using (is_active = true);

-- Public Insert-Only Lead & Telemetry Grants & Policies (No Public Select/Update/Delete)
grant insert on table public.contact_inquiries to anon, authenticated;
grant insert on table public.quote_requests to anon, authenticated;
grant insert on table public.investor_inquiries to anon, authenticated;
grant insert on table public.dealer_applications to anon, authenticated;
grant insert on table public.newsletter_subscribers to anon, authenticated;
grant insert on table public.calculator_submissions to anon, authenticated;

create policy "public_insert_contact_inquiries"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (status = 'new');

create policy "public_insert_quote_requests"
  on public.quote_requests for insert
  to anon, authenticated
  with check (status = 'new');

create policy "public_insert_investor_inquiries"
  on public.investor_inquiries for insert
  to anon, authenticated
  with check (status = 'new');

create policy "public_insert_dealer_applications"
  on public.dealer_applications for insert
  to anon, authenticated
  with check (status = 'new');

create policy "public_insert_newsletter_subscribers"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (char_length(trim(email)) > 3);

create policy "public_insert_calculator_submissions"
  on public.calculator_submissions for insert
  to anon, authenticated
  with check (quantity_kg > 0);
