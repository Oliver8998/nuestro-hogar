import * as THREE from 'three';
import { construirPiezas, liberar } from './modelos.js';
import { crearExclamacion } from './telefono.js';
import { crearPersonaje, animarPersonaje } from './personajes.js';

export { crearDron } from './drones.js';

export const MAX_PEDIDOS = 6;
const ESCALA_PAQ = 0.6;
const ALTO_PAQ = 0.33 * ESCALA_PAQ;

export const PIEZAS_PAQUETE = [
  [0.42, 0.32, 0.42, 0, 0.16, 0, 0xc99a63],
  [0.43, 0.33, 0.09, 0, 0.16, 0, 0xe58f9e],
  [0.09, 0.33, 0.43, 0, 0.16, 0, 0xe58f9e],
  [0.1, 0.08, 0.05, -0.05, 0.35, 0, 0xe58f9e, 'esfera', { rz: 0.5 }],
  [0.1, 0.08, 0.05, 0.05, 0.35, 0, 0xe58f9e, 'esfera', { rz: -0.5 }],
  [0.16, 0.1, 0.005, 0.1, 0.18, 0.212, 0xf0eae1]
];

function crearPaquete() {
  const { grupo } = construirPiezas(PIEZAS_PAQUETE);
  grupo.scale.setScalar(ESCALA_PAQ);
  grupo.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  grupo.userData.esPaquete = true;
  return grupo;
}

function ponerGorra(rep) {
  const cabeza = rep.getObjectByName('head');
  if (!cabeza) return;
  const rojo = new THREE.MeshStandardMaterial({ color: 0xd8473a, roughness: 0.6 });
  const copa = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), rojo);
  copa.scale.set(1, 0.62, 1.05);
  copa.position.set(0, 0.268, 0.01);
  const visera = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.022, 0.2), rojo);
  visera.position.set(0, 0.27, 0.24);
  visera.rotation.x = 0.12;
  const logo = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.01), new THREE.MeshStandardMaterial({ color: 0xf2d06b, roughness: 0.5 }));
  logo.position.set(0, 0.33, 0.235);
  logo.rotation.x = -0.35;
  cabeza.add(copa, visera, logo);
}

export class Entregas {
  constructor(escena, eventos) {
    this.escena = escena;
    this.eventos = eventos;
    this.pedidos = [];
    this.pila = [];
    this.t = 0;
    this.ctx = null;
    this.ocupado = false;
    this.volando = [];
  }

  desplazarZ() {}
  ponerCapa() {}

  pedir(items, segundos) {
    const p = { id: `p${Date.now()}${Math.floor(Math.random() * 1000)}`, items, llega: Date.now() + segundos * 1000, estado: 'camino', pedido: Date.now() };
    this.pedidos.push(p);
    return p;
  }

  lleno() {
    return this.pedidos.length >= MAX_PEDIDOS;
  }

  cargar(lista) {
    for (const d of lista || []) {
      const p = { id: d.id, items: d.items, llega: d.llega, pedido: d.pedido || d.llega, estado: d.estado === 'puerta' || d.estado === 'reparto' ? 'puerta' : 'camino' };
      this.pedidos.push(p);
      if (p.estado === 'puerta') this.apilar(p);
    }
  }

  fusionar(lista) {
    const remotos = new Set((lista || []).map(d => d.id));
    const vistos = this.vistos || new Set();
    for (const p of [...this.pedidos]) if (!remotos.has(p.id) && vistos.has(p.id)) this.abrir(p);
    for (const d of lista || []) {
      const p = this.pedidos.find(x => x.id === d.id);
      if (p && d.llega < p.llega && p.estado === 'camino') p.llega = d.llega;
      if (p && p.estado === 'camino' && (d.estado === 'puerta' || d.estado === 'reparto')) {
        p.estado = 'puerta';
        this.apilar(p);
      }
    }
    const nuevos = (lista || []).filter(d => !this.pedidos.some(p => p.id === d.id) && !vistos.has(d.id));
    if (nuevos.length) this.cargar(nuevos);
    this.vistos = new Set([...remotos, ...this.pedidos.map(p => p.id)]);
  }

  marcarVistos(lista) {
    this.vistos = new Set([...(this.vistos || []), ...(lista || []).map(d => d.id)]);
  }

  serializar() {
    return this.pedidos.map(p => ({ id: p.id, items: p.items, llega: p.llega, pedido: p.pedido, estado: p.estado === 'subiendo' ? 'camino' : p.estado }));
  }

  enCamino() {
    return this.pedidos.filter(p => p.estado === 'camino' || p.estado === 'subiendo').sort((a, b) => a.llega - b.llega);
  }

  enPuerta() {
    return this.pedidos.filter(p => p.estado === 'puerta');
  }

  cantidadPedida(id) {
    let n = 0;
    for (const p of this.pedidos) for (const it of p.items) if (it.id === id) n += it.cantidad;
    return n;
  }

  segundosProximo() {
    const c = this.enCamino();
    if (!c.length) return null;
    return Math.max(0, Math.ceil((c[0].llega - Date.now()) / 1000));
  }

