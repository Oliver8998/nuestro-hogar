import { paga } from './balance.js';
import { enSala } from './medidas.js';
import * as THREE from 'three';
import { dibujarMapa } from './pareja2.js';

const PLANTAS = ['planta', 'cactus', 'jarron', 'cerezo', 'rosas', 'maceta-grande', 'monstera', 'bonsai', 'tulipanes'];
const FASES_PLANTA = [[0, '🌱 Brote'], [0.25, '🌿 Pequeña'], [0.5, '🪴 Creciendo'], [0.75, '🌳 Casi adulta'], [1, '🌸 Adulta']];
let texturaSed = null;
function spriteSed() {
  if (!texturaSed) {
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(48, 48, 40, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#5a9fd6';
    g.lineWidth = 6;
    g.stroke();
    g.font = '50px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('💧', 48, 52);
    texturaSed = new THREE.CanvasTexture(c);
    texturaSed.colorSpace = THREE.SRGBColorSpace;
  }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: texturaSed, depthTest: false, transparent: true }));
  sp.scale.setScalar(0.42);
  sp.renderOrder = 20;
  sp.userData.sed = true;
  return sp;
}
let MAT_GARRA = null;
const BLANDOS = ['sofa', 'silla', 'cama', 'puff', 'puff-corazon', 'sillon-huevo', 'cama-doble', 'sofa-dos', 'butaca'];
const DIA = 86400000;

function diaDe(t) {
  return new Date(t).toDateString();
}

const FASE_HUERTO = ['Vacío', 'Brotes', 'Creciendo', '¡Listo para cosechar!'];
const ESPERA_HUERTO = 75 * 60000;
const TRABAJOS = [
  { min: 30, pago: 30, texto: 'Media hora' },
  { min: 120, pago: 95, texto: '2 horas' },
  { min: 480, pago: 260, texto: 'Jornada (8 h)' }
];

const ESCALA = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3, 587.3, 659.3, 698.5, 784, 880, 987.8];
const NEGRAS = { 0: 277.2, 1: 311.1, 3: 370, 4: 415.3, 5: 466.2, 7: 554.4, 8: 622.3, 10: 740, 11: 830.6, 12: 932.3 };
const CANCIONES = [
  [[0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0, -1, 4, 4, 3, 3, 2, 2, 1, -1, 4, 4, 3, 3, 2, 2, 1, -1, 0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0], 'Estrellita', '⭐'],
  [[4, 4, 5, 4, 7, 6, -1, 4, 4, 5, 4, 8, 7, -1, 4, 4, 11, 9, 7, 6, 5, -1, 10, 10, 9, 7, 8, 7], 'Cumpleaños feliz', '🎂'],
  [[2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1, -1, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 1, 0, 0], 'Himno de la alegría', '🎼'],
  [[0, 1, 2, 0, 0, 1, 2, 0, -1, 2, 3, 4, -1, 2, 3, 4, -1, 4, 5, 4, 3, 2, 0, -1, 4, 5, 4, 3, 2, 0], 'Martinillo', '🔔'],
  [[2, 2, 2, -1, 2, 2, 2, -1, 2, 4, 0, 1, 2, -1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 2, 1, -1, 4], 'Navidad, Navidad', '🎄']
];
const NOMBRES_NOTA = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];

function ahora() {
  return Date.now();
}

export class Usos {
  constructor(ctx) {
    this.ctx = ctx;
    this.musica = null;
    this.teles = new Map();
    this.t = 0;
  }

  get estado() {
    return this.ctx.estado;
  }

  textoTiempo(ms) {
    const min = Math.max(1, Math.ceil(ms / 60000));
    return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
  }

  huerto(m) {
    if (!m.userData.datos) m.userData.datos = { fase: 0, listoEn: null };
    const d = m.userData.datos;
    if (d.listoEn && ahora() >= d.listoEn && d.fase < 3) {
      d.fase++;
      d.listoEn = null;
    }
    return d;
  }

  aplicarHuerto(m) {
    const d = this.huerto(m);
    const mallas = m.userData.mallas;
    if (!mallas[4]) return;
    mallas[2].visible = d.fase >= 1;
    mallas[3].visible = d.fase >= 2;
    mallas[3].scale.y = d.fase >= 3 ? 1 : 0.55;
    mallas[4].visible = d.fase >= 3;
    for (const o of m.userData.todas || []) if (o.parent === mallas[4] || o.parent === mallas[3] || o.parent === mallas[2]) o.visible = o.parent.visible;
  }

  planta(m) {
    if (!m.userData.datos) m.userData.datos = {};
    const d = m.userData.datos;
    if (!d.agua) {
      d.agua = ahora();
      d.ultimoDia = diaDe(ahora());
      d.racha = 1;
      d.crece = 0.25;
    }
    if (d.crece === undefined) d.crece = 1;
    d.mustia = ahora() - d.agua > 2 * DIA;
    d.sed = d.ultimoDia !== diaDe(ahora()) && ahora() - d.agua > 20 * 3600000;
    d.florecida = !d.mustia && (d.racha || 0) >= 3;
    return d;
  }

