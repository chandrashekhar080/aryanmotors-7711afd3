create table public.products (id text primary key, kind text not null check(kind in ('tractor','implement','part','service','finance')), payload jsonb not null default '{}'::jsonb, published boolean not null default true, sort_order integer not null default 0, updated_at timestamptz not null default now());
grant select on public.products to anon;
grant select,insert,update,delete on public.products to authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create policy "Published products" on public.products for select to anon using(published);
create policy "Products reader" on public.products for select to authenticated using(published or (select public.has_role((select auth.uid()),'admin')));
create policy "Product admin insert" on public.products for insert to authenticated with check((select public.has_role((select auth.uid()),'admin')));
create policy "Product admin update" on public.products for update to authenticated using((select public.has_role((select auth.uid()),'admin'))) with check((select public.has_role((select auth.uid()),'admin')));
create policy "Product admin delete" on public.products for delete to authenticated using((select public.has_role((select auth.uid()),'admin')));
create table public.website_content (id text primary key, payload jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
grant select on public.website_content to anon;
grant select,insert,update,delete on public.website_content to authenticated;
grant all on public.website_content to service_role;
alter table public.website_content enable row level security;
create policy "Website public read" on public.website_content for select to anon,authenticated using(true);
create policy "Website admin insert" on public.website_content for insert to authenticated with check((select public.has_role((select auth.uid()),'admin')));
create policy "Website admin update" on public.website_content for update to authenticated using((select public.has_role((select auth.uid()),'admin'))) with check((select public.has_role((select auth.uid()),'admin')));
create policy "Website admin delete" on public.website_content for delete to authenticated using((select public.has_role((select auth.uid()),'admin')));
insert into public.products(id,kind,sort_order) values
('3028en','tractor',0),('5036d','tractor',1),('5039d','tractor',2),('5105','tractor',3),('5042d','tractor',4),('5045d','tractor',5),('5205','tractor',6),('5050d','tractor',7),('5210','tractor',8),('5055e','tractor',9),('5310','tractor',10),('5060e','tractor',11),('5405','tractor',12),('5075e','tractor',13),('5130m','tractor',14),('3036en','tractor',15),
('mat','implement',0),('mb-plough','implement',1),('chisel-plough','implement',2),('rotary-tiller','implement',3),('ridger','implement',4),('cultivator','implement',5),('super-seeder','implement',6),('seed-drill','implement',7),('planter','implement',8),('puddler','implement',9),('laser-leveler','implement',10),('potato-digger','implement',11),
('genuine-parts','part',0),('reman','part',1),('alternative','part',2),('engine-parts','part',3),('filters','part',4),('lubricants','part',5),('accessories','part',6),('battery','part',7),
('periodic','service',0),('doorstep','service',1),('engine-overhaul','service',2),('hydraulic','service',3),('amc','service',4),('extended-warranty','service',5),('pre-season','service',6),('jdlink','service',7),
('tractor-loan','finance',0),('implement-loan','finance',1),('used-tractor','finance',2),('refinance','finance',3),('exchange','finance',4),('insurance','finance',5);
insert into public.website_content(id) values('branches'),('hero'),('gallery');
create or replace function public.validate_testimonial() returns trigger language plpgsql set search_path=public as $$ begin if length(trim(new.name))<1 or length(new.name)>80 or length(trim(new.message))<1 or length(new.message)>600 or new.rating<1 or new.rating>5 then raise exception 'Invalid testimonial'; end if; return new; end $$;
create trigger testimonial_validation before insert or update on public.testimonials for each row execute function public.validate_testimonial();