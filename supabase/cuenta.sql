-- Borrar cuenta (obligatorio para Google Play y App Store).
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
  if c is null or c.clave <> crypt(p_clave, c.clave) then return json_build_object('error', 'clave'); end if;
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
