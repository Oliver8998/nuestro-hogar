import { Escaparate, periodo } from './escaparate.js';
import { idioma, ponerIdioma } from './i18n.js';
import { HUECO, leerDeHueco, cambiarHueco, borrarHueco, hayPruebas } from './partida.js';
import * as auth from './cuenta.js';
import { esApp } from './nativo.js';

const CLAVE_CUENTA = 'hogar-cuenta';

function escapar(t) {
  return String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}


const CIELOS = {
  dia: { cielo: ['#5fb4ea', '#8fcdf2', '#c8e7f7', '#f3f0e4'], nube: ['#ffffff', '#e4eef7', '#c3d6e8'], sol: ['#fff6c8', '#ffd76a'], halo: '#fff3b0' },
  tarde: { cielo: ['#4b4a9a', '#9a6fb5', '#f08a7c', '#ffc98f'], nube: ['#ffd9c4', '#f2a6a0', '#b77a9e'], sol: ['#ffe3a0', '#ff8a4c'], halo: '#ffb070' },
  noche: { cielo: ['#070a24', '#141a45', '#2a2a66', '#4a3d78'], nube: ['#3c3f78', '#2c2f63', '#1f2250'], sol: ['#fffbe8', '#e8e0c0'], halo: '#c9d4ff' }
};

function nubeSvg(r, x, y, s, dur, clase = '') {
  const bolas = [];
  const n = 6 + Math.floor(r() * 4);
  for (let k = 0; k < n; k++) {
    const t = k / (n - 1);
    const bx = (t - 0.5) * 110 + (r() - 0.5) * 10;
    const alto = Math.sin(t * Math.PI);
    const rad = 14 + alto * 22 + r() * 8;
    bolas.push([bx, -alto * 18 - r() * 6, rad]);
  }
  const cuerpo = bolas.map(([bx, by, rad]) => `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${rad.toFixed(1)}"/>`).join('');
  return `<g class="nube ${clase}" style="animation-duration:${dur}s;animation-delay:-${(r() * dur).toFixed(1)}s"><g transform="translate(${x} ${y}) scale(${s})">
    <g fill="url(#nubeSombra)" transform="translate(4 7)">${cuerpo}<rect x="-62" y="-4" width="124" height="20" rx="10"/></g>
    <g fill="url(#nubeCuerpo)">${cuerpo}<rect x="-62" y="-6" width="124" height="20" rx="10"/></g>
    <g fill="url(#nubeLuz)" opacity=".85">${bolas.filter((_, k) => k % 2).map(([bx, by, rad]) => `<circle cx="${(bx - rad * 0.2).toFixed(1)}" cy="${(by - rad * 0.25).toFixed(1)}" r="${(rad * 0.7).toFixed(1)}"/>`).join('')}</g>
  </g></g>`;
}

