import * as THREE from 'three';
import { crearRepisa } from './paloma.js';
import { modeloSuelto } from './modelos.js';

const TAM = 6;
const ALTO = 2.6;
const GROSOR = 0.15;
const ALTO_HUECO = 2.25;
const PARED_SUCIA = new THREE.Color(0xb3a78d);
const RESALTE_OK = new THREE.Color(0x3cd870);
const RESALTE_MAL = new THREE.Color(0xff4040);

function caja(w, h, d, color) {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness: 0.9 })
  );
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function mancha(radio, color, opacidad) {
  const m = new THREE.Mesh(
    new THREE.CircleGeometry(radio, 20),
    new THREE.MeshStandardMaterial({ color, transparent: true, opacity: opacidad, roughness: 1, depthWrite: false })
  );
  m.userData.opacidad = opacidad;
  return m;
}

function uvPlano(m, eje) {
  const pos = m.geometry.attributes.position;
  const uv = m.geometry.attributes.uv;
  for (let k = 0; k < pos.count; k++) {
    const x = pos.getX(k) + m.position.x;
    if (eje === 'xz') uv.setXY(k, x, -(pos.getZ(k) + m.position.z));
    else uv.setXY(k, x, pos.getY(k) + m.position.y);
  }
  uv.needsUpdate = true;
}

function zona(geo) {
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
}

function visibleArriba(o) {
  while (o) {
    if (!o.visible) return false;
    o = o.parent;
  }
  return true;
}

