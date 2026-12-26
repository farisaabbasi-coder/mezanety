-- Mezanety: tighten the database (December 2026).
-- Run once: Supabase Dashboard → SQL Editor → New query → paste all of this → Run. Safe to run again.
-- Nothing here deletes data. The website keeps working exactly as before.

-- ---------- 1. Only the rights the website really uses ----------
-- Supabase gives the public roles every right on new tables by default, so the column rules in schema.sql
-- had no effect (for example, anyone signed in could reset their own trial_used flag).
revoke all on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;   -- future tables start closed too

grant usage on schema public to anon, authenticated;
grant usage on all sequences in schema public to anon, authenticated;
grant select on public.prices, public.price_history to anon, authenticated;
grant update (price, src, d, note) on public.prices to authenticated;            -- only admins pass the rule below
grant select on public.profiles to authenticated;
grant update (name, prefs) on public.profiles to authenticated;                  -- never plan, role or trial_used
grant select, insert, delete on public.plans to authenticated;
grant insert on public.messages, public.waitlist to anon, authenticated;
grant select on public.messages, public.waitlist to authenticated;               -- only admins pass the rule below
grant execute on function public.is_admin() to authenticated;

-- ---------- 2. A plan can only be one of the real plans ----------
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_plan_check') then
    alter table public.profiles add constraint profiles_plan_check check (plan in ('free', 'plus', 'family')) not valid;
  end if;
end $$;

-- ---------- 3. The same rules, written the way Supabase's Advisor recommends ----------
-- auth.uid() and is_admin() are worked out once per query instead of once per row (faster),
-- and the two "who can see a profile" rules become one.
drop policy if exists "admins change prices" on public.prices;
create policy "admins change prices" on public.prices for update
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "see own profile" on public.profiles;
drop policy if exists "admins see profiles" on public.profiles;
drop policy if exists "see own profile or admin" on public.profiles;
create policy "see own profile or admin" on public.profiles for select
  using (id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "change own profile" on public.profiles;
create policy "change own profile" on public.profiles for update
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "own plans" on public.plans;
create policy "own plans" on public.plans for all
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "admins read messages" on public.messages;
create policy "admins read messages" on public.messages for select using ((select public.is_admin()));
drop policy if exists "admins read waitlist" on public.waitlist;
create policy "admins read waitlist" on public.waitlist for select using ((select public.is_admin()));

-- ---------- 4. A simple flood guard on the contact form and waiting list ----------
-- Anyone may write, so a script could fill the tables. More than 40 new rows in 10 minutes is refused.
create or replace function public.flood_guard() returns trigger language plpgsql security definer set search_path = public as $$
declare n int;
begin
  execute format('select count(*) from public.%I where created_at > now() - interval ''10 minutes''', tg_table_name) into n;
  if n >= 40 then raise exception 'Too many messages right now. Please try again in a few minutes.'; end if;
  return new;
end $$;
revoke all on function public.flood_guard() from public, anon, authenticated;
drop trigger if exists messages_flood on public.messages;
create trigger messages_flood before insert on public.messages for each row execute function public.flood_guard();
drop trigger if exists waitlist_flood on public.waitlist;
create trigger waitlist_flood before insert on public.waitlist for each row execute function public.flood_guard();

-- trigger functions are never called directly from the website
revoke all on function public.log_price() from public, anon, authenticated;
revoke all on function public.new_profile() from public, anon, authenticated;

-- ---------- 5. Advisor follow-ups ----------
-- the contact form and waiting list still accept visitors, but only real-looking rows (same rules as the forms)
drop policy if exists "anyone can write" on public.messages;
create policy "anyone can write" on public.messages for insert to anon, authenticated
  with check (char_length(body) between 1 and 4000);
drop policy if exists "anyone can join" on public.waitlist;
create policy "anyone can join" on public.waitlist for insert to anon, authenticated
  with check (char_length(name) between 1 and 80 and char_length(contact) between 5 and 200);
-- visitors never need the admin check; signed-in people do (the rules use it)
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
