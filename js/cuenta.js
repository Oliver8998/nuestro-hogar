import { esApp, nativo } from './nativo.js';

const URL_SB = 'https://lekqmspkizhxsceyswzu.supabase.co';
const CLAVE = 'sb_publishable_voSDxyUttxgPjrF0l0MG7w_7XCPV2Dr';
export const GOOGLE_WEB = '1024934400186-ka5hic3bh8qdru2n07pc45lt7e1ogage.apps.googleusercontent.com';
export const WEB = 'https://oliver8998.github.io/nuestro-hogar/';

let cliente = null;

async function sb() {
  if (cliente) return cliente;
  const { createClient } = await import('../vendor/supabase.js');
  cliente = createClient(URL_SB, CLAVE, {
    auth: { flowType: 'implicit', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'hogar-auth' },
    realtime: { params: { eventsPerSecond: 2 } }
  });
  return cliente;
}

export function googleDisponible() {
  return !!GOOGLE_WEB;
}

function traducirError(e) {
  const m = String((e && (e.code || e.message)) || '').toLowerCase();
  if (m.includes('invalid_credentials') || m.includes('invalid login')) return 'Correo o contraseña incorrectos';
  if (m.includes('email_not_confirmed') || m.includes('not confirmed')) return 'Confirma tu correo: te hemos mandado un enlace';
  if (m.includes('user_already_exists') || m.includes('already registered')) return 'Ese correo ya tiene cuenta. Entra con él';
  if (m.includes('weak_password') || m.includes('password should')) return 'La contraseña tiene que tener 6 caracteres o más';
  if (m.includes('email_address_invalid') || m.includes('invalid format') || m.includes('validate email')) return 'Ese correo no parece válido';
  if (m.includes('rate') || m.includes('too many') || m.includes('over_email_send')) return 'Demasiados intentos. Espera un poco';
  if (m.includes('fetch') || m.includes('network')) return 'No hay conexión. Prueba otra vez.';
  if (m.includes('cancel')) return '';
  return 'No se pudo. Prueba otra vez';
}

function resultado(r) {
  if (r.error) return { ok: false, error: traducirError(r.error) };
  return { ok: true, sesion: r.data && r.data.session };
}

export async function entrarCorreo(correo, clave) {
  try {
    const c = await sb();
    return resultado(await c.auth.signInWithPassword({ email: correo, password: clave }));
  } catch (e) {
    return { ok: false, error: traducirError(e) };
  }
}

export async function registrarCorreo(correo, clave) {
  try {
    const c = await sb();
    const r = await c.auth.signUp({ email: correo, password: clave, options: { emailRedirectTo: WEB + 'nueva-clave.html?confirmado=1' } });
    if (r.error) return { ok: false, error: traducirError(r.error) };
    if (r.data && r.data.user && Array.isArray(r.data.user.identities) && !r.data.user.identities.length) return { ok: false, error: 'Ese correo ya tiene cuenta. Entra con él' };
    return { ok: true, sesion: r.data.session, confirmar: !r.data.session };
  } catch (e) {
    return { ok: false, error: traducirError(e) };
  }
}

export async function olvideClave(correo) {
  try {
    const c = await sb();
    const r = await c.auth.resetPasswordForEmail(correo, { redirectTo: WEB + 'nueva-clave.html' });
    return r.error ? { ok: false, error: traducirError(r.error) } : { ok: true };
  } catch (e) {
    return { ok: false, error: traducirError(e) };
  }
}

async function sha256(texto) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function nonceNuevo() {
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  return [...a].map(b => b.toString(16).padStart(2, '0')).join('');
}

let gis = null;
function cargarGis() {
  if (gis) return gis;
  gis = new Promise((resolve, reject) => {
    if (window.google && window.google.accounts) return resolve();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      gis = null;
      reject(new Error('fetch'));
    };
    document.head.appendChild(s);
  });
  return gis;
}

async function conToken(idToken, nonce) {
  const c = await sb();
  return resultado(await c.auth.signInWithIdToken({ provider: 'google', token: idToken, nonce }));
}

export async function entrarGoogleApp() {
  try {
    const n = await nativo();
    const nonce = nonceNuevo();
    const idToken = await n.loginGoogle(await sha256(nonce), GOOGLE_WEB);
    if (!idToken) return { ok: false, error: '' };
    return conToken(idToken, nonce);
  } catch (e) {
    return { ok: false, error: traducirError(e) };
  }
}

export async function botonGoogleWeb(contenedor, alTerminar) {
  if (!GOOGLE_WEB || esApp) return false;
  try {
    await cargarGis();
  } catch (e) {
    return false;
  }
  const nonce = nonceNuevo();
  window.google.accounts.id.initialize({
    client_id: GOOGLE_WEB,
    nonce: await sha256(nonce),
    use_fedcm_for_prompt: true,
    callback: async r => alTerminar(await conToken(r.credential, nonce))
  });
  window.google.accounts.id.renderButton(contenedor, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center', width: Math.min(320, contenedor.clientWidth || 300), locale: document.documentElement.lang || 'es' });
  return true;
}

export async function rpc(nombre, args = {}) {
  const c = await sb();
  const r = await c.rpc(nombre, args);
  if (r.error) throw new Error(r.error.message || 'rpc');
  return r.data;
}

export async function haySesion() {
  try {
    const c = await sb();
    const { data } = await c.auth.getSession();
    return !!(data && data.session);
  } catch (e) {
    return false;
  }
}

export async function salir() {
  try {
    const c = await sb();
    await c.auth.signOut({ scope: 'local' });
  } catch (e) {}
  try {
    const n = await nativo();
    if (n) await n.salirGoogle();
  } catch (e) {}
}