  acelerar(p) {
    if (!p || p.estado !== 'camino') return false;
    p.llega = Math.min(p.llega, Date.now());
    return true;
  }

  sitioPila(i) {
    return new THREE.Vector3(0.36, i * ALTO_PAQ + 0.01, -0.1);
  }

  soporte() {
    const s = this.ctx && this.ctx.sala;
    return s && s.ascensor ? s.ascensor : null;
  }

  aqui() {
    return !this.ctx || !this.ctx.aqui || this.ctx.aqui();
  }

  enMedio() {
    return this.pila.length > 0 && this.aqui();
  }

  altoPila() {
    return this.pila.length * ALTO_PAQ;
  }

  apilar(p, paquete = null) {
    const s = this.ctx && this.ctx.sala;
    if (!this.pedidos.includes(p) || (p.paquete && this.pila.includes(p.paquete))) {
      if (paquete && paquete !== p.paquete) {
        if (paquete.parent) paquete.parent.remove(paquete);
        liberar(paquete);
      }
      this.ordenarPila(true);
      return;
    }
    const g = paquete || crearPaquete();
    g.userData.pedido = p;
    p.paquete = g;
    if (!g.userData.giro) g.userData.giro = (Math.random() - 0.5) * 0.5;
    this.pila.push(g);
    const sop = this.soporte();
    if (sop) sop.add(g);
    void s;
    this.ordenarPila(true);
  }

  ordenarPila(ya = false) {
    for (const g of this.pila) {
      if (g.userData.pedido && this.pedidos.includes(g.userData.pedido)) continue;
      if (g.parent) g.parent.remove(g);
      liberar(g);
    }
    this.pila = this.pila.filter(g => g.userData.pedido && this.pedidos.includes(g.userData.pedido));
    const vistos = new Set();
    this.pila = this.pila.filter(g => {
      const p = g.userData.pedido;
      if (vistos.has(p) || p.paquete !== g) {
        if (g.parent) g.parent.remove(g);
        liberar(g);
        return false;
      }
      vistos.add(p);
      return true;
    });
    const sop = this.soporte();
    this.pila.forEach((g, i) => {
      if (sop && g.parent !== sop) sop.add(g);
      g.userData.destino = this.sitioPila(i);
      g.rotation.y = g.userData.giro;
      if (ya) g.position.copy(g.userData.destino);
      if (g.userData.excl) {
        g.remove(g.userData.excl);
        g.userData.excl = null;
      }
    });
    const arriba = this.pila[this.pila.length - 1];
    if (arriba) {
      const e = crearExclamacion(0.4);
      e.position.y = 0.75;
      arriba.add(e);
      arriba.userData.excl = e;
    }
  }

  intersectar(raycaster) {
    const s = this.ctx && this.ctx.sala;
    if (!s || !s.ascensor.visible || !this.pila.length || !this.aqui()) return null;
    const hits = raycaster.intersectObjects(this.pila, true);
    if (!hits.length) {
      const caja = new THREE.Box3();
      for (const g of this.pila) {
        caja.setFromObject(g).expandByScalar(0.08);
        if (raycaster.ray.intersectsBox(caja)) return this.pila[this.pila.length - 1].userData.pedido;
      }
      return null;
    }
    let o = hits[0].object;
    while (o && !o.userData.pedido) o = o.parent;
    return o ? o.userData.pedido : null;
  }

  abrir(p) {
    p.estado = 'abierto';
    this.pedidos = this.pedidos.filter(x => x !== p);
    const g = p.paquete;
    if (g) {
      g.userData.pedido = null;
      this.pila = this.pila.filter(x => x !== g);
      if (g.userData.excl) g.userData.excl.visible = false;
      if (g.parent) {
        const pos = g.getWorldPosition(new THREE.Vector3());
        this.escena.attach(g);
        g.position.copy(pos);
      }
      g.userData.abriendo = 0;
      g.userData.base = g.scale.x;
      this.volando.push(g);
    }
    this.ordenarPila();
    return p.items;
  }

  presente() {
    const c = this.ctx;
    if (!c || !c.sala || !c.sala.ascensor.visible) return false;
    if (document.hidden) return false;
    return c.presente ? c.presente() : true;
  }

  visitaEnCabina() {
    const v = this.ctx && this.ctx.vida;
    return !!(v && v.visitante && !v.visitante.userData.dentro);
  }

