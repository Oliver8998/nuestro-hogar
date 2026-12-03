import * as THREE from 'three';
import { construirPiezas, liberar } from './modelos.js';
import { crearPersonaje } from './personajes.js';
import { crearModeloMascota } from './mascotas.js';
import { idioma } from './i18n.js';

function caja(w, h, d, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.8 }));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cartel(texto) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fffaf4';
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 112, 40);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#e58f9e';
  ctx.stroke();
  ctx.fillStyle = '#3b2f26';
  ctx.font = '900 58px Nunito, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(texto, 256, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
}

const TOP = 1.08;
const RISER = 0.3;
const HUECOS = [
  [-1.38, TOP + RISER, 0.12], [-0.46, TOP + RISER, 0.12], [0.46, TOP + RISER, 0.12], [1.38, TOP + RISER, 0.12],
  [-1.38, TOP, 0.62], [-0.46, TOP, 0.62], [0.46, TOP, 0.62], [1.38, TOP, 0.62]
];
const COLORES_PLATO = [0xf7c9d2, 0xcfe3f2, 0xd5efd9, 0xfbe7b5];

function encajar(grupo, ancho, alto) {
  const b = new THREE.Box3().setFromObject(grupo);
  const tam = b.getSize(new THREE.Vector3());
  const centro = b.getCenter(new THREE.Vector3());
  const s = Math.min(ancho / Math.max(tam.x, tam.z, 0.01), alto / Math.max(tam.y, 0.01), 3.2);
  grupo.scale.setScalar(s);
  grupo.position.set(-centro.x * s, -b.min.y * s, -centro.z * s);
}

