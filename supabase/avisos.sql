create table if not exists push_claves (
  id int primary key,
  publica text not null,
  privada text not null
);
create table if not exists push_subs (
  endpoint text primary key,
  hogar text not null,
  yo int not null,
  sub jsonb not null,
  creado timestamptz default now()
);
create index if not exists push_subs_hogar on push_subs (hogar);
alter table push_claves enable row level security;
alter table push_subs enable row level security;

create table if not exists push_programados (
  id bigserial primary key,
  hogar text not null,
  para int,
  cuando timestamptz not null,
  titulo text,
  texto text,
  tipo text,
  clave text,
  enviado boolean default false
);
create index if not exists push_programados_cuando on push_programados (enviado, cuando);
alter table push_programados enable row level security;

create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('despachar-avisos', '* * * * *', $$select net.http_post(url := 'https://lekqmspkizhxsceyswzu.supabase.co/functions/v1/avisar', headers := '{"Content-Type":"application/json","apikey":"sb_publishable_voSDxyUttxgPjrF0l0MG7w_7XCPV2Dr","Authorization":"Bearer sb_publishable_voSDxyUttxgPjrF0l0MG7w_7XCPV2Dr"}'::jsonb, body := '{"accion":"despachar"}'::jsonb)$$);
