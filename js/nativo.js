export const esApp = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());

let modulo = null;

export function nativo() {
  if (!esApp) return Promise.resolve(null);
  if (!modulo) modulo = import('../vendor/nativo.js').catch(() => null);
  return modulo;
}

const SELECTOR_CERRAR = '#gen-atras, .cerrar, .zp-cerrar, .zp-pago-salir, .arc-salir, .arc-fuera, [aria-label="Cerrar"]';

function encima(el) {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
  const tocado = document.elementFromPoint(x, y);
  return !!tocado && (tocado === el || el.contains(tocado));
}

export function botonAtras(ui) {
  const dlg = ui && ui.elDialogo;
  if (dlg && dlg.classList.contains('abierto')) {
    const botones = [...dlg.querySelectorAll('.dialogo-caja button')].filter(b => !b.disabled);
    const salida = botones.length === 1 ? botones[0] : botones.find(b => b.classList.contains('secundario'));
    if (salida) salida.click();
    return true;
  }
  const candidatos = [...document.querySelectorAll(SELECTOR_CERRAR)].filter(encima);
  if (candidatos.length) {
    candidatos[candidatos.length - 1].click();
    return true;
  }
  if (ui && ui.hojaAbierta) {
    ui.cerrarHojas();
    return true;
  }
  return false;
}

export async function iniciarApp(ui) {
  if (!esApp) return;
  document.documentElement.classList.add('es-app');
  const n = await nativo();
  if (!n) return;
  await n.iniciar({ atras: () => botonAtras(ui) });
  setTimeout(() => n.prepararAnuncios(), 5000);
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!a) return;
    e.preventDefault();
    n.abrirFuera(a.href);
  }, true);
}

export async function appLista() {
  const n = await nativo();
  if (n) n.ocultarSplash();
}
