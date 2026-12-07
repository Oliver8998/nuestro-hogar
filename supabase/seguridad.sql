-- Our Place · Seguridad (v253). Ejecutar en el SQL Editor. Se puede repetir.
-- Cada casa tiene un secreto que solo conocen sus dos miembros (se lo dan las funciones de cuenta).
-- Todo el acceso a casas, mensajes y fotos pasa por funciones: nadie puede listar casas ni leer las de otros.

-- ===== PARTE 1: secreto + funciones (no rompe nada) =====
alter table hogares add column if not exists secreto text not null default encode(extensions.gen_random_bytes(16), 'hex');
create index if not exists mensajes_hogar_creado on mensajes (hogar, creado);
create index if not exists fotos_hogar on fotos (hogar);

create or replace function secreto_de(h text) returns text
language sql stable security definer set search_path to 'public' as $$
  select secreto from hogares where id = h
$$;
revoke all on function secreto_de(text) from anon, authenticated, public;

create or replace function es_miembro(h text, s text) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select coalesce(s, '') <> '' and exists (select 1 from hogares where id = h and secreto = s)
$$;
revoke all on function es_miembro(text, text) from anon, authenticated, public;

create or replace function partida_json(h text, y int) returns json
language sql stable security definer set search_path to 'public' as $$
  select case when h is null then null else json_build_object('hogar', h, 'yo', y, 's', secreto_de(h)) end
$$;
revoke all on function partida_json(text, int) from anon, authenticated, public;

create or replace function entrar(p_usuario text, p_clave text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or coalesce(p_clave, '') = '' or c.clave <> crypt(p_clave, c.clave) then return json_build_object('error', 'clave'); end if;
  return json_build_object('ok', true, 'nombre', c.nombre, 'hogar', c.hogar, 'yo', c.yo, 's', secreto_de(c.hogar));
end $function$;

create or replace function listar_partidas(p_usuario text, p_clave text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  return json_build_object('ok', true, 'nombre', c.nombre, 'partidas', json_build_array(
    partida_json(c.hogar, c.yo),
    (select partida_json(hogar, yo) from partidas_extra where usuario = c.usuario and hueco = 1),
    (select partida_json(hogar, yo) from partidas_extra where usuario = c.usuario and hueco = 2)
  ));
end $function$;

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
    partida_json(c.hogar, c.yo),
    (select partida_json(hogar, yo) from partidas_extra where usuario = c.usuario and hueco = 1),
    (select partida_json(hogar, yo) from partidas_extra where usuario = c.usuario and hueco = 2)
  ));
end $function$;

-- asignar_* devuelven además el secreto de la casa
create or replace function asignar_hogar(p_usuario text, p_clave text, p_hogar text, p_datos jsonb) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; n int; mi_yo int;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  if c.hogar is not null then return json_build_object('error', 'ya_tiene', 'hogar', c.hogar, 'yo', c.yo, 's', secreto_de(c.hogar)); end if;
  if p_datos is not null then
    if upper(p_hogar) !~ '^[A-Z0-9]{6}$' then return json_build_object('error', 'codigo'); end if;
    if exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'existe'); end if;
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
  return json_build_object('ok', true, 'hogar', upper(p_hogar), 'yo', mi_yo, 's', secreto_de(upper(p_hogar)));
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
  if ya is not null and ya.hogar is not null then return json_build_object('error', 'ya_tiene', 'hogar', ya.hogar, 'yo', ya.yo, 's', secreto_de(ya.hogar)); end if;
  if p_datos is not null then
    if upper(p_hogar) !~ '^[A-Z0-9]{6}$' then return json_build_object('error', 'codigo'); end if;
    if exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'existe'); end if;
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
  return json_build_object('ok', true, 'hogar', upper(p_hogar), 'yo', mi_yo, 's', secreto_de(upper(p_hogar)));
end $function$;

-- ----- Casa (solo miembros) -----
create or replace function h_leer(p_hogar text, p_s text, p_version bigint) returns json
language plpgsql stable security definer set search_path to 'public' as $function$
declare f hogares;
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  select * into f from hogares where id = p_hogar and version > coalesce(p_version, -1);
  if f.id is null then return null; end if;
  return json_build_object('datos', f.datos, 'version', f.version, 'autor', f.autor, 'actualizado', f.actualizado);
end $function$;