function escenaSvg() {
  const p = periodo();
  const noche = p === 'noche';
  const C = CIELOS[p];
  const r = (() => { let x = 11; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); })();
  const sx = noche ? 68 : p === 'tarde' ? 340 : 338;
  const sy = p === 'tarde' ? 560 : noche ? 64 : 60;
  let astro;
  if (noche) {
    astro = `<circle cx="${sx}" cy="${sy}" r="90" fill="url(#halo)" class="halo"/>
      <circle cx="${sx}" cy="${sy}" r="34" fill="url(#luna)"/>
      <circle cx="${sx - 10}" cy="${sy - 8}" r="7" fill="#d8d0b0" opacity=".55"/><circle cx="${sx + 12}" cy="${sy + 6}" r="5" fill="#d8d0b0" opacity=".5"/><circle cx="${sx + 2}" cy="${sy + 16}" r="3.5" fill="#d8d0b0" opacity=".5"/><circle cx="${sx - 14}" cy="${sy + 12}" r="2.5" fill="#d8d0b0" opacity=".45"/>`;
  } else {
    const rayos = Array.from({ length: 12 }, (_, k) => {
      const a = k * Math.PI / 6;
      return `<path d="M${(sx + Math.cos(a - 0.08) * 46).toFixed(1)} ${(sy + Math.sin(a - 0.08) * 46).toFixed(1)} L${(sx + Math.cos(a) * (k % 2 ? 78 : 96)).toFixed(1)} ${(sy + Math.sin(a) * (k % 2 ? 78 : 96)).toFixed(1)} L${(sx + Math.cos(a + 0.08) * 46).toFixed(1)} ${(sy + Math.sin(a + 0.08) * 46).toFixed(1)}Z"/>`;
    }).join('');
    astro = `<circle cx="${sx}" cy="${sy}" r="${p === 'tarde' ? 150 : 120}" fill="url(#halo)" class="halo"/>
      <g class="rayos" style="transform-origin:${sx}px ${sy}px" fill="${C.halo}" opacity=".35">${rayos}</g>
      <circle cx="${sx}" cy="${sy}" r="${p === 'tarde' ? 44 : 36}" fill="url(#sol)"/>`;
  }
  const estrellas = noche ? Array.from({ length: 70 }, () => {
    const x = r() * 400;
    const y = r() * 520;
    const t = r();
    if (t > 0.9) return `<path class="estrella brilla" style="animation-delay:${(r() * 4).toFixed(2)}s;transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px" d="M${x} ${y - 6} Q${x} ${y} ${x + 6} ${y} Q${x} ${y} ${x} ${y + 6} Q${x} ${y} ${x - 6} ${y} Q${x} ${y} ${x} ${y - 6}Z"/>`;
    return `<circle class="estrella" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.5 + t * 1.4).toFixed(1)}" style="animation-delay:${(r() * 4).toFixed(2)}s"/>`;
  }).join('') : '';
  const via = noche ? '<ellipse cx="160" cy="240" rx="260" ry="46" fill="url(#via)" transform="rotate(-28 160 240)" opacity=".5"/>' : '';
  const fugaz = noche ? '<g class="fugaz"><path d="M0 0 L-70 -26" stroke="url(#estela)" stroke-width="2.4" stroke-linecap="round"/><circle r="2.2" fill="#fff"/></g>' : '';
  const nubesLejos = `<g class="banco" opacity="${noche ? 0.5 : 0.9}">${Array.from({ length: 9 }, (_, k) => `<circle cx="${k * 50 - 10}" cy="${700 + (k % 2) * 16}" r="${60 + (k % 3) * 14}" fill="url(#nubeCuerpo)"/>`).join('')}<rect x="0" y="720" width="400" height="80" fill="url(#nubeCuerpo)"/></g>`;
  const nubes = `${nubeSvg(r, 70, 250, 0.95, 90)}${nubeSvg(r, 250, 120, 0.7, 120, 'lejana')}${nubeSvg(r, 180, 420, 1.15, 70)}${nubeSvg(r, 40, 560, 0.8, 100, 'lejana')}`;
  const globo = p !== 'noche' ? `<g class="globo"><g transform="translate(0 0)">
      <path d="M0 -30 C20 -30 26 -12 20 4 C15 16 6 22 4 26 L-4 26 C-6 22 -15 16 -20 4 C-26 -12 -20 -30 0 -30Z" fill="url(#globo)"/>
      <path d="M0 -30 C8 -20 8 10 4 26 M0 -30 C-8 -20 -8 10 -4 26" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none"/>
      <path d="M-4 26 L-5 33 M4 26 L5 33" stroke="#8a5a3c" stroke-width="1"/><rect x="-6" y="33" width="12" height="8" rx="2" fill="#a0703f"/>
    </g></g>` : '';
  const pajaros = p === 'dia' ? '<g class="pajaros"><path d="M0 0 q6 -6 12 0 q6 -6 12 0"/><path d="M30 14 q5 -5 10 0 q5 -5 10 0"/><path d="M14 26 q4 -4 8 0 q4 -4 8 0"/></g>' : '';
  return `<svg class="inicio-svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">${C.cielo.map((c, k) => `<stop offset="${(k / (C.cielo.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>
      <radialGradient id="halo"><stop offset="0" stop-color="${C.halo}" stop-opacity=".75"/><stop offset=".4" stop-color="${C.halo}" stop-opacity=".25"/><stop offset="1" stop-color="${C.halo}" stop-opacity="0"/></radialGradient>
      <radialGradient id="sol" cx=".4" cy=".35"><stop offset="0" stop-color="${C.sol[0]}"/><stop offset="1" stop-color="${C.sol[1]}"/></radialGradient>
      <radialGradient id="luna" cx=".35" cy=".35"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#e6dcb8"/></radialGradient>
      <linearGradient id="nubeCuerpo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.nube[0]}"/><stop offset="1" stop-color="${C.nube[1]}"/></linearGradient>
      <linearGradient id="nubeSombra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.nube[2]}" stop-opacity=".3"/><stop offset="1" stop-color="${C.nube[2]}" stop-opacity=".7"/></linearGradient>
      <radialGradient id="nubeLuz"><stop offset="0" stop-color="#fff" stop-opacity="${noche ? 0.15 : 0.9}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="via" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a7fd0" stop-opacity="0"/><stop offset=".5" stop-color="#b0a6ff" stop-opacity=".35"/><stop offset="1" stop-color="#8a7fd0" stop-opacity="0"/></linearGradient>
      <linearGradient id="estela" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="globo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e58f9e"/><stop offset=".33" stop-color="#e58f9e"/><stop offset=".33" stop-color="#f2d06b"/><stop offset=".66" stop-color="#f2d06b"/><stop offset=".66" stop-color="#7fc4e0"/><stop offset="1" stop-color="#7fc4e0"/></linearGradient>
    </defs>
    <rect width="400" height="800" fill="url(#cielo)"/>
    ${via}${estrellas}${fugaz}${astro}${nubes}${globo}${pajaros}${nubesLejos}
  </svg>`;
}

export class Inicio {
  constructor(ctx) {
    this.ctx = ctx;
    this.cuenta = JSON.parse(localStorage.getItem(CLAVE_CUENTA) || 'null');
    this.clave = null;
    try {
      this.clave = sessionStorage.getItem('hogar-clave-tmp');
      sessionStorage.removeItem('hogar-clave-tmp');
    } catch (e) {}
    this.accion = null;
    try {
      this.accion = JSON.parse(sessionStorage.getItem('hogar-accion') || 'null');
      sessionStorage.removeItem('hogar-accion');
    } catch (e) {}
    if (this.cuenta) {
      this.normalizarPartidas();
      this.guardarCuenta();
    }
    this.capa = document.createElement('div');
    this.capa.id = 'inicio';
    document.body.appendChild(this.capa);
  }

  normalizarPartidas() {
    const c = this.cuenta;
    if (!Array.isArray(c.partidas)) c.partidas = [c.hogar ? { hogar: c.hogar, yo: c.yo } : null, null, null];
    while (c.partidas.length < 3) c.partidas.push(null);
    const activa = c.partidas[HUECO];
    c.hogar = activa ? activa.hogar : null;
    c.yo = activa ? activa.yo : null;
    c.secreto = activa ? activa.s || null : null;
  }

  resumenHueco(i) {
    if (i === HUECO && this.ctx.resumen) {
      const r = this.ctx.resumen();
      if (r) return { ...r, tipo: this.ctx.tipo ? this.ctx.tipo() : 'pareja' };
    }
    try {
      const e = JSON.parse(leerDeHueco(i, 'hogar-estado') || 'null');
      if (!e) return null;
      const p = e.pareja || {};
      return { icono: '🏠', casa: p.casa || 'Nuestro Hogar', nombres: (p.nombres || []).filter(Boolean).join(' & '), monedas: e.monedas || 0, racha: (e.racha && e.racha.n) || 0, acogedor: e.puntuacion || 0, tipo: e.tipo || 'pareja' };
    } catch (e) {
      return null;
    }
  }

  tarjetaPartida(i) {
    const p = this.cuenta.partidas[i];
    const activa = i === HUECO;
    if (!p) {
      return `<div class="ini-partida vacia"><span class="ini-num">${i + 1}</span><button class="secundario ini-nueva" data-hueco="${i}">➕ Nueva partida</button></div>`;
    }
    const r = this.resumenHueco(i);
    const tipo = r && r.tipo === 'amigos' ? '🤝' : '❤️';
    return `<div class="ini-partida${activa ? ' activa' : ''}">
      <div class="ini-casa-cab"><span>${r ? r.icono : '🏠'}</span><div><b>${escapar(r ? r.casa : 'Casa')}</b><small>${tipo} ${escapar((r && r.nombres) || p.hogar)}</small></div><button class="ini-mas" data-salir="${i}" aria-label="Opciones">⋯</button></div>
      ${r ? `<div class="ini-stats-mini"><span>🪙<b>${r.monedas}</b></span><span>🔥<b>${r.racha}</b></span><span>🕯️<b>${r.acogedor}</b></span><span class="ini-cod">${escapar(p.hogar)}</span></div>` : `<div class="ini-stats-mini"><span class="ini-cod">Código ${escapar(p.hogar)}</span></div>`}
      <button class="primario${activa ? ' grande latido' : ''} ini-jugar" data-jugar="${i}">▶ ${activa ? '¡A jugar!' : 'Jugar'}</button>
    </div>`;
  }

  vistaPartidas() {
    const c = this.cuenta;
    const llenos = [0, 1, 2].filter(i => c.partidas[i]);
    let ver = this.huecoVer;
    if (ver === 3 && !hayPruebas()) ver = null;
    if (ver == null || (ver !== 3 && !c.partidas[ver])) ver = c.partidas[HUECO] ? HUECO : (llenos.length ? llenos[0] : null);
    let principal = '';
    if (ver === 3) {
      principal = `<div class="ini-casa ini-sel"><div class="ini-casa-cab"><span>🧪</span><div><b>Partida de pruebas</b><small>Dinero infinito · solo en este móvil</small></div></div></div>
        <button class="primario grande latido ini-jugar" data-jugar="3">▶ Probar</button>`;
    } else if (ver != null) {
      const p = c.partidas[ver];
      const r = this.resumenHueco(ver);
      const tipo = r && r.tipo === 'amigos' ? '🤝' : '❤️';
      principal = `<div class="ini-casa ini-sel">
          <div class="ini-casa-cab"><span>${r ? r.icono : '🏠'}</span><div><b>${escapar(r ? r.casa : 'Casa')}</b><small>${tipo} ${escapar((r && r.nombres) || p.hogar)}</small></div><button class="ini-mas" data-salir="${ver}" aria-label="Opciones">⋯</button></div>
          ${r ? `<div class="ini-stats-mini"><span>🪙<b>${r.monedas}</b></span><span>🔥<b>${r.racha}</b></span><span>🕯️<b>${r.acogedor}</b></span></div>` : ''}
        </div>
        <button class="primario grande latido ini-jugar" data-jugar="${ver}">▶ ¡A jugar!</button>`;
    } else {
      principal = `<button class="primario grande latido" data-hueco="0">🏠 Crear vuestra primera casa</button>`;
    }
    const chip = i => {
      const p = c.partidas[i];
      if (!p) return `<button class="ini-hueco vacio" data-hueco="${i}"><i>➕</i><small>Nueva</small></button>`;
      const r = this.resumenHueco(i);
      return `<button class="ini-hueco${i === ver ? ' sel' : ''}" data-ver="${i}"><i>${r ? r.icono : '🏠'}</i><small>${escapar(r ? r.casa : `Partida ${i + 1}`)}</small>${i === HUECO ? '<em>●</em>' : ''}</button>`;
    };
    const pruebas = hayPruebas() ? `<button class="ini-hueco${ver === 3 ? ' sel' : ''}" data-ver="3"><i>🧪</i><small>Pruebas</small></button>` : '';
    return `<div class="inicio-caja ini-partidas sin-fondo">
        ${principal}
        <div class="ini-huecos">${[0, 1, 2].map(chip).join('')}${pruebas}</div>
        <p class="inicio-error oculto"></p>
        ${c.auth ? '' : '<button class="secundario ini-anadir-correo" id="in-anadir-correo">📧 Añade tu correo o Google para no perder la cuenta</button>'}
        <div class="ini-pie"><span>${c.correo ? escapar(c.correo) : 'Partidas: con tu pareja, con amigos…'}</span><button class="enlace" id="in-salir">Cerrar sesión</button></div>
      </div>`;
  }

  botonGoogle() {
    if (!auth.googleDisponible()) return '';
    if (esApp) return '<button class="ini-google" id="in-google"><span class="ini-g">G</span>Continuar con Google</button>';
    return '<div class="ini-google-web" id="in-google-web"></div>';
  }

  async rpcCuenta(nombre, args) {
    if (this.cuenta && this.cuenta.auth) return auth.rpc(nombre, { ...args, p_clave: args.p_clave || '' });
    return this.ctx.sync.rpc(nombre, args);
  }

  async conCorreo(b, nuevo) {
    const correo = this.capa.querySelector('#in-correo').value.trim().toLowerCase();
    const clave = this.capa.querySelector('#in-clave').value;
    this.correoEscrito = correo;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) return this.error('Escribe bien tu correo');
    if (clave.length < 6) return this.error('La contraseña tiene que tener 6 caracteres o más');
    this.ocupado(b, true);
    try {
      const r = nuevo ? await auth.registrarCorreo(correo, clave) : await auth.entrarCorreo(correo, clave);
      if (!r.ok) return r.error && this.error(r.error);
      if (r.confirmar) {
        this.ctx.sonido.premio();
        return this.pintar('confirmar');
      }
      await this.trasAutenticar(r, b);
    } finally {
      this.ocupado(b, false);
    }
  }

  async conGoogleApp(b) {
    this.ocupado(b, true);
    try {
      await this.trasAutenticar(await auth.entrarGoogleApp(), b);
    } finally {
      this.ocupado(b, false);
    }
  }

  async olvide(b) {
    const correo = this.capa.querySelector('#in-correo').value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) return this.error('Escribe tu correo arriba y vuelve a tocar aquí');
    this.ocupado(b, true);
    const r = await auth.olvideClave(correo);
    this.ocupado(b, false);
    if (!r.ok) return this.error(r.error);
    this.ctx.sonido.premio();
    this.ctx.ui.dialogo({ titulo: '📬 Mira tu correo', texto: 'Te hemos mandado un enlace para poner una contraseña nueva. Si no lo ves, mira en spam.', botones: [{ texto: 'Vale', tipo: 'primario' }] });
  }

  async trasAutenticar(r, b) {
    if (!r || !r.ok) {
      if (r && r.error) this.error(r.error);
      return;
    }
    let m;
    try {
      m = await auth.rpc('mi_cuenta');
    } catch (e) {
      return this.error(/mi_cuenta|PGRST202|Could not find/i.test(String(e.message)) ? 'El servidor aún no tiene activadas las cuentas con correo' : 'No hay conexión. Prueba otra vez.');
    }
    if (m && m.error === 'sin_cuenta') {
      if (this.vinculando && this.cuenta && this.clave) return this.juntar(this.cuenta.usuario, this.clave, b);
      this.nombreSugerido = (this.cuenta && this.cuenta.nombre) || '';
      this.ctx.sonido.premio();
      return this.pintar(this.vinculando ? 'vincular' : 'nombre');
    }
    if (!m || !m.ok) return this.error('No se pudo entrar. Prueba otra vez');
    return this.usarCuentaAuth(m);
  }

  async usarCuentaAuth(m) {
    const antes = this.cuenta;
    this.cuenta = { usuario: m.usuario, nombre: m.nombre, correo: m.correo, auth: true, hogar: null, yo: null, partidas: (m.partidas || [null, null, null]).map(p => (p && p.hogar ? { hogar: p.hogar, yo: p.yo, s: p.s || null } : null)) };
    this.vinculando = false;
    this.normalizarPartidas();
    this.guardarCuenta();
    this.ctx.sonido.arreglo();
    const activa = this.cuenta.partidas[HUECO];
    if (antes && antes.usuario !== m.usuario && this.ctx.codigoLocal() && (!activa || activa.hogar !== this.ctx.codigoLocal())) {
      this.ctx.olvidarCasa();
      return;
    }
    if (activa && this.ctx.codigoLocal() === activa.hogar) return this.entrarEnCasa(null);
    this.pintar('partidas');
  }

  async crearAuth(b) {
    const nombre = this.capa.querySelector('#in-nombre').value.trim();
    if (!nombre) return this.error('Pon tu nombre');
    this.ocupado(b, true);
    try {
      const m = await auth.rpc('crear_cuenta_auth', { p_nombre: nombre });
      if (!m || !m.ok) return this.error('No se pudo crear la cuenta');
      this.ctx.sonido.premio();
      await this.usarCuentaAuth(m);
    } catch (e) {
      this.error('No hay conexión. Prueba otra vez.');
    } finally {
      this.ocupado(b, false);
    }
  }

  vincularAntigua(b) {
    const usuario = this.capa.querySelector('#in-usuario').value.trim();
    const clave = this.capa.querySelector('#in-clave').value;
    if (!usuario || !clave) return this.error('Escribe tu usuario y contraseña');
    return this.juntar(usuario, clave, b);
  }

  async juntar(usuario, clave, b) {
    this.ocupado(b, true);
    try {
      const m = await auth.rpc('vincular_cuenta', { p_usuario: usuario, p_clave: clave });
      if (m && m.error === 'clave') {
        this.pintar('vincular');
        return this.error('Usuario o contraseña incorrectos');
      }
      if (m && m.error === 'otra') return this.error('Esa cuenta ya está unida a otro correo');
      if (!m || !m.ok) return this.error('No se pudo juntar. Prueba otra vez');
      this.ctx.ui.aviso('✅ ¡Listo! Ya puedes entrar con tu correo');
      await this.usarCuentaAuth(m);
    } catch (e) {
      this.error('No hay conexión. Prueba otra vez.');
    } finally {
      this.ocupado(b, false);
    }
  }

  guardarCuenta() {
    if (this.cuenta) localStorage.setItem(CLAVE_CUENTA, JSON.stringify(this.cuenta));
    else localStorage.removeItem(CLAVE_CUENTA);
  }

  mostrar() {
    this.capa.classList.remove('fuera');
    this.capa.style.display = 'flex';
    this.capa.innerHTML = `<div class="inicio-fondo">${escenaSvg()}</div><div class="esc-fondo"></div><div class="inicio-titulo">${'Our Place'.split('').map((l, i) => `<span style="animation-delay:${(0.1 + i * 0.06).toFixed(2)}s">${l === ' ' ? '&nbsp;' : l}</span>`).join('')}</div>
      <div class="escaparate"><div class="esc-lienzo"></div></div>
      <div class="ini-idioma" data-no-traducir><button data-l="es" class="${idioma() === 'es' ? 'activo' : ''}">ES</button><button data-l="en" class="${idioma() === 'en' ? 'activo' : ''}">EN</button></div><div class="inicio-panel"></div>`;
    this.pintar();
    this.montarEscaparate();
    this.capa.querySelectorAll('.ini-idioma button').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.l !== idioma()) ponerIdioma(b.dataset.l);
    }));
    setTimeout(() => this.pintar(this.vista), 0);
  }

  montarEscaparate() {
    if (this.escaparate) this.escaparate.destruir();
    this.escaparate = null;
    const ancla = this.capa.querySelector('.esc-lienzo');
    const fondo = this.capa.querySelector('.esc-fondo');
    try {
      this.escaparate = new Escaparate(fondo, ancla);
      this.capa.classList.add('cielo-3d');
    } catch (e) {
      this.capa.classList.remove('cielo-3d');
      return;
    }
    if (!this.alDesplazar) {
      this.alDesplazar = () => { if (this.escaparate) this.escaparate.medir(); };
      this.capa.addEventListener('scroll', this.alDesplazar, { passive: true });
    }
  }

  ocultar() {
    this.capa.classList.add('fuera');
    setTimeout(() => {
      this.capa.style.display = 'none';
      if (this.escaparate) this.escaparate.destruir();
      this.escaparate = null;
    }, 450);
  }

  cabecera(sub = '') {
    return sub ? `<div class="inicio-saludo">${sub}</div>` : '';
  }

  tarjetaCasa() {
    const r = this.ctx.resumen ? this.ctx.resumen() : null;
    if (!r) return '';
    return `<div class="ini-casa">
      <div class="ini-casa-cab"><span>${r.icono}</span><div><b>${escapar(r.casa)}</b><small>${escapar(r.nombres || r.nombreNivel)}</small></div></div>
      <div class="ini-stats-mini"><span>🪙<b>${r.monedas}</b></span><span>🔥<b>${r.racha}</b></span><span>🕯️<b>${r.acogedor}</b></span></div>
    </div>