  async subirRepartidor(p) {
    const { sala, vida } = this.ctx;
    this.ocupado = true;
    p.estado = 'subiendo';
    const caja = crearPaquete();
    await sala.usarAscensor(async () => {
      if (!this.presente()) {
        p.estado = 'puerta';
        this.apilar(p, caja);
        this.eventos.alLlegar(p, true);
        return;
      }
      await sala.puertasAsc(false);
      await sala.moverCabina(-3, 1.2);
      const rep = crearPersonaje('repartidor');
      ponerGorra(rep);
      const c = sala.posAscensor(false);
      rep.position.set(c.x - 0.05, -3, c.z + 0.16);
      rep.rotation.y = Math.PI / 2;
      caja.position.set(0, 0.44, 0.3);
      caja.scale.setScalar(ESCALA_PAQ);
      rep.add(caja);
      this.escena.add(rep);
      animarPersonaje(rep, 'holding-both');
      this.eventos.alClaxon && this.eventos.alClaxon();
      await sala.moverCabina(0, 1.9, [rep]);
      await sala.esperarAsc(0.2);
      await sala.puertasAsc(true);
      const sop = sala.ascensor;
      const destino = this.sitioPila(this.pila.length);
      const dw = sop.localToWorld(destino.clone());
      const inicioRep = rep.position.clone();
      const umbral = sop.localToWorld(new THREE.Vector3(-0.05, 0, destino.z));
      animarPersonaje(rep, 'walk');
      const andar = async (a, b, seg) => {
        const n = Math.max(1, Math.round(seg / 0.03));
        rep.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
        for (let k = 1; k <= n; k++) {
          rep.position.lerpVectors(a, b, k / n);
          await sala.esperarAsc(0.03);
        }
      };
      await andar(inicioRep, umbral, 0.6);
      animarPersonaje(rep, 'holding-both');
      const ang = Math.atan2(dw.x - rep.position.x, dw.z - rep.position.z);
      for (let k = 0; k < 8; k++) {
        rep.rotation.y += (ang - rep.rotation.y) * 0.35;
        await sala.esperarAsc(0.03);
      }
      animarPersonaje(rep, 'pick-up');
      await sala.esperarAsc(0.35);
      p.estado = 'puerta';
      caja.userData.enMano = true;
      const ini = caja.getWorldPosition(new THREE.Vector3());
      sop.attach(caja);
      const iniL = sop.worldToLocal(ini);
      const fin = destino.clone();
      for (let k = 1; k <= 12; k++) {
        const u = k / 12;
        caja.position.lerpVectors(iniL, fin, u);
        caja.position.y += Math.sin(u * Math.PI) * 0.08;
        await sala.esperarAsc(0.03);
      }
      caja.userData.enMano = false;
      this.apilar(p, caja);
      this.eventos.alLlegar(p, false);
      await sala.esperarAsc(0.25);
      animarPersonaje(rep, 'walk');
      await andar(rep.position.clone(), inicioRep, 0.6);
      animarPersonaje(rep, 'idle');
      for (let k = 0; k < 10; k++) {
        rep.rotation.y += (Math.PI / 2 - rep.rotation.y) * 0.35;
        await sala.esperarAsc(0.03);
      }
      animarPersonaje(rep, 'emote-yes');
      if (this.eventos.alSaludo) this.eventos.alSaludo(rep);
      await sala.esperarAsc(1.1);
      animarPersonaje(rep, 'idle');
      await sala.puertasAsc(false);
      await sala.moverCabina(-3, 1.7, [rep]);
      if (rep.parent) rep.parent.remove(rep);
      await sala.esperarAsc(0.5);
      await sala.moverCabina(0, 1.5);
    });
    if (p.estado === 'subiendo') {
      p.estado = 'puerta';
      this.apilar(p, caja);
    }
    this.ocupado = false;
    void vida;
  }

  actualizar(dt) {
    this.t += dt;
    const ahora = Date.now();
    const s = this.ctx && this.ctx.sala;
    if (s && !this.ocupado && s.ascensorLibre() && !this.visitaEnCabina()) {
      const listo = this.pedidos.find(p => p.estado === 'camino' && p.llega <= ahora);
      if (listo) this.subirRepartidor(listo);
    }
    const sop = this.soporte();
    if (sop) for (const g of this.pila) if (g.parent !== sop) sop.add(g);
    this.tLimpiar = (this.tLimpiar || 0) - dt;
    if (this.tLimpiar <= 0) {
      this.tLimpiar = 2;
      for (const padre of [sop, this.escena]) {
        if (!padre) continue;
        for (const o of [...padre.children]) {
          if (!o.userData.esPaquete || this.pila.includes(o) || this.volando.includes(o) || o.userData.enMano) continue;
          padre.remove(o);
          liberar(o);
        }
      }
    }
    const aqui = this.aqui();
    for (const g of this.pila) {
      g.visible = aqui;
      const d = g.userData.destino;
      if (d) g.position.lerp(d, Math.min(1, dt * 8));
      const e = g.userData.excl;
      if (e) e.position.y = 0.75 + Math.sin(this.t * 4) * 0.06;
    }
    for (const g of [...this.volando]) {
      g.userData.abriendo += dt;
      const k = g.userData.abriendo / 0.35;
      g.scale.setScalar(g.userData.base * Math.max(0.01, k < 0.4 ? 1 + k * 0.5 : 1.2 * (1 - (k - 0.4) / 0.6)));
      g.rotation.y += dt * 10;
      if (k >= 1) {
        if (g.parent) g.parent.remove(g);
        liberar(g);
        this.volando.splice(this.volando.indexOf(g), 1);
      }
    }
  }
}
