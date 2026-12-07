const TAREAS = [
  { id: 'limpiar', ev: 'limpiar', meta: 3, icono: '🧽', texto: 'Limpiar 3 manchas de la casa' },
  { id: 'trabajar', ev: 'trabajar', meta: 1, icono: '💼', texto: 'Ir a trabajar una vez' },
  { id: 'encargo', ev: 'encargo', meta: 1, icono: '🤝', texto: 'Hacer un favor a un vecino' },
  { id: 'regar', ev: 'regar', meta: 1, icono: '💧', texto: 'Regar las plantas' },
  { id: 'cocinar', ev: 'cocinar', meta: 1, icono: '🍳', texto: 'Cocinar algo' },
  { id: 'comer', ev: 'comer', meta: 1, icono: '🍖', texto: 'Dar de comer a las mascotas' }
];

const PUNTOS = { trabajar: 10, encargo: 12, limpiar: 2, 'limpiar-caca': 2, regar: 3, cocinar: 5, comer: 3, pasear: 4, averia: 6, obra: 5, reformar: 4, tender: 3, reciclar: 2 };
const PUNTOS_TAREA = 15;
const PUNTOS_RETO = 20;
const PREMIO_TAREA = 30;
const PREMIO_ORDEN = 20;
const PREMIO_SEMANA = 50;

const DETALLE = [
  ['trabajar', '💼', 'trabajo', 'trabajos'],
  ['encargo', '🤝', 'favor', 'favores'],
  ['limpiar', '🧽', 'limpieza', 'limpiezas'],
  ['tarea', '📋', 'tarea', 'tareas'],
  ['reto', '🕹️', 'reto ganado', 'retos ganados']
];

const PRENDAS = [
  '🏅 Solo por el honor',
  '🍽️ Quien pierda friega los platos',
  '🍕 Quien pierda invita a cenar',
  '🎬 Quien gane elige la peli',
  '☕ Quien pierda prepara el desayuno'
];

function hoy(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function numDia(d = new Date()) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function semana(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dia = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dia);
  const inicio = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return `${t.getUTCFullYear()}-S${String(Math.ceil(((t - inicio) / 86400000 + 1) / 7)).padStart(2, '0')}`;
}