create or replace function h_guardar(p_hogar text, p_s text, p_version bigint, p_datos jsonb, p_autor text) returns bigint
language plpgsql security definer set search_path to 'public' as $function$
declare nueva bigint;
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  if p_datos is null or jsonb_typeof(p_datos) <> 'object' or octet_length(p_datos::text) > 4000000 then raise exception 'datos'; end if;
  update hogares set datos = p_datos, version = p_version + 1, autor = left(coalesce(p_autor, ''), 40), actualizado = now()
    where id = p_hogar and version = p_version
    returning version into nueva;
  return nueva;
end $function$;

-- ----- Mensajes (solo miembros) -----
create or replace function m_nuevos(p_hogar text, p_s text, p_desde timestamptz) returns setof json
language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  return query select json_build_object('tipo', tipo, 'de', de, 'datos', datos, 'creado', creado) from mensajes
    where hogar = p_hogar and creado > coalesce(p_desde, now() - interval '3 days') order by creado asc limit 30;
end $function$;

create or replace function m_mandar(p_hogar text, p_s text, p_tipo text, p_de text, p_datos jsonb) returns boolean
language plpgsql security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  if octet_length(coalesce(p_datos, '{}'::jsonb)::text) > 200000 then raise exception 'datos'; end if;
  insert into mensajes(hogar, tipo, de, datos) values (p_hogar, left(coalesce(p_tipo, ''), 20), left(coalesce(p_de, ''), 40), coalesce(p_datos, '{}'::jsonb));
  return true;
end $function$;

create or replace function m_chat(p_hogar text, p_s text) returns setof json
language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  return query select json_build_object('datos', datos, 'creado', creado) from mensajes
    where hogar = p_hogar and tipo = 'chat' order by creado desc limit 120;
end $function$;

-- ----- Fotos (solo miembros) -----
create or replace function f_subir(p_hogar text, p_s text, p_id text, p_data text) returns boolean
language plpgsql security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  if length(coalesce(p_id, '')) not between 1 and 60 or length(coalesce(p_data, '')) > 3000000 then raise exception 'datos'; end if;
  insert into fotos(id, hogar, data) values (p_id, p_hogar, p_data)
    on conflict (id) do update set data = excluded.data where fotos.hogar = p_hogar;
  return true;
end $function$;

create or replace function f_borrar(p_hogar text, p_s text, p_id text) returns boolean
language plpgsql security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  delete from fotos where id = p_id and hogar = p_hogar;
  return true;
end $function$;

create or replace function f_ids(p_hogar text, p_s text) returns setof text
language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  return query select id from fotos where hogar = p_hogar;
end $function$;

create or replace function f_ver(p_hogar text, p_s text, p_id text) returns json
language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  return (select json_build_object('id', id, 'data', data, 'creado', creado) from fotos where id = p_id and hogar = p_hogar);
end $function$;

-- ----- Visitas de amigos (con el código basta, pero solo ven la casa, sin nada privado) -----
create or replace function ver_casa(p_hogar text) returns jsonb
language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object(
    'estado', (datos -> 'estado') - array['amigos','likesDados','gemasVisita','ayudas','ayudasAmigo','visitas','ultimoVisitante','preguntas','notas','recuerdos','correo','planes','deseos','historia','votos','viajes','historial','capsulas','regalos','album','quiz','metas','proximaVez','anuncios','parejaDia','paredFotos','cuadros'],
    'muebles', datos -> 'muebles', 'sala', datos -> 'sala', 'suciedad', datos -> 'suciedad', 'mascotas', datos -> 'mascotas')
  from hogares where id = upper(p_hogar) and upper(p_hogar) ~ '^[A-Z0-9]{4,8}$'
$$;

create or replace function mandar_visita(p_hogar text, p_de text, p_datos jsonb) returns boolean
language plpgsql security definer set search_path to 'public' as $function$
begin
  if not exists (select 1 from hogares where id = upper(p_hogar)) then return false; end if;
  if octet_length(coalesce(p_datos, '{}'::jsonb)::text) > 2000 then return false; end if;
  if (select count(*) from mensajes where hogar = upper(p_hogar) and tipo = 'visita' and creado > now() - interval '1 hour') > 60 then return false; end if;
  insert into mensajes(hogar, tipo, de, datos) values (upper(p_hogar), 'visita', left(coalesce(p_de, ''), 40), coalesce(p_datos, '{}'::jsonb));
  return true;
end $function$;

