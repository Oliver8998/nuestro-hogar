import { paga } from './balance.js';
import { TIEMPO, VELOCIDAD } from './favores2.js';
import { TRABAJOS2 } from './trabajos2.js';
import { TRABAJOS3 } from './juegos3.js';
import { jugarPizza, jugarBarista, jugarFlorista, jugarAlmacen, jugarFachada, jugarCajero, jugarBurger, jugarDJ, jugarJardinero, jugarTaxi, jugarFotografo, jugarPastelero, jugarBiblioteca, jugarFontanero } from './trabajos4.js';
const DIA = 86400000;
const TURNOS = 5;

function barajar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function azar(n) {
  return Math.floor(Math.random() * n);
}

function hash(t) {
  let x = 2166136261;
  for (const c of t) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0;
  return x;
}

function cronometro(j, seg, alFin, alTick) {
  seg *= TIEMPO;
  const ini = performance.now();
  let vivo = true;
  const id = setInterval(() => {
    if (!vivo) return;
    const t = (performance.now() - ini) / 1000;
    j.tiempo(Math.max(0, 1 - t / seg));
    if (alTick) alTick(t);
    if (t >= seg) {
      vivo = false;
      clearInterval(id);
      alFin();
    }
  }, 100);
  const parar = () => {
    vivo = false;
    clearInterval(id);
  };
  const previo = j.alTerminar;
  j.alTerminar = () => {
    parar();
    if (previo) previo();
  };
  return parar;
}