function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function esc(t) {
  return String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const escapar = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export class Juntos {
  constructor(ctx) {
    this.ctx = ctx;
  }

  get estado() {
    return this.ctx.estado;
  }

  enPareja() {
    const s = this.ctx.sync;
    return !!(s && s.activo);
  }

  otroDentro() {
    const otro = 1 - this.yo();
    if (this.estado[`entro${otro}`]) return true;
    const d = this.estado[`equipo${otro}`];
    return !!(d && (d.dia || d.pts || d.reto || d.resp));
  }

  yo() {
    const s = this.ctx.sync;
    return s && s.activo ? s.yo : 0;
  }

  nombre(i) {
    return this.ctx.nombre(i);
  }

  datos(i) {
    const k = `equipo${i}`;
    if (!this.estado[k] || typeof this.estado[k] !== 'object') this.estado[k] = {};
    return this.estado[k];
  }

  mio() {
    const d = this.datos(this.yo());
    const dia = hoy();
    const sem = semana();
    if (d.dia !== dia) {
      d.dia = dia;
      d.prog = 0;
      d.hecha = false;
      d.orden = false;
    }
    if (d.semana !== sem) {
      if (d.semana) d.ant = { semana: d.semana, pts: d.pts || 0 };
      d.semana = sem;
      d.pts = 0;
      d.det = {};
    }
    if (!d.det) d.det = {};
    if (!d.cobrados) d.cobrados = [];
    return d;
  }

  otro() {
    if (!this.enPareja()) return null;
    return this.datos(1 - this.yo());
  }

  tareasDeHoy() {
    const disp = TAREAS.filter(t => this.ctx.puede(t.ev));
    const lista = disp.length >= 2 ? disp : TAREAS.slice(0, 3);
    const r = azar(numDia() * 7919 + 17);
    const a = lista[Math.floor(r() * lista.length)];
    const resto = lista.filter(t => t !== a);
    const b = resto[Math.floor(r() * resto.length)];
    return [a, b];
  }

  tareaDe(i) {
    const [a, b] = this.tareasDeHoy();
    return i === numDia() % 2 ? a : b;
  }

  sumar(d, clave, pts, n = 1) {
    d.pts = (d.pts || 0) + pts;
    d.det[clave] = (d.det[clave] || 0) + n;
  }

  evento(ev, n = 1) {
    const d = this.mio();
    if (PUNTOS[ev]) this.sumar(d, ev, PUNTOS[ev] * n, n);
    const t = this.tareaDe(this.yo());
    if (!d.hecha && t.ev === ev) {
      d.prog = Math.min(t.meta, (d.prog || 0) + n);
      if (d.prog >= t.meta) this.completarTarea(d, t);
    }
  }

  completarTarea(d, t) {
    d.hecha = true;
    this.sumar(d, 'tarea', PUNTOS_TAREA);
    setTimeout(() => {
      this.ctx.ui.aviso(`📋 ¡Tarea de hoy hecha! ${t.icono} ${t.texto}`);
      this.ctx.ganar(PREMIO_TAREA, '📋', 'Tarea de hoy');
      const o = this.otro();
      if (o && o.dia === hoy() && o.hecha && !d.orden) {
        d.orden = true;
        setTimeout(() => {
          this.ctx.ui.aviso('🏡 ¡Casa en orden! Los dos habéis hecho vuestra tarea');
          this.ctx.ganar(PREMIO_ORDEN, '🏡', 'Casa en orden');
        }, 1600);
      }
      this.ctx.avisarPareja('tarea', `📋 Ha hecho su tarea de hoy: ${t.icono} ${t.texto}`);
    }, 700);
  }

  retoRecibido() {
    const o = this.otro();
    if (!o || !o.reto || typeof o.reto.p !== 'number') return null;
    const d = this.mio();
    if (d.resp && d.resp.id === o.reto.id) return null;
    if (Date.now() - o.reto.t > 3 * 86400000) return null;
    return o.reto;
  }

  resultadoMio() {
    const d = this.mio();
    const o = this.otro();
    if (!d.reto || typeof d.reto.p !== 'number' || !o || !o.resp || o.resp.id !== d.reto.id) return null;
    return { mio: d.reto.p, suyo: o.resp.p, prenda: d.reto.prenda };
  }

  cobrarResultado() {
    const r = this.resultadoMio();
    if (!r) return;
    const d = this.mio();
    if (d.cobrados.includes(d.reto.id)) return;
    d.cobrados.push(d.reto.id);
    d.cobrados = d.cobrados.slice(-20);
    if (r.mio > r.suyo) this.sumar(d, 'reto', PUNTOS_RETO);
    this.ctx.guardar();
  }

  premioSemana() {
    const d = this.mio();
    const o = this.otro();
    if (!d.ant || d.premio === d.ant.semana) return null;
    let suyos = 0;
    if (o) {
      if (o.ant && o.ant.semana === d.ant.semana) suyos = o.ant.pts || 0;
      else if (o.semana === d.ant.semana) suyos = o.pts || 0;
    }
    return { semana: d.ant.semana, mios: d.ant.pts || 0, suyos, gano: (d.ant.pts || 0) > suyos };
  }

  pendiente() {
    if (!this.otroDentro()) return false;
    const d = this.mio();
    const p = this.premioSemana();
    return !d.hecha || !!this.retoRecibido() || !!(p && p.gano) || !!(this.resultadoMio() && !d.cobrados.includes(d.reto.id));
  }

  resumenMenu() {
    if (!this.otroDentro()) return `Cuando entre ${this.nombre(1 - this.yo())}: tareas, retos y marcador`;
    const d = this.mio();
    if (this.retoRecibido()) return `🕹️ ${this.nombre(1 - this.yo())} te ha retado`;
    if (!d.hecha) {
      const t = this.tareaDe(this.yo());
      return `Te toca: ${t.icono} ${t.texto}`;
    }
    return 'Tareas, retos y marcador de la semana';
  }

  tarjetaTarea(i, d) {
    const t = this.tareaDe(i);
    const esHoy = d && d.dia === hoy();
    const prog = esHoy ? d.prog || 0 : 0;
    const hecha = esHoy && d.hecha;
    const yo = i === this.yo();
    return `<div class="jt-tarea${hecha ? ' hecha' : ''}${yo ? ' mia' : ''}">
      <div class="jt-quien">${yo ? 'Te toca a ti' : `Le toca a ${esc(this.nombre(i))}`}</div>
      <div class="jt-que"><span>${t.icono}</span><b>${esc(t.texto)}</b></div>
      <div class="jt-barra"><i style="width:${Math.round(prog / t.meta * 100)}%"></i></div>
      <small>${hecha ? '✅ Hecha' : `${prog}/${t.meta}`}</small>
    </div>`;
  }

  htmlTareas() {
    const yo = this.yo();
    const d = this.mio();
    const o = this.otro();
    return `<h4 class="gen-sub">📋 Tareas de hoy</h4>
      <div class="jt-tareas">${this.tarjetaTarea(yo, d)}${o ? this.tarjetaTarea(1 - yo, o) : ''}</div>
      <p class="jt-nota">${o ? `Cada tarea da 🪙 ${PREMIO_TAREA} y, si los dos hacéis la vuestra, 🪙 ${PREMIO_ORDEN} más. Mañana os toca otra cosa.` : `Hacerla da 🪙 ${PREMIO_TAREA}. Mañana toca otra cosa.`}</p>`;
  }

  htmlRetos() {
    if (!this.enPareja()) return `<h4 class="gen-sub">🕹️ Retos</h4><p class="jt-nota">Cuando juguéis los dos en la misma casa podréis retaros a la arcade.</p>`;
    const otro = esc(this.nombre(1 - this.yo()));
    const d = this.mio();
    const recibido = this.retoRecibido();
    let html = '<h4 class="gen-sub">🕹️ Retos</h4>';
    if (recibido) {
      html += `<div class="jt-reto nuevo"><b>${otro} te ha retado a NEON RUN</b><p>Ha hecho <strong>${recibido.p}</strong> puntos. Tienes un solo intento para superarlo.</p><p class="jt-prenda">${esc(recibido.prenda)}</p><button class="primario" id="jt-aceptar">🕹️ Aceptar el reto</button></div>`;
    }
    const o = this.otro();
    if (!recibido && o && o.reto && d.resp && d.resp.id === o.reto.id && Date.now() - o.reto.t < 3 * 86400000) {
      const mio = d.resp.p, suyo = o.reto.p;
      const txt = mio > suyo ? `🏆 ¡Has superado el reto de ${otro}!` : mio < suyo ? `😅 No has podido con el reto de ${otro}` : '🤝 ¡Empate!';
      html += `<div class="jt-reto"><b>${txt}</b><p>Tú ${mio} · ${otro} ${suyo}</p><p class="jt-prenda">${esc(o.reto.prenda)}</p></div>`;
    }
    const res = this.resultadoMio();
    if (res) {
      const txt = res.mio > res.suyo ? `🏆 ¡Le has ganado a ${otro}!` : res.mio < res.suyo ? `😅 ${otro} te ha ganado` : '🤝 ¡Empate!';
      html += `<div class="jt-reto"><b>${txt}</b><p>Tú ${res.mio} · ${otro} ${res.suyo}</p><p class="jt-prenda">${esc(res.prenda)}</p><button class="secundario" id="jt-nuevo">🕹️ Retar otra vez</button></div>`;
    } else if (d.reto && typeof d.reto.p === 'number' && Date.now() - d.reto.t < 3 * 86400000) {
      html += `<div class="jt-reto"><b>Esperando a ${otro}…</b><p>Le has retado con <strong>${d.reto.p}</strong> puntos.</p><p class="jt-prenda">${esc(d.reto.prenda)}</p><button class="enlace" id="jt-nuevo">Cancelar y hacer otro reto</button></div>`;
    } else if (!recibido) {
      html += `<div class="jt-reto"><p>Juega una partida a NEON RUN y ${otro} tendrá que superar tu puntuación con un solo intento.</p>
        <div class="jt-prendas">${PRENDAS.map((p, i) => `<button class="jt-pr${i === 0 ? ' sel' : ''}" data-p="${esc(p)}">${esc(p)}</button>`).join('')}<input id="jt-otra" maxlength="50" placeholder="✍️ O escribe vuestra apuesta…"></div>
        <button class="primario" id="jt-retar">🕹️ Retar a ${otro}</button></div>`;
    }
    return html;
  }

  htmlMarcador() {
    const yo = this.yo();
    const d = this.mio();
    const o = this.otro();
    const filas = [{ i: yo, d }];
    if (o) {
      const vale = o.semana === d.semana;
      filas.push({ i: 1 - yo, d: vale ? o : { pts: 0, det: {}, copas: o.copas } });
    }
    const max = Math.max(...filas.map(f => f.d.pts || 0));
    const lider = filas.filter(f => (f.d.pts || 0) === max).length === 1 && max > 0;
    const premio = this.premioSemana();
    let extra = '';
    if (premio && o) {
      extra = premio.gano
        ? `<div class="jt-premio"><b>👑 ¡Ganaste la semana pasada!</b><p>${premio.mios} a ${premio.suyos}</p><button class="primario" id="jt-copa">🏆 Recoger la copa y 🪙 ${PREMIO_SEMANA}</button></div>`
        : premio.mios < premio.suyos ? `<p class="jt-nota">La semana pasada ganó ${esc(this.nombre(1 - yo))} (${premio.suyos} a ${premio.mios}). ¡A por la revancha!</p>` : '';
    }
    return `<h4 class="gen-sub">🏆 Marcador de la semana</h4>
      ${extra}
      <div class="jt-marcador">${filas.map(f => `<div class="jt-col${lider && (f.d.pts || 0) === max ? ' lider' : ''}">
        <div class="jt-nombre">${lider && (f.d.pts || 0) === max ? '👑 ' : ''}${esc(f.i === yo ? (this.nombre(f.i) === 'Tú' ? 'Tú' : `${this.nombre(f.i)} (tú)`) : this.nombre(f.i))}</div>
        <div class="jt-pts">${f.d.pts || 0}<small> pts</small></div>
        <ul>${DETALLE.map(([k, ic, uno, varios]) => { const n = (f.d.det || {})[k] || 0; return `<li>${ic} ${n} ${n === 1 ? uno : varios}</li>`; }).join('')}</ul>
        <div class="jt-copas">🏆 ${f.d.copas || 0} ${f.d.copas === 1 ? 'semana ganada' : 'semanas ganadas'}</div>
      </div>`).join('')}</div>
      <p class="jt-nota">Suman puntos los trabajos, los favores, limpiar, regar, cocinar, las tareas y los retos ganados. El lunes empieza otra semana.</p>`;
  }

  abrir(atras = null) {
    this.atras = atras;
    this.cobrarResultado();
    if (!this.otroDentro()) {
      const nombre = escapar(this.nombre(1 - this.yo()));
      const cuerpo = this.ctx.ui.abrirGen('🤝 Juntos', `<div class="juntos"><div class="jt-espera"><span>🤝</span><b>Esto es para jugar entre los dos</b><p>En cuanto ${nombre === 'Tu pareja' ? 'tu pareja entre' : `${nombre} entre`} en la casa con el código, aquí os iréis turnando las tareas del día, os podréis retar a NEON RUN apostando algo y tendréis un marcador semanal con copa para el ganador.</p><p class="jt-codigo">Pasadle el código de la casa desde <b>Ajustes → 💑 Casa compartida</b>.</p></div></div>`, atras);
      return cuerpo;
    }
    const cuerpo = this.ctx.ui.abrirGen('🤝 Juntos', `<div class="juntos">${this.htmlTareas()}${this.htmlRetos()}${this.htmlMarcador()}</div>`, atras);
    let prenda = PRENDAS[0];
    cuerpo.querySelectorAll('.jt-pr').forEach(b => b.addEventListener('click', () => {
      cuerpo.querySelectorAll('.jt-pr').forEach(x => x.classList.toggle('sel', x === b));
      prenda = b.dataset.p;
      const i = cuerpo.querySelector('#jt-otra');
      if (i) i.value = '';
    }));
    const otra = cuerpo.querySelector('#jt-otra');
    if (otra) otra.addEventListener('input', () => cuerpo.querySelectorAll('.jt-pr').forEach(x => x.classList.toggle('sel', !otra.value.trim() && x.dataset.p === prenda)));
    const retar = cuerpo.querySelector('#jt-retar');
    if (retar) retar.addEventListener('click', () => this.retar(otra && otra.value.trim() ? `✍️ ${otra.value.trim()}` : prenda));
    const aceptar = cuerpo.querySelector('#jt-aceptar');
    if (aceptar) aceptar.addEventListener('click', () => this.aceptar());
    const nuevo = cuerpo.querySelector('#jt-nuevo');
    if (nuevo) nuevo.addEventListener('click', () => {
      this.mio().reto = null;
      this.ctx.guardar();
      this.abrir(this.atras);
    });
    const copa = cuerpo.querySelector('#jt-copa');
    if (copa) copa.addEventListener('click', () => {
      const p = this.premioSemana();
      if (!p || !p.gano) return;
      const d = this.mio();
      d.premio = p.semana;
      d.copas = (d.copas || 0) + 1;
      this.ctx.ganar(PREMIO_SEMANA, '🏆', 'Copa de la semana');
      this.ctx.avisarPareja('copa', `👑 Ha ganado el marcador de la semana (${p.mios} a ${p.suyos})`);
      this.abrir(this.atras);
    });
  }

  jugar(reto) {
    this.ctx.ui.cerrarHojas();
    setTimeout(() => this.ctx.arcade.abrir(reto), 250);
  }

  retar(prenda) {
    const id = Date.now();
    this.jugar({
      duelo: true,
      nombre: this.nombre(1 - this.yo()),
      alTerminar: p => {
        this.mio().reto = { id, prenda, p, t: Date.now() };
        this.ctx.guardar();
        this.ctx.avisarPareja('reto', `🕹️ Te ha retado a NEON RUN con ${p} puntos. ${prenda}`);
        if (this.ctx.ui && this.ctx.ui.aviso) setTimeout(() => this.ctx.ui.aviso(`🕹️ Reto enviado: ${this.nombre(1 - this.yo())} tiene que superar ${p} puntos`), 400);
      }
    });
  }

  aceptar() {
    const r = this.retoRecibido();
    if (!r) return;
    this.jugar({
      duelo: true,
      nombre: this.nombre(1 - this.yo()),
      record: r.p,
      alTerminar: p => {
        const d = this.mio();
        d.resp = { id: r.id, p };
        if (p > r.p) this.sumar(d, 'reto', PUNTOS_RETO);
        this.ctx.guardar();
        const txt = p > r.p ? `🏆 Te ha ganado el reto: ${p} a ${r.p}` : p < r.p ? `😅 Ha perdido tu reto: ${p} a ${r.p}. ¡Ganas tú!` : `🤝 Empate en el reto: ${p} a ${r.p}`;
        this.ctx.avisarPareja('reto', txt);
        if (this.ctx.ui && this.ctx.ui.aviso) setTimeout(() => this.ctx.ui.aviso(p > r.p ? `🏆 ¡Has ganado el reto! ${p} a ${r.p}` : p < r.p ? `😅 Has perdido el reto: ${p} a ${r.p}. ${r.prenda}` : `🤝 Empate: ${p} a ${r.p}`), 400);
      }
    });
  }
}
