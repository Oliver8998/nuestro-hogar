import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SEGMENTOS, PIEZAS_PREMIO, COLOR_REGALO, poolDe } from './ruleta.js';
import { RAREZAS, infoItem } from './catalogo.js';
import { crearModeloMascota, ponerClip, ponerPelaje } from './modeloMascota.js';
import { ESPECIES } from './mascotas.js';

const G = -7.2;
const R = 0.1;
const DT = 1 / 240;
const ARENA = { x0: -1, x1: 1, z0: -1, z1: 1.25 };
const RUG = { x0: -1, x1: 1, z0: -0.62, z1: 1.2, cols: 4, rows: 4 };
const REPARTO = [0, 0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 7, 8, 8, 9];
const ALTO = 3.1;
const SALIDA = new THREE.Vector3(-0.22, ALTO + R, -0.74);
const ESTANTE = { c: new THREE.Vector3(-0.45, ALTO / 2, -0.83), h: new THREE.Vector3(0.55, ALTO / 2, 0.17) };
const GATO_ARRIBA = new THREE.Vector3(-0.55, ALTO, -0.78);
const HUECOS_BLOQUE = [
  [-0.62, 0.62, 0.38], [-0.12, 0.62, 0.55], [0.32, 0.88, 0.08], [0.52, 0.5, 0.78], [-0.34, 1.05, 0.12],
  [0.06, 1.25, -0.2], [-0.05, 1.9, -0.45], [0.62, 1.3, 0.45], [-0.78, 0.55, 0.12], [0.3, 1.6, -0.1],
  [-0.4, 1.5, -0.25], [0.2, 2.3, -0.55]
];
const MEDIO_BLOQUE = 0.1;
const BONOS = [[0.55, { monedas: 5 }], [0.3, { monedas: 10 }], [0.12, { monedas: 20 }], [0.03, { tickets: 1 }]];

function sortearBono() {
  let r = Math.random();
  for (const [p, b] of BONOS) {
    if (r < p) return b;
    r -= p;
  }
  return BONOS[0][1];
}

function texturaLucky() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#ffdc5e');
  grad.addColorStop(1, '#f0a21c');
  g.fillStyle = '#9a5a08';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = grad;
  g.fillRect(6, 6, 116, 116);
  g.fillStyle = 'rgba(255,255,255,.4)';
  g.fillRect(6, 6, 116, 9);
  g.fillStyle = '#b8700e';
  for (const [x, y] of [[18, 18], [110, 18], [18, 110], [110, 110]]) {
    g.beginPath();
    g.arc(x, y, 6, 0, Math.PI * 2);
    g.fill();
  }
  g.font = '900 84px Nunito, system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = 12;
  g.strokeStyle = '#8a4f06';
  g.strokeText('?', 64, 70);
  g.fillStyle = '#fffaf0';
  g.fillText('?', 64, 70);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function texturaTexto(texto, color = '#fff', borde = '#7a4a10') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const g = c.getContext('2d');
  g.font = '900 60px Nunito, system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = 12;
  g.strokeStyle = borde;
  g.strokeText(texto, 128, 50, 240);
  g.fillStyle = color;
  g.fillText(texto, 128, 50, 240);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra });
}

function malla(geo, material, sombra = true) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = sombra;
  m.receiveShadow = true;
  return m;
}

function barajar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function textoSegmento(s) {
  if (s.tipo === 'monedas') return `${s.cantidad}`;
  if (s.tipo === 'ticket') return '+1';
  if (s.tipo === 'nada') return 'Nada';
  if (s.tipo === 'perder') return `-${s.cantidad}`;
  return RAREZAS[s.rareza].nombre;
}

function texturaOvillo() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#e56b8a';
  g.fillRect(0, 0, 256, 128);
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 3;
  for (let k = 0; k < 26; k++) {
    g.beginPath();
    const y = k * 6 - 10;
    g.moveTo(0, y);
    g.bezierCurveTo(80, y + 30, 170, y - 30, 256, y + 10);
    g.stroke();
  }
  g.strokeStyle = 'rgba(120,20,50,0.35)';
  g.lineWidth = 2;
  for (let k = 0; k < 14; k++) {
    g.beginPath();
    g.moveTo(k * 20, 0);
    g.bezierCurveTo(k * 20 + 40, 50, k * 20 - 30, 90, k * 20 + 10, 128);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function texturaPared(base, raya) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = raya;
  for (let x = 0; x < 128; x += 32) g.fillRect(x, 0, 12, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 2);
  return t;
}

