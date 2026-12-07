import { nativo } from './nativo.js';

export const CONFIG_MONETIZACION = {
  anuncios: 'prueba',
  pagos: 'auto',
  maxAnunciosDia: 6
};

export const PACKS_REALES = [
  { id: 'gemas_60', gemas: 60, precio: '0,99 €', etiqueta: '' },
  { id: 'gemas_150', gemas: 150, extra: 10, precio: '1,99 €', etiqueta: '' },
  { id: 'gemas_400', gemas: 400, extra: 40, precio: '4,99 €', etiqueta: '⭐ Popular' },
  { id: 'gemas_900', gemas: 900, extra: 120, precio: '9,99 €', etiqueta: '' },
  { id: 'gemas_2000', gemas: 2000, extra: 400, precio: '19,99 €', etiqueta: '💰 Mejor precio' }
];

const PLAY = 'https://play.google.com/billing';

async function servicioPlay() {
  if (!('getDigitalGoodsService' in window)) return null;
  try {
    return await window.getDigitalGoodsService(PLAY);
  } catch (e) {
    return null;
  }
}

export async function pagosDisponibles() {
  if (CONFIG_MONETIZACION.pagos === 'off') return false;
  const n = await nativo();
  if (n) return n.comprasDisponibles();
  return !!(await servicioPlay());
}

export async function preciosTienda() {
  const n = await nativo();
  if (n) return n.precios();
  const s = await servicioPlay();
  if (!s) return {};
  try {
    const det = await s.getDetails(PACKS_REALES.map(p => p.id));
    const out = {};
    for (const d of det) out[d.itemId] = new Intl.NumberFormat(navigator.language, { style: 'currency', currency: d.price.currency }).format(d.price.value);
    return out;
  } catch (e) {
    return {};
  }
}

export async function comprarPack(pack) {
  const n = await nativo();
  if (n) return n.comprar(pack.id);
  const s = await servicioPlay();
  if (!s || !window.PaymentRequest) return { ok: false, motivo: 'no-disponible' };
  try {
    const req = new PaymentRequest([{ supportedMethods: PLAY, data: { sku: pack.id } }], { total: { label: 'Total', amount: { currency: 'EUR', value: '0' } } });
    const res = await req.show();
    const token = res.details && res.details.purchaseToken;
    await res.complete('success');
    if (!token) return { ok: false, motivo: 'sin-token' };
    try {
      await s.consume(token);
    } catch (e) {}
    return { ok: true, token };
  } catch (e) {
    return { ok: false, motivo: e && e.name === 'AbortError' ? 'cancelado' : 'error' };
  }
}

function hoy() {
  return new Date().toDateString();
}

export function anunciosHoy(estado) {
  if (!estado.anuncios || estado.anuncios.dia !== hoy()) estado.anuncios = { dia: hoy(), n: 0, por: {} };
  return estado.anuncios;
}

export function puedeVerAnuncio(estado, motivo, max = null) {
  if (CONFIG_MONETIZACION.anuncios === 'off') return false;
  const a = anunciosHoy(estado);
  if (a.n >= CONFIG_MONETIZACION.maxAnunciosDia) return false;
  if (max !== null && (a.por[motivo] || 0) >= max) return false;
  return true;
}

export function verAnuncio(estado, motivo) {
  return new Promise(resolve => {
    if (!puedeVerAnuncio(estado, motivo)) {
      resolve(false);
      return;
    }
    const terminar = ok => {
      if (ok) {
        const a = anunciosHoy(estado);
        a.n++;
        a.por[motivo] = (a.por[motivo] || 0) + 1;
      }
      resolve(ok);
    };
    nativo().then(n => {
      if (!n) return anuncioWeb(terminar, motivo);
      n.verAnuncio().then(r => {
        if (!r.ok && r.motivo !== 'cerrado') avisoSinAnuncio(r.motivo);
        terminar(r.ok);
      });
    });
  });
}

function avisoSinAnuncio(motivo) {
  const capa = document.createElement('div');
  capa.id = 'anuncio-prueba';
  const texto = motivo === 'consentimiento' ? 'Para ver anuncios hace falta aceptar los anuncios en Ajustes → Privacidad.' : 'Ahora mismo no hay anuncios disponibles. Prueba otra vez en un rato.';
  capa.innerHTML = `<div class="ap-caja"><b>📺 Sin anuncio</b><p>${texto}</p><button class="ap-cerrar">Vale</button></div>`;
  document.body.appendChild(capa);
  capa.querySelector('.ap-cerrar').addEventListener('click', () => capa.remove());
}

function anuncioWeb(terminar, motivo) {
  {
    if (window.adBreak && CONFIG_MONETIZACION.anuncios === 'real') {
      let premio = false;
      window.adBreak({
        type: 'reward', name: motivo,
        beforeReward: show => show(),
        adViewed: () => { premio = true; },
        adDismissed: () => { premio = false; },
        adBreakDone: () => terminar(premio)
      });
      return;
    }
    const capa = document.createElement('div');
    capa.id = 'anuncio-prueba';
    let s = 5;
    capa.innerHTML = `<div class="ap-caja"><small>ANUNCIO DE PRUEBA</small><b>📺 Aquí irá un anuncio</b><p>Cuando el juego se publique, aquí saldrá un anuncio corto de verdad. De momento cuenta como visto.</p><div class="ap-barra"><i></i></div><button class="ap-cerrar" disabled>Espera ${s} s</button></div>`;
    document.body.appendChild(capa);
    const btn = capa.querySelector('.ap-cerrar');
    const barra = capa.querySelector('.ap-barra i');
    requestAnimationFrame(() => { barra.style.width = '100%'; });
    const tic = setInterval(() => {
      s--;
      if (s > 0) {
        btn.textContent = `Espera ${s} s`;
        return;
      }
      clearInterval(tic);
      btn.disabled = false;
      btn.textContent = '✓ Recoger premio';
    }, 1000);
    btn.addEventListener('click', () => {
      capa.remove();
      terminar(true);
    });
  }
}
