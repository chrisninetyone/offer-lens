-- Supabase/Postgres schema for offer-lens
create extension if not exists pgcrypto;

create table if not exists public.agents (
  id uuid primary key,
  name text not null,
  email text unique not null,
  agency text,
  created_at timestamp with time zone default now() not null
);

create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid not null references public.agents(id) on delete cascade,
  address text,
  zip_code text,
  list_price numeric not null,
  offer_price numeric not null,
  offer_date date not null,
  status text not null check (status in ('accepted','rejected','countered','pending')),
  notes text,
  proof_file_url text,
  created_at timestamp with time zone default now() not null
);

-- Trigger to create agent row when a new auth user is created
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.agents (id, name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', 'Agent'), new.email)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

-- Attach trigger on auth.users
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Optional analytics materialized view or function
create or replace function public.offers_analytics_by_zip()
returns table (
  zip_code text,
  avg_pct_of_list_price numeric,
  accepted_count int,
  rejected_count int,
  countered_count int,
  pending_count int
) language sql stable as $$
  select
    o.zip_code,
    avg(case when list_price > 0 then (offer_price / list_price) * 100 else null end) as avg_pct_of_list_price,
    count(*) filter (where status = 'accepted') as accepted_count,
    count(*) filter (where status = 'rejected') as rejected_count,
    count(*) filter (where status = 'countered') as countered_count,
    count(*) filter (where status = 'pending') as pending_count
  from public.offers o
  where o.zip_code is not null
  group by o.zip_code
  order by o.zip_code
$$;
