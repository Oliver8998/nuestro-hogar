import * as THREE from 'three';

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra });
}

function esfera(sx, sy, sz, color, x, y, z) {
  const malla = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 18), m(color));
  malla.scale.set(sx, sy, sz);
  malla.position.set(x, y, z);
  return malla;
}

export const PERSONAJES = {
  lola: { piel: 0xf6d2b8, pelo: 0x7a4a2e, ropa: 0xf4b3be, delantal: 0x6cc08a, peinado: 'mono' },
  mateo: { piel: 0xe0b08f, pelo: 0x2f2a28, ropa: 0x9bb8d9, delantal: 0xffffff, peinado: 'corto', gafas: true },
  sol: { piel: 0xf3c9a6, pelo: 0xe0a83a, ropa: 0xb39ddb, delantal: 0xf2d06b, peinado: 'coletas' },
  mama: { piel: 0xf2cdb4, pelo: 0xb8b0a8, ropa: 0x8e6bbf, delantal: 0xe8dccb, peinado: 'mono', gafas: true },
  ramon: { piel: 0xf0c8a8, pelo: 0xdcd8d2, ropa: 0x8a6a4a, delantal: 0xd9c7a8, peinado: 'corto', gafas: true },
  amigos: { piel: 0xd9a27e, pelo: 0x3b2f26, ropa: 0x6cc08a, delantal: 0xf2d06b, peinado: 'corto' },
  casero: { piel: 0xeec3a0, pelo: 0x6b6460, ropa: 0x4f5a6b, delantal: 0xe6e1d6, peinado: 'corto', gafas: true },
  repartidor: { piel: 0xe3b48f, pelo: 0x3b2f26, ropa: 0xd8473a, delantal: 0xf2d06b, peinado: 'corto' }
};

function crearRobi() {
  const g = new THREE.Group();
  const metal = m(0xdfe8ee, { metalness: 0.3, roughness: 0.35 });
  const turquesa = m(0x5ac8b8, { roughness: 0.5 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.14, 24), turquesa);
  base.position.y = 0.07;
  g.add(base);
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.42, 24), metal);
  cuerpo.position.y = 0.35;
  g.add(cuerpo);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.02), m(0xf4b3be));
  panel.position.set(0, 0.36, 0.24);
  g.add(panel);
  for (const s of [-1, 1]) {
    const brazo = esfera(0.09, 0.26, 0.09, 0xdfe8ee, s * 0.28, 0.38, 0.02);
    brazo.rotation.z = s * 0.5;
    g.add(brazo);
    g.add(esfera(0.1, 0.1, 0.1, 0x5ac8b8, s * 0.36, 0.25, 0.06));
  }
  const cabeza = new THREE.Group();
  cabeza.position.y = 0.76;
  g.add(cabeza);
  const casco = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.38, 0.4), metal);
  cabeza.add(casco);
  const pantalla = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.26, 0.02), m(0x223a40, { roughness: 0.2 }));
  pantalla.position.z = 0.205;
  cabeza.add(pantalla);
  for (const s of [-1, 1]) {
    const ojo = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshBasicMaterial({ color: 0x7ff0d8 }));
    ojo.scale.set(1, 1.3, 0.3);
    ojo.position.set(s * 0.09, 0.02, 0.22);
    cabeza.add(ojo);
    const oreja = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 16), turquesa);
    oreja.rotation.z = Math.PI / 2;
    oreja.position.set(s * 0.27, 0, 0);
    cabeza.add(oreja);
  }
  const sonrisa = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 20, Math.PI), new THREE.MeshBasicMaterial({ color: 0x7ff0d8 }));
  sonrisa.rotation.z = Math.PI;
  sonrisa.position.set(0, -0.06, 0.215);
  cabeza.add(sonrisa);
  const antena = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), metal);
  antena.position.y = 0.26;
  cabeza.add(antena);
  const bola = esfera(0.07, 0.07, 0.07, 0xf4b3be, 0, 0.35, 0);
  cabeza.add(bola);
  g.userData.cabeza = cabeza;
  return g;
}

const KENNEY_PERSONAJE = { lola: 'character-female-b', mateo: 'character-male-d', sol: 'character-female-c', mama: 'character-female-d', ramon: 'character-male-b', amigos: 'character-male-f', casero: 'character-male-d', repartidor: 'character-male-f', robi: 'character-robot' };
const GLB = new Map();
const VIVOS = new Set();
let clonar = null;

export async function cargarPersonajesKenney() {
  const [{ GLTFLoader }, utils] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/utils/SkeletonUtils.js')]);
  clonar = utils.clone;
  const loader = new GLTFLoader();
  await Promise.all([...new Set(Object.values(KENNEY_PERSONAJE))].map(n => loader.loadAsync(`./assets/kenney/personajes/${n}.glb?v=1`).then(g => GLB.set(n, g)).catch(() => {})));
}

