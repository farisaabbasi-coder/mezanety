-- Mezanety on Supabase: run this once in the SQL editor (Dashboard → SQL Editor → New query → Run).
-- It is safe to run again: everything uses "if not exists" / "or replace".

-- ---------- prices: anyone can read (this is the public Prices API); only admins can change ----------
create table if not exists public.prices (
  id text primary key, name text not null, ar text, cat text, unit text,
  price numeric not null check (price > 0 and price < 100000),
  src text check (src in ('p','r','s','w','o','e')), d text, note text,
  updated_at timestamptz not null default now()
);
create table if not exists public.price_history (
  id bigint generated always as identity primary key,
  item_id text references public.prices(id) on delete cascade,
  price numeric not null, src text, changed_at timestamptz not null default now(), changed_by uuid
);

-- ---------- people: one profile per account (made automatically when someone signs up) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text, role text not null default 'user' check (role in ('user','admin')),
  plan text not null default 'free', prefs jsonb, trial_used boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.plans (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) <= 120), options jsonb not null, summary jsonb,
  created_at timestamptz not null default now()
);
create index if not exists plans_user on public.plans(user_id);
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text check (char_length(name) <= 80), email text check (char_length(email) <= 200),
  topic text check (char_length(topic) <= 40), body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  name text check (char_length(name) <= 80), contact text check (char_length(contact) <= 200),
  plan text check (char_length(plan) <= 20), billing text check (char_length(billing) <= 20),
  created_at timestamptz not null default now()
);

-- ---------- who may do what (row level security) ----------
alter table public.prices enable row level security;
alter table public.price_history enable row level security;
alter table public.profiles enable row level security;
alter table public.plans enable row level security;
alter table public.messages enable row level security;
alter table public.waitlist enable row level security;

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

drop policy if exists "prices are public" on public.prices;
create policy "prices are public" on public.prices for select using (true);
drop policy if exists "admins change prices" on public.prices;
create policy "admins change prices" on public.prices for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "history is public" on public.price_history;
create policy "history is public" on public.price_history for select using (true);

drop policy if exists "see own profile" on public.profiles;
create policy "see own profile" on public.profiles for select using (id = auth.uid());
drop policy if exists "change own profile" on public.profiles;
create policy "change own profile" on public.profiles for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));   -- nobody makes themselves admin

drop policy if exists "own plans" on public.plans;
create policy "own plans" on public.plans for all using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "anyone can write" on public.messages;
create policy "anyone can write" on public.messages for insert with check (true);
drop policy if exists "admins read messages" on public.messages;
create policy "admins read messages" on public.messages for select using (public.is_admin());
drop policy if exists "anyone can join" on public.waitlist;
create policy "anyone can join" on public.waitlist for insert with check (true);
drop policy if exists "admins read waitlist" on public.waitlist;
create policy "admins read waitlist" on public.waitlist for select using (public.is_admin());

-- a price change is written to the history by itself
create or replace function public.log_price() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.price is distinct from old.price then
    new.updated_at := now();
    insert into public.price_history(item_id, price, src, changed_by) values (new.id, new.price, new.src, auth.uid());
  end if;
  return new;
end $$;
drop trigger if exists prices_log on public.prices;
create trigger prices_log before update on public.prices for each row execute function public.log_price();

-- a new account gets its profile (the name comes from the sign-up form, or from Google)
create or replace function public.new_profile() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, name) values (new.id,
    left(coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), 60))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.new_profile();

-- "Delete my account": removes the account and, through the links above, its profile and plans
create or replace function public.delete_me() returns void language sql security definer set search_path = public as
$$ delete from auth.users where id = auth.uid() $$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;

