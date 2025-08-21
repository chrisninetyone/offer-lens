-- Row Level Security policies
alter table public.agents enable row level security;
alter table public.offers enable row level security;

-- Example policies (adjust for your auth provider)
-- Assuming auth.uid() returns the user id matching agents.id
create policy "Agents can view self" on public.agents for select
  using (id = auth.uid());

create policy "Agents can insert self" on public.agents for insert
  with check (id = auth.uid());

create policy "Agents can manage their offers" on public.offers
  for all
  using (agent_id = auth.uid())
  with check (agent_id = auth.uid());