`;
  }

  error(texto) {
    const el = this.capa.querySelector('.inicio-error');
    if (el) {
      el.textContent = texto;
      el.classList.remove('oculto');
    }
    this.ctx.sonido.error();
  }

  ocupado(b, si) {
    if (!b) return;
    b.disabled = si;
    b.classList.toggle('cargando', si);
  }

  pintar(vista = null) {
    this.vista = vista;
    const c = this.cuenta;
    if (!c && !vista) vista = 'bienvenida';
    if (c && !vista) vista = 'partidas';
    const hs = this.huecoSel ?? HUECO;
    const tipoSel = this.tipoSel || 'pareja';
    const panel = {
      bienvenida: `
        ${this.vinculando ? this.cabecera('Añade tu correo o Google') : ''}
        <div class="inicio-caja">
          ${this.botonGoogle()}
          <button class="${auth.googleDisponible() ? 'secundario' : 'primario grande latido'}" data-ir="correo">📧 ${auth.googleDisponible() ? 'Seguir con mi correo' : '¡Empezar con mi correo!'}</button>
          <p class="inicio-error oculto"></p>
          ${this.vinculando ? '<button class="enlace" data-ir="partidas">‹ Volver</button>' : '<button class="enlace ini-antigua" data-ir="entrar">Tenía una cuenta con nombre de usuario</button>'}
        </div>`,
      correo: `
        ${this.cabecera(this.vinculando ? 'Tu correo' : 'Entra con tu correo')}
        <div class="inicio-caja">
          <input id="in-correo" type="email" autocomplete="email" inputmode="email" placeholder="Tu correo" autocapitalize="off" value="${escapar(this.correoEscrito || '')}">
          <input id="in-clave" type="password" autocomplete="current-password" placeholder="Contraseña">
          <p class="inicio-error oculto"></p>
          <button class="primario" id="in-entrar-correo">Entrar</button>
          <button class="secundario" id="in-crear-correo">✨ Soy nuevo: crear cuenta</button>
          <button class="enlace" id="in-olvide">¿Has olvidado la contraseña?</button>
          <button class="enlace" data-ir="bienvenida">‹ Volver</button>
        </div>`,
      confirmar: `
        ${this.cabecera('Mira tu correo 📬')}
        <div class="inicio-caja">
          <p class="inicio-texto">Te hemos mandado un enlace a <b>${escapar(this.correoEscrito || '')}</b>. Ábrelo para confirmar tu cuenta y luego vuelve aquí y entra.</p>
          <button class="primario" data-ir="correo">Ya lo he confirmado</button>
        </div>`,
      nombre: `
        ${this.cabecera('¡Bienvenido! 👋')}
        <div class="inicio-caja">
          <input id="in-nombre" maxlength="14" placeholder="Tu nombre (el que verán los demás)" value="${escapar(this.nombreSugerido || '')}">
          <p class="inicio-error oculto"></p>
          <button class="primario" id="in-crear-auth">Empezar</button>
          <button class="enlace" data-ir="vincular">Ya tenía una cuenta con nombre de usuario</button>
          <button class="enlace" id="in-salir">Usar otra cuenta</button>
        </div>`,
      vincular: `
        ${this.cabecera('Tu cuenta antigua')}
        <div class="inicio-caja">
          <p class="inicio-texto">Escribe el usuario y la contraseña de antes. A partir de ahora entrarás con tu correo o Google.</p>
          <input id="in-usuario" autocomplete="username" placeholder="Usuario" autocapitalize="off">
          <input id="in-clave" type="password" autocomplete="current-password" placeholder="Contraseña">
          <p class="inicio-error oculto"></p>
          <button class="primario" id="in-vincular-cuenta">Juntar cuentas</button>
          <button class="enlace" data-ir="nombre">‹ Volver</button>
        </div>`,
      entrar: `
        ${this.cabecera('Cuenta antigua')}
        <div class="inicio-caja">
          <input id="in-usuario" autocomplete="username" placeholder="Usuario" autocapitalize="off">
          <input id="in-clave" type="password" autocomplete="current-password" placeholder="Contraseña">
          <p class="inicio-error oculto"></p>
          <button class="primario" id="in-entrar">Entrar</button>
          <button class="enlace" data-ir="bienvenida">‹ Volver</button>
        </div>`,
      crear: `
        ${this.cabecera('Crea tu cuenta')}
        <div class="inicio-caja">
          <input id="in-nombre" maxlength="14" placeholder="Tu nombre (el que verán los demás)">
          <input id="in-usuario" autocomplete="username" placeholder="Usuario (para entrar)" autocapitalize="off">
          <input id="in-clave" type="password" autocomplete="new-password" placeholder="Contraseña (mínimo 4)">
          <p class="inicio-error oculto"></p>
          <button class="primario" id="in-crear">Crear cuenta</button>
          <button class="enlace" data-ir="bienvenida">‹ Volver</button>
        </div>`,
      partidas: c ? `
        ${this.cabecera(`¡Hola, ${escapar(c.nombre)}!`)}
        ${this.vistaPartidas()}` : '',
      nueva: c ? `
        ${this.cabecera(`Partida ${hs + 1}`)}
        <div class="inicio-caja">
          <p class="inicio-texto">¿Con quién vas a jugar?</p>
          <div class="ini-tipos"><button class="ini-tipo${tipoSel === 'pareja' ? ' sel' : ''}" data-tipo="pareja">❤️<b>Pareja</b></button><button class="ini-tipo${tipoSel === 'amigos' ? ' sel' : ''}" data-tipo="amigos">🤝<b>Amigo</b></button></div>
          ${this.clave || (c && c.auth) ? '' : '<input id="in-clave" type="password" autocomplete="current-password" placeholder="Tu contraseña">'}
          ${hs === HUECO && this.ctx.codigoLocal() ? `<button class="primario" id="in-vincular">🔗 Seguir en vuestra casa (${this.ctx.codigoLocal()})</button>` : ''}
          <button class="primario" id="in-nueva">🏠 Crear casa nueva</button>
          <p class="inicio-texto">…o únete a la de otra persona con su código:</p>
          <div class="inicio-codigo"><input id="in-codigo" maxlength="6" placeholder="CÓDIGO"><button class="rosa" id="in-unirse">${tipoSel === 'amigos' ? '🤝' : '❤️'} Unirme</button></div>
          <p class="inicio-error oculto"></p>
          <button class="enlace" data-ir="partidas">‹ Volver</button>
        </div>` : '',
      'sin-casa': `
        ${this.cabecera(`¡Hola, ${escapar(c && c.nombre)}!`)}
        <div class="inicio-caja">
          <p class="inicio-texto">Cada cuenta tiene una sola casa. Cread una nueva o uníos a la de tu pareja con su código.</p>
          ${this.ctx.codigoLocal() ? `<button class="primario" id="in-vincular">🔗 Seguir en vuestra casa (${this.ctx.codigoLocal()})</button>` : ''}
          <button class="primario" id="in-nueva">🏠 Crear nuestra casa</button>
          <div class="inicio-codigo"><input id="in-codigo" maxlength="6" placeholder="CÓDIGO"><button class="rosa" id="in-unirse">❤️ Unirme</button></div>
          <p class="inicio-error oculto"></p>
          <button class="enlace" id="in-salir">Cerrar sesión</button>
        </div>`,
      'con-casa': `
        <div class="inicio-caja">
          ${this.tarjetaCasa()}
          <button class="primario grande latido" id="in-casa">▶ ¡A jugar!</button>
          <p class="inicio-error oculto"></p>
          <div class="ini-pie"><span>Código de la casa: <b>${escapar(c && c.hogar)}</b></span><button class="enlace" id="in-salir">Cerrar sesión</button></div>
          <button class="enlace ini-otra" id="in-otra">🏠 Empezar otra casa</button>
        </div>`
    }[vista];
    let destino = this.capa.querySelector('.inicio-panel');
    if (!destino) {
      this.mostrar();
      return;
    }
    destino.innerHTML = panel;
    this.capa.classList.toggle('con-casa', vista === 'con-casa' || vista === 'partidas');
    destino.classList.remove('entra');
    void destino.offsetWidth;
    destino.classList.add('entra');
    this.capa.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => { this.ctx.sonido.tocar(); this.pintar(b.dataset.ir); }));
    const $ = id => this.capa.querySelector(id);
    if ($('#in-entrar')) $('#in-entrar').addEventListener('click', e => this.entrar(e.currentTarget));
    if ($('#in-entrar-correo')) $('#in-entrar-correo').addEventListener('click', e => this.conCorreo(e.currentTarget, false));
    if ($('#in-crear-correo')) $('#in-crear-correo').addEventListener('click', e => this.conCorreo(e.currentTarget, true));
    if ($('#in-olvide')) $('#in-olvide').addEventListener('click', e => this.olvide(e.currentTarget));
    if ($('#in-google')) $('#in-google').addEventListener('click', e => this.conGoogleApp(e.currentTarget));
    if ($('#in-google-web')) auth.botonGoogleWeb($('#in-google-web'), r => this.trasAutenticar(r, null));
    if ($('#in-crear-auth')) $('#in-crear-auth').addEventListener('click', e => this.crearAuth(e.currentTarget));
    if ($('#in-vincular-cuenta')) $('#in-vincular-cuenta').addEventListener('click', e => this.vincularAntigua(e.currentTarget));
    if ($('#in-anadir-correo')) $('#in-anadir-correo').addEventListener('click', () => { this.ctx.sonido.tocar(); this.vinculando = true; this.pintar('bienvenida'); });
    if ($('#in-crear')) $('#in-crear').addEventListener('click', e => this.crear(e.currentTarget));
    if ($('#in-nueva')) $('#in-nueva').addEventListener('click', e => this.empezarPartida(e.currentTarget, null));
    if ($('#in-vincular')) $('#in-vincular').addEventListener('click', e => this.empezarPartida(e.currentTarget, this.ctx.codigoLocal()));
    if ($('#in-unirse')) $('#in-unirse').addEventListener('click', e => this.empezarPartida(e.currentTarget, $('#in-codigo').value.trim().toUpperCase()));
    this.capa.querySelectorAll('.ini-tipo').forEach(b => b.addEventListener('click', () => { this.ctx.sonido.tocar(); this.tipoSel = b.dataset.tipo; this.pintar('nueva'); }));
    this.capa.querySelectorAll('[data-hueco]').forEach(b => b.addEventListener('click', () => { this.ctx.sonido.tocar(); this.huecoSel = Number(b.dataset.hueco); this.tipoSel = 'pareja'; this.pintar('nueva'); }));
    this.capa.querySelectorAll('[data-ver]').forEach(b => b.addEventListener('click', () => { this.ctx.sonido.tocar(); this.huecoVer = Number(b.dataset.ver); this.pintar('partidas'); }));
    this.capa.querySelectorAll('[data-jugar]').forEach(b => b.addEventListener('click', e => this.jugarHueco(e.currentTarget, Number(b.dataset.jugar))));
    this.capa.querySelectorAll('[data-salir]').forEach(b => b.addEventListener('click', () => this.otraCasa(Number(b.dataset.salir))));
    if ($('#in-casa')) $('#in-casa').addEventListener('click', e => this.entrarEnCasa(e.currentTarget));
    if ($('#in-salir')) $('#in-salir').addEventListener('click', () => this.cerrarSesion());
    if ($('#in-otra')) $('#in-otra').addEventListener('click', () => this.otraCasa());
    this.capa.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const b = this.capa.querySelector('.inicio-caja .primario');
        if (b) b.click();
      }
    }));
  }

  async entrar(b) {
    const usuario = this.capa.querySelector('#in-usuario').value.trim();
    const clave = this.capa.querySelector('#in-clave').value;
    if (!usuario || !clave) return this.error('Escribe tu usuario y contraseña');
    this.ocupado(b, true);
    try {
      const r = await this.ctx.sync.rpc('entrar', { p_usuario: usuario, p_clave: clave });
      if (r.error) return this.error('Usuario o contraseña incorrectos');
      this.cuenta = { usuario: usuario.toLowerCase(), nombre: r.nombre, hogar: r.hogar, yo: r.yo, partidas: [r.hogar ? { hogar: r.hogar, yo: r.yo, s: r.s || null } : null, null, null] };
      this.clave = clave;
      await this.traerPartidas();
      this.normalizarPartidas();
      this.guardarCuenta();
      this.ctx.sonido.arreglo();
      const activa = this.cuenta.partidas[HUECO];
      if (activa && this.ctx.codigoLocal() === activa.hogar) return this.entrarEnCasa(null);
      this.pintar();
    } catch (e) {
      this.error('No hay conexión. Prueba otra vez.');
    } finally {
      this.ocupado(b, false);
    }
  }

  async crear(b) {
    const nombre = this.capa.querySelector('#in-nombre').value.trim();
    const usuario = this.capa.querySelector('#in-usuario').value.trim();
    const clave = this.capa.querySelector('#in-clave').value;
    if (!nombre) return this.error('Pon tu nombre');
    if (usuario.length < 3) return this.error('El usuario tiene que tener 3 letras o más');
    if (!/^[a-zA-Z0-9_.-]+$/.test(usuario)) return this.error('El usuario solo puede tener letras, números, punto y guiones');
    if (clave.length < 4) return this.error('La contraseña tiene que tener 4 caracteres o más');
    this.ocupado(b, true);
    try {
      const r = await this.ctx.sync.rpc('registrar_cuenta', { p_usuario: usuario, p_clave: clave, p_nombre: nombre });
      if (r.error === 'existe') return this.error('Ese usuario ya existe, elige otro');
      if (r.error) return this.error('No se pudo crear la cuenta');
      this.cuenta = { usuario: usuario.toLowerCase(), nombre, hogar: null, yo: null, partidas: [null, null, null] };
      this.clave = clave;
      this.guardarCuenta();
      this.ctx.sonido.premio();
      this.pintar();
    } catch (e) {
      this.error('No hay conexión. Prueba otra vez.');
    } finally {
      this.ocupado(b, false);
    }
  }

  async traerPartidas() {
    if (!this.cuenta || (!this.clave && !this.cuenta.auth)) return false;
    try {
      const r = this.cuenta.auth ? await auth.rpc('mi_cuenta') : await this.ctx.sync.rpc('listar_partidas', { p_usuario: this.cuenta.usuario, p_clave: this.clave });
      if (r && r.ok && Array.isArray(r.partidas) && r.partidas.length === 3) {
        this.cuenta.partidas = r.partidas.map(p => (p && p.hogar ? { hogar: p.hogar, yo: p.yo, s: p.s || null } : null));
        this.servidorPartidas = true;
        return true;
      }
    } catch (e) {
      this.servidorPartidas = false;
    }
    return false;
  }

  empezarPartida(b, codigo) {
    const hueco = this.huecoSel ?? HUECO;
    const campo = this.capa.querySelector('#in-clave');
    if (campo) {
      if (!campo.value) return this.error('Escribe tu contraseña');
      this.clave = campo.value;
    }
    if (codigo !== null && codigo.length !== 6) return this.error('El código tiene 6 letras');
    if (hueco !== HUECO) {
      try { sessionStorage.setItem('hogar-clave-tmp', this.clave); } catch (e) {}
      this.ctx.sonido.tocar();
      cambiarHueco(hueco, { tipo: 'nueva', codigo, rel: this.tipoSel || 'pareja' });
      return;
    }
    return this.asignar(b, codigo, hueco, this.tipoSel || 'pareja');
  }

  async asignar(b, codigo, hueco = HUECO, rel = 'pareja') {
    if (!this.clave && !this.cuenta.auth) {
      this.huecoSel = hueco;
      this.pintar('nueva');
      return this.error('Vuelve a escribir tu contraseña');
    }
    if (codigo !== null && codigo.length !== 6) return this.error('El código tiene 6 letras');
    this.ocupado(b, true);
    try {
      let datos = null;
      let nuevo = codigo;
      if (codigo === null) {
        const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        nuevo = Array.from({ length: 6 }, () => L[Math.floor(Math.random() * L.length)]).join('');
        if (this.ctx.ponerTipo) this.ctx.ponerTipo(rel);
        datos = this.ctx.instantanea(this.cuenta.nombre, 0);
      }
      let r;
      try {
        r = await this.rpcCuenta('asignar_partida', { p_usuario: this.cuenta.usuario, p_clave: this.clave, p_hueco: hueco, p_hogar: nuevo, p_datos: datos });
      } catch (e) {
        if (hueco !== 0 || !/PGRST202|Could not find/i.test(String(e.message))) throw e;
        r = await this.rpcCuenta('asignar_hogar', { p_usuario: this.cuenta.usuario, p_clave: this.clave, p_hogar: nuevo, p_datos: datos });
      }
      if (!r || typeof r !== 'object') return this.error('No se pudo, prueba otra vez');
      if (r.error === 'clave') { this.clave = null; return this.error(this.cuenta.auth ? 'Tu sesión ha caducado: cierra sesión y vuelve a entrar' : 'Contraseña incorrecta'); }
      if (r.error === 'llena') return this.error('Esa casa ya tiene a dos personas');
      if (r.error === 'no_existe') return this.error('No existe ninguna casa con ese código');
      if (r.error === 'ya_dentro') return this.error('Ya estás en esa casa en otra partida');
      if (r.error === 'vetado') return this.error('No puedes entrar en esa casa');
      if ((r.error && r.error !== 'ya_tiene') || !r.hogar) return this.error('No se pudo, prueba otra vez');
      this.cuenta.partidas[hueco] = { hogar: r.hogar, yo: r.yo, s: r.s || null };
      this.normalizarPartidas();
      this.guardarCuenta();
      this.ctx.sonido.premio();
      await this.entrarEnCasa(null, codigo === null);
    } catch (e) {
      if (/PGRST202|Could not find/i.test(String(e && e.message))) this.error('Las partidas 2 y 3 aún no están activadas en el servidor');
      else this.error('No hay conexión. Prueba otra vez.');
    } finally {
      this.ocupado(b, false);
    }
  }

  jugarHueco(b, i) {
    if (i === 3 && HUECO === 3) {
      this.ctx.sonido.premio();
      this.ocultar();
      return;
    }
    if (i === HUECO) return this.entrarEnCasa(b);
    this.ctx.sonido.tocar();
    cambiarHueco(i, { tipo: 'jugar' });
  }

  continuarAccion() {
    const a = this.accion;
    this.accion = null;
    if (!a || !this.cuenta) return;
    if (HUECO === 3) {
      setTimeout(() => this.ocultar(), 300);
      return;
    }
    if (a.tipo === 'jugar' && this.cuenta.hogar) {
      setTimeout(() => this.entrarEnCasa(this.capa.querySelector('.ini-jugar')), 300);
    } else if (a.tipo === 'nueva') {
      this.huecoSel = HUECO;
      this.tipoSel = a.rel || 'pareja';
      this.pintar('nueva');
      setTimeout(() => this.asignar(this.capa.querySelector(a.codigo ? '#in-unirse' : '#in-nueva'), a.codigo || null, HUECO, this.tipoSel), 400);
    }
  }

  async entrarEnCasa(b, recienCreada = false) {
    const c = this.cuenta;
    this.ocupado(b, true);
    try {
      if (!c.secreto && (c.auth || this.clave)) {
        await this.traerPartidas();
        this.normalizarPartidas();
        this.guardarCuenta();
      }
      if (!c.secreto && !c.auth && navigator.onLine !== false) {
        this.ocupado(b, false);
        return this.pedirClaveSecreto(b, recienCreada);
      }
      await this.ctx.conectar(c.hogar, c.yo, c.nombre, recienCreada, c.secreto);
      this.ctx.sonido.premio();
      this.ocultar();
    } catch (e) {
      if (this.ctx.codigoLocal() === c.hogar) {
        this.ctx.sonido.pop();
        this.ocultar();
        this.ctx.ui.aviso('Sin conexión: se sincronizará al volver internet', true);
      } else {
        this.pintar('partidas');
        this.error('No hay conexión para descargar la casa. Prueba otra vez.');
      }
    } finally {
      this.ocupado(b, false);
    }
  }

  olvidarPartidaActual() {
    if (!this.cuenta || !Array.isArray(this.cuenta.partidas)) return;
    this.cuenta.partidas[HUECO] = null;
    this.normalizarPartidas();
    this.guardarCuenta();
  }

  necesitaClave() {
    return !!this.cuenta && !this.cuenta.auth;
  }

  async gestionarOtro(accion, { vetar = false, clave = '' } = {}) {
    if (!this.cuenta) return { error: 'cuenta' };
    const hogar = this.ctx.sync.codigo;
    let r;
    try {
      r = accion === 'expulsar'
        ? await this.rpcCuenta('expulsar', { p_usuario: this.cuenta.usuario, p_clave: clave || this.clave || '', p_hogar: hogar, p_vetar: !!vetar })
        : await this.rpcCuenta('quitar_vetos', { p_usuario: this.cuenta.usuario, p_clave: clave || this.clave || '', p_hogar: hogar });
    } catch (e) {
      return { error: 'red' };
    }
    if (!r || r.error) return r || { error: 'red' };
    if (clave) this.clave = clave;
    if (r.s) {
      const p = this.cuenta.partidas[HUECO];
      if (p) p.s = r.s;
      this.normalizarPartidas();
      this.guardarCuenta();
      this.ctx.sync.ponerSecreto(r.s);
    }
    return r;
  }

  pedirClaveSecreto(b, recienCreada) {
    this.ctx.sonido.tocar();
    this.ctx.ui.dialogo({
      titulo: '🔒 Escribe tu contraseña',
      texto: 'Hemos reforzado la seguridad de las casas. Escribe tu contraseña una vez más para seguir jugando; solo hace falta esta vez.',
      html: '<input type="password" class="ini-clave-seg" placeholder="Tu contraseña" autocomplete="current-password"><p class="inicio-error ini-error-seg oculto"></p>',
      botones: [
        { texto: 'Ahora no', tipo: 'secundario' },
        {
          texto: 'Entrar', tipo: 'primario', mantener: true, accion: async caja => {
            const clave = caja.querySelector('.ini-clave-seg').value;
            const err = caja.querySelector('.ini-error-seg');
            const fallo = t => { err.textContent = t; err.classList.remove('oculto'); this.ctx.sonido.error(); };
            if (!clave) return fallo('Escribe tu contraseña');
            let r;
            try {
              r = await this.ctx.sync.rpc('listar_partidas', { p_usuario: this.cuenta.usuario, p_clave: clave });
            } catch (e) {
              return fallo('No hay conexión. Prueba otra vez.');
            }
            if (!r || r.error === 'clave') return fallo('Contraseña incorrecta');
            if (!r.ok || !Array.isArray(r.partidas)) return fallo('No se pudo, prueba otra vez');
            this.clave = clave;
            this.cuenta.partidas = r.partidas.map(p => (p && p.hogar ? { hogar: p.hogar, yo: p.yo, s: p.s || null } : null));
            this.normalizarPartidas();
            this.guardarCuenta();
            if (this.ctx.ui.cerrarDialogoActual) this.ctx.ui.cerrarDialogoActual();
            if (!this.cuenta.secreto) return this.pintar('partidas');
            this.entrarEnCasa(b, recienCreada);
          }
        }
      ]
    });
    setTimeout(() => { const i = document.querySelector('.ini-clave-seg'); if (i) i.focus(); }, 250);
  }

  otraCasa(hueco = HUECO) {
    this.ctx.sonido.tocar();
    this.ctx.ui.dialogo({
      titulo: `¿Salir de la partida ${hueco + 1}?`,
      texto: 'Sales de esta casa y el hueco queda libre para empezar otra. Si no queda nadie más en esa casa, se borra para siempre.',
      html: `${this.cuenta.auth ? '' : '<input type="password" class="ini-clave-otra" placeholder="Tu contraseña" autocomplete="current-password">'}<p class="inicio-error ini-error-otra oculto"></p>`,
      botones: [
        { texto: 'Cancelar', tipo: 'secundario' },
        {
          texto: 'Salir y empezar de cero', tipo: 'rosa', mantener: true, accion: async caja => {
            const campo = caja.querySelector('.ini-clave-otra');
            const clave = campo ? campo.value : '';
            const err = caja.querySelector('.ini-error-otra');
            const fallo = t => { err.textContent = t; err.classList.remove('oculto'); this.ctx.sonido.error(); };
            if (!this.cuenta.auth && !clave) return fallo('Escribe tu contraseña');
            try {
              let r;
              try {
                r = await this.rpcCuenta('salir_partida', { p_usuario: this.cuenta.usuario, p_clave: clave, p_hueco: hueco });
              } catch (e) {
                if (hueco !== 0) throw e;
                r = await this.rpcCuenta('salir_hogar', { p_usuario: this.cuenta.usuario, p_clave: clave });
              }
              if (r.error === 'clave') return fallo(this.cuenta.auth ? 'Tu sesión ha caducado: vuelve a entrar' : 'Contraseña incorrecta');
              if (r.error) return fallo('No se pudo, prueba otra vez');
            } catch (e) {
              return fallo('No hay conexión. Prueba otra vez.');
            }
            this.cuenta.partidas[hueco] = null;
            this.normalizarPartidas();
            this.guardarCuenta();
            try { sessionStorage.setItem('hogar-clave-tmp', clave); } catch (e) {}
            if (hueco === HUECO) this.ctx.olvidarCasa();
            else {
              borrarHueco(hueco);
              this.ctx.ui.cerrarDialogoActual && this.ctx.ui.cerrarDialogoActual();
              this.pintar('partidas');
            }
          }
        }
      ]
    });
    if (!this.cuenta.auth) setTimeout(() => { const i = document.querySelector('.ini-clave-otra'); if (i) i.focus(); }, 250);
  }

  borrarCuenta() {
    if (!this.cuenta) return;
    this.ctx.sonido.tocar();
    this.ctx.ui.dialogo({
      titulo: '🗑️ ¿Borrar tu cuenta?',
      texto: 'Se borra tu cuenta y sales de todas tus casas. Las casas en las que no quede nadie se borran para siempre, con sus fotos y mensajes. No se puede deshacer.',
      html: `${this.cuenta.auth ? '' : '<input type="password" class="ini-clave-borrar" placeholder="Tu contraseña" autocomplete="current-password">'}<p class="inicio-error ini-error-borrar oculto"></p>`,
      botones: [
        { texto: 'Cancelar', tipo: 'secundario' },
        {
          texto: 'Borrar para siempre', tipo: 'rosa', mantener: true, accion: async caja => {
            const campo = caja.querySelector('.ini-clave-borrar');
            const clave = campo ? campo.value : '';
            const err = caja.querySelector('.ini-error-borrar');
            const fallo = t => { err.textContent = t; err.classList.remove('oculto'); this.ctx.sonido.error(); };
            if (!this.cuenta.auth && !clave) return fallo('Escribe tu contraseña');
            let r;
            try {
              r = await this.rpcCuenta('borrar_cuenta', { p_usuario: this.cuenta.usuario, p_clave: clave });
            } catch (e) {
              return fallo('No se pudo conectar. Prueba otra vez.');
            }
            if (r && r.error === 'clave') return fallo(this.cuenta.auth ? 'Tu sesión ha caducado: vuelve a entrar' : 'Contraseña incorrecta');
            if (!r || !r.ok) return fallo('No se pudo, prueba otra vez');
            this.cuenta = null;
            this.clave = null;
            this.guardarCuenta();
            await auth.salir();
            this.ctx.cerrarSesion();
          }
        }
      ]
    });
    if (!this.cuenta.auth) setTimeout(() => { const i = document.querySelector('.ini-clave-borrar'); if (i) i.focus(); }, 250);
  }

  cerrarSesion() {
    this.ctx.ui.dialogo({
      titulo: '¿Cerrar sesión?',
      texto: 'La casa está guardada en vuestra cuenta. Al cerrar sesión se borra de este móvil hasta que vuelvas a entrar.',
      botones: [
        { texto: 'Cancelar', tipo: 'secundario' },
        {
          texto: 'Cerrar sesión', tipo: 'rosa', accion: async () => {
            this.cuenta = null;
            this.clave = null;
            this.guardarCuenta();
            await auth.salir();
            this.ctx.cerrarSesion();
          }
        }
      ]
    });
  }
}
