-- Run once in the Supabase SQL editor, then enable
-- Authentication > Sign In / Providers > "Allow anonymous sign-ins".

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)
);

create table public.members (
  user_id uuid primary key references auth.users on delete cascade,
  group_id uuid not null references public.groups on delete cascade,
  name text not null check (char_length(name) between 1 and 24),
  days int not null default 0 check (days between 0 and 366),
  runs int not null default 0 check (runs between 0 and 100000),
  cost numeric not null default 0 check (cost between 0 and 1000000)
);

-- No policies on purpose: the tables are only reachable through the functions below.
alter table public.groups enable row level security;
alter table public.members enable row level security;

create function public.join_group(p_code text, p_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare g uuid;
begin
  select id into g from public.groups where code = p_code;
  if g is null or auth.uid() is null then raise exception 'That invite link does not work'; end if;
  insert into public.members (user_id, group_id, name) values (auth.uid(), g, p_name)
  on conflict (user_id) do update set group_id = g, name = p_name;
end $$;

create function public.create_group(p_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare c text;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  insert into public.groups default values returning code into c;
  perform public.join_group(c, p_name);
end $$;

create function public.sync_stats(p_days int, p_runs int, p_cost numeric) returns void
language sql security definer set search_path = '' as $$
  update public.members set days = p_days, runs = p_runs, cost = p_cost where user_id = auth.uid();
$$;

create function public.leave_group() returns void
language sql security definer set search_path = '' as $$
  delete from public.members where user_id = auth.uid();
$$;

create function public.board()
returns table (name text, days int, runs int, cost numeric, me boolean, code text)
language sql security definer set search_path = '' as $$
  select m.name, m.days, m.runs, m.cost, m.user_id = auth.uid(), g.code
  from public.members m join public.groups g on g.id = m.group_id
  where m.group_id = (select group_id from public.members where user_id = auth.uid());
$$;

revoke execute on function
  public.join_group(text, text), public.create_group(text), public.sync_stats(int, int, numeric),
  public.leave_group(), public.board()
from public, anon;

grant execute on function
  public.join_group(text, text), public.create_group(text), public.sync_stats(int, int, numeric),
  public.leave_group(), public.board()
to authenticated;