-- ---------- the AI helper's hourly counter (only the helper function, with the service key, touches it) ----------
create table if not exists public.ai_calls (id bigint generated always as identity primary key, who text, at timestamptz not null default now());
alter table public.ai_calls enable row level security;
create index if not exists ai_calls_at on public.ai_calls(at);
-- admins can see how many accounts there are (the inbox shows the number)
drop policy if exists "admins see profiles" on public.profiles;
create policy "admins see profiles" on public.profiles for select using (public.is_admin());

-- ---------- what the website may reach through the Data API (nothing else is exposed) ----------
grant usage on schema public to anon, authenticated;
grant usage on all sequences in schema public to anon, authenticated;
grant select on public.prices, public.price_history to anon, authenticated;
grant update (price, src, d, note) on public.prices to authenticated;           -- only admins pass the rule above
grant select on public.profiles to authenticated;
grant update (name, prefs, plan) on public.profiles to authenticated;           -- never "role": nobody makes themselves admin
grant select, insert, delete on public.plans to authenticated;
grant insert on public.messages, public.waitlist to anon, authenticated;
grant select on public.messages, public.waitlist to authenticated;              -- only admins pass the rule above
grant execute on function public.is_admin() to authenticated;

-- ---------- today's prices (from data.js, 4 Dec 2026) ----------
insert into public.prices (id,name,ar,cat,unit,price,src,d,note) values
  ('eggs','Eggs','بيض','Protein','pc',3.83,'p','19 Nov','Carton of 30 ≈ 115 EGP'),
  ('chicken','Chicken','فراخ','Protein','kg',78,'r','4 Dec',''),
  ('beef','Beef','لحمة','Protein','kg',443,'r','2 Dec',''),
  ('chickbreast','Chicken breast (pané)','صدور فراخ (بانيه)','Protein','kg',190,'r','3 Dec','Boneless fillet; 158–220 EGP depending on the shop'),
  ('tilapia','Tilapia fish','سمك بلطي','Protein','kg',85,'r','29 Nov',''),
  ('liver','Beef liver','كبدة','Protein','kg',465,'r','4 Dec',''),
  ('sardines','Sardines','سردين','Protein','kg',65,'w','8 Nov','Fresh; frozen is 25–45 EGP wholesale'),
  ('tuna','Tuna, shredded (140 g can)','تونة مفتتة (علبة 140 جم)','Protein','pc',35,'s','4 Dec','Dolphin or Mario shredded; 32–37 EGP at Carrefour. Used when you choose “Save”'),
  ('tunasolid','Tuna, solid piece (185 g can)','تونة قطعة واحدة (علبة 185 جم)','Protein','pc',72.5,'s','4 Dec','Sunshine solid tuna 72.50 EGP at Carrefour (Tunato and Dolphin solid 71–94). Used when you choose “Best food”'),
  ('ful','Fava beans (ful)','فول','Grains & legumes','kg',62.35,'p','9 Nov',''),
  ('lentils','Lentils','عدس','Grains & legumes','kg',68.63,'p','9 Nov',''),
  ('chickpeas','Chickpeas','حمص','Grains & legumes','kg',60,'r','6 Nov','50–70 EGP a kilo (Kafr El Sheikh supply directorate)'),
  ('rice','Rice','أرز','Grains & legumes','kg',35.18,'p','14 Nov',''),
  ('pasta','Pasta','مكرونة','Grains & legumes','kg',29.51,'p','9 Nov',''),
  ('flour','Flour','دقيق','Grains & legumes','kg',27.53,'p','13 Nov',''),
  ('semolina','Semolina','سميد','Grains & legumes','kg',37,'s','4 Dec','Lamatna, 1 kg bag at Carrefour'),
  ('bread','Baladi bread','عيش بلدي','Grains & legumes','pc',2,'o','Aug 2026','Official max for an 80 g loaf'),
  ('milk','Milk','لبن','Dairy','L',47.1,'p','19 Nov',''),
  ('cheese','White cheese','جبنة بيضاء','Dairy','kg',153.75,'p','Sep 2026',''),
  ('yogurt','Yogurt cup','زبادي','Dairy','pc',8.5,'s','4 Dec','Juhayna 105 g; 12 cups for 102 EGP at Carrefour'),
  ('tomatoes','Tomatoes','طماطم','Vegetables','kg',22,'r','19 Nov',''),
  ('potatoes','Potatoes','بطاطس','Vegetables','kg',22.5,'r','19 Nov',''),
  ('onions','Onions','بصل','Vegetables','kg',22.5,'r','19 Nov',''),
  ('garlic','Garlic','ثوم','Vegetables','kg',33,'w','19 Nov',''),
  ('zucchini','Zucchini','كوسة','Vegetables','kg',16,'r','11 Nov',''),
  ('cucumber','Cucumber','خيار','Vegetables','kg',20,'r','11 Nov',''),
  ('peppers','Bell peppers','فلفل رومي','Vegetables','kg',14,'r','11 Nov',''),
  ('eggplant','Eggplant','باذنجان','Vegetables','kg',10,'w','19 Nov',''),
  ('molokhia','Molokhia','ملوخية','Vegetables','kg',15,'w','19 Nov',''),
  ('carrots','Carrots','جزر','Vegetables','kg',18,'r','11 Nov',''),
  ('peas','Peas','بسلة','Vegetables','kg',60,'r','11 Nov',''),
  ('okra','Okra','بامية','Vegetables','kg',50,'w','19 Nov',''),
  ('greenbeans','Green beans','فاصوليا خضراء','Vegetables','kg',25,'w','19 Nov',''),
  ('spinach','Spinach','سبانخ','Vegetables','kg',30,'r','11 Nov',''),
  ('cabbage','Cabbage','كرنب','Vegetables','kg',7,'w','3 Dec','Obour: 4–6 EGP for a 3 kg head, plus the shop''s markup'),
  ('cauliflower','Cauliflower','قرنبيط','Vegetables','kg',10,'w','11 Nov',''),
  ('taro','Taro (qolqas)','قلقاس','Vegetables','kg',20,'r','11 Nov',''),
  ('sweetpot','Sweet potatoes','بطاطا','Vegetables','kg',10,'r','11 Nov',''),
  ('lemons','Lemons','ليمون','Vegetables','kg',22,'w','11 Nov',''),
  ('bananas','Bananas','موز','Fruit','kg',29,'w','11 Nov','Local bananas'),
  ('oranges','Oranges','برتقال','Fruit','kg',18,'w','11 Nov',''),
  ('guava','Guava','جوافة','Fruit','kg',20,'w','11 Nov',''),
  ('dates','Dates','بلح','Fruit','kg',22,'w','11 Nov',''),
  ('oil','Cooking oil','زيت','Pantry','L',105.36,'p','9 Nov','Sunflower oil'),
  ('sugar','Sugar','سكر','Pantry','kg',35.68,'p','16 Nov',''),
  ('tea','Tea','شاي','Pantry','kg',238.25,'p','16 Nov',''),
  ('tahini','Tahini','طحينة','Pantry','kg',250,'s','4 Dec','El Bawadi 480 g ≈ 120 EGP at Carrefour'),
  ('halawa','Halawa','حلاوة طحينية','Pantry','kg',185,'s','4 Dec','El Bawadi 760 g family pack = 140 EGP (Osman Market)'),
  ('molasses','Black molasses','عسل أسود','Pantry','kg',73.5,'s','4 Dec','El Bawadi 680 g = 50 EGP at Carrefour'),
  ('nuts','Mixed nuts','مكسرات','Pantry','kg',400,'e','Nov 2026','')
on conflict (id) do nothing;
insert into public.price_history(item_id, price, src) select id, price, src from public.prices where not exists (select 1 from public.price_history);

-- ======================================================================
-- Tightened rules (December 2026). Same as supabase/fix-security.sql.
-- ======================================================================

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
grant update (name, prefs, plan) on public.profiles to authenticated;            -- never role or trial_used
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
