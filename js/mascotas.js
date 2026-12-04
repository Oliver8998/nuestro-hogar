import { caro } from './balance.js';
import * as THREE from 'three';
import { liberar } from './modelos.js';
const CAJA_DESLIZ = new THREE.Box3();
const POS_DESLIZ = new THREE.Vector3();
const ESC_DESLIZ = new THREE.Vector3();
import { crearModeloMascota as crearModelo, ponerClip, cerrarOjos, ponerPelaje } from './modeloMascota.js';

export const ESPECIES = {
  conejo: { nombre: 'Conejo', kenney: 'animal-bunny', precio: 180, texto: 'Tranquilo y suave como una nube', color: 0xf2ede6, secundario: 0xf6c9d0, orejas: 'largas', cola: 'bola', tam: 0.85, velocidad: 0.6, salta: true, dientes: true, bigotes: true, pies: 0.12, salto: 0.45 },
  pato: { nombre: 'Pollito', kenney: 'animal-chick', precio: 160, texto: 'Pequeñito, amarillo y muy curioso', ave: true, color: 0xf7d84a, secundario: 0xf7d84a, pico: 0xf08c2a, tam: 0.8, velocidad: 0.5, salto: 0.5, aletea: true },
  cerdito: { nombre: 'Cerdito', kenney: 'animal-pig', precio: 200, texto: 'Glotón, rosita y muy cariñoso', color: 0xf4a6b8, secundario: 0xf8c8d4, orejas: 'redondas', cola: 'corta', tam: 0.95, velocidad: 0.5, salto: 0.4 },
  gato: { nombre: 'Gato', kenney: 'animal-cat', glb: './assets/gato/gato.glb?v=192', ojosCerrados: './assets/gato/ojos_cerrados.jpg?v=193', alto: 0.74, giro: 0.6, crece: 7, desfase: { stretch: 0.05, idle5: 0.05, pounce: 0.02, run: 0.012 }, huesos: ['head', 'neck2'], clips: { idle0: ['cat_idle', 1], idle1: ['cat_idle', 0.8], idle2: ['cat_sit', 0.8], idle3: ['cat_sit', 1], idle4: ['cat_lie', 1], idle5: ['cat_stretch', 1], idle6: ['cat_groom', 1], wave: ['cat_wave', 1], jump: ['cat_jump', 1], pounce: ['cat_pounce', 1], belly: ['cat_belly', 1], groom: ['cat_groom', 1], swat: ['cat_swat', 1], stretch: ['cat_stretch', 1], walk: ['Walking', 1], run: ['Running', 1], scratch: ['cat_scratch', 1], knead: ['cat_knead', 1], eat: ['cat_eat', 1], dance: ['cat_jump', 1], static: ['cat_lie', 1], sleep: ['cat_sleep', 1], lie: ['cat_lie', 1], sit: ['cat_sit', 1], 'gesture-positive': ['cat_sit', 1], 'gesture-negative': ['cat_swat', 0.8] }, precio: 250, texto: 'Peludito y achuchable. Llega siendo un bebé y va creciendo', color: 0xf0a860, secundario: 0xfff3e0, orejas: 'punta', cola: 'larga', tam: 1, velocidad: 0.7, gato: true, rayas: true, calcetines: 0xfff3e0, salto: 0.85 },
  koala: { nombre: 'Koala', kenney: 'animal-koala', precio: 300, texto: 'Dormilón y abrazable', color: 0x9a9aa6, secundario: 0xe0e0e6, orejas: 'redondas', cola: null, tam: 0.95, velocidad: 0.4, salto: 0.6 },
  perro: { nombre: 'Perro', kenney: 'animal-dog', precio: 350, texto: 'Leal, juguetón y siempre contento', color: 0xc9925a, secundario: 0xf5e6d0, orejas: 'caidas', cola: 'corta', tam: 1.15, velocidad: 0.85, perro: true, hocico: 'largo', parche: true, salto: 0.55, levantaPata: true },
  loro: { nombre: 'Loro', kenney: 'animal-parrot', precio: 380, texto: 'Repite todo lo que oye por casa', ave: true, loro: true, color: 0x4caf50, secundario: 0xf2d06b, pico: 0x3d3d3d, tam: 0.85, velocidad: 0.5, salto: 1.9, vuela: true },
  pinguino: { nombre: 'Pingüino', kenney: 'animal-penguin', exclusivo: 'epico', texto: 'Elegante, aunque se resbala', ave: true, pinguino: true, color: 0x2b2b33, secundario: 0xffffff, pico: 0xf0a020, tam: 0.95, velocidad: 0.4, salto: 0 },
  zorro: { nombre: 'Zorrito', kenney: 'animal-fox', exclusivo: 'legendario', texto: 'Curioso y con una cola enorme', color: 0xe87a3a, secundario: 0xfff6ee, orejas: 'punta-grande', cola: 'esponjosa', tam: 1, velocidad: 0.8, hocico: 'zorro', calcetines: 0x3b2a22, bigotes: true, salto: 0.62, levantaPata: true },
  panda: { nombre: 'Panda', kenney: 'animal-panda', exclusivo: 'legendario', texto: 'Tranquilo, redondito y adorable', color: 0xf4f4f4, secundario: 0x2b2b33, orejas: 'redondas', cola: null, tam: 1.05, velocidad: 0.45, salto: 0.5 }
};

export const ESPECIE_ANTIGUA = { hamster: 'conejo', cobaya: 'cerdito', tortuga: 'koala', dragon: 'panda' };

for (const e of Object.values(ESPECIES)) if (typeof e.precio === 'number') e.precio = caro(e.precio) * 2;

export const ACTIVAS = ['gato'];
export const activa = id => ACTIVAS.includes(id);
ESPECIES.gato.precio = 3000;

const CELDA = 0.5;
export const ARANABLES = ['sofa', 'sofa-dos', 'cama', 'cama-doble', 'silla', 'butaca', 'puff', 'puff-corazon', 'sillon-huevo', 'mesa', 'escritorio', 'comoda', 'estanteria', 'mesita', 'libreria', 'mesa-centro', 'recibidor', 'taburete', 'tumbona'];
const SUBIBLE = { sofa: 0.5, cama: 0.55, puff: 0.375, 'puff-corazon': 0.42, mesita: 0.5, caja: 0.42, comoda: 0.8, escritorio: 0.75, mesa: 0.755, tumbona: 0.3, 'sillon-huevo': 0.62, lavadora: 0.85, rascador: 0.9, estanteria: 1.6, nevera: 1.8, piano: 1.08, 'mesa-picnic': 0.75 };
const NO_SUBIR = /planta|cactus|lampara|lámpara|arbol|cerezo|flor|bonsai|maceta|jarron|vela|cuadro|espejo|perchero|paraguero|television|tele\b|ordenador|pc|guitarra|piano-cola|ventilador|radiador|pie|columna|cortina|alfombra/;
const CON_RESPALDO = new Set(['sofa', 'cama', 'sillon-huevo', 'cama-doble', 'sofa-dos', 'butaca']);
const QUIETO_ENCIMA = ['sentado', 'tumbado', 'mirar', 'acicalarse', 'bostezo', 'mirar'];
const Q = new THREE.Quaternion();
const EJES = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };
const giroNodo = (n, eje, a) => { if (n && a) n.obj.quaternion.multiply(Q.setFromAxisAngle(EJES[eje], a)); };
const curva = x => x * x * (3 - 2 * x);
let NX = 12;
let NZ = 12;
let OX = 6;

export function usarRejilla(muebles) {
  NX = muebles.lx * 2 + (muebles.ex || 0);
  NZ = muebles.lz * 2;
  OX = muebles.lx;
}

export const RAZAS = {
  naranja: { nombre: 'Atigrado naranja', rareza: 'comun', mult: 1, texto: 'El clásico gato naranja: pura energía', color: 0xf0a860 },
  gris: { nombre: 'Atigrado gris', rareza: 'comun', mult: 1, texto: 'Rayitas grises y cara de bueno', color: 0x9a9a9e },
  negro: { nombre: 'Negro', rareza: 'comun', mult: 1, texto: 'Ojos dorados y mucho misterio', color: 0x2a272c },
  blanco: { nombre: 'Blanco', rareza: 'comun', mult: 1, texto: 'Blanco nuboso de ojos azules', color: 0xf4f2ee },
  esmoquin: { nombre: 'Esmoquin', rareza: 'comun', mult: 1.1, texto: 'Siempre va de etiqueta, con calcetines blancos', color: 0x26232a, caracter: { traviesa: 1.3 } },
  siames: { nombre: 'Siamés', rareza: 'raro', mult: 1.5, texto: 'Muy charlatán: maúlla para todo', color: 0xeee0c8, caracter: { maulla: 3, carino: 1.3 } },
  carey: { nombre: 'Carey', rareza: 'raro', mult: 1.5, texto: 'Tricolor y con mucho carácter', color: 0xe8892e, caracter: { traviesa: 1.6, maulla: 1.3 } },
  bengali: { nombre: 'Bengalí', rareza: 'raro', mult: 1.7, texto: 'Manchas de leopardo y energía infinita', color: 0xd89a48, caracter: { energia: 1.7, juega: 1.8, salto: 1.15, locura: 2.5 } },
  azul: { nombre: 'Azul ruso', rareza: 'raro', mult: 1.5, texto: 'Elegante y tímido con las visitas', color: 0x7e8896, caracter: { timido: 3, carino: 1.2 } },
  persa: { nombre: 'Persa', rareza: 'raro', mult: 1.6, tam: 1.05, texto: 'Esponjoso y tranquilísimo. Muy dormilón', color: 0xf2dcb4, caracter: { energia: 0.55, siesta: 1.7, salto: 0.75, locura: 0.3 } },
  mainecoon: { nombre: 'Maine coon', rareza: 'epico', mult: 2.2, tam: 1.28, texto: 'Un gigante bonachón y muy cariñoso', color: 0x8a6440, caracter: { energia: 0.8, carino: 1.6, locura: 0.6 } },
  esfinge: { nombre: 'Esfinge', rareza: 'epico', mult: 2.2, tam: 0.95, texto: 'Sin pelo: busca el sol y las mantitas', color: 0xe8bcb0, caracter: { calor: 3, carino: 1.5 } },
  galaxia: { nombre: 'Gato galaxia', rareza: 'legendario', mult: 3.5, texto: 'Nadie sabe de dónde salió. Brilla de noche', color: 0x2a2070, caracter: { brilla: 1, locura: 1.5 } }
};
export const caracterRaza = (raza, k) => ((RAZAS[raza] && RAZAS[raza].caracter) || {})[k] ?? 1;
const PESO_RAREZA = { comun: 10, raro: 4, epico: 1.5, legendario: 0.4 };
export function razaAlAzar(soloComunes = false) {
  const ids = Object.keys(RAZAS).filter(k => !soloComunes || RAZAS[k].rareza === 'comun');
  let r = Math.random() * ids.reduce((s, k) => s + PESO_RAREZA[RAZAS[k].rareza], 0);
  for (const k of ids) if ((r -= PESO_RAREZA[RAZAS[k].rareza]) <= 0) return k;
  return ids[0];
}
export function heredarRaza(a, b) {
  a = a || 'naranja';
  b = b || 'naranja';
  const r = Math.random();
  const par = [a, b].sort().join('+');
  if (par === 'naranja+negro' || par === 'carey+negro' || par === 'carey+naranja') {
    if (r < 0.4) return 'carey';
    if (r < 0.95) return Math.random() < 0.5 ? a : b;
    return 'esmoquin';
  }
  if (r < 0.88) return a === b ? a : (Math.random() < 0.5 ? a : b);
  return razaAlAzar(true);
}

export const PERSONALIDADES = {
  dormilona: { nombre: 'Dormilona', icono: '😴', texto: 'Se cansa enseguida y adora sus siestas' },
  traviesa: { nombre: 'Traviesa', icono: '😼', texto: 'Le encanta tirar cosas al suelo' },
  glotona: { nombre: 'Glotona', icono: '🍖', texto: 'Siempre tiene hambre' },
  carinosa: { nombre: 'Cariñosa', icono: '🥰', texto: 'Casi nunca está triste' },
  juguetona: { nombre: 'Juguetona', icono: '🎾', texto: 'Quiere jugar a todas horas' }
};

export const ACCESORIOS = {
  lazo: 'Lazo',
  gorro: 'Gorrito',
  collar: 'Collar',
  gafas: 'Gafas de sol',
  corona: 'Corona'
};

function crearAccesorio(id) {
  const g = new THREE.Group();
  if (id === 'lazo') {
    const m = mat(0xe05070);
    for (const s of [-1, 1]) {
      const ala = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.06, 10), m);
      ala.rotation.z = s * Math.PI / 2;
      ala.position.x = s * 0.035;
      g.add(ala);
    }
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), m));
    g.position.set(0.05, 0.085, 0.02);
    g.rotation.z = -0.3;
  } else if (id === 'gorro') {
    const cono = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.13, 16), mat(0xd23c3c));
    cono.position.y = 0.06;
    const borde = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.016, 8, 18), mat(0xf7f4ef));
    borde.rotation.x = Math.PI / 2;
    const pompon = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), mat(0xf7f4ef));
    pompon.position.y = 0.13;
    g.add(cono, borde, pompon);
    g.position.set(0, 0.08, -0.01);
    g.rotation.z = 0.25;
  } else if (id === 'collar') {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.014, 8, 20), mat(0x4f81bd));
    t.rotation.x = Math.PI / 2;
    const placa = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.006, 12), mat(0xf2c84b, { metalness: 0.6, roughness: 0.3 }));
    placa.rotation.x = Math.PI / 2;
    placa.position.set(0, -0.015, 0.09);
    g.add(t, placa);
    g.position.set(0, -0.08, 0);
  } else if (id === 'gafas') {
    const m = mat(0x1e1e1e, { roughness: 0.3 });
    for (const s of [-1, 1]) {
      const lente = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 14), m);
      lente.rotation.x = Math.PI / 2;
      lente.position.set(s * 0.05, 0, 0);
      g.add(lente);
    }
    const puente = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.008, 0.008), m);
    g.add(puente);
    g.position.set(0, 0.025, 0.1);
  } else if (id === 'corona') {
    const m = mat(0xf2c84b, { metalness: 0.6, roughness: 0.3 });
    const aro = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.035, 14, 1, true), m);
    aro.material.side = THREE.DoubleSide;
    g.add(aro);
    for (let k = 0; k < 5; k++) {
      const a = k / 5 * Math.PI * 2;
      const pico = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.04, 6), m);
      pico.position.set(Math.cos(a) * 0.055, 0.035, Math.sin(a) * 0.055);
      g.add(pico);
    }
    const gema = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), mat(0xe05070));
    gema.position.set(0, 0, 0.06);
    g.add(gema);
    g.position.set(0, 0.095, 0);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra });
}

export function crearModeloMascota(especieId) {
  return crearModelo(especieId, ESPECIES);
}

function celdaDe(x, z) {
  return [
    THREE.MathUtils.clamp(Math.floor(x / CELDA + OX), 0, NX - 1),
    THREE.MathUtils.clamp(Math.floor(z / CELDA + NZ / 2), 0, NZ - 1)
  ];
}

function centroCelda(i, j) {
  return new THREE.Vector3((i - OX + 0.5) * CELDA, 0, (j - NZ / 2 + 0.5) * CELDA);
}

function camino(bloqueadas, desde, hasta) {
  const clave = (i, j) => i * NZ + j;
  const inicio = clave(desde[0], desde[1]);
  const fin = clave(hasta[0], hasta[1]);
  if (inicio === fin) return [];
  const previo = new Map([[inicio, -1]]);
  const cola = [inicio];
  while (cola.length) {
    const actual = cola.shift();
    if (actual === fin) break;
    const i = Math.floor(actual / NZ);
    const j = actual % NZ;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + di;
      const nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= NX || nj >= NZ) continue;
      const k = clave(ni, nj);
      if (previo.has(k)) continue;
      if (bloqueadas.has(k) && k !== fin) continue;
      previo.set(k, actual);
      cola.push(k);
    }
  }
  if (!previo.has(fin)) return null;
  const ruta = [];
  for (let k = fin; k !== inicio; k = previo.get(k)) ruta.unshift(centroCelda(Math.floor(k / NZ), k % NZ));
  return ruta;
}

const GEO_MANCHA = new THREE.SphereGeometry(1, 10, 6);
GEO_MANCHA.userData.compartida = true;
function crearRaton() {
  const g = new THREE.Group();
  const gris = new THREE.MeshStandardMaterial({ color: 0x9a9aa0, roughness: 0.9 });
  const rosa = new THREE.MeshStandardMaterial({ color: 0xe8a0a8, roughness: 0.7 });
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), gris);
  cuerpo.scale.set(1.5, 0.8, 1);
  cuerpo.position.y = 0.03;
  g.add(cuerpo);
  for (const s of [-1, 1]) {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), rosa);
    o.scale.set(0.4, 1, 1);
    o.position.set(0.045, 0.06, s * 0.018);
    g.add(o);
  }
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), rosa);
  nariz.position.set(0.068, 0.03, 0);
  g.add(nariz);
  const cola = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.004, 4, 12, Math.PI), rosa);
  cola.position.set(-0.095, 0.02, 0);
  cola.rotation.x = Math.PI / 2;
  g.add(cola);
  return g;
}

function crearMosca() {
  const g = new THREE.Group();
  const negro = new THREE.MeshStandardMaterial({ color: 0x1a1a1e, roughness: 0.4 });
  const ala = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), negro);
  c.scale.set(1.4, 1, 1);
  g.add(c);
  const alas = [];
  for (const s of [-1, 1]) {
    const piv = new THREE.Group();
    piv.position.set(-0.005, 0.012, 0);
    const a = new THREE.Mesh(new THREE.CircleGeometry(0.018, 8), ala);
    a.position.set(-0.008, 0, s * 0.014);
    a.rotation.x = Math.PI / 2;
    piv.add(a);
    g.add(piv);
    alas.push(piv);
  }
  g.userData.alas = alas;
  return g;
}

function crearBicho() {
  const g = new THREE.Group();
  const negro = new THREE.MeshStandardMaterial({ color: 0x3a2a22, roughness: 0.5 });
  const brillo = new THREE.MeshStandardMaterial({ color: 0x5b3a26, roughness: 0.3 });
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), brillo);
  cuerpo.scale.set(0.8, 0.55, 1.25);
  cuerpo.position.y = 0.022;
  g.add(cuerpo);
  const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), negro);
  cabeza.position.set(0, 0.02, 0.04);
  g.add(cabeza);
  const antenas = new THREE.Group();
  antenas.position.set(0, 0.026, 0.05);
  for (const s of [-1, 1]) {
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.04, 4), negro);
    a.position.set(s * 0.008, 0.008, 0.016);
    a.rotation.set(1.0, 0, s * 0.4);
    antenas.add(a);
  }
  g.add(antenas);
  const patas = [];
  for (const z of [-0.018, 0, 0.018]) {
    for (const s of [-1, 1]) {
      const pv = new THREE.Group();
      pv.position.set(s * 0.016, 0.014, z);
      const pata = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.003, 0.003), negro);
      pata.position.x = s * 0.014;
      pata.rotation.z = s * -0.5;
      pv.add(pata);
      g.add(pv);
      patas.push(pv);
    }
  }
  g.userData.patas = patas;
  g.userData.antenas = antenas;
  g.scale.setScalar(1.5);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

let TEX_Z = null;
function texturaZ() {
  if (TEX_Z) return TEX_Z;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.font = '900 54px system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.lineWidth = 8;
  x.strokeStyle = '#3c4f8f';
  x.strokeText('Z', 32, 34);
  x.fillStyle = '#ffffff';
  x.fillText('Z', 32, 34);
  TEX_Z = new THREE.CanvasTexture(c);
  TEX_Z.colorSpace = THREE.SRGBColorSpace;
  return TEX_Z;
}

function actualizarZzz(m, dt, activo) {
  if (!m.zzz) {
    if (!activo) return;
    m.zzz = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texturaZ(), transparent: true, depthWrite: false, depthTest: false }));
      s.renderOrder = 15;
      s.raycast = () => {};
      s.userData.fase = i / 3;
      m.zzz.add(s);
    }
    m.grupo.add(m.zzz);
  }
  m.zzz.visible = activo;
  if (!activo) return;
  const k = 1 / Math.max(0.3, m.grupo.scale.x);
  const alto = (m.e.alto || 0.42) * 0.55 + 0.05;
  for (const s of m.zzz.children) {
    s.userData.fase = (s.userData.fase + dt / 3.2) % 1;
    const f = s.userData.fase;
    s.position.set((0.08 + f * 0.26 + Math.sin(f * 7) * 0.04) * k, (alto + f * 0.5) * k, 0);
    s.scale.setScalar((0.1 + f * 0.12) * k);
    s.material.opacity = Math.min(1, f * 6) * Math.min(1, (1 - f) * 3);
  }
  m.zzz.rotation.y = -m.grupo.rotation.y;
}

const RAYO_ALTURA = new THREE.Raycaster();
const ABAJO = new THREE.Vector3(0, -1, 0);

