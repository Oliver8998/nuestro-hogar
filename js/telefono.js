import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

let texturaExcl = null;

function texturaExclamacion() {
  if (texturaExcl) return texturaExcl;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(0,0,0,0.18)';
  g.beginPath(); g.arc(64, 70, 54, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath(); g.arc(64, 62, 56, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffb320';
  g.beginPath(); g.arc(64, 62, 46, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.font = '900 74px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('!', 64, 66);
  texturaExcl = new THREE.CanvasTexture(c);
  texturaExcl.colorSpace = THREE.SRGBColorSpace;
  return texturaExcl;
}

export function crearExclamacion(tam = 0.34) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texturaExclamacion(), depthTest: false, transparent: true }));
  s.scale.setScalar(tam * 1.35);
  s.renderOrder = 20;
  s.userData.exclamacion = true;
  return s;
}

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, ...extra });

export const COLORES_TELEFONO = [
  { id: 'negro', nombre: 'Negro', c: 0x26272b },
  { id: 'rojo', nombre: 'Rojo', c: 0xc83f3a },
  { id: 'crema', nombre: 'Crema', c: 0xefe3c8 },
  { id: 'menta', nombre: 'Menta', c: 0x8fd1b4 },
  { id: 'azul', nombre: 'Azul', c: 0x4f78b8 },
  { id: 'rosa', nombre: 'Rosa', c: 0xf0a3b8 },
  { id: 'mostaza', nombre: 'Mostaza', c: 0xe0b23c }
];

function modeloTelefono() {
  const raiz = new THREE.Group();
  const carcasa = mat(0x26272b, { roughness: 0.22, metalness: 0.05 });
  const cromo = mat(0xdadfe4, { roughness: 0.18, metalness: 0.85 });
  const oscuro = mat(0x121316, { roughness: 0.5 });
  const papel = mat(0xf6f2ea, { roughness: 0.6 });
  const metal = mat(0xb9c0c7, { roughness: 0.3, metalness: 0.7 });

  const cuerpo = new THREE.Group();
  raiz.add(cuerpo);
  const base = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.27, 0.11, 4, 0.035), carcasa);
  base.position.set(0, -0.03, 0.055);
  base.castShadow = true;
  cuerpo.add(base);
  const frente = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.12, 0.05, 3, 0.03), carcasa);
  frente.position.set(0, 0.075, 0.095);
  frente.rotation.x = -0.35;
  cuerpo.add(frente);
  for (const sx of [-1, 1]) {
    const horquilla = new THREE.Mesh(new RoundedBoxGeometry(0.028, 0.05, 0.05, 2, 0.01), carcasa);
    horquilla.position.set(sx * 0.07, 0.115, 0.075);
    cuerpo.add(horquilla);
  }
  const ranura = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.012, 0.03, 2, 0.005), oscuro);
  ranura.position.set(0, 0.11, 0.1);
  cuerpo.add(ranura);

  const dial = new THREE.Group();
  dial.position.set(0, -0.06, 0.112);
  cuerpo.add(dial);
  const aro = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.006, 40), cromo);
  aro.rotation.x = Math.PI / 2;
  dial.add(aro);
  const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.008, 40), carcasa);
  disco.rotation.x = Math.PI / 2;
  disco.position.z = 0.003;
  dial.add(disco);
  const agujero = new THREE.CylinderGeometry(0.0095, 0.0095, 0.01, 16);
  for (let k = 0; k < 10; k++) {
    const a = Math.PI * 0.62 + k * (Math.PI * 1.55 / 9);
    const h = new THREE.Mesh(agujero, papel);
    h.rotation.x = Math.PI / 2;
    h.position.set(Math.cos(a) * 0.041, Math.sin(a) * 0.041, 0.004);
    dial.add(h);
    const borde = new THREE.Mesh(new THREE.TorusGeometry(0.0105, 0.0016, 6, 16), cromo);
    borde.position.set(Math.cos(a) * 0.041, Math.sin(a) * 0.041, 0.0085);
    dial.add(borde);
  }
  const centro = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.006, 28), metal);
  centro.rotation.x = Math.PI / 2;
  centro.position.z = 0.008;
  dial.add(centro);
  const etiqueta = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.002, 24), papel);
  etiqueta.rotation.x = Math.PI / 2;
  etiqueta.position.z = 0.012;
  dial.add(etiqueta);
  const tope = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.02, 0.008), cromo);
  tope.position.set(0.045, -0.035, 0.01);
  tope.rotation.z = 0.7;
  dial.add(tope);

  const auricular = new THREE.Group();
  auricular.position.set(0, 0.155, 0.08);
  cuerpo.add(auricular);
  const mango = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.034, 0.042, 4, 0.016), carcasa);
  mango.castShadow = true;
  auricular.add(mango);
  for (const sx of [-1, 1]) {
    const cuello = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.045, 0.044, 3, 0.016), carcasa);
    cuello.position.set(sx * 0.105, -0.018, 0);
    cuello.rotation.z = sx * 0.35;
    auricular.add(cuello);
    const copa = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.04, 24), carcasa);
    copa.position.set(sx * 0.122, -0.042, 0);
    copa.castShadow = true;
    auricular.add(copa);
    const rejilla = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.004, 18), oscuro);
    rejilla.position.set(sx * 0.122, -0.063, 0);
    auricular.add(rejilla);
  }

  const puntos = [];
  const vueltas = 16;
  const curva = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.13, 0.125, 0.07),
    new THREE.Vector3(-0.15, 0.04, 0.05),
    new THREE.Vector3(-0.17, -0.08, 0.045),
    new THREE.Vector3(-0.16, -0.2, 0.05),
    new THREE.Vector3(-0.11, -0.23, 0.055),
    new THREE.Vector3(-0.085, -0.15, 0.05)
  ]);
  const N = 320;
  for (let i = 0; i <= N; i++) {
    const k = i / N;
    const p = curva.getPointAt(k);
    const t = curva.getTangentAt(k);
    const n1 = new THREE.Vector3(0, 0, 1).cross(t).normalize();
    const n2 = t.clone().cross(n1).normalize();
    const a = k * vueltas * Math.PI * 2;
    const r = 0.008 * Math.min(1, Math.min(k, 1 - k) * 12);
    puntos.push(p.clone().addScaledVector(n1, Math.cos(a) * r).addScaledVector(n2, Math.sin(a) * r));
  }
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(puntos), 900, 0.0028, 5), carcasa);
  cuerpo.add(cable);

  const campanilla = centro;
  return { raiz, cuerpo, auricular, campanilla, carcasa };
}

