import * as THREE from 'three';
import { crearExclamacion } from './telefono.js';

const CAPA = 2;

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra });
}

export function crearRepisa(ancho = 1.32) {
  const g = new THREE.Group();
  const piedra = mat(0xd9d2c5, { roughness: 0.95 });
  const losa = new THREE.Mesh(new THREE.BoxGeometry(ancho, 0.05, 0.22), piedra);
  losa.position.set(0, 0, -0.11);
  const goteron = new THREE.Mesh(new THREE.BoxGeometry(ancho, 0.025, 0.03), mat(0xc4bcae, { roughness: 0.95 }));
  goteron.position.set(0, -0.035, -0.205);
  g.add(losa, goteron);
  g.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
    o.layers.set(CAPA);
  });
  g.userData.repisa = true;
  return g;
}

function periodico() {
  const g = new THREE.Group();
  const lienzo = document.createElement('canvas');
  lienzo.width = 128;
  lienzo.height = 64;
  const c = lienzo.getContext('2d');
  c.fillStyle = '#f4efe2';
  c.fillRect(0, 0, 128, 64);
  c.fillStyle = '#2b2b2b';
  c.font = 'bold 15px Georgia, serif';
  c.fillText('EL BARRIO', 12, 17);
  c.fillRect(8, 22, 112, 2);
  for (let y = 30; y < 60; y += 6) {
    c.fillStyle = 'rgba(40,40,40,.55)';
    c.fillRect(8, y, 50, 2.5);
    c.fillRect(68, y, 52, 2.5);
  }
  const tex = new THREE.CanvasTexture(lienzo);
  tex.colorSpace = THREE.SRGBColorSpace;
  const papel = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide });
  const rollo = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.16, 14, 1, true), papel);
  rollo.rotation.z = Math.PI / 2;
  const tapa = new THREE.MeshStandardMaterial({ color: 0xe6dfcf, roughness: 0.9 });
  for (const s of [-1, 1]) {
    const t = new THREE.Mesh(new THREE.CircleGeometry(0.026, 14), tapa);
    t.position.x = s * 0.08;
    t.rotation.y = s * Math.PI / 2;
    g.add(t);
  }
  const cinta = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.005, 6, 16), mat(0xd8473a));
  cinta.rotation.y = Math.PI / 2;
  g.add(rollo, cinta);
  return g;
}

