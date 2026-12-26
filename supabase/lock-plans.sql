-- Mezanety: stop people giving themselves a paid plan (26 December 2026).
-- Run once: Supabase Dashboard → SQL Editor → New query → paste all of this → Run. Safe to run again.
-- Nobody loses data. People can still change their own name and food choices.
revoke update on public.profiles from anon, authenticated;
grant update (name, prefs) on public.profiles to authenticated;

-- Check: this should list only "name" and "prefs".
select column_name from information_schema.column_privileges
where table_schema = 'public' and table_name = 'profiles' and grantee = 'authenticated' and privilege_type = 'UPDATE';
