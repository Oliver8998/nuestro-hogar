import * as THREE from 'three';

const azar = l => l[Math.floor(Math.random() * l.length)];

export class Viajes {
  constructor(ctx) {
    this.ctx = ctx;
    this.movs = [];
    this.ocupado = false;
    this.tSalida = 150 + Math.random() * 150;
  }

  destinos() {
    const actual = this.ctx.habActual();
    return this.ctx.habsDisponibles().filter(i => i !== actual);
  }

  ascensorOk() {
    const { sala, vida, entregas } = this.ctx;
    return !!(sala.ascensor && sala.ascensor.visible && sala.ascensorLibre() && !(vida.visitante && !vida.visitante.userData.dentro) && !(entregas && entregas.ocupado));
  }

  ventanaOk() {
    const { sala } = this.ctx;
    const v = sala.ventana;
    return !!(v && v.parent && !sala.ventanaRota() && !sala.esExterior());
  }

  mover(m, destino, dur, arco = 0, clip = 'walk') {
    return new Promise(res => {
      const de = m.grupo.position.clone();
      m.viajando = { clip };
      const dx = destino.x - de.x;
      const dz = destino.z - de.z;
      if (Math.hypot(dx, dz) > 0.02) {
        m.angulo = Math.atan2(dx, dz);
        m.grupo.rotation.y = m.angulo;
      }
      this.movs.push({ m, de, a: destino.clone(), t: 0, dur: Math.max(0.05, dur), arco, res });
    });
  }

  esperar(seg) {
    return this.ctx.sala.esperarAsc(seg);
  }

  andarHasta(m, punto, maxSeg = 14) {
    const { mascotas } = this.ctx;
    return new Promise(res => {
      const c = mascotas.celdaEn(punto.x, punto.z);
      let hecho = false;
      const fin = ok => {
        if (hecho) return;
        hecho = true;
        res(ok);
      };
      const directo = () => {
        const d = Math.hypot(punto.x - m.grupo.position.x, punto.z - m.grupo.position.z);
        this.mover(m, new THREE.Vector3(punto.x, 0, punto.z), Math.max(0.3, d / 0.8)).then(() => { m.viajando = null; fin(true); });
      };
      if (m.encima || m.estado === 'saltar') {
        m.encima = null;
        m.salto = null;
        m.alturaBase = 0;
      }
      const ok = mascotas.ir(m, c, () => fin(true));
      if (!ok) directo();
      setTimeout(() => { if (!hecho) { m.ruta = []; directo(); } }, maxSeg * 1000);
    });
  }

  puntosVentana() {
    const v = this.ctx.sala.ventana;
    v.updateMatrixWorld(true);
    const centro = v.getWorldPosition(new THREE.Vector3());
    const dentro = new THREE.Vector3(0, 0, 1).transformDirection(v.parent.matrixWorld).setY(0).normalize();
    const s = v.scale.y || 1;
    const alto = centro.y - 0.6 * s + 0.04;
    const suelo = centro.clone().addScaledVector(dentro, 0.5).setY(0);
    const repisa = centro.clone().addScaledVector(dentro, 0.06).setY(alto);
    const fuera = centro.clone().addScaledVector(dentro, -0.7).setY(alto - 0.1);
    return { suelo, repisa, fuera, dentro };
  }

  puntosAscensor() {
    const { sala } = this.ctx;
    const c = sala.posAscensor(false);
    const d = sala.posAscensor(true);
    const u = new THREE.Vector3(c.x + sala.ASC.D / 2 + 0.05 + sala.ASC.GROSOR / 2, 0, c.z);
    return { cabina: c, umbral: u, dentro: d };
  }

  textoPlanta(i) {
    return this.ctx.nombreSitio(i);
  }

  async salir(m, dest = null) {
    const { mascotas, sala, ui, sonido } = this.ctx;
    const destinos = this.destinos();
    if (!destinos.length) return;
    dest = dest ?? azar(destinos);
    const porAsc = this.ascensorOk() && (!this.ventanaOk() || Math.random() < 0.55);
    if (!porAsc && !this.ventanaOk()) return;
    this.ocupado = true;
    m.ocupadoHasta = m.t + 60;
    try {
      if (porAsc) {
        const p = this.puntosAscensor();
        const llego = await this.andarHasta(m, p.dentro);
        if (!llego || !mascotas.lista.includes(m) || !this.ascensorOk()) return;
        await sala.usarAscensor(async () => {
          if (!sala.cabinaAqui()) await sala.moverCabina(0, 1.2);
          await sala.puertasAsc(true);
          await this.mover(m, p.dentro, 0.3);
          await this.mover(m, p.umbral, 0.7);
          await this.mover(m, p.cabina, 0.7);
          m.viajando = { clip: 'sit' };
          m.angulo = Math.PI / 2;
          m.grupo.rotation.y = m.angulo;
          await sala.puertasAsc(false);
          sonido.tono && sonido.tono(784, 0, 0.2, { tipo: 'sine', volumen: 0.04 });
          await sala.moverCabina(-3, 1.7, [m.grupo]);
          m.hab = dest;
          m.viajando = null;
          mascotas.ausentar(m);
          ui.avisoSuave(`🛗 ${m.nombre} se ha ido en el ascensor a ${this.textoPlanta(dest)}`);
          await sala.esperarAsc(0.5);
          await sala.moverCabina(0, 1.5);
        });
      } else {
        const p = this.puntosVentana();
        const llego = await this.andarHasta(m, p.suelo);
        if (!llego || !mascotas.lista.includes(m)) return;
        await this.mover(m, p.suelo, 0.25);
        sonido.tono && sonido.tono(660, 0, 0.12, { tipo: 'triangle', volumen: 0.04 });
        await this.mover(m, p.repisa, 0.55, 0.35, 'jump');
        m.viajando = { clip: 'sit' };
        await this.esperar(0.6);
        await this.mover(m, p.fuera, 0.5, 0.25, 'jump');
        m.hab = dest;
        m.viajando = null;
        mascotas.ausentar(m);
        ui.avisoSuave(`🪟 ${m.nombre} ha salido por la ventana. Se va a ${this.textoPlanta(dest)}`);
      }
      this.ctx.guardar();
    } finally {
      if (m.viajando) {
        m.viajando = null;
        m.grupo.position.y = 0;
      }
      this.ocupado = false;
    }
  }

