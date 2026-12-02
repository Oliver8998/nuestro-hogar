const GLOBALES = new Set([
  'hogar-cuenta', 'hogar-partida', 'hogar-idioma', 'hogar-dispositivo', 'hogar-vol-musica', 'hogar-vol-efectos',
  'hogar-sonido', 'hogar-lofi', 'hogar-maqueta', 'hogar-avisos-modo', 'hogar-intro-saltar', 'hogar-pruebas'
]);

const proto = Storage.prototype;
const leerRaw = proto.getItem;
const ponerRaw = proto.setItem;
const quitarRaw = proto.removeItem;

function leerHueco() {
  try {
    const n = Number(leerRaw.call(localStorage, 'hogar-partida'));
    return n === 1 || n === 2 || n === 3 ? n : 0;
  } catch (e) {
    return 0;
  }
}

export const HUECO = leerHueco();
export const PRUEBAS = HUECO === 3;

try {
  if (new URLSearchParams(location.search).has('pruebas')) ponerRaw.call(localStorage, 'hogar-pruebas', '1');
} catch (e) {}

export function hayPruebas() {
  try {
    return leerRaw.call(localStorage, 'hogar-pruebas') === '1';
  } catch (e) {
    return false;
  }
}

export function claveDe(clave, hueco = HUECO) {
  if (!hueco || typeof clave !== 'string' || !clave.startsWith('hogar-') || GLOBALES.has(clave)) return clave;
  return `${clave}@${hueco}`;
}

if (HUECO) {
  proto.getItem = function (k) { return leerRaw.call(this, this === localStorage ? claveDe(k) : k); };
  proto.setItem = function (k, v) { return ponerRaw.call(this, this === localStorage ? claveDe(k) : k, v); };
  proto.removeItem = function (k) { return quitarRaw.call(this, this === localStorage ? claveDe(k) : k); };
}

export function leerDeHueco(hueco, clave) {
  try {
    return leerRaw.call(localStorage, claveDe(clave, hueco));
  } catch (e) {
    return null;
  }
}

export function clavesDelHueco(hueco = HUECO) {
  const fuera = [];
  for (const k of Object.keys(localStorage)) {
    if (!k.startsWith('hogar-') || GLOBALES.has(k.split('@')[0])) continue;
    const m = k.match(/@(\d)$/);
    const h = m ? Number(m[1]) : 0;
    if (h === hueco) fuera.push(k);
  }
  return fuera;
}

export function borrarHueco(hueco = HUECO) {
  for (const k of clavesDelHueco(hueco)) quitarRaw.call(localStorage, k);
}

export function cambiarHueco(hueco, accion = null) {
  ponerRaw.call(localStorage, 'hogar-partida', String(hueco));
  try {
    if (accion) sessionStorage.setItem('hogar-accion', JSON.stringify(accion));
  } catch (e) {}
  location.reload();
}
