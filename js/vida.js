import { paga } from './balance.js';
import { enSala } from './medidas.js';
import * as THREE from 'three';
import { crearPersonaje, animarPersonaje } from './personajes.js';
import { crearExclamacion } from './telefono.js';
import { CATALOGO } from './catalogo.js';
import { EVENTOS, elegirEvento, atenderEvento } from './vecinos.js';

const VISITANTES = {
  mateo: { nombre: 'Mateo, el vecino', saludo: 'Buenas… ¿me prestáis un poco de sal?' },
  sol: { nombre: 'Sol, vuestra amiga', saludo: '¡Sorpresaaa! Venía a cotillear la casa 👀' },
  amigos: { nombre: 'Dani, un colega', saludo: '¡Ey! ¿Qué tal la casita?' },
  lola: { nombre: 'Pilar', saludo: '¡Hola! Os traigo una cosita de la tienda.' },
  ramon: { nombre: 'Don Ramón', saludo: 'Buenas, chavales. Subía a ver qué tal os va…' }
};

const FRASES_LORO = ['¡Hola guapa!', '¡Te quiero!', '¿Qué hay de cena?', '¡Limpia, limpia!', '¡Pilar! ¡Pilar!', '¡Qué bonita casa!', '¡A dormir!', '¡Galletita!', '¡Cuchi cuchi!'];

const CARTAS_PILAR = [
  'Un truco: las plantas y las lámparas hacen la casa mucho más acogedora. ¡Y las fotos vuestras también!',
  'Si regáis las plantas cada día, crecen preciosas. Si no, se ponen mustias…',
  'Los fines de semana monto el mercadillo con cosas que no veréis en la tienda normal.',
  '¿Sabíais que os puedo encargar cualquier mueble en el color que queráis? Tocad la paleta 🎨 en la tienda.',
  'Las mascotas con buen humor no hacen trastadas. ¡Dadles mimos!',
  'Si el sofá se ve viejo, se puede tapizar. Queda como nuevo.'
];

const POSTALES = [
  { de: 'Mamá', texto: 'Os echo de menos. Os mando unas monedillas para algo bonito para la casa. ¡Besos!', monedas: 40 },
  { de: 'La abuela', texto: 'Qué alegría que tengáis vuestra casita. Comed bien, ¿eh? Aquí va un regalito.', monedas: 60 },
  { de: 'Sol', texto: 'Desde la playa 🏖️ ¡Ojalá estuvierais aquí! Os traeré un recuerdo.', monedas: 25 },
  { de: 'Mateo, el vecino', texto: 'Gracias por la sal del otro día. Os dejo esto por las molestias.', monedas: 30 }
];

function hoyClave() {
  return new Date().toDateString();
}

function azarDia(n) {
  let x = 0;
  for (const c of hoyClave()) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return x % n;
}

export class Vida {
  constructor(ctx) {
    this.ctx = ctx;
    this.t = 0;
    this.tLento = 0;
    this.visitante = null;
    this.mantas = new Map();
    this.gotera = null;
    this.tartas = [];
  }

  get estado() {
    return this.ctx.estado;
  }

  tarde() {
    const h = this.ctx.ambiente.hora;
    return h >= 23 || h < 7;
  }

