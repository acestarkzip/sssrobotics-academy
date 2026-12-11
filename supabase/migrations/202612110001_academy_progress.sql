-- Apply only to the dedicated academy Supabase project after review.
begin;
create table public.academy_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null check (revision > 0),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 2000000),
  updated_at timestamptz not null default now()
);
alter table public.academy_progress enable row level security;
revoke all on table public.academy_progress from public, anon, authenticated;
-- No direct client access; functions derive owner exclusively from verified JWT.
create function public.academy_read_progress() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); r public.academy_progress%rowtype;
begin
  if u is null then raise exception 'Authentication required' using errcode='42501'; end if;
  select * into r from public.academy_progress where user_id=u;
  if not found then return jsonb_build_object('revision',0,'data',null); end if;
  return jsonb_build_object('revision',r.revision,'data',r.data);
end $$;
create function public.academy_write_progress(expected_revision bigint,payload jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); r public.academy_progress%rowtype;
begin
  if u is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if expected_revision is null or expected_revision < 0 or payload is null or jsonb_typeof(payload) <> 'object' or octet_length(payload::text)>2000000 then raise exception 'Invalid progress'; end if;
  if expected_revision=0 then
    insert into public.academy_progress(user_id,revision,data) values(u,1,payload) on conflict (user_id) do nothing returning * into r;
  else
    update public.academy_progress set revision=revision+1,data=payload,updated_at=now() where user_id=u and revision=expected_revision returning * into r;
  end if;
  if found then return jsonb_build_object('ok',true,'revision',r.revision,'data',r.data); end if;
  select * into r from public.academy_progress where user_id=u;
  if not found then return jsonb_build_object('ok',false,'revision',0,'data',null); end if;
  return jsonb_build_object('ok',false,'revision',r.revision,'data',r.data);
end $$;
revoke all on function public.academy_read_progress() from public, anon, authenticated;
revoke all on function public.academy_write_progress(bigint,jsonb) from public, anon, authenticated;
grant execute on function public.academy_read_progress() to authenticated;
grant execute on function public.academy_write_progress(bigint,jsonb) to authenticated;
commit;
