create type public.app_role as enum ('admin','user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.assign_first_admin()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles(user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users for each row execute function public.assign_first_admin();

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  place text not null default '',
  product text not null default '',
  message text not null,
  rating int not null default 5,
  photo_url text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.testimonials to anon;
grant select, insert, update, delete on public.testimonials to authenticated;
grant all on public.testimonials to service_role;
alter table public.testimonials enable row level security;
create policy "Public reads published" on public.testimonials for select to anon using (published);
create policy "Read published or admin" on public.testimonials for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins insert" on public.testimonials for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update" on public.testimonials for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete" on public.testimonials for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

insert into public.testimonials(name, place, product, message, rating) values
('Ramesh Patel','Punasa','John Deere 5050D','Aryan Motors team gave a fair price and quick delivery. Service visits are always on time.',5),
('Sunil Yadav','Khandwa','John Deere 5310','Finance was approved fast and the staff explained every scheme clearly.',5),
('Mahesh Chouhan','Harsud','Rotary Tiller','Genuine parts and good after-sales support. Highly recommended for farmers.',4);