function texturaMadera() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const tonos = ['#9a6b45', '#8c603d', '#a3744c', '#94673f'];
  for (let i = 0; i < 8; i++) {
    g.fillStyle = tonos[i % 4];
    g.fillRect(0, i * 32, 256, 32);
    g.fillStyle = 'rgba(0,0,0,0.18)';
    g.fillRect(0, i * 32 + 30, 256, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

export class Zarpazo {
  constructor({ ev, ui, nombreGato, razaGato }) {
    this.ev = ev;
    this.ui = ui;
    this.nombreGato = nombreGato || 'Michi';
    this.razaGato = razaGato || null;
    this.colisores = [];
    this.estado = 'apuntar';
    this.reparto = barajar(REPARTO);
    this.ultimoT = 0;
  }

  async abrir() {
    if (document.getElementById('zarpazo')) return;
    const capa = document.createElement('div');
    capa.id = 'zarpazo';
    capa.innerHTML = `
      <canvas class="zp-lienzo"></canvas>
      <button class="zp-cerrar" aria-label="Cerrar">✕</button>
      <div class="zp-hud"><div class="zp-dinero">🪙 <span class="zp-monedas"></span></div><div class="zp-tickets"></div></div>
      <div class="zp-pie"><button class="zp-premios">🎁 Premios</button></div>
      <div class="zp-pago oculto"></div>
      <div class="zp-fuerza"><i></i></div>`;
    document.body.appendChild(capa);
    this.capa = capa;
    this.lienzo = capa.querySelector('.zp-lienzo');
    capa.querySelector('.zp-cerrar').addEventListener('click', () => this.cerrar());
    capa.querySelector('.zp-premios').addEventListener('click', () => this.verPremios());
    requestAnimationFrame(() => capa.classList.add('abierto'));
    this.montar();
    await this.pintarAlfombra();
    this.refrescarCoste();
    this.eventos();
    this.mostrarPago();
    this.bucle = t => this.frame(t);
    this.raf = requestAnimationFrame(this.bucle);
  }

  cerrar() {
    if (this.estado === 'volando') {
      this.cierrePendiente = true;
      return;
    }
    cancelAnimationFrame(this.raf);
    this.raf = null;
    window.removeEventListener('resize', this.alRedimensionar);
    this.capa.classList.remove('abierto');
    setTimeout(() => {
      this.renderer.dispose();
      this.escena.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
      });
      this.capa.remove();
    }, 260);
    if (this.alCerrar) this.alCerrar();
  }

  montar() {
    const r = new THREE.WebGLRenderer({ canvas: this.lienzo, antialias: true, alpha: false });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    this.renderer = r;
    const e = new THREE.Scene();
    e.background = new THREE.Color(0xf6e3cf);
    this.escena = e;
    this.camara = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    this.alRedimensionar = () => this.redimensionar();
    window.addEventListener('resize', this.alRedimensionar);
    this.redimensionar();

    e.add(new THREE.HemisphereLight(0xfff4e6, 0x8a6b55, 1.25));
    const sol = new THREE.DirectionalLight(0xffefd8, 2.2);
    sol.position.set(2.2, 6, 3);
    sol.castShadow = true;
    sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -2.2, right: 2.2, top: 4, bottom: -1.5, near: 0.5, far: 14 });
    sol.shadow.bias = -0.0008;
    e.add(sol);

    const suelo = malla(new THREE.PlaneGeometry(4.4, 3.6), mat(0xffffff, { map: texturaMadera(), roughness: 0.8 }), false);
    suelo.rotation.x = -Math.PI / 2;
    suelo.position.set(0, 0, 0.1);
    e.add(suelo);
    const paredF = malla(new THREE.PlaneGeometry(5, 4.6), mat(0xffffff, { map: texturaPared('#f3c9c4', '#efbcb6') }), false);
    paredF.position.set(0, 2.3, ARENA.z0);
    e.add(paredF);
    for (const [w, x, z, ry] of [[4.4, 0, ARENA.z0 + 0.01, 0]]) {
      const zocalo = malla(new THREE.BoxGeometry(w, 0.12, 0.02), mat(0xffffff), false);
      zocalo.position.set(x, 0.06, z);
      zocalo.rotation.y = ry;
      e.add(zocalo);
    }
    const ventana = new THREE.Group();
    const marco = malla(new THREE.BoxGeometry(0.62, 0.8, 0.04), mat(0xffffff), false);
    const cristal = malla(new THREE.PlaneGeometry(0.54, 0.72), new THREE.MeshBasicMaterial({ color: 0xbfe3f5 }), false);
    cristal.position.z = 0.025;
    const cruz1 = malla(new THREE.BoxGeometry(0.03, 0.72, 0.03), mat(0xffffff), false);
    cruz1.position.z = 0.03;
    const cruz2 = malla(new THREE.BoxGeometry(0.54, 0.03, 0.03), mat(0xffffff), false);
    cruz2.position.z = 0.03;
    ventana.add(marco, cristal, cruz1, cruz2);
    ventana.position.set(0.5, 3.15, ARENA.z0 + 0.02);
    e.add(ventana);

    this.alfombra = malla(new THREE.PlaneGeometry(RUG.x1 - RUG.x0, RUG.z1 - RUG.z0), mat(0xffffff, { roughness: 0.95 }), false);
    this.alfombra.rotation.x = -Math.PI / 2;
    this.alfombra.position.set((RUG.x0 + RUG.x1) / 2, 0.004, (RUG.z0 + RUG.z1) / 2);
    e.add(this.alfombra);
    this.brillo = malla(new THREE.PlaneGeometry((RUG.x1 - RUG.x0) / RUG.cols, (RUG.z1 - RUG.z0) / RUG.rows), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), false);
    this.brillo.rotation.x = -Math.PI / 2;
    this.brillo.position.y = 0.01;
    e.add(this.brillo);

    this.montarEstanteria();
    this.montarObstaculos();
    this.montarGato();
    this.montarBloques();
    this.particulas = [];
    this.flotantes = [];
    this.geoConfeti = new THREE.PlaneGeometry(0.035, 0.022);
    this.matsConfeti = [0xf2c75c, 0xe0604f, 0x7fb2ec, 0x8fcfa6, 0xb07ee0, 0xf08aa4, 0xffffff].map(c => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));

    const ovillo = malla(new THREE.SphereGeometry(R, 28, 20), mat(0xffffff, { map: texturaOvillo(), roughness: 0.95 }));
    const hilo = malla(new THREE.TorusGeometry(R * 0.75, 0.008, 6, 20, Math.PI), mat(0xe56b8a), false);
    hilo.rotation.set(0.4, 0.3, 0);
    ovillo.add(hilo);
    this.ovillo = ovillo;
    e.add(ovillo);
    this.ponerOvillo();

    this.puntos = [];
    const matPunto = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 14; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), matPunto);
      p.visible = false;
      e.add(p);
      this.puntos.push(p);
    }
  }

  redimensionar() {
    const w = innerWidth;
    const h = innerHeight;
    this.renderer.setSize(w, h, false);
    this.camara.aspect = w / h;
    const medio = Math.tan(THREE.MathUtils.degToRad(this.camara.fov / 2));
    const dist = Math.max(6, 1.4 / (medio * this.camara.aspect), 2.55 / medio);
    const dir = new THREE.Vector3(0.04, 0.62, 1).normalize();
    const centro = new THREE.Vector3(-0.02, 1.45, 0.05);
    this.camara.position.copy(centro).addScaledVector(dir, dist);
    this.camara.lookAt(centro.x, centro.y - 0.05, centro.z + 0.05);
    this.camara.updateProjectionMatrix();
    this.camBase = null;
  }

  montarEstanteria() {
    const e = this.escena;
    const madera = mat(0xc99467, { roughness: 0.7 });
    const oscura = mat(0xa87447);
    const g = new THREE.Group();
    const { c, h } = ESTANTE;
    const fondo = malla(new THREE.BoxGeometry(h.x * 2, h.y * 2, 0.04), oscura);
    fondo.position.set(0, 0, -h.z + 0.02);
    g.add(fondo);
    for (const sx of [-1, 1]) {
      const lado = malla(new THREE.BoxGeometry(0.05, h.y * 2, h.z * 2), madera);
      lado.position.set(sx * (h.x - 0.025), 0, 0);
      g.add(lado);
    }
    const colores = [0xe0604f, 0x7fb2ec, 0xf2c75c, 0x8fcfa6, 0xb07ee0, 0xf08aa4, 0xf0a64a];
    let k = 0;
    for (let i = 0; i <= 6; i++) {
      const y = -h.y + i * (h.y * 2 / 6);
      const balda = malla(new THREE.BoxGeometry(h.x * 2, 0.05, h.z * 2), madera);
      balda.position.set(0, Math.min(y, h.y - 0.025), 0);
      g.add(balda);
      if (i < 6) {
        let x = -h.x + 0.1;
        while (x < h.x - 0.12) {
          const ancho = 0.05 + Math.random() * 0.04;
          const alto = 0.22 + Math.random() * 0.14;
          const libro = malla(new THREE.BoxGeometry(ancho, alto, 0.22), mat(colores[k++ % colores.length]), false);
          libro.position.set(x + ancho / 2, y + 0.025 + alto / 2, -0.02);
          libro.rotation.z = Math.random() < 0.15 ? 0.15 : 0;
          g.add(libro);
          x += ancho + 0.012;
          if (Math.random() < 0.12) x += 0.12;
        }
      }
    }
    g.position.copy(c);
    e.add(g);
    this.colisores.push({ t: 'caja', c: c.clone(), h: h.clone(), rot: 0, e: 0.35 });

    const balda = new THREE.Group();
    const tabla = malla(new THREE.BoxGeometry(0.56, 0.06, 0.4), madera);
    balda.add(tabla);
    const maceta = malla(new THREE.CylinderGeometry(0.06, 0.045, 0.1, 12), mat(0xd9825b), true);
    maceta.position.set(0.15, 0.08, -0.05);
    const hojas = malla(new THREE.SphereGeometry(0.08, 10, 8), mat(0x6fb36b), true);
    hojas.position.set(0.15, 0.17, -0.05);
    balda.add(maceta, hojas);
    balda.position.set(0.72, 1.05, -0.45);
    balda.rotation.z = 0.18;
    e.add(balda);
    this.colisores.push({ t: 'caja', c: new THREE.Vector3(0.72, 1.05, -0.45), h: new THREE.Vector3(0.28, 0.03, 0.2), rot: 0.18, e: 0.4 });
    this.colisores.push({ t: 'cil', x: 0.87, z: -0.5, r: 0.07, y0: 1.08, y1: 1.3, e: 0.5 });
  }

  montarObstaculos() {
    const e = this.escena;
    const pouf = new THREE.Group();
    const cuerpo = malla(new THREE.CylinderGeometry(0.22, 0.22, 0.28, 24), mat(0xf2a6b8, { roughness: 0.95 }));
    cuerpo.position.y = 0.14;
    const tapa = malla(new THREE.CylinderGeometry(0.21, 0.22, 0.05, 24), mat(0xf7c1cd, { roughness: 0.95 }));
    tapa.position.y = 0.3;
    const boton = malla(new THREE.SphereGeometry(0.03, 10, 8), mat(0xe0607f), false);
    boton.position.y = 0.33;
    pouf.add(cuerpo, tapa, boton);
    pouf.position.set(-0.5, 0, -0.165);
    e.add(pouf);
    this.pouf = pouf;
    this.colisores.push({ t: 'cil', x: -0.5, z: -0.165, r: 0.22, y0: 0, y1: 0.32, e: 1.15, obj: pouf });

    this.rebotadores = [pouf];
    for (const [x, z] of [[0.5, -0.165], [-0.5, 0.745], [0, 0.29], [0, 1.16]]) this.crearMuelle(x, z);
    const cama = new THREE.Group();
    const lona = malla(new THREE.CylinderGeometry(0.21, 0.21, 0.02, 28), mat(0x3b3f4a, { roughness: 0.6 }));
    lona.position.y = 0.13;
    const aro = malla(new THREE.TorusGeometry(0.22, 0.025, 8, 32), mat(0x5ab0e8, { roughness: 0.4 }), true);
    aro.rotation.x = Math.PI / 2;
    aro.position.y = 0.135;
    cama.add(lona, aro);
    for (let k = 0; k < 5; k++) {
      const a = k / 5 * Math.PI * 2;
      const pata = malla(new THREE.CylinderGeometry(0.012, 0.012, 0.13, 6), mat(0x8a8f99, { metalness: 0.5 }), false);
      pata.position.set(Math.cos(a) * 0.19, 0.065, Math.sin(a) * 0.19);
      cama.add(pata);
    }
    cama.position.set(0.36, 0, -0.8);
    e.add(cama);
    this.rebotadores.push(cama);
    this.colisores.push({ t: 'cil', x: 0.36, z: -0.8, r: 0.22, y0: 0, y1: 0.14, e: 1.5, kick: 0.7, obj: cama });
    const repisa = new THREE.Group();
    const tablaR = malla(new THREE.BoxGeometry(0.6, 0.05, 0.3), mat(0xc99467, { roughness: 0.7 }));
    repisa.add(tablaR);
    const goma = malla(new THREE.BoxGeometry(0.6, 0.02, 0.3), mat(0xf08aa4, { roughness: 0.5 }), false);
    goma.position.y = 0.035;
    repisa.add(goma);
    repisa.position.set(0.55, 2.15, -0.82);
    repisa.rotation.z = 0.32;
    e.add(repisa);
    this.rebotadores.push(repisa);
    this.colisores.push({ t: 'caja', c: new THREE.Vector3(0.55, 2.15, -0.82), h: new THREE.Vector3(0.3, 0.035, 0.15), rot: 0.32, e: 1.1, obj: repisa });

    for (const [x, z, color] of [[0.5, 0.745, 0xffffff]]) {
      const taza = new THREE.Group();
      const cuerpoT = malla(new THREE.CylinderGeometry(0.09, 0.075, 0.15, 18), mat(color, { roughness: 0.35 }));
      cuerpoT.position.y = 0.075;
      const asa = malla(new THREE.TorusGeometry(0.045, 0.012, 8, 16), mat(color, { roughness: 0.35 }), false);
      asa.position.set(0.1, 0.08, 0);
      const cafe = malla(new THREE.CircleGeometry(0.08, 16), mat(0x6b3f22), false);
      cafe.rotation.x = -Math.PI / 2;
      cafe.position.y = 0.14;
      taza.add(cuerpoT, asa, cafe);
      taza.position.set(x, 0, z);
      e.add(taza);
      this.taza = taza;
      this.colisores.push({ t: 'cil', x, z, r: 0.09, y0: 0, y1: 0.15, e: 0.55, obj: taza });
    }

    const lampara = new THREE.Group();
    const pie = malla(new THREE.CylinderGeometry(0.13, 0.15, 0.04, 20), mat(0x3b3b3b, { metalness: 0.4 }));
    pie.position.y = 0.02;
    const poste = malla(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 10), mat(0x3b3b3b, { metalness: 0.4 }));
    poste.position.y = 0.64;
    const pantalla = malla(new THREE.CylinderGeometry(0.13, 0.2, 0.25, 22, 1, true), mat(0xfff1d6, { side: THREE.DoubleSide, emissive: 0xffd68a, emissiveIntensity: 0.55 }));
    pantalla.position.y = 1.37;
    const bombilla = malla(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff3c2 }), false);
    bombilla.position.y = 1.32;
    const luz = new THREE.PointLight(0xffd59a, 1.6, 3.5, 1.6);
    luz.position.y = 1.3;
    lampara.add(pie, poste, pantalla, bombilla, luz);
    lampara.position.set(0.8, 0, -0.82);
    e.add(lampara);
    this.lampara = lampara;
    this.colisores.push({ t: 'cil', x: 0.8, z: -0.82, r: 0.035, y0: 0, y1: 1.25, e: 0.5 });
    this.colisores.push({ t: 'cil', x: 0.8, z: -0.82, r: 0.2, y0: 1.25, y1: 1.5, e: 0.45, obj: lampara });
    this.sobreAlfombra = [...this.rebotadores.filter(o => o !== repisa), this.taza].filter(Boolean).map(o => ({ o, base: o.scale.clone() }));

  }

  crearMuelle(x, z) {
    const muelle = new THREE.Group();
    const acero = mat(0xc9d0d8, { metalness: 0.85, roughness: 0.28 });
    const R = 0.088;
    const ALTO = 0.255;
    const VUELTAS = 6.5;
    class Helice extends THREE.Curve {
      getPoint(t, v = new THREE.Vector3()) {
        const a = t * VUELTAS * Math.PI * 2;
        const cierre = 0.07;
        let h;
        if (t < cierre) h = t / cierre * 0.012;
        else if (t > 1 - cierre) h = ALTO - 0.012 + (t - (1 - cierre)) / cierre * 0.012;
        else h = 0.012 + (t - cierre) / (1 - 2 * cierre) * (ALTO - 0.024);
        return v.set(Math.cos(a) * R, h + 0.012, Math.sin(a) * R);
      }
    }
    const hilo = malla(new THREE.TubeGeometry(new Helice(), 260, 0.0115, 8, false), acero, true);
    muelle.add(hilo);
    for (const y of [0.012, ALTO + 0.012]) {
      const tope = malla(new THREE.SphereGeometry(0.0115, 8, 6), acero, false);
      const a = y < 0.1 ? 0 : VUELTAS * Math.PI * 2;
      tope.position.set(Math.cos(a) * R, y, Math.sin(a) * R);
      muelle.add(tope);
    }
    muelle.position.set(x, 0, z);
    this.escena.add(muelle);
    this.rebotadores.push(muelle);
    this.colisores.push({ t: 'cil', x, z, r: 0.11, y0: 0, y1: 0.26, e: 1.45, kick: 1.2, obj: muelle });
  }

  montarGato() {
    try {
      const p = crearModeloMascota('gato', ESPECIES);
      if (this.razaGato) try { ponerPelaje(p, this.razaGato); } catch (e) {}
      this.gato = p;
      const alto = new THREE.Box3().setFromObject(p.raiz).getSize(new THREE.Vector3()).y || 1;
      p.raiz.scale.multiplyScalar(0.5 / alto);
      p.raiz.position.copy(GATO_ARRIBA);
      p.raiz.rotation.y = 1.1;
      p.raiz.traverse(o => { if (o.isMesh) o.castShadow = true; });
      this.escena.add(p.raiz);
      if (p.mixer) ponerClip(p, 'sit', 0);
    } catch (e) {
      this.gato = null;
    }
  }

  montarBloques() {
    const tex = texturaLucky();
    this.matLucky = mat(0xffffff, { map: tex, roughness: 0.45, metalness: 0.1, emissive: 0xffb020, emissiveIntensity: 0.18 });
    const geo = new RoundedBoxGeometry(MEDIO_BLOQUE * 2, MEDIO_BLOQUE * 2, MEDIO_BLOQUE * 2, 3, 0.018);
    this.geoLucky = geo;
    this.bloques = HUECOS_BLOQUE.map(([x, y, z], i) => {
      const m = malla(geo, this.matLucky);
      m.position.set(x, y, z);
      m.visible = false;
      this.escena.add(m);
      return { m, c: new THREE.Vector3(x, y, z), activo: false, fase: i * 1.7 };
    });
    this.elegirBloques();
  }

  elegirBloques() {
    const orden = barajar(this.bloques.map((_, i) => i)).slice(0, 7);
    this.bloques.forEach((b, i) => {
      b.activo = orden.includes(i);
      b.m.visible = b.activo;
      b.m.scale.setScalar(b.activo ? 0.01 : 1);
      b.aparece = b.activo ? 0 : null;
      b.roto = false;
    });
  }

  confeti(pos, n = 26, fuerza = 1.6) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(this.geoConfeti, this.matsConfeti[i % this.matsConfeti.length]);
      m.position.copy(pos);
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      this.escena.add(m);
      const a = Math.random() * Math.PI * 2;
      const v = new THREE.Vector3(Math.cos(a), 0.6 + Math.random() * 1.1, Math.sin(a)).multiplyScalar(fuerza * (0.5 + Math.random() * 0.6));
      this.particulas.push({ m, v, giro: new THREE.Vector3(Math.random() * 12, Math.random() * 12, Math.random() * 12), vida: 1.2 + Math.random() * 0.6 });
    }
  }

  flotar(pos, tex, ancho = 0.42, vida = 1.2) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(ancho, ancho * (tex.image.height / tex.image.width), 1);
    sp.position.copy(pos);
    sp.renderOrder = 30;
    this.escena.add(sp);
    this.flotantes.push({ sp, t: 0, vida, y0: pos.y });
    return sp;
  }

  romperBloque(i, bono) {
    const b = this.bloques[i];
    if (!b || b.roto) return;
    b.roto = true;
    b.m.visible = false;
    this.confeti(b.m.position, 22, 1.3);
    const txt = bono.tickets ? '+1 🎟️' : `+${bono.monedas} 🪙`;
    this.flotar(b.m.position.clone().add(new THREE.Vector3(0, 0.12, 0)), texturaTexto(txt, '#fff6d8'), 0.46);
    this.combo = (this.combo || 0) + 1;
    this.mostrarCombo();
    this.temblor = 0.12;
    if (this.ev.alSonido) this.ev.alSonido(this.combo > 1 ? 'premio' : 'pop');
  }

  mostrarCombo() {
    let el = this.capa.querySelector('.zp-combo');
    if (!el) {
      el = document.createElement('div');
      el.className = 'zp-combo';
      this.capa.appendChild(el);
    }
    const textos = ['', '¡Bloque!', '¡Combo x2!', '¡Combo x3! 🔥', '¡Combo x4! 🔥🔥', '¡¡COMBO x5!! 🤯'];
    el.textContent = textos[Math.min(this.combo, 5)];
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }

  saltoGato(destino, dur, clip, alAcabar) {
    if (!this.gato) { if (alAcabar) alAcabar(); return; }
    const r = this.gato.raiz;
    this.saltoG = { desde: r.position.clone(), hasta: destino.clone(), t: 0, dur, alAcabar };
    const dx = destino.x - r.position.x;
    const dz = destino.z - r.position.z;
    if (Math.hypot(dx, dz) > 0.05) r.rotation.y = Math.atan2(dx, dz) + 0.68;
    if (this.gato.mixer && clip) ponerClip(this.gato, clip, 0.12);
  }

  ponerOvillo() {
    this.ovillo.position.copy(SALIDA);
    this.ovillo.quaternion.identity();
  }

  async pintarAlfombra() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    const fuentes = SEGMENTOS.map(s => {
      const mini = this.ui && this.ui.mini;
      if (!mini) return null;
      if (s.tipo === 'monedas') return mini.piezas('premio:monedas', PIEZAS_PREMIO.monedas);
      if (s.tipo === 'ticket') return mini.piezas('premio:ticket', PIEZAS_PREMIO.ticket);
      if (s.tipo === 'item') return mini.piezas(`premio:regalo:${s.rareza}`, PIEZAS_PREMIO.regalo(COLOR_REGALO[s.rareza]));
      return null;
    });
    if (!this.imagenes) {
      this.imagenes = await Promise.all(fuentes.map(src => new Promise(res => {
        if (!src) return res(null);
        const im = new Image();
        im.onload = () => res(im);
        im.onerror = () => res(null);
        im.src = src;
      })));
    }
    const tw = 512 / RUG.cols;
    const th = 512 / RUG.rows;
    g.fillStyle = '#fff3dc';
    g.fillRect(0, 0, 512, 512);
    this.reparto.forEach((idx, k) => {
      const col = k % RUG.cols;
      const fila = Math.floor(k / RUG.cols);
      const s = SEGMENTOS[idx];
      const x = col * tw;
      const y = fila * th;
      if (!(this.reveladas && (this.reveladas === 'todas' || this.reveladas.includes(k)))) {
        this.pintarSorpresa(g, x, y, tw, th, k);
        return;
      }
      if (this.reveladas === 'todas' && this.ganadora !== k) g.globalAlpha = 0.55;
      g.fillStyle = s.color;
      g.fillRect(x + 4, y + 4, tw - 8, th - 8);
      g.strokeStyle = 'rgba(255,255,255,0.65)';
      g.setLineDash([7, 6]);
      g.lineWidth = 3;
      g.strokeRect(x + 10, y + 10, tw - 20, th - 20);
      g.setLineDash([]);
      const im = this.imagenes[idx];
      if (im) g.drawImage(im, x + tw / 2 - 34, y + 12, 68, 68);
      else {
        g.font = '56px serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(s.tipo === 'nada' ? '💨' : '💸', x + tw / 2, y + 48);
      }
      g.textAlign = 'center';
      g.textBaseline = 'alphabetic';
      g.font = '900 24px Nunito, system-ui, sans-serif';
      g.lineWidth = 6;
      g.lineJoin = 'round';
      g.strokeStyle = 'rgba(59,47,38,.6)';
      g.fillStyle = '#fff';
      const t = textoSegmento(s);
      g.strokeText(t, x + tw / 2, y + th - 18);
      g.fillText(t, x + tw / 2, y + th - 18);
      g.globalAlpha = 1;
      if (this.ganadora === k) {
        g.strokeStyle = '#fff';
        g.lineWidth = 8;
        g.strokeRect(x + 6, y + 6, tw - 12, th - 12);
      }
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    if (this.alfombra.material.map) this.alfombra.material.map.dispose();
    this.alfombra.material.map = tex;
    this.alfombra.material.needsUpdate = true;
  }

  pintarSorpresa(g, x, y, tw, th, k) {
    const m = 8;
    const grad = g.createLinearGradient(x, y, x, y + th);
    grad.addColorStop(0, '#ffd451');
    grad.addColorStop(1, '#f2a91e');
    g.fillStyle = '#b36b0c';
    g.fillRect(x + m - 2, y + m + 2, tw - 2 * m + 4, th - 2 * m + 4);
    g.fillStyle = grad;
    g.fillRect(x + m, y + m, tw - 2 * m, th - 2 * m);
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.fillRect(x + m, y + m, tw - 2 * m, 8);
    g.fillStyle = '#c47a12';
    for (const [px, py] of [[x + m + 9, y + m + 9], [x + tw - m - 9, y + m + 9], [x + m + 9, y + th - m - 9], [x + tw - m - 9, y + th - m - 9]]) {
      g.beginPath();
      g.arc(px, py, 4.5, 0, Math.PI * 2);
      g.fill();
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 78px Nunito, system-ui, sans-serif';
    g.lineJoin = 'round';
    g.lineWidth = 10;
    g.strokeStyle = '#8a4f06';
    g.strokeText('?', x + tw / 2, y + th / 2 + 4);
    g.fillStyle = '#fffaf0';
    g.fillText('?', x + tw / 2, y + th / 2 + 4);
    g.textBaseline = 'alphabetic';
  }

  refrescarCoste() {
    const e = this.ev.alEstadoRuleta();
    const coste = e.coste;
    this.capa.querySelector('.zp-tickets').textContent = `🎟️ ${e.tickets || 0}`;
    this.capa.querySelector('.zp-monedas').textContent = e.monedas ?? '';
    this.puedePagar = !!(e.gratis || e.tickets > 0 || (e.monedas ?? Infinity) >= coste);
    this.capa.classList.toggle('sin-pago', !this.puedePagar);
  }

  eventos() {
    const lz = this.lienzo;
    lz.addEventListener('pointerdown', ev => {
      if (this.estado !== 'apuntar') return;
      if (this.ev.alPrimerToque) this.ev.alPrimerToque();
      if (!this.confirmarPago()) return;
      lz.setPointerCapture(ev.pointerId);
      this.arrastre = { x: ev.clientX, y: ev.clientY, id: ev.pointerId };
      this.apuntar(0, 0);
    });
    lz.addEventListener('pointermove', ev => {
      if (!this.arrastre || ev.pointerId !== this.arrastre.id) return;
      this.apuntar(ev.clientX - this.arrastre.x, ev.clientY - this.arrastre.y);
    });
    const fin = ev => {
      if (!this.arrastre || ev.pointerId !== this.arrastre.id) return;
      const dx = ev.clientX - this.arrastre.x;
      const dy = ev.clientY - this.arrastre.y;
      this.arrastre = null;
      this.puntos.forEach(p => { p.visible = false; });
      this.capa.querySelector('.zp-fuerza').classList.remove('ver');
      const { fuerza } = this.disparo(dx, dy);
      if (ev.type === 'pointercancel' || fuerza < 0.1) return;
      this.lanzar(dx, dy);
    };
    lz.addEventListener('pointerup', fin);
    lz.addEventListener('pointercancel', fin);
  }

  confirmarPago() {
    if (this.confirmado) return true;
    this.mostrarPago();
    return false;
  }

  mostrarPago() {
    const capa = this.capa && this.capa.querySelector('.zp-pago');
    if (!capa) return;
    const e = this.ev.alEstadoRuleta();
    this.refrescarCoste();
    if (e.gratis) {
      capa.innerHTML = `
      <div class="zp-pago-caja">
        <b class="zp-pago-tit">🐾 El zarpazo de ${this.nombreGato}</b>
        <p>Lanza el ovillo: arrastra hacia abajo para cargar y a los lados para apuntar.</p>
        <button class="zp-pagar-gratis primario">🎁 Usar la tirada gratis de hoy</button>
        <p class="zp-pago-nota">Tenéis 🎟️ ${e.tickets || 0} · 🪙 ${e.monedas ?? 0}. Las siguientes tiradas cuestan 1 ticket o ${e.coste} monedas.</p>
        <button class="zp-pago-salir">Salir</button>
      </div>`;
      capa.classList.remove('oculto');
      this.preguntando = true;
      capa.querySelector('.zp-pagar-gratis').addEventListener('click', () => {
        this.confirmado = true;
        this.pagoTicket = undefined;
        this.preguntando = false;
        capa.classList.add('oculto');
        if (this.ev.alSonido) this.ev.alSonido('pop');
      });
      capa.querySelector('.zp-pago-salir').addEventListener('click', () => { this.preguntando = false; this.cerrar(); });
      return;
    }
    const ticket = (e.tickets || 0) > 0;
    const monedas = (e.monedas ?? Infinity) >= e.coste;
    capa.innerHTML = `
      <div class="zp-pago-caja">
        <b class="zp-pago-tit">🐾 El zarpazo de ${this.nombreGato}</b>
        <p>Lanza el ovillo: arrastra hacia abajo para cargar y a los lados para apuntar.</p>
        <button class="zp-pagar-ticket primario"${ticket ? '' : ' disabled'}>🎟️ Gastar 1 ticket <small>(tenéis ${e.tickets || 0})</small></button>
        <button class="zp-pagar-monedas"${monedas ? '' : ' disabled'}>🪙 Pagar ${e.coste} monedas</button>
        ${this.ev.alPuedeAnuncio && this.ev.alPuedeAnuncio() ? '<button class="zp-pagar-anuncio">📺 Ver un anuncio · tirada gratis</button>' : ''}
        ${!ticket && !monedas ? '<p class="zp-pago-falta">No tenéis tickets ni monedas suficientes</p>' : ''}
        <button class="zp-pago-salir">Salir</button>
      </div>`;
    capa.classList.remove('oculto');
    this.preguntando = true;
    const elegir = usaTicket => {
      this.confirmado = true;
      this.pagoTicket = usaTicket;
      this.preguntando = false;
      capa.classList.add('oculto');
      if (this.ev.alSonido) this.ev.alSonido('pop');
    };
    capa.querySelector('.zp-pagar-ticket').addEventListener('click', () => elegir(true));
    capa.querySelector('.zp-pagar-monedas').addEventListener('click', () => elegir(false));
    capa.querySelector('.zp-pago-salir').addEventListener('click', () => { this.preguntando = false; this.cerrar(); });
    const ba = capa.querySelector('.zp-pagar-anuncio');
    if (ba) ba.addEventListener('click', async () => {
      const ok = await this.ev.alVerAnuncio('zarpazo');
      if (!ok) return;
      this.preguntando = false;
      this.confirmado = true;
      capa.classList.add('oculto');
      this.refrescarCoste();
    });
  }

  mostrarGasto(texto) {
    const el = document.createElement('div');
    el.className = 'zp-gasto';
    el.textContent = texto;
    const ref = this.capa.querySelector(texto.includes('🎟️') ? '.zp-tickets' : '.zp-dinero');
    const r = ref ? ref.getBoundingClientRect() : { left: innerWidth / 2, bottom: 80, width: 0 };
    el.style.left = `${r.left + r.width / 2}px`;
    el.style.top = `${r.bottom + 4}px`;
    this.capa.appendChild(el);
    setTimeout(() => el.remove(), 1900);
  }

  disparo(dx, dy) {
    const fuerza = THREE.MathUtils.clamp(dy / (innerHeight * 0.32), 0, 1);
    const giro = THREE.MathUtils.clamp(-dx / (innerWidth * 0.45), -1, 1) * 0.95 + 0.42;
    const vel = 0.7 + fuerza * 2.1;
    const v = new THREE.Vector3(Math.sin(giro) * vel, 0.4 + fuerza * 1.4, Math.cos(giro) * vel);
    return { fuerza, v };
  }

  apuntar(dx, dy) {
    const { fuerza, v } = this.disparo(dx, dy);
    const barra = this.capa.querySelector('.zp-fuerza');
    barra.classList.add('ver');
    barra.querySelector('i').style.height = `${Math.round(fuerza * 100)}%`;
    const p = SALIDA.clone();
    const vv = v.clone();
    let t = 0;
    this.puntos.forEach((punto, i) => {
      const hasta = (i + 1) * 0.034;
      while (t < hasta) {
        vv.y += G * DT;
        p.addScaledVector(vv, DT);
        t += DT;
      }
      punto.position.copy(p);
      punto.visible = fuerza >= 0.1;
      punto.scale.setScalar(1 - i * 0.05);
    });
    if (this.gato && this.gato.raiz) this.gato.raiz.rotation.y = 1.1 + Math.atan2(v.x, v.z) * 0.6 - 0.25;
  }

  simular(v0) {
    const b = { p: SALIDA.clone(), v: v0.clone(), w: new THREE.Vector3(), vivos: this.bloques.map(x => x.activo) };
    const q = new THREE.Quaternion();
    const marcos = [];
    const eventos = [];
    let t = 0;
    let quieto = 0;
    let atascado = 0;
    let siguiente = 0;
    const eje = new THREE.Vector3();
    const dq = new THREE.Quaternion();
    while (t < 14) {
      const r = this.paso(b, t, eventos);
      t += DT;
      const vel = b.v.length();
      if (r.suelo) {
        eje.set(b.v.z, 0, -b.v.x);
        const giro = eje.length() / R * DT;
        if (giro > 1e-6) {
          dq.setFromAxisAngle(eje.normalize(), giro);
          q.premultiply(dq);
        }
      } else if (vel > 0.1) {
        dq.setFromAxisAngle(eje.set(1, 0.3, 0.2).normalize(), vel * DT * 6);
        q.premultiply(dq);
      }
      if (t >= siguiente) {
        marcos.push({ p: b.p.clone(), q: q.clone() });
        siguiente += 1 / 60;
      }
      if (r.suelo && vel < 0.06) quieto += DT;
      else quieto = 0;
      if (b.p.y > 1.4 && vel < 0.1) atascado += DT;
      else atascado = 0;
      if (atascado > 0.6) {
        const a = Math.random() * Math.PI * 2;
        b.v.set(Math.cos(a) * 0.6 + 0.6, 0.5, Math.abs(Math.sin(a)) * 0.6 + 0.6);
        atascado = 0;
        eventos.push({ t, tipo: 'empujon' });
      }
      if (quieto > 0.3 || t > 12) break;
    }
    marcos.push({ p: b.p.clone(), q: q.clone() });
    const col = THREE.MathUtils.clamp(Math.floor((b.p.x - RUG.x0) / (RUG.x1 - RUG.x0) * RUG.cols), 0, RUG.cols - 1);
    const fila = THREE.MathUtils.clamp(Math.floor((b.p.z - RUG.z0) / (RUG.z1 - RUG.z0) * RUG.rows), 0, RUG.rows - 1);
    return { marcos, eventos, casilla: fila * RUG.cols + col };
  }

  paso(b, t, eventos) {
    b.v.y += G * DT;
    b.p.addScaledVector(b.v, DT);
    let suelo = false;
    const choque = (n, pen, e, f = 0.12, c = null) => {
      b.p.addScaledVector(n, pen);
      const vn = b.v.dot(n);
      if (vn < 0) {
        const fuerte = -vn;
        b.v.addScaledVector(n, -(1 + (fuerte < 0.35 ? 0 : e)) * vn);
        const vt = b.v.clone().addScaledVector(n, -b.v.dot(n));
        b.v.addScaledVector(vt, -f * Math.min(1, fuerte));
        if (c && c.kick && fuerte > 0.4) {
          const lado = new THREE.Vector3(-n.z, 0, n.x).normalize();
          b.v.addScaledVector(lado, (Math.random() - 0.5) * 2 * c.kick);
          b.v.y += 0.4 + Math.random() * 0.6;
        }
        if (fuerte > 0.45) eventos.push({ t, tipo: c && c.kick ? 'muelle' : 'bote', fuerza: fuerte, obj: c && c.obj });
      }
      if (n.y > 0.6) suelo = true;
    };
    if (b.p.y < R) {
      const vn = -b.v.y;
      b.p.y = R;
      if (b.v.y < 0) {
        b.v.y = vn > 0.45 ? vn * 0.62 : 0;
        if (vn > 0.6) eventos.push({ t, tipo: 'suelo', fuerza: vn });
      }
      suelo = true;
    }
    if (b.p.x < ARENA.x0 + R) choque(new THREE.Vector3(1, 0, 0), ARENA.x0 + R - b.p.x, 0.85);
    if (b.p.x > ARENA.x1 - R) choque(new THREE.Vector3(-1, 0, 0), b.p.x - (ARENA.x1 - R), 0.85);
    if (b.p.z < ARENA.z0 + R) choque(new THREE.Vector3(0, 0, 1), ARENA.z0 + R - b.p.z, 0.85);
    if (b.p.z > ARENA.z1 - R) choque(new THREE.Vector3(0, 0, -1), b.p.z - (ARENA.z1 - R), 0.85);
    for (const c of this.colisores) {
      if (c.t === 'caja') {
        const co = Math.cos(c.rot);
        const si = Math.sin(c.rot);
        const dx = b.p.x - c.c.x;
        const dy = b.p.y - c.c.y;
        const dz = b.p.z - c.c.z;
        const lx = dx * co + dy * si;
        const ly = -dx * si + dy * co;
        const cx = THREE.MathUtils.clamp(lx, -c.h.x, c.h.x);
        const cy = THREE.MathUtils.clamp(ly, -c.h.y, c.h.y);
        const cz = THREE.MathUtils.clamp(dz, -c.h.z, c.h.z);
        let ex = lx - cx;
        let ey = ly - cy;
        let ez = dz - cz;
        const d = Math.hypot(ex, ey, ez);
        if (d >= R) continue;
        if (d < 1e-6) {
          ex = 0;
          ey = 1;
          ez = 0;
          const n = new THREE.Vector3(-si, co, 0);
          choque(n, R + (c.h.y - ly), c.e, c.f, c);
          continue;
        }
        ex /= d;
        ey /= d;
        ez /= d;
        const n = new THREE.Vector3(ex * co - ey * si, ex * si + ey * co, ez);
        choque(n, R - d, c.e, c.f, c);
      } else {
        if (b.p.y > c.y1 + R || b.p.y < c.y0 - R) continue;
        const dx = b.p.x - c.x;
        const dz = b.p.z - c.z;
        const d = Math.hypot(dx, dz);
        if (b.p.y > c.y1) {
          if (d < c.r) choque(new THREE.Vector3(0, 1, 0), c.y1 + R - b.p.y, c.e, 0.1, c);
          else {
            const cx = c.x + dx / d * c.r;
            const cz = c.z + dz / d * c.r;
            const e = new THREE.Vector3(b.p.x - cx, b.p.y - c.y1, b.p.z - cz);
            const dd = e.length();
            if (dd < R && dd > 1e-6) choque(e.divideScalar(dd), R - dd, c.e, 0.1, c);
          }
        } else if (d < c.r + R && d > 1e-6) {
          choque(new THREE.Vector3(dx / d, 0, dz / d), c.r + R - d, c.e, 0.1, c);
        }
      }
    }
    if (b.vivos) {
      for (let i = 0; i < this.bloques.length; i++) {
        if (!b.vivos[i]) continue;
        const c = this.bloques[i].c;
        const h = MEDIO_BLOQUE + 0.01;
        const cx = THREE.MathUtils.clamp(b.p.x, c.x - h, c.x + h);
        const cy = THREE.MathUtils.clamp(b.p.y, c.y - h, c.y + h);
        const cz = THREE.MathUtils.clamp(b.p.z, c.z - h, c.z + h);
        const e = new THREE.Vector3(b.p.x - cx, b.p.y - cy, b.p.z - cz);
        const d = e.length();
        if (d >= R) continue;
        const n = d > 1e-6 ? e.divideScalar(d) : new THREE.Vector3(0, 1, 0);
        choque(n, R - d, 0.7, 0.1, null);
        b.v.y = Math.max(b.v.y, 0) + 0.9;
        b.vivos[i] = false;
        eventos.push({ t, tipo: 'bloque', i });
      }
    }
    if (suelo) {
      const k = 1 - (b.p.y <= R + 0.002 ? 2.2 : 1.2) * DT;
      b.v.x *= k;
      b.v.z *= k;
    }
    return { suelo };
  }

  lanzar(dx, dy) {
    this.refrescarCoste();
    if (!this.puedePagar) {
      if (this.ev.alSonido) this.ev.alSonido('error');
      this.ui.aviso('No tenéis tickets ni monedas suficientes', true);
      return;
    }
    const { v } = this.disparo(dx, dy);
    v.multiplyScalar(0.96 + Math.random() * 0.08);
    v.applyAxisAngle(new THREE.Vector3(0, 1, 0), (Math.random() - 0.5) * 0.08);
    const sim = this.simular(v);
    this.reparto = barajar(REPARTO);
    const antes = this.ev.alEstadoRuleta();
    const res = this.ev.alGirar(this.reparto[sim.casilla], { conTicket: this.pagoTicket !== false });
    if (!res) return;
    this.confirmado = false;
    if (!antes.gratis) this.mostrarGasto(this.pagoTicket !== false && antes.tickets > 0 ? '-1 🎟️' : `-${antes.coste} 🪙`);
    this.pagoTicket = undefined;
    const bonos = {};
    const total = { monedas: 0, tickets: 0 };
    for (const e of sim.eventos) {
      if (e.tipo !== 'bloque') continue;
      const bono = sortearBono();
      bonos[e.i] = bono;
      total.monedas += bono.monedas || 0;
      total.tickets += bono.tickets || 0;
    }
    if ((total.monedas || total.tickets) && this.ev.alBonusZarpazo) this.ev.alBonusZarpazo(total);
    this.bonos = bonos;
    this.totalBono = total;
    this.combo = 0;
    this.sim = sim;
    this.res = res;
    this.estado = 'volando';
    this.tVuelo = -0.38;
    this.evento = 0;
    this.refrescarCoste();
    if (this.gato && this.gato.mixer) {
      ponerClip(this.gato, 'swat', 0.1);
      const acc = this.gato.acciones && this.gato.acciones.swat;
      const dur = acc && acc.getClip ? acc.getClip().duration / Math.max(0.1, acc.getEffectiveTimeScale ? acc.getEffectiveTimeScale() : 1) : 0.9;
      const g = this.gato;
      clearTimeout(this.tSwat);
      this.tSwat = setTimeout(() => { if (this.gato === g && g.clip === 'swat') ponerClip(g, 'sit', 0.25); }, Math.min(1400, Math.max(450, dur * 1000 * 0.92)));
    }
    if (this.ev.alSonido) setTimeout(() => this.ev.alSonido('maullido'), 120);
  }

  aterrizar() {
    this.estado = 'premio';
    const k = this.sim.casilla;
    const col = k % RUG.cols;
    const fila = Math.floor(k / RUG.cols);
    const tw = (RUG.x1 - RUG.x0) / RUG.cols;
    const th = (RUG.z1 - RUG.z0) / RUG.rows;
    this.brillo.position.x = RUG.x0 + tw * (col + 0.5);
    this.brillo.position.z = RUG.z0 + th * (fila + 0.5);
    this.tBrillo = 0;
    const s = SEGMENTOS[this.reparto[k]];
    this.ganadora = k;
    this.reveladas = [];
    const malo = s.tipo === 'nada' || s.tipo === 'perder';
    const centro = new THREE.Vector3(this.brillo.position.x, 0, this.brillo.position.z);
    const caja = malla(this.geoLucky, this.matLucky);
    caja.position.set(centro.x, 0.05, centro.z);
    caja.scale.setScalar(0.01);
    caja.visible = false;
    this.escena.add(caja);
    this.cajaPremio = { m: caja, t: 0, centro, malo, idx: this.reparto[k], hecho: false, espera: true };
    const seguir = (ms, fn) => setTimeout(() => { if (this.estado === 'premio') fn(); }, ms);
    this.animarObjetos(0);
    for (const b of this.bloques || []) if (b.activo && !b.roto) { b.roto = true; this.confeti(b.m.position, 6, 0.6); b.m.visible = false; }
    if (this.ev.alSonido) this.ev.alSonido('pop');
    seguir(600, () => {
      this.reveladas = 'todas';
      this.pintarAlfombra();
      if (this.ev.alSonido) this.ev.alSonido('tic');
    });
    seguir(1500, () => {
      this.zoomPremio = { t: 0, objetivo: 1, centro };
      const bola = this.ovillo.position.clone();
      const lado = bola.x < 0.6 ? 1 : -1;
      const junto = new THREE.Vector3(bola.x - lado * 0.28, 0, bola.z);
      this.saltoGato(junto, 0.7, 'jump', () => {
        if (!this.gato) return;
        this.gato.raiz.rotation.y = Math.atan2(lado, 0) + 0.68;
        const fuera = new THREE.Vector3(lado * 3.2, 0, bola.z + 0.2);
        this.llevar = { t: 0, dur: 1.5, desde: this.gato.raiz.position.clone(), hasta: fuera, lado };
        if (this.gato.mixer) ponerClip(this.gato, this.gato.acciones.walk ? 'walk' : 'jump', 0.15);
        if (this.ev.alSonido) this.ev.alSonido('maullido');
      });
    });
    seguir(2700, () => {
      this.cajaPremio.espera = false;
      this.cajaPremio.m.visible = true;
      this.cajaPremio.t = 0;
      if (this.ev.alSonido) this.ev.alSonido('tic');
    });
    seguir(4700, () => {
      this.ev.alFinGiro(this.res.premio);
      this.estado = 'reponer';
      setTimeout(() => this.reponer(), 500);
    });
  }

  animarObjetos(hacia) {
    this.animObjs = { t: 0, dur: 0.45, hacia };
  }

  async reponer() {
    this.brillo.material.opacity = 0;
    if (this.zoomPremio) this.zoomPremio.objetivo = 0;
    this.llevar = null;
    this.animarObjetos(1);
    this.reparto = barajar(REPARTO);
    this.reveladas = null;
    this.ganadora = null;
    await this.pintarAlfombra();
    if (this.cajaPremio) {
      this.escena.remove(this.cajaPremio.m);
      if (this.cajaPremio.sp) this.escena.remove(this.cajaPremio.sp);
      this.cajaPremio = null;
    }
    const el = this.capa.querySelector('.zp-combo');
    if (el) el.classList.remove('pop');
    this.ponerOvillo();
    this.ovillo.visible = true;
    this.elegirBloques();
    if (this.gato && Math.abs(this.gato.raiz.position.x) > 1.6) this.gato.raiz.position.set(Math.sign(this.gato.raiz.position.x) * 1.7, 0, 0.3);
    this.saltoGato(GATO_ARRIBA, 0.9, 'jump', () => {
      if (this.gato) {
        this.gato.raiz.rotation.y = 1.1;
        if (this.gato.mixer) ponerClip(this.gato, 'sit', 0.2);
      }
    });
    this.estado = 'apuntar';
    this.refrescarCoste();
    if (this.cierrePendiente) {
      this.cierrePendiente = false;
      this.cerrar();
      return;
    }
    const esperar = () => {
      if (!this.capa || !this.capa.isConnected || this.estado !== 'apuntar' || this.confirmado) return;
      if (document.querySelector('#dialogo.abierto')) { setTimeout(esperar, 400); return; }
      this.mostrarPago();
    };
    setTimeout(esperar, 600);
  }

  verPremios() {
    const ui = this.ui;
    const filas = ['raro', 'epico', 'legendario'].map(r => `<h4 class="gen-sub" style="color:${RAREZAS[r].color}">${RAREZAS[r].nombre}</h4><div class="zp-lista">${poolDe(r).map(id => {
      const info = infoItem(id);
      return info ? `<div class="mini-premio" style="--c:${RAREZAS[r].color}">${ui.img(ui.mini.item(id))}<span>${info.nombre}</span></div>` : '';
    }).join('')}</div>`).join('');
    ui.dialogo({
      titulo: '🎁 Lo que puede tocar',
      html: `<p class="gen-intro">Las 16 cajas sorpresa de la alfombra esconden: 3 de monedas (×2 cada una), objetos comunes y raros (×2), un épico, un legendario, un ticket… y también «nada» y -100. Se barajan en cada zarpazo, así que es pura suerte. Además, cada bloque ? flotante que rompa el ovillo suelta un extra (+5, +10 o +20 monedas, y a veces un ticket) y si rompe varios hacéis combo. Los raros, épicos y legendarios solo se consiguen aquí.</p><div class="zp-premios-lista">${filas}</div>`,
      botones: [{ texto: '¡A por ello!', tipo: 'primario' }]
    });
  }

  frame(ahora) {
    this.raf = requestAnimationFrame(this.bucle);
    const dt = Math.min(0.05, (ahora - (this.ultimoT || ahora)) / 1000);
    this.ultimoT = ahora;
    if (this.gato && this.gato.mixer) this.gato.mixer.update(dt);
    let lento = 0;
    if (this.estado === 'volando') {
      const quedan = this.sim.marcos.length - 1 - this.tVuelo * 60;
      const bajo = this.ovillo.position.y < 0.35;
      lento = this.tVuelo > 0.6 && quedan < 55 && bajo ? 1 : 0;
      this.lentoV = (this.lentoV || 0) + (lento - (this.lentoV || 0)) * Math.min(1, dt * 5);
      this.tVuelo += dt * (1 - this.lentoV * 0.5);
      if (this.tVuelo >= 0) {
        const i = Math.min(this.sim.marcos.length - 1, Math.floor(this.tVuelo * 60));
        const m = this.sim.marcos[i];
        this.ovillo.position.copy(m.p);
        this.ovillo.quaternion.copy(m.q);
        while (this.evento < this.sim.eventos.length && this.sim.eventos[this.evento].t <= this.tVuelo) {
          const e = this.sim.eventos[this.evento++];
          if (e.tipo === 'bloque') this.romperBloque(e.i, (this.bonos && this.bonos[e.i]) || { monedas: 5 });
          else if (this.ev.alSonido) this.ev.alSonido(e.tipo === 'muelle' ? 'pop' : 'tic');
          if (e.obj) e.obj.userData.golpe = 1;
        }
        if (i >= this.sim.marcos.length - 1) this.aterrizar();
      }
    } else this.lentoV = Math.max(0, (this.lentoV || 0) - dt * 2);
    const tt = ahora / 1000;
    for (const b of this.bloques || []) {
      if (!b.activo || b.roto) continue;
      if (b.aparece !== null && b.aparece < 1) {
        b.aparece = Math.min(1, b.aparece + dt * 2.5);
        const k = b.aparece;
        b.m.scale.setScalar(Math.max(0.01, 1 + Math.sin(k * Math.PI) * 0.25 * (1 - k) - (1 - k) * (1 - k)));
      }
      b.m.position.y = b.c.y + Math.sin(tt * 2.2 + b.fase) * 0.025;
      b.m.rotation.y = tt * 0.9 + b.fase;
    }
    for (let i = this.particulas.length - 1; i >= 0; i--) {
      const q = this.particulas[i];
      q.vida -= dt;
      q.v.y -= 4.5 * dt;
      q.v.multiplyScalar(1 - dt * 1.2);
      q.m.position.addScaledVector(q.v, dt);
      if (q.m.position.y < 0.012) { q.m.position.y = 0.012; q.v.set(0, 0, 0); }
      q.m.rotation.x += q.giro.x * dt;
      q.m.rotation.y += q.giro.y * dt;
      if (q.vida <= 0) { this.escena.remove(q.m); this.particulas.splice(i, 1); }
    }
    for (let i = this.flotantes.length - 1; i >= 0; i--) {
      const f = this.flotantes[i];
      f.t += dt;
      f.sp.position.y = f.y0 + Math.min(1, f.t / f.vida) * 0.35;
      f.sp.material.opacity = Math.min(1, (f.vida - f.t) * 3);
      if (f.t >= f.vida) {
        this.escena.remove(f.sp);
        f.sp.material.map.dispose();
        f.sp.material.dispose();
        this.flotantes.splice(i, 1);
      }
    }
    const cp = this.cajaPremio;
    if (cp && !cp.espera) {
      cp.t += dt;
      if (!cp.hecho) {
        const k = Math.min(1, cp.t / 0.55);
        cp.m.scale.setScalar(Math.max(0.01, k * (1 + Math.sin(k * Math.PI) * 0.4)));
        cp.m.position.y = 0.05 + k * 0.3 + Math.sin(cp.t * 9) * 0.02 * k;
        cp.m.rotation.y += dt * (4 + cp.t * 14);
        cp.m.rotation.x = Math.sin(cp.t * 20) * 0.08 * k;
        if (cp.t >= 0.95) {
          cp.hecho = true;
          cp.m.visible = false;
          const p = cp.m.position.clone();
          this.confeti(p, cp.malo ? 10 : 46, cp.malo ? 1 : 2.2);
          this.temblor = cp.malo ? 0.05 : 0.2;
          const im = this.imagenes && this.imagenes[cp.idx];
          let tex;
          if (im) { tex = new THREE.Texture(im); tex.needsUpdate = true; tex.colorSpace = THREE.SRGBColorSpace; }
          else tex = texturaTexto(textoSegmento(SEGMENTOS[cp.idx]), cp.malo ? '#ffe1dc' : '#fff6d8', cp.malo ? '#8a2d22' : '#7a4a10');
          cp.sp = this.flotar(p, tex, im ? 0.5 : 0.6, 1.25);
          if (this.ev.alSonido) this.ev.alSonido(cp.malo ? 'error' : 'premio');
        }
      }
    }
    const ao = this.animObjs;
    if (ao && this.sobreAlfombra) {
      ao.t += dt;
      const k = Math.min(1, ao.t / ao.dur);
      const f = ao.hacia ? k * k * (3 - 2 * k) : 1 - k * k * (3 - 2 * k);
      for (const { o, base } of this.sobreAlfombra) {
        o.visible = f > 0.01;
        o.scale.copy(base).multiplyScalar(Math.max(0.01, f));
      }
      if (k >= 1) this.animObjs = null;
    }
    const ll = this.llevar;
    if (ll && this.gato) {
      ll.t += dt;
      const k = Math.min(1, ll.t / ll.dur);
      const e = k * k;
      const r = this.gato.raiz;
      r.position.lerpVectors(ll.desde, ll.hasta, e);
      r.position.y = Math.abs(Math.sin(ll.t * 14)) * 0.03;
      this.ovillo.position.set(r.position.x + ll.lado * 0.26, R, r.position.z + Math.sin(ll.t * 9) * 0.03);
      this.ovillo.rotateZ(-ll.lado * dt * 9);
      if (k >= 1) { this.llevar = null; this.ovillo.visible = false; }
    }
    const sg = this.saltoG;
    if (sg && this.gato) {
      sg.t += dt;
      const k = Math.min(1, sg.t / sg.dur);
      const e = k * k * (3 - 2 * k);
      this.gato.raiz.position.lerpVectors(sg.desde, sg.hasta, e);
      this.gato.raiz.position.y += Math.sin(k * Math.PI) * (0.35 + Math.abs(sg.desde.y - sg.hasta.y) * 0.25);
      if (k >= 1) {
        this.saltoG = null;
        if (sg.alAcabar) sg.alAcabar();
      }
    }
    for (const o of [...(this.rebotadores || []), this.lampara]) {
      if (!o) continue;
      const g = o.userData.golpe || 0;
      if (g > 0) {
        o.userData.golpe = Math.max(0, g - dt * 3);
        const s = 1 + Math.sin(g * 18) * g * 0.12;
        o.scale.set(1 + (s - 1) * 0.5, s, 1 + (s - 1) * 0.5);
      }
    }
    if (this.estado === 'premio' || this.estado === 'reponer') {
      this.tBrillo = (this.tBrillo || 0) + dt;
      this.brillo.material.opacity = 0.35 + Math.sin(this.tBrillo * 9) * 0.25;
      if (!this.llevar && this.ovillo.visible && this.tBrillo < 1.5) this.ovillo.position.y = R + Math.abs(Math.sin(this.tBrillo * 7)) * 0.05 * Math.max(0, 1 - this.tBrillo);
    }
    if (this.estado === 'apuntar') this.ovillo.rotation.y += dt * 0.6;
    this.camBase = this.camBase || { p: this.camara.position.clone(), q: this.camara.quaternion.clone() };
    const zoom = this.lentoV || 0;
    this.camara.position.copy(this.camBase.p);
    this.camara.quaternion.copy(this.camBase.q);
    if (zoom > 0.001) {
      const hacia = this.ovillo.position.clone().sub(this.camBase.p);
      this.camara.position.addScaledVector(hacia, zoom * 0.18);
      const mira = new THREE.Matrix4().lookAt(this.camara.position, this.ovillo.position, new THREE.Vector3(0, 1, 0));
      const qm = new THREE.Quaternion().setFromRotationMatrix(mira);
      this.camara.quaternion.slerp(qm, zoom * 0.3);
    }
    const zp = this.zoomPremio;
    if (zp) {
      zp.t += dt;
      zp.k = (zp.k || 0) + (zp.objetivo - (zp.k || 0)) * Math.min(1, dt * 2.6);
      const e = zp.k;
      if (e > 0.001) {
        const mira = zp.centro.clone().setY(0.12);
        const cerca = mira.clone().add(new THREE.Vector3(0.05, 1.45, 1.6));
        this.camara.position.lerp(cerca, e);
        const m = new THREE.Matrix4().lookAt(this.camara.position, mira, new THREE.Vector3(0, 1, 0));
        this.camara.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(m), e);
      }
      if (zp.objetivo === 0 && e < 0.002) this.zoomPremio = null;
    }
    if (this.temblor > 0) {
      this.temblor = Math.max(0, this.temblor - dt);
      const a = this.temblor * 0.12;
      this.camara.position.x += (Math.random() - 0.5) * a;
      this.camara.position.y += (Math.random() - 0.5) * a;
    }
    this.renderer.render(this.escena, this.camara);
  }
}