function alturaReal(mueble, x, z, porDefecto) {
  const padre = mueble.parent;
  if (!padre) return porDefecto;
  padre.updateMatrixWorld(true);
  let mejor = -Infinity;
  for (const [dx, dz] of [[0, 0], [0.12, 0], [-0.12, 0], [0, 0.12], [0, -0.12]]) {
    const o = padre.localToWorld(new THREE.Vector3(x + dx, 4, z + dz));
    RAYO_ALTURA.set(o, ABAJO);
    RAYO_ALTURA.far = 8;
    const hits = RAYO_ALTURA.intersectObject(mueble, true).filter(h => h.object.visible && !h.object.userData.sinRayo);
    if (!hits.length) continue;
    const y = padre.worldToLocal(hits[0].point.clone()).y;
    if (dx === 0 && dz === 0) { mejor = y; break; }
    if (y > mejor) mejor = y;
  }
  if (!isFinite(mejor)) return porDefecto;
  if (mejor < porDefecto * 0.5 - 0.05 || mejor > porDefecto * 1.6 + 0.1) return porDefecto;
  return mejor;
}

const MAT_MANCHA = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 1 });

class Mascota {
  constructor(datos) {
    this.id = datos.id;
    this.especie = datos.especie;
    this.nombre = datos.nombre;
    this.hambre = datos.hambre ?? 80;
    this.felicidad = datos.felicidad ?? 80;
    this.energia = datos.energia ?? 90;
    const claves = Object.keys(PERSONALIDADES);
    this.personalidad = datos.personalidad || claves[Math.floor(Math.random() * claves.length)];
    this.nacida = datos.nacida ?? Date.now() - 5 * 86400000;
    this.accesorio = datos.accesorio || null;
    this.trucos = datos.trucos || {};
    this.ultimaCria = datos.ultimaCria || 0;
    this.sucia = datos.sucia || 0;
    this.hab = datos.hab ?? null;
    this.e = ESPECIES[this.especie];
    this.raza = this.e && this.e.gato ? (RAZAS[datos.raza] ? datos.raza : 'naranja') : null;
    this.tamRaza = (this.raza && RAZAS[this.raza].tam) || 1;
    this.partes = crearModeloMascota(this.especie);
    if (this.raza) ponerPelaje(this.partes, this.raza);
    if (this.raza === 'galaxia' && this.partes.pieles) for (const k of this.partes.pieles) {
      k.mat.emissive = new THREE.Color(0x4a3ab0);
      k.mat.emissiveIntensity = 0.35;
    }
    this.grupo = this.partes.raiz;
    this.grupo.userData.mascota = this;
    this.grupo.position.set(datos.x ?? 0, 0, datos.z ?? 0);
    this.angulo = Math.random() * Math.PI * 2;
    this.estado = 'quieto';
    this.tEstado = 1 + Math.random() * 2;
    this.ruta = [];
    this.alLlegar = null;
    this.t = Math.random() * 10;
    this.tParticula = 0;
    this.objetivoMirar = null;
  }

  serializar() {
    const p = this.grupo.position;
    return {
      id: this.id, especie: this.especie, nombre: this.nombre,
      hambre: Math.round(this.hambre), felicidad: Math.round(this.felicidad), energia: Math.round(this.energia),
      x: +p.x.toFixed(2), z: +p.z.toFixed(2),
      personalidad: this.personalidad, nacida: this.nacida, accesorio: this.accesorio,
      trucos: this.trucos, ultimaCria: this.ultimaCria, sucia: +this.sucia.toFixed(2), hab: this.hab, raza: this.raza
    };
  }

  pintarManchas() {
    const n = Math.round(Math.min(1, this.sucia) * 8);
    if (this.manchasVistas === n) return;
    this.manchasVistas = n;
    const c = this.partes.cuerpoGrupo;
    if (!this.manchas) {
      this.manchas = new THREE.Group();
      c.add(this.manchas);
      const escala = this.grupo.scale.clone();
      this.grupo.scale.setScalar(1);
      this.grupo.updateMatrixWorld(true);
      const caja = new THREE.Box3();
      c.traverse(o => { if (o.isMesh && !o.userData.mancha) caja.expandByObject(o); });
      const centro = caja.getCenter(new THREE.Vector3());
      const tam = caja.getSize(new THREE.Vector3());
      c.worldToLocal(centro);
      const s = new THREE.Vector3();
      c.getWorldScale(s);
      tam.divide(s);
      this.cajaCuerpo = { centro, tam };
      this.grupo.scale.copy(escala);
      this.semillaManchas = Array.from({ length: 8 }, () => [Math.random() * Math.PI * 2, 0.25 + Math.random() * 1.0, 0.7 + Math.random() * 0.6]);
    }
    while (this.manchas.children.length) this.manchas.remove(this.manchas.children[0]);
    const { centro, tam } = this.cajaCuerpo;
    for (let i = 0; i < n; i++) {
      const [a, b, k] = this.semillaManchas[i];
      const m = new THREE.Mesh(GEO_MANCHA, MAT_MANCHA);
      m.userData.mancha = true;
      const r = Math.min(tam.x, tam.z) * 0.13 * k;
      m.scale.set(r, r * 0.45, r);
      m.position.set(centro.x + Math.cos(a) * Math.sin(b) * tam.x * 0.47, centro.y + Math.cos(b) * tam.y * 0.47, centro.z + Math.sin(a) * Math.sin(b) * tam.z * 0.47);
      m.lookAt(centro.clone().multiplyScalar(2).sub(m.position));
      this.manchas.add(m);
    }
  }

  edadDias() {
    return (Date.now() - this.nacida) / 86400000;
  }

  crecimiento() {
    if (this.e && this.e.crece && this.partes && this.partes.propio) return (0.68 + 0.32 * this.madurez()) * (this.tamRaza || 1);
    return 0.7 + 0.3 * Math.min(1, this.edadDias() / 4);
  }

  madurez() {
    return Math.min(1, this.edadDias() / ((this.e && this.e.crece) || 4));
  }

  ponerAccesorio(id) {
    if (this.mallaAccesorio) {
      this.mallaAccesorio.parent.remove(this.mallaAccesorio);
      liberar(this.mallaAccesorio);
      this.mallaAccesorio = null;
    }
    this.accesorio = id || null;
    if (!id) return;
    const g = crearAccesorio(id);
    const destino = this.partes.cabeza || this.partes.cuerpoGrupo;
    if (!this.partes.cabeza) g.position.y += 0.35;
    destino.add(g);
    this.mallaAccesorio = g;
  }
}

export class GestorMascotas {
  constructor(escena, gestorMuebles, eventos) {
    this.escena = escena;
    this.muebles = gestorMuebles;
    this.eventos = eventos;
    this.lista = [];
    this.ausentes = [];
    this.habActual = null;
    this.pelotas = [];
  }

  celdaEn(x, z) {
    usarRejilla(this.muebles);
    return celdaDe(x, z);
  }

  todas() {
    return [...this.lista, ...this.ausentes];
  }

  ponerPlanta(hab) {
    this.habActual = hab;
    for (const m of [...this.lista]) {
      if (m.hab === null || m.hab === undefined) m.hab = hab;
      if (m.hab !== hab && !m.viajando) this.ausentar(m);
    }
    for (const m of [...this.ausentes]) {
      if (m.hab === hab) this.presentar(m);
    }
  }

  ausentar(m) {
    this.lista = this.lista.filter(x => x !== m);
    if (!this.ausentes.includes(m)) this.ausentes.push(m);
    if (m.grupo.parent) m.grupo.parent.remove(m.grupo);
    m.ruta = [];
    m.alLlegar = null;
    m.encima = null;
    m.salto = null;
    m.estado = 'quieto';
    m.alturaBase = 0;
    m.grupo.position.y = 0;
  }

  presentar(m, pos = null) {
    this.ausentes = this.ausentes.filter(x => x !== m);
    if (!this.lista.includes(m)) this.lista.push(m);
    this.escena.add(m.grupo);
    m.grupo.visible = true;
    if (pos) m.grupo.position.copy(pos);
    else {
      usarRejilla(this.muebles);
      const c = this.celdaLibreAlAzar(this.bloqueadas());
      if (c) m.grupo.position.copy(centroCelda(c[0], c[1]));
    }
    m.estado = 'quieto';
    m.tEstado = 1;
  }

  bloqueadas() {
    usarRejilla(this.muebles);
    const set = new Set();
    for (const m of this.muebles.muebles) {
      const d = m.userData;
      if (d.def.suelo || d.def.paraMascota || d.base > 0.01) continue;
      const [w, f] = this.muebles.medidas(d.def, d.rot);
      for (let i = d.x0; i < d.x0 + w; i++) {
        for (let j = d.z0; j < d.z0 + f; j++) set.add((i + OX) * NZ + (j + NZ / 2));
      }
    }
    if (this.muebles.ex) {
      const pz = (this.muebles.ez || 0) * CELDA;
      for (let j = 0; j < NZ; j++) {
        const zc = Math.abs((j - NZ / 2 + 0.5) * CELDA);
        if (zc > pz) for (let i = 2 * OX; i < NX; i++) set.add(i * NZ + j);
        if (zc < 0.75) continue;
        set.add((2 * OX - 1) * NZ + j);
        set.add(2 * OX * NZ + j);
      }
    }
    return set;
  }

  radioChoque(m) {
    return m.partes && m.partes.propio ? 0.15 * m.crecimiento() * (m.e.alto || 0.42) / 0.42 : 0.16 * (m.e.tam || 1);
  }

  cuerposChoque() {
    const fuera = ['banar', 'paseo'];
    return this.lista.filter(m => m.grupo.visible && !m.montaRobot && !m.encima && !m.salto && (m.alturaBase || 0) < 0.05 && !fuera.includes(m.estado) && !m.cogida).map(m => {
      const anda = m.estado === 'andar' || m.estado === 'correr';
      const ang = m.objetivoAngulo || 0;
      return { p: m.grupo.position, r: anda || !(m.partes && m.partes.propio) || this.lista.some(o => o !== m && (o.estado === 'andar' || o.estado === 'correr') && o.grupo.position.distanceTo(m.grupo.position) < 1) ? this.radioChoque(m) : this.radioChoque(m) * 1.33, peso: anda ? 1 : 12, y: 0, mueve: anda, vx: anda ? Math.sin(ang) : 0, vz: anda ? Math.cos(ang) : 0 };
    });
  }

  libreChoque() {
    usarRejilla(this.muebles);
    const bloq = this.bloqueadas();
    const x0 = -OX * CELDA + 0.14;
    const x1 = (NX - OX) * CELDA - 0.14;
    const mz = NZ / 2 * CELDA - 0.14;
    const libre = (x, z) => {
      if (x < x0 || x > x1 || z < -mz || z > mz) return false;
      const i = Math.floor(x / CELDA + OX);
      const j = Math.floor(z / CELDA + NZ / 2);
      return !bloq.has(i * NZ + j);
    };
    return (x, z, C) => {
      if (!libre(x, z)) return false;
      const r = C && C.r ? Math.min(0.2, C.r * 0.6) : 0;
      return !r || (libre(x + r, z) && libre(x - r, z) && libre(x, z + r) && libre(x, z - r));
    };
  }

  dejarEn(m, p) {
    const libre = this.libreChoque();
    if (!libre(p.x, p.z, { r: 0.25 })) return false;
    if (m.encima) m.encima = null;
    m.ruta = [];
    m.alLlegar = null;
    m.salto = null;
    m.alturaBase = 0;
    m.alturaCama = 0;
    m.alturaSofa = 0;
    m.sofa = null;
    m.dormirHasta = 0;
    m.grupo.position.set(p.x, 0, p.z);
    m.grupo.position.y = 0;
    this.accion(m, 'sentado', 2.5);
    this.eventos.particula('💕', m);
    return true;
  }