function bucle(j, fn) {
  let vivo = true;
  let ultimo = performance.now();
  const paso = t => {
    if (!vivo) return;
    const dt = Math.min(0.05, (t - ultimo) / 1000) * VELOCIDAD;
    ultimo = t;
    if (fn(dt) === false) return;
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
  const parar = () => { vivo = false; };
  const previo = j.alTerminar;
  j.alTerminar = () => {
    parar();
    if (previo) previo();
  };
  return parar;
}

function marcador(j, texto) {
  const el = j.cuerpo.querySelector('.tb-marcador');
  if (el) el.innerHTML = texto;
}

const euros = c => `${(c / 100).toFixed(2).replace('.', ',')} €`;

export const TRABAJOS = [
  {
    id: 'pizza', icono: '🍕', nombre: 'Repartidor de pizzas', texto: 'Llevad cada pizza al portal correcto antes de que se enfríe', pago: 110,
    jugar: (j, s) => jugarPizza(j, s)
  },
  {
    id: 'barista', icono: '☕', nombre: 'Barista', texto: 'Preparad los cafés tal y como los piden los clientes', pago: 120,
    jugar: (j, s) => jugarBarista(j, s)
  },
  {
    id: 'florista', icono: '💐', nombre: 'Floristería', texto: 'Montad los ramos exactamente como los encargan', pago: 110,
    jugar: (j, s) => jugarFlorista(j, s)
  },
  {
    id: 'almacen', icono: '📦', nombre: 'Mozo de almacén', texto: 'Clasificad los paquetes de la cinta según su destino', pago: 100,
    jugar: (j, s) => jugarAlmacen(j, s)
  },
  {
    id: 'fachada', icono: '🖌️', nombre: 'Pintor de fachadas', texto: 'Pintad toda la pared con el rodillo sin manchar las ventanas', pago: 120,
    jugar: (j, s) => jugarFachada(j, s)
  },
  {
    id: 'cajero', icono: '🛒', nombre: 'Cajero del súper', texto: 'Devolved el cambio exacto a cada cliente', pago: 130,
    jugar: (j, s) => jugarCajero(j, s)
  },
  {
    id: 'hamburguesa', icono: '🍔', nombre: 'Hamburguesería', texto: 'Apilad los ingredientes bien centrados para montar hamburguesas', pago: 120,
    jugar: (j, s) => jugarBurger(j, s)
  },
  {
    id: 'dj', icono: '🎧', nombre: 'DJ en una boda', texto: 'Tocad las notas al ritmo para que la gente no pare de bailar', pago: 130,
    jugar: (j, s) => jugarDJ(j, s)
  },
  {
    id: 'jardinero', icono: '🌿', nombre: 'Jardinero', texto: 'Quitad las malas hierbas y los caracoles sin tocar las flores', pago: 100,
    jugar: (j, s) => jugarJardinero(j, s)
  },
  {
    id: 'taxi', icono: '🚕', nombre: 'Taxista', texto: 'Recoged pasajeros esquivando el tráfico', pago: 120,
    jugar: (j, s) => jugarTaxi(j, s)
  },
  {
    id: 'fotografo', icono: '📸', nombre: 'Fotógrafo de naturaleza', texto: 'Haced fotos a los animales justo en el centro del visor', pago: 120,
    jugar: (j, s) => jugarFotografo(j, s)
  },
  {
    id: 'pastelero', icono: '🧁', nombre: 'Pastelería', texto: 'Repetid la decoración de la tarta en el mismo orden', pago: 120,
    jugar: (j, s) => jugarPastelero(j, s)
  },
  {
    id: 'biblioteca', icono: '📚', nombre: 'Biblioteca', texto: 'Colocad los libros devueltos en la estantería, en orden', pago: 110,
    jugar: (j, s) => jugarBiblioteca(j, s)
  },
  {
    id: 'fontanero', icono: '🔧', nombre: 'Fontanería', texto: 'Girad las tuberías para que el agua llegue al grifo antes de que salga', pago: 140,
    jugar: (j, s) => jugarFontanero(j, s)
  }
];

TRABAJOS.push(...TRABAJOS2, ...TRABAJOS3);
for (const t of TRABAJOS) t.pago = Math.round(t.pago * 1.2);

export class Trabajos {
  constructor(ctx) {
    this.ctx = ctx;
  }

  get estado() {
    return this.ctx.estado;
  }

  delDia(fecha = new Date()) {
    const dia = d => hash(`trabajo-${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`) % TRABAJOS.length;
    let i = dia(fecha);
    const ayer = new Date(fecha.getTime() - DIA);
    if (i === dia(ayer)) i = (i + 1) % TRABAJOS.length;
    const forzado = new URLSearchParams(location.search).get('trabajo');
    if (forzado && TRABAJOS.some(t => t.id === forzado)) return TRABAJOS.find(t => t.id === forzado);
    return TRABAJOS[i];
  }

  ofertasDia(fecha = new Date()) {
    const base = this.delDia(fecha);
    const r = hash(`ofertas-${fecha.getFullYear()}-${fecha.getMonth()}-${fecha.getDate()}`);
    const lista = [base];
    let k = 0;
    while (lista.length < TURNOS && k < 50) {
      const t = TRABAJOS[(r + k * 7 + 3) % TRABAJOS.length];
      if (!lista.includes(t)) lista.push(t);
      k++;
    }
    return lista;
  }

  datos() {
    const hoy = new Date().toDateString();
    if (!this.estado.trabajos) this.estado.trabajos = { dia: hoy, turnos: 0, mejor: {}, hechos: [] };
    const d = this.estado.trabajos;
    if (d.dia !== hoy) {
      d.dia = hoy;
      d.turnos = 0;
      d.hoy = [];
    }
    if (!d.hoy) d.hoy = [];
    if (!d.mejor) d.mejor = {};
    if (!d.hechos) d.hechos = [];
    return d;
  }

  turnosHoy() {
    return this.datos().turnos;
  }

  pendientesHoy() {
    return Math.max(0, TURNOS - this.datos().hoy.length);
  }

  chip() {
    const d = this.datos();
    const t = this.delDia();
    if (d.hoy.length >= TURNOS) return null;
    return { id: 'trabajo', texto: `${t.icono} ${TURNOS - d.hoy.length}`, accion: () => (window.abrirGanar ? window.abrirGanar() : this.abrir()) };
  }

  abrir() {
    const { ui } = this.ctx;
    const d = this.datos();
    const t = this.delDia();
    const mejor = d.mejor[t.id];
    const cuerpo = ui.abrirGen('💼 Trabajo del día', `
      <div class="trabajo-hoy">
        <span>${t.icono}</span>
        <b>${t.nombre}</b>
        <small>${t.texto}</small>
        <div class="trabajo-datos"><em>🪙 hasta ${paga(t.pago)}</em><em>⏱️ Hoy ${d.turnos} turno${d.turnos === 1 ? '' : 's'}</em>${mejor ? `<em>🏅 Mejor ${Math.round(mejor * 100)}%</em>` : ''}</div>
        <button class="primario" id="ir-trabajar">${d.hoy.includes(t.id) ? '¡Otra vez!' : '¡A trabajar!'}</button>
      </div>
`, () => (window.abrirGanar || this.ctx.abrirMas)());
    cuerpo.querySelector('#ir-trabajar').addEventListener('click', () => this.trabajar(t));
  }

  hechoHoy(id) {
    return this.datos().hoy.includes(id);
  }

  marcarHecho(id) {
    const d = this.datos();
    if (!d.hoy.includes(id)) d.hoy.push(id);
    d.turnos = Math.max(d.turnos, d.hoy.length);
    this.ctx.guardar();
  }

  async trabajar(t) {
    const { ui, juegos, sonido } = this.ctx;
    ui.cerrarHojas();
    juegos.ponerPremio(`hasta 🪙 ${paga(Math.round(t.pago / (this.hechoHoy(t.id) ? 2 : 1)))} · ⭐ ${window.xpDe ? window.xpDe('trabajar') : 20}`);
    const puntos = await juegos.custom(t.icono, t.nombre, j => t.jugar(j, { sonido }), { clave: `trab:${t.id}`, que: t.texto, extra: this.hechoHoy(t.id) ? `🔁 Ya lo habéis hecho hoy: hasta ${paga(Math.round(t.pago / 2))} monedas (la mitad)` : `🪙 Hasta ${paga(t.pago)} monedas según lo bien que lo hagáis` });
    if (puntos === null || puntos === undefined) return;
    const d = this.datos();
    const repetido = d.hoy.includes(t.id);
    const factor = repetido ? 0.5 : 1;
    if (!repetido) d.hoy.push(t.id);
    d.turnos++;
    if (!d.hechos.includes(t.id)) d.hechos.push(t.id);
    const antes = d.mejor[t.id] || 0;
    if (puntos > antes) d.mejor[t.id] = Math.round(puntos * 100) / 100;
    const extra = puntos >= 0.99 ? Math.round(t.pago * 0.25) : 0;
    const cobro = Math.max(10, Math.round((t.pago * puntos + extra) * factor));
    this.ctx.registrar('trabajar');
    this.ctx.registrar(`trabajo-${t.id}`);
    if (puntos >= 0.99) this.ctx.registrar('trabajo-perfecto');
    this.ctx.ganar(cobro, null, t.icono, false, `Trabajo: ${t.nombre}`);
    if (extra && factor === 1) setTimeout(() => ui.aviso(`🌟 ¡Turno perfecto! Propina de ${paga(extra)}`), 1200);
    else if (repetido) setTimeout(() => ui.avisoSuave('🔁 Trabajo repetido hoy: se paga la mitad'), 1200);
    if (d.hechos.length === TRABAJOS.length && !d.todos) {
      d.todos = true;
      this.ctx.recordar && this.ctx.recordar('todos-trabajos', '💼', 'Probamos todos los trabajos del barrio');
    }
    this.ctx.guardar();
    this.ctx.chip();
  }
}