export function actualizarPersonajes(dt) {
  for (const v of VIVOS) {
    if (!v.obj.parent) {
      if (v.huerfano++ > 600) VIVOS.delete(v);
      continue;
    }
    v.huerfano = 0;
    v.mixer.update(dt);
  }
}

export function animarPersonaje(g, nombre) {
  const d = g.userData.kenney;
  if (!d || d.clip === nombre) return;
  const nueva = d.acciones[nombre] || d.acciones.idle;
  if (!nueva) return;
  const vieja = d.clip ? d.acciones[d.clip] : null;
  nueva.reset().play();
  if (vieja && vieja !== nueva) vieja.crossFadeTo(nueva, 0.25, false);
  d.clip = nombre;
}

function personajeKenney(id) {
  const g = clonar && GLB.get(KENNEY_PERSONAJE[id]);
  if (!g) return null;
  const grupo = new THREE.Group();
  const modelo = clonar(g.scene);
  modelo.scale.setScalar(1.15);
  modelo.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.frustumCulled = false;
      o.geometry.userData.compartida = true;
    }
  });
  grupo.add(modelo);
  const mixer = new THREE.AnimationMixer(modelo);
  const acciones = {};
  for (const clip of g.animations) acciones[clip.name] = mixer.clipAction(clip);
  grupo.userData.kenney = { mixer, acciones, clip: null };
  grupo.userData.cabeza = modelo.getObjectByName('head') || null;
  animarPersonaje(grupo, 'idle');
  acciones.idle && (acciones.idle.time = Math.random() * 2);
  mixer.update(0.01);
  VIVOS.add({ obj: grupo, mixer, huerfano: 0 });
  return grupo;
}

export function crearPersonaje(id) {
  if (KENNEY_PERSONAJE[id]) {
    const k = personajeKenney(id);
    if (k) return k;
  }
  if (id === 'robi') return crearRobi();
  const p = PERSONAJES[id];
  const g = new THREE.Group();

  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.5, 24), m(p.ropa));
  cuerpo.position.y = 0.25;
  g.add(cuerpo);
  const delantal = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.305, 0.36, 24, 1, true, -0.9, 1.8), m(p.delantal, { side: THREE.DoubleSide }));
  delantal.position.y = 0.2;
  g.add(delantal);

  for (const s of [-1, 1]) {
    const brazo = esfera(0.12, 0.28, 0.12, p.ropa, s * 0.25, 0.32, 0.02);
    brazo.rotation.z = s * 0.35;
    g.add(brazo);
    g.add(esfera(0.09, 0.09, 0.09, p.piel, s * 0.3, 0.19, 0.05));
  }

  const cabeza = new THREE.Group();
  cabeza.position.y = 0.78;
  g.add(cabeza);
  cabeza.add(esfera(0.56, 0.52, 0.52, p.piel, 0, 0, 0));
  cabeza.add(esfera(0.6, 0.38, 0.56, p.pelo, 0, 0.12, -0.03));
  const flequillo = esfera(0.5, 0.16, 0.2, p.pelo, 0, 0.17, 0.18);
  flequillo.rotation.x = -0.2;
  cabeza.add(flequillo);

  if (p.peinado === 'mono') cabeza.add(esfera(0.22, 0.22, 0.22, p.pelo, 0, 0.32, -0.08));
  if (p.peinado === 'coletas') {
    for (const s of [-1, 1]) cabeza.add(esfera(0.16, 0.26, 0.16, p.pelo, s * 0.3, -0.02, -0.06));
  }
  if (p.peinado !== 'corto') cabeza.add(esfera(0.58, 0.3, 0.4, p.pelo, 0, -0.04, -0.14));

  for (const s of [-1, 1]) {
    cabeza.add(esfera(0.07, 0.09, 0.04, 0x2b2320, s * 0.11, -0.02, 0.24));
    cabeza.add(esfera(0.025, 0.025, 0.01, 0xffffff, s * 0.11 + 0.015, 0.005, 0.26));
    const mejilla = esfera(0.09, 0.05, 0.02, 0xf29aa8, s * 0.17, -0.09, 0.22);
    mejilla.material.transparent = true;
    mejilla.material.opacity = 0.75;
    cabeza.add(mejilla);
    if (p.gafas) {
      const aro = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.012, 8, 24), m(0x3b2f26));
      aro.position.set(s * 0.11, -0.02, 0.26);
      cabeza.add(aro);
    }
  }
  if (p.gafas) {
    const puente = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.012, 0.012), m(0x3b2f26));
    puente.position.set(0, -0.01, 0.27);
    cabeza.add(puente);
  }

  const sonrisa = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20, Math.PI), m(0x8a3b3b));
  sonrisa.rotation.z = Math.PI;
  sonrisa.position.set(0, -0.11, 0.25);
  cabeza.add(sonrisa);

  g.userData.cabeza = cabeza;
  return g;
}