  bocadillo(pos, texto) {
    const p = this.ctx.pantalla(pos);
    const el = document.createElement('div');
    el.className = 'bocadillo-3d';
    el.textContent = texto;
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  dormir() {
    const tarde = this.tarde();
    for (const m of this.ctx.gestor.muebles) {
      if ((m.userData.def.como || m.userData.def.id) !== 'sofa') continue;
      let manta = this.mantas.get(m);
      if (tarde && !manta) {
        manta = new THREE.Group();
        const tela = new THREE.MeshStandardMaterial({ color: 0xe8a8b8, roughness: 0.95 });
        const encima = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.6), tela);
        encima.position.set(0.45, 0.52, 0.12);
        encima.rotation.y = 0.15;
        const cae = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.04), tela);
        cae.position.set(0.47, 0.36, 0.44);
        cae.rotation.y = 0.15;
        const rayas = new THREE.Mesh(new THREE.BoxGeometry(0.71, 0.045, 0.08), new THREE.MeshStandardMaterial({ color: 0xf7f3e8, roughness: 0.95 }));
        rayas.position.set(0.45, 0.52, 0.12);
        rayas.rotation.y = 0.15;
        manta.add(encima, cae, rayas);
        manta.traverse(o => { if (o.isMesh) o.castShadow = true; });
        m.add(manta);
        this.mantas.set(m, manta);
      } else if (!tarde && manta) {
        m.remove(manta);
        this.mantas.delete(m);
      }
    }
    for (const [m, manta] of this.mantas) if (!this.ctx.gestor.muebles.includes(m)) this.mantas.delete(m);
    if (tarde) {
      for (const p of this.ctx.mascotas.lista) {
        if (p.estado !== 'dormir' && p.energia > 25) p.energia = 25;
      }
    }
  }

  loroYDragon() {
    for (const m of this.ctx.mascotas.lista) {
      if (m.estado === 'dormir') continue;
      if (m.especie === 'loro' && Math.random() < 0.25) {
        const extra = [];
        const p = this.estado.pareja;
        if (p) extra.push(...p.nombres.filter(Boolean).map(n => `¡${n}! ¡${n}!`));
        for (const n of (this.estado.notas || []).slice(-3)) extra.push(n.texto.split(/[.!?]/)[0].slice(0, 28));
        const frases = [...FRASES_LORO, ...extra];
        this.bocadillo(new THREE.Vector3(m.grupo.position.x, 0.9, m.grupo.position.z), `🦜 ${frases[Math.floor(Math.random() * frases.length)]}`);
      }
      if (m.especie === 'dragon' && (m.estado === 'feliz' || m.estado === 'jugar' || Math.random() < 0.15)) {
        this.ctx.particula('🔥', m, 2);
      }
    }
  }

  revisarVisita() {
    const v = this.estado.visita;
    if (v && Date.now() > v.hasta) {
      const nombre = VISITANTES[v.quien] ? VISITANTES[v.quien].nombre : 'La visita';
      this.estado.visita = null;
      this.salirVisitante();
      this.ctx.chip();
      if (!v.dentro) this.ctx.ui.aviso(`😤 ${nombre} se ha cansado de esperar en el ascensor y se ha ido`);
      return;
    }
    if (v && !v.dentro && !v.avisoCansado && v.hasta - Date.now() < 4 * 60000) {
      v.avisoCansado = true;
      this.ctx.sonido.mascota();
      this.ctx.ui.aviso(`⏳ ${VISITANTES[v.quien] ? VISITANTES[v.quien].nombre : 'La visita'} se está cansando de esperar en el ascensor. ¡Tocadle para que pase!`);
    }
    if (v && !this.visitante && this.puedeVisitar()) this.ponerVisitante(v.quien);
    if (v) return;
    if (window.__guiaActiva && window.__guiaActiva()) return;
    const ultima = this.estado.ultimaVisita || 0;
    const h = this.ctx.ambiente.hora;
    if (h < 9 || h > 23 || Date.now() - ultima < 1.5 * 3600000) return;
    if (Date.now() - ultima < 6 * 3600000 && Math.random() > 0.03) return;
    const ids = Object.keys(VISITANTES).filter(q => q !== this.estado.ultimoVisitante);
    this.forzarVisita(ids[Math.floor(Math.random() * ids.length)]);
  }

  forzarVisita(quien, ev = null) {
    if (!VISITANTES[quien]) return;
    ev = ev && EVENTOS[ev] ? ev : elegirEvento(quien);
    this.estado.visita = { quien, ev, hasta: Date.now() + 20 * 60000 };
    this.estado.ultimaVisita = Date.now();
    this.estado.ultimoVisitante = quien;
    this.ctx.guardar();
    if (this.puedeVisitar()) this.ponerVisitante(quien, true);
    this.ctx.sonido.mascota();
    this.ctx.ui.aviso(`🛗 ${VISITANTES[quien].nombre} está en el ascensor esperando · Tocadle para que pase`);
    if (this.ctx.avisarPareja) this.ctx.avisarPareja('visita', `🛗 ${VISITANTES[quien].nombre} está esperando en el ascensor. ¡Abridle!`);
    if (this.ctx.programarRecordatorios) this.ctx.programarRecordatorios();
    this.ctx.chip();
  }

  puedeVisitar() {
    const s = this.ctx.sala;
    return !!(s && s.ascensor && s.ascensor.visible);
  }

  nombreVisitante(quien) {
    return VISITANTES[quien] ? VISITANTES[quien].nombre : '';
  }

  visitaRemota() {
    const v = this.estado.visita;
    if (!v || !VISITANTES[v.quien]) {
      this.quitarVisitante();
      return;
    }
    if (this.puedeVisitar() && !this.visitante) this.ponerVisitante(v.quien);
    if (v.dentro && this.visitante && !this.visitante.userData.dentro) this.colocarDentro();
    if (v.dentro) return;
    this.ctx.sonido.mascota();
    this.ctx.ui.aviso(`🛗 ${VISITANTES[v.quien].nombre} está en el ascensor esperando · Tocadle para que pase`);
    this.ctx.chip();
  }

  terminarVisita() {
    this.estado.visita = null;
    this.salirVisitante();
    this.ctx.registrar('visita');
    this.ctx.refrescarHud();
    this.ctx.guardar();
    this.ctx.chip();
  }

  puntosAsc() {
    const sala = this.ctx.sala;
    const c = sala.posAscensor(false);
    const l = sala.posAscensor(true);
    const t = new THREE.Vector3(c.x + sala.ASC.D / 2 + 0.05 + sala.ASC.GROSOR / 2, 0, c.z);
    return { cabina: c, umbral: t, dentro: l };
  }

  async saltarPaquetes(p, a, b, alto, hablar = true) {
    const sala = this.ctx.sala;
    if (p.userData.kenney) animarPersonaje(p, 'idle');
    p.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
    await sala.esperarAsc(0.15);
    const pico = Math.max(0.35, alto + 0.22);
    const n = 20;
    if (this.ctx.sonido.tono) this.ctx.sonido.tono(520, 0, 0.12, { tipo: 'triangle', volumen: 0.04, hasta: 880 });
    for (let k = 1; k <= n; k++) {
      const u = k / n;
      p.position.x = a.x + (b.x - a.x) * u;
      p.position.z = a.z + (b.z - a.z) * u;
      p.position.y = Math.sin(u * Math.PI) * pico;
      await sala.esperarAsc(0.025);
    }
    p.position.y = 0;
    if (hablar) {
      const frases = [
        '¡Uy! Deberíais recoger ese paquete antes de que alguien lo pise.',
        '¡Casi me mato con la caja! Recogedla, anda.',
        '¿Quién deja los paquetes en la puerta? ¡Que alguien va a tropezar!',
        '¡Hop! Menos mal que tengo buenas piernas…',
        'Ese paquete en medio es una trampa mortal, ¿eh?',
        '¡Qué salto! Guardad el paquete antes de que lo pise alguien.',
        'Ojo con la caja de la entrada, que por poco me la llevo por delante.',
        '¿Habéis puesto una carrera de obstáculos en la entrada o qué?'
      ];
      this.bocadillo(new THREE.Vector3(p.position.x, 2.1, p.position.z), frases[Math.floor(Math.random() * frases.length)]);
    }
  }

  caminar(p, puntos, vel = 1.15) {
    return new Promise(res => {
      if (!p || !puntos.length) return res();
      this.paseos = (this.paseos || []).filter(x => x.p !== p);
      this.paseos.push({ p, puntos: puntos.map(v => v.clone()), i: 0, vel, res });
    });
  }

  moverPaseos(dt) {
    if (!this.paseos || !this.paseos.length) return;
    for (const w of [...this.paseos]) {
      const p = w.p;
      const obj = w.puntos[w.i];
      if (!p.parent || !obj) {
        this.paseos.splice(this.paseos.indexOf(w), 1);
        if (p.userData.kenney) animarPersonaje(p, 'idle');
        w.res();
        continue;
      }
      const dx = obj.x - p.position.x;
      const dz = obj.z - p.position.z;
      const d = Math.hypot(dx, dz);
      const paso = w.vel * dt;
      if (d > 0.001) {
        const ang = Math.atan2(dx, dz);
        let dif = ang - p.rotation.y;
        dif = Math.atan2(Math.sin(dif), Math.cos(dif));
        p.rotation.y += dif * Math.min(1, dt * 12);
      }
      if (p.userData.kenney) animarPersonaje(p, 'walk');
      if (d <= paso) {
        p.position.x = obj.x;
        p.position.z = obj.z;
        w.i++;
        if (w.i >= w.puntos.length) {
          this.paseos.splice(this.paseos.indexOf(w), 1);
          if (p.userData.kenney) animarPersonaje(p, 'idle');
          w.res();
        }
      } else {
        p.position.x += dx / d * paso;
        p.position.z += dz / d * paso;
      }
    }
  }

  ponerVisitante(quien, llegar = false) {
    this.quitarVisitante();
    const p = crearPersonaje(quien);
    const sala = this.ctx.sala;
    const v = this.estado.visita;
    const fuera = sala && sala.posAscensor ? sala.posAscensor(false) : null;
    if (fuera) {
      p.position.copy(fuera);
      p.rotation.y = Math.PI / 2;
    } else {
      p.position.set(...(([x, z]) => [x, 0, z])(enSala(1.0, 2.35)));
      p.rotation.y = Math.PI;
    }
    const exc = crearExclamacion(0.3);
    exc.position.y = 1.4;
    p.add(exc);
    p.userData.exclamacion = exc;
    this.ctx.escena.add(p);
    this.visitante = p;
    if (sala && sala.puertaAscensor) sala.puertaAscensor(false);
    if (v && v.dentro) {
      this.colocarDentro();
      return;
    }
    if (llegar && fuera && sala.usarAscensor && sala.ascensor.visible) {
      p.visible = false;
      p.userData.viajando = true;
      sala.usarAscensor(async () => {
        await sala.puertasAsc(false);
        await sala.moverCabina(-3, 1.3);
        if (this.visitante !== p) return;
        p.position.y = -3;
        p.visible = true;
        await sala.moverCabina(0, 1.9, [p]);
        p.userData.viajando = false;
        this.ctx.sonido.tono && this.ctx.sonido.tono(1175, 0, 0.25, { tipo: 'sine', volumen: 0.05 });
      });
    }
  }

  sitioDentro() {
    const sala = this.ctx.sala;
    const base = sala.posAscensor(true);
    const libre = this.ctx.mascotas && this.ctx.mascotas.libreChoque ? this.ctx.mascotas.libreChoque() : null;
    if (!libre) return base;
    for (const dx of [0, 0.5, 1.0, 1.5]) {
      for (const dz of [0, 0.5, -0.5, 1.0]) {
        const x = base.x + dx, z = base.z + dz;
        if (libre(x, z, { r: 0.28 })) return new THREE.Vector3(x, 0, z);
      }
    }
    let mejor = null;
    for (let x = -6; x <= 6; x += 0.25) for (let z = -6; z <= 6; z += 0.25) {
      if (!libre(x, z, { r: 0.28 })) continue;
      const d = Math.hypot(x - base.x, z - base.z);
      if (!mejor || d < mejor.d) mejor = { x, z, d };
    }
    return mejor ? new THREE.Vector3(mejor.x, 0, mejor.z) : base;
  }

  reubicar() {
    const p = this.visitante;
    const sala = this.ctx.sala;
    if (!p || !sala || !sala.posAscensor || p.userData.saliendo) return;
    if (!this.puedeVisitar()) {
      p.visible = false;
      return;
    }
    if (this.entrando || (this.paseos || []).some(w => w.p === p)) return;
    if (p.userData.dentro) {
      this.colocarDentro();
      return;
    }
    if (p.userData.viajando) return;
    p.position.copy(sala.posAscensor(false));
    p.position.y = 0;
    p.rotation.y = Math.PI / 2;
    p.visible = true;
  }

  colocarDentro() {
    const sala = this.ctx.sala;
    if (!this.visitante || !sala || !sala.posAscensor) return;
    this.visitante.position.copy(this.sitioDentro());
    this.visitante.rotation.y = Math.PI / 2;
    this.visitante.userData.dentro = true;
    this.visitante.userData.viajando = false;
    this.visitante.visible = true;
  }

  entrarVisitante() {
    const sala = this.ctx.sala;
    const p = this.visitante;
    if (!p || !sala || !sala.posAscensor || p.userData.dentro) return Promise.resolve();
    if (this.entrando) return this.entrando;
    this.entrando = (async () => {
      const espera = Date.now();
      while (p.userData.viajando && Date.now() - espera < 6000) await sala.esperarAsc(0.1);
      p.userData.viajando = false;
      p.visible = true;
      p.position.y = 0;
      sala.puertaAscensor(true);
      this.ctx.sonido.tono && this.ctx.sonido.tono(988, 0, 0.18, { tipo: 'sine', volumen: 0.05 });
      await sala.esperarAsc(0.55);
      const { umbral, dentro } = this.puntosAsc();
      const hasta = this.sitioDentro();
      const en = this.ctx.entregas;
      if (en && en.enMedio && en.enMedio()) {
        await this.caminar(p, [umbral]);
        await this.saltarPaquetes(p, umbral, new THREE.Vector3(dentro.x + 0.25, 0, dentro.z), en.altoPila());
        await this.caminar(p, [hasta]);
      } else await this.caminar(p, [umbral, dentro, hasta]);
      p.userData.dentro = true;
      this.entrando = null;
      setTimeout(() => sala.puertaAscensor && sala.puertaAscensor(false), 300);
    })();
    return this.entrando;
  }

  salirVisitante() {
    const p = this.visitante;
    const sala = this.ctx.sala;
    this.visitante = null;
    this.entrando = null;
    if (!p) return;
    if (!p.parent || !sala || !sala.usarAscensor || !sala.ascensor.visible) {
      if (p.parent) p.parent.remove(p);
      return;
    }
    if (p.userData.exclamacion) p.userData.exclamacion.visible = false;
    p.userData.saliendo = true;
    this.saliente = p;
    const { cabina, umbral, dentro } = this.puntosAsc();
    const fuera = p.userData.dentro;
    sala.usarAscensor(async () => {
      if (fuera) {
        const en = this.ctx.entregas;
        const pisa = en && en.enMedio && en.enMedio();
        await this.caminar(p, [pisa ? new THREE.Vector3(dentro.x + 0.25, 0, dentro.z) : dentro], 1.2);
        sala.puertaAscensor(true);
        await sala.esperarAsc(0.6);
        if (pisa) {
          await this.saltarPaquetes(p, p.position.clone(), umbral, en.altoPila(), false);
          await this.caminar(p, [cabina], 1.2);
        } else await this.caminar(p, [umbral, cabina], 1.2);
        await this.caminar(p, [new THREE.Vector3(cabina.x + 0.05, 0, cabina.z)], 0.4);
      }
      await sala.puertasAsc(false);
      this.ctx.sonido.tono && this.ctx.sonido.tono(784, 0, 0.2, { tipo: 'sine', volumen: 0.04 });
      await sala.moverCabina(-3, 1.8, [p]);
      if (p.parent) p.parent.remove(p);
      if (this.saliente === p) this.saliente = null;
      await sala.esperarAsc(0.6);
      await sala.moverCabina(0, 1.6);
    });
  }

  quitarVisitante() {
    if (this.visitante) {
      if (this.visitante.parent) this.visitante.parent.remove(this.visitante);
      this.visitante = null;
    }
    this.entrando = null;
    if (this.ctx.sala && this.ctx.sala.puertaAscensor) this.ctx.sala.puertaAscensor(false);
  }

  async atenderVisita() {
    let v = this.estado.visita;
    if (!v || this.reclamando) return;
    const claveVisita = this.estado.ultimaVisita || 0;
    this.reclamando = true;
    const mio = !window.turnoUnico || (await window.turnoUnico(`vis:${claveVisita}`));
    this.reclamando = false;
    if (!mio || !this.estado.visita || (this.estado.ultimaVisita || 0) !== claveVisita) return;
    v = this.estado.visita;
    const claveT = `vis:${claveVisita}`;
    const perdido = () => window.turnoPerdido && window.turnoPerdido(claveT);
    if (!v.dentro) {
      await this.entrarVisitante();
      if (perdido()) return;
      if (!this.estado.visita || (this.estado.ultimaVisita || 0) !== claveVisita) return;
      v = this.estado.visita;
      v.dentro = true;
      v.hasta = Math.max(v.hasta, Date.now() + 10 * 60000);
      this.ctx.guardar();
      if (this.ctx.programarRecordatorios) this.ctx.programarRecordatorios();
    }
    const info = VISITANTES[v.quien];
    if (v.ev && v.ev !== 'saludo' && EVENTOS[v.ev]) {
      v.hasta = Math.max(v.hasta, Date.now() + 5 * 60000);
      atenderEvento(this, v, info.nombre);
      return;
    }
    const a = this.ctx.acogedor();
    const opinion = a >= 75 ? '¡Madre mía, qué casa más bonita! Se nota que la cuidáis.' : a >= 50 ? 'Está quedando muy apañada. ¡Un par de plantas más y perfecta!' : 'Bueno… le falta cariño, pero vais por buen camino.';
    const monedas = paga(30 + Math.round(a / 2));
    const baratos = CATALOGO.filter(d => d.enTienda !== false && !d.temporada && d.precio <= 120 && d.categoria === 'deco');
    const regalo = Math.random() < 0.4 ? baratos[Math.floor(Math.random() * baratos.length)] : null;
    this.ctx.ui.dialogo({
      imagen: this.ctx.miniaturas.personaje(v.quien), personaje: true,
      titulo: info.nombre,
      texto: `${info.saludo} ${opinion} ${regalo ? `Os he traído ${regalo.nombre.toLowerCase()}.` : `Tomad, ${monedas} monedas para la casa.`}`,
      botones: [{
        texto: '¡Gracias por venir! 💕', tipo: 'primario', accion: () => {
          if (perdido()) return;
          if (regalo) {
            this.ctx.inventario.anadir(regalo.id, regalo.colores ? 0 : null);
            this.ctx.ui.pintarInventario(this.ctx.inventario);
          } else this.estado.monedas += monedas;
          this.estado.visita = null;
          this.salirVisitante();
          this.ctx.registrar('visita');
          this.ctx.refrescarHud();
          this.ctx.guardar();
          this.ctx.chip();
          this.ctx.sonido.premio();
        }
      }]
    });
  }

  revisarAveria() {
    const a = this.estado.averia;
    if (a) {
      this.mostrarAveria(a.tipo);
      return;
    }
    this.mostrarAveria(null);
    const ultima = this.estado.ultimaAveria || Date.now() - 12 * 3600000;
    if (this.estado.ultimaAveria === undefined) this.estado.ultimaAveria = ultima;
    if (Date.now() - ultima < 30 * 3600000 || Math.random() > 0.05) return;
    if (window.__guiaActiva && window.__guiaActiva()) return;
    const tipo = Math.random() < 0.5 ? 'gotera' : 'luz';
    this.estado.averia = { tipo, desde: Date.now() };
    this.estado.ultimaAveria = Date.now();
    this.ctx.guardar();
    this.ctx.sonido.error();
    this.ctx.ui.aviso(tipo === 'gotera' ? '💧 ¡Hay una gotera! Tocad el charco para arreglarla' : '⚡ ¡Se ha ido la luz! Tocad el cuadro eléctrico de la pared');
    this.ctx.chip();
  }

  mostrarAveria(tipo) {
    if (tipo === 'gotera' && !this.gotera) {
      const g = new THREE.Group();
      const charco = new THREE.Mesh(new THREE.CircleGeometry(0.35, 24), new THREE.MeshStandardMaterial({ color: 0x9fc4e0, roughness: 0.1, transparent: true, opacity: 0.6, depthWrite: false }));
      charco.rotation.x = -Math.PI / 2;
      charco.position.y = 0.006;
      charco.scale.set(1, 0.7, 1);
      const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 10), new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.5, roughness: 0.4 }));
      tubo.rotation.z = Math.PI / 2;
      tubo.position.set(0, 2.45, -0.25);
      const gota = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshStandardMaterial({ color: 0x9fd0ff, roughness: 0.1 }));
      gota.position.set(0, 2.4, -0.25);
      g.add(charco, tubo, gota);
      g.position.set(...(([x, z]) => [x, 0, z])(enSala(-2.4, -2.5)));
      g.userData.gota = gota;
      const exc = crearExclamacion(0.3);
      exc.position.y = 0.6;
      g.add(exc);
      g.userData.exclamacion = exc;
      this.ctx.escena.add(g);
      this.gotera = g;
    } else if (tipo !== 'gotera' && this.gotera) {
      this.ctx.escena.remove(this.gotera);
      this.gotera = null;
    }
    if (tipo === 'luz' && !this.cuadroLuz && this.ctx.sala) {
      const g = new THREE.Group();
      const caja = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.1), new THREE.MeshStandardMaterial({ color: 0xd8d4cc, roughness: 0.5 }));
      caja.position.z = 0.05;
      const tapa = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.02), new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.4, roughness: 0.4 }));
      tapa.position.set(0, 0.03, 0.11);
      const rayo = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.01), new THREE.MeshStandardMaterial({ color: 0xf2c84b, emissive: 0xf2c84b, emissiveIntensity: 0.6 }));
      rayo.position.set(0, 0.03, 0.125);
      rayo.rotation.z = 0.5;
      const zona = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.3), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
      zona.position.z = 0.12;
      g.add(caja, tapa, rayo, zona);
      const exc = crearExclamacion(0.3);
      exc.position.y = 0.45;
      g.add(exc);
      g.userData.exclamacion = exc;
      g.position.set(this.xCuadroLuz(), 1.95, this.ctx.sala.cara);
      this.ctx.sala.paredes[0].add(g);
      this.cuadroLuz = g;
    } else if (tipo !== 'luz' && this.cuadroLuz) {
      if (this.cuadroLuz.parent) this.cuadroLuz.parent.remove(this.cuadroLuz);
      this.cuadroLuz = null;
    }
    this.ctx.ambiente.apagon = tipo === 'luz';
  }

  xCuadroLuz() {
    const sala = this.ctx.sala;
    const L = sala.largoPared ? sala.largoPared(0) : 6;
    const lim = L / 2 - 0.35;
    const xv = sala.ventana && sala.ventana.parent ? sala.ventana.position.x : 1;
    const cands = [2.35, lim, -0.6, 0, -lim + 0.5, -lim];
    return cands.find(x => Math.abs(x) <= lim && Math.abs(x - xv) > 1.05) ?? Math.max(-lim, Math.min(lim, xv - 1.1));
  }

  tocable(rayo) {
    if (this.visitante && this.estado.visita) {
      const caja = new THREE.Box3().setFromObject(this.visitante).expandByScalar(0.18);
      if (rayo.ray.intersectsBox(caja) || rayo.intersectObject(this.visitante, true).length) return () => this.atenderVisita();
    }
    const asc = this.ctx.sala && this.ctx.sala.ascensor;
    if (asc && asc.visible && this.ctx.abrirAscensor && (rayo.intersectObject(asc, true).find(h => { for (let o = h.object; o; o = o.parent) if (!o.visible) return false; return true; }) || { object: { userData: {} } }).object.userData.puertaAsc) return () => this.ctx.abrirAscensor();
    const a = this.estado.averia;
    if (a) {
      for (const o of [this.gotera, this.cuadroLuz]) {
        if (o && o.parent && (o.parent.visible !== false) && rayo.intersectObject(o, true).some(h => !h.object.isSprite || true)) return () => this.arreglarAveria();
      }
    }
    return null;
  }

  async arreglarAveria() {
    const a = this.estado.averia;
    if (!a) return;
    const clave = `ave:${a.tipo}:${a.desde || 0}`;
    if (window.turnoUnico && !(await window.turnoUnico(clave))) return;
    const ok = await this.ctx.juegos.jugar(a.tipo === 'gotera' ? 'gotera' : 'luz', { premio: `🪙 13 · ⭐ ${(window.xpDe ? window.xpDe('averia') : 5)}` });
    if (window.turnoPerdido && window.turnoPerdido(clave)) return;
    if (!ok) { if (window.soltarTurno) window.soltarTurno(clave); return; }
    if (!this.estado.averia) return;
    this.estado.averia = null;
    this.mostrarAveria(null);
    this.ctx.ambiente.calcular();
    this.estado.monedas += 13;
    this.ctx.registrar('averia');
    this.ctx.refrescarHud();
    this.ctx.guardar();
    this.ctx.chip();
    this.ctx.ui.aviso(a.tipo === 'gotera' ? '🔧 ¡Tubería arreglada! +13 🪙' : '💡 ¡Ha vuelto la luz! +13 🪙');
  }

  revisarCumples() {
    if (!this.estado.cumplesMascotas) this.estado.cumplesMascotas = {};
    for (const m of this.ctx.mascotas.lista) {
      const meses = Math.floor(m.edadDias() / 30);
      if (meses < 1) continue;
      const clave = `${m.id}-${meses}`;
      if (this.estado.cumplesMascotas[m.id] === meses) continue;
      if (this.ctx.dialogoAbierto()) return;
      this.estado.cumplesMascotas[m.id] = meses;
      this.estado.monedas += 25;
      this.ctx.refrescarHud();
      this.ctx.guardar();
      this.ponerTarta(m);
      this.ctx.sonido.premio();
      this.ctx.ui.dialogo({
        imagen: this.ctx.miniaturas.mascota(m.especie),
        titulo: `🎂 ¡${m.nombre} cumple ${meses} ${meses === 1 ? 'mes' : 'meses'}!`,
        texto: '¡Hay tarta! Pilar os manda 25 monedas para celebrarlo.',
        confeti: true,
        botones: [{ texto: '¡Cumpleaños feliz! 🎉', tipo: 'primario' }]
      });
      this.ctx.recordar(null, '🎂', `${m.nombre} cumplió ${meses} ${meses === 1 ? 'mes' : 'meses'}`);
      void clave;
      return;
    }
  }

  ponerTarta(m) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 20), new THREE.MeshStandardMaterial({ color: 0xf6d8e0 }));
    base.position.y = 0.06;
    const nata = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.03, 20), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    nata.position.y = 0.12;
    const vela = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0x5a9fd6 }));
    vela.position.y = 0.18;
    const llama = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffc040, emissive: 0xffa020, emissiveIntensity: 2 }));
    llama.position.y = 0.235;
    g.add(base, nata, vela, llama);
    g.position.set(m.grupo.position.x + 0.3, 0, m.grupo.position.z + 0.2);
    this.ctx.escena.add(g);
    this.tartas.push({ g, hasta: Date.now() + 3600000 });
  }

  correo() {
    if (!this.estado.correo) this.estado.correo = { lista: [], dia: null };
    const c = this.estado.correo;
    if (c.dia === hoyClave()) return;
    c.dia = hoyClave();
    const tipo = ['pilar', 'catalogo', 'postal'][azarDia(3)];
    const id = `c${Date.now()}`;
    if (tipo === 'pilar') c.lista.push({ id, tipo, de: 'Pilar', titulo: 'Un consejito', texto: CARTAS_PILAR[azarDia(CARTAS_PILAR.length)], t: Date.now() });
    else if (tipo === 'postal') {
      const p = POSTALES[azarDia(POSTALES.length)];
      c.lista.push({ id, tipo, de: p.de, titulo: 'Una postal', texto: p.texto, monedas: p.monedas, t: Date.now() });
    } else {
      const ids = CATALOGO.filter(d => d.enTienda !== false && !d.temporada && !d.exterior && d.precio >= 40).map(d => d.id);
      const elegidos = [ids[azarDia(ids.length)], ids[(azarDia(ids.length) + 7) % ids.length], ids[(azarDia(ids.length) + 13) % ids.length]];
      c.lista.push({ id, tipo, de: 'Tienda de Pilar', titulo: 'Catálogo de ofertas (solo hoy)', texto: 'Hoy tenéis un 25% de descuento en estas cosas:', ofertas: [...new Set(elegidos)], dia: hoyClave(), t: Date.now() });
    }
    c.lista = c.lista.slice(-15);
    this.ctx.guardar();
  }

  noLeidas() {
    return ((this.estado.correo && this.estado.correo.lista) || []).filter(x => !x.leida).length;
  }

  ofertasHoy() {
    const c = this.estado.correo;
    if (!c) return [];
    const cat = c.lista.find(x => x.tipo === 'catalogo' && x.dia === hoyClave());
    return cat ? cat.ofertas : [];
  }

  cartasSinLeer() {
    return ((this.estado.correo && this.estado.correo.lista) || []).filter(x => !x.leida);
  }

  iconoCarta(c) {
    return c.tipo === 'postal' ? '🖼️' : c.tipo === 'catalogo' ? '📰' : '💌';
  }

  abrirCorreo() {
    const { ui } = this.ctx;
    const lista = ((this.estado.correo && this.estado.correo.lista) || []).slice().reverse();
    const cuerpo = ui.abrirGen('📬 Cartas', lista.length ? `<div class="cartas">${lista.map(c => `<button class="carta-correo ${c.leida ? '' : 'nueva'}" data-id="${c.id}"><span>${this.iconoCarta(c)}</span><div><b>${c.titulo}</b><small>De ${c.de} · ${new Date(c.t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</small></div></button>`).join('')}</div>` : '<p class="vacio">Todavía no ha llegado ninguna carta.</p>', this.ctx.abrirTelefono ? () => this.ctx.abrirTelefono() : null);
    cuerpo.querySelectorAll('.carta-correo').forEach(b => b.addEventListener('click', () => {
      const c = this.estado.correo.lista.find(x => x.id === b.dataset.id);
      this.abrirCarta(c, true);
    }));
  }

  abrirCarta(c, desdeLista = false) {
    const { ui, miniaturas } = this.ctx;
    const primera = !c.leida;
    c.leida = true;
    if (primera && c.monedas) {
      this.estado.monedas += paga(c.monedas);
      this.ctx.refrescarHud();
    }
    this.ctx.guardar();
    this.ctx.chip();
    ui.dialogo({
      titulo: c.titulo,
      html: `<div class="nota-papel"><b>De ${c.de}</b>${c.texto}${c.ofertas ? `<div class="ofertas-carta">${c.ofertas.map(id => `<img src="${miniaturas.item(id, 0)}" alt="">`).join('')}</div>` : ''}${c.monedas ? `<small>🪙 +${paga(c.monedas)} monedas</small>` : ''}</div>`,
      botones: c.ofertas && c.dia === hoyClave() ? [{ texto: 'Cerrar', tipo: 'secundario' }, { texto: '🛒 Ir a la tienda', tipo: 'primario', accion: () => ui.abrirTienda('mostrador') }] : [{ texto: 'Cerrar', tipo: 'primario', accion: desdeLista ? () => this.abrirCorreo() : undefined }]
    });
  }

  actualizar(dt) {
    this.t += dt;
    this.moverPaseos(dt);
    if (this.cuadroLuz && this.cuadroLuz.parent) this.cuadroLuz.position.x = this.xCuadroLuz();
    if (this.visitante && !this.visitante.userData.viajando && !this.visitante.userData.kenney) this.visitante.position.y = Math.abs(Math.sin(this.t * 2)) * 0.03;
    for (const o of [this.visitante, this.gotera, this.cuadroLuz]) {
      const e = o && o.userData.exclamacion;
      if (e) e.position.y = (e.userData.y0 ?? (e.userData.y0 = e.position.y)) + Math.sin(this.t * 4) * 0.05;
    }
    if (this.gotera) {
      const g = this.gotera.userData.gota;
      g.position.y -= dt * 2.5;
      if (g.position.y < 0.05) g.position.y = 2.4;
    }
    this.tLento += dt;
    if (this.tLento < 3) return;
    this.tLento = 0;
    this.dormir();
    if (Math.random() < 0.35) this.loroYDragon();
    this.revisarVisita();
    this.revisarAveria();
    this.revisarCumples();
    this.correo();
    for (const t of [...this.tartas]) {
      if (Date.now() > t.hasta) {
        this.ctx.escena.remove(t.g);
        this.tartas.splice(this.tartas.indexOf(t), 1);
      }
    }
  }
}
