-- Our Place · TODO lo que necesita la app en la base de datos (ejecutar entero en el SQL Editor, se puede repetir sin miedo).
-- 1) Cuentas con correo / Google (Supabase Auth) enlazadas a la tabla cuentas de siempre.
-- 2) Hasta 3 partidas por cuenta (antes partidas.sql).
-- 3) Borrar cuenta (antes cuenta.sql).

alter table cuentas add column if not exists auth_id uuid unique;
alter table cuentas add column if not exists correo text;

-- Vale la sesión de Supabase Auth (correo o Google) o la contraseña de siempre.
create or replace function cuenta_valida(c cuentas, p_clave text) returns boolean
language sql stable security definer set search_path to 'public', 'extensions' as $function$
  select c.usuario is not null and (
    (c.auth_id is not null and c.auth_id = auth.uid())
    or (coalesce(p_clave, '') <> '' and c.clave = crypt(p_clave, c.clave))
  )
$function$;
revoke all on function cuenta_valida(cuentas, text) from anon, authenticated, public;

-- Hasta 3 partidas por cuenta. Hueco 0 = cuentas.hogar/yo (la de siempre); huecos 1 y 2 en partidas_extra.
create table if not exists partidas_extra (
  usuario text not null references cuentas(usuario) on delete cascade,
  hueco int not null check (hueco in (1, 2)),
  hogar text not null,
  yo int not null,
  primary key (usuario, hueco)
);
alter table partidas_extra enable row level security;

create or replace function miembros_hogar(h text) returns table(usuario text, yo int)
language sql security definer set search_path to 'public' as $$
  select usuario, yo from cuentas where hogar = h
  union all
  select usuario, yo from partidas_extra where hogar = h
$$;

create or replace function asignar_hogar(p_usuario text, p_clave text, p_hogar text, p_datos jsonb) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; n int; mi_yo int;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  if c.hogar is not null then return json_build_object('error', 'ya_tiene', 'hogar', c.hogar, 'yo', c.yo); end if;
  if p_datos is not null then
    insert into hogares(id, datos, version, autor) values (upper(p_hogar), p_datos, 1, lower(p_usuario));
    mi_yo := 0;
  else
    if not exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'no_existe'); end if;
    if exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.usuario = lower(p_usuario)) then return json_build_object('error', 'ya_dentro'); end if;
    select count(*) into n from miembros_hogar(upper(p_hogar));
    if n >= 2 then return json_build_object('error', 'llena'); end if;
    mi_yo := case when exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.yo = 0) then 1 else 0 end;
  end if;
  update cuentas set hogar = upper(p_hogar), yo = mi_yo where usuario = lower(p_usuario);
  return json_build_object('ok', true, 'hogar', upper(p_hogar), 'yo', mi_yo);
end $function$;

create or replace function salir_hogar(p_usuario text, p_clave text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; h text;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  h := c.hogar;
  if h is null then return json_build_object('ok', true, 'borrada', false); end if;
  update cuentas set hogar = null, yo = null where usuario = lower(p_usuario);
  if not exists (select 1 from miembros_hogar(h)) then
    delete from push_subs where hogar = h;
    delete from hogares where id = h;
    return json_build_object('ok', true, 'borrada', true);
  end if;
  return json_build_object('ok', true, 'borrada', false);
end $function$;

create or replace function listar_partidas(p_usuario text, p_clave text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  return json_build_object('ok', true, 'nombre', c.nombre, 'partidas', json_build_array(
    case when c.hogar is null then null else json_build_object('hogar', c.hogar, 'yo', c.yo) end,
    (select json_build_object('hogar', hogar, 'yo', yo) from partidas_extra where usuario = c.usuario and hueco = 1),
    (select json_build_object('hogar', hogar, 'yo', yo) from partidas_extra where usuario = c.usuario and hueco = 2)
  ));
end $function$;

create or replace function asignar_partida(p_usuario text, p_clave text, p_hueco int, p_hogar text, p_datos jsonb) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; n int; mi_yo int; ya partidas_extra;
begin
  if p_hueco = 0 then return asignar_hogar(p_usuario, p_clave, p_hogar, p_datos); end if;
  if p_hueco not in (1, 2) then return json_build_object('error', 'hueco'); end if;
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  select * into ya from partidas_extra where usuario = c.usuario and hueco = p_hueco;
  if ya is not null and ya.hogar is not null then return json_build_object('error', 'ya_tiene', 'hogar', ya.hogar, 'yo', ya.yo); end if;
  if p_datos is not null then
    insert into hogares(id, datos, version, autor) values (upper(p_hogar), p_datos, 1, c.usuario);
    mi_yo := 0;
  else
    if not exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'no_existe'); end if;
    if exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.usuario = c.usuario) then return json_build_object('error', 'ya_dentro'); end if;
    select count(*) into n from miembros_hogar(upper(p_hogar));
    if n >= 2 then return json_build_object('error', 'llena'); end if;
    mi_yo := case when exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.yo = 0) then 1 else 0 end;
  end if;
  insert into partidas_extra(usuario, hueco, hogar, yo) values (c.usuario, p_hueco, upper(p_hogar), mi_yo);
  return json_build_object('ok', true, 'hogar', upper(p_hogar), 'yo', mi_yo);
end $function$;