create or replace function ranking(p_codigos text[]) returns json
language sql stable security definer set search_path to 'public' as $$
  select coalesce(json_agg(json_build_object('id', id, 'p', datos -> 'estado' -> 'puntuacion', 'n', datos -> 'estado' -> 'pareja' ->> 'casa', 'l', datos -> 'estado' -> 'likes', 'c', datos -> 'estado' -> 'casa' -> 'nivel')), '[]'::json)
  from hogares where id = any(p_codigos[1:30])
$$;

grant execute on function entrar(text, text), listar_partidas(text, text), asignar_hogar(text, text, text, jsonb), asignar_partida(text, text, int, text, jsonb),
  h_leer(text, text, bigint), h_guardar(text, text, bigint, jsonb, text), m_nuevos(text, text, timestamptz), m_mandar(text, text, text, text, jsonb), m_chat(text, text),
  f_subir(text, text, text, text), f_borrar(text, text, text), f_ids(text, text), f_ver(text, text, text), ver_casa(text), mandar_visita(text, text, jsonb), ranking(text[]) to anon, authenticated;
grant execute on function mi_cuenta() to authenticated;


-- ===== PARTE 2: cerrar el acceso directo a las tablas  =====
drop policy if exists "hogares abiertos" on hogares;
drop policy if exists "mensajes abiertos" on mensajes;
drop policy if exists "fotos abiertas" on fotos;
revoke all on hogares, mensajes, fotos, cuentas, partidas_extra, push_claves, push_subs, push_programados from anon, authenticated;
alter publication supabase_realtime drop table hogares;
alter publication supabase_realtime drop table mensajes;
revoke execute on function registrar_cuenta(text, text, text) from anon, authenticated, public;
revoke execute on function mi_cuenta(), crear_cuenta_auth(text), vincular_cuenta(text, text) from anon, public;


-- ===== PARTE 3 (v254): gestionar a la otra persona de la casa =====
alter table hogares add column if not exists vetados text[] not null default '{}';
alter table hogares add column if not exists silencios int[] not null default '{}';

-- Echar a la otra persona (solo quien creó la casa). Cambia el secreto para que su móvil pierda el acceso.
create or replace function expulsar(p_usuario text, p_clave text, p_hogar text, p_vetar boolean) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; mi_yo int; otro text; nuevo text;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  select m.yo into mi_yo from miembros_hogar(upper(p_hogar)) m where m.usuario = c.usuario limit 1;
  if mi_yo is null then return json_build_object('error', 'no_miembro'); end if;
  if mi_yo <> 0 then return json_build_object('error', 'no_duena'); end if;
  select m.usuario into otro from miembros_hogar(upper(p_hogar)) m where m.usuario <> c.usuario limit 1;
  if otro is null then return json_build_object('error', 'solo'); end if;
  update cuentas set hogar = null, yo = null where usuario = otro and hogar = upper(p_hogar);
  delete from partidas_extra where usuario = otro and hogar = upper(p_hogar);
  delete from push_subs where hogar = upper(p_hogar) and yo <> 0;
  nuevo := encode(extensions.gen_random_bytes(16), 'hex');
  update hogares set secreto = nuevo, silencios = '{}',
    vetados = case when p_vetar then array(select distinct unnest(vetados || otro)) else vetados end
    where id = upper(p_hogar);
  return json_build_object('ok', true, 's', nuevo);
end $function$;

create or replace function quitar_vetos(p_usuario text, p_clave text, p_hogar text) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; mi_yo int;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  select m.yo into mi_yo from miembros_hogar(upper(p_hogar)) m where m.usuario = c.usuario limit 1;
  if mi_yo is distinct from 0 then return json_build_object('error', 'no_duena'); end if;
  update hogares set vetados = '{}' where id = upper(p_hogar);
  return json_build_object('ok', true);
end $function$;

-- Silenciar a la otra persona: sus avisos al móvil dejan de llegarte.
create or replace function h_silenciar(p_hogar text, p_s text, p_yo int, p_on boolean) returns boolean
language plpgsql security definer set search_path to 'public' as $function$
begin
  if not es_miembro(p_hogar, p_s) or p_yo not in (0, 1) then raise exception 'sin_permiso' using errcode = '42501'; end if;
  update hogares set silencios = case when p_on then array(select distinct unnest(silencios || p_yo)) else array_remove(silencios, p_yo) end where id = p_hogar;
  return p_on;