export class EscenaTienda {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = null;
    this.activa = false;
    this.t = 0;
    this.tReaccion = 0;
    this.reaccion = null;
    this.huecos = [];
    this.firma = '';
    this.seleccion = -1;
    this.suelto = null;
    this.alTocarHueco = null;
    this.raycaster = new THREE.Raycaster();
  }

  iniciar() {
    if (this.renderer) return;
    const r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 0.9;
    this.renderer = r;

    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0xf7e4d4);
    this.escena = escena;
    this.camara = new THREE.PerspectiveCamera(32, 1, 0.1, 120);

    const pared = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshStandardMaterial({ color: 0xf6dccb, roughness: 1 }));
    pared.position.set(0, 4, -1.3);
    pared.receiveShadow = true;
    escena.add(pared);
    for (let i = -8; i <= 8; i++) {
      const raya = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 8), new THREE.MeshStandardMaterial({ color: 0xf9e7da, roughness: 1 }));
      raya.position.set(i, 4, -1.29);
      escena.add(raya);
    }
    escena.add(caja(16, 0.5, 0.06, 0xe8c4ae, 0, 0.25, -1.26));
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), new THREE.MeshStandardMaterial({ color: 0xe2c4a6, roughness: 1 }));
    suelo.rotation.x = -Math.PI / 2;
    suelo.receiveShadow = true;
    escena.add(suelo);

    const colores = [0xe58f9e, 0x7fa3c6, 0x6cc08a, 0xf2d06b, 0xb39ddb, 0xf2a03c];
    for (const [y, x0] of [[2.95, -2.3]]) {
      escena.add(caja(4.6, 0.06, 0.32, 0xc99b6e, x0 + 2.3, y, -1.12));
      for (let k = 0; k < 10; k++) {
        const h = 0.18 + (k % 3) * 0.06;
        const color = colores[(k + Math.round(y * 10)) % colores.length];
        const forma = k % 2 === 0
          ? caja(0.22, h, 0.2, color, x0 + 0.25 + k * 0.46, y + 0.03 + h / 2, -1.1)
          : new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, h, 14), new THREE.MeshStandardMaterial({ color }));
        if (k % 2 === 1) forma.position.set(x0 + 0.25 + k * 0.46, y + 0.03 + h / 2, -1.1);
        escena.add(forma);
      }
    }
    const letrero = cartel('Tienda de Pilar');
    letrero.position.set(1.05, 2.5, -1.25);
    letrero.scale.setScalar(0.72);
    escena.add(letrero);

    const lola = crearPersonaje('lola');
    lola.scale.setScalar(lola.userData.kenney ? 1.75 : 2.3);
    this.lolaY = 0;
    lola.position.set(-1.0, 0, -0.35);
    lola.rotation.y = 0.32;
    lola.traverse(o => { if (o.isMesh) o.castShadow = true; });
    escena.add(lola);
    this.lola = lola;

    const peana = new THREE.Group();
    const cuerpoPeana = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.46, 48), new THREE.MeshStandardMaterial({ color: 0xf4b3be, roughness: 0.75 }));
    cuerpoPeana.position.y = 0.23;
    const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.07, 48), new THREE.MeshStandardMaterial({ color: 0xfff3e6, roughness: 0.5 }));
    tapa.position.y = 0.495;
    const filo = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.022, 10, 64), new THREE.MeshStandardMaterial({ color: 0xd9b46a, metalness: 0.6, roughness: 0.3 }));
    filo.rotation.x = Math.PI / 2;
    filo.position.y = 0.53;
    const banda = new THREE.Mesh(new THREE.TorusGeometry(0.665, 0.018, 8, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }));
    banda.rotation.x = Math.PI / 2;
    banda.position.y = 0.1;
    for (const m of [cuerpoPeana, tapa, filo, banda]) { m.castShadow = true; m.receiveShadow = true; }
    peana.add(cuerpoPeana, tapa, filo, banda);
    peana.position.set(1.05, 0, 0.15);
    escena.add(peana);
    this.peana = peana;

    this.productos = new THREE.Group();
    this.productos.visible = false;
    escena.add(this.productos);

    const plato = new THREE.Group();
    this.plato = plato;
    escena.add(plato);
    const soporte = new THREE.Group();
    soporte.position.set(1.05, 0.535, 0.15);
    escena.add(soporte);
    this.soporte = soporte;

    const aro = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.025, 8, 40), new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.9 }));
    aro.visible = false;
    this.aro = aro;

    escena.add(new THREE.HemisphereLight(0xfff6ec, 0xd9b9a0, 1.5));
    const sol = new THREE.DirectionalLight(0xfff3e6, 1.7);
    sol.position.set(2.5, 7, 6);
    sol.castShadow = true;
    sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 24 });
    sol.shadow.bias = -0.0005;
    sol.shadow.normalBias = 0.02;
    escena.add(sol);
    const foco = new THREE.SpotLight(0xfff6ec, 0, 7, 0.35, 0.6);
    foco.position.set(0, 4.5, 3.2);
    escena.add(foco);
    escena.add(foco.target);
    this.foco = foco;

    this.canvas.addEventListener('pointerdown', e => { this.toque = { x: e.clientX, y: e.clientY }; });
    this.canvas.addEventListener('pointerup', e => {
      if (!this.toque || Math.hypot(e.clientX - this.toque.x, e.clientY - this.toque.y) > 10) return;
      const i = this.huecoEn(e.clientX, e.clientY);
      if (i >= 0 && this.alTocarHueco) this.alTocarHueco(i);
    });

    this.reloj = new THREE.Clock();
  }

  huecoEn(x, y) {
    if (!this.productos.visible || !this.huecos.length) return -1;
    const r = this.canvas.getBoundingClientRect();
    this.raycaster.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), this.camara);
    const hits = this.raycaster.intersectObjects(this.huecos.map(h => h.zona), false);
    return hits.length ? hits[0].object.userData.hueco : -1;
  }

  redimensionar() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    const aspecto = w / h;
    this.camara.aspect = aspecto;
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camara.fov / 2));
    const z = this.zona ? this.zona() : null;
    const arriba = z ? Math.max(0, z.arriba) : h * 0.08;
    const abajo = z ? Math.min(h, z.abajo) : h * 0.5;
    const alto = Math.max(120, abajo - arriba);
    const frac = alto / h;
    const ancho = 4.2;
    const visible = 3.05;
    const distancia = Math.max(ancho / 2 / (tan * aspecto), visible / 2 / (tan * frac));
    const centroY = 1.38;
    const ndc = 1 - 2 * ((arriba + abajo) / 2) / h;
    this.camara.position.set(0, centroY + distancia * 0.2, distancia);
    this.camara.lookAt(0, centroY + distancia * 0.2 - distancia * 0.2 - ndc * tan * distancia, 0);
    this.camara.updateProjectionMatrix();
    this.zonaFirma = `${Math.round(arriba)}-${Math.round(abajo)}-${w}-${h}`;
  }

  ponerMostrador(entradas) {
    this.iniciar();
    this.entradas = entradas;
  }

  modoMostrador() {
    this.iniciar();
  }

  limpiarSoporte() {
    if (!this.suelto) return;
    this.soporte.remove(this.suelto.env);
    liberar(this.suelto.env);
    this.suelto = null;
  }

  seleccionarHueco(i, color, encendido) {
    this.seleccion = i;
    const e = this.entradas && this.entradas[i];
    if (!e) return;
    if (e.mascota) this.mostrarMascota(e.mascota, e.vendida);
    else if (!e.vacio) this.mostrar(e.info, color, encendido);
  }

  mostrarMascota(especie, vendida) {
    this.iniciar();
    this.limpiarSoporte();
    const env = new THREE.Group();
    let partes = null;
    if (!vendida) {
      partes = crearModeloMascota(especie);
      const caja = new THREE.Group();
      caja.add(partes.raiz);
      env.add(caja);
      partes.raiz.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(partes.raiz);
      const tam = bb.getSize(new THREE.Vector3());
      const k = 0.85 / Math.max(tam.x, tam.y, tam.z, 0.01);
      caja.scale.setScalar(k);
      caja.position.y = -bb.min.y * k;
    } else {
      const nota = cartel(idioma() === 'en' ? 'Adopted!' : '¡Adoptado!');
      nota.scale.setScalar(0.6);
      nota.position.y = 0.4;
      env.add(nota);
    }
    env.traverse(o => { if (o.isMesh) o.castShadow = true; });
    this.soporte.add(env);
    this.suelto = { env, mallas: null, info: null, entrada: 0, partes };
    this.actual = this.suelto;
    env.scale.setScalar(0.01);
  }

  mostrar(info, color, encendido) {
    this.iniciar();
    this.limpiarSoporte();
    const { grupo, mallas } = construirPiezas(info.piezas, { id: info.id });
    const env = new THREE.Group();
    env.add(grupo);
    const plano = (info.ancho || 1) >= 3 || (info.fondo || 1) >= 3;
    encajar(grupo, plano ? 1.25 : 1.05, plano ? 0.95 : 1.2);
    env.traverse(o => { if (o.isMesh) o.castShadow = true; });
    this.soporte.add(env);
    this.suelto = { env, mallas, info, entrada: 0 };
    this.actual = this.suelto;
    env.scale.setScalar(0.01);
    this.ponerColor(color);
    this.ponerEncendido(encendido);
  }

  ponerColor(color) {
    const a = this.actual;
    if (!a || !a.mallas || !a.info || !a.info.colores || color === null || color === undefined) return;
    const tonos = a.info.colores.paleta[color % a.info.colores.paleta.length];
    a.info.colores.grupos.forEach((g, gi) => g.forEach(i => a.mallas[i] && a.mallas[i].material.color.setHex(tonos[gi])));
    if (a.encendido) this.ponerEncendido(true);
  }

  ponerColorHex(css) {
    const a = this.actual;
    if (!a || !a.mallas || !a.info || !a.info.colores) return;
    const c = new THREE.Color(css);
    a.info.colores.grupos.forEach((g, gi) => g.forEach(i => {
      if (!a.mallas[i]) return;
      const k = gi === 0 ? 1 : 0.8;
      a.mallas[i].material.color.copy(c).multiplyScalar(k);
    }));
  }

  ponerEncendido(encendido) {
    const a = this.actual;
    if (!a || !a.mallas || !a.info || !a.info.encendible) return;
    a.encendido = encendido;
    for (const i of a.info.encendible.piezas) {
      const mat = a.mallas[i] && a.mallas[i].material;
      if (!mat) continue;
      if (encendido) {
        mat.emissive.setHex(a.info.encendible.brillo ?? mat.color.getHex());
        mat.emissiveIntensity = 0.55;
      } else {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    }
  }

  colocarColores() {
    const el = this.colores;
    if (!el) return;
    const s = this.suelto;
    if (!s || el.classList.contains('oculto') || !el.childElementCount) return;
    if (!s.altoColores || s.entrada < 1) s.altoColores = new THREE.Box3().setFromObject(s.env).max.y;
    const v = new THREE.Vector3(this.soporte.position.x, Math.max(s.altoColores, 1) + 0.12, this.soporte.position.z);
    v.project(this.camara);
    const r = this.canvas.getBoundingClientRect();
    const x = (v.x + 1) / 2 * r.width + r.left;
    const y = (1 - v.y) / 2 * r.height + r.top;
    const ancho = el.offsetWidth || 150;
    el.style.left = `${Math.max(8, Math.min(window.innerWidth - ancho - 8, x - ancho / 2))}px`;
    el.style.top = `${Math.max(70, y - el.offsetHeight)}px`;
  }

  colocarBocadillo() {
    const b = this.bocadillo;
    if (!b || !this.lola) return;
    const cab = this.lola.userData.cabeza;
    const v = new THREE.Vector3();
    if (cab) cab.getWorldPosition(v);
    else this.lola.getWorldPosition(v);
    v.y += cab ? 0.62 : 1.9;
    v.project(this.camara);
    const r = this.canvas.getBoundingClientRect();
    const x = (v.x + 1) / 2 * r.width + r.left;
    const y = (1 - v.y) / 2 * r.height + r.top;
    const ancho = b.offsetWidth || 220;
    const izq = Math.max(8, Math.min(window.innerWidth - ancho - 8, x - ancho * 0.3));
    b.style.left = `${izq}px`;
    let arriba = Math.max(8, y - b.offsetHeight);
    const c = this.colores;
    if (c && !c.classList.contains('oculto') && c.childElementCount) {
      const rc = c.getBoundingClientRect();
      const solapa = izq < rc.right && izq + ancho > rc.left && arriba < rc.bottom && arriba + b.offsetHeight > rc.top;
      if (solapa) arriba = Math.max(8, rc.top - b.offsetHeight - 8);
    }
    b.style.top = `${arriba}px`;
    b.style.setProperty('--cola', `${Math.max(16, Math.min(ancho - 16, x - izq))}px`);
  }

  reaccionar(tipo) {
    this.reaccion = tipo;
    this.tReaccion = 0;
  }

  abrir() {
    this.iniciar();
    this.activa = true;
    this.redimensionar();
    this.reloj.getDelta();
    const bucle = () => {
      if (!this.activa) return;
      this.paso(Math.min(this.reloj.getDelta(), 0.1));
      requestAnimationFrame(bucle);
    };
    requestAnimationFrame(bucle);
  }

  cerrar() {
    this.activa = false;
  }

  paso(dt) {
    this.t += dt;
    const t = this.t;
    this.foco.intensity = 9;
    this.foco.target.position.copy(this.soporte.position);
    this.soporte.rotation.y += dt * 0.5;
    const s = this.suelto;
    if (s && s.entrada < 1) {
      s.entrada = Math.min(1, s.entrada + dt * 3.2);
      const e = s.entrada;
      s.env.scale.setScalar(Math.max(0.01, e * (1 + Math.sin(e * Math.PI) * 0.18)));
    }
    if (s && s.partes) {
      const p = s.partes;
      if (p.mixer) p.mixer.update(dt);
      s.env.position.y = Math.max(0, Math.sin(t * 3)) * 0.04;
    }
    this.colocarColores();
    this.colocarBocadillo();
    if (this.zona && this.renderer) {
      const z = this.zona();
      const w = this.canvas.clientWidth || window.innerWidth;
      const h = this.canvas.clientHeight || window.innerHeight;
      if (`${Math.round(z.arriba)}-${Math.round(z.abajo)}-${w}-${h}` !== this.zonaFirma) this.redimensionar();
    }
    const cabeza = this.lola.userData.cabeza;
    this.lola.position.y = this.lolaY;
    if (cabeza) {
      cabeza.rotation.z = Math.sin(t * 1.3) * 0.06;
      cabeza.rotation.y = Math.sin(t * 0.7) * 0.12;
    }
    if (this.reaccion) {
      this.tReaccion += dt;
      const k = this.tReaccion;
      if (this.reaccion === 'feliz') {
        this.lola.position.y = this.lolaY + Math.abs(Math.sin(k * 12)) * 0.12;
      } else if (cabeza) {
        cabeza.rotation.y = Math.sin(k * 22) * 0.3 * Math.max(0, 1 - k);
      }
      if (k > 0.8) this.reaccion = null;
    }
    this.renderer.render(this.escena, this.camara);
  }
}
