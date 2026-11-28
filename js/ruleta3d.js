import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const ORO = 0xf2c14e;
const ROSA = 0xe58f9e;

export class Ruleta3D {
  constructor(contenedor, lienzo, inicios, estaVisible) {
    this.contenedor = contenedor;
    this.estaVisible = estaVisible;
    this.ang = 0;
    this.golpeT = 0;
    this.activo = false;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.85;
    this.renderer.domElement.className = 'rueda-3d';
    contenedor.appendChild(this.renderer.domElement);

    const escena = new THREE.Scene();
    this.escena = escena;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    escena.environmentIntensity = 0.55;
    pmrem.dispose();

    this.camara = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    this.camara.position.set(0.35, 0.05, 5.6);
    this.camara.lookAt(0, 0.04, 0);

    escena.add(new THREE.AmbientLight(0xffffff, 0.25));
    const sol = new THREE.DirectionalLight(0xfff2e0, 1.2);
    sol.position.set(2.5, 3.5, 4);
    escena.add(sol);
    const relleno = new THREE.PointLight(0xffd6e0, 3, 8);
    relleno.position.set(-2, -0.5, 2.5);
    escena.add(relleno);

    const oro = new THREE.MeshStandardMaterial({ color: ORO, metalness: 0.85, roughness: 0.28 });
    const rosa = new THREE.MeshStandardMaterial({ color: ROSA, metalness: 0.1, roughness: 0.45 });
    const crema = new THREE.MeshStandardMaterial({ color: 0xe8c8a8, roughness: 0.6 });

    const conjunto = new THREE.Group();
    conjunto.rotation.set(-0.05, 0.14, 0);
    escena.add(conjunto);
    this.conjunto = conjunto;


    const textura = new THREE.CanvasTexture(lienzo);
    textura.colorSpace = THREE.SRGBColorSpace;
    textura.anisotropy = 8;
    textura.center.set(0.5, 0.5);
    this.textura = textura;
    const cara = new THREE.MeshStandardMaterial({ map: textura, roughness: 0.6, metalness: 0.0, envMapIntensity: 0.35 });

    const rueda = new THREE.Group();
    this.rueda = rueda;
    conjunto.add(rueda);
    const disco = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.14, 128, 1), [crema, cara, crema]);
    disco.rotation.x = Math.PI / 2;
    disco.rotation.y = Math.PI / 2;
    rueda.add(disco);
    for (const ini of inicios) {
      const a = Math.PI / 2 - ini * Math.PI * 2;
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 10), oro);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0.12);
      rueda.add(pin);
      const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), oro);
      cabeza.position.set(pin.position.x, pin.position.y, 0.19);
      rueda.add(cabeza);
    }
    const buje = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.12, 40), oro);
    buje.rotation.x = Math.PI / 2;
    buje.position.z = 0.12;
    rueda.add(buje);
    const tapa = new THREE.Mesh(new THREE.SphereGeometry(0.15, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), rosa);
    tapa.rotation.x = Math.PI / 2;
    tapa.position.z = 0.17;
    rueda.add(tapa);

    const aro = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.075, 18, 120), oro);
    conjunto.add(aro);
    const aroInt = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.03, 10, 120), rosa);
    aroInt.position.z = 0.06;
    conjunto.add(aroInt);

    this.bombillas = [];
    const nb = 24;
    for (let i = 0; i < nb; i++) {
      const a = (i / nb) * Math.PI * 2;
      const m = new THREE.MeshStandardMaterial({ color: 0xffcf6a, emissive: 0xffb300, emissiveIntensity: 1, roughness: 0.3 });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), m);
      b.position.set(Math.cos(a) * 1.06, Math.sin(a) * 1.06, 0.07);
      conjunto.add(b);
      this.bombillas.push(m);
    }

    const puntero = new THREE.Group();
    const flecha = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.34, 4), new THREE.MeshStandardMaterial({ color: 0xd94f6a, metalness: 0.2, roughness: 0.35 }));
    flecha.rotation.z = Math.PI;
    flecha.rotation.y = Math.PI / 4;
    flecha.scale.z = 0.5;
    flecha.position.y = -0.17;
    puntero.add(flecha);
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), oro);
    puntero.add(bola);
    puntero.position.set(0, 1.13, 0.2);
    conjunto.add(puntero);
    this.puntero = puntero;

    this.redimensionar();
    this.alRedimensionar = () => this.redimensionar();
    window.addEventListener('resize', this.alRedimensionar);
    this.dibujar = this.dibujar.bind(this);
  }

  redimensionar() {
    const w = this.contenedor.clientWidth || 300;
    const h = this.contenedor.clientHeight || w;
    this.renderer.setSize(w, h, false);
    this.camara.aspect = w / h;
    this.camara.updateProjectionMatrix();
  }

  actualizarTextura() {
    this.textura.needsUpdate = true;
  }

  angulo(a) {
    this.ang = a;
  }

  golpe() {
    this.golpeT = 1;
  }

  activar() {
    this.redimensionar();
    if (this.activo) return;
    this.activo = true;
    this.t0 = performance.now();
    requestAnimationFrame(this.dibujar);
  }

  dibujar(ahora) {
    if (!this.estaVisible()) {
      this.activo = false;
      return;
    }
    const t = (ahora - this.t0) / 1000;
    this.rueda.rotation.z = -this.ang;
    this.golpeT = Math.max(0, this.golpeT - 0.12);
    this.puntero.rotation.z = Math.sin(this.golpeT * Math.PI) * 0.45;
    const rapido = this.golpeT > 0 ? 9 : 3;
    this.bombillas.forEach((m, i) => {
      m.emissiveIntensity = 0.1 + 0.6 * (0.5 + 0.5 * Math.sin(t * rapido + i * Math.PI * 0.5));
    });
    this.conjunto.position.y = Math.sin(t * 1.3) * 0.015;
    this.renderer.render(this.escena, this.camara);
    requestAnimationFrame(this.dibujar);
  }
}