export function crearSala(escena) {
  const mitad = TAM / 2;
  const sala = new THREE.Group();
  escena.add(sala);
  const desperfectos = [];
  const animaciones = [];
  const suelo = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  function nuevoDesperfecto(def, objetos, alProgreso, alCompletar) {
    const d = { ...def, objetos, hecho: false, alProgreso, alCompletar };
    for (const obj of objetos) obj.traverse(o => { if (o.isMesh) o.userData.desperfecto = d; });
    desperfectos.push(d);
    return d;
  }

  function animar(duracion, alProgreso, alFin) {
    animaciones.push({ t: 0, duracion, alProgreso, alFin });
  }

  const base = caja(TAM + GROSOR * 2 + 0.2, 0.4, TAM + GROSOR * 2 + 0.2, 0xb9a48c);
  base.position.y = -0.3;
  sala.add(base);

  const tonos = [0x8a6a4a, 0x7d5f42, 0x93724f, 0x75583c];
  const tablas = [];
  for (let i = 0; i < 18; i++) {
    const tabla = caja(0.48, 0.1, TAM, tonos[i % tonos.length]);
    tabla.castShadow = false;
    tabla.position.set(-mitad + 0.25 + i * 0.5, -0.05, 0);
    tabla.visible = i < 12;
    uvPlano(tabla, 'xz');
    sala.add(tabla);
    tablas.push(tabla);
  }
  let anchoActual = TAM;
  let fondoActual = TAM;

  const paredes = [];
  const defs = [
    { x: 0, z: -mitad - GROSOR / 2, rot: 0, n: new THREE.Vector3(0, 0, -1) },
    { x: 0, z: mitad + GROSOR / 2, rot: Math.PI, n: new THREE.Vector3(0, 0, 1) },
    { x: -mitad - GROSOR / 2, z: 0, rot: Math.PI / 2, n: new THREE.Vector3(-1, 0, 0) },
    { x: mitad + GROSOR / 2, z: 0, rot: -Math.PI / 2, n: new THREE.Vector3(1, 0, 0) }
  ];


  defs.forEach((d, i) => {
    const grupo = new THREE.Group();
    grupo.position.set(d.x, 0, d.z);
    grupo.rotation.y = d.rot;
    const material = new THREE.MeshStandardMaterial({ color: PARED_SUCIA.getHex(), roughness: 0.9 });
    const piezas = [];
    const bajo = new THREE.Group();
    bajo.position.copy(grupo.position);
    bajo.rotation.y = d.rot;
    const tramo = (x0, x1, y0, y1, destino, lista) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, GROSOR), material);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0);
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.pared = i;
      uvPlano(m, 'xy');
      destino.add(m);
      if (lista) lista.push(m);
      return m;
    };

    const construirTramos = () => {
      for (const m of [...grupo.children, ...bajo.children]) {
        if (!m.userData.tramo) continue;
        m.parent.remove(m);
        m.geometry.dispose();
      }
      piezas.length = 0;
      const largo = i < 2 ? anchoActual : fondoActual;
      const marcar = m => { m.userData.tramo = true; return m; };
      const tapas = { alto: [], bajo: [] };
      for (const lado of [-1, 1]) {
        const x0 = lado < 0 ? -largo / 2 - GROSOR : largo / 2;
        tapas.alto.push(marcar(tramo(x0, x0 + GROSOR, -0.1, ALTO, grupo, piezas)));
        tapas.bajo.push(marcar(tramo(x0, x0 + GROSOR, -0.1, 0.14, bajo)));
      }
      grupo.userData.tapas = tapas;
      const c = grupo.userData.huecoX || 0;
      const h = Math.min(grupo.userData.hueco || 0, largo / 2 - 0.25 - Math.abs(c));
      if (h > 0.2) {
        if (c - h > -largo / 2 + 0.01) marcar(tramo(-largo / 2, c - h, -0.1, ALTO, grupo, piezas));
        if (c + h < largo / 2 - 0.01) marcar(tramo(c + h, largo / 2, -0.1, ALTO, grupo, piezas));
        marcar(tramo(c - h, c + h, ALTO_HUECO, ALTO, grupo, piezas));
        if (c - h > -largo / 2 + 0.01) marcar(tramo(-largo / 2, c - h, -0.1, 0.14, bajo));
        if (c + h < largo / 2 - 0.01) marcar(tramo(c + h, largo / 2, -0.1, 0.14, bajo));
      } else {
        marcar(tramo(-largo / 2, largo / 2, -0.1, ALTO, grupo, piezas));
        marcar(tramo(-largo / 2, largo / 2, -0.1, 0.14, bajo));
      }
      const iMuro = piezas.findIndex(m => !tapas.alto.includes(m));
      if (iMuro > 0) piezas.unshift(piezas.splice(iMuro, 1)[0]);
      if (grupo.userData.piezas) {
        grupo.userData.muro = piezas[0];
        grupo.userData.tapas = tapas;
      }
    };
    construirTramos();

    grupo.userData = { normal: d.n, muro: piezas[0], piezas, bajo, tapas: grupo.userData.tapas, pintura: null, requisito: null, desperfectos: [], construirTramos, rot: d.rot };
    sala.add(grupo);
    sala.add(bajo);
    paredes.push(grupo);
  });


  const cara = GROSOR / 2 + 0.006;

  const cucarachas = [];
  const cucas = nuevoDesperfecto(
    { id: 'cucarachas', descripcion: 'Hay cucarachas correteando por el suelo. ¡Qué asco!', mensaje: '¡Adiós, cucarachas!', nombre: 'Cucarachas', material: 'insecticida' },
    [],
    p => cucarachas.forEach(c => {
      c.grupo.scale.setScalar(Math.max(0.001, 1 - p));
      c.grupo.rotation.z = p * Math.PI;
    }),
    () => {
      cucarachas.forEach(c => sala.remove(c.grupo));
      cucarachas.length = 0;
    }
  );

  const matCuca = new THREE.MeshStandardMaterial({ color: 0x3a2414, roughness: 0.5 });
  for (let i = 0; i < 6; i++) {
    const grupo = new THREE.Group();
    const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), matCuca);
    cuerpo.scale.set(0.09, 0.05, 0.15);
    cuerpo.position.y = 0.025;
    cuerpo.castShadow = true;
    const toque = zona(new THREE.BoxGeometry(0.45, 0.25, 0.45));
    toque.position.y = 0.12;
    const modelo = modeloSuelto('sucio-cucaracha');
    grupo.add(modelo ?? cuerpo, toque);
    grupo.position.set((Math.random() * 2 - 1) * 1.5, 0, (Math.random() * 2 - 1) * 1.5);
    [cuerpo, toque].forEach(m => { m.userData.desperfecto = cucas; });
    if (modelo) modelo.traverse(m => { m.userData.desperfecto = cucas; });
    sala.add(grupo);
    cucarachas.push({ grupo, angulo: Math.random() * Math.PI * 2, velocidad: 0.5, pausa: 0 });
  }
  cucas.objetos = cucarachas.map(c => c.grupo);

  const manchaSuelo = mancha(0.45, 0x3d2c1d, 0.45);
  manchaSuelo.rotation.x = -Math.PI / 2;
  manchaSuelo.position.set(-0.8, 0.003, 0.9);
  sala.add(manchaSuelo);
  nuevoDesperfecto(
    { id: 'mancha', descripcion: 'Una mancha reseca en el suelo que no sale ni frotando.', mensaje: '¡Suelo limpio!', nombre: 'Mancha del suelo', material: 'limpiador' },
    [manchaSuelo],
    p => { manchaSuelo.material.opacity = manchaSuelo.userData.opacidad * (1 - p); },
    () => sala.remove(manchaSuelo)
  );

  const tablaRota = caja(0.48, 0.1, 1.2, 0x6a4e34);
  tablaRota.position.set(0.9, 0.03, 1.0);
  tablaRota.rotation.x = -0.12;
  sala.add(tablaRota);
  nuevoDesperfecto(
    { id: 'tabla', descripcion: 'Una tabla del suelo se ha levantado. ¡Cuidado, que alguien tropieza!', mensaje: '¡Tabla clavada!', nombre: 'Tabla levantada', material: 'clavos' },
    [tablaRota],
    p => {
      tablaRota.rotation.x = -0.12 * (1 - p);
      tablaRota.position.y = 0.03 - 0.08 * p + Math.sin(p * Math.PI * 5) * 0.02;
    },
    () => sala.remove(tablaRota)
  );

  const ventana = new THREE.Group();
  ventana.position.set(1, 1.5, cara);
  const colorMarco = 0x6b4f36;
  [
    [1.2, 0.08, 0.06, 0, 0.6],
    [1.2, 0.08, 0.06, 0, -0.6],
    [0.08, 1.28, 0.06, -0.6, 0],
    [0.08, 1.28, 0.06, 0.6, 0],
    [0.06, 1.2, 0.06, 0, 0]
  ].forEach(([w, h, d, x, y]) => {
    const p = caja(w, h, d, colorMarco);
    p.position.set(x, y, 0);
    ventana.add(p);
  });

  const matCristal = new THREE.MeshStandardMaterial({ color: 0xa9d4e8, emissive: 0x8fc3dd, emissiveIntensity: 0.4, transparent: true, opacity: 0.85 });
  const cristal = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 1.12), matCristal);
  cristal.position.set(-0.3, 0, 0.012);
  ventana.add(cristal);

  const polvoCanvas = document.createElement('canvas');
  polvoCanvas.width = polvoCanvas.height = 128;
  {
    const g = polvoCanvas.getContext('2d');
    for (let k = 0; k < 900; k++) {
      g.fillStyle = `rgba(${150 + Math.random() * 40},${135 + Math.random() * 30},${110 + Math.random() * 20},${0.15 + Math.random() * 0.35})`;
      const r = 1 + Math.random() * 3;
      g.beginPath();
      g.arc(Math.random() * 128, Math.random() * 128, r, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = 'rgba(120,105,85,.25)';
    g.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      g.beginPath();
      g.moveTo(Math.random() * 128, 0);
      g.lineTo(Math.random() * 128, 128);
      g.stroke();
    }
  }
  const texPolvo = new THREE.CanvasTexture(polvoCanvas);
  const polvoCristal = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 1.14), new THREE.MeshStandardMaterial({ map: texPolvo, transparent: true, opacity: 0, depthWrite: false, roughness: 1 }));
  polvoCristal.position.z = 0.022;
  polvoCristal.visible = false;
  ventana.add(polvoCristal);
  function ponerPolvoVentana(k) {
    const o = k * 0.85;
    polvoCristal.material.opacity = o;
    polvoCristal.visible = o > 0.03 && carton.parent !== ventana;
  }

  const grietasVentana = [];
  [[-0.35, 0.2, 0.5, 0.6], [-0.22, 0.05, 0.35, -0.9], [-0.4, -0.15, 0.3, 0.3]].forEach(([x, y, largo, ang]) => {
    const grieta = caja(largo, 0.012, 0.005, 0x2f3b40);
    grieta.castShadow = false;
    grieta.position.set(x, y, 0.0145 + grietasVentana.length * 0.0012);
    grieta.rotation.z = ang;
    ventana.add(grieta);
    grietasVentana.push(grieta);
  });

  const carton = caja(0.55, 1.1, 0.02, 0xb8875a);
  carton.position.set(0.3, 0, 0.024);
  carton.rotation.z = 0.04;
  ventana.add(carton);
  [0.7, -0.7].forEach(ang => {
    const cinta = caja(0.7, 0.06, 0.005, 0xe0c878);
    cinta.castShadow = false;
    cinta.position.set(0, 0, 0.015);
    cinta.rotation.z = ang;
    carton.add(cinta);
  });

  const repisaFuera = crearRepisa();
  repisaFuera.position.set(0, -0.64, -GROSOR / 2 - cara);
  ventana.add(repisaFuera);
  paredes[0].add(ventana);
  paredes[0].userData.desperfectos.push(nuevoDesperfecto(
    { id: 'ventana', descripcion: 'El cristal está roto y alguien lo tapó con un cartón.', mensaje: '¡Cristal nuevo!', nombre: 'Ventana rota', material: 'cristal', pared: 0 },
    [ventana],
    p => {
      carton.position.z = 0.024 + p * 0.25;
      carton.position.y = -p * 0.6;
      carton.rotation.z = 0.04 + p * 0.6;
    },
    () => {
      ventana.remove(carton);
      grietasVentana.forEach(g => ventana.remove(g));
      const nuevo = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 1.12), matCristal);
      nuevo.position.set(0.3, 0, 0.012);
      ventana.add(nuevo);
    }
  ));

  const grietas = [];
  [[-0.7, 1.9, 0.6, -0.7], [-0.4, 1.55, 0.4, 0.5], [-0.55, 1.2, 0.5, -0.4]].forEach(([x, y, largo, ang]) => {
    const grieta = caja(largo, 0.02, 0.005, 0x6a604e);
    grieta.castShadow = false;
    grieta.material.transparent = true;
    grieta.position.set(x, y, cara + grietas.length * 0.0015);
    grieta.rotation.z = ang;
    paredes[0].add(grieta);
    grietas.push(grieta);
  });
  const zonaGrietas = zona(new THREE.PlaneGeometry(0.8, 1.0));
  zonaGrietas.position.set(-0.55, 1.55, cara + 0.003);
  paredes[0].add(zonaGrietas);
  const desGrietas = nuevoDesperfecto(
    { id: 'grietas', descripcion: 'La pared está llena de grietas. Hay que taparlas antes de pintarla.', mensaje: '¡Grietas tapadas!', nombre: 'Grietas', material: 'masilla', pared: 0 },
    [zonaGrietas, ...grietas],
    p => grietas.forEach(g => { g.material.opacity = 1 - p; }),
    () => [zonaGrietas, ...grietas].forEach(o => paredes[0].remove(o))
  );
  paredes[0].userData.desperfectos.push(desGrietas);
  paredes[0].userData.requisito = desGrietas;

  const humedades = [];
  [[-0.9, 0.45, 0.5, 0.45], [-1.35, 0.3, 0.35, 0.35], [-0.5, 0.8, 0.3, 0.3], [-1.5, 2.1, 0.4, 0.3]].forEach(([x, y, r, o]) => {
    const m = mancha(r, 0x6e6b4c, o);
    m.position.set(x, y, cara + humedades.length * 0.002);
    m.renderOrder = 2 + humedades.length;
    paredes[2].add(m);
    humedades.push(m);
  });
  const desHumedad = nuevoDesperfecto(
    { id: 'humedad', descripcion: 'Manchas de humedad en la pared. Hay que tratarlas antes de pintar.', mensaje: '¡Adiós, humedad!', nombre: 'Humedad', material: 'antihumedad', pared: 2 },
    humedades,
    p => humedades.forEach(m => { m.material.opacity = m.userData.opacidad * (1 - p); }),
    () => humedades.forEach(m => paredes[2].remove(m))
  );
  paredes[2].userData.desperfectos.push(desHumedad);
  paredes[2].userData.requisito = desHumedad;

  const hemi = new THREE.HemisphereLight(0xfff4e6, 0x8a7560, 1.5);
  escena.add(hemi);

  const sol = new THREE.DirectionalLight(0xfff0dd, 1.7);
  sol.position.set(6, 10, 4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  sol.shadow.camera.left = -5;
  sol.shadow.camera.right = 5;
  sol.shadow.camera.top = 5;
  sol.shadow.camera.bottom = -5;
  sol.shadow.camera.near = 1;
  sol.shadow.camera.far = 25;
  sol.shadow.bias = -0.0005;
  sol.shadow.normalBias = 0.02;
  escena.add(sol);

  let exterior = null;
  let valla = null;
  function modoExterior(tipo) {
    exterior = tipo;
    colocarAscensor();
    if (valla) {
      sala.remove(valla);
      valla = null;
    }
    if (!tipo) return;
    valla = new THREE.Group();
    const terraza = tipo === 'terraza';
    const madera = new THREE.MeshStandardMaterial({ color: terraza ? 0x6a6f75 : 0xf2efe9, roughness: terraza ? 0.4 : 0.8, metalness: terraza ? 0.5 : 0 });
    const cristal = new THREE.MeshStandardMaterial({ color: 0xcfe8f2, transparent: true, opacity: 0.35, roughness: 0.1 });
    const lado = TAM / 2;
    const mx = anchoActual / 2;
    const mz = fondoActual / 2;
    const conAsc = ascActivo;
    for (const [x, z, ry, L, idx] of [[0, -mz, 0, anchoActual, 0], [-mx, 0, Math.PI / 2, fondoActual, 2], [mx, 0, Math.PI / 2, fondoActual, 3], [0, mz, 0, anchoActual, 1]]) {
      const tramo = new THREE.Group();
      tramo.position.set(x, 0, z);
      tramo.rotation.y = ry;
      tramo.userData.lado = idx;
      if (terraza) {
        const cortes = [];
        if (conAsc && idx === 2) {
          const c = -zPuerta();
          cortes.push([-L / 2, c - 0.55], [c + 0.55, L / 2]);
        } else cortes.push([-L / 2, L / 2]);
        for (const [a0, a1] of cortes) {
          const largo = a1 - a0;
          if (largo < 0.05) continue;
          const cx = (a0 + a1) / 2;
          const panel = new THREE.Mesh(new THREE.BoxGeometry(largo, 0.55, 0.02), cristal);
          panel.position.set(cx, 0.4, 0);
          const barandilla = new THREE.Mesh(new THREE.BoxGeometry(largo, 0.04, 0.06), madera);
          barandilla.position.set(cx, 0.7, 0);
          tramo.add(panel, barandilla);
          const n = Math.max(1, Math.round(largo / 1));
          for (let k = 0; k <= n; k++) {
            const poste = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.7, 0.04), madera);
            poste.position.set(a0 + k * largo / n, 0.35, 0);
            tramo.add(poste);
          }
        }
      } else {
        tramo.scale.x = L / TAM;
        const hueco = conAsc && idx === 2 ? -zPuerta() * TAM / L : null;
        const anchoHueco = 0.55 * TAM / L;
        for (let k = 0; k < 24; k++) {
          if (hueco !== null && Math.abs(-lado + 0.125 + k * 0.25 - hueco) < anchoHueco) continue;
          const tabla = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.03), madera);
          tabla.position.set(-lado + 0.125 + k * 0.25, 0.25, 0);
          const punta = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.08, 4), madera);
          punta.position.set(-lado + 0.125 + k * 0.25, 0.54, 0);
          punta.rotation.y = Math.PI / 4;
          tramo.add(tabla, punta);
        }
        const tramosT = hueco === null ? [[-lado, lado]] : [[-lado, hueco - anchoHueco], [hueco + anchoHueco, lado]];
        for (const y of [0.15, 0.38]) {
          for (const [a0, a1] of tramosT) {
            if (a1 - a0 < 0.05) continue;
            const travesano = new THREE.Mesh(new THREE.BoxGeometry(a1 - a0, 0.05, 0.03), madera);
            travesano.position.set((a0 + a1) / 2, y, -0.025);
            tramo.add(travesano);
          }
        }
      }
      tramo.traverse(o => { if (o.isMesh) o.castShadow = true; });
      valla.add(tramo);
    }
    sala.add(valla);
    for (const p of paredes) {
      p.visible = false;
      p.userData.bajo.visible = false;
    }
  }

  function actualizarParedes(direccion) {
    if (exterior) {
      if (valla) {
        valla.children.forEach(t => {
          const n = paredes[t.userData.lado].userData.normal;
          t.visible = n.x * direccion.x + n.z * direccion.z < 0.3;
          if (t.userData.lado === 2) verAscensorAlto(t.visible);
        });
      }
      return;
    }
    const orden = paredes.map((p, i) => ({ i, d: p.userData.normal.dot(direccion) - (p.visible ? 0.06 : 0) })).sort((a, b) => a.d - b.d);
    const ver = new Set([orden[0].i, orden[1].i]);
    paredes.forEach((p, i) => {
      p.visible = ver.has(i);
      p.userData.bajo.visible = !p.visible;
    });
    verAscensorAlto(paredes[2].visible);
    ajustarEsquinas();
    if (patio) {
      patio.userData.cristalera.visible = ver.has(3);
      patio.userData.cristalera.children.forEach(o => { if (o.material.transparent) o.visible = true; });
    }
  }

  function ladoTapa(i, k) {
    const p = paredes[i];
    const x = k === 0 ? -1 : 1;
    const r = p.userData.rot;
    return [Math.sign(Math.round(p.position.x * 100) / 100 + x * Math.cos(r)), Math.sign(Math.round(p.position.z * 100) / 100 - x * Math.sin(r))];
  }

  function ajustarEsquinas() {
    for (const a of [0, 1]) {
      for (const ka of [0, 1]) {
        const [sx] = ladoTapa(a, ka);
        const b = sx < 0 ? 2 : 3;
        const sz = Math.sign(paredes[a].position.z);
        const kb = [0, 1].find(k => ladoTapa(b, k)[1] === sz);
        const A = paredes[a].userData.tapas;
        const B = paredes[b].userData.tapas;
        if (!A || !B || kb === undefined) continue;
        A.alto[ka].visible = true;
        B.alto[kb].visible = !paredes[a].visible;
        A.bajo[ka].visible = !paredes[b].visible;
        B.bajo[kb].visible = false;
      }
    }
  }

  function objetivos() {
    const lista = [];
    for (const d of desperfectos) if (!d.hecho) lista.push(...d.objetos);
    for (const p of paredes) lista.push(...p.userData.piezas);
    return lista;
  }

  function identificar(objeto, material) {
    let o = objeto;
    while (o && !o.userData.desperfecto && o.userData.pared === undefined && !o.userData.def) o = o.parent;
    if (!o || o.userData.def) return null;
    if (o.userData.desperfecto) return { tipo: 'desperfecto', d: o.userData.desperfecto };
    const i = o.userData.pared;
    const encaja = paredes[i].userData.desperfectos.find(d => !d.hecho && d.material === material.id);
    if (encaja) return { tipo: 'desperfecto', d: encaja };
    return { tipo: 'pared', i };
  }

  function buscar(raycaster, material, ocluyentes) {
    const hits = raycaster.intersectObjects([...objetivos(), ...ocluyentes], true);
    for (const h of hits) {
      if (!visibleArriba(h.object)) continue;
      const obj = identificar(h.object, material);
      if (material.id !== 'insecticida') return obj;
      if (obj && obj.tipo === 'desperfecto' && obj.d === cucas) return obj;
      break;
    }
    if (material.id === 'insecticida' && !cucas.hecho) {
      const p = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(suelo, p) && Math.abs(p.x) < mitad && Math.abs(p.z) < mitad) {
        return { tipo: 'desperfecto', d: cucas };
      }
    }
    return null;
  }

  function tocar(raycaster, ocluyentes) {
    const hits = raycaster.intersectObjects([...objetivos(), ...ocluyentes], true);
    for (const h of hits) {
      if (!visibleArriba(h.object)) continue;
      let o = h.object;
      while (o && !o.userData.desperfecto && o.userData.pared === undefined && !o.userData.def) o = o.parent;
      if (!o || o.userData.def) return null;
      if (o.userData.desperfecto) return { tipo: 'desperfecto', d: o.userData.desperfecto };
      const i = o.userData.pared;
      return { tipo: 'pared', i, pintura: paredes[i].userData.pintura };
    }
    return null;
  }

  function puedeAplicar(material, obj) {
    if (obj.tipo === 'desperfecto') {
      if (obj.d.hecho) return { ok: false, motivo: 'Eso ya está arreglado' };
      if (obj.d.material !== material.id) return { ok: false, motivo: `Eso no sirve para: ${obj.d.nombre.toLowerCase()}` };
      return { ok: true };
    }
    const pared = paredes[obj.i].userData;
    if (!material.pinta) return { ok: false, motivo: 'Eso no sirve para la pared' };
    if (paredes[obj.i] && paredes[obj.i].userData.papel) return { ok: false, motivo: 'Tiene papel pintado. Quitadlo en Más → Reformas para pintar' };
    const req = pared.requisito;
    if (req && !req.hecho && conDesperfectos) {
      return { ok: false, motivo: req.id === 'grietas' ? 'Primero tapa las grietas con masilla' : 'Primero quita la humedad' };
    }
    if (pared.pintura === material.pinta) return { ok: false, motivo: 'Ya está de ese color' };
    return { ok: true };
  }

  function aplicar(material, obj) {
    if (obj.tipo === 'desperfecto') {
      const d = obj.d;
      d.hecho = true;
      animar(0.9, d.alProgreso, d.alCompletar);
      return;
    }
    const pared = paredes[obj.i].userData;
    const desde = pared.muro.material.color.clone();
    const hasta = new THREE.Color(material.pinta);
    pared.pintura = material.pinta;
    animar(0.9, p => pared.muro.material.color.lerpColors(desde, hasta, p), () => {});
  }

  let resaltados = [];
  function resaltar(obj, valido) {
    for (const mat of resaltados) {
      mat.emissive.copy(mat.userData.emisivaBase.color);
      mat.emissiveIntensity = mat.userData.emisivaBase.intensidad;
    }
    resaltados = [];
    if (!obj) return;
    const raices = obj.tipo === 'desperfecto' ? obj.d.objetos : [paredes[obj.i].userData.muro];
    for (const r of raices) {
      r.traverse(m => {
        if (!m.isMesh) return;
        const mat = m.material;
        if (!mat.emissive || mat.colorWrite === false || resaltados.includes(mat)) return;
        if (!mat.userData.emisivaBase) mat.userData.emisivaBase = { color: mat.emissive.clone(), intensidad: mat.emissiveIntensity };
        mat.emissive.copy(valido ? RESALTE_OK : RESALTE_MAL);
        mat.emissiveIntensity = 0.35;
        resaltados.push(mat);
      });
    }
  }

  function estado() {
    return {
      arreglos: desperfectos.filter(d => d.hecho).map(d => d.id),
      paredes: paredes.map(p => p.userData.pintura)
    };
  }

  function restaurar(datos) {
    for (const d of desperfectos) {
      if (!datos.arreglos.includes(d.id) || d.hecho) continue;
      d.hecho = true;
      d.alProgreso(1);
      d.alCompletar();
    }
    datos.paredes.forEach((hex, i) => {
      if (hex === null || hex === undefined) return;
      paredes[i].userData.pintura = hex;
      paredes[i].userData.muro.material.color.setHex(hex);
    });
  }

  function progreso() {
    const hechos = desperfectos.filter(d => d.hecho).length + paredesPintadas();
    return { hechos, total: desperfectos.length + paredes.length };
  }

  const ASC_W = 1.15;
  const ASC_D = 1.25;
  const MEDIO_HUECO = 0.47;
  const HOJA = 0.44;
  const ascensor = new THREE.Group();
  ascensor.name = 'ascensor';
  const ascAlto = new THREE.Group();
  ascensor.add(ascAlto);
  const ascBajo = new THREE.Group();
  const cabina = new THREE.Group();
  cabina.name = 'cabina';
  ascensor.add(cabina);
  const cabinaParedes = new THREE.Group();
  cabina.add(cabinaParedes);
  const ascBandas = [];
  const ascPuertas = [];
  let ascAbierto = 0;
  let ascObjetivo = 0;
  let ascActivo = false;
  {
    const metal = new THREE.MeshStandardMaterial({ color: 0xc3c8cf, metalness: 0.6, roughness: 0.3 });
    const marcoOsc = new THREE.MeshStandardMaterial({ color: 0x4f5660, metalness: 0.5, roughness: 0.4 });
    const dorado = new THREE.MeshStandardMaterial({ color: 0xd9b46a, metalness: 0.7, roughness: 0.3 });
    const madera = new THREE.MeshStandardMaterial({ color: 0xd8c3a0, roughness: 0.7, emissive: 0x4a3a26, emissiveIntensity: 0.35 });
    const vidrio = new THREE.MeshStandardMaterial({ color: 0xbfe0ee, transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.2, depthWrite: false });
    const vidrioTorre = new THREE.MeshStandardMaterial({ color: 0x9fc7d8, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.3, depthWrite: false, side: THREE.DoubleSide });
    const pieza = (w, h, d, mat, x, y, z, destino = ascAlto, sombra = false) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = sombra;
      m.receiveShadow = true;
      destino.add(m);
      return m;
    };
    const xi = -GROSOR;
    const xf = -GROSOR - ASC_D;
    const xm = (xi + xf) / 2;
    const ext = ASC_W / 2 + 0.1;
    const abajo = -9.3;
    const arriba = ALTO + 0.3;
    pieza(ASC_D + 0.14, 0.44, ASC_W + 0.28, new THREE.MeshStandardMaterial({ color: 0xb9a48c, roughness: 0.9 }), xm - 0.02, -0.223, 0, cabina, true);
    const alfombra = pieza(ASC_D - 0.24, 0.012, ASC_W - 0.24, new THREE.MeshStandardMaterial({ color: 0x9c3f45, roughness: 1 }), xm, 0.006, 0, cabina);
    alfombra.receiveShadow = true;
    pieza(0.04, ALTO - 0.002, ASC_W - 0.082, madera, xf + 0.021, ALTO / 2, 0, cabinaParedes);
    for (const sz of [-1, 1]) pieza(ASC_D, ALTO, 0.04, madera, xm, ALTO / 2, sz * (ASC_W / 2 - 0.02), cabinaParedes);
    pieza(ASC_D - 0.004, 0.034, ASC_W + 0.006, madera, xm, ALTO - 0.012, 0, cabinaParedes);
    const luz = pieza(ASC_D * 0.55, 0.015, ASC_W * 0.55, new THREE.MeshStandardMaterial({ color: 0xfff6da, emissive: 0xfff0c0, emissiveIntensity: 1 }), xm, ALTO - 0.035, 0, cabinaParedes);
    luz.receiveShadow = false;
    pieza(0.012, ALTO * 0.45, ASC_W * 0.7, new THREE.MeshStandardMaterial({ color: 0xdfe9ee, metalness: 0.8, roughness: 0.08 }), xf + 0.046, 1.35, 0, cabinaParedes);
    pieza(0.03, 0.04, ASC_W - 0.1, dorado, xf + 0.06, 0.95, 0, cabinaParedes);
    const panel = pieza(0.02, 0.36, 0.13, metal, xi - 0.06, 1.2, ASC_W / 2 - 0.045, cabinaParedes);
    panel.rotation.y = Math.PI / 2;
    for (let k = 0; k < 4; k++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.012, 12), new THREE.MeshStandardMaterial({ color: k === 1 ? 0xf2c84b : 0xf4f4f4, emissive: k === 1 ? 0xf2a83b : 0x000000, emissiveIntensity: 0.7 }));
      b.rotation.x = Math.PI / 2;
      b.position.set(0, 0.12 - k * 0.08, 0.012);
      panel.add(b);
    }
    const corte = -0.46;
    const tramo = (y0, y1, destino) => {
      for (const sx of [0, 1]) for (const sz of [-1, 1]) pieza(0.08, y1 - y0, 0.08, marcoOsc, (sx ? xf - 0.04 : xi - 0.04), (y0 + y1) / 2, sz * ext, destino);
      for (const sz of [-1, 1]) {
        const v = pieza(ASC_D + 0.04, y1 - y0, 0.012, vidrioTorre, xm - 0.02, (y0 + y1) / 2, sz * (ext + 0.01), destino);
        v.receiveShadow = false;
      }
      const vb = pieza(0.012, y1 - y0, ASC_W + 0.2, vidrioTorre, xf - 0.08, (y0 + y1) / 2, 0, destino);
      vb.receiveShadow = false;
      for (const sz of [-0.3, 0.3]) pieza(0.04, y1 - y0, 0.05, metal, xf + 0.08, (y0 + y1) / 2, sz, destino);
    };
    tramo(corte, arriba - 0.05, ascAlto);
    tramo(abajo, corte, ascBajo);
    for (const y of [corte, arriba - 0.04]) {
      for (const sz of [-1, 1]) pieza(ASC_D + 0.12, 0.08, 0.06, marcoOsc, xm - 0.02, y, sz * ext);
      pieza(0.06, 0.08, ASC_W + 0.26, marcoOsc, xf - 0.08, y, 0);
    }
    for (const y of [-9, -6, -3]) {
      const banda = new THREE.Group();
      banda.userData.y = y;
      for (const sz of [-1, 1]) pieza(ASC_D + 0.12, 0.08, 0.06, marcoOsc, xm - 0.02, y, sz * ext, banda);
      pieza(0.06, 0.08, ASC_W + 0.26, marcoOsc, xf - 0.08, y, 0, banda);
      ascBandas.push(banda);
      ascensor.add(banda);
    }
    ascensor.add(ascBajo);
    for (const sz of [-0.12, 0.12]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 6), marcoOsc);
      cable.position.set(xm, ALTO + 0.15, sz);
      ascAlto.add(cable);
    }
    pieza(ASC_D + 0.3, 0.12, ASC_W + 0.42, metal, xm - 0.02, arriba + 0.06, 0, ascAlto, true);
    pieza(ASC_D * 0.6, 0.32, ASC_W * 0.7, new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: 0.6 }), xm - 0.05, arriba + 0.28, 0, ascAlto, true);
    for (let k = 0; k < 4; k++) pieza(0.012, 0.04, ASC_W * 0.5, marcoOsc, xm - 0.05 - ASC_D * 0.3 - 0.006, arriba + 0.2 + k * 0.06, 0);
    const baliza = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshStandardMaterial({ color: 0xff8a4c, emissive: 0xff6a2c, emissiveIntensity: 0.8 }));
    baliza.position.set(xm - 0.05, arriba + 0.48, 0);
    ascAlto.add(baliza);
    const indicador = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.1, 0.34), new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xff7a3c, emissiveIntensity: 0.3 }));
    indicador.position.set(0.012, ALTO_HUECO + 0.16, 0);
    ascAlto.add(indicador);
    const flecha = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 3), new THREE.MeshStandardMaterial({ color: 0xffb37a, emissive: 0xff8a3c, emissiveIntensity: 0.9 }));
    flecha.position.set(0.024, ALTO_HUECO + 0.16, -0.1);
    flecha.rotation.z = -Math.PI / 2;
    flecha.rotation.x = Math.PI / 2;
    ascAlto.add(flecha);
    const marco = new THREE.MeshStandardMaterial({ color: 0x9aa1aa, metalness: 0.6, roughness: 0.3 });
    for (const sz of [-1, 1]) pieza(GROSOR + 0.05, ALTO_HUECO - 0.03, 0.06, marco, -GROSOR / 2, (ALTO_HUECO - 0.03) / 2, sz * (MEDIO_HUECO + 0.0));
    pieza(GROSOR + 0.05, 0.07, MEDIO_HUECO * 2 + 0.12, marco, -GROSOR / 2, ALTO_HUECO - 0.005, 0);
    for (const sz of [-1, 1]) {
      const hoja = new THREE.Group();
      const alto = ALTO_HUECO - 0.06;
      const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, alto, 0.05), metal);
      m1.position.set(0, alto / 2, -HOJA / 2 + 0.025);
      const m2 = m1.clone();
      m2.position.z = HOJA / 2 - 0.025;
      const m3 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, HOJA), metal);
      m3.position.set(0, 0.04, 0);
      const m4 = m3.clone();
      m4.position.y = alto - 0.04;
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.01, alto - 0.16, HOJA - 0.1), vidrio);
      v.position.set(0, alto / 2, 0);
      hoja.add(m1, m2, m3, m4, v);
      hoja.userData.sz = sz;
      hoja.position.set(-GROSOR / 2 - 0.015, 0.012, sz * HOJA / 2);
      ascAlto.add(hoja);
      ascPuertas.push(hoja);
    }
    const vetoPuerta = new THREE.Mesh(new THREE.PlaneGeometry(MEDIO_HUECO * 2 + 0.12, ALTO_HUECO + 0.06), new THREE.MeshBasicMaterial({ map: null, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    vetoPuerta.rotation.y = Math.PI / 2;
    vetoPuerta.position.set(0.02, (ALTO_HUECO + 0.06) / 2, 0);
    vetoPuerta.visible = false;
    vetoPuerta.raycast = () => {};
    vetoPuerta.renderOrder = 5;
    ascAlto.add(vetoPuerta);
    ascensor.userData.veto = vetoPuerta;
    const toquePuerta = new THREE.Mesh(new THREE.BoxGeometry(0.1, ALTO_HUECO, MEDIO_HUECO * 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
    toquePuerta.position.set(-GROSOR / 2, ALTO_HUECO / 2, 0);
    toquePuerta.userData.puertaAsc = true;
    ascensor.add(toquePuerta);
    for (const h of ascPuertas) h.traverse(o => { o.userData.puertaAsc = true; });
    ascensor.userData.toquePuerta = toquePuerta;
    ascensor.traverse(o => { o.userData.ascensor = true; });
    ascBajo.traverse(o => o.layers.set(2));
    for (const b of ascBandas) b.traverse(o => o.layers.set(2));
    ascensor.visible = false;
    sala.add(ascensor);
  }

  function verAscensorAlto(si) {
    ascAlto.visible = si;
    cabinaParedes.visible = si;
  }

  function zPuerta() {
    return -(fondoActual / 2 - 1.0);
  }

  function colocarAscensor() {
    const p = paredes[2];
    const quiere = ascActivo ? MEDIO_HUECO : 0;
    const c = quiere ? -zPuerta() : 0;
    if ((p.userData.hueco || 0) !== quiere || (p.userData.huecoX || 0) !== c) {
      p.userData.hueco = quiere;
      p.userData.huecoX = c;
      const pintura = p.userData.muro.material;
      p.userData.construirTramos();
      p.userData.muro.material = pintura;
      for (const m of p.userData.piezas) m.material = pintura;
      ajustarEsquinas();
    }
    ascensor.visible = !!quiere;
    ascensor.position.set(-anchoActual / 2, 0, zPuerta());
  }

  function fondoAscensor(planta) {
    const calle = -0.5 - 3 * Math.max(0, planta);
    const k = (-0.46 - calle) / (-0.46 + 9.3);
    ascBajo.visible = k > 0.02;
    ascBajo.scale.y = Math.max(0.001, k);
    ascBajo.position.y = -0.46 * (1 - ascBajo.scale.y);
    for (const b of ascBandas) b.visible = b.userData.y > calle + 0.1;
  }

  function ponerAscensor(si) {
    ascActivo = !!si;
    colocarAscensor();
  }

  function zonaPuerta() {
    if (!ascensor.visible) return null;
    return { pared: 2, x: paredes[2].userData.huecoX || 0, y: (ALTO_HUECO + 0.06) / 2, w: MEDIO_HUECO * 2 + 0.16, h: ALTO_HUECO + 0.1 };
  }

  function marcarPuerta(si, textura) {
    const v = ascensor.userData.veto;
    if (!v) return;
    if (textura && !v.material.map) {
      const t = textura.clone();
      t.needsUpdate = true;
      t.repeat.set(2, 4);
      v.material.map = t;
      v.material.needsUpdate = true;
    }
    v.visible = !!si && ascensor.visible;
  }

  function puertaAscensor(abrir) {
    ascObjetivo = abrir ? 1 : 0;
  }

  let colaAsc = Promise.resolve();
  let usosAsc = 0;
  let viajeAsc = null;
  const esperasAsc = [];
  function usarAscensor(fn) {
    usosAsc++;
    const p = colaAsc.then(() => fn()).catch(e => console.warn(e)).finally(() => { usosAsc--; });
    colaAsc = p;
    return p;
  }
  function ascensorLibre() {
    return usosAsc === 0;
  }
  function esperarAsc(seg) {
    return new Promise(res => esperasAsc.push({ t: seg, res }));
  }
  function puertasAsc(abrir) {
    ascObjetivo = abrir ? 1 : 0;
    if (!ascensor.visible) {
      ascAbierto = ascObjetivo;
      return Promise.resolve();
    }
    return esperarAsc(Math.abs(ascObjetivo - ascAbierto) / 1.6 + 0.05);
  }
  function moverCabina(y, seg = 1.7, pasajeros = []) {
    if (!ascensor.visible || seg <= 0) {
      cabina.position.y = y;
      cabina.visible = y > -2.8;
      for (const p of pasajeros) if (p) p.position.y = y;
      return Promise.resolve();
    }
    if (viajeAsc) viajeAsc.res();
    return new Promise(res => {
      viajeAsc = { desde: cabina.position.y, hasta: y, t: 0, seg, pasajeros, res };
      cabina.visible = true;
    });
  }
  function cabinaAqui() {
    return Math.abs(cabina.position.y) < 0.01;
  }

  function posAscensor(dentro) {
    return dentro ? new THREE.Vector3(-anchoActual / 2 + 0.55, 0, zPuerta()) : new THREE.Vector3(-anchoActual / 2 - GROSOR - ASC_D / 2 - 0.05, 0, zPuerta());
  }

  function actualizar(dt) {
    for (let i = esperasAsc.length - 1; i >= 0; i--) {
      esperasAsc[i].t -= dt;
      if (esperasAsc[i].t <= 0) esperasAsc.splice(i, 1)[0].res();
    }
    if (viajeAsc) {
      const v = viajeAsc;
      v.t += dt;
      const u = Math.min(1, v.t / v.seg);
      const e = u * u * (3 - 2 * u);
      cabina.position.y = v.desde + (v.hasta - v.desde) * e;
      for (const p of v.pasajeros) if (p) p.position.y = cabina.position.y;
      if (u >= 1) {
        viajeAsc = null;
        cabina.visible = cabina.position.y > -2.8;
        v.res();
      }
    }
    if (!ascensor.visible) ascAbierto = ascObjetivo;
    if (ascensor.visible) {
      ascAbierto += Math.sign(ascObjetivo - ascAbierto) * Math.min(Math.abs(ascObjetivo - ascAbierto), dt * 1.6);
      const e = ascAbierto * ascAbierto * (3 - 2 * ascAbierto);
      for (const h of ascPuertas) h.position.z = h.userData.sz * (HOJA / 2 + e * HOJA);
    }
    for (let i = animaciones.length - 1; i >= 0; i--) {
      const a = animaciones[i];
      a.t += dt;
      const p = Math.min(1, a.t / a.duracion);
      a.alProgreso(p);
      if (p >= 1) {
        animaciones.splice(i, 1);
        a.alFin();
      }
    }

    if (cucas.hecho || !conDesperfectos) return;
    for (const c of cucarachas) {
      if (c.pausa > 0) {
        c.pausa -= dt;
        continue;
      }
      if (Math.random() < 0.01) c.pausa = 0.5 + Math.random();
      c.angulo += (Math.random() - 0.5) * 4 * dt;
      const p = c.grupo.position;
      p.x += Math.sin(c.angulo) * c.velocidad * dt;
      p.z += Math.cos(c.angulo) * c.velocidad * dt;
      const lx = anchoActual / 2 - 0.2;
      const lz = fondoActual / 2 - 0.2;
      if (Math.abs(p.x) > lx || Math.abs(p.z) > lz) {
        p.x = THREE.MathUtils.clamp(p.x, -lx, lx);
        p.z = THREE.MathUtils.clamp(p.z, -lz, lz);
        c.angulo += Math.PI;
      }
      c.grupo.rotation.y = c.angulo;
    }
  }

  function pintarSuelo(colores) {
    tablas.forEach((t, i) => t.material.color.setHex((colores || tonos)[i % (colores || tonos).length]));
  }

  let conDesperfectos = true;
  function mostrarDesperfectos(si) {
    conDesperfectos = si;
    for (const d of desperfectos) {
      if (d.hecho) continue;
      for (const o of d.objetos) o.visible = si;
    }
    for (const c of cucarachas) c.grupo.visible = si && !cucas.hecho;
  }

  function completarTodo() {
    for (const d of desperfectos) {
      if (d.hecho) continue;
      d.hecho = true;
      d.alProgreso(1);
      d.alCompletar();
    }
    conDesperfectos = false;
  }

  let guardadoVisita = null;
  function modoVisita(si) {
    if (si) {
      if (guardadoVisita) return;
      guardadoVisita = [];
      const todos = new Set([carton, ...grietasVentana]);
      for (const d of desperfectos) for (const o of d.objetos) todos.add(o);
      for (const c of cucarachas) todos.add(c.grupo);
      for (const o of todos) {
        guardadoVisita.push([o, o.visible]);
        o.visible = false;
      }
      ventana.visible = true;
    } else if (guardadoVisita) {
      for (const [o, v] of guardadoVisita) o.visible = v;
      guardadoVisita = null;
    }
  }


  let patio = null;
  let patioTipo = null;
  let patioAncho = 0;
  function texturaPatio(tipo) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    if (tipo === 'terraza') {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        g.fillStyle = (i + j) % 2 ? '#c9b8a2' : '#bfae98';
        g.fillRect(i * 32, j * 32, 32, 32);
        g.fillStyle = 'rgba(0,0,0,.12)';
        g.fillRect(i * 32, j * 32, 32, 1.5);
        g.fillRect(i * 32, j * 32, 1.5, 32);
      }
    } else {
      g.fillStyle = '#78b257';
      g.fillRect(0, 0, 128, 128);
      for (let k = 0; k < 500; k++) {
        g.fillStyle = Math.random() < 0.5 ? 'rgba(40,90,30,.25)' : 'rgba(170,220,120,.25)';
        g.fillRect(Math.random() * 128, Math.random() * 128, 2, 4);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function ponerPatio(tipo, ancho, fondoP = fondoActual) {
    if (patio) {
      sala.remove(patio);
      patio.traverse(o => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      patio = null;
    }
    patioTipo = tipo;
    patioAncho = tipo ? ancho : 0;
    const huecoNuevo = tipo ? Math.min(fondoActual, fondoP) / 2 : 0;
    if ((paredes[3].userData.hueco || 0) !== huecoNuevo) {
      paredes[3].userData.hueco = huecoNuevo;
      paredes[3].userData.construirTramos();
    }
    if (!tipo) return;
    const mx = anchoActual / 2;
    const mz = Math.min(fondoActual, fondoP) / 2;
    const F = mz * 2;
    const E = ancho;
    patio = new THREE.Group();
    patio.name = 'patio';
    const losa = caja(E + 0.05, 0.26, F + 0.1, 0xb9a48c);
    losa.position.set(mx + (E + 0.05) / 2, -0.18, 0);
    patio.add(losa);
    const matMensula = new THREE.MeshStandardMaterial({ color: 0x6a6f75, roughness: 0.5, metalness: 0.4 });
    const fachada = mx + GROSOR + 0.1;
    const alcance = Math.min(E * 0.6, 1.6);
    for (const sz of [-1, 1]) {
      const x0 = fachada;
      const y0 = -1.1;
      const x1 = fachada + alcance;
      const y1 = -0.32;
      const largo = Math.hypot(x1 - x0, y1 - y0);
      const puntal = new THREE.Mesh(new THREE.BoxGeometry(largo, 0.07, 0.07), matMensula);
      puntal.position.set((x0 + x1) / 2, (y0 + y1) / 2, sz * (F / 2 - 0.12));
      puntal.rotation.z = Math.atan2(y1 - y0, x1 - x0);
      puntal.castShadow = true;
      const tirante = new THREE.Mesh(new THREE.BoxGeometry(alcance, 0.06, 0.07), matMensula);
      tirante.position.set(fachada + alcance / 2, -0.34, sz * (F / 2 - 0.12));
      const placa = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.9, 0.16), matMensula);
      placa.position.set(fachada + 0.015, -0.75, sz * (F / 2 - 0.12));
      patio.add(puntal, tirante, placa);
    }
    const tex = texturaPatio(tipo);
    tex.repeat.set(E / (tipo === 'terraza' ? 1 : 2), F / (tipo === 'terraza' ? 1 : 2));
    const suelo = new THREE.Mesh(new THREE.BoxGeometry(E, 0.1, F), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
    suelo.position.set(mx + E / 2, -0.05, 0);
    suelo.receiveShadow = true;
    patio.add(suelo);
    const terraza = tipo === 'terraza';
    const matValla = new THREE.MeshStandardMaterial({ color: terraza ? 0x6a6f75 : tipo === 'perro' ? 0xffffff : 0xb98a5e, roughness: terraza ? 0.4 : 0.85, metalness: terraza ? 0.5 : 0 });
    const matCristalV = new THREE.MeshStandardMaterial({ color: 0xcfe8f2, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false });
    const tramoValla = (x0, z0, x1, z1) => {
      const largo = Math.hypot(x1 - x0, z1 - z0);
      const g = new THREE.Group();
      g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
      g.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
      if (terraza) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(largo, 0.62, 0.02), matCristalV);
        panel.position.y = 0.42;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(largo + 0.04, 0.05, 0.07), matValla);
        bar.position.y = 0.76;
        g.add(panel, bar);
        for (let k = 0; k <= Math.round(largo / 1); k++) {
          const poste = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.78, 0.05), matValla);
          poste.position.set(-largo / 2 + k * largo / Math.max(1, Math.round(largo / 1)), 0.39, 0);
          g.add(poste);
        }
      } else {
        const n = Math.round(largo / 0.25);
        for (let k = 0; k < n; k++) {
          const tabla = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.03), matValla);
          tabla.position.set(-largo / 2 + 0.125 + k * 0.25, 0.27, 0);
          g.add(tabla);
        }
        for (const y of [0.16, 0.42]) {
          const trav = new THREE.Mesh(new THREE.BoxGeometry(largo, 0.05, 0.03), matValla);
          trav.position.set(0, y, -0.025);
          g.add(trav);
        }
      }
      g.traverse(o => { if (o.isMesh) o.castShadow = true; });
      const capa = new THREE.Mesh(new THREE.BoxGeometry(largo + 0.04, 0.05, terraza ? 0.11 : 0.06), matNieve);
      capa.position.y = terraza ? 0.81 : 0.57;
      capa.visible = false;
      g.add(capa);
      nieves.push(capa);
      patio.add(g);
    };
    const matNieve = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 1 });
    const nieves = [];
    tramoValla(mx + 0.05, -mz - 0.02, mx + E, -mz - 0.02);
    tramoValla(mx + E + 0.02, -mz, mx + E + 0.02, mz);
    tramoValla(mx + E, mz + 0.02, mx + 0.05, mz + 0.02);
    const mantoNieve = new THREE.Mesh(new THREE.PlaneGeometry(E - 0.1, F - 0.1), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 1, depthWrite: false }));
    mantoNieve.rotation.x = -Math.PI / 2;
    mantoNieve.position.set(mx + E / 2, 0.006, 0);
    mantoNieve.visible = false;
    nieves.push(mantoNieve);
    patio.add(mantoNieve);
    const charcos = [];
    const matCharco = new THREE.MeshStandardMaterial({ color: 0x9fc4e0, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.55, depthWrite: false });
    for (let k = 0; k < Math.max(2, Math.round(E * F / 4)); k++) {
      const c = new THREE.Mesh(new THREE.CircleGeometry(0.18 + Math.random() * 0.16, 20), matCharco);
      c.rotation.x = -Math.PI / 2;
      c.scale.set(1, 0.6 + Math.random() * 0.4, 1);
      c.position.set(mx + 0.3 + Math.random() * (E - 0.6), 0.004, (Math.random() - 0.5) * (F - 0.6));
      c.visible = false;
      charcos.push(c);
      patio.add(c);
    }
    patio.userData.nieves = nieves;
    patio.userData.charcos = charcos;
    const cristalera = new THREE.Group();
    cristalera.name = 'cristalera';
    const matMarco = new THREE.MeshStandardMaterial({ color: 0xf3eee4, roughness: 0.6 });
    const matVidrio = new THREE.MeshStandardMaterial({ color: 0xd8eef6, transparent: true, opacity: 0.22, roughness: 0.05, depthWrite: false });
    const h = Math.min(mz, fondoActual / 2 - 0.25);
    const paso = Math.min(0.75, h - 0.1);
    const xg = mx + GROSOR / 2;
    for (const [z0, z1] of [[-h, -paso], [paso, h]]) {
      const largo = z1 - z0;
      if (largo > 0.05) {
        const vidrio = new THREE.Mesh(new THREE.BoxGeometry(0.02, ALTO_HUECO, largo), matVidrio);
        vidrio.position.set(xg, ALTO_HUECO / 2, (z0 + z1) / 2);
        cristalera.add(vidrio);
      }
      for (const z of [z0, z1]) {
        const poste = new THREE.Mesh(new THREE.BoxGeometry(GROSOR + 0.02, ALTO_HUECO, 0.06), matMarco);
        poste.position.set(xg, ALTO_HUECO / 2, z);
        cristalera.add(poste);
      }
    }
    const dintel = new THREE.Mesh(new THREE.BoxGeometry(GROSOR + 0.02, 0.07, h * 2 + 0.06), matMarco);
    dintel.position.set(xg, ALTO_HUECO - 0.03, 0);
    const umbral = new THREE.Mesh(new THREE.BoxGeometry(GROSOR + 0.04, 0.03, h * 2), matMarco);
    umbral.position.set(xg, 0.015, 0);
    cristalera.add(dintel, umbral);
    cristalera.traverse(o => { if (o.isMesh && o.material === matMarco) o.castShadow = true; });
    patio.add(cristalera);
    patio.userData.cristalera = cristalera;
    sala.add(patio);
  }

  function ponerClimaPatio(clima) {
    if (!patio) return;
    const nieva = clima === 'nieve';
    const llueve = clima === 'lluvia';
    patio.userData.nieves.forEach(n => { n.visible = nieva; });
    patio.userData.charcos.forEach(c => { c.visible = llueve; });
  }

  function enHueco(pared, x, ancho = 0.6) {
    const h = paredes[pared] && paredes[pared].userData.hueco;
    return !!h && Math.abs(x - (paredes[pared].userData.huecoX || 0)) < h + ancho / 2;
  }

  function redimensionar(ancho, fondo = TAM) {
    if (ancho === anchoActual && fondo === fondoActual) return;
    anchoActual = ancho;
    fondoActual = fondo;
    const mx = ancho / 2;
    const mz = fondo / 2;
    for (const [i, sx] of [[2, -1], [3, 1]]) {
      paredes[i].position.x = sx * (mx + GROSOR / 2);
      paredes[i].userData.bajo.position.x = sx * (mx + GROSOR / 2);
    }
    for (const [i, sz] of [[0, -1], [1, 1]]) {
      paredes[i].position.z = sz * (mz + GROSOR / 2);
      paredes[i].userData.bajo.position.z = sz * (mz + GROSOR / 2);
    }
    for (const i of [0, 1, 2, 3]) {
      const p = paredes[i];
      const pintura = p.userData.muro.material;
      p.userData.construirTramos();
      p.userData.muro.material = pintura;
    }
    ajustarEsquinas();
    tablas.forEach((t, i) => {
      t.visible = i < Math.round(ancho / 0.5);
      t.position.x = -mx + 0.25 + i * 0.5;
      t.scale.z = fondo / TAM;
    });
    base.scale.x = (ancho + GROSOR * 2 + 0.2) / (TAM + GROSOR * 2 + 0.2);
    base.scale.z = (fondo + GROSOR * 2 + 0.2) / (TAM + GROSOR * 2 + 0.2);
    p2HuecoReset();
  }

  function p2HuecoReset() {
    colocarAscensor();
  }

  function largoPared(i) {
    return i < 2 ? anchoActual : fondoActual;
  }

  let ultimoDefecto = null;
  function pintarParedes(lista, defecto) {
    ultimoDefecto = defecto;
    paredes.forEach((p, i) => {
      const hex = lista ? lista[i] : null;
      p.userData.pintura = hex ?? null;
      p.userData.muro.material.color.setHex(p.userData.papel ? 0xffffff : hex ?? defecto ?? PARED_SUCIA.getHex());
    });
  }

  function paredesPintadas() {
    return paredes.filter(p => (p.userData.pintura !== null && p.userData.pintura !== undefined) || !!p.userData.papel).length;
  }

  function ponerPapel(tex) {
    paredes.forEach(p => {
      const mat = p.userData.muro.material;
      p.userData.papel = tex || null;
      mat.map = tex || null;
      mat.color.setHex(tex ? 0xffffff : p.userData.pintura ?? ultimoDefecto ?? PARED_SUCIA.getHex());
      mat.needsUpdate = true;
    });
  }

  function decorSuelo(colores, tex) {
    tablas.forEach((t, i) => {
      if (colores) t.material.color.setHex(colores[i % colores.length]);
      t.material.map = tex || null;
      t.material.needsUpdate = true;
    });
  }

  return { paredes, cara, ponerAscensor, fondoAscensor, puertaAscensor, posAscensor, ascensor, cabina, usarAscensor, ascensorLibre, esperarAsc, puertasAsc, moverCabina, cabinaAqui, ASC: { W: ASC_W, D: ASC_D, GROSOR }, zonaPuerta, marcarPuerta, redimensionar, ponerPatio, enHueco, ponerPolvoVentana, ponerClimaPatio, patio: () => (patioTipo ? { tipo: patioTipo, ancho: patioAncho } : null), largoPared, ancho: () => anchoActual, fondo: () => fondoActual, modoVisita, ponerPapel, paredesPintadas, decorSuelo, tablas, modoExterior, esExterior: () => exterior, pintarSuelo, mostrarDesperfectos, completarTodo, pintarParedes, conDesperfectos: () => conDesperfectos, ventana, ventanaRota: () => carton.parent === ventana, matCristal, hemi, sol, visibles: () => paredes.map(p => p.visible), actualizarParedes, actualizar, buscar, tocar, puedeAplicar, aplicar, resaltar, estado, restaurar, progreso };
}