  sitioDormir(m) {
    const libre = this.libreChoque();
    const ok = (x, z, a) => [[0, 0], [0.34, 0], [-0.34, 0], [0.16, 0.2], [0.16, -0.2], [-0.16, 0.2], [-0.16, -0.2]].every(([f, l]) => libre(x + Math.sin(a) * f + Math.cos(a) * l, z + Math.cos(a) * f - Math.sin(a) * l));
    const base = m.objetivoAngulo ?? m.angulo ?? 0;
    const angs = Array.from({ length: 8 }, (_, k) => base + k * Math.PI / 4).sort((a, b) => Math.abs(Math.sin((a - base) / 2)) - Math.abs(Math.sin((b - base) / 2)));
    const p = m.grupo.position;
    for (const a of angs) if (ok(p.x, p.z, a)) return { ang: a, mover: false };
    const [ci, cj] = celdaDe(p.x, p.z);
    const bloq = this.bloqueadas();
    for (let r = 1; r <= 4; r++) {
      for (let i = ci - r; i <= ci + r; i++) for (let j = cj - r; j <= cj + r; j++) {
        if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r || i < 0 || j < 0 || i >= NX || j >= NZ || bloq.has(i * NZ + j)) continue;
        const c = centroCelda(i, j);
        for (const a of angs) if (ok(c.x, c.z, a)) return { ang: a, mover: true, celda: [i, j] };
      }
    }
    return null;
  }

  rutaHasta(desde, hasta) {
    usarRejilla(this.muebles);
    const bloq = this.bloqueadas();
    const r = camino(bloq, celdaDe(desde.x, desde.z), celdaDe(hasta.x, hasta.z));
    if (!r) return null;
    if (r.length) r[r.length - 1] = new THREE.Vector3(hasta.x, 0, hasta.z);
    return r;
  }

  frenteDe(mueble) {
    usarRejilla(this.muebles);
    const c = this.celdaFrente(mueble);
    return c ? centroCelda(c[0], c[1]) : null;
  }

  sitioLibre() {
    usarRejilla(this.muebles);
    const c = this.celdaLibreAlAzar(this.bloqueadas());
    return c ? centroCelda(c[0], c[1]) : null;
  }

  reubicar() {
    const libre = this.libreChoque();
    const bloq = this.bloqueadas();
    for (const m of this.lista) {
      if (m.viajando || m.montaRobot || m.cogida || m.encima || m.salto || !m.grupo.visible) continue;
      const p = m.grupo.position;
      if (libre(p.x, p.z, { r: 0.2 })) continue;
      const c = this.celdaLibreAlAzar(bloq);
      if (!c) continue;
      const q = centroCelda(c[0], c[1]);
      p.x = q.x;
      p.z = q.z;
      m.ruta = [];
      m.alLlegar = null;
      if (m.estado === 'andar' || m.estado === 'correr') this.accion(m, 'quieto', 0.5);
    }
  }

  buscarMueble(filtro) {
    const candidatos = this.muebles.muebles.filter(m => m.userData.base < 0.01 && filtro(m.userData.def));
    return candidatos.length ? candidatos[Math.floor(Math.random() * candidatos.length)] : null;
  }

  posCelda(c) {
    usarRejilla(this.muebles);
    return centroCelda(c[0], c[1]);
  }

  claveCelda(c) {
    usarRejilla(this.muebles);
    return c[0] * NZ + c[1];
  }

  celdaLibreAlAzar(bloqueadas) {
    usarRejilla(this.muebles);
    for (let k = 0; k < 40; k++) {
      const i = Math.floor(Math.random() * NX);
      const j = Math.floor(Math.random() * NZ);
      if (!bloqueadas.has(i * NZ + j)) return [i, j];
    }
    return null;
  }

  adoptar(especie, nombre, raza = null) {
    const bloqueadas = this.bloqueadas();
    const celda = this.celdaLibreAlAzar(bloqueadas) || [6, 6];
    const p = centroCelda(celda[0], celda[1]);
    const m = new Mascota({ id: `m${Date.now()}`, especie, nombre, raza, x: p.x, z: p.z, hambre: 70, felicidad: 90, energia: 90, nacida: Date.now() });
    this.anadir(m);
    m.estado = 'feliz';
    m.tEstado = 1.6;
    this.eventos.particula('💖', m, 3);
    return m;
  }

  crear(datos) {
    const m = new Mascota(datos);
    this.anadir(m);
    return m;
  }

  anadir(m) {
    this.escena.add(m.grupo);
    this.lista.push(m);
    if ((m.hab === null || m.hab === undefined) && this.habActual !== null) m.hab = this.habActual;
    m.tTrastada = 300 + Math.random() * 600;
  }

  trastada(m) {
    const objetivos = this.muebles.muebles.filter(x => ['planta', 'cactus', 'jarron', 'lampara-mesa', 'libros', 'radio', 'peluche', 'globo', 'rosas', 'lampara-lava'].includes(x.userData.def.id) && !(x.userData.datos && x.userData.datos.tirado));
    if (!objetivos.length) return false;
    const obj = objetivos[Math.floor(Math.random() * objetivos.length)];
    const celda = obj.userData.base > 0.01 ? this.celdaJunto(obj) : this.celdaJunto(obj);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      if (!this.muebles.muebles.includes(obj)) return;
      if (m.partes.propio && !m.yaManotazo) {
        m.yaManotazo = true;
        const cam = this.eventos.posCamara ? this.eventos.posCamara() : null;
        const tirar = () => {
          this.accion(m, 'manotazo', 1.6, { objetivoMirar: obj.position.clone(), alAcabar: () => { m.yaManotazo = false; this.tirarObjeto(m, obj); } });
          this.empujarVisual(obj, m, 0.03);
        };
        if (cam && Math.random() < 0.8) {
          this.accion(m, 'mirarte', 1.8, { objetivoMirar: new THREE.Vector3(cam.x, 0, cam.z), mirarA: 0, alAcabar: tirar });
          this.eventos.particula('😼', m);
          setTimeout(() => this.lista.includes(m) && m.estado === 'mirarte' && this.empujarVisual(obj, m, 0.02), 900);
        } else tirar();
        return;
      }
      this.tirarObjeto(m, obj);
    }, 'correr');
  }

  tirarObjeto(m, obj) {
    {
      if (!this.muebles.muebles.includes(obj)) return;
      if (!obj.userData.datos) obj.userData.datos = {};
      obj.userData.datos.tirado = true;
      m.estado = 'feliz';
      m.tEstado = 1.5;
      m.objetivoAngulo = Math.atan2(obj.position.x - m.grupo.position.x, obj.position.z - m.grupo.position.z);
      this.eventos.particula('😼', m, 2);
      if (this.eventos.trastada) this.eventos.trastada(m, obj);
    }
  }

  empujar(m) {
    const objetivos = this.muebles.muebles.filter(x => {
      const d = x.userData;
      const [w, f] = this.muebles.medidas(d.def, d.rot);
      return w === 1 && f === 1 && !d.def.pared && !d.def.paraMascota && !d.def.suelo && !(d.datos && d.datos.tirado) && x.position.distanceTo(m.grupo.position) < 3.5;
    });
    if (!objetivos.length) return false;
    const obj = objetivos[Math.floor(Math.random() * objetivos.length)];
    const celda = this.celdaJunto(obj);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      if (!this.muebles.muebles.includes(obj)) return;
      const golpes = () => {
        this.accion(m, m.partes.propio ? 'manotazo' : 'feliz', 1.9, { objetivoMirar: obj.position.clone() });
        [0.35, 0.85, 1.35].forEach((t, k) => setTimeout(() => this.lista.includes(m) && this.empujarVisual(obj, m, 0.025 + k * 0.012), t * 1000));
        setTimeout(() => this.lista.includes(m) && this.eventos.particula(Math.random() < 0.5 ? '😼' : '🐾', m), 1500);
      };
      const cam = this.eventos.posCamara ? this.eventos.posCamara() : null;
      if (cam && m.partes.propio && Math.random() < 0.6) this.accion(m, 'mirarte', 1.6, { objetivoMirar: new THREE.Vector3(cam.x, 0, cam.z), mirarA: 0, alAcabar: golpes });
      else golpes();
    });
  }

  empujarVisual(obj, m, fuerza) {
    this.empujes = this.empujes || [];
    if (this.empujes.some(e => e.obj === obj)) {
      const e = this.empujes.find(x => x.obj === obj);
      e.t = 0;
      e.fuerza = Math.min(0.06, e.fuerza + fuerza * 0.5);
      return;
    }
    const dir = obj.position.clone().sub(m.grupo.position);
    dir.y = 0;
    if (dir.lengthSq() < 1e-6) dir.set(1, 0, 0);
    dir.normalize();
    this.empujes.push({ obj, t: 0, dir, fuerza, p0: obj.position.clone(), rx: obj.rotation.x, rz: obj.rotation.z });
    if (this.eventos.sonido) this.eventos.sonido('toc');
  }

  actualizarEmpujes(dt) {
    if (!this.empujes || !this.empujes.length) return;
    this.empujes = this.empujes.filter(e => {
      e.t += dt;
      if (!this.muebles.muebles.includes(e.obj)) return false;
      const ida = Math.min(1, e.t / 0.12);
      const vuelta = e.t > 0.9 ? Math.max(0, 1 - (e.t - 0.9) / 0.7) : 1;
      const k = Math.sin(ida * Math.PI / 2) * vuelta;
      const tembl = Math.sin(e.t * 28) * Math.exp(-e.t * 3) * e.fuerza * 3;
      e.obj.position.set(e.p0.x + e.dir.x * e.fuerza * k, e.p0.y, e.p0.z + e.dir.z * e.fuerza * k);
      e.obj.rotation.x = e.rx + e.dir.z * tembl;
      e.obj.rotation.z = e.rz - e.dir.x * tembl;
      if (e.t > 1.7) {
        e.obj.position.copy(e.p0);
        e.obj.rotation.x = e.rx;
        e.obj.rotation.z = e.rz;
        return false;
      }
      return true;
    });
  }

  mirarte(m) {
    if (['saltar', 'truco'].includes(m.estado)) return;
    m.mirarCamHasta = m.t + (m.estado === 'dormir' ? 6.5 : 4);
    const cam = this.eventos.posCamara ? this.eventos.posCamara() : null;
    const mirar = () => {
      m.ruta = [];
      m.alLlegar = null;
      const objetivo = cam ? new THREE.Vector3(cam.x, 0, cam.z) : null;
      this.accion(m, 'mirarte', 2.5 + Math.random() * 1.5, { objetivoMirar: objetivo, mirarA: 0 });
      if (objetivo) m.objetivoAngulo = Math.atan2(objetivo.x - m.grupo.position.x, objetivo.z - m.grupo.position.z);
      if (Math.random() < 0.45 && this.eventos.sonido) this.eventos.sonido('miau', m);
      this.eventos.particula(Math.random() < 0.5 ? '❔' : '💗', m);
    };
    if (m.estado === 'dormir') {
      m.alturaCama = 0;
      m.dormirHasta = 0;
      this.eventos.particula('😪', m);
      this.accion(m, 'estirarse', 2, { alAcabar: mirar });
      return;
    }
    if (m.estado === 'sofa' || m.encima) {
      const cam2 = cam ? new THREE.Vector3(cam.x, 0, cam.z) : null;
      if (cam2) m.objetivoAngulo = Math.atan2(cam2.x - m.grupo.position.x, cam2.z - m.grupo.position.z);
      this.eventos.particula('💗', m);
      return;
    }
    mirar();
  }

  elegirCama(m) {
    const camas = this.muebles.muebles.filter(x => {
      const d = x.userData.def;
      if (!(d.camaMascota || ((d.como || d.id) === 'caseta' && m.e.perro))) return false;
      if (!m.e.gato && d.camaMascota && ['cama-alta', 'torre-gato', 'hamaca-gato'].includes(d.como || d.id)) return false;
      return !this.lista.some(o => o !== m && (o.camaObjetivo === x || (o.estado === 'dormir' && Math.hypot(o.grupo.position.x - x.position.x, o.grupo.position.z - x.position.z) < 0.35)));
    });
    if (!camas.length) return null;
    const p = m.grupo.position;
    const pesos = camas.map(x => 1 / (1 + x.position.distanceTo(p) * 0.3) * (m.camaFavorita === x.userData.uid ? 2.5 : 1));
    let r = Math.random() * pesos.reduce((a, b) => a + b, 0);
    for (let k = 0; k < camas.length; k++) {
      r -= pesos[k];
      if (r <= 0) return camas[k];
    }
    return camas[0];
  }

  irACama(m, cama, despues) {
    m.camaObjetivo = cama;
    const ok = this.ir(m, this.celdaDeMueble(cama), () => {
      m.camaObjetivo = null;
      if (!this.muebles.muebles.includes(cama)) return this.dormir(m, null);
      despues();
    });
    if (!ok) m.camaObjetivo = null;
    return ok;
  }

  siesta(m) {
    const cama = this.elegirCama(m);
    const dormir = c => {
      this.dormir(m, c);
      m.dormirHasta = m.t + 45 + Math.random() * 75;
    };
    if (cama && Math.random() < 0.8 && this.irACama(m, cama, () => dormir(cama))) return true;
    dormir(null);
    return true;
  }

  pelear(m) {
    const rivales = this.lista.filter(x => x !== m && x.e.gato && !x.encima && !(x.ocupadoHasta > x.t) && !['dormir', 'sofa', 'saltar', 'truco', 'comer'].includes(x.estado) && x.grupo.position.distanceTo(m.grupo.position) < 4.5);
    if (!rivales.length) return false;
    const o = rivales[Math.floor(Math.random() * rivales.length)];
    const [oi, oj] = celdaDe(o.grupo.position.x, o.grupo.position.z);
    const bloq = this.bloqueadas();
    const cerca = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [oi + a, oj + b]).filter(([i, j]) => i >= 0 && j >= 0 && i < NX && j < NZ && !bloq.has(i * NZ + j));
    if (!cerca.length) return false;
    o.ruta = [];
    o.alLlegar = null;
    this.accion(o, 'mirar', 6, { objetivoMirar: m.grupo.position.clone() });
    return this.ir(m, cerca[Math.floor(Math.random() * cerca.length)], () => {
      if (!this.lista.includes(o) || o.estado === 'dormir') return;
      const pm = m.grupo.position.clone();
      const po = o.grupo.position.clone();
      this.accion(m, 'manotazo', 2.2, { objetivoMirar: po });
      this.accion(o, 'manotazo', 2.2, { objetivoMirar: pm });
      this.eventos.particula('💢', m);
      setTimeout(() => this.lista.includes(o) && this.eventos.particula('😾', o), 400);
      setTimeout(() => this.lista.includes(m) && this.eventos.particula('💥', m), 1100);
      if (this.eventos.sonido) this.eventos.sonido('bufido', m);
      setTimeout(() => {
        if (!this.lista.includes(o) || !this.lista.includes(m)) return;
        const pierde = Math.random() < 0.5 ? o : m;
        const gana = pierde === o ? m : o;
        this.accion(gana, 'sentado', 2.5);
        this.eventos.particula('😼', gana);
        this.eventos.particula('💨', pierde);
        const c = this.celdaLibreAlAzar(this.bloqueadas());
        if (c) this.ir(pierde, c, null, 'correr');
      }, 2300);
    }, 'andar');
  }

  cazar(m) {
    if (this.bichos && this.bichos.length) return false;
    const bloq = this.bloqueadas();
    const [ci, cj] = celdaDe(m.grupo.position.x, m.grupo.position.z);
    let celda = null;
    for (let k = 0; k < 30 && !celda; k++) {
      const c = this.celdaLibreAlAzar(bloq);
      if (c && Math.hypot(c[0] - ci, c[1] - cj) >= 3) celda = c;
    }
    if (!celda) return false;
    const pos = centroCelda(celda[0], celda[1]);
    const bicho = crearBicho();
    bicho.position.set(pos.x + (Math.random() - 0.5) * 0.3, 0, pos.z + (Math.random() - 0.5) * 0.3);
    this.escena.add(bicho);
    const b = { grupo: bicho, ang: Math.random() * Math.PI * 2, t: 0, quieto: false, cazador: m };
    this.bichos = [b];
    this.eventos.particula('❗', m);
    this.accion(m, 'mirar', 0.9, { objetivoMirar: bicho.position.clone() });
    m.alAcabar = () => this.irACazar(m, b);
    return true;
  }

  irACazar(m, b) {
    if (!this.bichos || !this.bichos.includes(b)) return;
    const vecinas = [];
    const [bi, bj] = celdaDe(b.grupo.position.x, b.grupo.position.z);
    const bloq = this.bloqueadas();
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      const i = bi + di, j = bj + dj;
      if (i < 0 || j < 0 || i >= NX || j >= NZ || bloq.has(i * NZ + j)) continue;
      vecinas.push([i, j]);
    }
    const [mi, mj] = celdaDe(m.grupo.position.x, m.grupo.position.z);
    vecinas.sort((a, c) => Math.hypot(a[0] - mi, a[1] - mj) - Math.hypot(c[0] - mi, c[1] - mj));
    const ok = vecinas.length && this.ir(m, vecinas[0], () => {
      if (!this.bichos || !this.bichos.includes(b)) return;
      b.quieto = true;
      const dur = m.partes.propio ? 3 : 1.6;
      this.accion(m, m.partes.propio ? 'acechar' : 'cola', dur, { objetivoMirar: b.grupo.position.clone() });
      setTimeout(() => {
        if (!this.bichos || !this.bichos.includes(b)) return;
        const destino = b.grupo.position.clone();
        const inicio = m.grupo.position.clone();
        destino.y = inicio.y;
        const dist = inicio.distanceTo(destino);
        const final = inicio.clone().lerp(destino, Math.max(0, (dist - 0.12) / Math.max(dist, 0.001)));
        const t0 = performance.now();
        const paso = () => {
          const k = Math.min(1, (performance.now() - t0) / 320);
          const e = 1 - Math.pow(1 - k, 3);
          m.grupo.position.x = inicio.x + (final.x - inicio.x) * e;
          m.grupo.position.z = inicio.z + (final.z - inicio.z) * e;
          if (k < 1 && this.lista.includes(m)) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
        setTimeout(() => {
          if (this.bichos && this.bichos.includes(b)) this.quitarBicho(b, true);
          if (this.lista.includes(m)) this.eventos.particula('💥', m);
        }, 300);
        setTimeout(() => {
          if (!this.lista.includes(m)) return;
          this.eventos.particula('😼', m, 2);
          if (this.eventos.sonido) this.eventos.sonido('miau');
          m.felicidad = Math.min(100, m.felicidad + 6);
          this.accion(m, 'sentado', 2.5);
        }, 500);
      }, dur * (m.partes.propio ? 680 : 820));
    }, 'andar');
    if (!ok) this.quitarBicho(b, false);
  }

  tocarBicho(rayo) {
    if (!this.bichos || !this.bichos.length) return null;
    for (const b of this.bichos) {
      const centro = b.grupo.getWorldPosition(new THREE.Vector3());
      centro.y += 0.03;
      if (rayo.ray.distanceSqToPoint(centro) < 0.16 * 0.16) {
        return () => {
          if (!this.bichos || !this.bichos.includes(b)) return;
          const pos = b.grupo.position.clone();
          this.quitarBicho(b, true);
          if (this.eventos.alAplastarBicho) this.eventos.alAplastarBicho(pos);
        };
      }
    }
    return null;
  }

  quitarBicho(b, cazado) {
    this.escena.remove(b.grupo);
    liberar(b.grupo);
    this.bichos = (this.bichos || []).filter(x => x !== b);
    if (cazado && this.eventos.sonido) this.eventos.sonido('pop');
  }

  actualizarBichos(dt) {
    if (!this.bichos || !this.bichos.length) return;
    for (const b of [...this.bichos]) {
      b.t += dt;
      if (b.t > 30 || !this.lista.includes(b.cazador)) {
        this.quitarBicho(b, false);
        continue;
      }
      const g = b.grupo;
      const patas = g.userData.patas;
      if (!b.quieto) {
        b.ang += (Math.random() - 0.5) * dt * 6;
        const v = 0.18 * (0.5 + 0.5 * Math.sin(b.t * 3));
        const nx = g.position.x + Math.sin(b.ang) * v * dt;
        const nz = g.position.z + Math.cos(b.ang) * v * dt;
        const [i, j] = celdaDe(nx, nz);
        if (i >= 0 && j >= 0 && i < NX && j < NZ && !this.bloqueadas().has(i * NZ + j)) {
          g.position.x = nx;
          g.position.z = nz;
        } else b.ang += Math.PI * 0.7;
        g.rotation.y = b.ang;
        patas.forEach((pt, k) => { pt.rotation.y = Math.sin(b.t * 30 + k * 2) * 0.5; });
      } else {
        patas.forEach((pt, k) => { pt.rotation.y = Math.sin(b.t * 12 + k) * 0.2; });
      }
      if (g.userData.antenas) g.userData.antenas.rotation.x = Math.sin(b.t * 9) * 0.25;
    }
  }

  cargar(lista, segundosFuera = 0) {
    for (const d of lista || []) {
      if (ESPECIE_ANTIGUA[d.especie]) d.especie = ESPECIE_ANTIGUA[d.especie];
      if (!ESPECIES[d.especie]) continue;
      if (!activa(d.especie)) {
        this.aparcadas = (this.aparcadas || []).filter(x => x.id !== d.id);
        this.aparcadas.push(d);
        continue;
      }
      const m = new Mascota(d);
      const horas = Math.min(segundosFuera / 3600, 48);
      m.hambre = Math.max(15, m.hambre - horas * 4);
      m.felicidad = Math.max(15, m.felicidad - horas * 3);
      m.energia = Math.min(100, m.energia + horas * 20);
      this.anadir(m);
      usarRejilla(this.muebles);
      this.soltar(m);
    }
  }

  serializar() {
    return [...this.lista.map(m => m.serializar()), ...this.ausentes.map(m => m.serializar()), ...(this.aparcadas || [])];
  }

  sincronizarAccesorios() {
    for (const m of this.lista) {
      const actual = m.mallaAccesorio ? m.accesorioPuesto : null;
      if (actual !== m.accesorio) {
        m.ponerAccesorio(m.accesorio);
        m.accesorioPuesto = m.accesorio;
      }
    }
  }

  sincronizar(lista) {
    this.aparcadas = lista.filter(d => ESPECIES[ESPECIE_ANTIGUA[d.especie] || d.especie] && !activa(ESPECIE_ANTIGUA[d.especie] || d.especie));
    lista = lista.filter(d => !this.aparcadas.includes(d));
    const ids = new Set(lista.map(d => d.id));
    for (const m of this.todas()) if (!ids.has(m.id)) this.quitar(m);
    for (const d of lista) {
      const m = this.todas().find(x => x.id === d.id);
      if (!m) {
        this.cargar([d]);
        continue;
      }
      for (const k of Object.keys(d)) {
        if (k === 'x' || k === 'z' || k === 'id' || k === 'especie') continue;
        if (k === 'hab' && m.viajando) continue;
        m[k] = d[k];
      }
      if (m.raza && m.partes.raza !== m.raza) {
        ponerPelaje(m.partes, m.raza);
        m.tamRaza = (RAZAS[m.raza] && RAZAS[m.raza].tam) || 1;
      }
    }
    if (this.habActual !== null) this.ponerPlanta(this.habActual);
  }

  intersectar(raycaster) {
    const hits = raycaster.intersectObjects(this.lista.map(m => m.grupo), true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.mascota) o = o.parent;
    return o ? o.userData.mascota : null;
  }

  ir(m, destino, alLlegar, estadoAndar = 'andar') {
    if (m.partes && m.partes.propio) {
      m.ritmo = estadoAndar === 'correr' ? 0.85 + Math.random() * 0.3 : 0.5 + Math.random() * 0.6;
      const a = m.partes.acciones;
      if (a.walk) a.walk.timeScale = m.ritmo;
      if (a.run) a.run.timeScale = m.ritmo;
    }
    if (m.estado === 'saltar' && m.salto) {
      m.salto.despues = () => this.ir(m, destino, alLlegar, estadoAndar);
      return true;
    }
    if (m.encima) {
      if (this.bajar(m, () => this.ir(m, destino, alLlegar, estadoAndar))) return true;
      this.soltar(m);
    }
    const bloqueadas = this.bloqueadas();
    const ruta = camino(bloqueadas, celdaDe(m.grupo.position.x, m.grupo.position.z), destino);
    if (!ruta) return false;
    m.ruta = ruta;
    m.rodeo = null;
    m.alLlegar = alLlegar;
    m.estado = estadoAndar;
    if (!ruta.length) {
      m.estado = 'quieto';
      if (alLlegar) alLlegar();
    }
    return true;
  }

  celdaDeMueble(mueble) {
    const d = mueble.userData;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    return [d.x0 + OX + Math.floor(w / 2), d.z0 + NZ / 2 + Math.floor(f / 2)];
  }

  celdaJunto(mueble) {
    const d = mueble.userData;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    const bloqueadas = this.bloqueadas();
    const opciones = [];
    for (let i = d.x0 - 1; i <= d.x0 + w; i++) {
      for (let j = d.z0 - 1; j <= d.z0 + f; j++) {
        const dentro = i >= d.x0 && i < d.x0 + w && j >= d.z0 && j < d.z0 + f;
        const ci = i + OX;
        const cj = j + NZ / 2;
        if (dentro || ci < 0 || cj < 0 || ci >= NX || cj >= NZ || bloqueadas.has(ci * NZ + cj)) continue;
        opciones.push([ci, cj]);
      }
    }
    return opciones.length ? opciones[Math.floor(Math.random() * opciones.length)] : null;
  }

  celdaJuntoCerca(mueble, pos) {
    const d = mueble.userData;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    const bloqueadas = this.bloqueadas();
    let mejor = null;
    let dm = Infinity;
    for (let i = d.x0 - 1; i <= d.x0 + w; i++) {
      for (let j = d.z0 - 1; j <= d.z0 + f; j++) {
        const dentro = i >= d.x0 && i < d.x0 + w && j >= d.z0 && j < d.z0 + f;
        const ci = i + OX;
        const cj = j + NZ / 2;
        if (dentro || ci < 0 || cj < 0 || ci >= NX || cj >= NZ || bloqueadas.has(ci * NZ + cj)) continue;
        const c = centroCelda(ci, cj);
        const dd = Math.hypot(c.x - pos.x, c.z - pos.z) + Math.random() * 0.2;
        if (dd < dm) { dm = dd; mejor = [ci, cj]; }
      }
    }
    return mejor;
  }

  accion(m, estado, dur, extra = {}) {
    if (m.estado === 'saltar' && m.salto) {
      m.salto.despues = () => this.accion(m, estado, dur, extra);
      return true;
    }
    m.alAcabar = null;
    m.ruta = [];
    m.alLlegar = null;
    if (estado === 'estirarse' && m.partes && m.partes.propio) dur = Math.max(dur, 3.7);
    if (estado !== 'frotar') m.frotando = null;
    m.estado = estado;
    m.tEstado = dur;
    m.dur = dur;
    Object.assign(m, extra);
    return true;
  }


  ocupadaEncima(mueble, i, j, m) {
    const tapan = this.muebles.muebles.some(o => {
      const d = o.userData;
      if (o === mueble || d.base < 0.01 || d.def.suelo) return false;
      const [w, f] = this.muebles.medidas(d.def, d.rot);
      return i >= d.x0 && i < d.x0 + w && j >= d.z0 && j < d.z0 + f;
    });
    if (tapan) return true;
    return this.lista.some(o => o !== m && o.encima && o.encima.mueble === mueble && o.encima.i === i && o.encima.j === j);
  }

  altoSubible(m, mueble) {
    const d = mueble.userData;
    if (SUBIBLE[d.def.id] !== undefined) return SUBIBLE[d.def.id];
    if (d.def.como && (d.def.alturaAsiento || d.def.soporte)) return d.def.alturaAsiento || d.def.soporte;
    if (!m || !m.e.gato) return undefined;
    const def = d.def;
    if (def.tipo !== 'mueble' || def.suelo || def.pared || NO_SUBIR.test(def.id)) return undefined;
    if (d.altoCacheado === undefined) {
      const caja = new THREE.Box3().setFromObject(mueble);
      const alto = caja.max.y - (mueble.parent ? mueble.parent.getWorldPosition(new THREE.Vector3()).y : 0);
      d.altoCacheado = alto > 0.22 && alto < 2.3 ? alto : null;
    }
    return d.altoCacheado ?? undefined;
  }

  superficie(m, mueble) {
    const d = mueble.userData;
    const alto = this.altoSubible(m, mueble);
    if (alto === undefined || d.base > 0.01 || d.datos && d.datos.tirado) return null;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    const celdas = [];
    for (let i = d.x0; i < d.x0 + w; i++) {
      for (let j = d.z0; j < d.z0 + f; j++) {
        if (CON_RESPALDO.has(d.def.como || d.def.id) && (w > 1 || f > 1)) {
          const atras = d.rot === 0 ? j === d.z0 : d.rot === 1 ? i === d.x0 : d.rot === 2 ? j === d.z0 + f - 1 : i === d.x0 + w - 1;
          if (atras) continue;
        }
        if (!this.ocupadaEncima(mueble, i, j, m)) celdas.push([i, j]);
      }
    }
    if (!celdas.length) return null;
    const [i, j] = celdas[Math.floor(Math.random() * celdas.length)];
    const real = alturaReal(mueble, (i + 0.5) * CELDA, (j + 0.5) * CELDA, alto);
    const p = new THREE.Vector3((i + 0.5) * CELDA, real, (j + 0.5) * CELDA);
    return { p, i, j, alto: real };
  }

  candidatosSubir(m, min = 0, max = m.e.salto || 0) {
    return this.muebles.muebles.filter(x => {
      const a = this.altoSubible(m, x);
      return a !== undefined && a <= max && a >= min && x.userData.base < 0.01 && !(m.encima && m.encima.mueble === x);
    });
  }

  rectMueble(mueble, margen = 0) {
    const d = mueble.userData;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    return { x0: d.x0 * CELDA - margen, x1: (d.x0 + w) * CELDA + margen, z0: d.z0 * CELDA - margen, z1: (d.z0 + f) * CELDA + margen };
  }

  vecinos(m, mueble, dist = 0.6) {
    const r = this.rectMueble(mueble);
    return this.muebles.muebles.filter(x => {
      if (x === mueble || x.userData.base > 0.01 || this.altoSubible(m, x) === undefined) return false;
      const o = this.rectMueble(x);
      const dx = Math.max(0, o.x0 - r.x1, r.x0 - o.x1);
      const dz = Math.max(0, o.z0 - r.z1, r.z0 - o.z1);
      return Math.hypot(dx, dz) <= dist;
    });
  }

  fraccionBorde(de, a, mueble, entrando) {
    const r = this.rectMueble(mueble, 0.06);
    const dentro = (x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
    for (let k = 0; k <= 24; k++) {
      const u = k / 24;
      const x = de.x + (a.x - de.x) * u;
      const z = de.z + (a.z - de.z) * u;
      if (entrando ? dentro(x, z) : !dentro(x, z)) return u;
    }
    return entrando ? 1 : 0;
  }

  saltarMueble(m, mueble, alFin) {
    const sup = this.superficie(m, mueble);
    if (!sup) return false;
    const desde = m.encima ? m.encima.mueble : null;
    this.accion(m, 'agacharse', 0.3, {
      alAcabar: () => {
        const de = m.grupo.position.clone();
        const op = { borde: this.fraccionBorde(de, sup.p, mueble, true), sube: true };
        if (desde) op.bordeSale = this.fraccionBorde(de, sup.p, desde, false);
        m.encima = null;
        this.saltarA(m, sup.p, () => {
        m.encima = { mueble, i: sup.i, j: sup.j, alto: sup.alto, x0: mueble.userData.x0, z0: mueble.userData.z0, hasta: m.t + 8 + Math.random() * 14 };
        if (alFin) alFin();
        else this.accion(m, Math.random() < 0.5 ? 'sentado' : 'mirar', 2 + Math.random() * 2, { mirarA: (Math.random() - 0.5) * 2 });
        }, op);
      }
    });
    return true;
  }

  recorridoArriba(m) {
    const salto = m.e.salto || 0;
    const altos = this.candidatosSubir(m, salto + 0.01, 2.3).filter(x => this.superficie(m, x));
    for (const alto of altos.sort(() => Math.random() - 0.5)) {
      const h = this.altoSubible(m, alto);
      const pasos = this.vecinos(m, alto).filter(v => {
        const hv = this.altoSubible(m, v);
        return hv <= salto && h - hv <= salto + 0.05 && this.superficie(m, v);
      });
      if (!pasos.length) continue;
      const paso = pasos[Math.floor(Math.random() * pasos.length)];
      return this.subirA(m, paso, () => {
        this.eventos.particula('🐾', m);
        this.accion(m, 'mirar', 0.8 + Math.random() * 0.8, {
          objetivoMirar: alto.position.clone(),
          alAcabar: () => {
            if (!this.muebles.muebles.includes(alto) || !m.encima) return;
            if (!this.saltarMueble(m, alto)) this.accion(m, 'sentado', 2);
          }
        });
      });
    }
    return false;
  }

  saltarAVecino(m) {
    const e = m.encima;
    if (!e || !m.e.gato) return false;
    const salto = m.e.salto || 0;
    const aqui = m.alturaBase || e.alto || 0;
    const ops = this.vecinos(m, e.mueble).filter(v => {
      const hv = this.altoSubible(m, v);
      return hv - aqui <= salto && aqui - hv <= salto + 0.6 && this.superficie(m, v);
    });
    if (!ops.length) return false;
    return this.saltarMueble(m, ops[Math.floor(Math.random() * ops.length)]);
  }

  saltarA(m, destino, alFin, op = {}) {
    const de = m.grupo.position.clone();
    de.y = m.alturaBase || 0;
    const dist = Math.hypot(destino.x - de.x, destino.z - de.z);
    const volar = !!op.volar;
    const dur = op.dur ?? (volar ? 0.9 + dist / 1.4 : 0.55 + Math.abs(destino.y - de.y) * 0.25);
    const arco = op.arco ?? (volar ? 0.35 + Math.min(0.5, dist * 0.08) : 0.22 + Math.max(0, destino.y - de.y) * 0.35);
    m.ruta = [];
    m.alLlegar = null;
    m.estado = 'saltar';
    m.salto = { de, a: destino.clone(), t: 0, dur, arco, volar, alFin, despues: null, borde: op.borde, bordeSale: op.bordeSale };
    m.objetivoAngulo = Math.atan2(destino.x - de.x, destino.z - de.z);
    return true;
  }

  soltar(m) {
    m.encima = null;
    const [i, j] = celdaDe(m.grupo.position.x, m.grupo.position.z);
    if (this.bloqueadas().has(i * NZ + j)) {
      const c = this.celdaLibreAlAzar(this.bloqueadas());
      if (c) m.grupo.position.copy(centroCelda(c[0], c[1]));
    }
  }

  subirA(m, mueble, alSubir) {
    const celda = this.celdaJunto(mueble);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      if (!this.muebles.muebles.includes(mueble)) return;
      const sup = this.superficie(m, mueble);
      if (!sup) return;
      this.accion(m, 'agacharse', 0.35, {
        alAcabar: () => this.saltarA(m, sup.p, () => {
          m.encima = { mueble, i: sup.i, j: sup.j, alto: sup.alto, x0: mueble.userData.x0, z0: mueble.userData.z0, hasta: m.t + 8 + Math.random() * 14 };
          if (alSubir) alSubir();
          else this.accion(m, Math.random() < 0.5 ? 'sentado' : 'mirar', 2 + Math.random() * 2, { mirarA: (Math.random() - 0.5) * 2 });
        }, { borde: this.fraccionBorde(m.grupo.position, sup.p, mueble, true), sube: true })
      });
    }, Math.random() < 0.3 ? 'correr' : 'andar');
  }

  subirAlgo(m) {
    if (m.e.gato && Math.random() < 0.35 && this.recorridoArriba(m)) return true;
    const opciones = this.candidatosSubir(m);
    if (!opciones.length) return false;
    const mueble = opciones[Math.floor(Math.random() * opciones.length)];
    if (!this.superficie(m, mueble)) return false;
    return this.subirA(m, mueble);
  }

  volarAlgo(m) {
    const altos = this.candidatosSubir(m, 0.5).filter(x => this.superficie(m, x));
    if (altos.length && Math.random() < 0.75) {
      const mueble = altos[Math.floor(Math.random() * altos.length)];
      const sup = this.superficie(m, mueble);
      this.eventos.particula('🪶', m);
      return this.accion(m, 'aletear', 0.5, {
        alAcabar: () => this.saltarA(m, sup.p, () => {
          m.encima = { mueble, i: sup.i, j: sup.j, alto: sup.alto, x0: mueble.userData.x0, z0: mueble.userData.z0, hasta: m.t + 10 + Math.random() * 20 };
          this.accion(m, 'mirar', 2.5, { mirarA: (Math.random() - 0.5) * 2 });
        }, { volar: true })
      });
    }
    const c = this.celdaLibreAlAzar(this.bloqueadas());
    if (!c) return false;
    const destino = centroCelda(c[0], c[1]);
    if (m.grupo.position.distanceTo(destino) < 1.2) return false;
    return this.accion(m, 'aletear', 0.4, {
      alAcabar: () => this.saltarA(m, destino, () => {
        this.soltar(m);
        this.accion(m, 'aletear', 0.8);
      }, { volar: true, arco: 0.9 })
    });
  }

  bajar(m, alFin) {
    const e = m.encima;
    if (!e) return false;
    const vuela = m.e.vuela;
    const aqui = m.alturaBase || e.alto || 0;
    if (!vuela && m.e.gato && aqui > (m.e.salto || 0) + 0.05 && this.muebles.muebles.includes(e.mueble)) {
      const salto = m.e.salto || 0;
      const pasos = this.vecinos(m, e.mueble).filter(v => {
        const hv = this.altoSubible(m, v);
        return hv < aqui - 0.1 && aqui - hv <= salto + 0.6 && hv <= salto && this.superficie(m, v);
      });
      if (pasos.length) {
        const paso = pasos[Math.floor(Math.random() * pasos.length)];
        return this.saltarMueble(m, paso, () => this.accion(m, 'mirar', 0.6, { alAcabar: () => this.bajar(m, alFin) }));
      }
    }
    let destino = null;
    if (this.muebles.muebles.includes(e.mueble)) {
      const c = this.celdaJuntoCerca(e.mueble, m.grupo.position);
      if (c) destino = centroCelda(c[0], c[1]);
    }
    if (!destino) {
      const c = this.celdaLibreAlAzar(this.bloqueadas());
      if (!c) return false;
      destino = centroCelda(c[0], c[1]);
    }
    destino.y = 0;
    const mueble = e.mueble;
    m.encima = null;
    const op = { volar: vuela, dur: vuela ? undefined : 0.5 + (m.alturaBase || 0) * 0.3, arco: vuela ? 0.3 : 0.12 };
    if (!vuela && this.muebles.muebles.includes(mueble)) op.bordeSale = this.fraccionBorde(m.grupo.position, destino, mueble, false);
    return this.saltarA(m, destino, () => {
      if (alFin) alFin();
      else this.accion(m, 'quieto', 0.6);
    }, op);
  }

  necesidad(m, tipo, alFin, junto = null) {
    if (['dormir', 'sofa', 'saltar', 'truco', 'caca', 'pis'].includes(m.estado)) return false;
    const hacer = () => {
      this.accion(m, tipo, tipo === 'caca' ? 2.6 : 2.4, { alAcabar: () => { if (alFin) alFin(); }, objetivoMirar: junto ? junto.position.clone() : null });
      this.eventos.particula(tipo === 'caca' ? '😣' : '💦', m);
    };
    if (junto) {
      const c = this.celdaJunto(junto);
      if (c && this.ir(m, c, hacer)) return true;
    }
    if (m.encima) return this.bajar(m, hacer);
    hacer();
    return true;
  }

  paseo(m) {
    m.paseo = 2 + Math.floor(Math.random() * 3);
    return this.siguePaseo(m);
  }

  siguePaseo(m) {
    if (!m.paseo) return false;
    m.paseo--;
    const celda = this.celdaLibreAlAzar(this.bloqueadas());
    if (!celda) {
      m.paseo = 0;
      return false;
    }
    return this.ir(m, celda, () => {
      if (Math.random() < 0.55) this.accion(m, 'olfatear', 1 + Math.random() * 1.2);
      else this.accion(m, 'mirar', 0.8 + Math.random() * 1.2, { mirarA: (Math.random() - 0.5) * 2 });
    });
  }

  curiosear(m) {
    const objetivos = this.muebles.muebles.filter(x => x.userData.base < 0.01 && !x.userData.def.suelo);
    if (!objetivos.length) return false;
    const obj = objetivos[Math.floor(Math.random() * objetivos.length)];
    const celda = this.celdaJunto(obj);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      this.accion(m, 'olfatear', 1.8 + Math.random(), { objetivoMirar: obj.position.clone() });
      if (Math.random() < 0.4) this.eventos.particula(Math.random() < 0.5 ? '❔' : '👃', m);
    });
  }

  saludar(m) {
    const otros = this.lista.filter(x => x !== m && !(x.ocupadoHasta > x.t) && x.estado !== 'dormir' && x.estado !== 'sofa' && x.estado !== 'truco');
    if (!otros.length) return false;
    const o = otros[Math.floor(Math.random() * otros.length)];
    const [ci, cj] = celdaDe(o.grupo.position.x, o.grupo.position.z);
    const bloq = this.bloqueadas();
    const opciones = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [ci + a, cj + b]).filter(([i, j]) => i >= 0 && j >= 0 && i < NX && j < NZ && !bloq.has(i * NZ + j));
    if (!opciones.length) return false;
    const destino = opciones[Math.floor(Math.random() * opciones.length)];
    this.accion(o, 'mirar', 3, { objetivoMirar: m.grupo.position.clone(), mirarA: 0 });
    return this.ir(m, destino, () => {
      this.accion(m, 'saludo', 2.2, { objetivoMirar: o.grupo.position.clone() });
      if (o.estado === 'mirar' || o.estado === 'quieto') this.accion(o, 'saludo', 2.2, { objetivoMirar: m.grupo.position.clone() });
      this.eventos.particula(Math.random() < 0.6 ? '💕' : '✨', m);
    }, 'correr');
  }

  discutir(m) {
    const otros = this.otrasLibres(m).filter(x => x.e.gato && x.grupo.position.distanceTo(m.grupo.position) < 5);
    if (!m.e.gato || !otros.length) return false;
    const o = otros[Math.floor(Math.random() * otros.length)];
    const c = this.junto(o);
    if (!c) return false;
    const viaje = m.grupo.position.distanceTo(o.grupo.position) / 0.5 + 2;
    o.ocupadoHasta = o.t + viaje + 6;
    m.ocupadoHasta = m.t + viaje + 6;
    this.accion(o, 'mirar', viaje, { objetivoMirar: m.grupo.position.clone() });
    return this.ir(m, c, () => {
      if (!this.lista.includes(o) || o.encima || o.estado === 'dormir') return;
      const pm = m.grupo.position.clone();
      const po = o.grupo.position.clone();
      const turnos = [[m, '😾', 'bufar'], [o, '💢', 'bufar'], [m, '💢', 'manotazo'], [o, '😤', 'bufar'], [m, '😾', 'bufar']];
      this.accion(m, 'bufar', 5, { objetivoMirar: po });
      this.accion(o, 'bufar', 5, { objetivoMirar: pm });
      turnos.forEach(([g, emoji, est], k) => setTimeout(() => {
        if (!this.lista.includes(g) || g.estado === 'saltar' || g.encima) return;
        this.eventos.particula(emoji, g);
        if (est === 'manotazo') this.accion(g, 'manotazo', 0.9, { objetivoMirar: (g === m ? po : pm), alAcabar: () => this.accion(g, 'bufar', 3, { objetivoMirar: g === m ? po : pm }) });
      }, 300 + k * 850));
      if (this.eventos.sonido) this.eventos.sonido('discusion', m);
      setTimeout(() => {
        if (!this.lista.includes(o) || !this.lista.includes(m)) return;
        o.ocupadoHasta = 0;
        m.ocupadoHasta = 0;
        const seVa = Math.random() < 0.5 ? m : o;
        const queda = seVa === m ? o : m;
        this.eventos.particula('🙄', seVa);
        this.accion(queda, 'sentado', 2.5);
        const lejos = this.celdaLibreAlAzar(this.bloqueadas());
        if (lejos) this.ir(seVa, lejos, () => this.accion(seVa, 'acicalarse', 3), 'andar');
      }, 300 + turnos.length * 850 + 200);
    }, 'andar');
  }

  asomarse(m) {
    const vs = this.ventanas ? this.ventanas() : [];
    if (!m.e.gato || !vs.length || m.encima) return false;
    const v = vs[Math.floor(Math.random() * vs.length)];
    const bloq = this.bloqueadas();
    const ox = v.x + v.nx * 0.3;
    const oz = v.z + v.nz * 0.3;
    const cand = [];
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (bloq.has(i * NZ + j)) continue;
      const c = centroCelda(i, j);
      const d = Math.hypot(c.x - ox, c.z - oz);
      if (d < 1.7) cand.push([d, [i, j]]);
    }
    cand.sort((a, b) => a[0] - b[0]);
    const mira = new THREE.Vector3(v.x - v.nx, 0, v.z - v.nz);
    const llegar = () => {
      const dur = 14 + Math.random() * 14;
      this.accion(m, 'asomarse', dur, { objetivoMirar: mira });
      this.eventos.particula('👀', m);
      const t0 = m.t;
      const pajaro = () => {
        if (!this.lista.includes(m) || m.estado !== 'asomarse' || m.t - t0 > dur - 2) return;
        this.eventos.particula(Math.random() < 0.6 ? '🐦' : '🦋', m);
        if (this.eventos.sonido) this.eventos.sonido('cotorreo', m);
      };
      setTimeout(pajaro, (4 + Math.random() * 4) * 1000);
      if (Math.random() < 0.5) setTimeout(pajaro, (12 + Math.random() * 6) * 1000);
    };
    for (const [, c] of cand.slice(0, 8)) if (this.ir(m, c, llegar, 'andar')) return true;
    return false;
  }

  frotarse(m) {
    const otros = this.otrasLibres(m).filter(x => x.grupo.position.distanceTo(m.grupo.position) < 6 && x.estado !== 'andar' && x.estado !== 'correr');
    if (!m.e.gato || !otros.length) return false;
    const o = otros[Math.floor(Math.random() * otros.length)];
    const c = this.junto(o);
    if (!c) return false;
    const viaje = m.grupo.position.distanceTo(o.grupo.position) / 0.5 + 2;
    o.ocupadoHasta = o.t + viaje + 3.5;
    m.ocupadoHasta = m.t + viaje + 3.5;
    this.accion(o, o.e.gato ? 'sentado' : 'mirar', viaje, { objetivoMirar: m.grupo.position.clone() });
    return this.ir(m, c, () => {
      if (!this.lista.includes(o) || o.encima || o.estado === 'saltar') return;
      const centro = o.grupo.position.clone();
      const ang = Math.atan2(m.grupo.position.x - centro.x, m.grupo.position.z - centro.z);
      const lado = new THREE.Vector3(Math.cos(ang), 0, -Math.sin(ang));
      const radio = Math.max(0.22, this.radioChoque(o) + this.radioChoque(m) * 0.6);
      const base = centro.clone().add(new THREE.Vector3(Math.sin(ang), 0, Math.cos(ang)).multiplyScalar(radio));
      this.accion(o, o.e.gato ? 'sentado' : 'mirar', 3.4, { objetivoMirar: m.grupo.position.clone() });
      this.accion(m, 'frotar', 3);
      m.frotando = { base, lado, t: 0, dur: 3, o };
      this.eventos.particula('💕', m, 2);
      if (this.eventos.sonido) this.eventos.sonido('ronroneo', m);
      setTimeout(() => this.lista.includes(o) && this.eventos.particula(o.e.gato ? '😻' : '💕', o), 1200);
    }, 'andar');
  }

  ronronear(m) {
    if (!m.e.gato) return false;
    const est = m.estado === 'dormir' ? 'dormir' : 'tumbado';
    if (m.estado !== 'dormir') this.accion(m, est, 4 + Math.random() * 3);
    this.eventos.particula('💤', m);
    if (this.eventos.sonido) this.eventos.sonido('ronroneo', m);
    m.felicidad = Math.min(100, m.felicidad + 3);
    return true;
  }

  otrasLibres(m) {
    return this.lista.filter(x => x !== m && !x.encima && !(x.ocupadoHasta > x.t) && !['dormir', 'sofa', 'truco', 'saltar', 'caca', 'pis', 'comer', 'banar'].includes(x.estado));
  }

  junto(o, lejos = false) {
    const [ci, cj] = celdaDe(o.grupo.position.x, o.grupo.position.z);
    const bloq = this.bloqueadas();
    const libre = ([i, j]) => i >= 0 && j >= 0 && i < NX && j < NZ && !bloq.has(i * NZ + j);
    for (const anillo of [[[1, 0], [-1, 0], [0, 1], [0, -1]], [[1, 1], [-1, -1], [1, -1], [-1, 1]], [[2, 0], [-2, 0], [0, 2], [0, -2]]]) {
      const ops = anillo.map(([a, b]) => [ci + a, cj + b]).filter(libre);
      if (ops.length) return ops[Math.floor(Math.random() * ops.length)];
    }
    return null;
  }

  perseguir(m) {
    const otras = this.otrasLibres(m).filter(x => !x.e.tortuga);
    if (!otras.length) return false;
    const o = otras[Math.floor(Math.random() * otras.length)];
    const bloq = this.bloqueadas();
    let lejos = null;
    for (let k = 0; k < 8; k++) {
      const c = this.celdaLibreAlAzar(bloq);
      if (c && centroCelda(c[0], c[1]).distanceTo(o.grupo.position) > 1.6) { lejos = c; break; }
    }
    if (!lejos) return false;
    this.eventos.particula('❗', o);
    this.accion(o, 'agacharse', 0.3, {
      alAcabar: () => {
        if (!this.ir(o, lejos, () => {
          this.accion(o, 'feliz', 1.4);
          this.eventos.particula('😆', o);
        }, 'correr')) this.accion(o, 'feliz', 1);
      }
    });
    this.accion(m, 'agacharse', 0.6, {
      alAcabar: () => {
        const destino = this.junto({ grupo: { position: centroCelda(lejos[0], lejos[1]) } });
        if (!destino || !this.ir(m, destino, () => {
          this.accion(m, 'saludo', 1.8, { objetivoMirar: o.grupo.position.clone() });
          this.eventos.particula(Math.random() < 0.5 ? '💕' : '😝', m);
        }, 'correr')) this.accion(m, 'cola', 1.5);
        this.eventos.particula('💨', m);
      }
    });
    return true;
  }

  jugarJuntas(m) {
    const otras = this.otrasLibres(m);
    if (!otras.length) return false;
    const o = otras[Math.floor(Math.random() * otras.length)];
    const destino = this.junto(o);
    if (!destino) return false;
    this.accion(o, 'mirar', 3, { objetivoMirar: m.grupo.position.clone(), mirarA: 0 });
    return this.ir(m, destino, () => {
      const juego = (x, y, n) => {
        if (n <= 0) {
          this.accion(x, 'feliz', 1.2);
          return;
        }
        const est = x.e.ave ? 'aletear' : x.e.salta || x.e.mofletes ? 'saltito' : Math.random() < 0.5 ? 'saltito' : 'cola';
        this.accion(x, est, 0.9, { objetivoMirar: y.grupo.position.clone(), alAcabar: () => juego(x, y, n - 1) });
      };
      juego(m, o, 3);
      if (!['dormir', 'sofa', 'saltar', 'truco'].includes(o.estado)) juego(o, m, 3);
      this.eventos.particula(['🎾', '✨', '💕', '😄'][Math.floor(Math.random() * 4)], m);
    }, 'correr');
  }

  acurrucarse(m) {
    const dormidas = this.lista.filter(x => x !== m && x.estado === 'dormir' && !x.encima && !x.alturaCama);
    if (!dormidas.length) return false;
    const o = dormidas[Math.floor(Math.random() * dormidas.length)];
    const destino = this.junto(o);
    if (!destino) return false;
    return this.ir(m, destino, () => {
      this.dormir(m, null);
      m.objetivoAngulo = Math.atan2(o.grupo.position.x - m.grupo.position.x, o.grupo.position.z - m.grupo.position.z) + Math.PI / 2;
      this.eventos.particula('💞', m);
    });
  }

  celos(m, comedero) {
    const comiendo = this.lista.find(x => x !== m && x.estado === 'comer' && x.grupo.position.distanceTo(comedero.position) < 0.9);
    if (!comiendo) return false;
    const destino = this.junto(comiendo);
    if (!destino) return false;
    return this.ir(m, destino, () => {
      this.accion(m, 'enfado', 1.6, { objetivoMirar: comiendo.grupo.position.clone() });
      this.eventos.particula('💢', m);
      if (comiendo.estado === 'comer') {
        this.eventos.particula('😤', comiendo);
        setTimeout(() => {
          if (!this.lista.includes(m) || m.estado !== 'enfado') return;
          if (Math.random() < 0.5) {
            this.accion(comiendo, 'enfado', 1.2, { objetivoMirar: m.grupo.position.clone() });
            this.eventos.particula('💢', comiendo);
          }
        }, 500);
      }
    }, 'correr');
  }

  conRobot(robot, dt) {
    const antes = this.estadoRobot;
    this.estadoRobot = robot && robot.malla.visible ? robot.estado : 'casa';
    const gatos = this.lista.filter(m => m.especie === 'gato' && !m.viajando && m.grupo.visible);
    for (const m of gatos) {
      if (m.montaRobot) {
        const r = m.montaRobot;
        m.tMonta = (m.tMonta || 0) + dt;
        if (!robot || r !== robot || !robot.malla.visible || robot.estado === 'casa' || m.tMonta > 25) {
          m.montaRobot = null;
          m.grupo.position.y = 0;
          m.alturaBase = 0;
          const off = new THREE.Vector3(0.32, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), m.grupo.rotation.y + Math.PI / 2);
          m.grupo.position.add(off);
          m.estado = 'quieto';
          m.t = 0;
          this.eventos.particula('😸', m, 2);
          continue;
        }
        const p = robot.malla.position;
        m.grupo.position.set(p.x, 0.1, p.z);
        m.grupo.rotation.y = robot.malla.rotation.y;
        continue;
      }
      if (m.persigue) {
        m.persigue.t -= dt;
        m.persigue.cada -= dt;
        if (!robot || !robot.malla.visible || m.persigue.t <= 0) { m.persigue = null; continue; }
        if (m.persigue.cada <= 0) {
          m.persigue.cada = 0.6;
          const p = robot.malla.position;
          if (m.grupo.position.distanceTo(p) > 0.5 && !this.ir(m, celdaDe(p.x, p.z), null, 'correr')) m.persigue = null;
          else if (Math.random() < 0.4) this.accion(m, 'manotazo', 0.8, { objetivoMirar: p.clone() });
        }
      }
      if (m.vaAMontar) {
        m.vaAMontar.t -= dt;
        const p = robot && robot.malla.position;
        if (!robot || !robot.malla.visible || robot.estado === 'casa' || m.vaAMontar.t <= 0) { m.vaAMontar = null; continue; }
        if (m.grupo.position.distanceTo(p) < 0.62) {
          m.vaAMontar = null;
          m.montaRobot = robot;
          m.tMonta = 0;
          m.ruta = [];
          m.estado = 'quieto';
          this.eventos.particula('😺', m, 2);
          if (this.eventos.sonido) this.eventos.sonido('miau', m);
        } else if ((m.vaAMontar.cada -= dt) <= 0) {
          m.vaAMontar.cada = 0.5;
          if (!this.ir(m, celdaDe(p.x, p.z), null, 'correr')) m.vaAMontar = null;
        }
      }
    }
    if (!robot || antes !== 'casa' || this.estadoRobot === 'casa') return;
    const libres = gatos.filter(m => !m.montaRobot && !m.persigue && !m.vaAMontar && m.estado !== 'dormir' && !m.cogida && !m.encima && m.grupo.position.distanceTo(robot.malla.position) < 4.5);
    const forzada = this.forzarReaccion;
    this.forzarReaccion = null;
    if (!libres.length || (!forzada && Math.random() > 0.6)) return;
    const m = libres[Math.floor(Math.random() * libres.length)];
    const r = forzada === 'susto' ? 0 : forzada === 'perseguir' ? 0.5 : forzada === 'montar' ? 0.9 : Math.random();
    if (r < 0.38) {
      this.accion(m, 'bufar', 1.1, { objetivoMirar: robot.malla.position.clone() });
      this.eventos.particula('🙀', m, 2);
      setTimeout(() => {
        if (!this.lista.includes(m) || m.montaRobot) return;
        const c = this.celdaLibreAlAzar(this.bloqueadas());
        if (c) this.ir(m, c, null, 'correr');
      }, 1100);
    } else if (r < 0.72) {
      m.persigue = { t: 7 + Math.random() * 5, cada: 0.2 };
      this.eventos.particula('❗', m, 2);
    } else {
      m.vaAMontar = { t: 10, cada: 0 };
      this.eventos.particula('😼', m, 2);
    }
  }

  verTele(tele, seg = 45) {
    const gatos = this.lista.filter(m => m.especie === 'gato' && !m.viajando && m.grupo.visible);
    const mira = tele.position.clone();
    for (const m of gatos) {
      const c = this.celdaFrente(tele) || this.celdaJunto(tele);
      const sentar = () => this.accion(m, 'sentado', seg + Math.random() * 10, { objetivoMirar: mira.clone(), mirarA: 0 });
      if (!c || !this.ir(m, c, sentar)) sentar();
    }
    return gatos.length;
  }

  huirDeTele(tele) {
    const gatos = this.lista.filter(m => m.especie === 'gato' && !m.viajando && m.grupo.visible);
    for (const m of gatos) {
      this.accion(m, 'bufar', 1.2, { objetivoMirar: tele.position.clone() });
      this.eventos.particula('😾', m, 2);
      setTimeout(() => {
        if (!this.lista.includes(m)) return;
        const c = this.celdaLibreAlAzar(this.bloqueadas());
        if (c) this.ir(m, c, null, 'correr');
      }, 1300);
    }
  }

  asustarDelSuelo() {
    const lista = this.lista.filter(m => !m.viajando && !m.montaRobot && m.grupo.visible && !m.cogida);
    for (const m of lista) {
      const dormia = m.estado === 'dormir';
      if (dormia) {
        m.dormirHasta = 0;
        m.alturaCama = 0;
      }
      m.ruta = [];
      m.alLlegar = null;
      const mira = m.grupo.position.clone().add(new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5));
      if (m.e.gato) {
        this.accion(m, 'bufar', 1.3, { objetivoMirar: mira });
        this.eventos.particula(dormia ? '🙀' : Math.random() < 0.5 ? '🙀' : '😾', m, 2);
        if (this.eventos.sonido) this.eventos.sonido('bufido', m);
        setTimeout(() => {
          if (!this.lista.includes(m) || m.estado === 'dormir') return;
          if (m.encima) return this.accion(m, 'sentado', 4, { objetivoMirar: null });
          if (Math.random() < 0.45 && this.subirAlgo(m)) return;
          const c = this.celdaLibreAlAzar(this.bloqueadas());
          if (c) this.ir(m, c, () => this.accion(m, 'mirar', 3, { mirarA: (Math.random() - 0.5) * 2, objetivoMirar: null }), 'correr');
        }, 1400);
      } else {
        this.accion(m, 'mirar', 2, { objetivoMirar: mira });
        this.eventos.particula('❗', m);
      }
    }
  }

  celdaFrente(mueble) {
    const d = mueble.userData;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    const bloqueadas = this.bloqueadas();
    const opciones = [];
    for (let i = d.x0; i < d.x0 + w; i++) for (const j of [d.z0 - 1, d.z0 + f]) opciones.push([i + OX, j + NZ / 2]);
    for (let j = d.z0; j < d.z0 + f; j++) for (const i of [d.x0 - 1, d.x0 + w]) opciones.push([i + OX, j + NZ / 2]);
    const libres = opciones.filter(([ci, cj]) => ci >= 0 && cj >= 0 && ci < NX && cj < NZ && !bloqueadas.has(ci * NZ + cj));
    return libres.length ? libres[Math.floor(Math.random() * libres.length)] : null;
  }

  aranar(m) {
    const rascador = this.buscarMueble(d => ['rascador', 'torre-gato'].includes(d.como || d.id));
    const mueble = rascador;
    if (!mueble) return false;
    const celda = this.celdaFrente(mueble);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      if (!this.muebles.muebles.includes(mueble)) return;
      const c = this.posCelda(celda);
      const d = mueble.userData;
      const [w, f] = this.muebles.medidas(d.def, d.rot);
      const cx = (d.x0 + w / 2) * CELDA, cz = (d.z0 + f / 2) * CELDA;
      const dx = c.x - cx, dz = c.z - cz;
      const mira = Math.abs(dx) / w > Math.abs(dz) / f ? new THREE.Vector3(cx + Math.sign(dx) * w * CELDA / 2, 0, c.z) : new THREE.Vector3(c.x, 0, cz + Math.sign(dz) * f * CELDA / 2);
      if (!m.partes.propio) return this.accion(m, 'rascar', 3, { objetivoMirar: mueble.position.clone() });
      if (this.eventos.sonido) this.eventos.sonido('aranar', m);
      this.accion(m, 'aranar', 3.2 + Math.random() * 1.5, {
        objetivoMirar: mira,
      });
    });
  }

  rasgo(m, k) {
    return m.raza ? caracterRaza(m.raza, k) : 1;
  }

  libre(m) {
    return !m.encima && !m.cogida && !m.montaRobot && !m.viajando && !m.salto && !(m.ocupadoHasta > m.t) && !['dormir', 'saltar', 'sofa', 'truco', 'comer'].includes(m.estado) && m.grupo.visible;
  }

  celdaMasCerca(x, z, filtro = null) {
    const bloq = this.bloqueadas();
    let mejor = null;
    let dm = Infinity;
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (bloq.has(i * NZ + j)) continue;
      const c = centroCelda(i, j);
      if (filtro && !filtro(c)) continue;
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < dm) { dm = d; mejor = [i, j]; }
    }
    return mejor;
  }

  aviso(t) {
    if (this.eventos.aviso) this.eventos.aviso(t);
  }

  meterseEnCaja(m) {
    if (!m.e.gato || m.encima) return false;
    const caja = this.buscarMueble(d => (d.como || d.id) === 'caja');
    if (!caja || !this.superficie(m, caja)) return false;
    return this.subirA(m, caja, () => {
      if (m.encima) m.encima.hasta = m.t + 25 + Math.random() * 30;
      this.eventos.particula('📦', m);
      this.accion(m, Math.random() < 0.5 ? 'sentado' : 'tumbado', 10 + Math.random() * 10, { mirarA: 0 });
    });
  }

  locura(m) {
    if (!m.e.gato || m.encima || m.energia < 35) return false;
    m.pasosLocura = 4 + Math.floor(Math.random() * 4);
    if (!m.yaAvisoLocura || Date.now() - m.yaAvisoLocura > 1800000) {
      m.yaAvisoLocura = Date.now();
      this.aviso(`⚡ ¡A ${m.nombre} le ha dado la locura!`);
    }
    if (this.eventos.sonido && Math.random() < 0.5) this.eventos.sonido('miau', m);
    return this.pasoLocura(m);
  }

  pasoLocura(m) {
    if (!this.lista.includes(m) || !m.pasosLocura) return false;
    m.pasosLocura--;
    const bloq = this.bloqueadas();
    const [ci, cj] = celdaDe(m.grupo.position.x, m.grupo.position.z);
    let celda = null;
    for (let k = 0; k < 25 && !celda; k++) {
      const c = this.celdaLibreAlAzar(bloq);
      if (c && Math.hypot(c[0] - ci, c[1] - cj) >= 3) celda = c;
    }
    if (!celda) {
      m.pasosLocura = 0;
      return false;
    }
    const ok = this.ir(m, celda, () => {
      this.eventos.particula(Math.random() < 0.6 ? '💨' : '⚡', m);
      if (m.pasosLocura && Math.random() < 0.35) this.accion(m, 'feliz', 0.6, { alAcabar: () => this.pasoLocura(m) });
      else if (m.pasosLocura) this.pasoLocura(m);
      else this.accion(m, 'sentado', 3, { mirarA: (Math.random() - 0.5) * 2 });
    }, 'correr');
    if (ok) {
      m.ritmo = 1.5 + Math.random() * 0.3;
      m.energia = Math.max(0, m.energia - 2);
    }
    return ok;
  }

  panzaArriba(m) {
    if (!m.partes.propio || m.encima) return false;
    this.accion(m, 'panza', 5 + Math.random() * 5);
    this.eventos.particula('💕', m);
    return true;
  }

  pedirNevera(m) {
    if (!m.e.gato) return false;
    const nevera = this.buscarMueble(d => (d.como || d.id) === 'nevera');
    if (!nevera) return false;
    const celda = this.celdaFrente(nevera) || this.celdaJunto(nevera);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      if (!this.muebles.muebles.includes(nevera)) return;
      this.accion(m, 'pedir', 9, { objetivoMirar: nevera.position.clone() });
      this.aviso(`🐟 ${m.nombre} os pide comida delante de la nevera`);
      [0.4, 3, 6].forEach((t, k) => setTimeout(() => {
        if (!this.lista.includes(m) || m.estado !== 'pedir') return;
        if (this.eventos.sonido) this.eventos.sonido('miau', m);
        this.eventos.particula(['🐟', '🍗', '😿'][k], m);
      }, t * 1000));
    }, 'correr');
  }

  puntoCamara() {
    const cam = this.eventos.posCamara ? this.eventos.posCamara() : null;
    const x0 = -OX * CELDA, x1 = (NX - OX) * CELDA, z0 = -NZ / 2 * CELDA, z1 = NZ / 2 * CELDA;
    if (!cam) return { x: 0, z: 0 };
    return { x: THREE.MathUtils.clamp(cam.x, x0 + 0.4, x1 - 0.4), z: THREE.MathUtils.clamp(cam.z, z0 + 0.4, z1 - 0.4) };
  }

  traerRegalo(m) {
    if (!m.e.gato || m.encima || m.llevaRegalo) return false;
    const p = this.puntoCamara();
    const destino = this.celdaMasCerca(p.x, p.z);
    if (!destino) return false;
    const raton = crearRaton();
    this.escena.add(raton);
    m.llevaRegalo = raton;
    this.eventos.particula('🐭', m);
    const ok = this.ir(m, destino, () => {
      const r = m.llevaRegalo;
      m.llevaRegalo = null;
      if (!r) return;
      r.position.y = 0;
      this.regalos = this.regalos || [];
      this.regalos.push({ grupo: r, t: 0 });
      const cam = this.eventos.posCamara ? this.eventos.posCamara() : null;
      this.accion(m, 'mirarte', 4, { objetivoMirar: cam ? new THREE.Vector3(cam.x, 0, cam.z) : null, mirarA: 0 });
      this.eventos.particula('🎁', m, 2);
      if (this.eventos.sonido) this.eventos.sonido('miau', m);
      m.felicidad = Math.min(100, m.felicidad + 5);
      this.aviso(`🐭 ¡${m.nombre} os ha traído un regalo!`);
    }, 'andar');
    if (!ok) {
      this.escena.remove(raton);
      liberar(raton);
      m.llevaRegalo = null;
    }
    return ok;
  }

  actualizarRegalos(dt) {
    for (const m of this.lista) {
      const r = m.llevaRegalo;
      if (!r) continue;
      if (!['andar', 'correr', 'quieto'].includes(m.estado) && !m.ruta.length) {
        this.escena.remove(r);
        liberar(r);
        m.llevaRegalo = null;
        continue;
      }
      const s = 0.17 * m.crecimiento();
      r.position.set(m.grupo.position.x + Math.sin(m.angulo) * s, 0.09 * m.crecimiento(), m.grupo.position.z + Math.cos(m.angulo) * s);
      r.rotation.y = m.angulo + Math.PI / 2;
    }
    if (!this.regalos || !this.regalos.length) return;
    for (const g of [...this.regalos]) {
      g.t += dt;
      if (g.t > 40) {
        const k = Math.max(0, 1 - (g.t - 40) / 2);
        g.grupo.scale.setScalar(k);
        if (k <= 0) {
          this.escena.remove(g.grupo);
          liberar(g.grupo);
          this.regalos = this.regalos.filter(x => x !== g);
        }
      }
    }
  }

  dormirEnVuestraCama(m) {
    if (!m.e.gato) return false;
    const cama = this.buscarMueble(d => ['cama', 'cama-doble'].includes(d.como || d.id));
    if (!cama || !this.superficie(m, cama)) return false;
    return this.subirA(m, cama, () => {
      this.eventos.particula('🛏️', m);
      if (Math.random() < 0.6) this.accion(m, 'amasar', 3.2, { alAcabar: () => this.dormir(m, null) });
      else this.dormir(m, null);
    });
  }

  tomarSol(m) {
    const vs = this.ventanas ? this.ventanas() : [];
    if (!m.e.gato || !vs.length || m.encima || (this.esNoche && this.esNoche())) return false;
    const v = vs[Math.floor(Math.random() * vs.length)];
    const ox = v.x + v.nx * 0.75;
    const oz = v.z + v.nz * 0.75;
    const celda = this.celdaMasCerca(ox, oz, c => Math.hypot(c.x - ox, c.z - oz) < 1.2);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      const dur = 25 + Math.random() * 30;
      this.accion(m, 'tumbado', dur, { mirarA: (Math.random() - 0.5) * 1.5 });
      this.eventos.particula('☀️', m, 2);
      this.ponerParcheSol(m);
      if (m.energia < 70) setTimeout(() => {
        if (this.lista.includes(m) && m.estado === 'tumbado' && m.parcheSol) this.dormir(m, null);
      }, 8000);
    }, 'andar');
  }

  ponerParcheSol(m) {
    this.quitarParcheSol(m);
    const mat = new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0, depthWrite: false });
    const malla = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.55), mat);
    malla.rotation.x = -Math.PI / 2;
    malla.rotation.z = Math.random() * 0.3;
    malla.position.set(m.grupo.position.x, 0.012, m.grupo.position.z);
    this.escena.add(malla);
    m.parcheSol = { malla, x: m.grupo.position.x, z: m.grupo.position.z, t: 0 };
  }

  quitarParcheSol(m) {
    if (!m.parcheSol) return;
    this.escena.remove(m.parcheSol.malla);
    m.parcheSol.malla.geometry.dispose();
    m.parcheSol.malla.material.dispose();
    m.parcheSol = null;
  }

  actualizarSol(m, dt) {
    const s = m.parcheSol;
    if (!s) return;
    s.t += dt;
    const sigue = ['tumbado', 'dormir'].includes(m.estado) && Math.hypot(m.grupo.position.x - s.x, m.grupo.position.z - s.z) < 0.3;
    if (!sigue) {
      s.malla.material.opacity -= dt * 0.6;
      if (s.malla.material.opacity <= 0) this.quitarParcheSol(m);
      return;
    }
    s.malla.material.opacity = Math.min(0.35, s.malla.material.opacity + dt * 0.4);
  }

  esconderse(m) {
    if (!m.e.gato) return false;
    const pv = this.posVisita ? this.posVisita() : null;
    if (Math.random() < 0.3 && this.meterseEnCaja(m)) return true;
    const bloq = this.bloqueadas();
    let mejor = null;
    let dm = -1;
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (bloq.has(i * NZ + j)) continue;
      const vec = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => bloq.has((i + a) * NZ + j + b)).length;
      if (!vec) continue;
      const c = centroCelda(i, j);
      const d = pv ? Math.hypot(c.x - pv.x, c.z - pv.z) : Math.random() * 5;
      const valor = d + vec * 0.4;
      if (valor > dm) { dm = valor; mejor = [i, j]; }
    }
    if (!mejor) return false;
    this.eventos.particula('🙀', m);
    return this.ir(m, mejor, () => {
      this.accion(m, 'esconder', 20 + Math.random() * 20, { mirarA: 0, objetivoMirar: pv ? new THREE.Vector3(pv.x, 0, pv.z) : null });
      this.eventos.particula('🙈', m);
    }, 'correr');
  }

  conocerVisita(m) {
    const pv = this.posVisita ? this.posVisita() : null;
    if (!pv) return false;
    const celda = this.celdaMasCerca(pv.x, pv.z, c => Math.hypot(c.x - pv.x, c.z - pv.z) > 0.45);
    if (!celda) return false;
    return this.ir(m, celda, () => {
      this.accion(m, 'sentado', 5, { objetivoMirar: new THREE.Vector3(pv.x, 0, pv.z) });
      this.eventos.particula(Math.random() < 0.5 ? '💗' : '👋', m);
      if (this.eventos.sonido) this.eventos.sonido('miau', m);
    }, 'andar');
  }

  revisarVisita() {
    const hay = !!(this.hayVisita && this.hayVisita());
    if (hay && !this.visitaAntes) {
      for (const m of this.lista) {
        if (!m.e.gato || !this.libre(m)) continue;
        const timido = this.rasgo(m, 'timido');
        const carino = this.rasgo(m, 'carino') * (m.personalidad === 'carinosa' ? 1.5 : 1);
        const r = Math.random();
        if (r < 0.22 * timido) this.esconderse(m);
        else if (r < 0.22 * timido + 0.25 * carino) this.conocerVisita(m);
      }
    }
    this.visitaAntes = hay;
  }

  curiosidad(pos) {
    if (!pos || this.tCuriosidad > performance.now()) return;
    const cand = this.lista.filter(m => m.e.gato && this.libre(m) && m.grupo.position.distanceTo(pos) > 0.8 && m.grupo.position.distanceTo(pos) < 6);
    if (!cand.length) return;
    const m = cand[Math.floor(Math.random() * cand.length)];
    const p = this.rasgo(m, 'carino') * (m.personalidad === 'carinosa' ? 1.4 : 1) * 0.35;
    if (Math.random() > p) return;
    this.tCuriosidad = performance.now() + 25000;
    const celda = this.celdaMasCerca(pos.x, pos.z, c => Math.hypot(c.x - pos.x, c.z - pos.z) > 0.4);
    if (!celda) return;
    this.ir(m, celda, () => {
      this.accion(m, 'sentado', 4 + Math.random() * 3, { objetivoMirar: new THREE.Vector3(pos.x, 0, pos.z) });
      this.eventos.particula('❔', m);
    }, 'andar');
  }

  cazarMosca(m) {
    if (!m.e.gato || m.encima || (this.moscas && this.moscas.length)) return false;
    const x0 = -OX * CELDA, x1 = (NX - OX) * CELDA, z0 = -NZ / 2 * CELDA;
    const pared = Math.random() < 0.5 ? 'z' : 'x';
    const px = pared === 'z' ? x0 + 0.5 + Math.random() * (x1 - x0 - 1) : x0 + 0.02;
    const pz = pared === 'z' ? z0 + 0.02 : z0 + 0.5 + Math.random() * (NZ * CELDA - 1);
    const celda = this.celdaMasCerca(pared === 'z' ? px : x0 + 0.3, pared === 'z' ? z0 + 0.3 : pz);
    if (!celda) return false;
    const mosca = crearMosca();
    mosca.position.set(px, 0.9 + Math.random() * 0.4, pz);
    mosca.rotation.y = pared === 'z' ? 0 : Math.PI / 2;
    this.escena.add(mosca);
    const mo = { grupo: mosca, pared, base: mosca.position.clone(), t: 0, cazador: m, fin: false };
    this.moscas = [mo];
    this.eventos.particula('🪰', m);
    const ok = this.ir(m, celda, () => {
      if (!this.moscas || !this.moscas.includes(mo)) return;
      mo.cerca = true;
      this.accion(m, 'mosca', 7, { objetivoMirar: mo.grupo.position.clone() });
      setTimeout(() => {
        if (!this.moscas || !this.moscas.includes(mo)) return;
        if (Math.random() < 0.5) {
          this.quitarMosca(mo);
          if (this.eventos.sonido) this.eventos.sonido('pop');
          if (this.lista.includes(m)) {
            this.eventos.particula('😼', m, 2);
            m.felicidad = Math.min(100, m.felicidad + 5);
            this.accion(m, 'sentado', 3);
          }
        } else {
          mo.fin = true;
          if (this.lista.includes(m)) {
            this.eventos.particula('😾', m);
            this.accion(m, 'sentado', 2.5, { objetivoMirar: mo.grupo.position.clone() });
          }
        }
      }, 6500);
    }, 'correr');
    if (!ok) this.quitarMosca(mo);
    return ok;
  }

  quitarMosca(mo) {
    this.escena.remove(mo.grupo);
    liberar(mo.grupo);
    this.moscas = (this.moscas || []).filter(x => x !== mo);
  }

  actualizarMoscas(dt) {
    if (!this.moscas || !this.moscas.length) return;
    for (const mo of [...this.moscas]) {
      mo.t += dt;
      const g = mo.grupo;
      if (mo.t > 25 || !this.lista.includes(mo.cazador)) { this.quitarMosca(mo); continue; }
      const a = mo.t * 2.3;
      const amp = mo.cerca ? 0.35 : 0.2;
      const d1 = Math.sin(a) * amp + Math.sin(a * 2.7) * 0.08;
      const y = mo.base.y + Math.sin(a * 1.7) * 0.15 + (mo.fin ? (mo.t % 100) * 0 : 0);
      if (mo.fin) {
        mo.subida = (mo.subida || 0) + dt * 0.8;
        g.position.y = y + mo.subida;
        if (mo.subida > 1.5) this.quitarMosca(mo);
      } else g.position.y = y;
      if (mo.pared === 'z') g.position.x = mo.base.x + d1;
      else g.position.z = mo.base.z + d1;
      g.userData.alas.forEach((al, k) => { al.rotation.z = (k ? -1 : 1) * (0.3 + Math.sin(mo.t * 60) * 0.5); });
      const m = mo.cazador;
      if (m.estado === 'mosca') m.objetivoMirar = g.position.clone();
    }
  }

  decidir(m) {
    if (m.ocupadoHasta > m.t && !m.encima) {
      this.accion(m, m.estado === 'bufar' ? 'bufar' : 'mirar', 0.8);
      return;
    }
    if (m.encima) {
      const e = m.encima;
      const d = e.mueble.userData;
      if (!this.muebles.muebles.includes(e.mueble) || d.x0 !== e.x0 || d.z0 !== e.z0) {
        this.soltar(m);
      } else {
        const cama = ['sofa', 'cama', 'sillon-huevo', 'puff', 'puff-corazon', 'cama-doble', 'sofa-dos', 'butaca', 'hamaca'].includes(d.def.como || d.def.id);
        if (m.energia < 25 && cama) {
          if (m.e.gato && m.partes.propio && Math.random() < 0.5) this.accion(m, 'amasar', 3.2, { alAcabar: () => this.dormir(m, null) });
          else this.dormir(m, null);
          return;
        }
        if (cama && m.e.gato && m.partes.propio && Math.random() < 0.12) {
          this.accion(m, 'amasar', 3 + Math.random() * 2);
          this.eventos.particula('🍞', m);
          return;
        }
        if (m.e.gato && Math.random() < 0.18 && this.saltarAVecino(m)) return;
        if (m.t > e.hasta || m.energia < 25 || Math.random() < 0.12) {
          if (m.e.vuela && Math.random() < 0.5 && this.volarAlgo(m)) return;
          if (this.bajar(m)) return;
          this.soltar(m);
        } else {
          const est = QUIETO_ENCIMA[Math.floor(Math.random() * QUIETO_ENCIMA.length)];
          if (est === 'acicalarse' && !(m.e.gato || m.e.ave || m.e.orejas === 'largas' || m.e.hocico === 'zorro')) this.accion(m, 'tumbado', 4 + Math.random() * 4);
          else if (m.e.vuela && Math.random() < 0.25) this.accion(m, 'aletear', 1.2);
          else this.accion(m, est, 2.5 + Math.random() * 3.5, { mirarA: (Math.random() - 0.5) * 2.2, objetivoMirar: null });
          return;
        }
      }
    }
    if (m.paseo && this.siguePaseo(m)) return;
    if (m.energia < 25) {
      if (m.e.gato && Math.random() < 0.25 * this.rasgo(m, 'carino') * (m.personalidad === 'carinosa' ? 1.5 : 1) && this.dormirEnVuestraCama(m)) return;
      if (m.e.gato && Math.random() < 0.3 * this.rasgo(m, 'calor') && this.tomarSol(m)) return;
      const cama = this.elegirCama(m);
      if (cama && Math.random() < 0.85 && this.irACama(m, cama, () => this.dormir(m, cama))) return;
      this.dormir(m, null);
      return;
    }
    const e = m.e;
    const pers = m.personalidad;
    const cuadrupedo = !e.ave && !e.tortuga;
    const opciones = [
      [pers === 'juguetona' ? 0.22 : 0.1, () => {
        const pelota = this.buscarMueble(d => d.juguete);
        return pelota && this.ir(m, this.celdaDeMueble(pelota), () => this.jugarCon(m, pelota), 'correr');
      }],
      [e.gato ? (m.partes.propio ? (pers === 'traviesa' ? 0.07 : 0.045) : 0.1) : 0, () => this.aranar(m)],
      [e.perro ? 0.06 : 0, () => {
        const caseta = this.buscarMueble(d => (d.como || d.id) === 'caseta');
        return caseta && this.ir(m, this.celdaDeMueble(caseta), () => this.accion(m, 'tumbado', 6));
      }],
      [m.hambre < 50 ? (pers === 'glotona' ? 0.3 : 0.18) : 0, () => {
        const comedero = this.buscarMueble(d => d.comedero);
        if (comedero && Math.random() < 0.7 && this.celos(m, comedero)) return true;
        return comedero && this.ir(m, this.celdaDeMueble(comedero), () => {
          this.accion(m, 'comer', 2.5);
          m.hambre = Math.min(100, m.hambre + 10);
        });
      }],
      [m.partes.propio ? 0.12 : 0.3, () => this.paseo(m)],
      [m.partes.propio ? 0.07 : 0.13, () => this.curiosear(m)],
      [m.partes.propio ? (m.energia < 70 ? 0.1 : 0.04) * this.rasgo(m, 'siesta') : 0, () => this.siesta(m)],
      [e.gato && this.lista.filter(x => x.e.gato).length > 1 ? 0.04 : 0, () => this.pelear(m)],
      [e.gato && this.lista.filter(x => x.e.gato).length > 1 ? (pers === 'traviesa' ? 0.1 : 0.07) : 0, () => this.discutir(m)],
      [e.gato && this.ventanas ? 0.06 : 0, () => this.asomarse(m)],
      [e.gato && this.lista.length > 1 ? (pers === 'carinosa' ? 0.12 : 0.06) * this.rasgo(m, 'carino') : 0, () => this.frotarse(m)],
      [e.gato && m.felicidad > 60 && m.energia < 80 ? 0.05 : 0, () => this.ronronear(m)],
      [this.lista.length > 1 ? (pers === 'carinosa' ? 0.14 : 0.08) : 0, () => this.saludar(m)],
      [this.lista.length > 1 && m.energia > 40 ? (pers === 'juguetona' || pers === 'traviesa' ? 0.13 : 0.06) * this.rasgo(m, 'juega') : 0, () => this.perseguir(m)],
      [this.lista.length > 1 && m.energia > 30 ? (pers === 'juguetona' ? 0.12 : 0.06) * this.rasgo(m, 'juega') : 0, () => this.jugarJuntas(m)],
      [this.lista.length > 1 && m.energia < 45 ? (pers === 'carinosa' || pers === 'dormilona' ? 0.35 : 0.2) : 0, () => this.acurrucarse(m)],
      [cuadrupedo ? (m.partes.propio ? 0.2 : 0.1) : 0.04, () => this.accion(m, 'sentado', m.partes.propio ? 6 + Math.random() * 8 : 3 + Math.random() * 3)],
      [(pers === 'dormilona' ? 0.14 : m.partes.propio ? 0.14 : 0.07) * this.rasgo(m, 'siesta'), () => this.accion(m, 'tumbado', m.partes.propio ? 10 + Math.random() * 15 : 4 + Math.random() * 5)],
      [cuadrupedo ? 0.05 : 0, () => this.accion(m, 'estirarse', 1.8)],
      [m.energia < 55 ? 0.08 : 0.03, () => this.accion(m, 'bostezo', 1.6)],
      [e.gato || e.orejas === 'largas' || e.mofletes || e.redondo || e.hocico === 'zorro' ? 0.08 : 0, () => this.accion(m, 'acicalarse', 2.6 + Math.random())],
      [e.perro || e.gato || e.hocico === 'zorro' || e.dragon ? (pers === 'juguetona' ? 0.08 : 0.04) : 0, () => this.accion(m, m.partes.propio ? 'acicalarse' : 'cola', m.partes.propio ? 4 : 2.4)],
      [e.ave || e.dragon ? 0.08 : 0, () => {
        if (e.dragon && Math.random() < 0.4) this.eventos.particula('🔥', m);
        return this.accion(m, 'aletear', 1.6);
      }],
      [e.salta || e.mofletes ? 0.07 : 0, () => this.accion(m, 'saltito', 1.1)],
      [e.vuela ? 0.16 : 0, () => this.volarAlgo(m)],
      [!e.vuela && (e.salto || 0) > 0.3 ? (e.gato ? (m.partes.propio ? 0.07 : 0.16) * this.rasgo(m, 'salto') : pers === 'traviesa' || pers === 'juguetona' ? 0.09 : 0.06) : 0, () => this.subirAlgo(m)],
      [0.1, () => this.accion(m, 'mirar', 1.5 + Math.random() * 2.5, { mirarA: (Math.random() - 0.5) * 2.2, objetivoMirar: null })],
      [e.gato && m.energia > 30 ? 0.025 : 0, () => this.cazar(m)],
      [e.gato ? (pers === 'traviesa' ? 0.04 : 0.02) * this.rasgo(m, 'traviesa') : 0, () => this.empujar(m)],
      [e.gato ? 0.03 : 0, () => this.meterseEnCaja(m)],
      [e.gato && m.energia > 45 ? 0.012 * (this.esNoche && this.esNoche() ? 3 : 1) * (pers === 'juguetona' ? 2 : 1) * this.rasgo(m, 'locura') : 0, () => this.locura(m)],
      [e.gato && m.felicidad > 60 ? 0.025 * this.rasgo(m, 'carino') : 0, () => this.panzaArriba(m)],
      [e.gato && m.hambre < 45 ? (pers === 'glotona' ? 0.2 : 0.12) : 0, () => this.pedirNevera(m)],
      [e.gato && m.felicidad > 70 ? 0.012 * this.rasgo(m, 'carino') * (pers === 'carinosa' ? 1.6 : 1) : 0, () => this.traerRegalo(m)],
      [e.gato && m.energia < 70 ? 0.04 * this.rasgo(m, 'calor') : 0, () => this.tomarSol(m)],
      [e.gato && m.energia > 30 ? 0.015 * this.rasgo(m, 'juega') : 0, () => this.cazarMosca(m)],
      [e.gato && this.hayVisita && this.hayVisita() ? 0.05 * this.rasgo(m, 'timido') : 0, () => this.esconderse(m)]
    ];
    let total = opciones.reduce((a, o) => a + o[0], 0);
    for (let intento = 0; intento < 3; intento++) {
      let r = Math.random() * total;
      for (const [peso, fn] of opciones) {
        if (!peso) continue;
        r -= peso;
        if (r <= 0) {
          if (fn()) return;
          break;
        }
      }
    }
    if (this.paseo(m)) return;
    this.accion(m, 'quieto', 1.5 + Math.random() * 2);
  }

  dormir(m, cama) {
    if (!cama && !m.encima && m.partes && m.partes.propio && (m.alturaBase || 0) < 0.05) {
      const s = this.sitioDormir(m);
      if (s && s.mover && !m.buscandoCama) {
        m.buscandoCama = true;
        if (this.ir(m, s.celda, () => { this.dormir(m, null); m.buscandoCama = false; })) return;
        m.buscandoCama = false;
      }
      if (s && !s.mover) {
        m.angulo = s.ang;
        m.objetivoAngulo = s.ang;
      }
    }
    m.estado = 'dormir';
    m.tEstado = 8;
    m.alAcabar = null;
    if (cama && cama.userData.def.camaMascota) {
      m.grupo.position.x = cama.position.x;
      m.grupo.position.z = cama.position.z;
      m.camaFavorita = cama.userData.uid;
    }
    m.alturaCama = cama && cama.userData.def.camaMascota ? alturaReal(cama, m.grupo.position.x, m.grupo.position.z, cama.userData.def.alturaCama ?? 0.14) : 0;
    if (m.alturaCama > 0.3) this.eventos.particula('🐾', m);
  }

  truco(m, id) {
    m.ruta = [];
    m.alLlegar = null;
    m.estado = 'truco';
    m.truco = id;
    m.tEstado = 2;
    this.eventos.particula('✨', m, 2);
  }

  sacudirse(m) {
    this.accion(m, 'sacudirse', 1.4);
    this.eventos.particula('💦', m, 3);
    setTimeout(() => this.lista.includes(m) && this.eventos.particula('✨', m, 3), 900);
  }

  jugarCon(m, pelota) {
    m.sucia = Math.min(1, (m.sucia || 0) + 0.03);
    m.estado = 'jugar';
    m.tEstado = 2;
    m.felicidad = Math.min(100, m.felicidad + 5);
    m.energia = Math.max(0, m.energia - 4);
    this.eventos.particula('🎾', m);
    pelota.userData.empuje = { dir: m.angulo, v: 1.2 };
  }

  acariciar(m) {
    if (m.estado === 'panza' && m.partes.propio && Math.random() < 0.45) {
      m.ruta = [];
      this.accion(m, 'manotazo', 1.3, { alAcabar: () => this.accion(m, 'sentado', 2) });
      this.eventos.particula('😼', m, 2);
      this.aviso(`😼 ¡Era una trampa! A ${m.nombre} no le gusta que le toquen la barriga`);
      m.felicidad = Math.min(100, m.felicidad + 3);
      return;
    }
    m.ruta = [];
    m.estado = 'feliz';
    m.tEstado = 1.5;
    if (m.e.gato && this.eventos.sonido) {
      this.eventos.sonido('ronroneo');
      if (m.partes.propio) {
        m.estado = 'sentado';
        m.tEstado = 2.2;
      }
    }
    m.felicidad = Math.min(100, m.felicidad + 10);
    this.eventos.particula('💕', m, 3);
  }

  alimentar(m) {
    const comedero = this.buscarMueble(d => d.comedero);
    const comer = () => {
      m.estado = 'comer';
      m.tEstado = 2.5;
      this.eventos.particula('😋', m);
    };
    m.hambre = Math.min(100, m.hambre + 40);
    m.felicidad = Math.min(100, m.felicidad + 5);
    if (!comedero || !this.ir(m, this.celdaDeMueble(comedero), comer, 'correr')) comer();
  }

  premio(m) {
    m.ruta = [];
    m.hambre = Math.min(100, m.hambre + 10);
    m.felicidad = Math.min(100, m.felicidad + 20);
    m.estado = 'feliz';
    m.tEstado = 1.8;
    this.eventos.particula('⭐', m, 2);
  }

  jugar(m) {
    m.felicidad = Math.min(100, m.felicidad + 15);
    m.energia = Math.max(0, m.energia - 10);
    const pelota = this.buscarMueble(d => d.juguete);
    if (pelota && this.ir(m, this.celdaDeMueble(pelota), () => this.jugarCon(m, pelota), 'correr')) return;
    m.ruta = [];
    m.estado = 'vueltas';
    m.tEstado = 2.2;
    this.eventos.particula('✨', m);
  }

  alSofa(mueble) {
    const d = mueble.userData;
    const [w, f] = this.muebles.medidas(d.def, d.rot);
    const alto = d.def.alturaAsiento ?? (d.def.id === 'sofa' ? 0.5 : d.def.id === 'sillon-huevo' ? 0.9 : 0.38);
    let n = 0;
    this.lista.forEach((m, i) => {
      if (m.estado === 'dormir' || n >= 3) return;
      const celda = this.celdaJunto(mueble);
      if (!celda) return;
      const k = n++;
      this.ir(m, celda, () => {
        const off = w > 1 ? (k - 1) * 0.35 : 0;
        const eje = d.rot % 2 === 0 ? 'x' : 'z';
        m.grupo.position.x = mueble.position.x + (eje === 'x' ? off : 0);
        m.grupo.position.z = mueble.position.z + (eje === 'z' ? off : 0);
        m.estado = 'sofa';
        m.sofa = mueble;
        m.tEstado = 12;
        m.alturaSofa = alturaReal(mueble, m.grupo.position.x, m.grupo.position.z, d.base + alto);
        m.objetivoAngulo = mueble.rotation.y;
        this.eventos.particula('💗', m);
      }, 'correr');
    });
    return n;
  }

  quitar(m) {
    this.quitarParcheSol(m);
    if (m.llevaRegalo) {
      this.escena.remove(m.llevaRegalo);
      liberar(m.llevaRegalo);
      m.llevaRegalo = null;
    }
    if (m.grupo.parent) m.grupo.parent.remove(m.grupo);
    liberar(m.grupo);
    this.lista = this.lista.filter(x => x !== m);
    this.ausentes = this.ausentes.filter(x => x !== m);
  }

  actualizar(dt) {
    usarRejilla(this.muebles);
    this.frameBloq = (this.frameBloq || 0) + 1;
    for (const mueble of this.muebles.muebles) {
      const emp = mueble.userData.empuje;
      if (!emp) continue;
      emp.v *= Math.pow(0.1, dt);
      if (emp.v < 0.05) {
        mueble.userData.empuje = null;
        continue;
      }
      const pelota = mueble.children[0];
      pelota.rotation.x += emp.v * dt * 8;
    }
    this.actualizarEmpujes(dt);
    this.actualizarBichos(dt);
    this.actualizarMoscas(dt);
    this.actualizarRegalos(dt);
    this.revisarVisita();
    const gatos = this.lista.filter(x => x.e.gato);
    if (gatos.length > 1) {
      this.tDiscusion = (this.tDiscusion ?? 240 + Math.random() * 300) - dt;
      if (this.tDiscusion <= 0) {
        this.tDiscusion = 300 + Math.random() * 420;
        const libres = gatos.filter(x => !x.encima && !(x.ocupadoHasta > x.t) && !x.montaRobot && !x.viajando && ['quieto', 'sentado', 'tumbado', 'mirar', 'acicalarse'].includes(x.estado));
        if (libres.length) this.discutir(libres[Math.floor(Math.random() * libres.length)]);
      }
    }
    for (const m of this.ausentes) {
      m.hambre = Math.max(0, m.hambre - dt * 4 / 3600);
      m.felicidad = Math.max(0, m.felicidad - dt * 2 / 3600);
      m.energia = Math.min(100, m.energia + dt / 60);
    }

    for (const m of this.lista) {
      if (m.cogida) {
        m.t += dt;
        if (m.partes && m.partes.mixer) {
          ponerClip(m.partes, m.partes.propio ? 'idle0' : 'idle', 0.2);
          m.partes.mixer.update(dt);
        }
        m.grupo.position.y += (0.35 + Math.sin(m.t * 6) * 0.03 - m.grupo.position.y) * Math.min(1, dt * 12);
        continue;
      }
      if (m.montaRobot) {
        m.t += dt;
        if (m.partes && m.partes.mixer) {
          ponerClip(m.partes, 'sit', 0.2);
          m.partes.mixer.update(dt);
        }
        continue;
      }
      if (m.viajando) {
        m.t += dt;
        if (m.partes && m.partes.mixer) {
          ponerClip(m.partes, m.viajando.clip || 'walk', 0.2);
          m.partes.mixer.update(dt);
        }
        continue;
      }
      m.t += dt;
      const pers = m.personalidad;
      m.hambre = Math.max(0, m.hambre - dt * (pers === 'glotona' ? 5.6 : 4) / 3600);
      m.felicidad = Math.max(0, m.felicidad - dt * (pers === 'carinosa' ? 1.5 : 3) / 3600 * (m.sucia > 0.6 ? 1.6 : 1));
      if (this.ensucian !== false) m.sucia = Math.min(1, m.sucia + dt * (m.e.ave ? 0.2 : 0.33) / 86400);
      m.pintarManchas();
      if (m.sucia > 0.7 && m.estado !== 'dormir') {
        m.tMosca = (m.tMosca ?? 4) - dt;
        if (m.tMosca <= 0) {
          m.tMosca = 7 + Math.random() * 8;
          this.eventos.particula(Math.random() < 0.6 ? '🪰' : '💨', m);
        }
      }
      if (m.estado === 'dormir') m.energia = Math.min(100, m.energia + dt * (m.e.gato ? 1 : 4));
      else m.energia = Math.max(0, m.energia - dt / (pers === 'dormilona' ? 16 : 25) / this.rasgo(m, 'energia'));
      this.actualizarSol(m, dt);
      if (m.raza === 'galaxia' && this.esNoche && this.esNoche() && m.grupo.visible) {
        m.tBrillo = (m.tBrillo ?? 6) - dt;
        if (m.tBrillo <= 0) {
          m.tBrillo = 8 + Math.random() * 10;
          this.eventos.particula('✨', m, 2);
        }
      }
      const traviesa = pers === 'traviesa' || m.felicidad < 35;
      if (traviesa && m.estado !== 'dormir' && m.estado !== 'sofa' && this.trastadas !== false) {
        m.tTrastada -= dt * (pers === 'traviesa' ? 1 : 0.6);
        if (m.tTrastada <= 0) {
          m.tTrastada = 600 + Math.random() * 900;
          this.trastada(m);
        }
      }
      if (m.e.gato && m.estado !== 'dormir' && this.eventos.sonido) {
        m.tMiau = (m.tMiau ?? 20 + Math.random() * 40) - dt * (m.hambre < 30 ? 3 : 1) * this.rasgo(m, 'maulla');
        if (m.tMiau <= 0) {
          m.tMiau = 50 + Math.random() * 90;
          this.eventos.sonido('miau', m);
          this.eventos.particula(m.hambre < 30 ? '🍽️' : '😺', m);
        }
      }
      if (m.accesorioPuesto !== m.accesorio) {
        m.ponerAccesorio(m.accesorio);
        m.accesorioPuesto = m.accesorio;
      }
      m.grupo.scale.setScalar(m.e.tam * 1.5 * m.crecimiento());
      this.animar(m, dt);
      actualizarZzz(m, dt, m.estado === 'dormir' && !m.cogida);
      if (m.partes.propio) this.evitarCabeza(m);
    }
  }

  evitarCabeza(m) {
    const cab = m.partes.huesos && m.partes.huesos.head;
    if (!cab || m.encima || m.estado === 'saltar' || m.estado === 'sofa' || (m.estado === 'dormir' && m.alturaCama) || (m.alturaBase || 0) > 0.05) return;
    if ((m.estado === 'andar' || m.estado === 'correr') && m.ruta && m.ruta.length) return;
    if (!this.cacheBloq || this.cacheBloq.t !== this.frameBloq) this.cacheBloq = { t: this.frameBloq, set: this.bloqueadas() };
    const bloq = this.cacheBloq.set;
    const padre = m.grupo.parent;
    if (!padre) return;
    m.grupo.updateMatrixWorld(true);
    const H = padre.worldToLocal(cab.getWorldPosition(new THREE.Vector3()));
    const s = m.crecimiento() * (m.e.alto || 0.42) / 0.42;
    const fwd = new THREE.Vector3(Math.sin(m.grupo.rotation.y), 0, Math.cos(m.grupo.rotation.y));
    const der = new THREE.Vector3(fwd.z, 0, -fwd.x);
    const r = 0.045 * s;
    const puntos = [H.clone().addScaledVector(fwd, 0.11 * s), H.clone().addScaledVector(der, 0.1 * s), H.clone().addScaledVector(der, -0.1 * s), H.clone().addScaledVector(fwd, -0.02 * s)];
    const minX = -OX * CELDA, maxX = (NX - OX) * CELDA, minZ = -NZ / 2 * CELDA, maxZ = NZ / 2 * CELDA;
    const [ci, cj] = celdaDe(m.grupo.position.x, m.grupo.position.z);
    let dx = 0, dz = 0;
    for (const P of puntos) {
      const x = P.x + dx, z = P.z + dz;
      if (x < minX + r) dx += minX + r - x;
      else if (x > maxX - r) dx -= x - (maxX - r);
      if (z < minZ + r) dz += minZ + r - z;
      else if (z > maxZ - r) dz -= z - (maxZ - r);
      for (const [ox, oz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
        const px = P.x + dx + ox, pz = P.z + dz + oz;
        const i = Math.floor(px / CELDA + OX), j = Math.floor(pz / CELDA + NZ / 2);
        if (i < 0 || j < 0 || i >= NX || j >= NZ || (i === ci && j === cj) || !bloq.has(i * NZ + j)) continue;
        const x0 = (i - OX) * CELDA - r, x1 = (i - OX + 1) * CELDA + r;
        const z0 = (j - NZ / 2) * CELDA - r, z1 = (j - NZ / 2 + 1) * CELDA + r;
        const qx = P.x + dx, qz = P.z + dz;
        const op = [[x0 - qx, 0], [x1 - qx, 0], [0, z0 - qz], [0, z1 - qz]];
        op.sort((a, b) => Math.abs(a[0] + a[1]) - Math.abs(b[0] + b[1]));
        if (Math.abs(op[0][0] + op[0][1]) > 0.3) continue;
        dx += op[0][0];
        dz += op[0][1];
        break;
      }
    }
    for (const o of this.lista) {
      if (o === m || !o.partes.propio || o.encima || o.salto || (o.alturaBase || 0) > 0.05 || !o.partes.huesos.head || o.estado === 'andar' || o.estado === 'correr') continue;
      const so = o.crecimiento() * (o.e.alto || 0.42) / 0.42;
      const Ho = padre.worldToLocal(o.partes.huesos.head.getWorldPosition(new THREE.Vector3()));
      const Co = o.grupo.position;
      for (const [P, Q, rmin, k] of [[H, Ho, 0.1 * (s + so), 0.5], [puntos[0], Ho, 0.09 * (s + so), 0.5], [H, Co, 0.16 * so + 0.05 * s, 1]]) {
        let ex = P.x + dx - Q.x, ez = P.z + dz - Q.z;
        const d = Math.hypot(ex, ez);
        if (d >= rmin) continue;
        if (d < 1e-4) { ex = -fwd.x; ez = -fwd.z; } else { ex /= d; ez /= d; }
        const emp = Math.min(0.03, (rmin - d) * k);
        const nx = m.grupo.position.x + dx + ex * emp, nz = m.grupo.position.z + dz + ez * emp;
        const libre = (x, z) => { const i = Math.floor(x / CELDA + OX), j = Math.floor(z / CELDA + NZ / 2); return x > minX + 0.15 && x < maxX - 0.15 && z > minZ + 0.15 && z < maxZ - 0.15 && !bloq.has(i * NZ + j); };
        if (!libre(nx, nz) || !libre(nx + ex * 0.15, nz + ez * 0.15)) continue;
        dx += ex * emp;
        dz += ez * emp;
      }
    }
    if (dx || dz) {
      m.grupo.position.x += dx;
      m.grupo.position.z += dz;
    }
  }

  animar(m, dt) {
    const p = m.partes;
    const pos = m.grupo.position;
    let andando = false;
    let alturaSalto = 0;
    const anguloAntes = m.angulo;
    const c = p.cuerpoGrupo;
    c.rotation.set(0, 0, 0);
    c.position.set(0, 0, 0);
    c.scale.set(1, 1, 1);
    for (const o of p.ojos) {
      if (o.userData.sy === undefined) o.userData.sy = o.scale.y;
      o.scale.y = o.userData.sy;
    }
    const cab = p.cabeza;
    const objCab = { x: 0, y: 0, z: 0 };
    let ojosCerrados = false;
    let bocaAbierta = 0;
    let lengua = false;
    let colaVel = 2;
    let colaAmp = 0.25 + (m.felicidad / 100) * 0.25;
    let alas = 0;
    const patasObj = [0, 0, 0, 0];
    const k = m.dur ? 1 - Math.max(0, m.tEstado) / m.dur : 0;
    const sn = Math.sin(Math.min(1, k) * Math.PI);
    let pataPis = 0;
    let colaArriba = 0;
    let vuelo = false;

    if (m.estado !== 'saltar' && !m.encima && (m.alturaBase || 0) > 0.001) m.alturaBase = Math.max(0, m.alturaBase - dt * 3);
    if (m.estado === 'saltar' && m.salto) {
      const S = m.salto;
      S.t += dt;
      const u = Math.min(1, S.t / S.dur);
      const ue = S.volar ? curva(u) : u;
      pos.x = S.de.x + (S.a.x - S.de.x) * ue;
      pos.z = S.de.z + (S.a.z - S.de.z) * ue;
      m.alturaBase = S.de.y + (S.a.y - S.de.y) * (S.volar ? curva(u) : u) + Math.sin(u * Math.PI) * S.arco;
      if (!S.volar && (S.borde !== undefined || S.bordeSale !== undefined)) {
        const entra = S.borde ?? 1;
        let sale = S.bordeSale ?? 0;
        if (S.borde !== undefined && S.a.y > S.de.y && sale > entra * 0.6) sale = entra * 0.4;
        const alto = Math.max(S.de.y, S.a.y);
        if (u <= sale) m.alturaBase = S.de.y + Math.sin((u / Math.max(sale, 0.001)) * Math.PI) * 0.05;
        else if (S.borde !== undefined && S.a.y > S.de.y) {
          const k = Math.min(1, (u - sale) / Math.max(entra - sale, 0.05));
          const subida = S.de.y + (alto + 0.08 - S.de.y) * Math.sin(k * Math.PI / 2);
          m.alturaBase = u < entra ? subida : alto + 0.08 * (1 - (u - entra) / Math.max(1 - entra, 0.05));
        } else {
          const k = (u - sale) / Math.max(1 - sale, 0.05);
          const pico = S.de.y + 0.06;
          m.alturaBase = pico + (S.a.y - pico) * k * k;
          if (S.borde !== undefined) m.alturaBase = Math.max(m.alturaBase, u >= entra ? S.a.y : -1);
        }
      }
      const sube = Math.cos(u * Math.PI);
      if (S.volar) {
        vuelo = true;
        alas = 1.8;
        c.rotation.x = 0.25 - sube * 0.15;
        objCab.x = -0.15;
        colaAmp = 0.1;
      } else {
        c.rotation.x = -sube * 0.45;
        c.scale.set(1 - Math.sin(u * Math.PI) * 0.05, 1 + Math.sin(u * Math.PI) * 0.12, 1);
        for (let i = 0; i < 4; i++) patasObj[i] = (i < 2 ? -0.9 : 0.9) * Math.sin(u * Math.PI);
        if (m.e.aletea || m.e.ave) alas = 1.5;
        colaAmp = 0.1;
      }
      if (u >= 1) {
        m.alturaBase = S.a.y;
        m.salto = null;
        m.estado = 'quieto';
        m.tEstado = 0.4;
        if (!S.volar && S.a.y < 0.01) m.aterriza = 0.25;
        if (S.alFin) S.alFin();
        if (S.despues) S.despues();
      }
    } else if (m.estado === 'frotar' && m.frotando) {
      const F = m.frotando;
      F.t += dt;
      const k = Math.min(1, F.t / F.dur);
      const vaiven = Math.sin(k * Math.PI * 2) * 0.2;
      pos.x = F.base.x + F.lado.x * vaiven;
      pos.z = F.base.z + F.lado.z * vaiven;
      const dir = Math.cos(k * Math.PI * 2) >= 0 ? 1 : -1;
      m.objetivoAngulo = Math.atan2(F.lado.x * dir, F.lado.z * dir);
      if (k >= 1) m.frotando = null;
    } else if (m.estado === 'andar' || m.estado === 'correr') {
      const objetivo = m.ruta[0];
      if (!objetivo) {
        m.estado = 'quieto';
        m.tEstado = 0.6 + Math.random() * 1.2;
        m.vel = 0;
        const cb = m.alLlegar;
        m.alLlegar = null;
        if (cb) cb();
      } else {
        const dx = objetivo.x - pos.x;
        const dz = objetivo.z - pos.z;
        const dist = Math.hypot(dx, dz);
        const vMax = m.e.velocidad * (m.estado === 'correr' ? 1.7 : 1) * (m.paseo !== undefined && m.paseo > 0 && m.estado === 'andar' ? 0.8 : 1) * (m.partes.propio ? (m.ritmo || 1) : 1);
        m.vel = Math.min(vMax, (m.vel || 0) + dt * vMax * 3);
        let tapado = false;
        if (dist >= 0.03) {
          const rm = this.radioChoque(m);
          const otros = m.partes.propio ? this.lista.filter(o => o !== m && !o.encima && !o.salto && (o.alturaBase || 0) <= 0.05).map(o => ({ p: o.grupo.position, r: this.radioChoque(o) })) : [];
          for (const ob of this.obstaculos || []) otros.push(ob);
          for (const o of otros) {
            const ox = o.p.x - pos.x;
            const oz = o.p.z - pos.z;
            const d = Math.hypot(ox, oz);
            if (d < (rm + o.r) * 1.1 && (ox * dx + oz * dz) / (d * dist + 1e-6) > 0.45) { tapado = o; break; }
          }
        }
        if (tapado) {
          m.vel = 0;
          m.tTapado = (m.tTapado || 0) + dt;
          const fin = m.ruta[m.ruta.length - 1];
          const cf = fin && celdaDe(fin.x, fin.z);
          const claveFin = cf && cf[0] * NZ + cf[1];
          if (m.tTapado > 0.35 && cf && m.rodeo !== claveFin) {
            m.rodeo = claveFin;
            const bloq = this.bloqueadas();
            const co = celdaDe(tapado.p.x, tapado.p.z);
            const yo = celdaDe(pos.x, pos.z);
            if (!(co[0] === cf[0] && co[1] === cf[1]) && !(co[0] === yo[0] && co[1] === yo[1])) {
              bloq.add(co[0] * NZ + co[1]);
              const r2 = camino(bloq, yo, cf);
              if (r2 && r2.length) {
                m.ruta = r2;
                m.tTapado = 0;
              }
            }
          }
          if (m.tTapado > 1.2) {
            m.tTapado = 0;
            const finR = m.ruta[m.ruta.length - 1];
            const cerca = finR && Math.hypot(finR.x - pos.x, finR.z - pos.z) < 0.75;
            const llegar = cerca ? m.alLlegar : null;
            m.ruta = [];
            m.alLlegar = null;
            m.estado = 'quieto';
            if (llegar) llegar();
            else this.accion(m, 'quieto', 0.4 + Math.random() * 0.6);
          }
        } else if (dist < 0.03) {
          m.tTapado = 0;
          m.ruta.shift();
        } else {
          m.tTapado = 0;
          const paso = Math.min(dist, m.vel * dt);
          pos.x += dx / dist * paso;
          pos.z += dz / dist * paso;
          m.objetivoAngulo = Math.atan2(dx, dz);
        }
        andando = !tapado;
      }
    } else {
      m.tEstado -= dt;
      const est = m.estado;
      if (est === 'agacharse') {
        const e2 = Math.min(1, (m.dur - m.tEstado) * 6);
        c.scale.set(1.06, 1 - 0.16 * e2, 1.06);
        c.position.y = -0.02 * e2;
        c.rotation.x = 0.12 * e2;
        objCab.x = -0.25 * e2;
        colaAmp = 0.6;
        colaVel = 14;
      } else if (est === 'caca' || est === 'pis') {
        const e2 = Math.min(1, (m.dur - m.tEstado) * 4, m.tEstado * 4);
        const pata = est === 'pis' && m.e.levantaPata;
        if (pata && m.objetivoMirar) m.objetivoAngulo = Math.atan2(-(m.objetivoMirar.z - pos.z), m.objetivoMirar.x - pos.x);
        if (pata) {
          c.rotation.z = 0.2 * e2;
          pataPis = e2;
          patasObj[3] = -1.2 * e2;
        } else {
          c.rotation.x = -(est === 'caca' ? 0.34 : 0.22) * e2;
          c.position.y = -0.035 * e2;
          c.position.x = Math.sin(m.t * 45) * (est === 'caca' ? 0.007 : 0.004) * e2;
          patasObj[2] = patasObj[3] = 0.7 * e2;
        }
        colaArriba = e2;
        colaAmp = 0.05;
        objCab.x = -0.15 * e2;
        objCab.y = Math.sin(m.t * 1.5) * 0.4;
        ojosCerrados = est === 'caca' && e2 > 0.6 && Math.sin(m.t * 3) > -0.3;
      } else if (est === 'enfado') {
        const e2 = Math.min(1, (m.dur - m.tEstado) * 5, m.tEstado * 5);
        c.position.x = Math.sin(m.t * 38) * 0.012 * e2;
        c.scale.set(1.04, 1 - 0.08 * e2, 1.04);
        c.rotation.x = 0.1 * e2;
        objCab.x = 0.2 * e2;
        colaAmp = 0.5;
        colaVel = 22;
        if (p.orejas) p.orejas.forEach(o => { o.rotation.x = -0.6 * e2; });
      } else if (est === 'sacudirse') {
        const e2 = Math.min(1, (m.dur - m.tEstado) * 4, m.tEstado * 3);
        c.rotation.z = Math.sin(m.t * 42) * 0.32 * e2;
        c.rotation.y = Math.sin(m.t * 42 + 1) * 0.15 * e2;
        objCab.y = Math.sin(m.t * 42) * 0.6 * e2;
        colaAmp = 0.8;
        colaVel = 30;
        ojosCerrados = e2 > 0.5;
      } else if (est === 'dormir') {
        c.scale.set(1.06, 0.8, 1.04);
        c.rotation.z = m.e.ave ? 0 : 0.18;
        objCab.x = 0.35;
        objCab.z = 0.25;
        ojosCerrados = true;
        colaAmp = 0.05;
        colaVel = 0.8;
        for (let i = 0; i < 4; i++) patasObj[i] = i < 2 ? -0.9 : 0.9;
        if (m.e.gato && this.eventos.sonido) {
          m.tRonroneo = (m.tRonroneo ?? 2 + Math.random() * 3) - dt;
          if (m.tRonroneo <= 0) {
            m.tRonroneo = 5 + Math.random() * 4;
            this.eventos.sonido('ronroneo-dormido', m);
          }
        }
        if (m.energia >= 95 && !(m.dormirHasta && m.t < m.dormirHasta)) {
          m.dormirHasta = 0;
          m.estado = 'quieto';
          m.tEstado = 0.5;
          m.alturaCama = 0;
          this.accion(m, 'estirarse', 1.8);
        }
      } else if (est === 'feliz' || est === 'saludo') {
        alturaSalto = Math.abs(Math.sin(m.t * 9)) * (est === 'saludo' ? 0.05 : 0.08);
        colaVel = 22;
        colaAmp = 0.8;
        lengua = true;
        alas = 0.6;
        objCab.z = Math.sin(m.t * 4) * 0.25;
        if (est === 'saludo' && m.objetivoMirar) m.objetivoAngulo = Math.atan2(m.objetivoMirar.x - pos.x, m.objetivoMirar.z - pos.z);
      } else if (est === 'jugar') {
        alturaSalto = Math.abs(Math.sin(m.t * 7)) * 0.1;
        m.angulo += dt * 3;
        m.objetivoAngulo = m.angulo;
        colaVel = 18;
        colaAmp = 0.7;
        lengua = true;
      } else if (est === 'vueltas' || est === 'cola') {
        m.angulo += dt * (est === 'cola' ? 11 : 9);
        m.objetivoAngulo = m.angulo;
        alturaSalto = Math.abs(Math.sin(m.t * 10)) * 0.05;
        c.rotation.z = -0.12;
        objCab.y = -0.6;
        colaVel = 20;
        colaAmp = 0.9;
        lengua = est === 'cola';
      } else if (est === 'sofa') {
        c.scale.set(1.04, 0.85, 1.04);
        colaVel = 3;
        colaAmp = 0.4;
        objCab.x = 0.15;
        for (let i = 0; i < 4; i++) patasObj[i] = i < 2 ? -0.8 : 0.8;
        if (m.tEstado <= 0) {
          m.alturaSofa = 0;
          const cel = m.sofa && this.muebles.muebles.includes(m.sofa) ? this.celdaJunto(m.sofa) : this.celdaLibreAlAzar(this.bloqueadas());
          if (cel) pos.copy(centroCelda(cel[0], cel[1]));
          m.estado = 'quieto';
          m.tEstado = 0.5;
        }
      } else if (est === 'truco') {
        const kt = 1 - Math.max(0, m.tEstado) / 2;
        const st = Math.sin(kt * Math.PI);
        if (m.truco === 'sentarse') {
          c.rotation.x = -0.5 * st;
          patasObj[2] = patasObj[3] = 1.2 * st;
        } else if (m.truco === 'pata') {
          c.rotation.x = -0.3 * st;
          patasObj[0] = -1.5 * st;
        } else if (m.truco === 'rodar') {
          c.rotation.z = kt * Math.PI * 2;
          alturaSalto = st * 0.06;
        } else if (m.truco === 'saltar') {
          alturaSalto = st * 0.5;
          c.rotation.x = Math.sin(kt * Math.PI * 2) * 0.3;
        } else if (m.truco === 'muerto') {
          c.rotation.z = Math.min(1, kt * 5, (1 - kt) * 6) * 1.45;
          ojosCerrados = true;
        } else {
          m.angulo += dt * 10;
          m.objetivoAngulo = m.angulo;
          alturaSalto = st * 0.12;
        }
        colaVel = 16;
        colaAmp = 0.7;
      } else if (est === 'comer') {
        objCab.x = 0.45 + Math.sin(m.t * 12) * 0.15;
        colaVel = 10;
        colaAmp = 0.5;
      } else if (est === 'rascar' || est === 'aranar') {
        if (m.objetivoMirar) m.objetivoAngulo = Math.atan2(m.objetivoMirar.x - pos.x, m.objetivoMirar.z - pos.z);
        c.rotation.x = -0.35;
        patasObj[0] = Math.sin(m.t * 16) * 0.8 - 0.6;
        patasObj[1] = -Math.sin(m.t * 16) * 0.8 - 0.6;
      } else if (est === 'olfatear') {
        if (m.objetivoMirar) m.objetivoAngulo = Math.atan2(m.objetivoMirar.x - pos.x, m.objetivoMirar.z - pos.z);
        objCab.x = 0.4 + Math.sin(m.t * 18) * 0.05;
        objCab.y = Math.sin(m.t * 1.8) * 0.35;
        c.rotation.x = 0.08;
        colaVel = 6;
      } else if (est === 'mirar') {
        if (m.objetivoMirar) m.objetivoAngulo = Math.atan2(m.objetivoMirar.x - pos.x, m.objetivoMirar.z - pos.z);
        objCab.y = (m.mirarA || 0) * (0.6 + 0.4 * Math.sin(m.t * 0.7));
        objCab.z = Math.sin(m.t * 1.3) * 0.12;
      } else if (est === 'sentado' || est === 'asomarse') {
        if (est === 'asomarse' && m.objetivoMirar) m.objetivoAngulo = Math.atan2(m.objetivoMirar.x - pos.x, m.objetivoMirar.z - pos.z);
        const e2 = Math.min(1, (m.dur - m.tEstado) * 3, m.tEstado * 3);
        c.rotation.x = -0.38 * e2;
        c.position.z = -0.03 * e2;
        patasObj[2] = patasObj[3] = 1.1 * e2;
        objCab.x = -0.2 * e2;
        objCab.y = Math.sin(m.t * 0.8) * 0.55;
        colaVel = 1.5;
      } else if (est === 'tumbado') {
        const e2 = Math.min(1, (m.dur - m.tEstado) * 2, m.tEstado * 2);
        c.scale.y = 1 - 0.2 * e2;
        c.position.y = -0.03 * e2;
        for (let i = 0; i < 4; i++) patasObj[i] = (i < 2 ? -1.2 : 1.2) * e2;
        objCab.x = 0.12 * e2;
        objCab.y = Math.sin(m.t * 0.5) * 0.3;
        ojosCerrados = Math.sin(m.t * 0.6) > 0.7;
        colaVel = 1.2;
      } else if (est === 'estirarse') {
        c.rotation.x = 0.35 * sn;
        c.position.y = -0.03 * sn;
        patasObj[0] = patasObj[1] = -0.9 * sn;
        patasObj[2] = patasObj[3] = 0.25 * sn;
        objCab.x = -0.3 * sn;
        ojosCerrados = sn > 0.6;
        colaAmp = 0.05;
      } else if (est === 'bostezo') {
        objCab.x = -0.45 * sn;
        bocaAbierta = sn;
        ojosCerrados = sn > 0.45;
        if (m.tEstado > m.dur - dt * 2 && Math.random() < 0.5) this.eventos.particula('🥱', m);
      } else if (est === 'acicalarse') {
        const lado = m.ladoAcicalar || (m.ladoAcicalar = Math.random() < 0.5 ? -1 : 1);
        objCab.y = lado * 0.9;
        objCab.x = 0.5 + Math.sin(m.t * 14) * 0.12;
        c.rotation.x = -0.2;
        patasObj[2] = patasObj[3] = 0.9;
        patasObj[lado < 0 ? 0 : 1] = -0.7;
        ojosCerrados = true;
        if (m.tEstado <= 0) m.ladoAcicalar = 0;
      } else if (est === 'aletear') {
        alas = 1.4;
        alturaSalto = sn * (m.e.loro || m.e.dragon ? 0.28 : 0.1);
        objCab.x = -0.2;
      } else if (est === 'saltito') {
        alturaSalto = Math.max(0, Math.sin(k * Math.PI * 2)) * 0.22;
        c.rotation.y = Math.sin(k * Math.PI * 2) * 0.6;
        c.rotation.z = Math.sin(k * Math.PI * 4) * 0.2;
      } else {
        if (m.tMirar === undefined || (m.tMirar -= dt) <= 0) {
          m.tMirar = 1.2 + Math.random() * 2;
          m.mirarIdle = (Math.random() - 0.5) * 1.2;
        }
        objCab.y = m.mirarIdle || 0;
      }
      if (m.tEstado <= 0 && m.estado !== 'dormir') {
        const fin = m.alAcabar;
        m.alAcabar = null;
        if (fin) fin();
        if (m.tEstado <= 0 && m.estado !== 'saltar' && m.estado !== 'andar' && m.estado !== 'correr') this.decidir(m);
      }
    }

    if (m.objetivoAngulo !== undefined) {
      let da = m.objetivoAngulo - m.angulo;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      m.angulo += da * Math.min(1, dt * 8);
    }
    m.grupo.rotation.y = m.angulo;

    if (andando) {
      const correr = m.estado === 'correr';
      const f = (correr ? 20 : 13) * Math.max(0.4, (m.vel || 0) / Math.max(0.01, m.e.velocidad));
      m.fasePaso = (m.fasePaso || 0) + dt * f;
      const fp = m.fasePaso;
      p.patas.forEach((pata, i) => {
        pata.rotation.x = Math.sin(fp + (i % 2 === 0 ? 0 : Math.PI) + (i > 1 ? Math.PI : 0)) * (correr ? 0.8 : 0.55);
      });
      alturaSalto = m.e.salta ? Math.abs(Math.sin(fp * 0.6)) * 0.08 : Math.abs(Math.sin(fp)) * (correr ? 0.03 : 0.015);
      if (m.e.ave) c.rotation.z = Math.sin(fp) * (m.e.pinguino ? 0.2 : 0.12);
      else c.rotation.z = Math.sin(fp) * 0.03;
      if (m.e.pinguino && correr) {
        c.rotation.x = 1.25;
        c.position.y = 0;
        c.updateMatrixWorld(true);
        CAJA_DESLIZ.setFromObject(c);
        const suelo = m.grupo.getWorldPosition(POS_DESLIZ).y;
        const esc = m.grupo.getWorldScale(ESC_DESLIZ).y || 1;
        c.position.y = (suelo - CAJA_DESLIZ.min.y) / esc + 0.005;
        alturaSalto = 0;
      }
      objCab.x = Math.sin(fp * 2) * 0.05;
      colaVel = correr ? 16 : 9;
      colaAmp = correr ? 0.55 : 0.35;
      lengua = correr;
    } else {
      p.patas.forEach((pata, i) => {
        pata.rotation.x += (patasObj[i] - pata.rotation.x) * Math.min(1, dt * 8);
      });
      c.scale.y *= 1 + Math.sin(m.t * 2.5) * 0.015;
      if (m.aterriza > 0) {
        m.aterriza -= dt;
        const a = Math.sin(Math.max(0, m.aterriza) / 0.25 * Math.PI);
        c.scale.set(c.scale.x * (1 + a * 0.08), c.scale.y * (1 - a * 0.14), c.scale.z * (1 + a * 0.08));
      }
    }

    if (cab) {
      if (!m.e.tortuga || m.estado !== 'dormir') {
        cab.rotation.x += (objCab.x - cab.rotation.x) * Math.min(1, dt * 6);
        cab.rotation.y += (objCab.y - cab.rotation.y) * Math.min(1, dt * 4);
        cab.rotation.z += (objCab.z - cab.rotation.z) * Math.min(1, dt * 4);
      }
      if (m.e.tortuga) {
        const dentro = m.estado === 'dormir' ? 1 : 0;
        cab.position.z += ((dentro ? 0.13 : 0.22) - cab.position.z) * Math.min(1, dt * 3);
      }
    }
    if (p.cola) {
      p.cola.rotation.y = Math.sin(m.t * colaVel) * colaAmp;
      if (p.colaPunta) p.colaPunta.rotation.y = Math.sin(m.t * colaVel - 0.8) * colaAmp * 0.8;
    }
    if (p.orejas.length) {
      if (m.tOreja === undefined || (m.tOreja -= dt) <= 0) {
        m.tOreja = 1.5 + Math.random() * 4;
        m.orejaMueve = 0.25;
        m.orejaLado = Math.random() < 0.5 ? 0 : 1;
      }
      if (m.orejaMueve > 0) m.orejaMueve -= dt;
      p.orejas.forEach((o, i) => {
        if (o.userData.rx === undefined) o.userData.rx = o.rotation.x;
        const tic = m.orejaMueve > 0 && i === m.orejaLado ? Math.sin(m.orejaMueve * 40) * 0.35 : 0;
        const rebote = andando ? Math.sin((m.fasePaso || 0) * 2) * 0.12 : 0;
        o.rotation.x = o.userData.rx + tic + rebote + (m.estado === 'dormir' ? 0.3 : 0);
      });
    }
    if (p.propio && m.estado !== 'saltar') {
      c.rotation.set(0, 0, 0);
      c.position.set(0, 0, 0);
      c.scale.set(1, 1, 1);
      alturaSalto = 0;
      if (['jugar', 'vueltas', 'cola', 'truco', 'feliz', 'saludo'].includes(m.estado)) {
        m.angulo = anguloAntes;
        if (m.objetivoAngulo !== undefined && !m.objetivoMirar) m.objetivoAngulo = anguloAntes;
      }
    }
    if (p.mixer) {
      const est = m.estado;
      let clip = 'idle';
      if (andando) clip = est === 'correr' ? 'run' : 'walk';
      else if (est === 'comer' || est === 'olfatear' || est === 'rascar') clip = 'eat';
      else if (est === 'saludo') clip = 'gesture-positive';
      else if (est === 'feliz' || est === 'jugar' || est === 'vueltas' || est === 'cola' || est === 'truco' || est === 'saltito' || est === 'aletear') clip = 'dance';
      else if (est === 'dormir' || est === 'sofa' || est === 'tumbado') clip = 'static';
      if (est === 'saltar' || est === 'caca' || est === 'pis' || est === 'agacharse') clip = vuelo ? 'idle' : 'static';
      if (est === 'enfado' || (est === 'bufar' && !p.propio)) clip = 'gesture-negative';
      if (est === 'frotar' && !p.propio) clip = 'walk';
      if (est === 'sacudirse') clip = 'idle';
      if (p.propio) {
        if (est === 'dormir') clip = 'sleep';
        else if (est === 'sofa' || est === 'tumbado') clip = 'lie';
        else if (est === 'comer') clip = 'eat';
        else if (est === 'caca' || est === 'pis' || est === 'agacharse') clip = 'sit';
        else if (est === 'saludo') clip = 'wave';
        else if (est === 'feliz' || est === 'saltito') clip = 'jump';
        else if (est === 'vueltas' || est === 'cola') clip = 'jump';
        else if (est === 'jugar') clip = 'pounce';
        else if (est === 'truco') clip = 'belly';
        else if (est === 'rascar' || est === 'aranar') clip = 'scratch';
        else if (est === 'sacudirse' || est === 'acicalarse') clip = 'groom';
        else if (est === 'sentado' || est === 'bostezo' || est === 'mirarte' || est === 'asomarse') clip = 'sit';
        else if (est === 'estirarse') clip = 'stretch';
        else if (est === 'manotazo') clip = 'swat';
        else if (est === 'acechar' || est === 'bufar') clip = 'pounce';
        else if (est === 'frotar') clip = 'walk';
        else if (est === 'panza') clip = 'belly';
        else if (est === 'amasar') clip = 'knead';
        else if (est === 'pedir') clip = 'sit';
        else if (est === 'esconder') clip = 'lie';
        else if (est === 'mosca') clip = (m.t % 2.4) < 0.9 ? 'jump' : 'sit';
      }
      if (p.propio && clip === 'idle') {
        if (m.idleHasta === undefined || m.t > m.idleHasta) {
          const r = Math.random();
          m.idleVar = r < 0.3 ? 0 : r < 0.42 ? 1 : r < 0.52 ? 2 : r < 0.72 ? 3 : r < 0.86 ? 4 : r < 0.93 ? 5 : 6;
          const dur = { 5: 3.75, 6: 6 };
          m.idleHasta = m.t + (dur[m.idleVar] || (m.idleVar >= 3 ? 9 + Math.random() * 10 : 5 + Math.random() * 7));
        }
        clip = `idle${m.idleVar}`;
      }
      ponerClip(p, clip);
      const n = p.nodos || {};
      for (const k in n) n[k].obj.quaternion.copy(n[k].q0);
      const cuelloMix = p.propio && (p.huesos.neck2 || p.huesos.head);
      if (cuelloMix && p.cuelloBase) cuelloMix.quaternion.copy(p.cuelloBase);
      p.mixer.update(dt);
      if (cuelloMix) (p.cuelloBase || (p.cuelloBase = new THREE.Quaternion())).copy(cuelloMix.quaternion);
      if (p.propio && p.huesos.head) {
        const bebe = 1 - m.madurez();
        p.huesos.head.scale.copy(p.huesos.head.userData.s0 || (p.huesos.head.userData.s0 = p.huesos.head.scale.clone())).multiplyScalar(1 + bebe * 0.22);
        const tranquilo = ['quieto', 'sentado', 'mirar'].includes(est);
        let objetivo = 0;
        if (est === 'mirar' && typeof m.mirarA === 'number') objetivo = THREE.MathUtils.clamp(m.mirarA * 0.35, -0.55, 0.55);
        else if (tranquilo) {
          m.tMirada = (m.tMirada ?? 2 + Math.random() * 4) - dt;
          if (m.tMirada <= 0) {
            const mira = Math.random() < 0.55;
            m.miradaObj = mira ? (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.25) : 0;
            m.tMirada = mira ? 1.2 + Math.random() * 1.6 : 3 + Math.random() * 5;
          }
          objetivo = m.miradaObj || 0;
        } else m.miradaObj = 0;
        m.yawCab = THREE.MathUtils.clamp((m.yawCab || 0) + (objetivo - (m.yawCab || 0)) * Math.min(1, dt * 3), -0.6, 0.6);
        const cuello = p.huesos.neck2 || p.huesos.head;
        if (Math.abs(m.yawCab) > 0.002 && cuello.parent) {
          cuello.parent.updateWorldMatrix(true, false);
          const qp = cuello.parent.getWorldQuaternion(new THREE.Quaternion());
          const qw = qp.clone().multiply(cuello.quaternion);
          const giro = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), m.yawCab);
          cuello.quaternion.copy(qp.invert().multiply(giro).multiply(qw));
        }
        const cab = p.huesos.head;
        if (!p.ejeCab && (p.clip === 'walk' || p.clip === 'sit' || p.clip === 'idle0') && p.acciones[p.clip] && p.acciones[p.clip].getEffectiveWeight() > 0.99) {
          m.grupo.updateMatrixWorld(true);
          const qg = m.grupo.getWorldQuaternion(new THREE.Quaternion());
          p.ejeCab = new THREE.Vector3(0, 0, 1).applyQuaternion(qg).applyQuaternion(cab.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize();
        }
        const verCam = (m.mirarCamHasta || 0) > m.t && est !== 'dormir' && est !== 'andar' && est !== 'correr' && est !== 'saltar';
        m.pesoCam = (m.pesoCam || 0) + ((verCam ? 1 : 0) - (m.pesoCam || 0)) * Math.min(1, dt * 4);
        const camL = m.pesoCam > 0.01 && p.ejeCab && this.eventos.posCamara ? this.eventos.posCamara() : null;
        if (camL && cuello.parent && m.grupo.parent) {
          cuello.parent.updateWorldMatrix(true, true);
          const camW = m.grupo.parent.localToWorld(camL.clone());
          const hw = cab.getWorldPosition(new THREE.Vector3());
          const f = p.ejeCab.clone().applyQuaternion(cab.getWorldQuaternion(new THREE.Quaternion())).normalize();
          const t = camW.sub(hw).normalize();
          const q = new THREE.Quaternion().setFromUnitVectors(f, t);
          const ang = 2 * Math.acos(Math.min(1, Math.abs(q.w)));
          const peso = m.pesoCam * 0.85 * (ang > 1.1 ? 1.1 / ang : 1);
          q.slerpQuaternions(new THREE.Quaternion(), q, peso);
          const qp = cuello.parent.getWorldQuaternion(new THREE.Quaternion());
          const qw = qp.clone().multiply(cuello.quaternion);
          cuello.quaternion.copy(qp.invert().multiply(q).multiply(qw));
        }
      }
      if (alas) {
        const a = (0.35 + Math.sin(m.t * (vuelo ? 26 : 20)) * 0.55) * Math.min(1.2, alas);
        giroNodo(n['wing-left'], 'z', a);
        giroNodo(n['wing-right'], 'z', -a);
      }
      if (n.tail) {
        giroNodo(n.tail, 'y', Math.sin(m.t * colaVel) * colaAmp * 0.9);
        giroNodo(n.tail, 'x', -0.7 * colaArriba);
      }
      if (pataPis) giroNodo(n['leg-back-left'], 'z', 1.1 * pataPis);
    }
    if (p.boca) {
      const sy = 1 + bocaAbierta * 3;
      p.boca.scale.set(1 + bocaAbierta, sy, 1);
    }
    if (p.lengua) p.lengua.visible = lengua && m.estado !== 'dormir';
    p.alas.forEach((ala, i) => {
      const s = i === 0 ? -1 : 1;
      const base = m.e.dragon ? -s * 0.2 : -s * 0.1;
      ala.rotation.z = base + (alas ? s * Math.sin(m.t * 22) * 0.5 * alas : 0) + (andando && m.e.pinguino ? s * Math.sin((m.fasePaso || 0)) * 0.3 : 0);
    });
    const parpadeo = Math.sin(m.t * 0.9 + m.id.length) > 0.996;
    if (ojosCerrados || parpadeo) for (const o of p.ojos) o.scale.y = o.userData.sy * 0.12;
    if (m.estado === 'amasar') ojosCerrados = Math.sin(m.t * 0.9) > -0.5;
    if (p.propio) cerrarOjos(p, ojosCerrados || parpadeo || (m.estado === 'sofa' && Math.sin(m.t * 0.3 + m.id.length) > 0.2));
    const desfase = p.propio && m.e.desfase ? (m.e.desfase[p.clip] || 0) * m.crecimiento() * (m.e.alto || 0.42) / 0.42 : 0;
    m.desfaseY = (m.desfaseY || 0) + (desfase - (m.desfaseY || 0)) * Math.min(1, dt * 8);
    const yCama = m.estado === 'dormir' ? (m.alturaCama || 0) : 0;
    m.yCamaVis = m.yCamaVis === undefined ? yCama : m.yCamaVis + (yCama - m.yCamaVis) * Math.min(1, dt * 5);
    pos.y = alturaSalto + m.desfaseY + Math.max(m.alturaBase || 0, m.yCamaVis, m.estado === 'sofa' ? (m.alturaSofa || 0) : 0);
  }
}