export class Telefono {
  constructor(escena, sala) {
    this.escena = escena;
    this.sala = sala;
    const m = modeloTelefono();
    this.grupo = new THREE.Group();
    m.raiz.scale.setScalar(1.6);
    this.grupo.add(m.raiz);
    this.cuerpo = m.cuerpo;
    this.auricular = m.auricular;
    this.matCarcasa = m.carcasa;
    this.ponerColor('rojo');
    this.reposoAuricular = m.auricular.position.clone();
    this.zona = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.4), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    this.zona.position.z = 0.15;
    this.grupo.add(this.zona);
    this.excl = crearExclamacion(0.42);
    this.excl.position.set(0, 0.6, 0.2);
    this.excl.visible = false;
    this.grupo.add(this.excl);

    this.poste = new THREE.Group();
    const madera = mat(0x8a5a3b, { roughness: 0.8 });
    const palo = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 0.12), madera);
    palo.position.y = 0.75;
    palo.castShadow = true;
    const tejado = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.16, 4), mat(0xb5524a));
    tejado.rotation.y = Math.PI / 4;
    tejado.position.set(0, 1.72, 0.1);
    this.poste.add(palo, tejado);
    this.poste.position.set(-2.55, 0, -2.55);
    this.poste.rotation.y = Math.PI / 4;
    this.poste.visible = false;
    escena.add(this.poste);

    this.sitio = null;
    this.activo = true;
    this.pendiente = false;
    this.t = 0;
    this.descolgado = 0;
    this.colocar();
  }

  ponerColor(id) {
    const c = COLORES_TELEFONO.find(x => x.id === id) || COLORES_TELEFONO[0];
    this.color = c.id;
    this.matCarcasa.color.setHex(c.c);
  }

  fijar(pared, x, y) {
    this.fijo = { pared, x, y };
    this.sitio = null;
    this.colocar();
  }

  colocar() {
    if (this.sala.esExterior()) {
      if (this.sitio !== 'poste') {
        this.poste.add(this.grupo);
        this.grupo.position.set(0, 1.1, 0.06);
        this.grupo.rotation.set(0, 0, 0);
        this.sitio = 'poste';
      }
      this.poste.visible = this.activo;
      return;
    }
    this.poste.visible = false;
    const f = this.fijo || { pared: 0, x: -2.45, y: 1.3 };
    if (this.sitio === f) return;
    this.sala.paredes[f.pared].add(this.grupo);
    this.grupo.position.set(f.x, f.y, this.sala.cara);
    this.grupo.rotation.set(0, 0, 0);
    this.sitio = f;
  }

  marcar(pendiente) {
    this.pendiente = pendiente;
  }

  visible() {
    if (!this.activo) return false;
    for (let o = this.grupo; o; o = o.parent) if (!o.visible) return false;
    return !!this.grupo.parent;
  }

  distancia(rayo) {
    if (!this.visible()) return Infinity;
    const h = rayo.intersectObject(this.zona, false);
    return h.length ? h[0].distance : Infinity;
  }

  tocar(rayo) {
    if (this.distancia(rayo) === Infinity) return false;
    this.descolgado = 1.4;
    return true;
  }

  posicionPantalla() {
    const v = new THREE.Vector3();
    this.cuerpo.getWorldPosition(v);
    return v;
  }

  actualizar(dt) {
    this.t += dt;
    this.colocar();
    this.grupo.visible = this.activo;
    this.excl.visible = this.pendiente && this.descolgado <= 0;
    if (this.excl.visible) {
      const k = (Math.sin(this.t * 4) + 1) / 2;
      this.excl.position.y = 0.58 + k * 0.06;
      this.excl.scale.setScalar(0.4 + k * 0.04);
    }
    const ciclo = this.t % 3.2;
    const sonando = this.pendiente && this.descolgado <= 0 && ciclo < 0.7;
    this.cuerpo.rotation.z = sonando ? Math.sin(this.t * 55) * 0.05 : this.cuerpo.rotation.z * 0.8;
    if (this.descolgado > 0) {
      this.descolgado -= dt;
      const k = Math.min(1, Math.sin(Math.min(1, (1.4 - this.descolgado) / 1.4) * Math.PI) * 1.6);
      this.auricular.position.set(this.reposoAuricular.x - k * 0.12, this.reposoAuricular.y + k * 0.08, this.reposoAuricular.z + k * 0.14);
      this.auricular.rotation.set(-k * 0.35, k * 0.5, k * 0.9);
    } else {
      this.auricular.position.copy(this.reposoAuricular);
      this.auricular.rotation.set(0, 0, 0);
    }
  }
}