create or replace function salir_partida(p_usuario text, p_clave text, p_hueco int) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; h text;
begin
  if p_hueco = 0 then return salir_hogar(p_usuario, p_clave); end if;
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  select hogar into h from partidas_extra where usuario = c.usuario and hueco = p_hueco;
  if h is null then return json_build_object('ok', true, 'borrada', false); end if;
  delete from partidas_extra where usuario = c.usuario and hueco = p_hueco;
  if not exists (select 1 from miembros_hogar(h)) then
    delete from push_subs where hogar = h;
    delete from hogares where id = h;
    return json_build_object('ok', true, 'borrada', true);
  end if;
  return json_build_object('ok', true, 'borrada', false);
end $function$;

revoke all on function miembros_hogar(text) from anon, authenticated, public;
grant execute on function listar_partidas(text, text) to anon, authenticated;
grant execute on function asignar_partida(text, text, int, text, jsonb) to anon, authenticated;
grant execute on function salir_partida(text, text, int) to anon, authenticated;

grant execute on function salir_hogar(text, text) to anon, authenticated;
grant execute on function asignar_hogar(text, text, text, jsonb) to anon, authenticated;


-- ===== Borrar cuenta =====
-- Quita al usuario de todas sus casas, borra las casas en las que no quede nadie
-- (fotos y mensajes van en cascada) y borra la cuenta. Funciona aunque partidas.sql no se haya ejecutado.
create or replace function borrar_cuenta(p_usuario text, p_clave text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare
  c cuentas;
  hay_extra boolean := to_regclass('public.partidas_extra') is not null;
  casas text[] := '{}';
  yos int[] := '{}';
  x record;
  h text;
  i int;
  n int;
  m int;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  if c.hogar is not null then
    casas := array_append(casas, c.hogar);
    yos := array_append(yos, c.yo);
  end if;
  if hay_extra then
    for x in execute 'select hogar, yo from partidas_extra where usuario = $1' using c.usuario loop
      casas := array_append(casas, x.hogar);
      yos := array_append(yos, x.yo);
    end loop;
    execute 'delete from partidas_extra where usuario = $1' using c.usuario;
  end if;
  delete from cuentas where usuario = c.usuario;
  if c.auth_id is not null then delete from auth.users where id = c.auth_id; end if;
  for i in 1 .. coalesce(array_length(casas, 1), 0) loop
    h := casas[i];
    select count(*) into n from cuentas where hogar = h;
    m := 0;
    if hay_extra then execute 'select count(*) from partidas_extra where hogar = $1' into m using h; end if;
    if n + m = 0 then
      delete from push_subs where hogar = h;
      delete from push_programados where hogar = h;
      delete from hogares where id = h;
    else
      delete from push_subs where hogar = h and yo = yos[i];
    end if;
  end loop;
  return json_build_object('ok', true);
end $function$;

grant execute on function borrar_cuenta(text, text) to anon, authenticated;

-- ===== Cuentas con correo / Google =====
create or replace function mi_cuenta() returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; uid uuid := auth.uid();
begin
  if uid is null then return json_build_object('error', 'sin_sesion'); end if;
  select * into c from cuentas where auth_id = uid;
  if c.usuario is null then return json_build_object('error', 'sin_cuenta', 'correo', auth.jwt() ->> 'email'); end if;
  if c.correo is distinct from (auth.jwt() ->> 'email') and (auth.jwt() ->> 'email') is not null then
    update cuentas set correo = auth.jwt() ->> 'email' where usuario = c.usuario;
  end if;
  return json_build_object('ok', true, 'usuario', c.usuario, 'nombre', c.nombre, 'correo', auth.jwt() ->> 'email', 'partidas', json_build_array(
    case when c.hogar is null then null else json_build_object('hogar', c.hogar, 'yo', c.yo) end,
    (select json_build_object('hogar', hogar, 'yo', yo) from partidas_extra where usuario = c.usuario and hueco = 1),
    (select json_build_object('hogar', hogar, 'yo', yo) from partidas_extra where usuario = c.usuario and hueco = 2)
  ));
end $function$;

create or replace function crear_cuenta_auth(p_nombre text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare uid uuid := auth.uid(); nombre text := left(trim(coalesce(p_nombre, '')), 14);
begin
  if uid is null then return json_build_object('error', 'sin_sesion'); end if;
  if nombre = '' then return json_build_object('error', 'nombre'); end if;
  if not exists (select 1 from cuentas where auth_id = uid) then
    insert into cuentas (usuario, clave, nombre, auth_id, correo)
    values ('u' || substr(replace(uid::text, '-', ''), 1, 15), crypt(gen_random_uuid()::text, gen_salt('bf')), nombre, uid, auth.jwt() ->> 'email');
  end if;
  return mi_cuenta();
end $function$;

-- Para quien ya tenía cuenta con usuario y contraseña: la enlaza a su correo o Google.
create or replace function vincular_cuenta(p_usuario text, p_clave text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare uid uuid := auth.uid(); c cuentas;
begin
  if uid is null then return json_build_object('error', 'sin_sesion'); end if;
  if exists (select 1 from cuentas where auth_id = uid) then return json_build_object('error', 'ya_vinculada'); end if;
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or coalesce(p_clave, '') = '' or c.clave <> crypt(p_clave, c.clave) then return json_build_object('error', 'clave'); end if;
  if c.auth_id is not null and c.auth_id <> uid then return json_build_object('error', 'otra'); end if;
  update cuentas set auth_id = uid, correo = auth.jwt() ->> 'email' where usuario = c.usuario;
  return mi_cuenta();
end $function$;

grant execute on function mi_cuenta() to authenticated;
grant execute on function crear_cuenta_auth(text) to authenticated;
grant execute on function vincular_cuenta(text, text) to authenticated;