export function crearPaloma() {
  const g = new THREE.Group();
  const gris = mat(0x9aa0ab);
  const grisOsc = mat(0x6d727d);
  const grisClaro = mat(0xc3c7cf);
  const cuello = mat(0x5d8f7c, { metalness: 0.35, roughness: 0.45, emissive: 0x2a2346, emissiveIntensity: 0.25 });
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 14), gris);
  cuerpo.scale.set(0.85, 0.82, 1.35);
  cuerpo.position.set(0, 0.11, 0);
  const pecho = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), cuello);
  pecho.scale.set(0.95, 1, 0.9);
  pecho.position.set(0, 0.155, 0.075);
  const cabeza = new THREE.Group();
  cabeza.position.set(0, 0.235, 0.12);
  const craneo = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), grisOsc);
  craneo.scale.set(0.9, 0.95, 1.05);
  const pico = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.05, 8), mat(0x3a3434));
  pico.rotation.x = Math.PI / 2;
  pico.position.set(0, -0.008, 0.07);
  const cera = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), mat(0xeeeae2));
  cera.scale.set(1.2, 0.7, 1);
  cera.position.set(0, 0.002, 0.05);
  cabeza.add(craneo, pico, cera);
  for (const s of [-1, 1]) {
    const ojo = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), mat(0xe8742c, { roughness: 0.3 }));
    ojo.position.set(s * 0.038, 0.012, 0.03);
    const nina = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), mat(0x111111, { roughness: 0.2 }));
    nina.position.set(s * 0.047, 0.013, 0.036);
    cabeza.add(ojo, nina);
  }
  const papel = periodico();
  papel.position.set(0, -0.012, 0.095);
  cabeza.add(papel);
  const cola = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.018, 0.16), grisOsc);
  cola.position.set(0, 0.1, -0.17);
  cola.rotation.x = -0.25;
  const bandaCola = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.02, 0.03), mat(0x3c3f46));
  bandaCola.position.set(0, 0.083, -0.235);
  bandaCola.rotation.x = -0.25;
  g.add(cuerpo, pecho, cabeza, cola, bandaCola);
  const alas = [];
  for (const s of [-1, 1]) {
    const hombro = new THREE.Group();
    hombro.position.set(s * 0.075, 0.15, 0.03);
    const ala = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), grisClaro);
    ala.scale.set(0.3, 0.55, 1.3);
    ala.position.set(0, -0.01, -0.06);
    for (const z of [-0.03, -0.085]) {
      const barra = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.012, 0.055), mat(0x3c3f46));
      barra.position.set(s * 0.015, -0.005, z);
      hombro.add(barra);
    }
    hombro.add(ala);
    g.add(hombro);
    alas.push({ hombro, s });
  }
  const patas = [];
  for (const s of [-1, 1]) {
    const pata = new THREE.Group();
    pata.position.set(s * 0.035, 0.035, 0.01);
    const hueso = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 6), mat(0xd9607a));
    hueso.position.y = -0.015;
    pata.add(hueso);
    for (const a of [-0.45, 0, 0.45]) {
      const dedo = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.006, 0.04), mat(0xd9607a));
      dedo.position.set(Math.sin(a) * 0.015, -0.04, Math.cos(a) * 0.015);
      dedo.rotation.y = a;
      pata.add(dedo);
    }
    g.add(pata);
    patas.push(pata);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.userData = { alas, cabeza, patas, papel };
  return g;
}

export class Paloma {
  constructor(escena) {
    this.escena = escena;
    this.p = crearPaloma();
    this.p.scale.setScalar(1.45);
    this.p.visible = false;
    this.p.traverse(o => o.layers.set(CAPA));
    escena.add(this.p);
    this.saliente = crearRepisa(0.62);
    this.saliente.visible = false;
    escena.add(this.saliente);
    this.aviso = crearExclamacion(0.3);
    this.aviso.visible = false;
    escena.add(this.aviso);
    this.estado = 'fuera';
    this.t = 0;
    this.ventana = null;
  }

  activa() {
    return this.estado !== 'fuera';
  }

  posado() {
    return this.estado === 'posada';
  }

  sitio() {
    const v = this.ventana;
    if (!v || !v.parent) return null;
    v.updateMatrixWorld(true);
    const s = new THREE.Vector3(-0.02, -0.615, -0.27);
    const w = v.localToWorld(s.clone());
    const dentro = v.localToWorld(new THREE.Vector3(-0.02, -0.615, 0.5));
    const fuera = w.clone().sub(dentro).setY(0).normalize();
    return { pos: w, fuera };
  }

  llegar(ventana) {
    this.ventana = ventana;
    const s = this.sitio();
    if (!s) return false;
    this.estado = 'llegando';
    this.t = 0;
    this.desde = s.pos.clone().addScaledVector(s.fuera, 7).add(new THREE.Vector3(-3, 3.2, 0));
    this.p.position.copy(this.desde);
    this.p.visible = true;
    this.p.userData.papel.visible = true;
    return true;
  }

  irse() {
    if (!this.activa()) return;
    this.estado = 'yendo';
    this.t = 0;
    this.p.userData.papel.visible = false;
    this.desde = this.p.position.clone();
  }

  quitar() {
    this.estado = 'fuera';
    this.aviso.visible = false;
    this.p.visible = false;
    this.saliente.visible = false;
  }