end $function$;

-- Para que un vetado no pueda volver a entrar con el código
create or replace function no_vetado(h text, u text) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select not exists (select 1 from hogares where id = upper(h) and lower(u) = any(vetados))
$$;
revoke all on function no_vetado(text, text) from anon, authenticated, public;

create or replace function asignar_hogar(p_usuario text, p_clave text, p_hogar text, p_datos jsonb) returns json
language plpgsql security definer set search_path to 'public', 'extensions' as $function$
declare c cuentas; n int; mi_yo int;
begin
  select * into c from cuentas where usuario = lower(p_usuario);
  if c.usuario is null or not cuenta_valida(c, p_clave) then return json_build_object('error', 'clave'); end if;
  if c.hogar is not null then return json_build_object('error', 'ya_tiene', 'hogar', c.hogar, 'yo', c.yo, 's', secreto_de(c.hogar)); end if;
  if p_datos is not null then
    if upper(p_hogar) !~ '^[A-Z0-9]{6}$' then return json_build_object('error', 'codigo'); end if;
    if exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'existe'); end if;
    insert into hogares(id, datos, version, autor) values (upper(p_hogar), p_datos, 1, lower(p_usuario));
    mi_yo := 0;
  else
    if not exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'no_existe'); end if;
    if not no_vetado(p_hogar, c.usuario) then return json_build_object('error', 'vetado'); end if;
    if exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.usuario = lower(p_usuario)) then return json_build_object('error', 'ya_dentro'); end if;
    select count(*) into n from miembros_hogar(upper(p_hogar));
    if n >= 2 then return json_build_object('error', 'llena'); end if;
    mi_yo := case when exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.yo = 0) then 1 else 0 end;
  end if;
  update cuentas set hogar = upper(p_hogar), yo = mi_yo where usuario = lower(p_usuario);
  return json_build_object('ok', true, 'hogar', upper(p_hogar), 'yo', mi_yo, 's', secreto_de(upper(p_hogar)));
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
  if ya is not null and ya.hogar is not null then return json_build_object('error', 'ya_tiene', 'hogar', ya.hogar, 'yo', ya.yo, 's', secreto_de(ya.hogar)); end if;
  if p_datos is not null then
    if upper(p_hogar) !~ '^[A-Z0-9]{6}$' then return json_build_object('error', 'codigo'); end if;
    if exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'existe'); end if;
    insert into hogares(id, datos, version, autor) values (upper(p_hogar), p_datos, 1, c.usuario);
    mi_yo := 0;
  else
    if not exists (select 1 from hogares where id = upper(p_hogar)) then return json_build_object('error', 'no_existe'); end if;
    if not no_vetado(p_hogar, c.usuario) then return json_build_object('error', 'vetado'); end if;
    if exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.usuario = c.usuario) then return json_build_object('error', 'ya_dentro'); end if;
    select count(*) into n from miembros_hogar(upper(p_hogar));
    if n >= 2 then return json_build_object('error', 'llena'); end if;
    mi_yo := case when exists (select 1 from miembros_hogar(upper(p_hogar)) m where m.yo = 0) then 1 else 0 end;
  end if;
  insert into partidas_extra(usuario, hueco, hogar, yo) values (c.usuario, p_hueco, upper(p_hogar), mi_yo);
  return json_build_object('ok', true, 'hogar', upper(p_hogar), 'yo', mi_yo, 's', secreto_de(upper(p_hogar)));
end $function$;

create or replace function ver_casa(p_hogar text) returns jsonb
language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object(
    'estado', (datos -> 'estado') - array['amigos','likesDados','gemasVisita','ayudas','ayudasAmigo','visitas','ultimoVisitante','preguntas','notas','recuerdos','correo','planes','deseos','historia','votos','viajes','historial','capsulas','regalos','album','quiz','metas','proximaVez','anuncios','parejaDia','paredFotos','cuadros','bloqueados'],
    'muebles', datos -> 'muebles', 'sala', datos -> 'sala', 'suciedad', datos -> 'suciedad', 'mascotas', datos -> 'mascotas')
  from hogares where id = upper(p_hogar) and upper(p_hogar) ~ '^[A-Z0-9]{4,8}$'
$$;

grant execute on function expulsar(text, text, text, boolean), quitar_vetos(text, text, text), h_silenciar(text, text, int, boolean) to anon, authenticated;