  aplicarPlanta(m) {
    const d = this.planta(m);
    const estadoVis = `${d.mustia ? 'mustia' : d.florecida ? 'flor' : 'normal'}|${d.crece}`;
    if (m.userData.estadoPlanta === estadoVis) return;
    m.userData.estadoPlanta = estadoVis;
    const marron = new THREE.Color(0x8a6a3a);
    m.userData.mallas.forEach((malla, i) => {
      const base = m.userData.def.piezas[i][6];
      malla.material.color.setHex(base);
      if (d.mustia && i > 0) malla.material.color.lerp(marron, 0.55);
    });
    m.userData.escalaPlanta = d.mustia ? 0.95 : d.florecida ? 1.06 : 1;
    m.userData.mustia = d.mustia;
    if (m.userData.flores) {
      m.remove(m.userData.flores);
      m.userData.flores = null;
    }
    if (d.florecida && d.crece >= 1) {
      const g = new THREE.Group();
      const caja = new THREE.Box3().setFromObject(m);
      const alto = (caja.max.y - m.userData.base) / (m.scale.y || 1);
      const colores = [0xf4a3b0, 0xf2d06b, 0xffffff, 0xe58f9e];
      for (let k = 0; k < 7; k++) {
        const a = k * 2.4;
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: colores[k % 4], roughness: 0.5 }));
        f.position.set(Math.cos(a) * 0.12, alto * (0.8 + (k % 3) * 0.07), Math.sin(a) * 0.12);
        g.add(f);
      }
      m.add(g);
      m.userData.flores = g;
    }
  }

  regarPlanta(m, lluvia = false) {
    const { ui, sonido } = this.ctx;
    const d = this.planta(m);
    if (d.ultimoDia === diaDe(ahora())) return false;
    const ayer = diaDe(ahora() - DIA);
    const antes = this.fasePlanta(d.crece);
    d.racha = d.ultimoDia === ayer ? (d.racha || 0) + 1 : 1;
    d.ultimoDia = diaDe(ahora());
    d.agua = ahora();
    d.crece = Math.min(1, (d.crece ?? 1) + 0.25);
    const ahoraFase = this.fasePlanta(d.crece);
    if (!lluvia) {
      sonido.arreglo();
      this.ctx.particulaEn(m, '💧', 5);
      m.userData.regando = 1.2;
      m.userData.rebote = 0.6;
      if (ahoraFase !== antes) {
        setTimeout(() => { this.ctx.particulaEn(m, '🌿', 3); sonido.premio(); }, 700);
        ui.aviso(`${ahoraFase} · ¡Ha crecido!${d.crece < 1 ? ' Regadla mañana para que siga creciendo' : ''}`);
      } else ui.aviso(d.racha >= 3 ? '🌸 ¡Está preciosa! Sigue regándola' : `💧 Regada (${d.racha}/3 días seguidos para que florezca)`);
      this.ctx.registrar('regar');
    }
    this.aplicarPlanta(m);
    return true;
  }

  fasePlanta(c) {
    let f = FASES_PLANTA[0][1];
    for (const [min, txt] of FASES_PLANTA) if (c >= min) f = txt;
    return f;
  }

  marcarSed(m, d) {
    const quiere = !!d.sed && m.visible !== false;
    if (quiere && !m.userData.sedSprite) {
      const sp = spriteSed();
      sp.userData.mueble = m;
      this.ctx.escena.add(sp);
      m.userData.sedSprite = sp;
    } else if (!quiere && m.userData.sedSprite) {
      this.quitarSed(m);
    }
    const sp = m.userData.sedSprite;
    if (sp) sp.position.set(m.position.x, m.userData.base + (m.userData.alto || 0.8) * (m.userData.escalaPlanta || 1) + 0.3 + Math.sin(this.t * 3) * 0.04, m.position.z);
  }

  quitarSed(m) {
    const sp = m.userData.sedSprite;
    if (!sp) return;
    sp.parent && sp.parent.remove(sp);
    sp.material.dispose();
    m.userData.sedSprite = null;
  }

  desgaste(m) {
    if (!m.userData.datos) m.userData.datos = {};
    const d = m.userData.datos;
    if (!d.nuevo) d.nuevo = ahora();
    d.desgaste = Math.min(1, Math.round((ahora() - d.nuevo) / (12 * DIA) * 10) / 10);
    return d;
  }

  async ponerTele(m) {
    const { ui, sonido, mascotas } = this.ctx;
    const gatos = mascotas.lista.filter(x => x.especie === 'gato' && !x.viajando && x.grupo.visible);
    if (this.ctx.deseleccionar) this.ctx.deseleccionar();
    if (!gatos.length || !this.ctx.minijuegos) {
      if (!m.userData.encendido) this.ctx.gestor.alternarEncendido(m);
      sonido.pop();
      this.ctx.guardar();
      ui.aviso('📺 Tele encendida');
      return;
    }
    if (!m.userData.encendido) this.ctx.gestor.alternarEncendido(m);
    const colores = gatos.map(g => (g.color !== undefined && typeof g.color === 'string') ? g.color : null);
    const ok = await this.ctx.minijuegos.jugar('canal', { gatos: Math.min(3, gatos.length), colores }, '😻 Gatos viendo la tele');
    if (ok) {
      mascotas.verTele(m, 60);
      sonido.arreglo();
      ui.aviso(gatos.length > 1 ? '😻 ¡Les encanta! Se quedan un rato viendo la tele' : `😻 ¡A ${gatos[0].nombre} le encanta! Se queda un rato viendo la tele`);
      this.ctx.registrar('tele');
      this.ctx.ganar && this.ctx.ganar(8, m, '📺');
    } else if (this.ctx.minijuegos.resultadoCanal === 'enfado') {
      mascotas.huirDeTele(m);
      ui.aviso(gatos.length > 1 ? '😾 Los gatos se han enfadado y se han ido' : `😾 ${gatos[0].nombre} se ha enfadado y se ha ido`, true);
    }
    this.ctx.guardar();
  }

  acuario(m) {
    if (!m.userData.datos) m.userData.datos = {};
    return m.userData.datos;
  }

  animarAcuario(m, dt) {
    const mallas = m.userData.mallas;
    const d = this.acuario(m);
    if (!m.userData.peces) {
      m.userData.peces = [3, 4, 5].map((i, k) => ({ malla: mallas[i], x0: mallas[i].position.x, y0: mallas[i].position.y, fase: k * 2.1, vel: 0.5 + k * 0.15 }));
    }
    const crias = d.crias || 0;
    while ((m.userData.criasMallas || []).length < crias) {
      if (!m.userData.criasMallas) m.userData.criasMallas = [];
      const base = mallas[3 + m.userData.criasMallas.length % 3];
      const c = new THREE.Mesh(base.geometry, base.material);
      c.scale.setScalar(0.5);
      c.quaternion.copy(base.quaternion);
      m.add(c);
      m.userData.criasMallas.push(c);
      m.userData.peces.push({ malla: c, x0: 0, y0: 0.7 + m.userData.criasMallas.length * 0.05, fase: m.userData.criasMallas.length * 1.3, vel: 0.9, cria: true });
    }
    const t = this.t;
    for (const p of m.userData.peces) {
      const s = Math.sin(t * p.vel + p.fase);
      const dx = s * 0.3 - (p.cria ? 0 : p.x0) * 0;
      p.malla.position.x = dx + (p.cria ? 0 : 0);
      p.malla.position.y = p.y0 + Math.sin(t * p.vel * 1.7 + p.fase) * 0.04;
      p.malla.position.x -= p.cria ? 0 : (p.malla.userData.offX ?? (p.malla.userData.offX = 0));
      const dir = Math.cos(t * p.vel + p.fase) >= 0 ? 0 : Math.PI;
      p.malla.rotation.y += ((dir) - p.malla.rotation.y) * Math.min(1, dt * 6);
    }
  }

  ordenador(m) {
    const t = this.estado.trabajo;
    const trabajando = t && ahora() < t.fin;
    if (m.userData.encendido !== !!t) {
      m.userData.encendido = !!t;
      this.ctx.gestor.aplicarApariencia(m);
    }
    return { t, trabajando };
  }

  esPlanta(m) {
    return !!(m && m.userData.def && PLANTAS.includes(m.userData.def.id));
  }

  async regarDirecto(m) {
    const d = this.planta(m);
    if (d.ultimoDia === diaDe(ahora())) return false;
    if (this.ctx.regadera && !(await this.ctx.regadera.regar(m))) return false;
    if (!this.regarPlanta(m)) return false;
    this.ctx.guardar();
    return true;
  }

  opciones(m) {
    const def = m.userData.def;
    const { ui, sonido, guardar } = this.ctx;
    const ops = [];
    if (m.userData.datos && m.userData.datos.tirado) {
      ops.push({ icono: '🙌', texto: 'Levantar', accion: () => { m.userData.datos.tirado = false; m.userData.rebote = 0.8; sonido.arreglo(); guardar(); this.ctx.refrescarMenu(); } });
    }
    if (def.id === 'pinball' && this.ctx.jugarMueble) ops.push({ icono: '🎱', texto: 'Jugar', accion: () => this.ctx.jugarMueble('pinball') });
    else if ((def.como || def.id) === 'arcade' && this.ctx.abrirArcade) ops.push({ icono: '🕹️', texto: 'Jugar', accion: () => this.ctx.abrirArcade() });
    if (PLANTAS.includes(def.id)) {
      const d = this.planta(m);
      if (d.ultimoDia !== diaDe(ahora())) {
        ops.push({ icono: '💧', texto: 'Regar', accion: async () => {
          if (this.ctx.regadera && !(await this.ctx.regadera.regar(m))) return;
          if (!this.regarPlanta(m)) return;
          guardar();
          this.ctx.refrescarMenu();
        } });
      }
    }
    const rg = this.ctx.regadera;
    if (rg && rg.fuentes.includes(def.como || def.id) && rg.tiene() && rg.agua() < 0.95) {
      ops.push({ icono: '🚰', texto: 'Llenar regadera', accion: () => rg.llenar(m) });
    }
    if (BLANDOS.includes(def.como || def.id)) {
      const d = this.desgaste(m);
      if (d.desgaste >= 0.3) ops.push({ icono: '🧵', texto: 'Tapizar · 120', accion: () => {
        if (this.estado.monedas < 120) { sonido.error(); ui.aviso('Necesitáis 120 monedas', true); return; }
        this.estado.monedas -= 120;
        d.nuevo = ahora();
        d.desgaste = 0;
        this.ctx.gestor.aplicarApariencia(m);
        m.userData.rebote = 0.8;
        sonido.arreglo();
        ui.aviso('🧵 ¡Como nuevo!');
        this.ctx.refrescarHud();
        guardar();
        this.ctx.refrescarMenu();
      } });
    }
    if (def.id === 'acuario') {
      const d = this.acuario(m);
      if (d.ultimaComida !== diaDe(ahora())) ops.push({ icono: '🐟', texto: 'Dar de comer', accion: async () => {
        if (this.ctx.minijuegos) {
          if (this.ctx.deseleccionar) this.ctx.deseleccionar();
          const ok = await this.ctx.minijuegos.jugar('peces', { peces: 3 + (d.crias || 0) }, '🐟 Peces felices');
          if (!ok || d.ultimaComida === diaDe(ahora())) return;
        }
        const ayer = diaDe(ahora() - DIA);
        d.racha = d.ultimaComida === ayer ? (d.racha || 0) + 1 : 1;
        d.ultimaComida = diaDe(ahora());
        let cria = false;
        if (d.racha >= 5 && (d.crias || 0) < 3) {
          d.crias = (d.crias || 0) + 1;
          d.racha = 0;
          cria = true;
        }
        sonido.pop();
        this.ctx.particulaEn(m, cria ? '🐣' : '🫧', 3);
        ui.aviso(cria ? '🐟 ¡Ha nacido un pececito!' : `🐟 ¡Ñam! (${d.racha}/5 días seguidos para que tengan crías)`);
        if (cria && this.ctx.pareja) this.ctx.pareja.recordar(null, '🐟', 'Nació un pececito en el acuario');
        this.ctx.registrar('peces');
        guardar();
        this.ctx.refrescarMenu();
      } });
    }
    if (def.huerto) {
      const d = this.huerto(m);
      if (d.fase === 0) ops.push({ icono: '🌱', texto: 'Plantar', accion: () => { d.fase = 1; d.listoEn = null; sonido.pop(); ui.aviso('🌱 ¡Plantado! Ahora regadlo'); this.aplicarHuerto(m); guardar(); this.ctx.refrescarMenu(); } });
      else if (d.fase < 3 && !d.listoEn) ops.push({ icono: '💧', texto: 'Regar', accion: async () => { if (this.ctx.regadera && !(await this.ctx.regadera.regar(m))) return; d.listoEn = ahora() + ESPERA_HUERTO; sonido.arreglo(); this.ctx.particulaEn(m, '💧', 4); ui.aviso(`💧 Regado. Crecerá en ${this.textoTiempo(ESPERA_HUERTO)}`); guardar(); this.ctx.refrescarMenu(); } });
      else if (d.fase < 3) ops.push({ icono: '⏳', texto: this.textoTiempo(d.listoEn - ahora()), accion: () => ui.aviso(`🌿 ${FASE_HUERTO[d.fase]}. Crecerá en ${this.textoTiempo(d.listoEn - ahora())}`) });
      else ops.push({ icono: '🍅', texto: 'Cosechar', accion: () => { d.fase = 0; d.listoEn = null; const cos = this.ctx.cosecha ? this.ctx.cosecha() : []; this.ctx.ganar(45, m, '🍅'); if (cos.length) setTimeout(() => this.ctx.ui.aviso(`🧺 A la despensa: ${cos.join(' ')}`), 900); this.ctx.registrar('cosechar'); this.aplicarHuerto(m); guardar(); this.ctx.refrescarMenu(); } });
    }
    if (def.ordenador) {
      const { t, trabajando } = this.ordenador(m);
      if (!t) ops.push({ icono: '💻', texto: 'Trabajar', accion: () => this.elegirTrabajo(m) });
      else if (trabajando) ops.push({ icono: '⏳', texto: this.textoTiempo(t.fin - ahora()), accion: () => ui.aviso(`💻 Trabajando… cobraréis 🪙 ${paga(t.pago)} en ${this.textoTiempo(t.fin - ahora())}`) });
      else ops.push({ icono: '💰', texto: `Cobrar ${paga(t.pago)}`, accion: () => { this.estado.trabajo = null; this.ctx.ganar(t.pago, m, '💼'); this.ctx.registrar('trabajar'); this.ordenador(m); guardar(); this.ctx.refrescarMenu(); } });
    }
    if ((def.como || def.id) === 'nevera' && this.ctx.pareja) {
      const n = (this.estado.notas || []).length;
      ops.push({ icono: '📝', texto: n ? `Notas (${n})` : 'Nota', accion: () => (n ? this.ctx.pareja.verNotas() : this.ctx.pareja.escribirNota()) });
    }
    if (def.id === 'tele') {
      if (m.userData.encendido) ops.push({ icono: '📴', texto: 'Apagar', accion: () => { this.ctx.gestor.alternarEncendido(m); sonido.pop(); guardar(); this.ctx.refrescarMenu(); } });
      ops.push({ icono: '📺', texto: m.userData.encendido ? 'Cambiar canal' : 'Poner la tele', accion: () => this.ponerTele(m) });
    }
    if (def.id === 'pecera') {
      const d = this.acuario(m);
      if (d.ultimaComida !== diaDe(ahora())) ops.push({ icono: '🐟', texto: 'Dar de comer', accion: async () => {
        if (this.ctx.deseleccionar) this.ctx.deseleccionar();
        const ok = this.ctx.minijuegos ? await this.ctx.minijuegos.jugar('peces', { peces: 2 }, '🐟 Peces felices') : true;
        if (!ok) return;
        d.ultimaComida = diaDe(ahora());
        sonido.pop();
        this.ctx.particulaEn(m, '🫧', 3);
        ui.aviso('🐟 ¡Ñam! Los peces están contentos');
        this.ctx.registrar('peces');
        guardar();
        this.ctx.refrescarMenu();
      } });
    }
    if (def.id === 'mapa-mundi' && this.ctx.pareja2) {
      ops.push({ icono: '✈️', texto: 'Viajes', accion: () => this.ctx.pareja2.abrirViajes() });
    }
    if (def.id === 'arbol-recuerdos' && this.ctx.pareja) {
      ops.push({ icono: '📜', texto: 'Recuerdos', accion: () => this.ctx.pareja.verRecuerdos() });
      if (this.ctx.libro) ops.push({ icono: '📖', texto: 'Libro', accion: () => this.ctx.libro() });
    }
    const hay = id => this.ctx.gestor.muebles.some(x => x.userData.def.id === id);
    const pj = this.ctx.pareja;
    const pj2 = this.ctx.pareja2;
    if ((def.id === 'ordenador' || def.id === 'impresora') && pj) {
      const falta = def.id === 'ordenador' ? 'impresora' : 'ordenador';
      ops.push({ icono: '✉️', texto: 'Carta', accion: () => (hay(falta) ? pj.escribirCarta() : ui.aviso(falta === 'impresora' ? '🖨️ Para imprimir la carta os falta una impresora. A veces la tiene Pilar en el mostrador' : '💻 Para escribir la carta os falta un ordenador. A veces lo tiene Pilar en el mostrador', true)) });
    }
    if (def.id === 'caballete' && this.ctx.pintarCuadro) ops.push({ icono: '🎨', texto: 'Pintar', accion: () => this.ctx.pintarCuadro() });
    if (def.id === 'calendario' && pj && pj2) {
      ops.push({ icono: '⏳', texto: 'Cuenta atrás', accion: () => pj2.abrirCuentaAtras() });
      ops.push({ icono: '📅', texto: 'Planes', accion: () => pj.verPlanes() });
    }
    if (def.id === 'tarro-preguntas' && pj2) {
      ops.push({ icono: pj2.pendientePregunta() ? '❗' : '💬', texto: 'Pregunta', accion: () => pj2.abrirPregunta() });
      ops.push({ icono: '🎯', texto: 'Quiz', accion: () => pj2.abrirQuiz() });
    }
    if (def.id === 'corcho' && pj && pj2) {
      ops.push({ icono: '📌', texto: 'Metas', accion: () => pj2.abrirMetas() });
      ops.push({ icono: '❤️', texto: 'Deseos', accion: () => pj.verDeseos() });
    }
    if (def.id === 'cofre' && pj) ops.push({ icono: '💌', texto: 'Cápsula', accion: () => pj.verCapsulas() });
    if (def.id === 'radio' && this.estado.pareja && this.estado.pareja.cancion) {
      ops.push({ icono: '💕', texto: 'Nuestra canción', accion: () => { window.open(this.estado.pareja.cancion, '_blank'); this.ctx.registrar('cancion'); } });
    }
    if (def.id === 'radio' || (def.como || def.id) === 'tocadiscos') {
      ops.push({ icono: this.musica ? '🔇' : '🎵', texto: this.musica ? 'Parar' : (def.como || def.id) === 'tocadiscos' ? 'Poner vinilo' : 'Música', accion: () => { this.alternarMusica(m); this.ctx.refrescarMenu(); } });
    }
    if ((def.como || def.id) === 'piano') ops.push({ icono: '🎹', texto: 'Tocar', accion: () => this.abrirPiano() });
    if (def.id === 'cafetera') ops.push({ icono: '☕', texto: 'Hacer café', accion: () => {
      [0, 0.25, 0.5, 0.75].forEach(t => sonido.ruido(0.18, { volumen: 0.05, freq: 900, q: 0.8, inicio: t }));
      this.ctx.particulaEn(m, '☕', 3);
      const doble = this.ctx.hacerCafe && this.ctx.hacerCafe();
      ui.aviso(doble ? '☕ Café para los dos: le ha llegado uno a tu pareja' : '☕ Café recién hecho. ¡Qué bien huele!');
      this.ctx.registrar('cafe');
    } });
    if (def.id === 'microondas') ops.push({ icono: '🍿', texto: 'Calentar', accion: () => {
      sonido.tono(120, 0, 1.6, { tipo: 'sawtooth', volumen: 0.015 });
      setTimeout(() => { sonido.tono(1568, 0, 0.12, { tipo: 'sine', volumen: 0.07 }); this.ctx.particulaEn(m, '🍿', 3); ui.aviso(['🍿 ¡Palomitas listas para la peli!', '🥣 Sopita calentita', '🍕 La pizza de ayer está aún mejor'][Math.floor(Math.random() * 3)]); }, 1700);
    } });
    const baseCocina = def.como || def.id;
    if (baseCocina === 'encimera' || baseCocina === 'isla') ops.push({ icono: '🍽️', texto: baseCocina === 'isla' ? 'Desayunar' : 'Fregar', accion: () => {
      this.ctx.particulaEn(m, baseCocina === 'isla' ? '🥐' : '🫧', 3);
      sonido.mascota();
      ui.aviso(baseCocina === 'isla' ? ['🥐 Desayuno con calma, como en las pelis', '🍳 Huevos revueltos y zumo: buenos días', '🥞 ¡Tortitas!'][Math.floor(Math.random() * 3)] : '🫧 Platos limpios y cocina recogida');
      this.ctx.registrar('relax');
    } });
    if ((def.como || def.id) === 'banera') ops.push({ icono: '🛁', texto: 'Baño de espuma', accion: () => {
      this.ctx.particulaEn(m, '🫧', 6);
      sonido.ruido(1.2, { volumen: 0.05, freq: 600, q: 0.4 });
      ui.aviso(['🛁 Espuma hasta las orejas. ¡Qué gustito!', '🛁 Con velitas y musiquita, plan perfecto', '🦆 El patito de goma también se apunta'][Math.floor(Math.random() * 3)]);
      this.ctx.registrar('relax');
    } });
    if ((def.como || def.id) === 'lavabo') ops.push({ icono: '🪥', texto: 'Lavarse los dientes', accion: () => {
      this.ctx.particulaEn(m, '✨', 3);
      sonido.ruido(0.6, { volumen: 0.04, freq: 2200, q: 1.2 });
      ui.aviso(['🪥 Sonrisa reluciente', '🪞 ¡Qué guapos estáis hoy!', '🪥 Dos minutos, ni uno menos'][Math.floor(Math.random() * 3)]);
    } });
    if ((def.como || def.id) === 'inodoro') ops.push({ icono: '🚽', texto: 'Tirar de la cadena', accion: () => { sonido.ruido(1.4, { volumen: 0.07, freq: 500, q: 0.5 }); ui.aviso('🚽 ¡Fsssshhh!'); } });
    if (def.id === 'jaula') ops.push({ icono: '🎶', texto: 'Escuchar', accion: () => {
      [0, 0.15, 0.3, 0.6, 0.75].forEach((t, i) => sonido.tono([2093, 2349, 2637, 2349, 2793][i], t, 0.09, { tipo: 'sine', volumen: 0.04 }));
      this.ctx.particulaEn(m, '🎵', 3);
      ui.aviso('🐦 ¡Pío, pío! Hoy está contentísimo');
    } });
    if (def.id === 'coche') ops.push({ icono: '🚗', texto: 'Dar una vuelta', accion: () => {
      sonido.tono(110, 0, 0.6, { tipo: 'sawtooth', hasta: 180, volumen: 0.04 });
      sonido.tono(523, 0.7, 0.12, { tipo: 'square', volumen: 0.04 });
      sonido.tono(523, 0.85, 0.12, { tipo: 'square', volumen: 0.04 });
      this.ctx.particulaEn(m, '💨', 4);
      ui.aviso(['🚗 Vuelta por la ciudad con la música a tope', '🚗 Habéis ido a ver el atardecer al mirador', '🚗 Paseo hasta la playa y vuelta'][Math.floor(Math.random() * 3)]);
      this.ctx.registrar('relax');
    } });
    if (def.id === 'banco-trabajo') ops.push({ icono: '🔨', texto: 'Hacer chapuzas', accion: () => {
      [0, 0.25, 0.5].forEach(t => sonido.tono(180, t, 0.05, { tipo: 'square', volumen: 0.06 }));
      this.ctx.particulaEn(m, '🔧', 3);
      ui.aviso(['🔨 Habéis arreglado la silla que cojeaba', '🪚 Una estantería nueva hecha a mano', '🔧 Bici a punto y cadena engrasada'][Math.floor(Math.random() * 3)]);
      this.ctx.registrar('relax');
    } });
    if (def.id === 'mostrador-tienda') ops.push({ icono: '🏪', texto: 'Abrir la tienda', accion: () => {
      const hoy = new Date().toDateString();
      if (this.estado.tiendaPropia === hoy) { ui.aviso('🏪 Hoy ya habéis abierto la tienda. ¡Mañana más!', true); return; }
      this.estado.tiendaPropia = hoy;
      const g = 30 + Math.floor(Math.random() * 40);
      this.estado.monedas += g;
      sonido.premio();
      this.ctx.particulaEn(m, '🪙', 5);
      ui.aviso(`🏪 ¡Buen día de ventas! +${g} 🪙`);
      this.ctx.refrescarHud && this.ctx.refrescarHud();
      this.ctx.guardar && this.ctx.guardar();
    } });
    if (def.id === 'consola' && this.ctx.jugarMueble) ops.push({ icono: '🎮', texto: 'Jugar', accion: () => this.ctx.jugarMueble('consola') });
    const SALON = { 'mesa-billar': ['🎱', 'Jugar al billar', 'billar'], futbolin: ['⚽', 'Echar un futbolín', 'futbolin'], 'mesa-ajedrez': ['♞', 'Resolver un mate', 'ajedrez'], bateria: ['🥁', 'Tocar la batería', 'bateria'], guitarra: ['🎸', 'Afinar y tocar', 'guitarra'], 'guitarra-electrica': ['🎸', 'Afinar y tocar', 'guitarra'] };
    const sj = SALON[def.id] || SALON[def.como];
    if (sj && this.ctx.jugarMueble) ops.push({ icono: sj[0], texto: sj[1], accion: () => this.ctx.jugarMueble(sj[2]) });
    if (def.id === 'reloj-pie') ops.push({ icono: '🕰️', texto: 'La hora', accion: () => { const d = new Date(); const h = d.getHours() % 12 || 12; for (let i = 0; i < Math.min(h, 6); i++) sonido.tono(392, i * 0.55, 0.5, { tipo: 'sine', volumen: 0.06 }); ui.aviso(`🕰️ ¡Dong! Son las ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`); } });
    if ((def.como || def.id) === 'butaca') ops.push({ icono: '📖', texto: 'Leer', accion: () => { this.ctx.particulaEn(m, '📖', 2); sonido.mascota(); ui.aviso(['📖 Un capítulo más y ya…', '📚 Qué bien se lee aquí con una mantita', '☕ Lectura y cafecito: plan perfecto'][Math.floor(Math.random() * 3)]); this.ctx.registrar('relax'); } });
    if (def.id === 'bici') ops.push({ icono: '🚲', texto: 'Dar una vuelta', accion: () => { sonido.tono(880, 0, 0.08, { tipo: 'square', volumen: 0.04 }); sonido.tono(880, 0.14, 0.08, { tipo: 'square', volumen: 0.04 }); this.ctx.particulaEn(m, '💨', 3); ui.aviso(['🚲 Vuelta por el parque: ¡qué bien sienta el aire!', '🚲 Habéis pasado por la panadería y olía de maravilla', '🚲 Ramón os ha saludado desde el banco'][Math.floor(Math.random() * 3)]); this.ctx.registrar('relax'); } });
    if (['sofa', 'sillon-huevo', 'puff', 'puff-corazon', 'sofa-dos', 'hamaca', 'jacuzzi'].includes(def.como || def.id)) {
      ops.push({ icono: '🛋️', texto: 'Relax', accion: () => { const n = this.ctx.mascotas.alSofa(m); sonido.mascota(); ui.aviso(n ? '🛋️ ¡Las mascotas se suben a hacer compañía!' : '🛋️ Un ratito de relax… (con mascotas sería mejor)'); this.ctx.registrar('relax'); } });
    }
    return ops;
  }

  elegirTrabajo(m) {
    const { ui, sonido, guardar } = this.ctx;
    ui.dialogo({
      imagen: this.ctx.miniaturas.item('ordenador'),
      titulo: 'Teletrabajo',
      texto: 'Elegid cuánto tiempo trabajáis. Podéis cerrar el juego: al volver, a cobrar.',
      botones: [...TRABAJOS.map(t => ({
        texto: `${t.texto} · 🪙 ${paga(t.pago)}`, tipo: 'primario', accion: () => {
          this.estado.trabajo = { fin: ahora() + t.min * 60000, pago: t.pago };
          this.ordenador(m);
          sonido.comprar();
          ui.aviso(`💻 ¡A trabajar! Cobraréis en ${t.texto.toLowerCase()}`);
          guardar();
          this.ctx.refrescarMenu();
        }
      })), { texto: 'Ahora no', tipo: 'secundario' }],
      columna: true
    });
  }

  alternarMusica(m) {
    const { sonido } = this.ctx;
    if (this.musica) {
      clearInterval(this.musica.id);
      this.musica = null;
      return;
    }
    const acordes = [[0, 2, 4], [5, 7, 9], [3, 5, 7], [4, 6, 8]];
    let paso = 0;
    const tocar = () => {
      const a = acordes[Math.floor(paso / 8) % acordes.length];
      if (paso % 8 === 0) a.forEach((n, i) => sonido.tono(ESCALA[n] / 2, i * 0.02, 1.6, { tipo: 'sine', volumen: 0.035 }));
      if (paso % 2 === 0) sonido.tono(ESCALA[a[Math.floor(Math.random() * 3)] + (Math.random() < 0.5 ? 7 : 0)] || 523, 0, 0.35, { tipo: 'triangle', volumen: 0.045 });
      if (paso % 4 === 2) sonido.tono(90, 0, 0.12, { tipo: 'sine', hasta: 50, volumen: 0.08 });
      if (paso % 4 === 0 && this.musica && this.musica.m) this.ctx.particulaEn(this.musica.m, Math.random() < 0.5 ? '🎵' : '🎶', 1);
      paso++;
    };
    this.musica = { id: setInterval(tocar, 260), m };
    tocar();
  }

  abrirPiano() {
    const { sonido, ui } = this.ctx;
    ui.cerrarMenu && ui.cerrarMenu();
    const capa = document.createElement('div');
    capa.id = 'piano';
    const blancas = ESCALA.slice(0, 12);
    capa.innerHTML = `
      <div class="piano-caja">
        <div class="piano-cabecera"><b>🎹 Piano</b><button class="cerrar" aria-label="Cerrar">✕</button></div>
        <div class="piano-modo"><button class="on" data-m="libre">🎶 Tocar libre</button><button data-m="aprender">📖 Aprender canción</button></div>
        <div class="piano-canciones oculto">${CANCIONES.map((c, i) => `<button data-i="${i}">${c[2]} ${c[1]}</button>`).join('')}</div>
        <div class="piano-atril"><div class="piano-partitura"><span>Toca lo que quieras 🎵</span></div><div class="piano-barra"><i></i></div></div>
        <div class="piano-cuerpo"><div class="piano-marca">Our Place</div><div class="piano-fieltro"></div>
        <div class="teclado">${blancas.map((f, i) => `<button class="blanca" data-f="${f}" data-i="${i}"><em>${NOMBRES_NOTA[i % 7]}</em>${NEGRAS[i] && i < blancas.length - 1 ? `<span class="negra" data-f="${NEGRAS[i]}"></span>` : ''}</button>`).join('')}</div></div>
      </div>`;
    document.body.appendChild(capa);
    requestAnimationFrame(() => capa.classList.add('abierto'));
    const teclas = [...capa.querySelectorAll('.blanca')];
    const partitura = capa.querySelector('.piano-partitura');
    const barra = capa.querySelector('.piano-barra i');
    const lista = capa.querySelector('.piano-canciones');
    let leccion = null;
    const sonar = (f, el) => {
      sonido.tono(f, 0, 0.9, { tipo: 'triangle', volumen: 0.13 });
      sonido.tono(f * 2, 0, 0.5, { tipo: 'sine', volumen: 0.03 });
      el.classList.add('pulsada');
      setTimeout(() => el.classList.remove('pulsada'), 160);
      const nota = document.createElement('i');
      nota.className = 'piano-nota-vuela';
      nota.textContent = Math.random() < 0.5 ? '♪' : '♫';
      const r = el.getBoundingClientRect();
      const rc = capa.getBoundingClientRect();
      nota.style.left = `${r.left - rc.left + r.width / 2}px`;
      nota.style.top = `${r.top - rc.top}px`;
      capa.appendChild(nota);
      setTimeout(() => nota.remove(), 900);
    };
    const pintarLeccion = () => {
      if (!leccion) { partitura.innerHTML = '<span>Toca lo que quieras 🎵</span>'; barra.style.width = '0%'; teclas.forEach(t => t.classList.remove('guia')); return; }
      const { notas, k } = leccion;
      const vista = notas.slice(Math.max(0, k - 2), k + 7);
      const ini = Math.max(0, k - 2);
      partitura.innerHTML = vista.map((n, i) => `<b class="${ini + i < k ? 'hecha' : ini + i === k ? 'toca' : ''}" style="--h:${n * 4}px">${NOMBRES_NOTA[n % 7]}</b>`).join('');
      barra.style.width = `${(k / notas.length) * 100}%`;
      teclas.forEach((t, i) => t.classList.toggle('guia', i === notas[k]));
    };
    const empezar = i => {
      const [notas, nombre] = CANCIONES[i];
      leccion = { notas: notas.filter(n => n >= 0), k: 0, fallos: 0, nombre };
      lista.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
      pintarLeccion();
    };
    const terminar = () => {
      const { fallos, nombre } = leccion;
      const est = fallos === 0 ? 3 : fallos <= 3 ? 2 : 1;
      partitura.innerHTML = `<span class="piano-fin">${'⭐'.repeat(est)}${'☆'.repeat(3 - est)} ¡«${nombre}» completa!${fallos ? ` (${fallos} fallos)` : ' ¡Sin fallos!'}</span>`;
      barra.style.width = '100%';
      teclas.forEach(t => t.classList.remove('guia'));
      [523, 659, 784, 1047].forEach((f, i) => sonido.tono(f, 0.15 + i * 0.12, 0.2, { tipo: 'triangle', volumen: 0.08 }));
      leccion = null;
    };
    const pulsar = (i, el) => {
      sonar(i === null ? Number(el.dataset.f) : ESCALA[i], el);
      if (!leccion) return;
      if (i === leccion.notas[leccion.k]) {
        leccion.k++;
        if (leccion.k >= leccion.notas.length) terminar();
        else pintarLeccion();
      } else {
        leccion.fallos++;
        partitura.classList.remove('mal');
        void partitura.offsetWidth;
        partitura.classList.add('mal');
      }
    };
    capa.querySelectorAll('.negra').forEach(n => n.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); pulsar(null, n); }));
    teclas.forEach((b, i) => b.addEventListener('pointerdown', e => { e.preventDefault(); pulsar(i, b); }));
    capa.querySelectorAll('.piano-modo button').forEach(b => b.addEventListener('click', () => {
      capa.querySelectorAll('.piano-modo button').forEach(x => x.classList.toggle('on', x === b));
      const aprender = b.dataset.m === 'aprender';
      lista.classList.toggle('oculto', !aprender);
      leccion = null;
      lista.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      if (aprender) partitura.innerHTML = '<span>Elige una canción 👆</span>';
      else pintarLeccion();
      sonido.tic && sonido.tic();
    }));
    lista.querySelectorAll('button').forEach(b => b.addEventListener('click', () => empezar(Number(b.dataset.i))));
    capa.querySelector('.cerrar').addEventListener('click', () => {
      capa.classList.remove('abierto');
      setTimeout(() => capa.remove(), 250);
    });
    this.ctx.registrar('piano');
  }

  pantallaTele(m) {
    let t = this.teles.get(m);
    if (!t) {
      const lienzo = document.createElement('canvas');
      lienzo.width = 128;
      lienzo.height = 80;
      const tex = new THREE.CanvasTexture(lienzo);
      tex.colorSpace = THREE.SRGBColorSpace;
      t = { lienzo, ctx: lienzo.getContext('2d'), tex };
      this.teles.set(m, t);
    }
    return t;
  }

  dibujarTele(m) {
    const malla = m.userData.mallas[2];
    if (!m.userData.encendido) {
      if (malla.material.map) {
        malla.material.map = null;
        malla.material.color.setHex(m.userData.def.piezas[2][6]);
        malla.material.needsUpdate = true;
      }
      return;
    }
    const t = this.pantallaTele(m);
    const c = t.ctx;
    const k = this.t;
    const escena = Math.floor(k / 6) % 3;
    const cielo = ['#8fd3f4', '#ffd6a5', '#c3b5f0'][escena];
    c.fillStyle = cielo;
    c.fillRect(0, 0, 128, 80);
    c.fillStyle = '#7cc46a';
    c.fillRect(0, 58, 128, 22);
    c.fillStyle = '#fff';
    for (let i = 0; i < 3; i++) {
      const x = ((k * 10 + i * 50) % 170) - 30;
      c.beginPath(); c.arc(x, 16 + i * 6, 7, 0, 7); c.arc(x + 9, 14 + i * 6, 9, 0, 7); c.arc(x + 18, 16 + i * 6, 7, 0, 7); c.fill();
    }
    const x = 64 + Math.sin(k * 1.3) * 34;
    const y = 50 - Math.abs(Math.sin(k * 4)) * 14;
    c.fillStyle = ['#f28aa0', '#f2d06b', '#6cc08a'][escena];
    c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(x + 3, y - 3, 3.5, 0, 7); c.arc(x - 4, y - 3, 3.5, 0, 7); c.fill();
    c.fillStyle = '#222';
    c.beginPath(); c.arc(x + 3.5, y - 3, 1.6, 0, 7); c.arc(x - 3.5, y - 3, 1.6, 0, 7); c.fill();
    c.strokeStyle = '#222';
    c.lineWidth = 1.5;
    c.beginPath(); c.arc(x, y + 2, 4, 0.2, Math.PI - 0.2); c.stroke();
    t.tex.needsUpdate = true;
    if (malla.material.map !== t.tex) {
      malla.material.map = t.tex;
      malla.material.color.set(0xffffff);
      malla.material.needsUpdate = true;
    }
    malla.material.emissive.set(0x444444);
    malla.material.emissiveIntensity = 0.6;
  }

  propsPlanes() {
    const activos = this.ctx.pareja ? new Set(this.ctx.pareja.planesActivos().map(p => p.tipo)) : new Set();
    if (!this.props) this.props = {};
    const mat = (c, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...extra });
    const crear = tipo => {
      const g = new THREE.Group();
      const muebles = this.ctx.gestor.muebles;
      const buscar = ids => muebles.find(m => ids.includes(m.userData.def.como || m.userData.def.id));
      if (tipo === 'viaje') {
        const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.22), mat(0xe05050));
        cuerpo.position.y = 0.3;
        const asa = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 6, 12, Math.PI), mat(0x333333));
        asa.position.y = 0.58;
        const ruedas = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.18), mat(0x333333));
        ruedas.position.y = 0.02;
        const pegatina = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.01, 12), mat(0xf2d06b));
        pegatina.rotation.x = Math.PI / 2;
        pegatina.position.set(0.08, 0.35, 0.115);
        g.add(cuerpo, asa, ruedas, pegatina);
        g.position.set(...(([x, z]) => [x, 0, z])(enSala(1.6, 2.6)));
        g.rotation.y = 0.3;
      } else if (tipo === 'cena' || tipo === 'cine') {
        const base = buscar(tipo === 'cena' ? ['mesa', 'escritorio', 'mesita'] : ['mesa', 'mesita', 'sofa', 'tele']);
        const y = base ? base.userData.base + base.userData.alto : 0;
        if (tipo === 'cena') {
          for (const dx of [-0.1, 0.1]) {
            const vela = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 10), mat(0xf7f3e8));
            vela.position.set(dx, y + 0.09, 0);
            const llama = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), mat(0xffc040, { emissive: 0xffa020, emissiveIntensity: 2 }));
            llama.scale.y = 1.6;
            llama.position.set(dx, y + 0.21, 0);
            g.add(vela, llama);
          }
          const luz = new THREE.PointLight(0xffa040, 0.8, 2.5);
          luz.position.set(0, y + 0.3, 0);
          g.add(luz);
        } else {
          const bol = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.12, 14), mat(0xe05050));
          bol.position.y = y + 0.06;
          g.add(bol);
          for (let k = 0; k < 10; k++) {
            const p = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), mat(0xfff3d0));
            const a = k * 2.4;
            p.position.set(Math.cos(a) * 0.06, y + 0.13 + (k % 3) * 0.02, Math.sin(a) * 0.06);
            g.add(p);
          }
        }
        if (base) g.position.set(base.position.x, 0, base.position.z);
      } else if (tipo === 'fiesta' || tipo === 'otro') {
        const colores = [0xe05070, 0x5a9fd6, 0xf2d06b, 0x6cc08a];
        for (let k = 0; k < (tipo === 'fiesta' ? 4 : 2); k++) {
          const globo = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), mat(colores[k], { roughness: 0.35 }));
          globo.scale.y = 1.2;
          globo.position.set(k * 0.18 - 0.25, 1.5 + (k % 2) * 0.2, (k % 2) * 0.1);
          const hilo = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.4, 4), mat(0xffffff));
          hilo.position.set(k * 0.18 - 0.25, 0.75 + (k % 2) * 0.1, (k % 2) * 0.1);
          g.add(globo, hilo);
        }
        g.position.set(...(([x, z]) => [x, 0, z])(enSala(-2.4, -2.4)));
      }
      g.traverse(o => { if (o.isMesh) o.castShadow = true; });
      return g;
    };
    for (const tipo of ['viaje', 'cena', 'cine', 'fiesta', 'otro']) {
      const debe = activos.has(tipo);
      if (debe && !this.props[tipo]) {
        this.props[tipo] = crear(tipo);
        this.ctx.escena.add(this.props[tipo]);
      } else if (!debe && this.props[tipo]) {
        this.ctx.escena.remove(this.props[tipo]);
        this.props[tipo] = null;
      }
    }
  }

  pintarMapa(m) {
    const n = JSON.stringify(this.estado.viajes || []);
    if (m.userData.mapaVisto === n) return;
    m.userData.mapaVisto = n;
    const lienzo = document.createElement('canvas');
    lienzo.width = 512;
    lienzo.height = 256;
    dibujarMapa(lienzo.getContext('2d'), 512, 256, this.estado.viajes || []);
    const tex = new THREE.CanvasTexture(lienzo);
    tex.colorSpace = THREE.SRGBColorSpace;
    const malla = m.userData.mallas[1];
    if (malla.material.map) malla.material.map.dispose();
    malla.material.map = tex;
    malla.material.color.set(0xffffff);
    malla.material.needsUpdate = true;
  }

  hojasRecuerdo(m) {
    const n = Math.min(60, (this.estado.recuerdos || []).length);
    if (m.userData.nHojas === n) return;
    if (m.userData.hojas) {
      m.remove(m.userData.hojas);
      m.userData.hojas.traverse(o => o.isMesh && o.material.dispose());
    }
    const g = new THREE.Group();
    const geo = this.geoHoja || (this.geoHoja = new THREE.SphereGeometry(0.05, 8, 6));
    const colores = [0xf4a3b0, 0xf2d06b, 0x8fd08a, 0xe58f9e, 0xb39ddb];
    for (let i = 0; i < n; i++) {
      const a = i * 2.399;
      const y = 1.0 + ((i * 0.37) % 1) * 0.5;
      const r = 0.3 * Math.sin(Math.PI * (y - 0.95) / 0.6) + 0.05;
      const hoja = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: colores[i % colores.length], roughness: 0.6 }));
      hoja.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      hoja.scale.set(1, 0.6, 1.3);
      hoja.castShadow = true;
      g.add(hoja);
    }
    m.add(g);
    m.userData.hojas = g;
    m.userData.nHojas = n;
  }

  marcaGarras(m) {
    const ud = m.userData;
    if (ud.marcaMesh) {
      m.remove(ud.marcaMesh);
      ud.marcaMesh.traverse(o => o.geometry && o.geometry.dispose());
      ud.marcaMesh = null;
    }
    const marca = ud.datos && ud.datos.marca;
    if (!marca) return;
    m.updateWorldMatrix(true, true);
    const inv = m.matrixWorld.clone().invert();
    const caja = new THREE.Box3();
    for (const o of ud.todas || []) {
      if (!o.geometry) continue;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      caja.union(o.geometry.boundingBox.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)));
    }
    if (caja.isEmpty()) return;
    const padre = m.parent || m;
    const gato = m.worldToLocal(padre.localToWorld(new THREE.Vector3(marca.x, 0, marca.z)));
    const cen = caja.getCenter(new THREE.Vector3());
    const tam = caja.getSize(new THREE.Vector3());
    const dx = (gato.x - cen.x) / Math.max(0.05, tam.x), dz = (gato.z - cen.z) / Math.max(0.05, tam.z);
    const enX = Math.abs(dx) > Math.abs(dz);
    const g = new THREE.Group();
    const mat = MAT_GARRA || (MAT_GARRA = new THREE.MeshStandardMaterial({ color: 0x3b2418, roughness: 1, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }));
    const alto = Math.min(0.2, tam.y * 0.45);
    const y = THREE.MathUtils.clamp(0.28, caja.min.y + alto * 0.6, caja.max.y - alto * 0.6);
    for (let k = 0; k < 4; k++) {
      const raya = new THREE.Mesh(new THREE.PlaneGeometry(0.011, alto * (0.75 + (k % 2) * 0.25)), mat);
      raya.position.set((k - 1.5) * 0.032, (k % 2) * 0.015, 0);
      raya.rotation.z = 0.18 + (k - 1.5) * 0.03;
      g.add(raya);
    }
    if (enX) {
      g.position.set(dx > 0 ? caja.max.x + 0.004 : caja.min.x - 0.004, y, THREE.MathUtils.clamp(gato.z, caja.min.z + 0.08, caja.max.z - 0.08));
      g.rotation.y = Math.PI / 2;
    } else {
      g.position.set(THREE.MathUtils.clamp(gato.x, caja.min.x + 0.08, caja.max.x - 0.08), y, dz > 0 ? caja.max.z + 0.004 : caja.min.z - 0.004);
    }
    g.userData.noSeleccion = true;
    m.add(g);
    ud.marcaMesh = g;
  }

  actualizar(dt) {
    this.t += dt;
    this.tDibujo = (this.tDibujo || 0) + dt;
    const dibujar = this.tDibujo > 1 / 12;
    if (dibujar) this.tDibujo = 0;
    this.tLento = (this.tLento || 0) + dt;
    const lento = this.tLento > 2;
    if (lento) this.tLento = 0;
    this.tTele = (this.tTele || 0) - dt;
    if (this.tTele <= 0) {
      this.tTele = 0.35 + Math.random() * 0.4;
      const tele = this.ctx.gestor.muebles.find(x => x.userData.def.id === 'tele' && x.userData.encendido);
      const tapado = document.querySelector('#minijuego.abierto, #juego.abierto, #arcade, #zarpazo, .hoja.abierta') || document.hidden;
      if (tele && !tapado && !(this.ctx.visitando && this.ctx.visitando())) this.ctx.sonido.murmulloTele(Math.random() < 0.18 ? 1 : 0);
    }
    let llovio = false;
    if (lento) {
      for (const sp of this.ctx.escena.children.filter(o => o.isSprite && o.userData.mueble)) {
        if (!this.ctx.gestor.muebles.includes(sp.userData.mueble)) this.quitarSed(sp.userData.mueble);
      }
    }
    for (const m of this.ctx.gestor.muebles) {
      const def = m.userData.def;
      if (def.id === 'tele' && dibujar) this.dibujarTele(m);
      if (lento && def.huerto) this.aplicarHuerto(m);
      if (lento && def.ordenador) this.ordenador(m);
      if (lento && def.id === 'arbol-recuerdos') this.hojasRecuerdo(m);
      if (lento && def.id === 'mapa-mundi') this.pintarMapa(m);
      if (PLANTAS.includes(def.id)) {
        if (lento) {
          this.aplicarPlanta(m);
          if (this.ctx.lloviendo && this.ctx.lloviendo() && this.regarPlanta(m, true)) llovio = true;
        }
        this.marcarSed(m, m.userData.datos || {});
        const obj = m.userData.escalaPlanta || 1;
        const vis = m.userData.escalaVis ?? obj;
        m.userData.escalaVis = Math.abs(vis - obj) < 0.002 ? obj : vis + (obj - vis) * Math.min(1, dt * 2.5);
        const tirado = m.userData.datos && m.userData.datos.tirado;
        m.userData.balanceo = !tirado;
        if (!tirado) {
          const mustia = m.userData.mustia;
          const viento = this.ctx.exterior && this.ctx.exterior() ? 0.035 : 0.012;
          const fase = (m.position.x * 1.7 + m.position.z) || 0;
          m.rotation.z = (mustia ? 0.09 : 0) + Math.sin(this.t * 1.3 + fase) * viento;
          m.rotation.x = Math.sin(this.t * 0.9 + fase * 1.3) * viento * 0.6;
          m.position.y = m.userData.base;
        }
      }
      if (lento && m.userData.datos && (m.userData.datos.marca || m.userData.datos.aranazos)) {
        delete m.userData.datos.marca;
        delete m.userData.datos.aranazos;
      }
      if (lento && m.userData.marcaMesh) this.marcaGarras(m);
      if (lento && BLANDOS.includes(def.como || def.id)) {
        const nivel = this.desgaste(m).desgaste;
        if (m.userData.desgasteVisto !== nivel) {
          m.userData.desgasteVisto = nivel;
          this.ctx.gestor.aplicarApariencia(m);
        }
      }
      if (def.id === 'acuario') this.animarAcuario(m, dt);
      if (def.id === 'reloj-pie' && m.userData.mallas) {
        const ms = m.userData.mallas;
        const a = Math.sin(this.t * Math.PI) * 0.22;
        if (ms[5]) { ms[5].rotation.z = a; ms[5].position.x = Math.sin(a) * 0.25; }
        if (ms[6]) ms[6].position.x = Math.sin(a) * 0.5;
      }
      if ((def.como || def.id) === 'tocadiscos' && m.userData.mallas && this.musica && this.musica.m === m) {
        for (const i of [1, 2]) if (m.userData.mallas[i]) m.userData.mallas[i].rotation.y += dt * 3.5;
      }
      if (def.id === 'ventilador' && m.userData.mallas && m.userData.encendido !== false) {
        for (const i of [3, 4]) if (m.userData.mallas[i]) m.userData.mallas[i].rotation.z += dt * 14;
      }
      if (def.id === 'pecera' && m.userData.mallas) {
        const ms = m.userData.mallas;
        if (ms[2]) { ms[2].position.x = Math.sin(this.t * 0.9) * 0.08; ms[2].rotation.y = Math.cos(this.t * 0.9) > 0 ? 0 : Math.PI; }
        if (ms[3]) { ms[3].position.x = Math.sin(this.t * 1.3 + 2) * 0.07; ms[3].position.y = 0.15 + Math.sin(this.t * 0.7) * 0.03; }
      }
      if (def.id === 'jaula' && m.userData.mallas) {
        const ms = m.userData.mallas;
        const salto = Math.max(0, Math.sin(this.t * 3)) ** 8 * 0.06;
        if (ms[6]) ms[6].position.y = 1.36 + salto;
        if (ms[7]) ms[7].position.y = 1.37 + salto;
      }
      if (def.id === 'estanque' && m.userData.mallas) {
        const ms = m.userData.mallas;
        for (const [i, R, w, f] of [[2, 0.3, 0.55, 0], [3, 0.2, -0.8, 2]]) {
          if (!ms[i]) continue;
          const a = this.t * w + f;
          ms[i].position.x = Math.cos(a) * R;
          ms[i].position.z = Math.sin(a) * R;
          ms[i].rotation.y = w > 0 ? -a - Math.PI / 2 : Math.PI / 2 - a;
        }
      }
      if (def.id === 'bebedero' && m.userData.mallas && m.userData.mallas[3]) {
        const b = m.userData.mallas[3];
        const T = 22, x = this.t + m.position.x * 7.3 + m.position.z * 3.1;
        const f = ((x % T) + T) % T;
        if (f < 10) b.visible = false;
        else {
          b.visible = true;
          let dx = 0, dy = 0, dz = 0, rz = 0;
          if (f < 11.5) {
            const k = 1 - (f - 10) / 1.5;
            dx = 1.4 * k; dy = 1.1 * k * k + Math.sin(f * 40) * 0.015 * k; dz = 0.7 * k; rz = -0.25 * k;
          } else if (f < 20.5) {
            const s = f - 11.5;
            rz = Math.max(0, Math.sin(s * 1.7)) ** 6 * 0.75;
            dy = Math.max(0, Math.sin(s * 5.3)) ** 20 * 0.03;
          } else {
            const u = (f - 20.5) / 1.5;
            dx = -1.5 * u; dy = 1.2 * u * u + 0.05 * u + Math.sin(f * 40) * 0.015 * u; dz = -0.6 * u; rz = -0.3 * u;
          }
          b.position.set(0.215 + dx, 0.905 + dy, dz);
          b.rotation.z = rz;
        }
      }
      if (def.id === 'brasero' && m.userData.mallas && m.userData.mallas[1]) {
        const fu = m.userData.mallas[1];
        fu.visible = !!m.userData.encendido;
        fu.scale.y = 1 + Math.sin(this.t * 9) * 0.08 + Math.sin(this.t * 23) * 0.05;
      }
      if (def.id === 'horno-pizza' && m.userData.mallas && m.userData.mallas[2]) {
        const fu = m.userData.mallas[2];
        fu.visible = !!m.userData.encendido;
        fu.scale.y = 1 + Math.sin(this.t * 8) * 0.1 + Math.sin(this.t * 21) * 0.05;
      }
      if (def.id === 'holograma' && m.userData.mallas && m.userData.mallas[1]) {
        const h = m.userData.mallas[1];
        h.visible = !!m.userData.encendido;
        h.rotation.y += dt * 0.6;
      }
      if (def.id === 'jacuzzi' && m.userData.mallas) {
        m.userData.mallas.slice(2, 5).forEach((b, i) => { b.position.y = 0.6 + Math.abs(Math.sin(this.t * 2.2 + i * 1.7)) * 0.05; });
      }
    }
    if (llovio) {
      (this.ctx.ui.avisoSuave || this.ctx.ui.aviso).call(this.ctx.ui, '🌧️ La lluvia ha regado las plantas');
      this.ctx.guardar();
    }
    if (this.musica && !this.ctx.gestor.muebles.includes(this.musica.m)) this.alternarMusica();
    if (lento) this.propsPlanes();
  }
}