  tocar(rayo) {
    if (!this.posado() || !this.p.visible) return false;
    const m = rayo.layers.mask;
    rayo.layers.enable(CAPA);
    const caja = new THREE.Box3().setFromObject(this.p).expandByScalar(0.12);
    if (this.aviso.visible) caja.union(new THREE.Box3().setFromCenterAndSize(this.aviso.position, new THREE.Vector3(0.4, 0.4, 0.4)));
    const ok = rayo.ray.intersectsBox(caja);
    rayo.layers.mask = m;
    return ok;
  }

  aletear(dt, fuerza) {
    const d = this.p.userData;
    d.fase = (d.fase || 0) + dt * 22;
    for (const a of d.alas) {
      a.hombro.rotation.z = a.s * (fuerza * (0.4 + Math.sin(d.fase) * 1.1));
      a.hombro.rotation.x = fuerza * 0.2;
    }
    for (const p of d.patas) p.rotation.x = fuerza * 0.9;
  }

  actualizar(dt, visible, paredOculta = false) {
    this.aviso.visible = false;
    this.saliente.visible = false;
    if (!this.activa()) return;
    this.t += dt;
    const p = this.p;
    const s = this.sitio();
    p.visible = visible && !!s;
    if (!s) return;
    const capa = paredOculta ? 0 : CAPA;
    if (this.capaAct !== capa) {
      this.capaAct = capa;
      p.traverse(o => o.layers.set(capa));
      this.saliente.traverse(o => o.layers.set(0));
    }
    if (p.visible && paredOculta && this.estado !== 'yendo') {
      const v = this.ventana;
      this.saliente.visible = true;
      this.saliente.position.copy(v.localToWorld(new THREE.Vector3(-0.02, -0.64, -0.156)));
      v.getWorldQuaternion(this.saliente.quaternion);
    }
    if (this.estado === 'posada' && p.visible) {
      this.aviso.visible = true;
      this.aviso.position.copy(s.pos).add(new THREE.Vector3(0, 0.5 + Math.abs(Math.sin(this.t * 3)) * 0.06, 0));
    }
    const mirar = s.fuera.clone().negate();
    if (this.estado === 'llegando') {
      const u = Math.min(1, this.t / 3.2);
      const e = 1 - Math.pow(1 - u, 3);
      p.position.lerpVectors(this.desde, s.pos, e);
      p.position.y += Math.sin(u * Math.PI) * 0.6 * (1 - u);
      const dir = s.pos.clone().sub(this.desde).setY(0);
      p.rotation.set(0, Math.atan2(dir.x, dir.z), 0);
      p.rotateX(0.25 * (1 - u));
      this.aletear(dt, u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15);
      if (u >= 1) {
        this.estado = 'posada';
        this.t = 0;
      }
      return;
    }
    if (this.estado === 'posada') {
      this.aletear(dt, 0);
      p.position.copy(s.pos);
      const giro = Math.atan2(mirar.x, mirar.z) + Math.sin(this.t * 0.7) * 0.5;
      p.rotation.set(0, giro, 0);
      const d = p.userData;
      const picoteo = Math.max(0, Math.sin(this.t * 2.6)) ** 6;
      d.cabeza.position.z = 0.12 + Math.sin(this.t * 5.2) * 0.012;
      d.cabeza.rotation.x = picoteo * 0.25;
      p.position.y += Math.abs(Math.sin(this.t * 1.3)) * 0.004;
      return;
    }
    if (this.estado === 'yendo') {
      const u = Math.min(1, this.t / 2.4);
      p.position.copy(this.desde).addScaledVector(s.fuera, u * u * 7).add(new THREE.Vector3(2 * u * u, 3.5 * u, 0));
      p.rotation.set(0, Math.atan2(s.fuera.x, s.fuera.z), 0);
      p.rotateX(-0.3);
      this.aletear(dt, 1);
      if (u >= 1) this.quitar();
    }
  }
}
