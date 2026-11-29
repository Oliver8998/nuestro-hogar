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
  s.scale.setScalar(tam);
  s.renderOrder = 20;
  s.userData.exclamacion = true;
  return s;
}

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, ...extra });

function modeloTelefono() {
  const raiz = new THREE.Group();
  const carcasa = mat(0xe8766b, { roughness: 0.35 });
  const carcasaOsc = mat(0xc85a52, { roughness: 0.4 });
  const crema = mat(0xfaf1e2, { roughness: 0.45 });
  const oscuro = mat(0x34282a, { roughness: 0.55 });
  const pantalla = mat(0x9fe0c4, { roughness: 0.3, emissive: 0x4fbf94, emissiveIntensity: 0.35 });
  const metal = mat(0xe3cf98, { roughness: 0.3, metalness: 0.6 });

  const placa = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.44, 0.022, 3, 0.03), crema);
  placa.position.set(0, 0, 0.011);
  raiz.add(placa);

  const cuerpo = new THREE.Group();
  cuerpo.position.set(0.035, 0, 0.022);
  raiz.add(cuerpo);
  const caja = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.34, 0.07, 4, 0.03), carcasa);
  caja.position.z = 0.035;
  caja.castShadow = true;
  cuerpo.add(caja);
  const frente = new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.24, 0.01, 3, 0.012), crema);
  frente.position.set(0, -0.03, 0.071);
  cuerpo.add(frente);
  const pant = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.035, 0.006, 2, 0.006), pantalla);
  pant.position.set(0, 0.055, 0.077);
  cuerpo.add(pant);
  const tecla = new RoundedBoxGeometry(0.026, 0.02, 0.008, 2, 0.005);
  const teclas = [carcasaOsc, oscuro];
  for (let f = 0; f < 4; f++) {
    for (let c = 0; c < 3; c++) {
      const t = new THREE.Mesh(tecla, f === 3 && c !== 1 ? teclas[0] : teclas[1]);
      t.position.set((c - 1) * 0.036, 0.012 - f * 0.03, 0.078);
      cuerpo.add(t);
    }
  }
  const campanilla = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 10), metal);
  campanilla.position.set(0, 0.145, 0.06);
  cuerpo.add(campanilla);

  const gancho = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.05, 0.045, 2, 0.01), carcasaOsc);
  gancho.position.set(-0.105, 0.12, 0.05);
  cuerpo.add(gancho);

  const auricular = new THREE.Group();
  auricular.position.set(-0.12, 0.0, 0.085);
  cuerpo.add(auricular);
  const mango = new THREE.Mesh(new RoundedBoxGeometry(0.045, 0.24, 0.04, 3, 0.018), carcasa);
  mango.castShadow = true;
  auricular.add(mango);
  for (const y of [0.105, -0.105]) {
    const copa = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.07, 0.05, 3, 0.02), carcasa);
    copa.position.set(0, y, 0.012);
    copa.castShadow = true;
    auricular.add(copa);
    const rejilla = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.004, 14), oscuro);
    rejilla.rotation.x = Math.PI / 2;
    rejilla.position.set(0, y, 0.039);
    auricular.add(rejilla);
  }

  const puntos = [];
  const vueltas = 8;
  for (let i = 0; i <= 140; i++) {
    const k = i / 140;
    const a = k * vueltas * Math.PI * 2;
    const x = -0.12 + k * 0.09;
    const y = -0.14 - Math.sin(k * Math.PI) * 0.07;
    puntos.push(new THREE.Vector3(x + Math.cos(a) * 0.01, y, 0.07 + Math.sin(a) * 0.01));
  }
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(puntos), 280, 0.0035, 6), oscuro);
  cuerpo.add(cable);

  return { raiz, cuerpo, auricular, campanilla };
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
      this.auricular.position.set(this.reposoAuricular.x - k * 0.05, this.reposoAuricular.y + k * 0.12, this.reposoAuricular.z + k * 0.1);
      this.auricular.rotation.z = k * 0.5;
    } else {
      this.auricular.position.copy(this.reposoAuricular);
      this.auricular.rotation.z = 0;
    }
  }
}
