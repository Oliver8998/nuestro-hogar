import { esApp, nativo } from './nativo.js';

const URL_FUNCION = 'https://lekqmspkizhxsceyswzu.supabase.co/functions/v1/avisar';
const CLAVE_API = 'sb_publishable_voSDxyUttxgPjrF0l0MG7w_7XCPV2Dr';
const CLAVE_LOCAL = 'hogar-avisos';

let fuenteSecreto = () => '';
export function usarSecreto(f) {
  fuenteSecreto = f;
}

async function llamar(cuerpo) {
  if (cuerpo.hogar && cuerpo.hogar !== 'XXXXXX') cuerpo = { ...cuerpo, s: fuenteSecreto() || '' };
  const r = await fetch(URL_FUNCION, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: CLAVE_API, Authorization: `Bearer ${CLAVE_API}` },
    body: JSON.stringify(cuerpo)
  });
  if (!r.ok) throw new Error(`avisos ${r.status}`);
  return r.json();
}

function base64ABytes(b64) {
  const relleno = '='.repeat((4 - (b64.length % 4)) % 4);
  const s = atob((b64 + relleno).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(s, c => c.charCodeAt(0));
}

let pushApp = false;
if (esApp) nativo().then(n => { pushApp = !!(n && n.pushDisponible()); });

export function soportado() {
  if (esApp) return pushApp;
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

export function esIOS() {
  if (esApp) return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function instalada() {
  if (esApp) return true;
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

export function activos() {
  if (esApp) return localStorage.getItem(CLAVE_LOCAL) === 'si';
  try {
    return localStorage.getItem(CLAVE_LOCAL) === 'si' && soportado() && Notification.permission === 'granted';
  } catch (e) {
    return false;
  }
}

async function subApp() {
  const n = await nativo();
  const token = await n.activarPush();
  return { endpoint: `fcm:${token}`, fcm: token, keys: {} };
}

export async function activar(hogar, yo) {
  if (!soportado()) throw new Error('no-soportado');
  if (esApp) {
    const sub = await subApp();
    await llamar({ accion: 'suscribir', hogar, yo, sub });
    localStorage.setItem(CLAVE_LOCAL, 'si');
    localStorage.setItem(`${CLAVE_LOCAL}-dia`, new Date().toDateString());
    return true;
  }
  const permiso = await Notification.requestPermission();
  if (permiso !== 'granted') throw new Error('denegado');
  const reg = await navigator.serviceWorker.ready;
  const { clave } = await llamar({ accion: 'clave' });
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ABytes(clave) });
  await llamar({ accion: 'suscribir', hogar, yo, sub: sub.toJSON() });
  localStorage.setItem(CLAVE_LOCAL, 'si');
  localStorage.setItem(`${CLAVE_LOCAL}-dia`, new Date().toDateString());
  return true;
}

export async function desactivar() {
  localStorage.removeItem(CLAVE_LOCAL);
  if (esApp) {
    const n = await nativo();
    try {
      const sub = await subApp();
      await llamar({ accion: 'quitar', hogar: 'XXXXXX', yo: 0, endpoint: sub.endpoint });
    } catch (e) {}
    if (n) await n.quitarPush();
    return;
  }
  if (!soportado()) return;
  const reg = await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.getSubscription();
  if (sub) {
    try {
      await llamar({ accion: 'quitar', hogar: 'XXXXXX', yo: 0, endpoint: sub.endpoint });
    } catch (e) {}
    await sub.unsubscribe();
  }
}

export async function renovar(hogar, yo) {
  if (!activos() || !hogar) return;
  const hoy = new Date().toDateString();
  if (localStorage.getItem(`${CLAVE_LOCAL}-dia`) === hoy) return;
  try {
    if (esApp) {
      const n = await nativo();
      await new Promise(r => setTimeout(r, 1500));
      if (!pushApp || !(await n.permisoPush())) return;
      await llamar({ accion: 'suscribir', hogar, yo, sub: await subApp() });
      localStorage.setItem(`${CLAVE_LOCAL}-dia`, hoy);
      return;
    }
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return activar(hogar, yo);
    await llamar({ accion: 'suscribir', hogar, yo, sub: sub.toJSON() });
    localStorage.setItem(`${CLAVE_LOCAL}-dia`, hoy);
  } catch (e) {}
}

export function programar(hogar, yo, cuando, titulo, texto, tipo, clave, para = null) {
  if (!hogar) return;
  llamar({ accion: 'programar', hogar, yo, cuando, titulo, texto, tipo, clave, para }).catch(() => {});
}

export function cancelar(hogar, yo, clave) {
  if (!hogar || !clave) return;
  llamar({ accion: 'cancelar', hogar, yo, clave }).catch(() => {});
}

export function avisoLocal(titulo, texto) {
  if (esApp) {
    nativo().then(n => n && n.avisoLocal(titulo, texto));
    return;
  }
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    navigator.serviceWorker.ready.then(r => r.showNotification(titulo, { body: texto, icon: './icons/icon-192.png', badge: './icons/badge-96.png', tag: 'local', data: { url: './' } })).catch(() => {});
  } catch (e) {}
}

export function enviar(hogar, yo, tipo, titulo, texto) {
  if (!hogar) return;
  llamar({ accion: 'enviar', hogar, yo, tipo, titulo, texto }).catch(() => {});
}