  async llegar(m) {
    const { mascotas, sala, ui, sonido } = this.ctx;
    if (this.ocupado || !mascotas.ausentes.includes(m)) return;
    const actual = this.ctx.habActual();
    const porAsc = this.ascensorOk() && (!this.ventanaOk() || Math.random() < 0.55);
    if (!porAsc && !this.ventanaOk()) {
      m.hab = actual;
      mascotas.presentar(m);
      return;
    }
    this.ocupado = true;
    try {
      if (porAsc) {
        const p = this.puntosAscensor();
        await sala.usarAscensor(async () => {
          await sala.puertasAsc(false);
          await sala.moverCabina(-3, 1.2);
          if (!mascotas.ausentes.includes(m)) return;
          m.hab = actual;
          mascotas.presentar(m, p.cabina.clone().setY(-3));
          m.viajando = { clip: 'sit' };
          m.angulo = Math.PI / 2;
          m.grupo.rotation.y = m.angulo;
          await sala.moverCabina(0, 1.8, [m.grupo]);
          sonido.tono && sonido.tono(1175, 0, 0.25, { tipo: 'sine', volumen: 0.05 });
          await sala.puertasAsc(true);
          await this.mover(m, p.umbral, 0.7);
          await this.mover(m, p.dentro.clone().add(new THREE.Vector3(0.35, 0, 0)), 0.6);
          m.viajando = null;
          ui.avisoSuave(`🛗 ¡${m.nombre} ha llegado en el ascensor!`);
          await sala.esperarAsc(0.4);
          await sala.puertasAsc(false);
        });
      } else {
        const p = this.puntosVentana();
        m.hab = actual;
        mascotas.presentar(m, p.fuera);
        m.viajando = { clip: 'jump' };
        await this.mover(m, p.repisa, 0.55, 0.2, 'jump');
        m.viajando = { clip: 'sit' };
        await this.esperar(0.5);
        sonido.tono && sonido.tono(660, 0, 0.12, { tipo: 'triangle', volumen: 0.04 });
        await this.mover(m, p.suelo, 0.55, 0.15, 'jump');
        m.viajando = null;
        ui.avisoSuave(`🪟 ¡${m.nombre} ha entrado por la ventana!`);
      }
      this.ctx.guardar();
    } finally {
      if (m.viajando) m.viajando = null;
      m.grupo.position.y = 0;
      if (mascotas.lista.includes(m)) mascotas.soltar(m);
      m.estado = 'quieto';
      m.tEstado = 1;
      this.ocupado = false;
    }
  }

  llamar(m) {
    if (!this.ctx.mascotas.ausentes.includes(m)) return;
    m.tVuelta = 0.5;
    m.llamada = true;
  }

  alCambiarPlanta() {
    for (const m of this.ctx.mascotas.ausentes) m.tVuelta = Math.min(m.tVuelta ?? 999, 40 + Math.random() * 120);
  }

  actualizar(dt) {
    for (const v of [...this.movs]) {
      v.t += dt;
      const u = Math.min(1, v.t / v.dur);
      const e = u * u * (3 - 2 * u);
      v.m.grupo.position.lerpVectors(v.de, v.a, e);
      v.m.grupo.position.y += Math.sin(u * Math.PI) * v.arco;
      if (u >= 1) {
        this.movs.splice(this.movs.indexOf(v), 1);
        v.res();
      }
    }
    const { mascotas } = this.ctx;
    if (!this.ctx.presente() || this.ocupado) return;
    const destinos = this.destinos();
    if (!destinos.length) return;
    this.tSalida -= dt;
    if (this.tSalida <= 0) {
      this.tSalida = 160 + Math.random() * 220;
      const gatos = mascotas.lista.filter(m => m.e.gato && !m.viajando && m.estado !== 'dormir' && !m.encima && m.estado !== 'saltar' && !(m.ocupadoHasta > m.t));
      if (gatos.length && Math.random() < 0.7) {
        this.salir(azar(gatos));
        return;
      }
    }
    for (const m of mascotas.ausentes) {
      if (!m.e.gato && !m.llamada) continue;
      m.tVuelta = (m.tVuelta ?? 90 + Math.random() * 200) - dt;
      if (m.tVuelta > 0) continue;
      m.tVuelta = 120 + Math.random() * 240;
      if (m.llamada || Math.random() < 0.45) {
        m.llamada = false;
        this.llegar(m);
        return;
      }
      const otros = this.ctx.habsDisponibles().filter(i => i !== m.hab && i !== this.ctx.habActual());
      if (otros.length) m.hab = azar(otros);
    }
  }
}
