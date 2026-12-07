import { jugarDiana, jugarConsola, jugarPinball, jugarBillar, jugarFutbolin, jugarAjedrez, jugarBateria, jugarGuitarra } from './muebles4.js';
import { HUECO, PRUEBAS, borrarHueco } from './partida.js';
import { modoAmistad } from './amistad.js';
import * as THREE from 'three';
import { ponerMedidas } from './medidas.js';
import { CamaraIso } from './camara.js';
import { crearSala } from './sala.js';
import { GestorMuebles, CELDA, texturaVeto } from './muebles.js';
import { Controles } from './controles.js';
import { Inventario } from './inventario.js';
import { UI } from './ui.js';
import { Miniaturas } from './miniaturas.js';
import { GestorMascotas, ESPECIES, PERSONALIDADES, ACCESORIOS, activa, RAZAS, razaAlAzar } from './mascotas.js';
import { infoItem, precioVenta, RAREZAS } from './catalogo.js';
import { elegirSegmento, resolverPremio, COSTE_TIRADA, PIEZAS_PREMIO, ICONO_RULETA } from './ruleta.js';
import { sonido } from './sonido.js';
import { Entregas, MAX_PEDIDOS } from './entregas.js';
import { Paloma } from './paloma.js';
import { Viajes } from './viajes.js';
import { DEPOSITO_ROBOT, Suciedad, TIPOS as TIPOS_SUCIEDAD } from './suciedad.js';
import { HISTORIA, EVENTOS, puntuacion, nuevasDiarias, infoDiaria, textoPremio } from './misiones.js';
import { poolDe } from './ruleta.js';
import { Minijuegos } from './minijuegos.js';
import { cargarModelos } from './modelos.js';
import { cargarMascotasKenney, precargarPelajes } from './modeloMascota.js';
import { cargarPersonajesKenney, actualizarPersonajes } from './personajes.js';
import { Ambiente, temporada, estacion, NOMBRE_TEMPORADA } from './ambiente.js';
import { Mas, aplicarTamTexto } from './mas.js';
import { Juegos, JUEGOS, PARTIDAS_PREMIADAS } from './juegos.js';
import { Usos } from './usos.js';
import { Vida } from './vida.js';
import { Economia } from './economia.js';
import { Inicio } from './inicio.js';
import { Pareja2 } from './pareja2.js';
import { JUEGOS_DOS } from './juegos.js';
import { Sync } from './sync.js';
import { Pareja } from './pareja.js';
import { Casa2 } from './casa2.js';
import { Mascotas2, TRUCOS } from './mascotas2.js';
import { Social, SALONES_ANTIGUOS } from './social.js';
import { Sorpresas } from './sorpresas.js';
import { mostradorActual, periodoMostrador, msHastaCambio, textoCambio } from './mostrador.js';
import { Lofi } from './lofi.js';
import { PACKS_REALES, pagosDisponibles, preciosTienda, comprarPack, puedeVerAnuncio, verAnuncio, anunciosHoy } from './pagos.js';
import { esApp, iniciarApp, appLista } from './nativo.js';
import { Juntos } from './juntos.js';
import { Trabajos, TRABAJOS } from './trabajos.js';
import { activarTraduccion, idioma } from './i18n.js';
import { Guia } from './guia.js';
import * as avisos from './avisos.js';
import { Chat } from './chat.js';
import { Arcade } from './arcade.js';
import { Telefono } from './telefono.js';
import { Interacciones } from './interacciones.js';
import { ObjetosPared } from './paredObjs.js';
import { encarecer, paga } from './balance.js';
import { Encargos, CLIENTES } from './encargos.js';

let guia = null;
let juntos = null;
import { CASAS, COLECCIONES, LOGROS, EXTERIORES, OBRAS, calcularAcogedor, coleccionesCompletas } from './progreso.js';
import { Experiencia, NIVEL_OBJETO, XP_EVENTO, MULT_XP } from './experiencia.js';
import { abrirBano } from './bano.js';
import { Album } from './album.js';
import { Duo, JUEGOS_DUO } from './duo.js';
import { Sueno } from './sueno.js';
import { separar } from './choques.js';
import { Edificio } from './edificio.js';
import { anotarActividad, actividadNueva, marcarActividadVista, textoActividad, mostrarBienvenida, mostrarGuiaTarde } from './bienvenida.js';
import { Inmobiliaria, INV, NIVEL_INMOBILIARIA } from './inmobiliaria.js';
import { noticias as listaNoticias, multOferta, ofertaDe, siguienteNoticia, claveDia } from './noticias.js';
aplicarTamTexto();

activarTraduccion();
await Promise.all([cargarModelos(), cargarMascotasKenney(ESPECIES), cargarPersonajesKenney()]);

const CLAVE = 'hogar-estado';
const NOMBRES = ['Michi', 'Coco', 'Luna', 'Toby', 'Nube', 'Canela', 'Pipo', 'Kiwi', 'Lola', 'Bimba', 'Churro', 'Galleta', 'Mochi', 'Rufo', 'Trufa', 'Pelusa'];
const canvas = document.getElementById('escena');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.05;

const escena = new THREE.Scene();
const camaraIso = new CamaraIso(window.innerWidth / window.innerHeight);
const sala = crearSala(escena);
const telefono = new Telefono(escena, sala);
const gestor = new GestorMuebles(escena);
const ambiente = new Ambiente(sala, renderer);
const edificio = new Edificio(escena);
const luzCalida = new THREE.PointLight(0xffc27a, 0, 10, 1.3);
luzCalida.position.set(0, 2.1, 0);
escena.add(luzCalida);
const luzTecho = new THREE.PointLight(0xffd6a0, 0, 9, 1);
luzTecho.position.set(0, 2.35, 0);
escena.add(luzTecho);
const vineta = document.createElement('div');
vineta.id = 'vineta';
canvas.insertAdjacentElement('afterend', vineta);
function aplicarLuzMaqueta(a) {
  const k = (a && a.nocheK) || 0;
  luzCalida.intensity = edificio.maqueta ? 0.6 + k * 1.4 : 0;
  luzTecho.intensity = sala.esExterior() ? 0 : k * 4.2;
  luzTecho.distance = Math.max(sala.ancho(), sala.fondo()) * 2;
  vineta.classList.toggle('oculta', !edificio.maqueta);
  vineta.style.setProperty('--vk', String(0.12 + k * 0.08));
}
ambiente.alCalcular = a => {
  edificio.ponerNoche(a.nocheK || 0, a.fondoExterior);
  aplicarLuzMaqueta(a);
};
ambiente.calcular();
function tipoEdificio(ext, nivel) {
  if (ext) return ext.tipo;
  if (enPiso()) return null;
  return nivel >= 3 ? 'casa' : nivel === 2 ? 'atico' : null;
}
const inventario = new Inventario();
const miniaturas = new Miniaturas(160);

const estado = {
  monedas: 250,
  tickets: 0,
  dia: null,
  gratis: true,
  bienvenida: false,
  jardin: false,
  limpiadoraHasta: 0,
  diarias: null,
  historia: 0,
  evento: null,
  gemas: 15
};

let mascotaSel = null;
let controles = null;
let interacciones = null;
let paredObjs = null;
let experiencia = null;
let inmobiliaria = null;
let monedasVistas = null;
let encargos = null;
let mas = null;
let arrastre = null;
let tRefrescoMenu = 0;

const mascotas = new GestorMascotas(escena, gestor, {
  alAplastarBicho(pos) {
    const p = pantalla(new THREE.Vector3(pos.x, 0.05, pos.z));
    ui.particula('💥', p.x, p.y, 2);
    ui.avisoSuave('🪳 ¡Bicho fuera!');
  },
  particula(emoji, m, n = 1) {
    if (visitando || !m.grupo.visible) return;
    const p = pantalla(new THREE.Vector3(m.grupo.position.x, 0.75 * m.e.tam, m.grupo.position.z));
    ui.particula(emoji, p.x, p.y, n);
  },
  trastada(m, obj) {
    sonido.error();
    ui.aviso(`😼 ¡${m.nombre} ha tirado ${obj.userData.def.nombre.toLowerCase()}! Tocadlo para levantarlo`);
    if (['planta', 'cactus', 'cerezo'].includes(obj.userData.def.id) && suciedad.genera !== false) suciedad.anadir('barro', { x: obj.position.x + 0.25, z: obj.position.z + 0.1 });
    guardar();
  },
  aranazo(m, mueble) {
    usos.marcaGarras(mueble);
    sonido.error();
    ui.aviso(`😼 ¡${m.nombre} ha arañado ${mueble.userData.def.nombre.toLowerCase()}! Ahora vale menos. Compradle un rascador`);
    guardar();
  },
  guardar() { guardar(); },
  aviso(t) {
    if (!visitando) ui.avisoSuave(t);
  },
  posCamara() {
    const v = camaraIso.camara.getWorldPosition(new THREE.Vector3());
    return escena.worldToLocal ? escena.worldToLocal(v) : v;
  },
  sonido(tipo, m) {
    if (visitando || (m && m.grupo && !m.grupo.visible)) return;
    if (tipo === 'pop') sonido.pop();
    else if (tipo === 'miau') sonido.maullido(m ? 1.25 - 0.25 * m.madurez() : 1, 0.8 + Math.random() * 0.5);
    else if (tipo === 'ronroneo' || tipo === 'ronroneo-dormido') return;
    else if (tipo === 'cotorreo') {
      const base = m ? 1.35 - 0.25 * m.madurez() : 1.2;
      for (let k = 0; k < 7; k++) setTimeout(() => sonido.maullido(base * (1.15 + Math.random() * 0.2), 0.13), k * 110 + Math.random() * 30);
    }
    else if (tipo === 'discusion') {
      const t0 = m ? 1.2 - 0.25 * m.madurez() : 1;
      const pasos = [
        [0, () => sonido.ruido(0.9, { freq: 260, q: 4, volumen: 0.09, piso: true })],
        [0.5, () => sonido.maullido(t0 * 0.72, 1.1)],
        [1.5, () => sonido.ruido(0.5, { freq: 3200, q: 0.7, volumen: 0.07, piso: true })],
        [1.9, () => sonido.maullido(t0 * 0.9, 0.7)],
        [2.5, () => sonido.ruido(1.1, { freq: 240, q: 4, volumen: 0.1, piso: true })],
        [2.9, () => sonido.maullido(t0 * 0.66, 1.3)],
        [4.1, () => sonido.ruido(0.45, { freq: 3400, q: 0.7, volumen: 0.08, piso: true })]
      ];
      pasos.forEach(([t, f]) => setTimeout(f, t * 1000));
    }
    else if (tipo === 'aranar') [0, 0.35, 0.7, 1.05, 1.4, 1.75, 2.1].forEach((t, k) => setTimeout(() => sonido.ruido(0.16, { freq: 2400 + (k % 2) * 900, q: 1.2, volumen: 0.035, piso: true }), (0.35 + t) * 1000));
    else if (tipo === 'bufido') sonido.ruido(0.55, { freq: 3200, q: 0.7, volumen: 0.06, piso: true });
    else sonido.tic();
  }
});

const entregas = new Entregas(escena, {
  alClaxon() {
    sonido.ruido(1.4, { volumen: 0.035, freq: 520, q: 6 });
    setTimeout(() => sonido.ruido(1.2, { volumen: 0.03, freq: 560, q: 6 }), 1300);
  },
  alLlegar(p, silencioso) {
    if (document.hidden) avisos.avisoLocal('📦 ¡Ha llegado vuestro paquete!', 'El repartidor os lo ha dejado en la puerta del ascensor');
    sonido.pop();
    if (!silencioso) ui.aviso('📦 ¡El repartidor os ha dejado un paquete en la puerta del ascensor! Tocadlo para cogerlo antes de que alguien lo pise');
    else ui.avisoSuave('📦 Tenéis paquetes esperando en la puerta');
    guardar();
  },
  alSaludo(rep) {
    const p = pantalla(rep.position.clone().add(new THREE.Vector3(0, 1.3, 0)));
    ui.bocadillo('📦 ¡Su pedido!', p.x, p.y);
  }
});

const suciedad = new Suciedad(escena, {
  mascotas,
  gestor,
  eventos: {
    particula(emoji, pos, n = 2) {
      const p = pantalla(new THREE.Vector3(pos.x, (pos.y || 0) + 0.3, pos.z));
      ui.particula(emoji, p.x, p.y, n);
    },
    alRobotLleno() {
      sonido.tono(880, 0, 0.12, { tipo: 'square', volumen: 0.03 });
      sonido.tono(660, 0.15, 0.18, { tipo: 'square', volumen: 0.03 });
      ui.aviso('🤖 ¡El depósito del robot está lleno! Tocadlo para vaciarlo');
      guardar();
    },
    alLimpiado(d, quien) {
      if (quien === 'yo' || quien === 'expres') {
        registrar('limpiar');
        if (d.tipo === 'caca') registrar('limpiar-caca');
      }
      refrescarHud();
      guardar();
    },
    alNuevaSuciedad(tipo, m) {
      if (tipo === 'caca' && m) ui.avisoSuave(`💩 ${m.nombre} ha hecho caca en el suelo`);
      else if (tipo === 'pis' && m) ui.aviso(`💦 ${m.nombre} ha hecho pis en el suelo`);
      else if (tipo === 'bichos') ui.aviso('🐜 ¡Han entrado hormigas!');
      refrescarHud();
    },
    alLlegaLimpiadora() {
      sonido.pop();
      ui.aviso('🤖 Ha llegado Robi a limpiar');
    },
    alVisitaLimpiadora() {
      ui.aviso('✨ Robi ha dejado la casa reluciente');
      guardar();
    }
  }
});

const minijuegos = new Minijuegos(sonido);
minijuegos.fondo = () => {
  const t = sala.tablas.filter(x => x.visible);
  const m0 = t[0] && t[0].material;
  const suelo = m0 ? { id: m0.map ? m0.map.uuid : 'liso', img: m0.map ? m0.map.image : null, colores: t.slice(0, 8).map(x => x.material.color.getHex()) } : null;
  const p = sala.paredes[0] && sala.paredes[0].userData.muro && sala.paredes[0].userData.muro.material;
  const pared = p && !sala.esExterior() ? { id: p.map ? p.map.uuid : 'liso', img: p.map ? p.map.image : null, color: p.color.getHex() } : null;
  return { suelo, pared };
};

const RETO_ACTIVO = false;
const LOCALES = ['dia', 'bienvenida', 'juegosHoy', 'gratis', 'habActual', 'reforma', 'rachaPendiente'];
let sync = null;
let pareja = null;
let casa2 = null;
let mascotas2 = null;
let social = null;
let viajes = null;
let sorpresas = null;
let trabajos = null;
let visitando = false;
let guardarPendiente = false;
let remotoPendiente = null;
let visitaPrevia = null;
const lofi = new Lofi(sonido);

function habitacionViva() {
  return { muebles: gestor.serializar(), suciedad: suciedad.serializar().lista, paredes: sala.estado().paredes };
}

function enPiso() {
  return estado.habActual === INV;
}

function habDe(i) {
  if (i === INV) return estado.inversion ? estado.inversion.hab : null;
  return estado.habs ? estado.habs[i] : null;
}

function nombreVisible(i, e = estado) {
  if (e !== estado) return habsCasa(e)[i] || 'Salón';
  if (i === 0) return estado.nombreSalon || `${nombrePlanta(PLANTA_SALON)} planta`;
  return habsCasa()[i] || 'Salón';
}

function nombreHab(i) {
  if (i === INV) return estado.inversion ? `🔑 ${estado.inversion.calle}` : 'Piso';
  return nombreVisible(i);
}

function todasHabitaciones() {
  const habs = (estado.habs || []).slice();
  if (visitando) {
    const n = habsCasa().length;
    while (habs.length < n) habs.push({ muebles: [], suciedad: [], paredes: [null, null, null, null] });
    return habs;
  }
  if (enPiso()) {
    if (estado.inversion) estado.inversion.hab = habitacionViva();
  } else habs[estado.habActual || 0] = habitacionViva();
  const n = habsCasa().length;
  while (habs.length < n) habs.push({ muebles: [], suciedad: [], paredes: [null, null, null, null] });
  return habs;
}


function habsCasa(e = estado) {
  if (Array.isArray(e.npcHabs)) return e.npcHabs.slice();
  const n = (e.casa && e.casa.nivel) || 0;
  const lista = CASAS[n].habitaciones.filter(h => h !== 'Terraza');
  for (const nombre of [...(e.ampliaciones || []), ...(e.obras || []).map(id => OBRAS.find(o => o.id === id)).filter(o => o && !o.filas).map(o => o.nombre)]) {
    if (nombre && !lista.includes(nombre)) lista.push(nombre);
  }
  return lista;
}

function partesEdificio(e = estado) {
  const habs = habsCasa(e);
  const plantas = habs.filter((n, i) => i > 0 && n !== 'Azotea' && !EXTERIORES[n]).length;
  const jardin = OBRAS.find(o => o.id === 'jardin');
  return Math.min(3, plantas) + (habs.includes('Azotea') ? 1 : 0) + (jardin && obraHecha(jardin, e) ? 1 : 0);
}

function obraHecha(o, e = estado) {
  if (o.id === 'jardin') return !!e.azoteaJardin || e.patio === 'jardin';
  if (o.filas) return (e.salonFilas || 0) >= o.filas;
  if (o.patioFilas) return !!e.patio && (e.patioFilas || 0) >= o.patioFilas;
  if (o.exterior && RANGO_PATIO[o.id] !== undefined && e.patio && RANGO_PATIO[e.patio] >= RANGO_PATIO[o.id]) return true;
  const habs = habsCasa(e);
  return habs.includes(o.nombre) || (o.alias || []).some(a => habs.includes(a));
}

function tieneExterior() {
  const t = tipoPatio();
  if (t && t !== 'perro') return true;
  return habsCasa().some(h => EXTERIORES[h]);
}

const TAM_SALON = [[4, 4], [5, 4], [5, 5], [6, 6], [7, 7], [8, 8], [9, 9]];
const FILAS_ANTIGUAS = [3, 4, 4, 5, 5, 6, 6];

function migrarTam(e, tenia) {
  if (tenia === 2) return;
  e.salonFilas = FILAS_ANTIGUAS[Math.min(6, e.salonFilas || 0)];
  e.tamV = 2;
}

function tamHab(i = estado.habActual || 0, e = estado) {
  if (i === 0) return e.tamSalon || TAM_SALON[Math.min(TAM_SALON.length - 1, e.salonFilas || 0)];
  const nombre = habsCasa(e)[i];
  if (nombre && e.tamPlantasDim && e.tamPlantasDim[nombre]) return e.tamPlantasDim[nombre];
  const paso = e.tamPlantas && nombre ? e.tamPlantas[nombre] : undefined;
  return paso === undefined ? [6, 6] : TAM_PLANTA[Math.min(TAM_PLANTA.length - 1, paso)];
}

const PLANTA_SALON = 3;
const TECHO_EDIFICIO = 3;
const TAM_PLANTA = [[5, 5], [6, 6], [7, 7], [8, 8]];
const PRECIO_AMPLIAR_PLANTA = [2500, 4500, 7000];
const precioAmpliar = paso => Math.round(PRECIO_AMPLIAR_PLANTA[paso] * multOferta('ampliar') / 50) * 50;
const costeTirada = () => Math.round(COSTE_TIRADA * multOferta('ruleta') / 10) * 10;
const USOS_PLANTA = [
  ['Dormitorio', '🛏️'], ['Cocina', '🍳'], ['Baño', '🛁'], ['Estudio', '💻'], ['Sala de juegos', '🎮'], ['Gimnasio', '🏋️'],
  ['Biblioteca', '📚'], ['Cuarto de invitados', '🛋️'], ['Vestidor', '👗'], ['Taller', '🛠️'], ['Sala de cine', '🎬'], ['Invernadero', '🪴']
];
const ORDEN_PLANTAS = [2, 1, 0];
const PLANTA_AZOTEA = 4;
const PRECIO_AZOTEA = 9000;
const USOS_BAJO = [['Garaje', '🚗'], ['Tienda propia', '🏪']];

function iconoHab(nombre) {
  const u = [...USOS_PLANTA, ...USOS_BAJO].find(x => nombre && nombre.startsWith(x[0]));
  return u ? u[1] : nombre === 'Salón' ? '🛋️' : nombre === 'Azotea' ? '🌇' : '🏠';
}

function asegurarPlantas(e = estado) {
  if (!e.plantas) e.plantas = {};
  const habs = habsCasa(e);
  const usadas = new Set([PLANTA_SALON, ...Object.values(e.plantas)]);
  for (const [nombre, n] of Object.entries(e.plantas)) {
    if (n <= TECHO_EDIFICIO) continue;
    const libre = ORDEN_PLANTAS.find(k => !usadas.has(k));
    if (libre === undefined) continue;
    usadas.delete(n);
    e.plantas[nombre] = libre;
    usadas.add(libre);
  }
  for (const nombre of habs.slice(1)) {
    if (EXTERIORES[nombre] || e.plantas[nombre] !== undefined) continue;
    const libre = ORDEN_PLANTAS.find(n => !usadas.has(n));
    if (libre === undefined) break;
    e.plantas[nombre] = libre;
    usadas.add(libre);
  }
}

function plantaDe(i, e = estado) {
  if (i === INV) return PLANTA_SALON;
  if (i === 0) return PLANTA_SALON;
  const nombre = habsCasa(e)[i];
  if (nombre === 'Azotea') return PLANTA_AZOTEA;
  if (!nombre || EXTERIORES[nombre]) return PLANTA_SALON;
  const p = e.plantas ? e.plantas[nombre] : undefined;
  return p === undefined ? PLANTA_SALON : p;
}

function tienePlanta(i, e = estado) {
  if (i === 0) return true;
  const nombre = habsCasa(e)[i];
  if (nombre === 'Azotea') return true;
  return !!(nombre && !EXTERIORES[nombre] && e.plantas && e.plantas[nombre] !== undefined);
}

function estadoVisita() {
  return visitando && social && social.visita ? social.visita.datos.estado : null;
}

function nombrePlanta(n) {
  return n === 0 ? 'Bajo' : n === PLANTA_AZOTEA ? 'Azotea' : `${n}ª`;
}

function infoPlantas(e = estado) {
  const info = {};
  const habs = habsCasa(e);
  habs.forEach((h, i) => {
    if (EXTERIORES[h] && h !== 'Azotea') return;
    if (i !== 0 && h !== 'Azotea' && (!e.plantas || e.plantas[h] === undefined)) return;
    info[plantaDe(i, e)] = h === 'Azotea' ? '🌇 Azotea' : e === estado && i === 0 && !estado.nombreSalon ? `🏠 ${nombreVisible(0)}` : `${iconoHab(h)} ${nombrePlanta(plantaDe(i, e))} · ${nombreVisible(i, e)}`;
  });
  return info;
}

function mueblesPlantas(e = estado, actual = estado.habActual || 0) {
  const res = {};
  habsCasa(e).forEach((h, i) => {
    if (i === actual || EXTERIORES[h]) return;
    if (i !== 0 && (!e.plantas || e.plantas[h] === undefined)) return;
    const d = e === estado ? habDe(i) : e.habs && e.habs[i];
    res[plantaDe(i, e)] = ((d && d.muebles) || []).filter(m => m.x0 !== undefined).map(m => ({ id: m.id, x0: m.x0, z0: m.z0, rot: m.rot || 0, base: m.base || 0, color: m.color ?? null }));
  });
  return res;
}

let animarPlanta = false;

const TAM_PATIO = [[2, 2], [3, 3], [3, 4], [4, 5], [5, 6]];
const RANGO_PATIO = { perro: 0, terraza: 1, jardin: 2 };

function tipoPatio(e = estado) {
  return e.patio || null;
}

function patioActual() {
  if (visitando || enPiso() || (estado.habActual || 0) !== 0) return null;
  const t = tipoPatio();
  if (!t) return null;
  const [a, f] = TAM_PATIO[Math.min(TAM_PATIO.length - 1, estado.patioFilas || 0)];
  return { tipo: t, ancho: a, fondo: Math.min(f, tamHab()[1]) };
}

let anchoVisita = null;
function aplicarTam() {
  if (!visitando) asegurarPlantas();
  const [ancho, fondo] = visitando && anchoVisita ? anchoVisita : tamHab();
  const patio = patioActual();
  const E = patio ? patio.ancho : 0;
  ponerMedidas(ancho, fondo);
  sala.redimensionar(ancho, fondo);
  sala.ponerPatio(patio ? patio.tipo : null, E, patio ? patio.fondo : 0);
  sala.ponerAscensor(!enPiso());
  const eVis = estadoVisita();
  const pVis = eVis ? plantaDe(social.visita.hab || 0, eVis) : PLANTA_SALON;
  sala.fondoAscensor(visitando ? pVis : plantaDe(estado.habActual || 0));
  vetarAscensor();
  gestor.ajustarTam(ancho, fondo, E, patio ? patio.fondo : 0);
  try { suciedad.reubicarTelaranas(); } catch (e) {}
  camaraIso.ajustar(ancho, fondo, E, patio ? patio.fondo : 0);
  edificio.ponerPlanta(visitando ? pVis : plantaDe(estado.habActual || 0), visitando ? (eVis ? infoPlantas(eVis) : {}) : infoPlantas(), animarPlanta, visitando ? (eVis ? mueblesPlantas(eVis, social.visita.hab || 0) : {}) : enPiso() ? {} : mueblesPlantas());
  animarPlanta = false;
  edificio.construir(ancho, fondo, E);
  edificio.raiz.position.x = 0;
  suciedad.jardin = !!estado.jardin || !!estado.patio;
  entregas.desplazarZ(fondo / 2 - 3);
  if (casa2) casa2.tiras.forEach((t, i) => { t.scale.x = (sala.largoPared(i) + 0.2) / 6.2; });
  if (!visitando) setTimeout(reubicarPersonajes, 0);
}

function reubicarPersonajes() {
  if (visitando) return;
  if (vida && vida.reubicar) vida.reubicar();
  if (mascotas && mascotas.reubicar) mascotas.reubicar();
  try { suciedad.reubicarTelaranas(); } catch (e) {}
}

function sacarDelAscensor() {
  if (!gestor.vetadas || !gestor.vetadas.size || visitando || gestor.rejilla.visible || arrastre) return;
  const malos = gestor.muebles.filter(m => {
    const d = m.userData;
    if (!d.def || d.tmp) return false;
    const [w, dd] = gestor.medidas(d.def, d.rot);
    return gestor.vetado(d.x0, d.z0, w, dd);
  }).sort((a, b) => a.userData.base - b.userData.base);
  let movido = false;
  for (const m of malos) {
    const d = m.userData;
    const cands = [];
    for (let rot = 0; rot < 4; rot++) {
      const [w, dd] = gestor.medidas(d.def, rot);
      for (let x = -gestor.lx; x + w <= gestor.lx; x++) for (let z = -gestor.lz; z + dd <= gestor.lz; z++) cands.push({ x, z, rot, dist: Math.hypot(x - d.x0, z - d.z0) + (rot === d.rot ? 0 : 0.3) });
    }
    cands.sort((a, b) => a.dist - b.dist);
    for (const c of cands) {
      const a = gestor.apoyo(m, c.x, c.z, c.rot);
      if (!a.valido || a.base > 0.01) continue;
      gestor.colocar(m, c.x, c.z, c.rot, a.base);
      movido = true;
      break;
    }
  }
  if (movido) guardar();
}

function vetarAscensor() {
  if (!sala.ascensor || !sala.ascensor.visible) {
    gestor.ponerVetadas([]);
    return;
  }
  const zp = sala.posAscensor(true).z;
  const i0 = Math.round(-sala.ancho() / 2 / CELDA);
  const j0 = Math.floor((zp - 0.47) / CELDA);
  const j1 = Math.floor((zp + 0.469) / CELDA);
  const celdas = [];
  for (let i = i0; i < i0 + 2; i++) for (let j = j0; j <= j1; j++) celdas.push([i, j]);
  gestor.ponerVetadas(celdas);
}

function nivelXp() {
  return experiencia ? experiencia.nivel() : 1;
}

function puedeItem(d) {
  if (!d.nivel) return true;
  if (nivelXp() < (NIVEL_OBJETO[d.nivel] || 99)) return false;
  return !d.exterior || tieneExterior();
}

function sitioPrincipal() {
  return estado.nombreSalon ? `«${estado.nombreSalon}»` : `la ${nombrePlanta(PLANTA_SALON)} planta`;
}

function nivelCasa() {
  return (estado.casa && estado.casa.nivel) || 0;
}

function aplicarTipo() {
  modoAmistad(estado.tipo === 'amigos', idioma() === 'en');
}

function instantanea() {
  const e = {};
  for (const [k, v] of Object.entries(estado)) if (!LOCALES.includes(k)) e[k] = v;
  e.habs = todasHabitaciones();
  const casa = visitando && casaAntesVisita ? casaAntesVisita : null;
  return {
    estado: e,
    muebles: casa ? casa.muebles : gestor.serializar(),
    inventario: inventario.serializar(),
    sala: casa ? casa.sala : sala.estado(),
    mascotas: mascotas.serializar(),
    suciedad: casa ? casa.suciedad : suciedad.serializar(),
    pedidos: entregas.serializar()
  };
}

let casaAntesVisita = null;

const LISTAS_VECINOS = SALONES_ANTIGUOS;
function repararFugaVisita() {
  if (visitando || !estado.bienvenida) return false;
  const quitarDe = muebles => {
    const quitar = new Set();
    for (const lista of LISTAS_VECINOS) {
      const libres = muebles.filter(d => !quitar.has(d));
      const elegidos = [];
      for (const id of lista) {
        const c = libres.filter(d => d.id === id && !elegidos.includes(d));
        if (!c.length) break;
        elegidos.push(c[c.length - 1]);
      }
      if (elegidos.length === lista.length) elegidos.forEach(d => quitar.add(d));
    }
    return quitar;
  };
  let total = 0;
  const actual = enPiso() ? null : (estado.habActual || 0);
  const vivos = gestor.serializar();
  const quitarVivos = quitarDe(vivos);
  if (quitarVivos.size) {
    const uids = new Set([...quitarVivos].map(d => d.uid));
    for (const m of [...gestor.muebles]) {
      if (!uids.has(m.userData.uid) || gestor.tieneEncima(m)) continue;
      if (controles && controles.seleccionado === m) controles.seleccionar(null);
      gestor.quitar(m);
      total++;
    }
  }
  (estado.habs || []).forEach((h, i) => {
    if (!h || !Array.isArray(h.muebles) || i === actual) return;
    const q = quitarDe(h.muebles);
    if (!q.size) return;
    h.muebles = h.muebles.filter(d => !q.has(d));
    total += q.size;
  });
  if (estado.inversion && estado.inversion.hab && Array.isArray(estado.inversion.hab.muebles) && actual !== null) {
    const q = quitarDe(estado.inversion.hab.muebles);
    if (q.size) {
      estado.inversion.hab.muebles = estado.inversion.hab.muebles.filter(d => !q.has(d));
      total += q.size;
    }
  }
  if (!total) return false;
  estado.habs = todasHabitaciones();
  guardar();
  ui.avisoSuave(`🧹 Hemos quitado ${total} muebles de los vecinos que se habían colado en vuestra casa`);
  return true;
}
setTimeout(repararFugaVisita, 6000);
setInterval(repararFugaVisita, 20000);

function sincronizarMuebles(lista) {
  const porUid = new Map(gestor.muebles.map(m => [m.userData.uid, m]));
  const remotos = new Set(lista.map(d => d.uid));
  const cambiados = [];
  const ocupado = m => controles && controles.seleccionado === m && controles.modo !== 'nada';
  for (const m of [...gestor.muebles]) {
    if (remotos.has(m.userData.uid) || ocupado(m)) continue;
    if (controles && controles.seleccionado === m) controles.seleccionar(null);
    gestor.quitar(m);
    cambiados.push({ tipo: 'quitar', nombre: m.userData.def.nombre });
  }
  for (const d of [...lista].sort((a, b) => a.base - b.base)) {
    const m = porUid.get(d.uid);
    if (!m) {
      const n = gestor.anadir(d.id, d.x0, d.z0, d.rot, d);
      if (n) {
        n.userData.rebote = 0.8;
        cambiados.push({ tipo: 'poner', nombre: n.userData.def.nombre });
      }
      continue;
    }
    if (ocupado(m)) continue;
    const u = m.userData;
    if (u.x0 !== d.x0 || u.z0 !== d.z0 || u.rot !== d.rot || Math.abs(u.base - d.base) > 0.001) {
      gestor.colocar(m, d.x0, d.z0, d.rot, d.base);
      u.rebote = 0.6;
      cambiados.push({ tipo: 'mover', nombre: u.def.nombre });
    }
    if ((u.color ?? null) !== (d.color ?? null) || u.encendido !== d.encendido) {
      u.color = d.color;
      u.encendido = d.encendido;
      gestor.aplicarApariencia(m);
    }
    if (d.datos) u.datos = d.datos;
  }
  return cambiados;
}

let baseSync = null;
function basePara(d) {
  const est = {};
  for (const [k, v] of Object.entries(d.estado || {})) est[k] = JSON.stringify(v);
  return { monedas: d.estado.monedas || 0, tickets: d.estado.tickets || 0, inv: (d.inventario || []).map(i => ({ ...i })), est };
}

let presencia = { t: 0, act: '' };
let chat = null;
let tPresencia = 99;
let miActividad = '';

function actividadActual() {
  if (document.hidden) return 'fuera';
  if (enMenu()) return '🏠 En el menú';
  if (chat && chat.abierto()) return '💬 Chateando contigo';
  if (document.getElementById('arcade')) return '🕹️ Jugando a la máquina arcade';
  const j = document.getElementById('juego');
  if (j && j.classList.contains('abierto')) {
    const titulo = (j.querySelector('.jg-titulo') || {}).textContent || '';
    const clave = (juegos && juegos.claveRecord) || '';
    if (clave.startsWith('trab:')) return `💼 Trabajando: ${titulo}`;
    if (clave.startsWith('fav:')) return `🤝 Haciendo un encargo: ${titulo}`;
    return `🎮 Jugando: ${titulo}`;
  }
  if (document.querySelector('#minijuego.abierto:not(.oculto)')) return '🧹 Limpiando y arreglando la casa';
  if (document.querySelector('#intro-juego')) return '💼 Mirando un trabajo';
  if (visitando) return '🏘️ De visita en otra casa';
  const hoja = ui.hojaAbierta;
  if (hoja === 'tienda') return '🛒 En la tienda';
  if (hoja === 'refugio') return '🐾 En el refugio de animales';
  if (hoja === 'ruleta') return '🐾 En el zarpazo';
  if (hoja === 'misiones') return '📋 Mirando las misiones';
  if (hoja === 'hoja-gen' && ((document.getElementById('gen-titulo') || {}).textContent || '').includes('Ascensor')) return '🛗 En el ascensor';
  if (hoja === 'hoja-gen') return `📱 ${(document.getElementById('gen-titulo') || {}).textContent || 'En los menús'}`;
  if (!document.getElementById('barra').classList.contains('cerrado')) return '🛋️ Decorando';
  if (document.getElementById('dialogo').classList.contains('abierto')) return '💬 Leyendo un mensaje';
  const nh = habsCasa()[estado.habActual || 0];
  return estado.habActual === INV ? '🔑 En el piso de inversión' : `${iconoHab(nh)} En ${(estado.habActual || 0) === 0 ? sitioPrincipal() : nh ? nh.toLowerCase() : 'casa'}${tienePlanta(estado.habActual || 0) ? ` · ${nombrePlanta(plantaDe(estado.habActual || 0))}` : ''}`;
}

function revisarPresencia(dt) {
  if (!sync || !sync.activo) return;
  tPresencia += dt;
  if (tPresencia > 1) {
    const act = actividadActual();
    if (act !== miActividad || tPresencia > 9) {
      tPresencia = 0;
      miActividad = act;
      if (sync.enDirecto) sync.emitir('estoy', { act });
    }
  }
  pintarPresencia();
}

function pintarPresencia() {
  const el = document.getElementById('pill-pareja');
  if (!el) return;
  if (!sync || !sync.activo) { el.classList.add('oculto'); return; }
  const nombres = (estado.pareja && estado.pareja.nombres) || [];
  const nombre = nombres[1 - sync.yo] || 'Tu pareja';
  const conectada = presencia.act && presencia.act !== 'fuera' && Date.now() - presencia.t < 25000;
  const texto = conectada ? presencia.act : 'Sin conexión';
  const sinLeer = chat ? chat.noLeidos() : 0;
  const html = `<i class="${conectada ? 'on' : ''}"></i><span><b>${escaparHtml(nombre)}</b><small>${escaparHtml(texto)}</small></span><em class="pp-chat">💬${sinLeer ? `<u>${sinLeer}</u>` : ''}</em>`;
  if (el.dataset.html !== html) {
    el.dataset.html = html;
    el.innerHTML = html;
  }
  el.classList.remove('oculto');
}

function golpesVecino() {
  for (let k = 0; k < 3; k++) sonido.tono(70, k * 0.28, 0.18, { tipo: 'sine', hasta: 40, volumen: 0.3 });
  ui.aviso('🔨 ¡Pom, pom, pom! El vecino de abajo golpea el techo: ¡que son horas!');
}

const RUIDOS_ABAJO = {
  fiesta: { aviso: '🎶 ¡Los de abajo tienen fiesta! Se oye el bajo por todo el suelo', iconos: ['🎵', '🎶', '🔊'], dur: 11 },
  taladro: { aviso: '🔩 El vecino de abajo está taladrando… otra vez', iconos: ['🔩', '〰️', '💥'], dur: 7 },
  muebles: { aviso: '🪑 Los de abajo están arrastrando muebles', iconos: ['〰️', '💨', '🪑'], dur: 6 },
  martillo: { aviso: '🔨 ¡Toc, toc, toc! Los de abajo están colgando cuadros', iconos: ['🔨', '💥', '〰️'], dur: 5 }
};
let tRuidoAbajo = 240 + Math.random() * 300;
let ondasSuelo = [];

function plantaAbajoAjena() {
  if (visitando || enPiso() || sala.esExterior()) return false;
  const p = plantaDe(estado.habActual || 0);
  if (typeof p !== 'number' || p <= 0 || p === PLANTA_AZOTEA) return false;
  const nuestras = new Set([PLANTA_SALON, ...Object.values(estado.plantas || {})]);
  return !nuestras.has(p - 1);
}

function puntoSueloAlAzar() {
  const C = 0.5;
  const x0 = -gestor.lx * C + 0.3;
  const x1 = (gestor.lx + (gestor.ex || 0)) * C - 0.3;
  const z0 = -gestor.lz * C + 0.3;
  const z1 = gestor.lz * C - 0.3;
  return new THREE.Vector3(x0 + Math.random() * (x1 - x0), 0.02, z0 + Math.random() * (z1 - z0));
}

function ondaSuelo(pos, color = 0xffffff) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2;
  m.position.copy(pos);
  m.scale.setScalar(0.1);
  m.renderOrder = 5;
  m.raycast = () => {};
  escena.add(m);
  ondasSuelo.push({ m, t: 0 });
}

function actualizarOndasSuelo(dt) {
  if (!ondasSuelo.length) return;
  ondasSuelo = ondasSuelo.filter(o => {
    o.t += dt;
    const k = o.t / 1.1;
    o.m.scale.setScalar(0.1 + k * 0.9);
    o.m.material.opacity = 0.6 * Math.max(0, 1 - k);
    if (k < 1) return true;
    escena.remove(o.m);
    o.m.geometry.dispose();
    o.m.material.dispose();
    return false;
  });
}

function ruidoVecinoAbajo(tipo = null) {
  const tipos = Object.keys(RUIDOS_ABAJO);
  tipo = tipo || tipos[Math.floor(Math.random() * tipos.length)];
  const r = RUIDOS_ABAJO[tipo];
  ui.avisoSuave(r.aviso);
  const golpe = (t, fuerte = 1) => setTimeout(() => {
    if (visitando || enPiso()) return;
    const pos = puntoSueloAlAzar();
    ondaSuelo(pos, tipo === 'fiesta' ? 0xffd27a : 0xffffff);
    if (Math.random() < 0.55 * fuerte) {
      const p = pantalla(pos);
      ui.particula(r.iconos[Math.floor(Math.random() * r.iconos.length)], p.x, p.y, 1);
    }
  }, t * 1000);
  if (tipo === 'fiesta') {
    for (let t = 0; t < r.dur; t += 0.5) {
      sonido.tono(58, t, 0.22, { tipo: 'sine', hasta: 36, volumen: 0.32, piso: true });
      if (Math.floor(t * 2) % 4 === 2) sonido.ruido(0.12, { inicio: t, freq: 180, q: 2, volumen: 0.05, piso: true });
      if (Math.floor(t * 2) % 8 < 4) sonido.tono([110, 98, 82, 92][Math.floor(t) % 4], t + 0.25, 0.22, { tipo: 'triangle', volumen: 0.07, piso: true, filtro: 300 });
      golpe(t, 0.6);
    }
  } else if (tipo === 'taladro') {
    for (const [t0, d] of [[0, 1.6], [2.4, 2.2], [5.2, 1.4]]) {
      sonido.ruido(d, { inicio: t0, freq: 420, q: 6, volumen: 0.09, piso: true });
      for (let t = t0; t < t0 + d; t += 0.35) golpe(t, 0.5);
    }
  } else if (tipo === 'muebles') {
    for (const [t0, d] of [[0, 1.3], [1.8, 1.8], [4.2, 1.2]]) {
      sonido.ruido(d, { inicio: t0, freq: 260, q: 1.5, volumen: 0.1, piso: true, hasta: 140 });
      golpe(t0 + 0.2);
      golpe(t0 + d * 0.7);
    }
    sonido.tono(62, 5.6, 0.3, { tipo: 'sine', hasta: 34, volumen: 0.35, piso: true });
    golpe(5.6);
  } else {
    [0, 0.45, 0.9, 1.9, 2.3, 3.4, 3.75, 4.1].forEach(t => {
      sonido.tono(90, t, 0.12, { tipo: 'sine', hasta: 45, volumen: 0.33, piso: true });
      golpe(t);
    });
  }
  setTimeout(() => { if (!visitando && !enPiso()) mascotas.asustarDelSuelo(); }, 600);
}

function revisarRuidoAbajo(dt) {
  actualizarOndasSuelo(dt);
  tRuidoAbajo -= dt;
  if (tRuidoAbajo > 0) return;
  tRuidoAbajo = 30;
  if (!plantaAbajoAjena() || enMenu() || dialogoAbierto() || UI.ocupado() || ui.hojaAbierta || camaraIso.lejos || (guia && guia.activa())) return;
  tRuidoAbajo = 420 + Math.random() * 540;
  ruidoVecinoAbajo();
}

function fusionarLista(base = [], local = [], remota = [], clave) {
  const k = d => (d && d[clave]) || null;
  const b = new Map(base.filter(k).map(d => [k(d), JSON.stringify(d)]));
  const l = new Map(local.filter(k).map(d => [k(d), d]));
  const r = new Map(remota.filter(k).map(d => [k(d), d]));
  const res = [];
  for (const d of remota) {
    const id = k(d);
    if (!id) { res.push(d); continue; }
    const remCambio = b.get(id) !== JSON.stringify(d);
    if (b.has(id) && !l.has(id) && !remCambio) continue;
    const ld = l.get(id);
    if (ld && b.has(id) && JSON.stringify(ld) !== b.get(id) && !remCambio) res.push(ld);
    else res.push(d);
  }
  for (const d of local) {
    const id = k(d);
    if (id && !b.has(id) && !r.has(id)) res.push(d);
  }
  return res;
}

function fusionarHabs(base, local, remota) {
  const n = Math.max(base.length, local.length, remota.length);
  const res = [];
  for (let i = 0; i < n; i++) {
    const b = base[i] || {}, l = local[i], r = remota[i];
    if (!r) { res.push(l || b); continue; }
    if (!l) { res.push(r); continue; }
    const h = { ...r };
    for (const key of new Set([...Object.keys(l), ...Object.keys(r)])) {
      if (key === 'muebles') h.muebles = fusionarLista(b.muebles || [], l.muebles || [], r.muebles || [], 'uid');
      else if (key === 'suciedad') h.suciedad = fusionarLista(b.suciedad || [], l.suciedad || [], r.suciedad || [], 'id');
      else if (key === 'paredes' && Array.isArray(l.paredes) && Array.isArray(r.paredes)) {
        h.paredes = r.paredes.map((p, j) => (JSON.stringify(l.paredes[j]) !== JSON.stringify((b.paredes || [])[j]) && JSON.stringify(p) === JSON.stringify((b.paredes || [])[j]) ? l.paredes[j] : p));
      } else if (JSON.stringify(l[key]) !== JSON.stringify(b[key]) && JSON.stringify(r[key]) === JSON.stringify(b[key])) h[key] = l[key];
    }
    res.push(h);
  }
  return res;
}

function aplicarRemoto(datos, conflicto = false, inicial = false) {
  if (!datos || !datos.estado) return;
  if (visitando) {
    remotoPendiente = [datos, conflicto, inicial];
    return;
  }
  const nivelAntes = nivelCasa();
  const otroYo = sync && sync.activo ? 1 - sync.yo : null;
  const animoAntes = otroYo !== null && estado.animo && estado.animo[otroYo] ? estado.animo[otroYo].t : 0;
  const actividadAntes = (estado.actividad || []).length ? estado.actividad[estado.actividad.length - 1].t : 0;
  const visitaAntes = estado.visita ? `${estado.visita.quien}-${estado.visita.ev}` : null;
  const decorAntes = JSON.stringify(estado.decor || null);
  const preguntasLocal = estado.preguntas ? JSON.parse(JSON.stringify(estado.preguntas)) : null;
  const arcadeLocal = estado.arcade ? JSON.parse(JSON.stringify(estado.arcade)) : null;
  const nombresLocal = estado.pareja && Array.isArray(estado.pareja.nombres) ? [...estado.pareja.nombres] : null;
  const baseAntes = baseSync;
  const locales = conflicto && baseAntes ? { monedas: estado.monedas - baseAntes.monedas, tickets: (estado.tickets || 0) - baseAntes.tickets, inv: inventario.serializar() } : null;
  let habsFusionadas = false;
  if (conflicto && baseAntes && baseAntes.est && baseAntes.est.habs && Array.isArray(datos.estado.habs)) {
    try {
      const localHabs = todasHabitaciones();
      const localTxt = JSON.stringify(localHabs);
      const remotoTxt = JSON.stringify(datos.estado.habs);
      if (localTxt !== baseAntes.est.habs && remotoTxt !== baseAntes.est.habs && localTxt !== remotoTxt) {
        datos = { ...datos, estado: { ...datos.estado, habs: fusionarHabs(JSON.parse(baseAntes.est.habs), localHabs, datos.estado.habs) } };
        habsFusionadas = true;
      }
    } catch (e) {}
  }
  const mios = {};
  if (locales && baseAntes.est) {
    for (const [k, v] of Object.entries(estado)) {
      if (LOCALES.includes(k) || ['monedas', 'tickets'].includes(k)) continue;
      const local = JSON.stringify(v);
      if (local !== baseAntes.est[k] && JSON.stringify(datos.estado[k]) === baseAntes.est[k]) mios[k] = v;
    }
  }
  for (const [k, v] of Object.entries(datos.estado)) if (!LOCALES.includes(k)) estado[k] = v;
  Object.assign(estado, mios);
  if (preguntasLocal) {
    if (!estado.preguntas) estado.preguntas = {};
    for (const [dia, x] of Object.entries(preguntasLocal)) {
      const r = estado.preguntas[dia];
      if (!r) { estado.preguntas[dia] = x; continue; }
      if (!Array.isArray(r.r)) r.r = ['', ''];
      if (x.q && r.q !== x.q) {
        const norma = t => String(t || '').toLowerCase().normalize('NFD').replace(/[^a-zñ0-9]/g, '');
        const repetida = q => Object.entries(estado.preguntas).some(([f, y]) => f !== dia && y && norma(y.q) === norma(q));
        const nr = r.r.filter(Boolean).length;
        const nx = (x.r || []).filter(Boolean).length;
        if (nx > nr || (nx === nr && repetida(r.q) && !repetida(x.q))) estado.preguntas[dia] = x;
        continue;
      }
      for (const i of [0, 1]) if (!r.r[i] && x.r && x.r[i]) r.r[i] = x.r[i];
    }
  }
  if (arcadeLocal) {
    const a = estado.arcade || (estado.arcade = { top: [], mejor: {} });
    const vistos = new Set((a.top || []).map(x => `${x.yo}-${x.t}-${x.p}`));
    a.top = [...(a.top || []), ...(arcadeLocal.top || []).filter(x => !vistos.has(`${x.yo}-${x.t}-${x.p}`))].sort((x, y) => y.p - x.p).slice(0, 8);
    a.mejor = a.mejor || {};
    for (const i of [0, 1]) a.mejor[i] = Math.max(a.mejor[i] || 0, (arcadeLocal.mejor || {})[i] || 0);
  }
  let nombresCambiados = false;
  if (nombresLocal && estado.pareja) {
    if (!Array.isArray(estado.pareja.nombres)) estado.pareja.nombres = ['', ''];
    for (const i of [0, 1]) {
      const yoMismo = sync && sync.activo && sync.yo === i;
      if (nombresLocal[i] && (!estado.pareja.nombres[i] || (yoMismo && estado.pareja.nombres[i] !== nombresLocal[i] && conflicto))) {
        estado.pareja.nombres[i] = nombresLocal[i];
        nombresCambiados = true;
      }
    }
  }
  if (habsFusionadas || nombresCambiados || JSON.stringify(estado.preguntas || null) !== JSON.stringify(datos.estado.preguntas || null) || JSON.stringify(estado.arcade || null) !== JSON.stringify(datos.estado.arcade || null)) {
    setTimeout(() => { if (sync && sync.activo) { sync.marcarCambio(); guardar(); } }, 500);
  }
  migrarTam(estado, datos.estado.tamV);
  const visitaAhora = estado.visita ? `${estado.visita.quien}-${estado.visita.ev}` : null;
  if (visitaAhora !== visitaAntes) setTimeout(() => (visitaAhora && !inicial ? vida.visitaRemota() : vida.quitarVisitante()), 0);
  if (!inicial && otroYo !== null) {
    const nuevas = (estado.actividad || []).filter(a => a.de === otroYo && a.t > actividadAntes && Date.now() - a.t < 180000).slice(-2);
    const otro = (estado.pareja && estado.pareja.nombres && estado.pareja.nombres[otroYo]) || 'Tu pareja';
    nuevas.forEach((a, i) => setTimeout(() => { const x = textoActividad(a, otro); ui.avisoSuave(`${x.icono} ${x.texto}`); }, 600 + i * 2200));
    if (nuevas.length) marcarActividadVista();
  }
  monedasVistas = estado.monedas;
  if (otroYo !== null) setTimeout(revisarRachaPareja, 0);
  if (!inicial && otroYo !== null && estado.animo && estado.animo[otroYo] && estado.animo[otroYo].t > animoAntes) {
    const a = estado.animo[otroYo];
    setTimeout(() => ui.aviso(`💭 ${pareja.otro()} está: ${a.e} ${a.txt}`), 1200);
  }
  if (enPiso() && !estado.inversion) {
    estado.habActual = 0;
    for (const m of [...gestor.muebles]) gestor.quitar(m);
    aplicarTam();
  }
  const habR = enPiso() ? estado.inversion.hab : datos.estado.habs && datos.estado.habs[estado.habActual || 0];
  if (tamHab()[0] !== sala.ancho() || tamHab()[1] !== sala.fondo()) aplicarTam();
  const cambios = sincronizarMuebles(habR ? habR.muebles : (datos.muebles || []));
  if (habR && (estado.habActual || 0) !== 0) sala.pintarParedes(habR.paredes, enPiso() ? null : CASAS[nivelCasa()].pared);
  const decorCambio = JSON.stringify(estado.decor || null) !== decorAntes;
  if (nivelAntes !== nivelCasa() || decorCambio) aplicarEstiloCasa();
  inventario.cargar(datos.inventario);
  if (locales) {
    estado.monedas = Math.max(0, estado.monedas + locales.monedas);
    estado.tickets = Math.max(0, (estado.tickets || 0) + locales.tickets);
    const clave = i => `${i.id}|${i.color ?? ''}`;
    const base = new Map(baseAntes.inv.map(i => [clave(i), i.cantidad]));
    const mio = new Map(locales.inv.map(i => [clave(i), i]));
    for (const k of new Set([...base.keys(), ...mio.keys()])) {
      const delta = (mio.get(k) ? mio.get(k).cantidad : 0) - (base.get(k) || 0);
      if (!delta) continue;
      const [id, color] = k.split('|');
      const col = color === '' ? null : Number.isNaN(+color) ? color : +color;
      if (delta > 0) inventario.anadir(id, col, delta);
      else for (let i = 0; i < -delta; i++) inventario.quitar(id, col);
    }
  }
  if (datos.pedidos && !enPiso()) entregas.fusionar(datos.pedidos);
  ui.pintarInventario(inventario);
  if (datos.sala) sala.restaurar(datos.sala);
  mascotas.sincronizar(datos.mascotas || []);
  if (habR) suciedad.sincronizar(habR.suciedad || []);
  else if (datos.suciedad) suciedad.sincronizar(datos.suciedad.lista || []);
  if (estado.jardin) ponerJardin();
  suciedad.limpiadoraHasta = estado.limpiadoraHasta;
  mas.pintarPared();
  mas.montarCartel();
  refrescarHud();
  guardar();
  baseSync = basePara(datos);
  if (!inicial && decorCambio && !cambios.length && otroYo !== null) ui.avisoSuave(`🛠️ ${pareja.otro()} ha hecho una reforma`);
  if (!inicial && cambios.length) {
    const c = cambios[cambios.length - 1];
    const verbo = { mover: 'ha movido', poner: 'ha puesto', quitar: 'ha quitado' }[c.tipo];
    ui.aviso(`💗 ${pareja.otro()} ${verbo} ${c.nombre.toLowerCase()}${cambios.length > 1 ? ` y ${cambios.length - 1} cosa${cambios.length > 2 ? 's' : ''} más` : ''}`);
  }
  aplicarTipo();
}


const turnos = new Map();

async function turnoUnico(clave) {
  if (!sync || !sync.activo) return true;
  const ok = await sync.reclamar(clave);
  if (ok) {
    for (const [k, v] of turnos) if (Date.now() - v.t > 60000) turnos.delete(k);
    turnos.set(clave, { t: Date.now(), perdido: false, deshacer: [] });
  }
  if (!ok) {
    sonido.error();
    ui.aviso(`💗 ${pareja ? pareja.otro() : 'Tu pareja'} ya se está encargando de eso`, true);
  }
  return ok;
}
function soltarTurno(clave) {
  if (sync && sync.activo) sync.liberar(clave);
}
function turnoPerdido(clave) {
  const t = turnos.get(clave);
  return !!(t && t.perdido);
}

function alPerderTurno(clave, fn) {
  const t = turnos.get(clave);
  if (t) t.deshacer.push(fn);
}

function perderTurno(clave) {
  const t = turnos.get(clave);
  if (!t || t.perdido) return;
  t.perdido = true;
  if (minijuegos && minijuegos.resolver) minijuegos.terminar(false);
  if (juegos && juegos.resolver) juegos.terminar(null);
  const intro = document.querySelector('#intro-juego .cerrar');
  if (intro) intro.click();
  if (ui.tDialogo && ui.tDialogo >= t.t - 200) ui.cerrarDialogoActual();
  for (const fn of t.deshacer) {
    try { fn(); } catch (e) {}
  }
  t.deshacer = [];
  refrescarHud();
  guardar();
  sonido.error();
  ui.aviso(`💗 ${pareja ? pareja.otro() : 'Tu pareja'} se te ha adelantado por un pelo`, true);
}

window.__guiaActiva = () => !!(guia && guia.activa());
window.turnoUnico = turnoUnico;
window.soltarTurno = soltarTurno;
window.turnoPerdido = turnoPerdido;
window.alPerderTurno = alPerderTurno;

async function jugarMinijuego(d) {
  const producto = TIPOS_SUCIEDAD[d.tipo].producto;
  if (!inventario.cantidad(producto)) return;
  if (d.reclamando) return;
  d.reclamando = true;
  const clave = `limp:${d.id}`;
  const mio = await turnoUnico(clave);
  d.reclamando = false;
  if (!mio) return;
  ui.cerrarInventario();
  const ok = await minijuegos.jugar(d.tipo === 'pis' ? 'barro' : d.tipo, null, `🪙 ${paga(6)} · ⭐ ${xpDe('limpiar')}`);
  if (turnoPerdido(clave)) return;
  if (!ok) {
    soltarTurno(clave);
    ui.aviso('Lo dejáis para luego');
    return;
  }
  if (d.limpia || !suciedad.lista.includes(d)) return;
  inventario.usar(producto, null, infoItem(producto).usos || 1);
  ui.pintarInventario(inventario);
  suciedad.eventos.particula('✨', d.grupo.position, 5);
  suciedad.limpiar(d, 'yo');
  ganar(6, null, '✨', false, 'Limpieza');
}

const JUEGO_ARREGLO = { cucarachas: 'cucas', mancha: 'mancha', tabla: 'clavos', ventana: 'cristal', grietas: 'masilla', humedad: 'antihumedad' };

async function jugarReparacion(a, obj) {
  const tipo = JUEGO_ARREGLO[obj.d.id];
  const clave = `rep:${estado.habActual || 0}:${obj.d.id}`;
  if (!(await turnoUnico(clave))) return;
  ui.cerrarInventario();
  if (tipo) {
    const ok = await minijuegos.jugar(tipo, null, `🪙 ${paga(20)} · ⭐ ${xpDe('reformar')}`);
    if (turnoPerdido(clave)) return;
    if (!ok) {
      soltarTurno(clave);
      ui.aviso('Lo dejáis para luego');
      return;
    }
  }
  if (obj.d.hecho || !inventario.cantidad(a.item.id)) return;
  sala.aplicar(a.info, obj);
  inventario.usar(a.item.id, a.item.color, a.info.usos || 1);
  sonido.arreglo();
  ui.aviso(`✨ ${obj.d.mensaje}`);
  if (tipo) setTimeout(() => ganar(20, null, '🔨', false, 'Reparación'), 1400);
  if (guia) guia.evento('arreglar');
  guardar();
  ui.pintarInventario(inventario);
  refrescarHud();
}

function ponerJardin() {
  suciedad.jardin = true;
}

function hayTrampa() {
  return gestor.muebles.some(m => m.userData.def.trampa);
}

function esPequeno(info) {
  if (!info) return false;
  if (info.tipo !== 'mueble') return true;
  return (info.ancho || 1) * (info.fondo || 1) <= 1 && !info.grande;
}

function tiempoEntrega(precio, cantidad = 1, info = null) {
  if (guia && guia.activa()) return 20;
  if (esPequeno(info)) return 60;
  let s = 45 + Math.sqrt(Math.max(0, precio)) * 12;
  s *= 1 + 0.1 * (cantidad - 1);
  if (ambiente.clima === 'lluvia' || ambiente.clima === 'nieve') s *= 1.25;
  return Math.round(Math.min(1800, s));
}

function ofrecerAvisos() {
  if (!sync || !sync.activo || avisos.activos() || !avisos.soportado()) return;
  try {
    const hoy = new Date().toDateString();
    if (localStorage.getItem('hogar-ofrecer-avisos') === hoy) return;
    localStorage.setItem('hogar-ofrecer-avisos', hoy);
  } catch (e) {}
  setTimeout(() => {
    if (avisos.esIOS() && !avisos.instalada()) {
      ui.dialogo({ titulo: '🔔 ¿Os avisamos cuando llegue?', texto: 'En iPhone los avisos solo funcionan con el juego instalado: Safari → Compartir → «Añadir a pantalla de inicio». Abridlo desde el icono y activad los avisos en Ajustes ⚙️.', botones: [{ texto: 'Vale', tipo: 'primario' }] });
      return;
    }
    ui.dialogo({
      titulo: '🔔 ¿Os avisamos cuando llegue?',
      texto: 'Activad los avisos y os llegará una notificación al móvil cuando el repartidor traiga el paquete, aunque tengáis el juego cerrado.',
      botones: [
        { texto: 'Ahora no', tipo: 'secundario' },
        { texto: '🔔 Activar avisos', tipo: 'primario', accion: async () => {
          try {
            await avisos.activar(sync.codigo, sync.yo);
            ui.aviso('🔔 ¡Avisos activados!');
          } catch (e) {
            ui.aviso(e.message === 'denegado' ? 'Has bloqueado los avisos: actívalos en los ajustes del móvil' : 'No se han podido activar los avisos', true);
          }
        } }
      ]
    });
  }, 1800);
}

function avisarLlegada(segundos, nombre) {
  if (!sync || !sync.activo || !sync.codigo) return;
  ofrecerAvisos();
  avisos.programar(sync.codigo, sync.yo, Date.now() + segundos * 1000 + 3000, '📦 ¡Ha llegado vuestro paquete!', `${nombre} os espera en la ventana. ¡Abridlo!`, 'paquete', `paq-${Date.now()}`);
}

function textoTiempo(s) {
  if (s < 90) return `${s} s`;
  const m = Math.round(s / 60);
  return `${m} min`;
}

function costeLimpiar() {
  return Math.max(2, Math.ceil(suciedad.lista.length / 2));
}

function gastarGemas(n, motivo) {
  if ((estado.gemas || 0) < n) {
    sonido.error();
    ui.dialogo({
      titulo: '💎 No tenéis gemas suficientes',
      texto: `Hacen falta ${n} 💎 para ${motivo} y tenéis ${estado.gemas || 0}. Las gemas se ganan con logros, misiones, subiendo de nivel y con el zarpazo del gato.`,
      botones: [{ texto: 'Vale', tipo: 'primario' }]
    });
    return false;
  }
  estado.gemas -= n;
  apuntarHistorial('💎', motivo.charAt(0).toUpperCase() + motivo.slice(1), -n, '💎');
  refrescarHud();
  guardar();
  return true;
}

function ganarGemas(n, motivo = '') {
  if (!n) return;
  estado.gemas = (estado.gemas || 0) + n;
  refrescarHud();
  guardar();
  if (motivo) ui.avisoSuave(`💎 +${n} gema${n > 1 ? 's' : ''} · ${motivo}`);
}
window.ganarGemas = ganarGemas;

function limpiarConGemas() {
  const coste = costeLimpiar();
  if (!suciedad.lista.length || !gastarGemas(coste, 'limpiar al instante')) return;
  for (const d of [...suciedad.lista]) suciedad.limpiar(d, 'expres');
  sonido.premio();
  ui.confeti();
  ui.aviso('✨ ¡Casa reluciente en un abrir y cerrar de ojos!');
  refrescarHud();
  guardar();
}

function costeAcelerar(p) {
  const min = Math.max(0, (p.llega - Date.now()) / 60000);
  return Math.max(1, Math.ceil(min / 3));
}

const PACKS_GEMAS = [
  { gemas: 5, monedas: 300 },
  { gemas: 15, monedas: 1000 },
  { gemas: 40, monedas: 2900 }
];

function abrirGemas(seccion = 'gemas') {
  sonido.tocar();
  const anuncio = puedeVerAnuncio(estado, 'gemas', 3);
  const bloqueGemas = `<h4 class="gen-sub">💎 Conseguir gemas</h4>
    <button class="gem-anuncio"${anuncio ? '' : ' disabled'}><span>📺</span><div><b>Ver un anuncio</b><small>${anuncio ? `+2 💎 gratis · quedan ${3 - ((anunciosHoy(estado).por.gemas) || 0)} hoy` : 'Mañana podréis ver más'}</small></div><em>+2 💎</em></button>
    <div class="gemas-reales">${PACKS_REALES.map((p, i) => `<button data-real="${i}">${p.etiqueta ? `<i>${p.etiqueta}</i>` : ''}<span class="gr-ico">${['💎', '💎💎', '👜', '🧰', '💰'][i]}</span><b>${p.gemas}${p.extra ? ` <small>+${p.extra}</small>` : ''}</b><em data-precio="${p.id}">${p.precio}</em></button>`).join('')}</div>`;
  const bloqueMonedas = `<h4 class="gen-sub">🪙 ${seccion === 'monedas' ? 'Comprar monedas con gemas' : 'Cambiar gemas por monedas'}</h4>
    <div class="gemas-tienda">${PACKS_GEMAS.map((p, i) => `<button data-i="${i}"${(estado.gemas || 0) < p.gemas ? ' class="caro"' : ''}><b>🪙 ${p.monedas}</b><span>💎 ${p.gemas}</span></button>`).join('')}</div>`;
  const monedas = seccion === 'monedas';
  const cuerpo = ui.abrirGen(monedas ? '🪙 Comprar monedas' : '💎 Gemas', `
    <p class="gemas-info">${monedas ? `Tenéis <b>🪙 ${estado.monedas}</b> y <b>💎 ${estado.gemas || 0}</b>. Cambiad gemas por monedas para comprar muebles y reformas.<br><small>Si os faltan gemas, más abajo podéis conseguir más.</small>` : `Tenéis <b>💎 ${estado.gemas || 0}</b>. Las gemas sirven para ir más rápido: que un pedido llegue ya, limpiar la casa al instante o cambiarlas por monedas.<br><small>Se ganan con logros, misiones del día, subiendo de nivel y en el zarpazo del gato.</small>`}</p>
    ${monedas ? bloqueMonedas + bloqueGemas : bloqueGemas + bloqueMonedas}
    <div class="dialogo-botones" style="margin-top:14px">${monedas ? '<button class="secundario" id="gem-movs">📜 Movimientos</button>' : ''}<button class="secundario" id="gem-pedidos">📦 Mis pedidos</button><button class="secundario" id="gem-limpiar">🧹 Limpiar ya</button></div>`);
  const movs = cuerpo.querySelector('#gem-movs');
  if (movs) movs.addEventListener('click', () => { ui.cerrarHojas(); setTimeout(() => abrirMovimientos(), 200); });
  cuerpo.querySelectorAll('.gemas-tienda button').forEach(b => b.addEventListener('click', () => {
    const pk = PACKS_GEMAS[Number(b.dataset.i)];
    if (!gastarGemas(pk.gemas, `cambiar por ${pk.monedas} monedas`)) return;
    const antes = estado.monedas;
    estado.monedas += pk.monedas;
    ui.monedas(antes);
    sonido.premio();
    refrescarHud();
    guardar();
    ui.cerrarHojas();
    ui.aviso(`🪙 +${pk.monedas} monedas`);
  }));
  cuerpo.querySelector('#gem-pedidos').addEventListener('click', () => { ui.cerrarHojas(); setTimeout(() => abrirPedidos(), 200); });
  preciosTienda().then(pr => { for (const [id, txt] of Object.entries(pr)) { const el = cuerpo.querySelector(`[data-precio="${id}"]`); if (el) el.textContent = txt; } });
  const ba = cuerpo.querySelector('.gem-anuncio');
  ba.addEventListener('click', async () => {
    if (!puedeVerAnuncio(estado, 'gemas', 3)) return;
    sonido.tocar();
    const ok = await verAnuncio(estado, 'gemas');
    if (!ok) return;
    ganarGemas(2, 'Por ver un anuncio');
    guardar();
    ui.cerrarHojas();
    setTimeout(() => abrirGemas(seccion), 250);
  });
  cuerpo.querySelectorAll('[data-real]').forEach(b => b.addEventListener('click', async () => {
    const pk = PACKS_REALES[Number(b.dataset.real)];
    sonido.tocar();
    if (!(await pagosDisponibles())) {
      ui.dialogo({ titulo: '🛒 Muy pronto', texto: `Las compras de gemas con dinero real se activarán cuando el juego esté publicado en la tienda de aplicaciones. Este pack os dará 💎 ${pk.gemas + (pk.extra || 0)} por ${pk.precio}.`, botones: [{ texto: 'Vale', tipo: 'primario' }] });
      return;
    }
    const r = await comprarPack(pk);
    if (!r.ok) {
      if (r.motivo !== 'cancelado') ui.aviso('No se ha podido completar la compra', true);
      return;
    }
    const total = pk.gemas + (pk.extra || 0);
    ganarGemas(total, `Compra de ${total} gemas`);
    if (!Array.isArray(estado.compras)) estado.compras = [];
    estado.compras.push({ t: Date.now(), id: pk.id, token: r.token });
    apuntarHistorial('💳', `Pack de ${total} gemas`, 0, pk.precio);
    guardar();
    ui.cerrarHojas();
  }));
  cuerpo.querySelector('#gem-limpiar').addEventListener('click', () => {
    ui.cerrarHojas();
    if (!suciedad.lista.length) ui.aviso('✨ La casa ya está limpia');
    else setTimeout(() => limpiarConGemas(), 200);
  });
}

let tPedidos = null;
function abrirPedidos() {
  sonido.tocar();
  const cuerpo = ui.abrirGen('📦 Vuestros pedidos', '<div class="pedidos-cupo"></div><div class="pedidos-lista"></div>');
  cuerpo.dataset.vista = 'pedidos';
  const pintar = () => {
    if (cuerpo.dataset.vista !== 'pedidos' || ui.hojaAbierta !== 'hoja-gen') {
      clearInterval(tPedidos);
      return;
    }
    const lista = [...entregas.enPuerta(), ...entregas.enCamino()];
    cuerpo.querySelector('.pedidos-cupo').textContent = `${lista.length}/${MAX_PEDIDOS} pedidos · como mucho caben ${MAX_PEDIDOS} en la puerta`;
    const el = cuerpo.querySelector('.pedidos-lista');
    if (!lista.length) {
      el.innerHTML = '<p class="vacio">No tenéis nada pedido. Lo que compréis en la tienda os lo traerá el repartidor al ascensor.</p>';
      return;
    }
    el.innerHTML = lista.map(p => {
      const it = p.items[0];
      const info = String(it.id).startsWith('reforma:') ? { nombre: it.nombre || 'Reforma' } : (infoItem(it.id) || { nombre: it.id });
      const img = String(it.id).startsWith('reforma:') ? '' : miniaturas.item(it.id, it.color ?? 0);
      const nombre = `${it.cantidad > 1 ? `${it.cantidad} × ` : ''}${info.nombre}${p.items.length > 1 ? ` y ${p.items.length - 1} más` : ''}`;
      if (p.estado === 'puerta') return `<div class="pedido-fila listo">${img ? `<img src="${img}" alt="">` : '<span style="font-size:36px;text-align:center">🪵</span>'}<div><b>${nombre}</b><small>✅ Esperando en la puerta del ascensor</small></div><button class="primario" data-coger="${p.id}">Coger</button></div>`;
      if (p.estado === 'subiendo') return `<div class="pedido-fila">${img ? `<img src="${img}" alt="">` : '<span style="font-size:36px;text-align:center">🪵</span>'}<div><b>${nombre}</b><small>🛗 El repartidor está subiendo…</small></div><span></span></div>`;
      const s = Math.max(0, Math.ceil((p.llega - Date.now()) / 1000));
      if (s === 0) return `<div class="pedido-fila">${img ? `<img src="${img}" alt="">` : '<span style="font-size:36px;text-align:center">🪵</span>'}<div><b>${nombre}</b><small>${entregas.visitaEnCabina() ? '🛗 Hay una visita en el ascensor: el repartidor sube cuando quede libre' : '🛗 El repartidor está a punto de subir'}</small></div><span></span></div>`;
      const total = Math.max(1, p.llega - (p.pedido || p.llega - 60000));
      const hecho = Math.min(1, Math.max(0, 1 - (p.llega - Date.now()) / total));
      return `<div class="pedido-fila">${img ? `<img src="${img}" alt="">` : '<span style="font-size:36px;text-align:center">🪵</span>'}<div><b>${nombre}</b><small>🚚 Llega en ${textoTiempo(s)}</small><div class="barra-pedido"><i style="width:${Math.round(hecho * 100)}%"></i></div></div><button class="primario" data-ya="${p.id}">Ya · 💎 ${costeAcelerar(p)}</button></div>`;
    }).join('');
    el.querySelectorAll('[data-ya]').forEach(b => b.addEventListener('click', () => {
      const p = entregas.pedidos.find(x => x.id === b.dataset.ya);
      if (!p || p.estado !== 'camino') return;
      if (!gastarGemas(costeAcelerar(p), 'que llegue ya')) return;
      entregas.acelerar(p);
      sonido.premio();
      ui.aviso('🚀 ¡El repartidor ya está subiendo!');
      guardar();
      if (sync && sync.activo) sync.marcarCambio();
      ui.cerrarHojas();
    }));
    el.querySelectorAll('[data-coger]').forEach(b => b.addEventListener('click', () => {
      const p = entregas.pedidos.find(x => x.id === b.dataset.coger);
      ui.cerrarHojas();
      if (p) setTimeout(() => abrirPaquete(p), 250);
    }));
  };
  pintar();
  clearInterval(tPedidos);
  tPedidos = setInterval(pintar, 1000);
}
window.abrirPedidos = () => abrirPedidos();

function xpDe(e) {
  return Math.max(1, Math.round((XP_EVENTO[e] || 0) * MULT_XP));
}
window.xpDe = xpDe;

function pedidosLlenos() {
  if (!entregas.lleno()) return false;
  sonido.error();
  ui.dialogo({
    titulo: '📦 El ascensor está lleno',
    texto: `Como mucho podéis tener ${MAX_PEDIDOS} pedidos a la vez (de camino o esperando en la puerta). Recoged algún paquete de la puerta antes de pedir más.`,
    botones: [{ texto: '📦 Ver pedidos', tipo: 'secundario', accion: () => setTimeout(() => abrirPedidos(), 220) }, { texto: 'Vale', tipo: 'primario' }]
  });
  return true;
}

function pedirReforma(cat, id, nombre, precio, clave) {
  const segundos = tiempoEntrega(precio);
  entregas.pedir([{ id: `reforma:${cat}:${id}:${clave}`, nombre, color: null, cantidad: 1 }], segundos);
  avisarLlegada(segundos, nombre);
  sonido.comprar();
  refrescarHud();
  ui.aviso(`📦 ¡Pedido! ${nombre} llega en ${textoTiempo(segundos)}. Cuando el repartidor lo deje en la puerta, cogedlo y se pondrá solo`);
  guardar();
}

async function abrirPaquete(p) {
  if (p.reclamando || p.estado === 'abierto') return;
  p.reclamando = true;
  const mio = await turnoUnico(`paq:${p.id}`);
  p.reclamando = false;
  if (!mio || p.estado === 'abierto' || !entregas.pedidos.includes(p)) return;
  const pos = p.paquete ? pantalla(p.paquete.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.15, 0))) : null;
  const todos = entregas.abrir(p);
  const reformas = todos.filter(it => String(it.id).startsWith('reforma:'));
  const items = todos.filter(it => !reformas.includes(it));
  for (const it of items) inventario.anadir(it.id, it.color ?? null, it.cantidad);
  alPerderTurno(`paq:${p.id}`, () => {
    for (const it of items) for (let n = 0; n < (it.cantidad || 1); n++) inventario.quitar(it.id, it.color ?? null);
    ui.pintarInventario(inventario);
  });
  for (const it of reformas) {
    const [, cat, id, clave] = it.id.split(':');
    casa2.recibirReforma(cat, id, clave);
  }
  sonido.arreglo();
  if (pos) ui.particula('✨', pos.x, pos.y, 6);
  if (reformas.length) ui.aviso(`✨ ¡${reformas.map(it => it.nombre || 'Reforma').join(', ')} puesto!`);
  if (items.length) {
    const nombres = items.map(it => `${it.cantidad > 1 ? `${it.cantidad} × ` : ''}${(infoItem(it.id) || {}).nombre || it.id}`).join(', ');
    setTimeout(() => ui.aviso(`🎒 ${nombres} a la mochila`), reformas.length ? 1500 : 0);
    ui.pintarInventario(inventario);
    if (pos) items.slice(0, 3).forEach((it, i) => setTimeout(() => ui.volarAMochila(miniaturas.item(it.id, it.color ?? 0), pos.x, pos.y), i * 160));
    setTimeout(() => ui.avisarInventarioNuevo(), 750);
  }
  registrar('paquete');
  guardar();
}

function pantalla(v) {
  const q = v.clone().project(camaraIso.camara);
  const r = canvas.getBoundingClientRect();
  return { x: (q.x + 1) / 2 * r.width + r.left, y: (1 - q.y) / 2 * r.height + r.top };
}

function guardar() {
  if (window.__sinGuardar) return;
  if (visitando) {
    guardarPendiente = true;
    return;
  }
  if (sync) sync.marcarCambio();
  try {
    localStorage.setItem(CLAVE, JSON.stringify({
      ...estado,
      muebles: gestor.serializar(),
      inventario: inventario.serializar(),
      sala: sala.estado(),
      mascotas: mascotas.serializar(),
      pedidos: entregas.serializar(),
      suciedad: suciedad.serializar(),
      t: Date.now()
    }));
  } catch (e) {}
}

function cargar() {
  let datos = null;
  try {
    datos = JSON.parse(localStorage.getItem(CLAVE));
  } catch (e) {}
  if (!datos) {
    estado.tamV = 2;
    aplicarTam();
    gestor.anadir('colchon', -4, 0, 0);
    gestor.anadir('caja', 2, -3, 0);
    gestor.anadir('caja', 3, -3, 0);
    gestor.anadir('caja', 2, -2, 0);
    gestor.anadir('caja', 2, -3, 0, { base: 0.42 });
    suciedad.anadir('polvo', null, false);
    suciedad.anadir('polvo', null, false);
    suciedad.anadir('telarana', { hueco: 0 }, false);
    return false;
  }
  tUltimaSesion = datos.t || 0;
  estado.monedas = datos.monedas ?? 250;
  estado.tickets = datos.tickets ?? 0;
  estado.tipo = datos.tipo || 'pareja';
  estado.dia = datos.dia ?? null;
  estado.gratis = datos.gratis ?? true;
  estado.bienvenida = datos.bienvenida ?? true;
  estado.jardin = datos.jardin ?? false;
  estado.limpiadoraHasta = datos.limpiadoraHasta ?? 0;
  estado.diarias = datos.diarias ?? null;
  estado.historia = datos.historia ?? 0;
  estado.evento = datos.evento ?? null;
  estado.gemas = datos.gemas ?? 15;
  const MUNDO = ['muebles', 'inventario', 'sala', 'mascotas', 'pedidos', 'suciedad', 't', 'reparaciones'];
  for (const [k, v] of Object.entries(datos)) if (!MUNDO.includes(k) && !(k in estado)) estado[k] = v;
  migrarTam(estado, datos.tamV);
  aplicarTam();
  for (const m of datos.muebles || []) gestor.anadir(m.id, m.x0, m.z0, m.rot, m);
  inventario.cargar(datos.inventario);
  const antiguas = datos.reparaciones || [];
  sala.restaurar(datos.sala || {
    arreglos: antiguas.filter(id => !id.startsWith('pintura')),
    paredes: [0, 1, 2, 3].map(i => antiguas.includes(`pintura-${i}`) ? 0xf3eadb : null)
  });
  mascotas.cargar(datos.mascotas, datos.t ? (Date.now() - datos.t) / 1000 : 0);
  mascotas.ponerPlanta(estado.habActual || 0);
  entregas.cargar(datos.pedidos);
  if (estado.jardin) ponerJardin();
  suciedad.limpiadoraHasta = estado.limpiadoraHasta;
  suciedad.cargar(datos.suciedad, datos.t ? (Date.now() - datos.t) / 1000 : 0, hayTrampa());
  return true;
}

let tUltimaSesion = 0;
let tMusica = 0;
let golpesNoche = false;
let tVecinos = 5;
function vecinosReaccionan(dt) {
  tVecinos -= dt;
  if (tVecinos > 0) return;
  tVecinos = 5;
  const h = new Date().getHours();
  const noche = h >= 23 || h < 8;
  if (usos.musica && noche && !visitando) tMusica += 5;
  else tMusica = Math.max(0, tMusica - 5);
  if (tMusica >= 60 && !golpesNoche && !dialogoAbierto() && !UI.ocupado()) {
    golpesNoche = true;
    golpesVecino();
    if (sync && sync.activo) sync.emitir('golpes', {});
  }
  const p = patioActual();
  sala.ponerClimaPatio && sala.ponerClimaPatio(ambiente.clima);
  if (p && !estado.notaBalcon && !dialogoAbierto() && !visitando) {
    const W = sala.ancho() / 2;
    const fuera = gestor.muebles.filter(m => m.position.x > W).length;
    if (fuera >= 3) {
      estado.notaBalcon = true;
      ganar(60, null, '🌿', false, 'Nota de la vecina');
      ui.dialogo({
        imagen: miniaturas.personaje('sol'), personaje: true,
        titulo: '💌 Una nota de la vecina',
        texto: '«¡Qué balcón tan bonito os ha quedado! Se ve desde la calle y da gusto. Os dejo un detallito.» — Sol, la del 2.º',
        botones: [{ texto: '¡Qué maja!', tipo: 'primario' }]
      });
      guardar();
    }
  }
}
let tPolvo = 0;
const habiaPartida = cargar();
aplicarTipo();
function rellenarPruebas() {
  if (!PRUEBAS) return;
  const antes = estado.monedas;
  if (estado.monedas < 900000) estado.monedas = 999999;
  if ((estado.tickets || 0) < 900) estado.tickets = 999;
  if (antes !== estado.monedas) {
    try { ui.monedas(antes); ui.tickets(estado.tickets); } catch (e) {}
  }
}
if (PRUEBAS) {
  rellenarPruebas();
  if ((estado.xp || 0) < 40000) { estado.xp = 40000; estado.xpVisto = 30; }
  setInterval(rellenarPruebas, 1500);
}
const progInicial = ((estado.habActual || 0) === 0 && nivelCasa() === 0) ? sala.progreso() : (estado.reforma || sala.progreso());
let terminada = !!estado.reformaPremiada || progInicial.hechos >= progInicial.total;
if (terminada) estado.reformaPremiada = true;

const TEXTO_EMOJI = { '💼': 'Teletrabajo', '📞': 'Encargo', '❄️': 'Nevada', '🐾': 'Mascotas', '🎓': 'Mascotas', '🦴': 'Mascotas', '👕': 'Colada', '🍅': 'Cosecha del huerto', '🎰': 'Ruleta', '🏆': 'Logro', '🎁': 'Regalo', '⭐': 'Misión', '📋': 'Misión' };
let pistaMov = null;
function pista(i, x) {
  pistaMov = { i, x, t: Date.now() };
}

function apuntarHistorial(icono, texto, n, moneda = '🪙') {
  if (!Array.isArray(estado.historial)) estado.historial = [];
  estado.historial.push({ t: Date.now(), i: icono, x: texto, n, m: moneda, q: (sync && sync.yo !== undefined) ? sync.yo : null });
  if (estado.historial.length > 300) estado.historial = estado.historial.slice(-300);
}
window.pista = (i, x) => pista(i, x);

function abrirHistorial() {
  const lista = (estado.historial || []).slice().reverse();
  const nombres = (estado.pareja && estado.pareja.nombres) || [];
  const mes = t => new Date(t).toLocaleDateString(idioma() === 'en' ? 'en-GB' : 'es-ES', { month: 'long', year: 'numeric' });
  const dia = t => new Date(t).toLocaleDateString(idioma() === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short' });
  const total = lista.filter(h => h.m === '🪙').reduce((a, h) => a - h.n, 0);
  const gemas = lista.filter(h => h.m === '💎').reduce((a, h) => a - h.n, 0);
  let html = `<div class="movs-resumen"><div><small>Invertido en el hogar</small><b class="menos">🪙 ${total}</b></div><div><small>Gemas usadas</small><b class="menos">💎 ${gemas}</b></div></div>`;
  let actual = '';
  html += lista.map(h => {
    const m = mes(h.t);
    const cab = m !== actual ? `<h5 class="movs-dia">${m}</h5>` : '';
    actual = m;
    const quien = h.q !== null && h.q !== undefined && nombres[h.q] ? `<small class="hist-quien">${escaparHtml(nombres[h.q])}</small>` : '';
    return `${cab}<div class="mov hist"><span>${h.i}</span><b>${escaparHtml(h.x)}<small>${dia(h.t)}</small>${quien}</b><em class="menos">${h.n ? `−${Math.abs(h.n)} ${h.m}` : h.m}</em></div>`;
  }).join('') || '<p class="vacio">Aquí irán apareciendo todas las compras y mejoras que hagáis en casa.</p>';
  ui.abrirGen('📜 Historial de compras y mejoras', html);
}
window.abrirHistorial = () => abrirHistorial();

function anotarMovimiento(n) {
  if (!n) return;
  const p = pistaMov && Date.now() - pistaMov.t < 4000 && (n > 0) === pistaMov.x.startsWith('+') ? pistaMov : null;
  if (p) pistaMov = null;
  const mov = { t: Date.now(), n, i: p ? p.i : n > 0 ? '🪙' : '🛒', x: p ? p.x.replace(/^\+/, '') : n > 0 ? 'Monedas ganadas' : 'Compras' };
  if (n < 0 && p) apuntarHistorial(p.i, mov.x, n, '🪙');
  if (n > 0) asegurarSemana().monedas += n;
  if (!Array.isArray(estado.movs)) estado.movs = [];
  const ult = estado.movs[estado.movs.length - 1];
  if (ult && ult.x === mov.x && ult.i === mov.i && Math.sign(ult.n) === Math.sign(n) && mov.t - ult.t < 120000) {
    ult.n += n;
    ult.t = mov.t;
  } else estado.movs.push(mov);
  const corte = Date.now() - 8 * 86400000;
  estado.movs = estado.movs.filter(m => m.t > corte).slice(-80);
}

function abrirMovimientos() {
  const semana = Date.now() - 7 * 86400000;
  const movs = (estado.movs || []).filter(m => m.t > semana);
  const ganado = movs.filter(m => m.n > 0).reduce((a, m) => a + m.n, 0);
  const gastado = -movs.filter(m => m.n < 0).reduce((a, m) => a + m.n, 0);
  const dia = t => {
    const d = new Date(t);
    const hoy = new Date();
    const ayer = new Date(Date.now() - 86400000);
    if (d.toDateString() === hoy.toDateString()) return 'Hoy';
    if (d.toDateString() === ayer.toDateString()) return 'Ayer';
    return d.toLocaleDateString(idioma() === 'en' ? 'en-GB' : 'es-ES', { weekday: 'long', day: 'numeric' });
  };
  let html = `<div class="movs-resumen"><div><small>Ganado esta semana</small><b class="mas">+${ganado}</b></div><div><small>Gastado esta semana</small><b class="menos">−${gastado}</b></div></div>`;
  let actual = '';
  const filas = movs.slice().reverse().map(m => {
    const d = dia(m.t);
    const cab = d !== actual ? `<h5 class="movs-dia">${d}</h5>` : '';
    actual = d;
    return `${cab}<div class="mov"><span>${m.i}</span><b>${escaparHtml(m.x)}</b><em class="${m.n > 0 ? 'mas' : 'menos'}">${m.n > 0 ? '+' : '−'}${Math.abs(m.n)}</em></div>`;
  }).join('');
  html += filas || '<p class="vacio">Todavía no hay movimientos esta semana.</p>';
  html += '<button class="boton secundario hist-abrir" style="width:100%;margin-top:10px">📜 Ver historial de compras y mejoras</button>';
  const c = ui.abrirGen('🪙 Vuestras monedas', html);
  const b = c && c.querySelector && c.querySelector('.hist-abrir');
  if (b) b.addEventListener('click', () => { sonido.tocar(); abrirHistorial(); });
}

function refrescarHud() {
  if (monedasVistas !== null && estado.monedas !== monedasVistas && !visitando) anotarMovimiento(estado.monedas - monedasVistas);
  if (experiencia && monedasVistas !== null && estado.monedas < monedasVistas && !visitando) experiencia.gastar(monedasVistas - estado.monedas);
  monedasVistas = estado.monedas;
  if (experiencia) experiencia.pintarPill();
  ui.monedas(estado.monedas);
  ui.tickets(estado.tickets);
  ui.gemas(estado.gemas || 0);
  ui.tiradaGratis(estado.gratis);
  const enPrincipal = (estado.habActual || 0) === 0 && nivelCasa() === 0;
  if (enPrincipal) estado.reforma = sala.progreso();
  const prog = estado.reforma || sala.progreso();
  ui.casa(prog);
  ui.limpieza(suciedad.limpieza());
  ui.contadorMisiones(misionesListas());
  ordenarHud();
  if (!terminada && !estado.reformaPremiada && prog.hechos >= prog.total) {
    terminada = true;
    estado.reformaPremiada = true;
    setTimeout(() => {
      sonido.premio();
      ui.dialogo({
        imagen: miniaturas.personaje('lola'), personaje: true,
        titulo: '¡Habitación reformada!',
        texto: 'Ha quedado preciosa. Os habéis ganado un regalo: 100 monedas y 1 ticket.',
        confeti: true,
        botones: [{ texto: '¡Gracias, Pilar!', tipo: 'primario' }]
      });
      estado.monedas += 100;
      estado.tickets += 1;
      refrescarHud();
      guardar();
    }, 1200);
  }
  refrescarMenu();
}

function comprarDirecto(id, color = null, precio = null, cantidad = 1) {
  const info = infoItem(id);
  const coste = (precio ?? info.precio) * cantidad;
  if (estado.monedas < coste) {
    sonido.error();
    ui.aviso('No te llega el dinero', true);
    return false;
  }
  if (info.servicio === 'jardin' && estado.jardin) {
    ui.aviso('Ya tenéis jardín 🌳');
    return false;
  }
  if (!info.servicio && pedidosLlenos()) return false;
  estado.monedas -= coste;
  pista('🛒', `Tienda: ${info.nombre}`);
  if (info.servicio) {
    if (info.servicio === 'limpiadora') {
      estado.limpiadoraHasta = Math.max(Date.now(), estado.limpiadoraHasta) + 3 * 86400000;
      suciedad.limpiadoraHasta = estado.limpiadoraHasta;
      suciedad.tVisita = 2;
      ui.aviso('🤖 Robi vendrá a limpiar durante 3 días');
    } else if (info.servicio === 'jardin') {
      estado.jardin = true;
      ponerJardin();
      ui.aviso('🌳 ¡Jardín instalado junto a la casa!');
    }
    sonido.premio();
    refrescarHud();
    guardar();
    return true;
  }
  registrar('pedido');
  pareja.recordar('compra', '🛒', `Nuestra primera compra: ${info.nombre.toLowerCase()}`);
  const segundos = tiempoEntrega(coste, cantidad, info);
  entregas.pedir([{ id, color: info.tipo === 'mueble' && info.colores ? (color ?? 0) : null, cantidad }], segundos);
  avisarLlegada(segundos, `${cantidad > 1 ? `${cantidad} × ` : ''}${info.nombre}`);
  sonido.comprar();
  refrescarHud();
  ui.aviso(`📦 ¡Pedido! ${cantidad > 1 ? `${cantidad} × ` : ''}${info.nombre} llega en ${textoTiempo(segundos)}${ambiente.clima === 'lluvia' ? ' (con lluvia el repartidor va más lento)' : ''}`);
  guardar();
  return true;
}

function ofrecerCompra(id, titulo) {
  const info = infoItem(id);
  ui.dialogo({
    imagen: miniaturas.item(id),
    titulo: titulo || `No tenéis ${info.nombre.toLowerCase()}`,
    texto: '¿Lo pedimos? El repartidor os lo sube en el ascensor en un momento.',
    botones: [
      { texto: 'Ahora no', tipo: 'secundario' },
      { texto: `Comprar · 🪙 ${info.precio}`, tipo: 'primario', desactivado: estado.monedas < info.precio, accion: () => comprarDirecto(id) }
    ]
  });
}

let edicion = null;

function empezarEdicion(obj, deshacer, clave = 'mueble') {
  if (edicion && edicion.obj === obj) return;
  edicion = { obj, deshacer, clave, cambiado: false };
  pintarConfirmar();
}

function marcarEdicion() {
  if (!edicion) return;
  edicion.cambiado = true;
  pintarConfirmar();
}

function terminarEdicion() {
  edicion = null;
  pintarConfirmar();
}

function pintarConfirmar() {
  let bar = document.getElementById('confirmar-edicion');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'confirmar-edicion';
    bar.className = 'oculto';
    bar.innerHTML = '<button class="ce-deshacer">↩️ Deshacer</button><button class="ce-confirmar primario">✅ Confirmar</button>';
    document.body.appendChild(bar);
    bar.querySelector('.ce-confirmar').addEventListener('click', () => {
      if (hayPendiente()) {
        sonido.error();
        ui.aviso('🚫 Ahí no cabe: movedlo a un sitio libre (o deshaced)', true);
        return;
      }
      sonido.arreglo();
      const clave = edicion && edicion.clave;
      terminarEdicion();
      if (clave === 'pared') { if (paredObjs) paredObjs.deseleccionar(); refrescarMenu(); }
      else controles.seleccionar(null);
    });
    bar.querySelector('.ce-deshacer').addEventListener('click', () => {
      if (controles.pendiente) controles.devolverPendiente(true);
      if (paredObjs && paredObjs.sel && paredObjs.sel.pendiente) paredObjs.devolverPendiente(true);
      if (!edicion) { refrescarMenu(); return; }
      const e = edicion;
      try { e.deshacer(); } catch (err) {}
      sonido.pop();
      guardar();
      terminarEdicion();
      if (e.clave === 'pared') { if (paredObjs) { paredObjs.pintar(); paredObjs.deseleccionar(); } mas.cuadros.pintar(); refrescarMenu(); }
      else controles.seleccionar(null);
      ui.aviso('↩️ Lo habéis dejado como estaba');
    });
  }
  const pend = hayPendiente();
  bar.classList.toggle('oculto', !((edicion && edicion.cambiado) || pend));
  bar.classList.toggle('con-pendiente', pend);
  bar.querySelector('.ce-confirmar').innerHTML = pend ? '🚫 No cabe' : '✅ Confirmar';
}

function hayPendiente() {
  return !!((controles && controles.pendiente) || (paredObjs && paredObjs.sel && paredObjs.sel.pendiente));
}

function vaciarRobot() {
  if (!suciedad.vaciarRobot()) { ui.aviso('🤖 El depósito ya está vacío'); return; }
  sonido.arreglo();
  ui.aviso('🗑️ ¡Depósito vaciado! El robot vuelve al trabajo');
  registrar('limpiar');
  guardar();
  refrescarMenu();
}

function opcionesMueble(m) {
  const datos = m.userData;
  const def = datos.def;
  const extraRobot = def.robot ? [{ icono: '🗑️', texto: `Vaciar ${suciedad.depositoRobot(m)}/${DEPOSITO_ROBOT}`, accion: () => vaciarRobot() }] : [];
  const opciones = [...extraRobot, {
    icono: '⟳',
    texto: 'Girar',
    accion: () => {
      const r = gestor.rotar(m);
      if (r === 'ok') {
        sonido.pop();
        guardar();
        marcarEdicion();
      } else {
        sonido.error();
        ui.aviso(r === 'encima' ? 'Quita primero lo que tiene encima' : 'No hay sitio para girarlo', true);
      }
    }
  }];

  opciones.push(...usos.opciones(m));
  if (casa2) opciones.push(...casa2.opciones(m));
  if (sorpresas) opciones.push(...sorpresas.opcionesMueble(m));
  if (def.colores) {
    opciones.push({ icono: '🎨', texto: 'Color', accion: () => { gestor.siguienteColor(m); sonido.pop(); guardar(); marcarEdicion(); } });
  }
  if (def.encendible && !def.ordenador && def.id !== 'tele') {
    opciones.push({
      icono: datos.encendido ? '🌙' : '💡',
      texto: datos.encendido ? 'Apagar' : 'Encender',
      accion: () => {
        gestor.alternarEncendido(m);
        sonido.pop();
        guardar();
        refrescarMenu();
      }
    });
  }
  opciones.push({
    icono: '📦',
    texto: 'Guardar',
    accion: () => {
      if (gestor.tieneEncima(m)) {
        sonido.error();
        ui.aviso('Quita primero lo que tiene encima', true);
        return;
      }
      inventario.anadir(def.id, def.colores ? datos.color : null);
      controles.seleccionar(null);
      gestor.quitar(m);
      sonido.pop();
      ui.pintarInventario(inventario);
      ui.aviso(`📦 ${def.nombre} al inventario`);
      guardar();
    }
  });
  const venta = precioVenta(def);
  opciones.push({
    icono: venta ? '💰' : '🗑️',
    texto: venta ? `+${venta}` : 'Tirar',
    accion: () => {
      if (gestor.tieneEncima(m)) {
        sonido.error();
        ui.aviso('Quita primero lo que tiene encima', true);
        return;
      }
      const vender = () => {
        estado.monedas += venta;
        controles.seleccionar(null);
        gestor.quitar(m);
        sonido.comprar();
        refrescarHud();
        guardar();
      };
      if (def.rareza) {
        ui.dialogo({
          imagen: miniaturas.item(def.id, datos.color),
          etiqueta: { texto: RAREZAS[def.rareza].nombre, color: RAREZAS[def.rareza].color },
          titulo: `¿Vender ${def.nombre.toLowerCase()}?`,
          texto: 'Es un objeto exclusivo del zarpazo. Si lo vendéis, no se puede comprar en la tienda.',
          botones: [{ texto: 'Mejor no', tipo: 'secundario' }, { texto: `Vender · +${venta}`, tipo: 'rosa', accion: vender }]
        });
      } else vender();
    }
  });
  return opciones;
}

function barra(etiqueta, valor, color) {
  return `<div class="stat"><span>${etiqueta}</span><div class="barra-stat"><i style="width:${Math.round(valor)}%;background:${color}"></i></div></div>`;
}

function cabeceraMascota(m) {
  const pers = PERSONALIDADES[m.personalidad];
  const edad = m.edadDias() < 4 ? ' · bebé' : '';
  return `<b>${m.nombre}</b><small>${ESPECIES[m.especie].nombre}${edad}${pers ? ` · ${pers.icono} ${pers.nombre}` : ''}${m.estado === 'dormir' ? ' · 💤' : ''}</small>
    ${barra('🍖', m.hambre, '#f2a03c')}${barra('💕', m.felicidad, '#e58f9e')}${barra('⚡', m.energia, '#5a9fd6')}${m.sucia > 0.25 ? barra('🛁', 100 - m.sucia * 100, '#8a6a4a') : ''}`;
}

function opcionesMascota(m) {
  const todas = opcionesMascotaTodas(m);
  const principales = ['Mimos', 'Comer', 'Jugar', 'Mover'];
  const menu = todas.filter(o => principales.some(p => o.texto.startsWith(p)));
  const resto = todas.filter(o => !menu.includes(o));
  menu.push({
    icono: '⋯', texto: 'Más', accion: () => {
      ui.dialogo({
        imagen: miniaturas.mascota(m.especie, m.raza),
        titulo: m.nombre,
        botones: [
          ...resto.map(o => ({ texto: `${o.icono} ${o.texto === 'Más' ? 'Cuidados y más' : o.texto}`, tipo: 'primario', accion: () => setTimeout(() => o.accion(), 200) })),
          { texto: 'Cerrar', tipo: 'secundario' }
        ],
        columna: true
      });
    }
  });
  return menu;
}

function opcionesMascotaTodas(m) {
  const comida = inventario.cantidad('pienso');
  const chuches = inventario.cantidad('chuches');
  return [
    {
      icono: '✋', texto: 'Mover', accion: () => empezarMoverMascota(m)
    },
    {
      icono: '💕', texto: 'Mimos', accion: () => {
        mascotas.acariciar(m);
        registrar('mimos');
        sonido.mascota();
        guardar();
        refrescarMenu();
      }
    },
    {
      icono: '🍖', texto: comida ? `Comer ×${comida}` : 'Comer', accion: () => {
        if (!comida) return ofrecerCompra('pienso', `${m.nombre} tiene hambre`);
        inventario.usar('pienso', null, infoItem('pienso').usos);
        mascotas.alimentar(m);
        registrar('comer');
        sonido.mascota();
        ui.pintarInventario(inventario);
        guardar();
        refrescarMenu();
      }
    },
    {
      icono: '🍬', texto: chuches ? `Premio ×${chuches}` : 'Premio', accion: () => {
        if (!chuches) return ofrecerCompra('chuches', `Sin chuches para ${m.nombre}`);
        inventario.usar('chuches', null, infoItem('chuches').usos);
        mascotas.premio(m);
        sonido.mascota();
        ui.pintarInventario(inventario);
        guardar();
        refrescarMenu();
      }
    },
    {
      icono: '🎾', texto: 'Jugar', accion: () => {
        if (m.energia < 15) {
          ui.aviso(`${m.nombre} está muy cansado, dejadle dormir`, true);
          return;
        }
        mascotas.jugar(m);
        registrar('jugar');
        sonido.mascota();
        guardar();
        refrescarMenu();
      }
    },
    ...(m.sucia > 0.25 ? [{
      icono: '🛁', texto: 'Bañar', accion: async () => {
        ui.cerrarMenu();
        const p = await abrirBano({ juegos, sonido, miniaturas }, m);
        if (p === null || p === undefined) return;
        m.sucia = 0;
        m.manchasVistas = -1;
        m.felicidad = Math.min(100, m.felicidad + 15 + Math.round(p * 15));
        registrar('banar');
        if (mascotas.lista.includes(m)) mascotas.sacudirse(m);
        guardar();
      }
    }] : []),
    {
      icono: '🎀', texto: 'Ropa', accion: () => elegirAccesorio(m)
    },
    {
      icono: '⭐', texto: 'Más', accion: () => mascotas2.abrir(m)
    },
    {
      icono: '✏️', texto: 'Nombre', accion: async () => {
        const nombre = await ui.pedirNombre({ imagen: miniaturas.mascota(m.especie, m.raza), titulo: '¿Cómo se llama?', texto: '', sugerencias: [m.nombre, ...NOMBRES] });
        if (!nombre) return;
        m.nombre = nombre;
        guardar();
        refrescarMenu();
      }
    }
  ];
}

function elegirAccesorio(m) {
  const tengo = inventario.items.filter(i => infoItem(i.id) && infoItem(i.id).accesorio);
  const botones = tengo.map(i => {
    const info = infoItem(i.id);
    return {
      texto: `${ACCESORIOS[info.accesorio]}${i.cantidad > 1 ? ` (${i.cantidad})` : ''}`, tipo: 'primario', accion: () => {
        if (m.accesorio) {
          const viejo = Object.keys(ACCESORIOS).includes(m.accesorio) ? `acc-${m.accesorio}` : null;
          if (viejo) inventario.anadir(viejo, null);
        }
        inventario.quitar(i.id, i.color);
        m.accesorio = info.accesorio;
        ui.pintarInventario(inventario);
        sonido.arreglo();
        mascotas.eventos.particula('✨', m, 3);
        guardar();
      }
    };
  });
  if (m.accesorio) {
    botones.push({
      texto: `Quitar ${ACCESORIOS[m.accesorio].toLowerCase()}`, tipo: 'secundario', accion: () => {
        inventario.anadir(`acc-${m.accesorio}`, null);
        m.accesorio = null;
        ui.pintarInventario(inventario);
        sonido.pop();
        guardar();
      }
    });
  }
  botones.push({ texto: tengo.length ? 'Cerrar' : '🛒 Ir a la tienda', tipo: 'secundario', accion: tengo.length ? null : () => ui.abrirTienda('mascotas') });
  ui.dialogo({
    imagen: miniaturas.mascota(m.especie, m.raza),
    titulo: `Ropa de ${m.nombre}`,
    texto: tengo.length ? 'Elige qué se pone:' : 'No tenéis accesorios. En la tienda (Mascotas) hay lazos, gorritos, gafas…',
    botones,
    columna: true
  });
}

let mascotaMoviendo = null;
function terminarMoverMascota() {
  mascotaMoviendo = null;
  document.body.classList.remove('moviendo-mascota');
  const b = document.getElementById('mover-mascota');
  if (b) b.remove();
}

function empezarMoverMascota(m) {
  mascotaMoviendo = m;
  seleccionarMascota(null);
  if (ui.cerrarMenu) ui.cerrarMenu();
  document.body.classList.add('moviendo-mascota');
  pintarMoverMascota();
}

function pintarMoverMascota() {
  const m = mascotaMoviendo;
  let b = document.getElementById('mover-mascota');
  if (!m) { if (b) b.remove(); return; }
  if (!b) {
    b = document.createElement('div');
    b.id = 'mover-mascota';
    document.body.appendChild(b);
  }
  const actual = estado.habActual || 0;
  const plantas = enPiso() ? [] : habsCasa().map((h, i) => ({ h, i })).filter(({ h, i }) => i !== actual && (i === 0 || tienePlanta(i) || EXTERIORES[h]));
  b.innerHTML = `<b>✋ Arrastrad a ${escaparHtml(m.nombre)} para dejarlo donde queráis</b>${plantas.length ? `<small>o llevadlo a otra planta:</small><div class="mm-plantas">${plantas.map(({ h, i }) => `<button data-i="${i}">${EXTERIORES[h] ? '🌳' : '🛗'} ${tienePlanta(i) && !(i === 0 && !estado.nombreSalon) ? `${nombrePlanta(plantaDe(i))} · ` : ''}${escaparHtml(nombreVisible(i))}</button>`).join('')}</div>` : ''}<button class="mm-cancelar">Listo</button>`;
  b.querySelector('.mm-cancelar').addEventListener('click', () => { sonido.tocar(); terminarMoverMascota(); });
  b.querySelectorAll('.mm-plantas button').forEach(x => x.addEventListener('click', () => {
    const i = Number(x.dataset.i);
    if (!mascotas.lista.includes(m)) { terminarMoverMascota(); return; }
    sonido.tocar();
    cambiarHabitacion(i);
    guardar();
    ui.avisoSuave(`🐾 ${m.nombre} ya está en ${nombreHab(i)}. Arrastradlo para dejarlo donde queráis`);
    setTimeout(pintarMoverMascota, 50);
  }));
}

function soltarMascotaEn(p) {
  const m = mascotaMoviendo;
  if (!m) return false;
  terminarMoverMascota();
  if (!mascotas.lista.includes(m)) return true;
  if (!p) {
    ui.aviso('Tocad el suelo del piso', true);
    return true;
  }
  if (!mascotas.dejarEn(m, p)) {
    sonido.error();
    ui.aviso(`🚫 Ahí no cabe ${m.nombre}`, true);
    return true;
  }
  sonido.pop();
  guardar();
  return true;
}

function seleccionarMascota(m) {
  if (m && paredObjs) paredObjs.deseleccionar();
  mascotaSel = m;
  refrescarMenu();
}

function refrescarMenu() {
  pintarConfirmar();
  if (mascotaSel) ui.abrirMenu(opcionesMascota(mascotaSel), cabeceraMascota(mascotaSel));
  else if (controles && controles.seleccionado) {
    const def = controles.seleccionado.userData.def;
    ui.abrirMenu(opcionesMueble(controles.seleccionado), def.uso ? `<div class="menu-uso"><b>${escaparHtml(def.nombre)}</b><small>💡 ${escaparHtml(def.uso)}</small></div>` : '');
  }
  else if (paredObjs && paredObjs.sel) ui.abrirMenu(paredObjs.opcionesMenu());
  else ui.cerrarMenu();
}

async function elegirRaza() {
  ui.aviso('🐱 Preparando los gatitos…');
  await precargarPelajes(Object.keys(RAZAS));
  const minis = {};
  for (const r of Object.keys(RAZAS)) minis[r] = miniaturas.mascota('gato', r);
  return ui.elegirRaza({ razas: RAZAS, minis, precioBase: ESPECIES.gato.precio, monedas: estado.monedas });
}

async function adoptar(especie, gratis = false, raza = null) {
  const e = ESPECIES[especie];
  if (!e || !activa(especie)) {
    ui.aviso('De momento solo se pueden tener gatitos 🐱', true);
    return false;
  }
  if (e.gato && !raza) {
    if (gratis) raza = razaAlAzar();
    else {
      raza = await elegirRaza();
      if (!raza) return false;
    }
  }
  const precio = raza && RAZAS[raza] ? Math.round(e.precio * RAZAS[raza].mult) : e.precio;
  if (!gratis && estado.monedas < precio) {
    sonido.error();
    ui.aviso('No os llega para adoptarlo', true);
    return false;
  }
  if (raza) await precargarPelajes([raza]);
  const nr = raza && RAZAS[raza] ? RAZAS[raza].nombre : e.nombre;
  const nombre = await ui.pedirNombre({
    imagen: miniaturas.mascota(especie, raza),
    titulo: raza ? `¡Un gatito ${nr.toLowerCase()}!` : `¡Un ${e.nombre.toLowerCase()} nuevo!`,
    texto: `${raza ? RAZAS[raza].texto + '. ' : ''}Ponedle un nombre bonito:`,
    sugerencias: NOMBRES
  });
  if (!nombre) return false;
  if (!gratis) estado.monedas -= precio;
  pista('🐾', `Adopción: ${nr}`);
  ui.cerrarHojas();
  const m = mascotas.adoptar(especie, nombre, raza);
  pareja.recordar(mascotas.todas().length === 1 ? 'mascota' : null, '🐾', `Adoptamos a ${nombre} (${nr.toLowerCase()})`);
  sonido.premio();
  ui.aviso(`🏠 ¡Bienvenido a casa, ${nombre}!`);
  seleccionarMascota(m);
  refrescarHud();
  guardar();
  return true;
}

function mostrarPremio(premio) {
  if (premio.tipo === 'nada') {
    sonido.error();
    ui.dialogo({ titulo: '💨 ¡Nada!', texto: 'Esta vez el ovillo no ha caído en nada. ¡Otra vez será!', botones: [{ texto: 'Vaya…', tipo: 'primario' }] });
    return;
  }
  if (premio.tipo === 'perder') {
    sonido.error();
    ui.dialogo({ titulo: `💸 ¡-${premio.cantidad} monedas!`, texto: premio.cantidad ? 'Uy… el zarpazo ha tirado unas monedas de vuestra hucha debajo del sofá.' : 'Os iba a quitar monedas, pero la hucha estaba vacía. ¡Por los pelos!', botones: [{ texto: 'Qué rabia', tipo: 'primario' }] });
    return;
  }
  if (premio.tipo === 'monedas') {
    sonido.premio();
    ui.dialogo({
      imagen: miniaturas.piezas('premio:monedas', PIEZAS_PREMIO.monedas),
      titulo: `¡+${premio.cantidad} monedas!`,
      texto: 'Directas a vuestra hucha.',
      botones: [{ texto: '¡Genial!', tipo: 'primario' }]
    });
  } else if (premio.tipo === 'ticket') {
    sonido.premio();
    ui.dialogo({
      imagen: miniaturas.piezas('premio:ticket', PIEZAS_PREMIO.ticket),
      titulo: '¡Un ticket extra!',
      texto: 'Podéis volver a tirar gratis.',
      botones: [{ texto: '¡Otra vez!', tipo: 'primario' }]
    });
  } else {
    const info = infoItem(premio.id);
    const r = RAREZAS[premio.rareza];
    const exclusivo = info.rareza && info.enTienda === false;
    sonido.premio();
    ui.dialogo({
      imagen: miniaturas.item(premio.id),
      etiqueta: { texto: r.nombre, color: r.color },
      titulo: info.nombre,
      texto: exclusivo ? '¡Exclusivo del zarpazo! Ya está en vuestro inventario.' : 'Ya está en vuestro inventario.',
      confeti: premio.rareza === 'epico' || premio.rareza === 'legendario',
      botones: [{ texto: '¡Qué bien!', tipo: 'primario' }]
    });
  }
}

const ui = new UI(miniaturas, {
  alSonido(nombre) {
    sonido[nombre]();
  },
  alPrimerToque() {
    sonido.desbloquear();
  },
  alAlternarSonido() {
    sonido.alternar();
  },
  alTrabajar() {
    abrirTrabajar();
  },
  alCambioTrabajo() {
    refrescarTrabajar();
  },
  alMas() {
    mas.abrir();
  },
  alHabitaciones() {
    abrirHabitaciones();
  },
  alMascotasFuera() {
    return mascotas.ausentes.map(m => ({ nombre: m.nombre, especie: m.especie, raza: m.raza, donde: viajes ? viajes.textoPlanta(m.hab) : '', llamar: () => viajes && viajes.llamar(m) }));
  },
  alAcogedor() {
    abrirAcogedor();
  },
  alOfertasExtra() {
    return vida.ofertasHoy();
  },
  alMercadillo() {
    return economia.mercadillo();
  },
  alHayPareja() {
    return sync && sync.activo;
  },
  alRegalar(info, color, precio) {
    pareja.regalar(info, color, precio);
  },
  alProponer(info, color, precio) {
    pareja.proponer(info, color, precio);
  },
  alDesear(info, color) {
    return pareja.alternarDeseo(info, color);
  },
  alEsDeseo(id) {
    return pareja ? pareja.esDeseo(id) : false;
  },
  alClima() {
    const t = temporadaActual();
    const climas = { sol: 'Hace sol', nubes: 'Está nublado', lluvia: 'Está lloviendo', nieve: '¡Está nevando!' };
    const prox = mas.proximaFecha();
    ui.aviso(`${ambiente.icono()} ${ambiente.textoHora()} · ${climas[ambiente.clima] || ''}${t ? ` · ${NOMBRE_TEMPORADA[t]}` : ''}${prox && prox.dias <= 30 ? ` · Faltan ${prox.dias} días para ${prox.texto}` : ''}`);
  },
  alEncargoMedida(id, color, precio) {
    const info = infoItem(id);
    if (estado.monedas < precio) {
      sonido.error();
      ui.aviso('No os llega el dinero', true);
      return false;
    }
    if (pedidosLlenos()) return false;
    estado.monedas -= precio;
    entregas.pedir([{ id, color, cantidad: 1 }], 86400);
    avisarLlegada(86400, info.nombre);
    sonido.comprar();
    refrescarHud();
    ui.aviso(`🧵 ¡Encargado! ${info.nombre} a medida llega mañana. Si tenéis prisa, en 📦 Pedidos podéis traerlo ya con 💎`);
    pareja.recordar('medida', '🧵', `Nuestro primer mueble a medida: ${info.nombre.toLowerCase()}`);
    guardar();
    return true;
  },
  alComprar(info, color, precio, cantidad = 1) {
    return comprarDirecto(info.id, color, precio, cantidad);
  },
  alPedirMascotas() {
    return mascotas.lista;
  },
  alPedirMisiones() {
    return datosMisiones();
  },
  alInfoLimpieza() {
    const pct = suciedad.limpieza();
    const n = suciedad.lista.length;
    if (!n) {
      ui.aviso('✨ ¡La casa está reluciente!');
      return;
    }
    const coste = costeLimpiar();
    ui.dialogo({
      titulo: `🧹 Limpieza ${pct}%`,
      texto: `Hay ${n} cosa${n > 1 ? 's' : ''} por limpiar. Tocadlas para limpiarlas vosotros, o dejadlo todo reluciente al instante con gemas.`,
      botones: [
        { texto: 'Lo limpiamos nosotros', tipo: 'secundario' },
        { texto: `✨ Limpiar ya · 💎 ${coste}`, tipo: 'primario', accion: () => limpiarConGemas() }
      ]
    });
  },
  alGemas() {
    abrirGemas();
  },
  alAdoptar(especie) {
    adoptar(especie);
  },
  alAdoptarMostrador(especie, periodo) {
    adoptar(especie).then(ok => {
      if (!ok) return;
      estado.mostradorAdoptado = periodo;
      guardar();
    });
  },
  alReserva() {
    return estado.reserva || null;
  },
  alHueco() {
    return estado.huecoMostrador || null;
  },
  alReservar(item, hecho) {
    const r = estado.reserva;
    const poner = () => {
      estado.reserva = { id: item.id, precio: item.precio, slot: item.slot ?? 0 };
      guardar();
      ui.aviso(`📌 ${item.nombre} reservado: se queda en el mostrador hasta que lo compréis`);
      hecho();
    };
    if (r && r.id === item.id) {
      estado.reserva = null;
      guardar();
      ui.aviso('📌 Reserva quitada');
      hecho();
      return;
    }
    if (r) {
      const viejo = infoItem(r.id);
      ui.dialogo({
        titulo: '📌 Solo se puede reservar una cosa',
        texto: `Ya tenéis reservado ${viejo ? viejo.nombre : 'otro objeto'}. ¿Lo cambiáis por ${item.nombre}?`,
        botones: [
          { texto: 'Cambiar la reserva', tipo: 'primario', accion: poner },
          { texto: 'Dejarlo como está', tipo: 'secundario' }
        ]
      });
      return;
    }
    poner();
  },
  alReservaComprada(periodo, slot) {
    estado.reserva = null;
    estado.huecoMostrador = { periodo, slot };
    guardar();
  },
  alMascotaVendida(periodo) {
    return estado.mostradorAdoptado === periodo;
  },
  alDeseados() {
    return idsDeseados(true);
  },
  alImprescindibles() {
    const h = estado.historia || 0;
    const pide = { 4: 'cama', 7: 'robot' }[h];
    const lista = pide && !gestor.muebles.some(m => m.userData.def.id === pide) ? [pide] : [];
    if (encargos && encargos.datos().activos.some(e => e.receta) && !tieneCocinaEnCasa()) lista.push('cocina');
    return lista;
  },
  alVerMascota(m) {
    ui.cerrarHojas();
    setTimeout(() => seleccionarMascota(m), 250);
  },
  alPuedeAnuncio(motivo = 'zarpazo') {
    return puedeVerAnuncio(estado, motivo, 2);
  },
  async alVerAnuncio(motivo = 'zarpazo') {
    const ok = await verAnuncio(estado, motivo);
    if (ok && motivo === 'zarpazo') {
      estado.gratis = true;
      ui.tiradaGratis(true);
      guardar();
    }
    return ok;
  },
  alEstadoRuleta() {
    const gato = mascotas.todas().find(m => m.especie === 'gato');
    return { gratis: estado.gratis, tickets: estado.tickets, coste: costeTirada(), monedas: estado.monedas, nombreGato: gato ? gato.nombre : null, razaGato: gato ? gato.raza || null : null };
  },
  alGirar(indiceForzado, op = {}) {
    if (estado.gratis) estado.gratis = false;
    else if (estado.tickets > 0 && (op.conTicket !== false || estado.monedas < costeTirada())) estado.tickets--;
    else if (estado.monedas >= costeTirada()) {
      estado.monedas -= costeTirada();
      pista('🐾', 'Zarpazo');
    }
    else {
      sonido.error();
      ui.aviso('No tenéis tickets ni monedas suficientes', true);
      return null;
    }
    registrar('ruleta');
    const indice = Number.isInteger(indiceForzado) ? indiceForzado : elegirSegmento();
    const premio = resolverPremio(indice);
    const antesMonedas = estado.monedas;
    if (premio.tipo === 'monedas') estado.monedas += premio.cantidad;
    else if (premio.tipo === 'ticket') estado.tickets += premio.cantidad;
    else if (premio.tipo === 'perder') {
      premio.cantidad = Math.min(premio.cantidad, estado.monedas);
      estado.monedas -= premio.cantidad;
    } else if (premio.tipo === 'item') inventario.anadir(premio.id, infoItem(premio.id).colores ? 0 : null);
    guardar();
    ui.monedas(antesMonedas);
    ui.tickets(estado.tickets - (premio.tipo === 'ticket' ? premio.cantidad : 0));
    ui.tiradaGratis(estado.gratis);
    return { indice, premio };
  },
  alBonusZarpazo(b) {
    const antes = estado.monedas;
    estado.monedas += b.monedas || 0;
    estado.tickets += b.tickets || 0;
    guardar();
    ui.monedas(antes);
    ui.tickets(estado.tickets);
  },
  alFinGiro(premio) {
    mostrarPremio(premio);
    ui.pintarInventario(inventario);
    refrescarHud();
  },
  alTocarItem(item, info) {
    if (info.mascota) {
      adoptar(info.mascota, true).then(ok => {
        if (!ok) return;
        inventario.quitar(item.id, item.color);
        ui.pintarInventario(inventario);
        guardar();
      });
      return;
    }
    ui.aviso(info.tipo === 'material' ? info.pista : `Arrastra ${info.nombre.toLowerCase()} hasta la habitación`);
  },
  alAguaRegadera() {
    return estado.regadera || 0;
  },
  alChipReparto() {
    const s = entregas.segundosProximo();
    void s;
    abrirPedidos();
  },
  alEmpezarArrastre(item, info) {
    arrastre = { item, info };
    mascotaSel = null;
    controles.empezarColocacion(item, info);
  },
  alMoverArrastre(x, y, sobreBarra) {
    return controles.moverColocacion(x, y, sobreBarra);
  },
  alSoltarArrastre(x, y, cancelar) {
    const a = arrastre;
    arrastre = null;
    if (a && a.info && a.info.exterior && !exteriorActual() && !cancelar) {
      cancelar = true;
      ui.aviso('🌳 Esto va fuera: id a la terraza o al jardín', true);
    }
    if (a && a.info && a.info.pared) {
      controles.soltarColocacion(x, y, true);
      if (!cancelar && paredObjs.ponerItem(a.item, a.info)) {
        inventario.quitar(a.item.id, a.item.color);
        ui.pintarInventario(inventario);
        registrar('colocar');
        guardar();
      }
      return;
    }
    const r = controles.soltarColocacion(x, y, cancelar);
    if (r.herramienta) {
      ui.pintarInventario(inventario);
      if (r.herramienta.uso === 'llenar') {
        if ((estado.regadera || 0) >= 0.95) { ui.aviso('💧 La regadera ya está llena'); return; }
        llenarRegadera(r.herramienta.mueble).then(() => ui.pintarInventario(inventario));
      } else if (r.herramienta.uso === 'regar') {
        usos.regarDirecto(r.herramienta.mueble).then(ok => {
          if (ok) { sonido.arreglo(); ui.aviso('💧 ¡Planta regada!'); } else if ((estado.regadera || 0) >= 0.08) ui.aviso('🌱 Esta planta ya está regada por hoy');
          ui.pintarInventario(inventario);
        });
      }
      return;
    }
    if (r.minijuego) {
      ui.pintarInventario(inventario);
      jugarMinijuego(r.minijuego);
      return;
    }
    if (r.reparacion) {
      ui.pintarInventario(inventario);
      jugarReparacion(a, r.reparacion);
      return;
    }
    if (r.ok) {
      if (a.info.tipo === 'material') inventario.usar(a.item.id, a.item.color, a.info.usos || 1);
      else inventario.quitar(a.item.id, a.item.color);
      if (r.suciedad) {
        sonido.arreglo();
        ui.particula('✨', x, y, 5);
        ui.aviso('✨ ¡Limpio!');
      } else if (a.info.tipo === 'material') {
        sonido.arreglo();
        ui.particula('✨', x, y, 6);
        ui.aviso(r.objetivo.tipo === 'pared' ? '🖌️ ¡Pared pintada!' : `✨ ${r.objetivo.d.mensaje}`);
        if (guia) guia.evento('arreglar');
      } else {
        sonido.colocar();
        registrar('colocar');
      }
      guardar();
    } else if (r.motivo) {
      sonido.error();
      ui.aviso(r.motivo, true);
    }
    ui.pintarInventario(inventario);
    refrescarHud();
  }
});
iniciarApp(ui);
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('button, [role="button"], .ini-hueco');
  if (!b || b.disabled || b.closest('.teclado, [data-sin-sonido]')) return;
  if (b.closest('#juego, #minijuego, #arcade') && !b.matches('.cerrar, .primario, .in-jugar, .arc-salir, .arc-fuera')) return;
  sonido.tocar();
}, true);
document.addEventListener('pointerdown', () => sonido.desbloquear(), { capture: true, passive: true });

controles = new Controles(canvas, camaraIso, gestor, sala, mascotas, entregas, {
  usoHerramienta: (info, m) => {
    if (info.id !== 'regadera-mano' || !m || !m.userData.def) return null;
    if (FUENTES_AGUA.includes(m.userData.def.como || m.userData.def.id)) return 'llenar';
    if (usos && usos.esPlanta && usos.esPlanta(m)) return 'regar';
    return null;
  },
  distCuadro: r => Math.min(paredObjs ? paredObjs.distancia(r) : Infinity, mas && !visitando ? mas.cuadros.distancia(r) : Infinity),
  moverParedA: r => !!(paredObjs && paredObjs.moverA(r)),
  empezarArrastreMascota(m) {
    seleccionarMascota(null);
    m.origenArrastre = m.grupo.position.clone();
    m.cogida = true;
    m.ruta = [];
    m.alLlegar = null;
    m.encima = null;
    m.dormirHasta = 0;
    m.alturaCama = 0;
    m.estado = 'quieto';
    sonido.pop();
  },
  moverArrastreMascota(m, p) {
    if (!p) return;
    const lx = gestor.lx * 0.5 - 0.35;
    const lz = gestor.lz * 0.5 - 0.35;
    m.grupo.position.x = THREE.MathUtils.clamp(p.x, -lx, (gestor.lx + (gestor.ex || 0)) * 0.5 - 0.35);
    m.grupo.position.z = THREE.MathUtils.clamp(p.z, -lz, lz);
  },
  soltarArrastreMascota(m, p) {
    m.cogida = false;
    const destino = p ? m.grupo.position.clone() : null;
    m.grupo.position.y = 0;
    if (destino && !mascotas.dejarEn(m, destino)) {
      const libre = mascotas.libreChoque();
      let mejor = null;
      for (let r = 0.25; r <= 1.25 && !mejor; r += 0.25) {
        for (let k = 0; k < 12 && !mejor; k++) {
          const q = new THREE.Vector3(destino.x + Math.cos(k * Math.PI / 6) * r, 0, destino.z + Math.sin(k * Math.PI / 6) * r);
          if (libre(q.x, q.z, { r: 0.25 })) mejor = q;
        }
      }
      if (mejor && mascotas.dejarEn(m, mejor)) {
        sonido.pop();
        if (mascotaMoviendo === m) terminarMoverMascota();
        guardar();
        return;
      }
    } else if (destino) {
      sonido.pop();
      if (mascotaMoviendo === m) terminarMoverMascota();
      guardar();
      return;
    }
    if (m.origenArrastre) m.grupo.position.copy(m.origenArrastre).setY(0);
    if (destino) { sonido.error(); ui.aviso(`🚫 Ahí no cabe ${m.nombre}`, true); }
  },
  tocarCuadro: r => {
    if (mas && mas.cuadros.colocando) return mas.cuadros.tocar(r);
    if (paredObjs && paredObjs.tocar(r)) return true;
    return mas && !visitando ? mas.cuadros.tocar(r) : false;
  },
  mundo: r => (visitando ? null : (tocarPaloma(r) || tocarIcono(r) || mascotas.tocarBicho(r) || vida.tocable(r) || (sorpresas && sorpresas.tocable(r)))),
  paredSeleccionada: r => !!(paredObjs && paredObjs.esSeleccionado(r)),
  agarrarPared: r => !!(paredObjs && paredObjs.agarrar(r)),
  moverPared: r => paredObjs && paredObjs.arrastrar(r),
  soltarPared: () => paredObjs && paredObjs.soltar(),
  cancelarPared: () => paredObjs && paredObjs.cancelarArrastre(),
  alAbrirPaquete(p) {
    abrirPaquete(p);
  },
  alPrimerToque() {
    sonido.desbloquear();
  },
  alInteractuar(m) {
    if (m.userData.def.robot && suciedad.depositoRobot(m) >= DEPOSITO_ROBOT) { vaciarRobot(); return; }
    interacciones.tocar(m);
  },
  alInteractuarMascota(m) {
    interacciones.tocarMascota(m);
    pistaMantener('💡 Mantén pulsada una mascota para ver su ficha y cuidarla');
  },
  alAgarrar(m) {
    interacciones.parar(m);
  },
  alSeleccionar(m) {
    if (paredObjs) paredObjs.deseleccionar();
    if (m) {
      mascotaSel = null;
      sonido.tocar();
      mascotas.curiosidad(m.position);
      const d = m.userData;
      const foto = { x0: d.x0, z0: d.z0, rot: d.rot, base: d.base, color: d.color };
      empezarEdicion(m, () => {
        if (!gestor.muebles.includes(m)) return;
        d.color = foto.color;
        gestor.colocar(m, foto.x0, foto.z0, foto.rot, foto.base);
        gestor.aplicarApariencia(m);
      });
    } else if (edicion && edicion.clave !== 'pared') terminarEdicion();
    refrescarMenu();
  },
  alSeleccionarMascota(m) {
    if (m) {
      sonido.mascota();
      mascotas.eventos.particula('💗', m);
    }
    seleccionarMascota(m);
  },
  alCambiar() {
    sonido.colocar();
    guardar();
    marcarEdicion();
  },
  alAviso(texto, error) {
    if (error) sonido.error();
    ui.aviso(texto, error);
  },
  alTocarSuciedad(d) {
    sonido.pop();
    tocarSuciedad(d);
  },
  alTocarDesperfecto(obj) {
    sonido.pop();
    if (obj.tipo === 'pared') {
      const pintada = obj.pintura !== null && obj.pintura !== undefined;
      ui.dialogo({
        imagen: miniaturas.item('pintura-crema'),
        titulo: pintada ? 'Pared pintada' : 'Pared sin pintar',
        texto: pintada ? 'Podéis cambiarle el color cuando queráis con otro bote de pintura.' : 'Está gris y apagada. Con un bote de pintura quedará como nueva.',
        botones: [{ texto: 'Vale', tipo: 'secundario' }, { texto: '🖌️ Ver pinturas', tipo: 'primario', accion: () => ui.abrirTienda('reparar') }]
      });
      return;
    }
    const d = obj.d;
    const mat = infoItem(d.material);
    const tiene = inventario.cantidad(d.material);
    const pedido = entregas.cantidadPedida(d.material);
    const linea = tiene
      ? `Tenéis ${tiene}. Arrastradlo desde el inventario hasta aquí.`
      : pedido
        ? 'Ya lo habéis pedido. Lo subirá el repartidor en el ascensor.'
        : `Cuesta 🪙 ${mat.precio} en la tienda.`;
    ui.dialogo({
      imagen: miniaturas.item(d.material),
      titulo: d.nombre,
      texto: d.descripcion,
      html: `<div class="necesita${tiene || pedido ? ' tienes-ya' : ''}">
        <div><b>${tiene ? '✅' : pedido ? '📦' : '🛠️'} Necesitas: ${mat.nombre}</b>
        <small>${linea}</small></div></div>`,
      botones: tiene || pedido
        ? [{ texto: '¡Entendido!', tipo: 'primario' }]
        : [
            { texto: 'Ahora no', tipo: 'secundario' },
            { texto: `Pedir · 🪙 ${mat.precio}`, tipo: 'primario', desactivado: estado.monedas < mat.precio, accion: () => comprarDirecto(d.material) }
          ]
    });
  }
});


function tocarSuciedad(d) {
  const info = TIPOS_SUCIEDAD[d.tipo];
  const prod = infoItem(info.producto);
  const tiene = inventario.cantidad(info.producto);
  const pedido = entregas.cantidadPedida(info.producto);
  const expres = 120;
  const soluciones = {
    polvo: 'Un robot friegasuelos lo limpia solo. Robi, el robot de limpieza, también.',
    barro: 'Un robot friegasuelos lo limpia solo. Robi, el robot de limpieza, también.',
    caca: 'Con un arenero (gatos, conejos y koalas) o un jardín (perros, pollitos, pingüinos y zorros) no volverá a pasar.',
    pis: 'Se friega con la fregona. Con un arenero (gatos, conejos y koalas) o un jardín (perros y zorros) lo harán en su sitio. El robot friegasuelos también lo limpia.',
    bichos: 'Una trampa para bichos los mantiene lejos para siempre.',
    telarana: 'Robi, el robot de limpieza, también las quita.'
  };
  const botones = [];
  if (tiene) {
    botones.push({
      texto: `🧽 Limpiar a mano (usa 1 de ${tiene})`, tipo: 'primario', accion: () => setTimeout(() => jugarMinijuego(d), 250)
    });
  } else if (!pedido) {
    botones.push({ texto: `Pedir ${prod.nombre.toLowerCase()} · 🪙 ${prod.precio}`, tipo: 'primario', desactivado: estado.monedas < prod.precio, accion: () => comprarDirecto(info.producto) });
  }
  botones.push({
    texto: `⚡ Que lo limpie Robi ya · 🪙 ${expres}`, tipo: 'rosa', desactivado: estado.monedas < expres, accion: () => {
      estado.monedas -= expres;
      pista('🤖', 'Limpieza exprés de Robi');
      sonido.arreglo();
      suciedad.eventos.particula('✨', d.grupo.position, 4);
      suciedad.limpiar(d, 'expres');
    }
  });
  botones.push({ texto: 'Ahora no', tipo: 'secundario' });
  ui.dialogo({
    imagen: miniaturas.item(info.producto),
    titulo: info.nombre,
    texto: d.tipo === 'caca' ? info.descripcion + ' 💩' : info.descripcion,
    html: `<div class="necesita${tiene || pedido ? ' tienes-ya' : ''}"><div><b>${tiene ? '✅' : pedido ? '📦' : '🧽'} A mano: ${prod.nombre}</b>
      <small>${tiene ? 'Limpiad a mano con un minijuego, o arrastradlo encima.' : pedido ? 'Ya está pedido, llegará a la ventana.' : `Cuesta 🪙 ${prod.precio}.`}</small></div></div>
      <div class="solucion">💡 ${soluciones[d.tipo]}</div>`,
    botones,
    columna: true
  });
}

function contexto() {
  const est = sala.estado();
  return {
    arreglado: id => est.arreglos.includes(id),
    tieneMueble: id => gestor.muebles.some(m => m.userData.def.id === id || m.userData.def.como === id),
    paredesPintadas: () => Math.max(est.paredes.filter(p => p !== null && p !== undefined).length, sala.paredesPintadas()),
    numMascotas: () => mascotas.todas().length,
    numMuebles: () => idsEnCasa().filter(id => id !== 'colchon' && id !== 'caja').length,
    limpieza: () => suciedad.limpieza(),
    reformaCompleta: () => nivelCasa() > 0 || (estado.reforma || sala.progreso()).hechos >= (estado.reforma || sala.progreso()).total,
    reformaPct: () => nivelCasa() > 0 ? 1 : (estado.reforma || sala.progreso()).hechos / (estado.reforma || sala.progreso()).total,
    stat: e => (estado.stats && estado.stats[e]) || 0,
    fotosPared: () => (estado.cuadros || []).length,
    conPareja: () => sync && sync.activo,
    acogedor: () => acogedor().total,
    colecciones: () => (estado.colecciones || []).length,
    nivelCasa,
    obras: () => (estado.obras || []).length + partesEdificio() + (estado.tamSalon || estado.salonFilas ? 1 : 0),
    nivelXp: () => nivelXp(),
    racha: () => (estado.racha && estado.racha.n) || 0,
    hora: () => new Date().getHours(),
    trabajosDistintos: () => ((estado.trabajos && estado.trabajos.hechos) || []).length,
    trucosMax: () => Math.max(0, ...mascotas.lista.map(m => TRUCOS.filter(t => (m.trucos[t.id] || 0) >= 3).length)),
    plantasHab: () => gestor.muebles.filter(m => ['planta', 'cactus', 'jarron', 'cerezo', 'rosas', 'maceta-grande', 'monstera', 'bonsai', 'tulipanes', 'huerto'].includes(m.userData.def.id)).length,
    lucesHab: () => gestor.muebles.filter(m => m.userData.def.encendible && m.userData.encendido && m.userData.def.encendible.luz).length,
    objetosHab: () => gestor.muebles.filter(m => !['colchon', 'caja'].includes(m.userData.def.id)).length,
    temporadaColocados: () => idsEnCasa().filter(id => infoItem(id) && infoItem(id).temporada).length,
    novedadesColocadas: () => new Set(idsEnCasa().filter(id => infoItem(id) && infoItem(id).nuevo)).size,
    mismoColorHab: () => {
      const cubos = {};
      for (const m of gestor.muebles) {
        const def = m.userData.def;
        if (!def.colores || m.userData.color === null || m.userData.color === undefined) continue;
        const hex = (def.colores.paleta[m.userData.color] || [])[0];
        if (hex === undefined) continue;
        const col = new THREE.Color(hex);
        const hsl = {};
        col.getHSL(hsl);
        const k = hsl.s < 0.18 ? (hsl.l > 0.75 ? 'blanco' : hsl.l < 0.3 ? 'negro' : 'gris') : `h${Math.round(hsl.h * 10) % 10}`;
        cubos[k] = (cubos[k] || 0) + 1;
      }
      return Math.max(0, ...Object.values(cubos));
    },
    tieneLegendario: () => idsEnCasa().concat(inventario.items.map(i => i.id)).some(id => infoItem(id) && infoItem(id).rareza === 'legendario')
  };
}

function idsEnCasa() {
  const ids = gestor.muebles.map(m => m.userData.def.id);
  (estado.habs || []).forEach((h, i) => {
    if (i !== (estado.habActual || 0) && h) for (const m of h.muebles || []) ids.push(m.id);
  });
  return ids;
}

function acogedor() {
  return calcularAcogedor({
    muebles: gestor.muebles,
    limpieza: suciedad.limpieza(),
    paredesPintadas: sala.paredesPintadas(),
    fotos: mas ? mas.cuadros.enEstaHab().length : 0,
    mascotas: mascotas.lista.length,
    noche: ambiente.esNoche(),
    extras: casa2 ? casa2.extrasAcogedor(gestor.muebles) : []
  });
}

function exteriorDe(nombre, e = estado) {
  if (nombre === 'Azotea' && e.azoteaJardin) return EXTERIORES['Jardín'];
  return EXTERIORES[nombre] || null;
}

function exteriorActual() {
  return exteriorDe(habsCasa()[estado.habActual || 0]);
}

function aplicarEstiloCasa() {
  const casa = CASAS[nivelCasa()];
  const hab = estado.habActual || 0;
  const ext = exteriorActual();
  sala.modoExterior(ext ? ext.tipo : null);
  edificio.ponerTipo(habsCasa()[hab] === 'Azotea' ? 'terraza' : tipoEdificio(ext, nivelCasa()));
  sala.pintarSuelo(ext ? ext.suelo : casa.suelo);
  ui.ponerNivelCasa(nivelCasa());
  ambiente.vista = ['calle', 'calle', 'tejados', 'jardin', 'colinas'][nivelCasa()];
  if (nivelCasa() > 0) {
    sala.completarTodo();
    estado.reforma = { hechos: 10, total: 10 };
  }
  if (enPiso()) sala.pintarParedes(sala.estado().paredes, null);
  else if (nivelCasa() > 0 || hab > 0) sala.pintarParedes(sala.estado().paredes, casa.pared);
  const pill = document.getElementById('pill-hab');
  pill.classList.toggle('oculto', habsCasa().length < 2 && !estado.inversion && nivelCasa() < 1);
  const nh = habsCasa()[hab] || 'Salón';
  pill.textContent = enPiso() ? `${nombreHab(INV)} ▾` : hab === 0 ? (estado.nombreSalon ? `🛗 ${nombrePlanta(plantaDe(0))} · ${estado.nombreSalon} ▾` : `🛗 ${nombreVisible(0)} ▾`) : nh === 'Azotea' ? '🛗 🌇 Azotea ▾' : EXTERIORES[nh] ? `🌳 ${nh} ▾` : !tienePlanta(hab) ? `${iconoHab(nh)} ${nh} ▾` : `🛗 ${nombrePlanta(plantaDe(hab))} · ${nh} ▾`;
  pintarFlechas();
  if (casa2) {
    casa2.aplicar();
    mas.cuadros.terminar(false);
    mas.pintarPared();
  }
}

function miYo() {
  return sync && sync.activo ? sync.yo : 0;
}

function cuartoDe(i) {
  if (estado.cuarto0 === i) return 0;
  if (estado.cuarto1 === i) return 1;
  return null;
}

function puedeSerCuarto(i) {
  const h = habsCasa()[i];
  return i !== 0 && i !== INV && !!h && h !== 'Azotea' && !EXTERIORES[h];
}

function hacerMiCuarto(i) {
  const yo = miYo();
  const k = `cuarto${yo}`;
  if (estado[k] === i) {
    estado[k] = null;
    ui.aviso(`🚪 «${nombreVisible(i)}» ya no es tu cuarto`);
  } else {
    if (cuartoDe(i) !== null) return;
    estado[k] = i;
    sonido.premio();
    ui.aviso(`🚪 ¡«${nombreVisible(i)}» es tu cuarto!`);
    if (window.avisarPareja) window.avisarPareja('cuarto', `🚪 Ha elegido «${nombreVisible(i)}» como su cuarto`);
  }
  guardar();
}

function cambiarHabitacion(i, forzar = false) {
  const actual = estado.habActual || 0;
  if (i === actual && !forzar) return;
  if (i === INV && !estado.inversion) return;
  if (controles.seleccionado) controles.seleccionar(null);
  mascotaSel = null;
  ui.cerrarHojas();
  if (actual === INV && estado.inversion) estado.inversion.acogedor = acogedor().total;
  estado.habs = todasHabitaciones();
  for (const m of [...gestor.muebles]) gestor.quitar(m);
  suciedad.sincronizar([]);
  const pAntes = plantaDe(actual);
  const pDespues = plantaDe(i);
  if (pAntes !== pDespues) {
    animarPlanta = true;
    camaraIso.desfaseY = (pAntes - pDespues) * 3;
    efectoAscensor(pDespues > pAntes ? '▲' : '▼', i === 0 && !estado.nombreSalon ? nombreVisible(0) : `${nombrePlanta(pDespues)} · ${nombreHab(i) || ''}`);
  }
  estado.habActual = i;
  if (mascotaMoviendo && i !== INV && mascotas.lista.includes(mascotaMoviendo)) mascotaMoviendo.hab = i;
  aplicarTam();
  const h = habDe(i) || { muebles: [], suciedad: [], paredes: [null, null, null, null] };
  for (const d of [...(h.muebles || [])].sort((a, b) => a.base - b.base)) gestor.anadir(d.id, d.x0, d.z0, d.rot, d);
  for (const d of h.suciedad || []) suciedad.anadir(d.tipo, d, false);
  if (h.sucio) {
    for (const t of h.sucio) suciedad.anadir(t, null, false);
    delete h.sucio;
  }
  if (i === INV || (i === 0 && nivelCasa() === 0)) {
    sala.pintarParedes(h.paredes, null);
  } else {
    sala.pintarParedes(h.paredes, CASAS[nivelCasa()].pared);
  }
  aplicarEstiloCasa();
  mascotas.ponerPlanta(i);
  for (const m of mascotas.lista) {
    const c = mascotas.celdaLibreAlAzar(mascotas.bloqueadas());
    if (c) m.grupo.position.copy(mascotas.posCelda(c));
    m.ruta = [];
    m.estado = 'quieto';
  }
  if (viajes) viajes.alCambiarPlanta();
  if (mascotaMoviendo) setTimeout(pintarMoverMascota, 50);
  const dueno = cuartoDe(i);
  if (dueno !== null) setTimeout(() => ui.avisoSuave(dueno === miYo() ? '🚪 Estás en tu cuarto' : `🚪 Estás en el cuarto de ${pareja ? pareja.nombre(dueno) : 'tu pareja'}`), 700);
  sonido.pop();
  refrescarHud();
  guardar();
}

function efectoAscensor(flecha, texto) {
  const el = document.createElement('div');
  el.className = 'ascensor-efecto';
  el.innerHTML = `<b>${flecha}</b><span>🛗 ${texto}</span>`;
  document.body.appendChild(el);
  sonido.tono(660, 0, 0.12, { tipo: 'sine', volumen: 0.05 });
  sonido.tono(880, 0.5, 0.25, { tipo: 'sine', volumen: 0.05 });
  setTimeout(() => el.classList.add('fuera'), 650);
  setTimeout(() => el.remove(), 1300);
}

function precioPlanta(sinOferta = false) {
  return Math.round((3000 * Math.pow(1.5, estado.comprasPlantas || 0) * (sinOferta ? 1 : multOferta('planta'))) / 50) * 50;
}

function htmlPrecio(nuevo, viejo, icono = '🪙') {
  if (!viejo || viejo <= nuevo) return `${icono} ${nuevo}`;
  return `<s class="precio-antes">${viejo}</s> <b class="precio-oferta">${icono} ${nuevo}</b> <em class="etq-pct">-${Math.max(5, Math.round((1 - nuevo / viejo) * 20) * 5)}%</em>`;
}
window.htmlPrecio = htmlPrecio;

function bannerOferta(tipos) {
  const o = ofertaDe(new Date());
  if (!tipos.includes(o.id)) return '';
  return `<div class="oferta-banner"><span>${o.icono}</span><div><b>🏷️ Oferta de hoy · -${o.pct}%</b><small>${o.titulo.replace(/^Oferta de hoy: /, '')}. Los precios rebajados están marcados abajo.</small></div></div>`;
}

function comprarPlanta(n) {
  if (visitando) return;
  const precio = precioPlanta();
  const habs = habsCasa();
  if (n === PLANTA_AZOTEA) {
    ui.dialogo({
      titulo: '🌇 La azotea',
      texto: `Todo el tejado para vosotros: una terraza enorme al aire libre encima del edificio, para piscina, barbacoa y tumbonas. Cuesta 🪙 ${PRECIO_AZOTEA}.`,
      botones: [
        { texto: `Comprar · 🪙 ${PRECIO_AZOTEA}`, tipo: 'primario', accion: () => setTimeout(() => confirmarPlanta(n, 'Azotea', PRECIO_AZOTEA), 200) },
        { texto: 'Ahora no', tipo: 'secundario' }
      ]
    });
    return;
  }
  let nombre = n === 0 ? 'El bajo' : `Planta ${nombrePlanta(n)}`;
  let k = 2;
  while (habs.includes(nombre)) nombre = `${n === 0 ? 'El bajo' : `Planta ${nombrePlanta(n)}`} ${k++}`;
  ui.dialogo({
    titulo: n === 0 ? '🔑 El bajo' : `🔑 La ${nombrePlanta(n)} planta`,
    texto: `Una planta vacía para estrenar. La podéis ampliar, decorar y usar para lo que queráis${n === 0 ? ' (está a pie de calle: garaje, tienda, taller…)' : ''}. Cuesta 🪙 ${precio}.`,
    botones: [
      { texto: `Comprar · 🪙 ${precio}`, tipo: 'primario', accion: () => setTimeout(() => confirmarPlanta(n, nombre, precio), 200) },
      { texto: 'Ahora no', tipo: 'secundario' }
    ]
  });
}

function confirmarPlanta(n, nombre, precio) {
  if (estado.monedas < precio) {
    sonido.error();
    ui.aviso(`Os faltan 🪙 ${precio - estado.monedas} para esta planta`, true);
    return;
  }
  asegurarPlantas();
  if (n === PLANTA_AZOTEA ? habsCasa().includes('Azotea') : (Object.values(estado.plantas).includes(n) || n === PLANTA_SALON || habsCasa().includes(nombre))) return;
  estado.habs = todasHabitaciones();
  estado.monedas -= precio;
  pista('🔑', `Planta ${nombrePlanta(n)}: ${nombre}`);
  if (!estado.ampliaciones) estado.ampliaciones = [];
  if (!habsCasa().includes(nombre)) estado.ampliaciones.push(nombre);
  if (n !== PLANTA_AZOTEA) {
    estado.plantas[nombre] = n;
    if (!estado.tamPlantas) estado.tamPlantas = {};
    estado.tamPlantas[nombre] = 0;
    estado.comprasPlantas = (estado.comprasPlantas || 0) + 1;
  }
  estado.habs = todasHabitaciones();
  registrar('obra');
  if (experiencia) experiencia.ganar(80);
  pareja.recordar(null, iconoHab(nombre), n === PLANTA_AZOTEA ? 'Compramos la azotea del edificio' : `${n === 0 ? 'Compramos el bajo' : `Compramos la ${nombrePlanta(n)} planta`}${/^(planta \d+ª?|el bajo)$/i.test(nombre) ? '' : ` para ${nombre.toLowerCase()}`}`);
  sonido.premio();
  guardar();
  refrescarHud();
  const i = habsCasa().indexOf(nombre);
  if (i >= 0) setTimeout(() => cambiarHabitacion(i), 250);
  setTimeout(() => ui.aviso(n === PLANTA_AZOTEA ? '🎉 ¡La azotea es vuestra! 🌇' : `🎉 ¡${n === 0 ? 'El bajo es vuestro' : `La ${nombrePlanta(n)} planta es vuestra`}! Ponedle nombre desde el ascensor`), 1400);
  resaltarFlechas = Date.now() + 9000;
  setTimeout(pintarFlechas, 1600);
}

const AREA_NIVEL = [[16, 1], [20, 2], [25, 4], [36, 7], [49, 11], [64, 16], [81, 22]];
function nivelArea(area) {
  for (const [a, n] of AREA_NIVEL) if (area <= a) return n;
  return 99;
}

function maxLado(i) {
  return i === 0 ? 9 : 8;
}

function precioAmpliacion(i, a, f, na, nf, sinOferta = false) {
  const extra = na * nf - a * f;
  const base = i === 0 ? 300 : 260;
  return Math.max(500, Math.round((base + 12 * Math.max(0, na * nf - 16)) * extra * (sinOferta ? 1 : multOferta('ampliar')) / 50) * 50);
}

function ponerTamHab(i, a, f) {
  if (i === 0) {
    estado.tamSalon = [a, f];
    let k = 0;
    TAM_SALON.forEach(([x, y], j) => { if (x * y <= a * f) k = j; });
    estado.salonFilas = Math.max(estado.salonFilas || 0, k);
    return;
  }
  const nombre = habsCasa()[i];
  if (!estado.tamPlantasDim) estado.tamPlantasDim = {};
  estado.tamPlantasDim[nombre] = [a, f];
}

let modoAmpliar = null;
const LADOS_AMPLIAR = {
  izq: { eje: 0, celdas: [1, 0], pared: [0.5, 0], flecha: '◀' },
  der: { eje: 0, celdas: [-1, 0], pared: [-0.5, 0], flecha: '▶' },
  fondo: { eje: 1, celdas: [0, 1], pared: [0, 0.5], flecha: '▲' },
  frente: { eje: 1, celdas: [0, -1], pared: [0, -0.5], flecha: '▼' }
};

function puedeAmpliarAqui() {
  const i = estado.habActual || 0;
  const nombre = habsCasa()[i];
  return !visitando && i !== INV && !!nombre && !EXTERIORES[nombre] && nombre !== 'Azotea' && (i === 0 || tienePlanta(i));
}

function ampliarPlanta() {
  abrirAmpliar();
}

function abrirAmpliar() {
  if (!puedeAmpliarAqui()) {
    ui.aviso('Aquí no se puede ampliar', true);
    return;
  }
  ui.cerrarHojas();
  cerrarAmpliar();
  const capa = document.createElement('div');
  capa.id = 'modo-ampliar';
  capa.innerHTML = `<div class="amp-cab"><b></b><small>Tocad una flecha para ampliar hacia ese lado</small><button class="primario amp-hecho">Hecho</button></div>${Object.entries(LADOS_AMPLIAR).map(([k, l]) => `<button class="amp-flecha" data-lado="${k}"><i class="amp-giro"><svg viewBox="0 0 64 40"><path class="amp-sombra" d="M6 8 L26 20 L6 32 M30 8 L50 20 L30 32"/><path class="amp-trazo" d="M6 8 L26 20 L6 32 M30 8 L50 20 L30 32"/></svg></i><small></small></button>`).join('')}`;
  document.body.appendChild(capa);
  modoAmpliar = { capa, i: estado.habActual || 0 };
  camaraIso.reiniciar();
  capa.querySelector('.amp-hecho').addEventListener('click', () => { sonido.tocar(); cerrarAmpliar(); });
  capa.querySelectorAll('.amp-flecha').forEach(b => b.addEventListener('click', () => pedirAmpliar(b.dataset.lado)));
  pintarAmpliar();
}

function cerrarAmpliar() {
  if (modoAmpliar && modoAmpliar.capa) modoAmpliar.capa.remove();
  modoAmpliar = null;
}

function datosLado(lado) {
  const i = modoAmpliar.i;
  const [a, f] = tamHab(i);
  const l = LADOS_AMPLIAR[lado];
  const na = l.eje === 0 ? a + 1 : a;
  const nf = l.eje === 1 ? f + 1 : f;
  const patio = i === 0 && patioActual();
  let bloqueo = null;
  if ((l.eje === 0 ? na : nf) > maxLado(i)) bloqueo = 'Máximo';
  else if (lado === 'der' && patio) bloqueo = 'Jardín';
  else if (i === 0 && nivelXp() < nivelArea(na * nf)) bloqueo = `🔒 Nivel ${nivelArea(na * nf)}`;
  return { i, a, f, na, nf, bloqueo, precio: precioAmpliacion(i, a, f, na, nf), antes: precioAmpliacion(i, a, f, na, nf, true) };
}

function pintarAmpliar() {
  if (!modoAmpliar) return;
  const { capa, i } = modoAmpliar;
  const [a, f] = tamHab(i);
  capa.querySelector('.amp-cab b').textContent = `📐 Ampliar ${nombreHab(i)} · ${a}×${f} m`;
  for (const b of capa.querySelectorAll('.amp-flecha')) {
    const d = datosLado(b.dataset.lado);
    b.classList.toggle('bloqueada', !!d.bloqueo);
    b.querySelector('small').innerHTML = d.bloqueo || `+1 m · ${htmlPrecio(d.precio, d.antes)}`;
  }
}

function moverAmpliar() {
  if (!modoAmpliar) return;
  if ((estado.habActual || 0) !== modoAmpliar.i || visitando || enMenu()) { cerrarAmpliar(); return; }
  const W = sala.ancho() / 2;
  const D = sala.fondo() / 2;
  const pts = { izq: [-W - 0.55, 0], der: [W + 0.55, 0], fondo: [0, -D - 0.55], frente: [0, D + 0.55] };
  for (const b of modoAmpliar.capa.querySelectorAll('.amp-flecha')) {
    const [x, z] = pts[b.dataset.lado];
    const p = pantalla(new THREE.Vector3(x, 0.4, z));
    const n = Math.hypot(x, z) || 1;
    const q = pantalla(new THREE.Vector3(x + x / n * 0.8, 0.4, z + z / n * 0.8));
    const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    const medio = (b.offsetWidth || 120) / 2 + 6;
    b.style.left = `${Math.max(medio, Math.min(innerWidth - medio, p.x))}px`;
    b.style.top = `${p.y}px`;
    b.style.setProperty('--ang', `${ang.toFixed(1)}deg`);
  }
}

function pedirAmpliar(lado) {
  if (!modoAmpliar) return;
  sonido.tocar();
  const d = datosLado(lado);
  if (d.bloqueo) {
    sonido.error();
    ui.aviso(d.bloqueo === 'Máximo' ? `No se puede ampliar más hacia ese lado (máximo ${maxLado(d.i)} m)` : d.bloqueo === 'Jardín' ? 'Por ese lado está el jardín' : `Para ampliar más hace falta el nivel ${nivelArea(d.na * d.nf)}`, true);
    return;
  }
  ui.dialogo({
    prisa: true,
    titulo: `📐 Ampliar ${nombreHab(d.i)}`,
    texto: `Pasará de ${d.a}×${d.f} a ${d.na}×${d.nf} m, ganando sitio por ${({ izq: 'la izquierda', der: 'la derecha', fondo: 'el fondo', frente: 'delante' })[lado]}. Cuesta 🪙 ${d.precio}${d.antes > d.precio ? ` (antes 🪙 ${d.antes}, oferta de hoy)` : ''}.`,
    botones: [
      { texto: 'Ahora no', tipo: 'secundario' },
      { texto: `📐 Ampliar · 🪙 ${d.precio}`, tipo: 'primario', accion: () => hacerAmpliar(lado) }
    ]
  });
}

function hacerAmpliar(lado) {
  if (!modoAmpliar) return;
  const d = datosLado(lado);
  if (d.bloqueo) return;
  if (estado.monedas < d.precio) {
    sonido.error();
    ui.aviso(`Os faltan 🪙 ${d.precio - estado.monedas}`, true);
    return;
  }
  const l = LADOS_AMPLIAR[lado];
  estado.monedas -= d.precio;
  pista('📐', `Ampliar ${nombreHab(d.i)}`);
  ponerTamHab(d.i, d.na, d.nf);
  aplicarTam();
  const [cx, cz] = l.celdas;
  for (const m of gestor.muebles) {
    const u = m.userData;
    gestor.colocar(m, u.x0 + cx, u.z0 + cz, u.rot, u.base);
  }
  const [dx, dz] = l.pared;
  for (const m of mascotas.lista) {
    m.grupo.position.x += dx;
    m.grupo.position.z += dz;
  }
  const k = `${nivelCasa()}-${estado.habActual || 0}`;
  const moverPared = o => {
    if (o.hab !== k) return;
    if (o.pared === 0) o.x += dx;
    else if (o.pared === 1) o.x -= dx;
    else if (o.pared === 2) o.x -= dz;
    else if (o.pared === 3) o.x += dz;
  };
  (estado.paredObjs || []).forEach(moverPared);
  (estado.cuadros || []).forEach(moverPared);
  for (const s2 of suciedad.lista) {
    if (!s2.grupo) continue;
    s2.grupo.position.x += dx;
    s2.grupo.position.z += dz;
  }
  registrar('obra');
  sonido.premio();
  ui.confeti();
  ui.aviso(`📐 ¡${nombreHab(d.i)} ahora mide ${d.na}×${d.nf} m!`);
  refrescarHud();
  guardar();
  pintarAmpliar();
  sacarDelAscensor();
}

function abrirHabitaciones() {
  if (visitando) return;
  asegurarPlantas();
  const actual = estado.habActual || 0;
  const habs = habsCasa();
  const porPlanta = {};
  habs.forEach((h, i) => {
    if (EXTERIORES[h]) return;
    if (i !== 0 && (!estado.plantas || estado.plantas[h] === undefined)) return;
    porPlanta[plantaDe(i)] = i;
  });
  const precio = precioPlanta();
  const filas = [];
  const iAzotea = habs.indexOf('Azotea');
  if (iAzotea >= 0) filas.push(`<button class="asc-planta mia${iAzotea === actual ? ' aqui' : ''}" data-i="${iAzotea}"><em>🌇</em><span>🌇 Azotea</span><small>${iAzotea === actual ? '📍 Estáis aquí' : 'Al aire libre'}</small></button>`);
  else filas.push(`<button class="asc-planta libre" data-n="${PLANTA_AZOTEA}"><em>🌇</em><span>🔑 Azotea</span><small>🪙 ${PRECIO_AZOTEA}</small></button>`);
  const techo = Math.max(TECHO_EDIFICIO, ...Object.keys(porPlanta).map(Number));
  for (let n = techo; n >= 0; n--) {
    const i = porPlanta[n];
    if (i !== undefined) {
      const aqui = i === actual;
      const dueno = cuartoDe(i);
      const etq = dueno === null ? '' : ` <i class="asc-cuarto">🚪 ${dueno === miYo() ? 'Tu cuarto' : `de ${escaparHtml(pareja ? pareja.nombre(dueno) : '')}`}</i>`;
      filas.push(`<button class="asc-planta mia${aqui ? ' aqui' : ''}" data-i="${i}"><em>${nombrePlanta(n)}</em><span>${i === 0 ? '🏠' : iconoHab(habs[i])} ${escaparHtml(nombreVisible(i))}${etq}</span><small>${aqui ? '📍 Estáis aquí' : `${tamHab(i).join('×')}`}</small></button>`);
    } else {
      filas.push(`<button class="asc-planta libre" data-n="${n}"><em>${nombrePlanta(n)}</em><span>🔑 Se vende</span><small>${htmlPrecio(precio, precioPlanta(true))}</small></button>`);
    }
  }
  const otras = habs.map((h, i) => ({ h, i })).filter(({ h, i }) => i !== 0 && h !== 'Azotea' && (EXTERIORES[h] || !estado.plantas || estado.plantas[h] === undefined));
  const extra = [
    ...otras.map(({ h, i }) => `<button class="asc-extra" data-i="${i}">${i === actual ? '📍 ' : ''}${EXTERIORES[h] ? '🌳' : iconoHab(h)} ${h}${cuartoDe(i) === null ? '' : ` · 🚪 ${cuartoDe(i) === miYo() ? 'tu cuarto' : `de ${escaparHtml(pareja ? pareja.nombre(cuartoDe(i)) : '')}`}`}</button>`),
    ...(estado.inversion ? [`<button class="asc-extra" data-i="${INV}">${actual === INV ? '📍 ' : ''}${nombreHab(INV)}</button>`] : [])
  ];
  const nombreAct = habs[actual];
  const paso = estado.tamPlantas && nombreAct ? estado.tamPlantas[nombreAct] ?? 1 : 1;
  const ampliable = puedeAmpliarAqui();
  const renombrable = actual !== INV && nombreAct && nombreAct !== 'Azotea' && (actual === 0 || ((estado.ampliaciones || []).includes(nombreAct) && tienePlanta(actual)));
  ui.abrirGen('🛗 Ascensor', `
    <p class="gen-intro">Cada planta del edificio es una habitación. Tocad una para ir, o comprad las que están a la venta.</p>
    ${bannerOferta(['planta'])}
    <div class="ascensor">${filas.join('')}</div>
    ${extra.length ? `<h4 class="gen-sub">Otros sitios</h4><div class="asc-extras">${extra.join('')}</div>` : ''}
    <button class="boton secundario asc-social">🏘️ Social · visitar vecinos y amigos</button>
    ${renombrable ? `<button class="boton secundario asc-nombre">✏️ Cambiar el nombre de «${escaparHtml(nombreVisible(actual))}»</button>` : ''}
    ${botonCuarto(actual)}`);
  const caja = document.getElementById('gen-cuerpo') || document;
  caja.querySelectorAll('.asc-planta.mia, .asc-extra').forEach(b => b.addEventListener('click', () => {
    sonido.tocar();
    const i = Number(b.dataset.i);
    ui.cerrarHojas();
    if (i !== actual) setTimeout(() => cambiarHabitacion(i), 150);
  }));
  caja.querySelectorAll('.asc-planta.libre').forEach(b => b.addEventListener('click', () => {
    sonido.tocar();
    ui.cerrarHojas();
    setTimeout(() => comprarPlanta(Number(b.dataset.n)), 200);
  }));
  void ampliable;
  void paso;
  const soc = caja.querySelector('.asc-social');
  if (soc) soc.addEventListener('click', () => { sonido.tocar(); ui.cerrarHojas(); setTimeout(() => social.abrir(), 250); });
  const ren = caja.querySelector('.asc-nombre');
  if (ren) ren.addEventListener('click', () => { sonido.tocar(); ui.cerrarHojas(); setTimeout(() => renombrarPlanta(actual), 200); });
  const cuarto = caja.querySelector('.asc-mi-cuarto');
  if (cuarto) cuarto.addEventListener('click', () => { hacerMiCuarto(actual); abrirHabitaciones(); });
}

function botonCuarto(i) {
  if (!puedeSerCuarto(i)) return '';
  const dueno = cuartoDe(i);
  if (dueno === miYo()) return `<button class="boton secundario asc-mi-cuarto">🚪 Que «${escaparHtml(nombreVisible(i))}» deje de ser mi cuarto</button>`;
  if (dueno !== null) return `<p class="gen-intro">🚪 «${escaparHtml(nombreVisible(i))}» es el cuarto de ${escaparHtml(pareja ? pareja.nombre(dueno) : '')}.</p>`;
  const yaTengo = typeof estado[`cuarto${miYo()}`] === 'number' && puedeSerCuarto(estado[`cuarto${miYo()}`]);
  return `<button class="boton secundario asc-mi-cuarto">🚪 Hacer de «${escaparHtml(nombreVisible(i))}» mi cuarto${yaTengo ? ' (cambiar de cuarto)' : ''}</button>`;
}

function renombrarPlanta(i) {
  if (i === 0) {
    ui.dialogo({
      titulo: '✏️ Nombre de la planta',
      html: `<input id="nombre-planta" class="campo-texto" maxlength="20" value="${escaparHtml(nombreVisible(0))}" placeholder="Salón, nuestro piso, la guarida…">`,
      botones: [
        { texto: 'Guardar', tipo: 'primario', accion: () => {
          const campo = document.getElementById('nombre-planta');
          const nuevo = (campo ? campo.value : '').trim().replace(/\s+/g, ' ').slice(0, 20);
          if (!nuevo) return;
          estado.nombreSalon = nuevo === `${nombrePlanta(PLANTA_SALON)} planta` ? undefined : nuevo;
          guardar();
          aplicarTam();
          aplicarEstiloCasa();
          refrescarHud();
          ui.aviso(`✏️ Ahora se llama «${nombreVisible(0)}»`);
        } },
        { texto: 'Cancelar', tipo: 'secundario' }
      ]
    });
    setTimeout(() => { const c = document.getElementById('nombre-planta'); if (c) { c.focus(); c.select(); } }, 250);
    return;
  }
  const viejo = habsCasa()[i];
  if (!viejo || !(estado.ampliaciones || []).includes(viejo)) return;
  ui.dialogo({
    titulo: '✏️ Nombre de la planta',
    html: `<input id="nombre-planta" class="campo-texto" maxlength="20" value="${escaparHtml(viejo)}" placeholder="Cocina, gimnasio, cuarto del bebé…">`,
    botones: [
      { texto: 'Guardar', tipo: 'primario', accion: () => {
        const campo = document.getElementById('nombre-planta');
        const nuevo = (campo ? campo.value : '').trim().replace(/\s+/g, ' ').slice(0, 20);
        if (!nuevo || nuevo === viejo) return;
        if (habsCasa().includes(nuevo) || EXTERIORES[nuevo] || nuevo === 'Salón') { ui.aviso('Ya hay un sitio con ese nombre', true); return; }
        estado.ampliaciones = estado.ampliaciones.map(x => x === viejo ? nuevo : x);
        for (const mapa of [estado.plantas, estado.tamPlantas]) {
          if (mapa && mapa[viejo] !== undefined) { mapa[nuevo] = mapa[viejo]; delete mapa[viejo]; }
        }
        guardar();
        aplicarTam();
        aplicarEstiloCasa();
        refrescarHud();
        ui.aviso(`✏️ Ahora se llama «${nuevo}»`);
      } },
      { texto: 'Cancelar', tipo: 'secundario' }
    ]
  });
  setTimeout(() => { const c = document.getElementById('nombre-planta'); if (c) { c.focus(); c.select(); } }, 250);
}

let resaltarFlechas = 0;
function plantasVecinas() {
  const eV = estadoVisita();
  if (eV) {
    const actual = social.visita.hab || 0;
    if (!tienePlanta(actual, eV)) return {};
    const p = plantaDe(actual, eV);
    let arriba = null;
    let abajo = null;
    habsCasa(eV).forEach((h, i) => {
      if (i === actual || !tienePlanta(i, eV)) return;
      const q = plantaDe(i, eV);
      if (q > p && (!arriba || q < arriba.p)) arriba = { i, p: q, h };
      if (q < p && (!abajo || q > abajo.p)) abajo = { i, p: q, h };
    });
    return { arriba, abajo };
  }
  if (visitando || estado.habActual === INV || !estado.plantas) return {};
  const actual = estado.habActual || 0;
  if (!tienePlanta(actual)) return {};
  const p = plantaDe(actual);
  let arriba = null;
  let abajo = null;
  habsCasa().forEach((h, i) => {
    if (i === actual || !tienePlanta(i)) return;
    const q = plantaDe(i);
    if (q > p && (!arriba || q < arriba.p)) arriba = { i, p: q, h };
    if (q < p && (!abajo || q > abajo.p)) abajo = { i, p: q, h };
  });
  return { arriba, abajo };
}

function pintarFlechas() {
  let caja = document.getElementById('flechas-planta');
  if (!caja) {
    caja = document.createElement('div');
    caja.id = 'flechas-planta';
    caja.innerHTML = '<button class="fp-arriba"></button><button class="fp-abajo"></button>';
    document.body.appendChild(caja);
    caja.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.i);
      if (Number.isNaN(i)) return;
      sonido.tocar();
      resaltarFlechas = 0;
      if (visitando) social.irHab(i);
      else cambiarHabitacion(i);
    }));
  }
  const { arriba, abajo } = plantasVecinas();
  for (const [sel, d, f] of [['.fp-arriba', arriba, '▲'], ['.fp-abajo', abajo, '▼']]) {
    const b = caja.querySelector(sel);
    b.classList.toggle('oculto', !d);
    if (d) {
      b.dataset.i = d.i;
      b.innerHTML = `<b>${f}</b><small>${nombrePlanta(d.p)}</small>`;
      b.title = d.h;
    }
  }
  caja.classList.toggle('resalta', Date.now() < resaltarFlechas);
  caja.classList.toggle('oculto', !arriba && !abajo);
}
setInterval(() => {
  const caja = document.getElementById('flechas-planta');
  if (caja) caja.classList.toggle('escondida', UI.ocupado() || !!document.getElementById('modo-foto') || !!document.querySelector('.hoja.abierta, .pantalla.abierta, #dialogo.abierto, #modo-ampliar') || (camaraIso && camaraIso.lejos));
  if (caja && Date.now() > resaltarFlechas) caja.classList.remove('resalta');
}, 500);

function nada() {
}

function abrirHabitacionesViejo() {
  const casa = CASAS[nivelCasa()];
  const actual = estado.habActual || 0;
  ui.dialogo({
    titulo: `${casa.icono} ${casa.nombre}`,
    texto: '¿A qué habitación vamos?',
    botones: [
      ...habsCasa().map((h, i) => ({ texto: `${i === actual ? '📍 ' : ''}${h}`, tipo: i === actual ? 'secundario' : 'primario', accion: () => setTimeout(() => cambiarHabitacion(i), 200) })),
      ...(estado.inversion ? [{ texto: `${actual === INV ? '📍 ' : ''}${nombreHab(INV)}`, tipo: actual === INV ? 'secundario' : 'primario', accion: () => setTimeout(() => cambiarHabitacion(INV), 200) }] : [])
    ],
    columna: true
  });
}

function abrirAcogedor() {
  const a = acogedor();
  ui.dialogo({
    titulo: `🕯️ Acogedor: ${a.total}/100`,
    texto: 'Lo cómoda y bonita que está esta habitación.',
    html: `<div class="acogedor-lista">${a.partes.map(p => `<div class="${p.valor >= p.max ? 'lleno' : ''}"><span>${p.texto}</span><i><b style="width:${Math.round(p.valor / p.max * 100)}%"></b></i>${p.valor < p.max ? `<small>💡 ${p.consejo}</small>` : ''}</div>`).join('')}</div>`,
    botones: [{ texto: '¡Vamos a mejorarla!', tipo: 'primario' }]
  });
}

const OBRAS_VISIBLES = OBRAS.filter(o => o.exterior && o.id !== 'terraza');

function plantaLibre() {
  asegurarPlantas();
  const usadas = new Set([PLANTA_SALON, ...Object.values(estado.plantas || {})]);
  const n = ORDEN_PLANTAS.find(k => !usadas.has(k));
  if (n !== undefined) return n;
  return habsCasa().includes('Azotea') ? null : PLANTA_AZOTEA;
}

function subObras() {
  const n = nivelXp();
  const sig = OBRAS_VISIBLES.find(o => !obraHecha(o));
  if (!sig) return 'Casa completa';
  const prog = estado.reforma || sala.progreso();
  if (nivelCasa() === 0 && prog.hechos < prog.total) return 'Primero terminad la reforma del piso';
  return n >= sig.nivel ? `Disponible: ${sig.nombre}` : `${sig.nombre} en el nivel ${sig.nivel}`;
}

function abrirObras(atras = null) {
  const n = nivelXp();
  const reformada = contexto().reformaCompleta();
  const cuerpo = ui.abrirGen('🏗️ Obras', `
    <p class="gen-intro">Vuestro piso crece con vosotros: ampliadlo con las flechas o comprad más plantas del edificio. Las plantas nuevas llegan sin pintar y hechas un asco.</p>
    ${reformada ? '' : '<p class="gen-intro obra-aviso">🔨 Primero terminad de reformar el piso.</p>'}
    <div class="casas-lista">${(() => {
      const libre = plantaLibre();
      if (libre === null) return `<div class="casa-fila siguiente"><span>📐</span><div><b>Ampliar ${puedeAmpliarAqui() ? (estado.habActual || 0) === 0 ? sitioPrincipal() : `«${nombreHab(estado.habActual || 0)}»` : sitioPrincipal()}</b><small>Elegid hacia qué lado crece con las flechas · ahora ${tamHab(puedeAmpliarAqui() ? estado.habActual || 0 : 0).join('×')} m</small><button class="primario amp-salon">📐 Ampliar</button></div><em></em></div><div class="casa-fila pasada"><span>🏢</span><div><b>Todo el edificio es vuestro</b><small>No quedan plantas a la venta</small></div><em>✅</em></div>`;
      const precio = libre === PLANTA_AZOTEA ? PRECIO_AZOTEA : precioPlanta();
      const pie = !reformada ? '<small class="falta">Terminad antes la reforma</small>' : `<button class="primario comprar-planta">🛗 Elegir planta en el ascensor</button>`;
      return `<div class="casa-fila siguiente"><span>📐</span><div><b>Ampliar ${puedeAmpliarAqui() ? (estado.habActual || 0) === 0 ? sitioPrincipal() : `«${nombreHab(estado.habActual || 0)}»` : sitioPrincipal()}</b><small>Elegid hacia qué lado crece con las flechas · ahora ${tamHab(puedeAmpliarAqui() ? estado.habActual || 0 : 0).join('×')} m</small><button class="primario amp-salon">📐 Ampliar</button></div><em></em></div><div class="casa-fila siguiente"><span>🏢</span><div><b>${libre === PLANTA_AZOTEA ? 'Comprar la azotea' : 'Comprar una planta'}</b><small>${libre === PLANTA_AZOTEA ? 'Lo más alto del edificio, al aire libre' : 'Una planta vacía del edificio para lo que queráis. Luego le ponéis nombre desde el ascensor'} · ${libre === PLANTA_AZOTEA ? `🪙 ${precio}` : htmlPrecio(precio, precioPlanta(true))}</small>${pie}</div><em></em></div>`;
    })()}${OBRAS_VISIBLES.map(o => {
      const hecha = obraHecha(o);
      const bloqueada = n < o.nivel;
      let pie;
      if (hecha) pie = '<small>Ya es vuestra</small>';
      else if (bloqueada) pie = `<small class="falta">🔒 Se desbloquea en el nivel ${o.nivel}</small>`;
      else if (o.filas && (estado.salonFilas || 0) < o.filas - 1) pie = '<small class="falta">Antes haced la ampliación anterior</small>';
      else if (o.id === 'jardin' && !habsCasa().includes('Azotea')) pie = '<small class="falta">🌇 Antes comprad la azotea</small>';
      else if (o.patioFilas && (!estado.patio || (estado.patioFilas || 0) < o.patioFilas - 1)) pie = `<small class="falta">${estado.patio ? 'Antes haced la ampliación anterior' : 'Antes haced la terraza'}</small>`;
      else if (!reformada) pie = '<small class="falta">Terminad antes la reforma</small>';
      else if (estado.monedas < o.precio) pie = `<small class="falta">Os faltan 🪙 ${o.precio - estado.monedas}</small>`;
      else pie = `<button class="primario obra" data-id="${o.id}">🏗️ Hacer obra · 🪙 ${o.precio}</button>`;
      return `<div class="casa-fila ${hecha ? 'pasada' : bloqueada ? 'bloqueada' : 'siguiente'}"><span>${o.icono}</span><div><b>${o.nombre}</b><small>${o.texto} · 🪙 ${o.precio}</small>${pie}</div><em>${hecha ? '✅' : bloqueada ? `🔒 ${o.nivel}` : ''}</em></div>`;
    }).join('')}</div>`, atras);
  const ampS = cuerpo.querySelector('.amp-salon');
  if (ampS) ampS.addEventListener('click', () => {
    sonido.tocar();
    ui.cerrarHojas();
    if (puedeAmpliarAqui()) { setTimeout(() => abrirAmpliar(), 300); return; }
    if ((estado.habActual || 0) !== 0) cambiarHabitacion(0);
    setTimeout(() => abrirAmpliar(), 700);
  });
  const bp = cuerpo.querySelector('.comprar-planta');
  if (bp) bp.addEventListener('click', () => { sonido.tocar(); ui.cerrarHojas(); setTimeout(() => abrirHabitaciones(), 250); });
  cuerpo.querySelectorAll('.obra').forEach(b => b.addEventListener('click', () => {
    const o = OBRAS.find(x => x.id === b.dataset.id);
    ui.dialogo({
      titulo: `${o.icono} ${o.nombre}`,
      texto: o.exterior ? `¿Hacemos la obra por 🪙 ${o.precio}? Los obreros lo dejarán todo lleno de barro, así que tocará limpiarlo.` : `¿Hacemos la obra por 🪙 ${o.precio}? Llegará sin pintar y llena de polvo, así que tocará dejarla bonita.`,
      botones: [
        { texto: 'Mejor luego', tipo: 'secundario' },
        { texto: `🏗️ Hacer obra · 🪙 ${o.precio}`, tipo: 'primario', accion: () => setTimeout(() => hacerObra(o.id), 250) }
      ]
    });
  }));
}

function hacerObra(id) {
  const o = OBRAS.find(x => x.id === id);
  if (!o || obraHecha(o) || nivelXp() < o.nivel || estado.monedas < o.precio || visitando) return;
  if (o.filas && (estado.salonFilas || 0) < o.filas - 1) return;
  if (o.patioFilas && (!estado.patio || (estado.patioFilas || 0) < o.patioFilas - 1)) return;
  if (o.id === 'jardin' && !habsCasa().includes('Azotea')) return;
  estado.monedas -= o.precio;
  pista('🏗️', `Obra: ${o.nombre}`);
  estado.habs = todasHabitaciones();
  if (o.id === 'jardin') estado.azoteaJardin = true;
  else if (o.exterior && RANGO_PATIO[o.id] !== undefined) estado.patio = o.id;
  else if (o.patioFilas) estado.patioFilas = o.patioFilas;
  else estado.obras = [...(estado.obras || []), o.id];
  if (o.filas) estado.salonFilas = o.filas;
  estado.habs = todasHabitaciones();
  ui.cerrarHojas();
  experiencia.retener(2500);
  registrar('obra');
  pareja.recordar(null, o.icono, `Hicimos obra: ${o.nombre}`);
  const dePatio = estado.patio === o.id || !!o.patioFilas;
  const i = o.id === 'jardin' ? habsCasa().indexOf('Azotea') : o.filas || dePatio ? -1 : habsCasa().indexOf(o.nombre);
  if (dePatio) {
    if ((estado.habActual || 0) === 0) aplicarTam();
    else cambiarHabitacion(0);
  }
  if (o.filas) {
    if ((estado.habActual || 0) === 0) aplicarTam();
    else cambiarHabitacion(0);
    for (let k = 0; k < 3; k++) setTimeout(() => {
      if ((estado.habActual || 0) === 0) suciedad.anadir('polvo', { x: sala.ancho() / 2 - 0.4 - k * 0.9, z: sala.fondo() / 2 - 0.4 - k * 0.6 });
      if (k === 2) guardar();
    }, 600 + k * 200);
  }
  if (i >= 0) {
    cambiarHabitacion(i, o.id === 'jardin');
    const sucio = o.exterior ? ['barro', 'barro', 'polvo', 'polvo'] : ['polvo', 'polvo', 'polvo', 'telarana', 'telarana', 'barro', 'bichos'];
    sucio.forEach((t, k) => setTimeout(() => {
      if ((estado.habActual || 0) === i) suciedad.anadir(t);
      if (k === sucio.length - 1) guardar();
    }, 600 + k * 180));
  }
  refrescarHud();
  guardar();
  animarObra(o);
  setTimeout(() => {
    sonido.premio();
    ui.dialogo({
      imagen: miniaturas.personaje('lola'), personaje: true,
      titulo: o.patioFilas ? `${o.icono} ¡Terraza ampliada!` : o.filas ? `${o.icono} ¡Salón ampliado!` : `${o.icono} ¡${o.nombre} terminado!`,
      texto: o.id === 'jardin' ? 'La azotea ya es un jardín con césped de verdad. ¡A plantar y a tomar el sol!' : o.patioFilas ? `La terraza ya mide ${TAM_PATIO[o.patioFilas][0]}×${TAM_PATIO[o.patioFilas][1]}. ¡Más sitio para disfrutar fuera!` : estado.patio === o.id ? `El salón ya tiene salida a ${o.id === 'jardin' ? 'un jardín' : 'una terraza'} por la cristalera. Decoradlo con cosas de exterior.` : o.filas ? `Ya tenéis un salón de ${TAM_SALON[o.filas][0]}×${TAM_SALON[o.filas][1]}. Hay más sitio para muebles, mascotas y lo que queráis.` : o.exterior ? 'Los obreros ya han acabado, pero lo han dejado todo perdido. Limpiadlo y decoradlo a vuestro gusto.' : 'Los obreros ya han acabado, pero la han dejado sin pintar y llena de polvo. ¡A dejarla bonita! Cambiad de habitación con el botón de arriba.',
      confeti: true,
      botones: [{ texto: '¡A estrenarla!', tipo: 'primario' }]
    });
    setTimeout(() => mas.anadirDiario(`Obra nueva: ${o.nombre}`, true), 1500);
  }, 3800);
}

function animarObra(o) {
  if ((estado.habActual || 0) !== 0 && !o.filas && !o.patioFilas && estado.patio !== o.id) return;
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x8a8f95, metalness: 0.5, roughness: 0.4 });
  const tabla = new THREE.MeshStandardMaterial({ color: 0xc99a5e, roughness: 0.9 });
  const lona = new THREE.MeshStandardMaterial({ color: 0x5f8fb5, roughness: 0.9, side: THREE.DoubleSide });
  const W = sala.ancho();
  const D = sala.fondo();
  const p = patioActual();
  const enPatio = o.patioFilas || estado.patio === o.id;
  const x = enPatio && p ? W / 2 + p.ancho / 2 : W / 2 + 0.6;
  const largo = enPatio && p ? p.fondo : D;
  for (const z of [-largo / 2, 0, largo / 2]) for (const dx of [-0.35, 0.35]) {
    const poste = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3, 0.05), metal);
    poste.position.set(x + dx, 1.3, z);
    g.add(poste);
  }
  for (const y of [0.9, 1.9, 2.8]) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, largo + 0.2), tabla);
    t.position.set(x, y, 0);
    g.add(t);
  }
  const red = new THREE.Mesh(new THREE.PlaneGeometry(largo + 0.2, 2.4), lona);
  red.rotation.y = Math.PI / 2;
  red.position.set(x + 0.42, 1.6, 0);
  red.material.transparent = true;
  red.material.opacity = 0.75;
  g.add(red);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.scale.set(1, 0.001, 1);
  escena.add(g);
  const ini = performance.now();
  let golpes = 0;
  const paso = () => {
    const t = (performance.now() - ini) / 1000;
    const sube = Math.min(1, t / 0.5);
    const baja = t > 2.9 ? Math.max(0.001, 1 - (t - 2.9) / 0.5) : 1;
    g.scale.y = Math.max(0.001, Math.min(sube, baja));
    if (t > golpes * 0.45 + 0.4 && t < 2.8) {
      golpes++;
      sonido.ruido(0.08, { volumen: 0.12, freq: 900, q: 3 });
      const v = pantalla(new THREE.Vector3(x, 1 + Math.random() * 1.5, (Math.random() - 0.5) * largo));
      ui.particula(Math.random() < 0.5 ? '🔨' : '💨', v.x, v.y, 1);
    }
    if (t < 3.4) requestAnimationFrame(paso);
    else {
      escena.remove(g);
      g.traverse(m => { if (m.isMesh) m.geometry.dispose(); });
    }
  };
  requestAnimationFrame(paso);
}

function abrirLogros() {
  const hechos = estado.logros || [];
  const normales = LOGROS.filter(l => !l.secreto);
  const secretos = LOGROS.filter(l => l.secreto);
  const fila = l => {
    const ok = hechos.includes(l.id);
    if (l.secreto && !ok) return '<div class="logro secreto"><span>❔</span><div><b>???</b><small>Logro secreto. ¡Seguid jugando!</small></div></div>';
    return `<div class="logro ${ok ? 'hecho' : ''}"><span>${ok ? l.icono : '🔒'}</span><div><b>${l.nombre}</b><small>${l.texto}${l.premio && !ok ? ` · 🪙 ${l.premio.monedas}${l.premio.tickets ? ` + 🎟️ ${l.premio.tickets}` : ''}` : ''}</small></div></div>`;
  };
  ui.abrirGen('Logros', `
    <p class="gen-intro">${hechos.length} de ${LOGROS.length} conseguidos</p>
    <div class="logros">${normales.map(fila).join('')}</div>
    <h4 class="gen-sub">🤫 Secretos (${secretos.filter(l => hechos.includes(l.id)).length} de ${secretos.length})</h4>
    <div class="logros">${secretos.map(fila).join('')}</div>`, () => abrirObjetivos());
}

function htmlColecciones() {
  const ids = idsEnCasa();
  const hechas = estado.colecciones || [];
  return `<p class="gen-intro">Colocad en casa todas las piezas de una colección para ganar el premio.</p>
    ${COLECCIONES.map(c => `<div class="coleccion ${hechas.includes(c.id) ? 'hecha' : ''}">
      <div class="col-cab"><b>${c.icono} ${c.nombre}</b><em>${hechas.includes(c.id) ? '✅ Completa' : `🪙 ${paga(c.premio.monedas)}${c.premio.tickets ? ` · 🎟️ ${c.premio.tickets}` : ''}`}</em></div>
      <div class="col-items">${c.items.map(id => `<div class="${ids.includes(id) ? 'tiene' : ''}"><img src="${miniaturas.item(id, 0)}" alt=""><small>${infoItem(id).nombre}</small></div>`).join('')}</div>
    </div>`).join('')}`;
}

function abrirColecciones() {
  album.pagina = 'colecciones';
  album.abrir(() => abrirObjetivos());
}

function revisarProgreso() {
  if (dialogoAbierto() || visitando) return;
  if (!enPiso()) {
    album.revisar();
    estado.acogedorMax = Math.max(estado.acogedorMax || 0, acogedor().total);
    sueno.revisar();
  }
  estado.puntuacion = acogedor().total;
  const c = contexto();
  if (!estado.logros) estado.logros = [];
  for (const l of LOGROS) {
    if (estado.logros.includes(l.id)) continue;
    let ok = false;
    try {
      ok = l.check(c);
    } catch (e) {}
    if (!ok) continue;
    estado.logros.push(l.id);
    const extraM = l.premio ? l.premio.monedas || 0 : l.secreto ? 40 : 15;
    estado.monedas += extraM;
    if (l.premio && l.premio.tickets) estado.tickets = (estado.tickets || 0) + l.premio.tickets;
    if (experiencia) experiencia.ganar(50);
    estado.gemas = (estado.gemas || 0) + 2;
    sonido.premio();
    ui.aviso(l.secreto ? `🤫 ¡Logro secreto! ${l.icono} ${l.nombre} (+40 🪙 +2 💎)` : `🏆 Logro: ${l.nombre} (+${extraM} 🪙 +2 💎${l.premio && l.premio.tickets ? ` +${l.premio.tickets} 🎟️` : ''})`);
    refrescarHud();
    guardar();
    return;
  }
  if (!estado.colecciones) estado.colecciones = [];
  for (const col of coleccionesCompletas(idsEnCasa())) {
    if (estado.colecciones.includes(col.id)) continue;
    estado.colecciones.push(col.id);
    pareja.recordar(null, col.icono, `Completamos la colección ${col.nombre}`);
    estado.monedas += paga(col.premio.monedas);
    estado.tickets += col.premio.tickets;
    refrescarHud();
    guardar();
    sonido.premio();
    ui.dialogo({
      titulo: `📚 ¡Colección completa! ${col.icono}`,
      texto: `${col.nombre}: +${paga(col.premio.monedas)} monedas${col.premio.tickets ? ` y ${col.premio.tickets} ticket${col.premio.tickets > 1 ? 's' : ''}` : ''}.`,
      confeti: true,
      botones: [{ texto: '¡Toma ya!', tipo: 'primario' }]
    });
    return;
  }
  const a = acogedor().total;
  if (!estado.acogedorPremios) estado.acogedorPremios = [];
  for (const umbral of [50, 70, 90]) {
    if (a >= umbral && !estado.acogedorPremios.includes(umbral)) {
      estado.acogedorPremios.push(umbral);
      if (umbral === 90) estado.tickets += 1;
      else estado.monedas += 80;
      refrescarHud();
      guardar();
      sonido.premio();
      ui.aviso(umbral === 90 ? `🕯️ ¡${umbral} de acogedor! +1 ticket` : `🕯️ ¡${umbral} de acogedor! +80 🪙`);
      return;
    }
  }
}

function asegurarDiarias() {
  const hoy = new Date().toDateString();
  if (!estado.diarias || estado.diarias.dia !== hoy) {
    estado.diarias = { dia: hoy, lista: nuevasDiarias(mascotas.todas().length > 0) };
  }
}

function registrar(evento, n = 1) {
  if (sync && sync.activo) anotarActividad(estado, sync.yo, evento);
  if (experiencia) experiencia.evento(evento, n);
  if (pareja) pareja.registrar(evento);
  if (guia) guia.evento(evento);
  if (juntos) juntos.evento(evento, n);
  if (!estado.stats) estado.stats = {};
  estado.stats[evento] = (estado.stats[evento] || 0) + n;
  if (evento === 'limpiar') asegurarSemana().limpiar += n;
  asegurarDiarias();
  for (const d of estado.diarias.lista) {
    const info = infoDiaria(d.id);
    if (!info || info.evento !== evento || d.reclamada || d.progreso >= info.meta) continue;
    d.progreso = Math.min(info.meta, d.progreso + n);
    if (d.progreso >= info.meta) {
      setTimeout(() => {
        sonido.premio();
        ui.aviso(`📋 ¡Misión cumplida: ${info.texto}!`);
      }, 900);
    }
  }
  ui.contadorMisiones(misionesListas());
}

function darPremio(premio) {
  if (premio.monedas) estado.monedas = Math.max(0, estado.monedas + paga(premio.monedas));
  if (premio.tickets) estado.tickets += premio.tickets;
  let item = null;
  if (premio.item) {
    const pool = poolDe(premio.item);
    item = pool[Math.floor(Math.random() * pool.length)];
    inventario.anadir(item, infoItem(item).colores ? 0 : null);
    ui.pintarInventario(inventario);
  }
  refrescarHud();
  guardar();
  return item;
}

function polvoVentana() {
  if (!estado.cristalLimpio) estado.cristalLimpio = Date.now();
  if (sala.ventanaRota() || (estado.habActual || 0) !== 0 || enPiso()) return 0;
  return Math.min(1, Math.max(0, (Date.now() - estado.cristalLimpio) / (4 * 86400000)));
}

async function limpiarVentana() {
  if (!(await turnoUnico(`ventanal:${estado.habActual || 0}`))) return;
  const ok = await minijuegos.jugar('ventanal', null, `🪙 ${paga(10)} · ⭐ ${xpDe('limpiar')}`);
  if (turnoPerdido(`ventanal:${estado.habActual || 0}`)) return;
  if (!ok) {
    soltarTurno(`ventanal:${estado.habActual || 0}`);
    return;
  }
  estado.cristalLimpio = Date.now();
  sala.ponerPolvoVentana(0);
  sonido.arreglo();
  ganar(10, null, '🪟', false, 'Cristal limpio');
  registrar('limpiar');
  guardar();
}

const RETOS_SEMANA = [
  { id: 'monedas', icono: '🪙', texto: 'Ganad 600 monedas entre los dos', meta: 600, valor: s => s.monedas || 0 },
  { id: 'limpiar', icono: '🧹', texto: 'Limpiad 15 cosas entre los dos', meta: 15, valor: s => s.limpiar || 0 },
  { id: 'dias', icono: '💑', texto: 'Entrad los dos 4 días esta semana', textoSolo: 'Entrad 4 días esta semana', meta: 4, valor: s => (sync && sync.activo && otroUnido() ? Math.min((s.dias[0] || []).length, (s.dias[1] || []).length) : (s.dias[sync && sync.activo ? sync.yo : 0] || []).length) }
];
const PREMIO_RETO = { monedas: 150, tickets: 0 };

function otroUnido() {
  const otro = 1 - (sync && sync.activo ? sync.yo : 0);
  return !!estado[`entro${otro}`];
}

function claveSemana(t = Date.now()) {
  const d = new Date(t);
  const lunes = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  return lunes.toDateString();
}

function asegurarSemana() {
  const id = claveSemana();
  if (!estado.semana || estado.semana.id !== id) estado.semana = { id, monedas: 0, limpiar: 0, dias: { 0: [], 1: [] }, reclamados: [] };
  const yo = sync && sync.activo ? sync.yo : 0;
  const hoy = new Date().toDateString();
  if (!estado.semana.dias[yo]) estado.semana.dias[yo] = [];
  if (!estado.semana.dias[yo].includes(hoy)) estado.semana.dias[yo].push(hoy);
  return estado.semana;
}

function retosSemana() {
  const s = asegurarSemana();
  return RETOS_SEMANA.map(r => {
    const v = Math.min(r.meta, r.valor(s));
    const hecho = s.reclamados.includes(r.id);
    return {
      icono: r.icono, texto: r.textoSolo && !(sync && sync.activo && otroUnido()) ? r.textoSolo : r.texto, progreso: v, meta: r.meta, premioTexto: textoPremio(PREMIO_RETO),
      estado: hecho ? 'hecha' : v >= r.meta ? 'lista' : 'curso',
      accion: () => {
        if (s.reclamados.includes(r.id)) return;
        s.reclamados.push(r.id);
        sonido.premio();
        darPremio(PREMIO_RETO);
        ui.aviso(`🎉 ${textoPremio(PREMIO_RETO)}`);
        if (s.reclamados.length === RETOS_SEMANA.length) {
          inventario.anadir('farolillos', null, 1);
          ui.pintarInventario(inventario);
          setTimeout(() => ui.dialogo({ imagen: miniaturas.item('farolillos'), titulo: '🏮 ¡Semana perfecta!', texto: 'Habéis completado los tres retos de la semana. Os regalamos unos farolillos que solo se consiguen así. Están en el inventario.', confeti: true, botones: [{ texto: '¡Qué bonitos!', tipo: 'primario' }] }), 900);
          pareja.recordar(null, '🏮', 'Completamos todos los retos de una semana');
        }
        refrescarHud();
        guardar();
      }
    };
  });
}

function misionesListas() {
  asegurarDiarias();
  let n = estado.diarias.lista.filter(d => !d.reclamada && d.progreso >= (infoDiaria(d.id)?.meta ?? 1)).length;
  n += retosSemana().filter(r => r.estado === 'lista').length;
  const h = HISTORIA[estado.historia];
  if (h && h.check(contexto())) n++;
  return n;
}

function restanteTexto(ms) {
  const h = Math.max(0, Math.floor(ms / 3600000));
  const d = Math.floor(h / 24);
  if (d >= 1) return `${d} día${d > 1 ? 's' : ''} y ${h % 24} h`;
  const m = Math.max(0, Math.floor(ms / 60000) % 60);
  return `${h} h ${m} min`;
}

function iniciarEvento(idx, avisar) {
  const ev = EVENTOS[idx % EVENTOS.length];
  estado.evento = { idx: idx % EVENTOS.length, fin: Date.now() + ev.dias * 86400000, ...(ev.alquiler ? { alquiler: alquilerCasero() } : {}) };
  guardar();
  if (avisar) {
    ui.dialogo({
      imagen: miniaturas.personaje(ev.personaje), personaje: true,
      titulo: ev.titulo,
      texto: ev.texto,
      botones: [{ texto: '¡Nos ponemos a ello!', tipo: 'primario' }]
    });
  }
}

function enMenu() {
  const i = document.getElementById('inicio');
  return !!i && i.style.display !== 'none' && !i.classList.contains('fuera');
}

let tCiudad = 30;
let libreChoque = null;
let tLibreChoque = 0;
function evitarChoques(dt) {
  const cuerpos = mascotas.cuerposChoque();
  const robot = suciedad.robot;
  if (robot && robot.malla.visible) cuerpos.push({ p: robot.malla.position, r: 0.18, peso: 50, fijo: true, y: 0 });
  if (suciedad.visita) cuerpos.push({ p: suciedad.visita.malla.position, r: 0.24, fijo: true, y: 0 });
  if (vida.visitante) cuerpos.push({ p: vida.visitante.position, r: 0.28, fijo: true, y: 0 });
  mascotas.obstaculos = cuerpos.filter(c => c.fijo || c.peso >= 50).map(c => ({ p: c.p, r: c.r }));
  if (cuerpos.length < 2) return;
  tLibreChoque -= dt;
  if (!libreChoque || tLibreChoque <= 0) {
    libreChoque = mascotas.libreChoque();
    tLibreChoque = 0.5;
  }
  separar(cuerpos, dt, libreChoque);
}

function dialogoAbierto() {
  return enMenu() || UI.ocupado() || !!(ui.dialogosPendientes && ui.dialogosPendientes.some(d => !d.cancelado)) || !!(ui.colaAuto && ui.colaAuto.some(d => !d.cancelado)) || document.body.classList.contains('modo-foto') || document.getElementById('dialogo').classList.contains('abierto') || !document.getElementById('juego').classList.contains('oculto') || !!document.getElementById('foto-editor') || visitando;
}

function comprobarEvento() {
  if (!estado.bienvenida || dialogoAbierto() || ui.hojaAbierta) return;
  if (!estado.evento && guia && guia.activa()) return;
  if (!estado.evento) {
    iniciarEvento(0, true);
    return;
  }
  if (Date.now() < estado.evento.fin) return;
  const ev = EVENTOS[estado.evento.idx];
  const { total } = puntuacion(ev, contexto());
  const res = ev.resultados.find(r => total >= r.min);
  const siguiente = estado.evento.idx + 1;
  const alquilerFijado = estado.evento.alquiler;
  iniciarEvento(siguiente, false);
  const item = darPremio(res.premio);
  let cobroTxt = '';
  if (ev.alquiler) {
    const base = alquilerFijado || alquilerCasero();
    const cobro = Math.min(estado.monedas, Math.round(base * (res.cobro ?? 1)));
    const antes = estado.monedas;
    estado.monedas -= cobro;
    ui.monedas(antes);
    guardar();
    cobroTxt = res.cobro > 1 ? ` Alquiler ${base} 🪙 + multa ${Math.round(base * (res.cobro - 1))} 🪙: os ha cobrado ${cobro} 🪙.` : res.cobro < 1 ? ` Alquiler: ${cobro} 🪙 (en vez de ${base}).` : ` Alquiler: ${cobro} 🪙.`;
    if (cobro < Math.round(base * (res.cobro ?? 1))) cobroTxt += ' No os llegaba para todo… ¡que no se repita!';
  }
  if (res.cobro > 1) sonido.error();
  else sonido.premio();
  ui.dialogo({
    imagen: miniaturas.personaje(ev.personaje), personaje: true,
    etiqueta: { texto: `${total}/100`, color: total >= 80 ? '#6cc08a' : total >= 50 ? '#f2a03c' : '#e57373' },
    titulo: res.titulo,
    texto: res.texto + cobroTxt + (item ? ` (${infoItem(item).nombre})` : ''),
    confeti: total >= 80,
    botones: [{
      texto: 'Vale', tipo: 'primario', accion: () => setTimeout(() => {
        const nuevo = EVENTOS[estado.evento.idx];
        ui.dialogo({
          imagen: miniaturas.personaje(nuevo.personaje), personaje: true,
          titulo: nuevo.titulo, texto: nuevo.texto,
          botones: [{ texto: '¡Nos ponemos a ello!', tipo: 'primario' }]
        });
      }, 400)
    }]
  });
}

function alquilerCasero() {
  return 250 + nivelCasa() * 90 + Math.max(0, (estado.plantas ? Object.keys(estado.plantas).length : 0)) * 60;
}

function textoChipEvento() {
  if (!estado.evento) return null;
  const ev = EVENTOS[estado.evento.idx];
  const dias = Math.ceil((estado.evento.fin - Date.now()) / 86400000);
  if (dias > 2) return null;
  return `${ev.id === 'casero' ? '🔑 Casero' : '🎉 Fiesta'} en ${dias} d`;
}

function datosMisiones() {
  asegurarDiarias();
  const c = contexto();
  let evento = null;
  if (estado.evento) {
    const ev = EVENTOS[estado.evento.idx];
    const p = puntuacion(ev, c);
    evento = {
      personaje: ev.personaje, titulo: ev.titulo, texto: ev.alquiler ? `${ev.texto} Alquiler: ${estado.evento.alquiler || alquilerCasero()} 🪙 (la mitad si el piso está impecable, +60% de multa si está mal).` : ev.texto,
      restante: `Faltan ${restanteTexto(estado.evento.fin - Date.now())}`,
      puntos: p.total,
      detalle: `Reforma ${Math.round(p.partes.reforma * 100)}% · Limpieza ${Math.round(p.partes.limpieza * 100)}% · Muebles ${c.numMuebles()}/${ev.objetivoMuebles}`
    };
  }
  const iconos = { limpiar: '🧹', colocar: '🛋️', pedido: '📦', ruleta: '🎰', paquete: '🎁', mimos: '💕', comer: '🍖', jugar: '🎾', caca: '💩' };
  const diarias = estado.diarias.lista.map(d => {
    const info = infoDiaria(d.id);
    const lista = d.progreso >= info.meta;
    return {
      icono: iconos[d.id] || '⭐', texto: info.texto, progreso: d.progreso, meta: info.meta,
      premioTexto: `${textoPremio(info.premio)} · 💎 1`,
      estado: d.reclamada ? 'hecha' : lista ? 'lista' : 'curso',
      accion: () => {
        d.reclamada = true;
        sonido.premio();
        darPremio(info.premio);
        estado.gemas = (estado.gemas || 0) + 1;
        experiencia.ganar(20);
        ui.aviso(`🎉 ${textoPremio(info.premio)} · +1 💎`);
      }
    };
  });
  const h = HISTORIA[estado.historia];
  const historia = h ? {
    icono: '🏠', texto: `${estado.historia + 1}/${HISTORIA.length} · ${h.texto}`, progreso: 0, meta: 1,
    premioTexto: textoPremio(h.premio),
    estado: h.check(c) ? 'lista' : 'curso',
    accion: () => {
      estado.historia++;
      sonido.premio();
      darPremio(h.premio);
      ui.aviso(`🎉 ${textoPremio(h.premio)}`);
    }
  } : null;
  return { evento, diarias, historia, semana: retosSemana() };
}

controles.suciedad = suciedad;

function temporadaActual() {
  const forzada = new URLSearchParams(location.search).get('temporada');
  if (forzada) return forzada;
  return temporada(new Date(), estado.pareja && estado.pareja.aniversario);
}

mas = new Mas({
  estado, ui, sonido, sala, ambiente, renderer, escena, camara: camaraIso.camara, lofi,
  pintar: () => edificio.renderizar(renderer, escena, camaraIso.camara, [sala.hemi, sala.sol]),
  maqueta: v => { edificio.maqueta = v; edificio.ponerNoche(ambiente.nocheK || 0); aplicarLuzMaqueta(ambiente); },
  ponerTipo: t => { estado.tipo = t === 'amigos' ? 'amigos' : 'pareja'; aplicarTipo(); guardar(); },
  claveHab: () => `${nivelCasa()}-${estado.habActual || 0}`,
  controles: () => controles,
  registrar: e => registrar(e),
  abrirInicio: () => { ui.cerrarHojas(); inicio.mostrar(); },
  borrarCuenta: () => inicio.borrarCuenta(),
  hayCuenta: () => !!inicio.cuenta,
  alFotoNueva: f => sync && sync.subirFoto(f),
  miYo: () => (sync && sync.activo ? sync.yo : 0),
  marcarEdicion: () => marcarEdicion(),
  pedirFotos: () => {
    if (Date.now() - (window.__ultimasFotos || 0) < 5000) return;
    window.__ultimasFotos = Date.now();
    setTimeout(sincronizarFotos, 0);
  },
  alFotoBorrada: id => sync && sync.borrarFoto(id),
  guardar: () => guardar(),
  temporada: () => temporadaActual(),
  instantanea: () => instantanea(),
  aplicarRemoto: (d, c, i) => aplicarRemoto(d, c, i),
  mascotas: () => mascotas.lista,
  posar: () => {
    const cam = camaraIso.camara.position;
    const libres = mascotas.lista.filter(m => !['dormir', 'banar', 'caca', 'pis', 'comer', 'truco', 'saltar'].includes(m.estado));
    libres.forEach((m, i) => setTimeout(() => {
      mascotas.accion(m, 'mirar', 7, { objetivoMirar: new THREE.Vector3(cam.x, 0, cam.z), mirarA: 0 });
      mascotas.eventos.particula('📸', m);
    }, i * 120));
    return libres.length;
  },
  datosPareja: () => ({ activo: !!(sync && sync.activo), codigo: sync && sync.codigo, yo: sync ? sync.yo : 0 }),
  extrasMenu: () => (window.extrasMenu ? window.extrasMenu() : [])
});

const juegos = new Juegos({ sonido, miniaturas });
const JUEGOS_MUEBLE = { diana: ['🎯', 'Diana de dardos', jugarDiana], consola: ['🎮', 'Gato Saltarín', jugarConsola], pinball: ['🎱', 'Pinball', jugarPinball], billar: ['🎱', 'Billar', jugarBillar], futbolin: ['⚽', 'Futbolín', jugarFutbolin], ajedrez: ['♞', 'Mate en uno', jugarAjedrez], bateria: ['🥁', 'Batería', jugarBateria], guitarra: ['🎸', 'Afina la guitarra', jugarGuitarra] };
async function jugarMueble(id) {
  const d = JUEGOS_MUEBLE[id];
  if (!d) return;
  if (controles) controles.seleccionar(null);
  ui.cerrarMenu && ui.cerrarMenu();
  const r = await juegos.custom(d[0], d[1], j => d[2](j, { sonido }), { clave: `mue:${id}` });
  if (r !== null && r !== undefined) registrar('relax');
}
juegos.mj = minijuegos;

function ganar(n, m = null, emoji = '🪙', exacto = false, texto = null) {
  if (!exacto) n = paga(n);
  pista(emoji, `+${texto || TEXTO_EMOJI[emoji] || 'Monedas ganadas'}`);
  estado.monedas += n;
  sonido.premio();
  if (m) {
    const p = pantalla(new THREE.Vector3(m.position.x, m.userData.base + m.userData.alto + 0.2, m.position.z));
    ui.particula(emoji, p.x, p.y, 4);
  }
  ui.aviso(`${emoji} +${n} monedas`);
  refrescarHud();
  guardar();
}

const FUENTES_AGUA = ['cocina', 'encimera', 'isla', 'banera', 'lavabo', 'inodoro', 'jacuzzi', 'piscina', 'piscina-hinchable', 'fuente'];

function tieneRegadera() {
  return inventario.cantidad('regadera-mano') > 0;
}

function datosPlanta(m) {
  const def = m && m.userData && m.userData.def;
  if (!def) return {};
  const hex = def.colores && m.userData.color !== null && m.userData.color !== undefined ? (def.colores.paleta[m.userData.color] || [])[0] : null;
  return { planta: def.como || def.id, color: typeof hex === 'number' ? `#${hex.toString(16).padStart(6, '0')}` : null };
}

function fuenteDe(m) {
  const def = m && m.userData && m.userData.def;
  if (!def) return null;
  return def.id.includes('ducha') ? 'ducha' : (def.como || def.id);
}

async function regarConRegadera(m = null) {
  if (!tieneRegadera()) {
    ofrecerCompra('regadera-mano', 'Necesitáis una regadera');
    return false;
  }
  if ((estado.regadera || 0) < 0.08) {
    sonido.error();
    ui.dialogo({
      imagen: miniaturas.item('regadera-mano'),
      titulo: 'La regadera está vacía',
      texto: 'Llenadla en cualquier grifo: fregadero, lavabo, váter, bañera, jacuzzi, piscina o fuente. Tocad el mueble y dadle a 🚰 Llenar regadera.',
      botones: [{ texto: 'Vale', tipo: 'primario' }]
    });
    return false;
  }
  controles.seleccionar(null);
  const ok = await minijuegos.jugar('regar', { agua: estado.regadera || 0, ...datosPlanta(m) }, `🌱 Planta feliz · ⭐ ${xpDe('regar')}`);
  if (typeof minijuegos.aguaRestante === 'number') estado.regadera = Math.max(0, minijuegos.aguaRestante);
  ui.pintarInventario(inventario);
  guardar();
  if (!ok && estado.regadera < 0.08) ui.aviso('💧 Se acabó el agua. Llenad la regadera en un grifo', true);
  return ok;
}

async function llenarRegadera(m = null) {
  controles.seleccionar(null);
  const ok = await minijuegos.jugar('llenar', { fuente: fuenteDe(m) }, '💧 Regadera llena');
  if (!ok) return;
  estado.regadera = 1;
  sonido.arreglo();
  ui.aviso('💧 ¡Regadera llena!');
  guardar();
  ui.pintarInventario(inventario);
  refrescarMenu();
}

const arcade = new Arcade({ estado, sonido, get sync() { return sync; }, guardar: () => guardar() });
const PLANTAS_TAREA = ['planta', 'cactus', 'jarron', 'cerezo', 'rosas', 'maceta-grande', 'monstera', 'bonsai', 'tulipanes'];
function puedeTarea(ev) {
  if (ev === 'comer') return mascotas.todas().length > 0;
  if (ev === 'cocinar') return tieneCocinaEnCasa() || habsCasa().includes('Cocina');
  if (ev === 'regar') return (estado.habs || []).some(h => h && (h.muebles || []).some(m => PLANTAS_TAREA.includes(m.id)));
  return true;
}
juntos = new Juntos({
  get estado() { return estado; },
  ui,
  get sync() { return sync; },
  arcade,
  guardar: () => guardar(),
  nombre: i => (pareja ? pareja.nombre(i) : 'Tú'),
  ganar: (n, emoji, texto) => ganar(n, null, emoji, false, texto),
  avisarPareja: (t, x) => window.avisarPareja && window.avisarPareja(t, x),
  puede: ev => puedeTarea(ev)
});
const usos = new Usos({
  estado, ui, sonido, gestor, mascotas, miniaturas, escena, minijuegos, xpDe: e => xpDe(e),
  deseleccionar: () => controles.seleccionar(null),
  visitando: () => visitando,
  abrirArcade: () => { controles.seleccionar(null); arcade.abrir(); },
  jugarMueble: id => jugarMueble(id),
  regadera: { tiene: () => tieneRegadera(), agua: () => estado.regadera || 0, regar: m => regarConRegadera(m), llenar: m => llenarRegadera(m), fuentes: FUENTES_AGUA },
  hacerCafe: () => {
    if (!(sync && sync.activo)) return false;
    const nombre = (estado.pareja && estado.pareja.nombres && estado.pareja.nombres[sync.yo]) || 'Tu pareja';
    if (sync.emitir) sync.emitir('cafe', { quien: nombre });
    if (window.avisarPareja) window.avisarPareja('cafe', `☕ ${nombre} te ha hecho un café`);
    return true;
  },
  cosecha: () => (casa2 ? casa2.cosecha() : []),
  lloviendo: () => ambiente.clima === 'lluvia' && sala.esExterior(),
  exterior: () => sala.esExterior(),
  guardar: () => guardar(),
  refrescarMenu: () => refrescarMenu(),
  registrar: e => registrar(e),
  ganar,
  particulaEn(m, emoji, n = 2) {
    const p = pantalla(new THREE.Vector3(m.position.x, m.userData.base + m.userData.alto + 0.15, m.position.z));
    ui.particula(emoji, p.x, p.y, n);
  }
});

const sueno = new Sueno({
  estado, ui, sonido, camara: camaraIso,
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  ocupado: () => dialogoAbierto() || juegoTapando() || !!document.getElementById('libro-recuerdos'),
  recordar: (c, i, t) => pareja && pareja.recordar(c, i, t),
  darItem: id => { inventario.anadir(id, null); ui.pintarInventario(inventario); },
  mascotas: () => mascotas.lista.map(m => ({ icono: '🐾', nombre: m.nombre })),
  fotos: () => mas.postales().concat((mas.fotos || []).filter(f => f && f.data)),
  valores: () => {
    const conf = encargos ? Object.values(encargos.datos().conf) : [];
    return {
      obras: partesEdificio(),
      totalObras: 5,
      nivel: nivelXp(),
      acogedor: Math.max(estado.acogedorMax || 0, enPiso() ? 0 : acogedor().total),
      album: album.cuantas(),
      albumTotal: album.total(),
      mascotas: mascotas.todas().length,
      recuerdos: (estado.recuerdos || []).length,
      queridos: conf.filter(c => c >= 80).length,
      dias: estado.diasJugados || 1,
      muebles: idsEnCasa().filter(id => id !== 'colchon' && id !== 'caja').length
    };
  }
});
window.abrirSueno = atras => sueno.abrir(atras);

const album = new Album({
  estado, inventario, mascotas, miniaturas, ui, sonido,
  htmlColecciones: () => htmlColecciones(),
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  idsEnCasa: () => idsEnCasa()
});

interacciones = new Interacciones({
  sonido, ui, gestor, usos, mascotas,
  guardar: () => guardar(),
  pantalla: (x, y, z) => pantalla(new THREE.Vector3(x, y, z)),
  particulaMascota: (emoji, m) => mascotas.eventos.particula(emoji, m),
  llamarMascota(mueble, tipo) {
    const libres = mascotas.lista.filter(m => !['dormir', 'sofa', 'truco'].includes(m.estado));
    if (!libres.length) return;
    libres.sort((a, b) => a.grupo.position.distanceTo(mueble.position) - b.grupo.position.distanceTo(mueble.position));
    const m = libres[0];
    if (tipo === 'pelota') mascotas.ir(m, mascotas.celdaDeMueble(mueble), () => mascotas.jugarCon(m, mueble), 'correr');
    else mascotas.ir(m, mascotas.celdaDeMueble(mueble), () => { mascotas.accion(m, 'comer', 2.5); mascotas.eventos.particula('😋', m); }, 'correr');
  }
});

function pistaMantener(texto) {
  let n = 0;
  try { n = Number(localStorage.getItem('hogar-pista-mantener') || 0); } catch (e) {}
  if (n >= 3) return;
  try { localStorage.setItem('hogar-pista-mantener', String(n + 1)); } catch (e) {}
  setTimeout(() => ui.aviso(texto), 900);
}

function partidasHoy() {
  const hoy = new Date().toDateString();
  if (!estado.juegosHoy || estado.juegosHoy.dia !== hoy) estado.juegosHoy = { dia: hoy, n: {} };
  return estado.juegosHoy.n;
}

function abrirJuegos() {
  const n = partidasHoy();
  const cuerpo = ui.abrirGen('Minijuegos', `
    <p class="gen-intro">Jugad juntos o por turnos para ganar monedas. Las ${PARTIDAS_PREMIADAS} primeras partidas de cada juego al día dan el premio completo.</p>
    <div class="lista-juegos">${[...JUEGOS, ...JUEGOS_DOS].map(j => {
      const hechas = n[j.id] || 0;
      return `<button class="juego-fila" data-id="${j.id}"><span>${j.icono}</span><div><b>${j.nombre}</b><small>${j.texto}</small></div><em>🪙 ${hechas < PARTIDAS_PREMIADAS ? `hasta ${j.premio}` : `hasta ${Math.round(j.premio * 0.3)}`}<br><i>${Math.min(hechas, PARTIDAS_PREMIADAS)}/${PARTIDAS_PREMIADAS} hoy</i></em></button>`;
    }).join('')}</div>`, () => abrirGanar());
  cuerpo.querySelectorAll('.juego-fila').forEach(b => b.addEventListener('click', async () => {
    const j = [...JUEGOS, ...JUEGOS_DOS].find(x => x.id === b.dataset.id);
    ui.cerrarHojas();
    let imagen = null;
    if (j.id === 'puzzle') imagen = mas.fotos.length && Math.random() < 0.7 ? mas.fotos[Math.floor(Math.random() * mas.fotos.length)].data : mas.capturar(600).toDataURL('image/jpeg', 0.85);
    const ya = partidasHoy()[j.id] || 0;
    const puntos = await juegos.jugar(j.id, { imagen, premio: `hasta 🪙 ${Math.round(j.premio * (ya < PARTIDAS_PREMIADAS ? 1 : 0.3))} · ⭐ ${xpDe('minijuego')}` });
    if (puntos === null || puntos === undefined) return;
    const veces = partidasHoy();
    veces[j.id] = (veces[j.id] || 0) + 1;
    const factor = veces[j.id] <= PARTIDAS_PREMIADAS ? 1 : 0.3;
    const premio = Math.max(5, Math.round(j.premio * puntos * factor));
    registrar('minijuego');
    ganar(premio, null, j.icono);
  }));
}

const toquesPareja = [];
function mostrarReaccion(emoji, de) {
  const el = document.createElement('div');
  el.className = 'reaccion-grande';
  el.textContent = emoji;
  el.style.left = `${30 + Math.random() * 40}%`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
  if (de !== undefined && de !== sync.yo) {
    sonido.mascota();
    ui.aviso(`${emoji} ${pareja.nombre(de)}`);
  }
}

function marcaToque(x, z, de) {
  const lienzo = document.createElement('canvas');
  lienzo.width = 128;
  lienzo.height = 128;
  const c = lienzo.getContext('2d');
  c.font = '84px serif';
  c.textAlign = 'center';
  c.fillText('💗', 64, 86);
  c.font = '900 30px Nunito, sans-serif';
  c.fillStyle = '#fff';
  c.fillText((pareja.nombre(de) || '?')[0].toUpperCase(), 64, 74);
  const tex = new THREE.CanvasTexture(lienzo);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sprite.scale.set(0.45, 0.45, 1);
  sprite.position.set(x, 0.35, z);
  sprite.renderOrder = 10;
  escena.add(sprite);
  toquesPareja.push({ sprite, t: 0 });
}

function animarToques(dt) {
  for (const k of [...toquesPareja]) {
    k.t += dt;
    k.sprite.position.y += dt * 0.25;
    k.sprite.material.opacity = Math.max(0, 1 - k.t / 1.6);
    if (k.t > 1.6) {
      escena.remove(k.sprite);
      k.sprite.material.map.dispose();
      k.sprite.material.dispose();
      toquesPareja.splice(toquesPareja.indexOf(k), 1);
    }
  }
}

sync = new Sync({
  instantanea,
  turnoPerdido: c => perderTurno(c),
  enviado: d => { baseSync = basePara(d); entregas.marcarVistos(d.pedidos); },
  aplicar: (datos, conflicto) => aplicarRemoto(datos, conflicto),
  expulsado: () => expulsadoDeCasa(),
  mensaje: m => {
    if (otroSilenciado() && m.tipo !== 'visita') {
      if (m.tipo === 'chat' && chat) chat.recibir(m.datos, false);
      return;
    }
    if (m.tipo === 'chat' && chat) chat.recibir(m.datos);
    if (m.tipo === 'reaccion' && m.datos && Date.now() - Date.parse(m.creado) < 60000) mostrarReaccion(m.datos.emoji, m.datos.de);
    if (m.tipo === 'buenasnoches' && m.datos && Date.now() - Date.parse(m.creado) < 600000) pareja2.recibirBuenasNoches(m.datos.de);
    if (m.tipo === 'visita' && social) social.recibir(m);
    if (m.tipo === 'duo' && m.datos && Date.now() - Date.parse(m.creado) < 90000 && duo) duo.recibir(m.datos);
  },
  directo: (evento, datos) => {
    if (otroSilenciado() && evento !== 'estoy') {
      if (evento === 'chat' && chat) chat.recibir(datos, false);
      return;
    }
    if (evento === 'chat' && chat) chat.recibir(datos);
    if (evento === 'escribiendo' && chat) chat.escribiendo(datos.de);
    if (evento === 'duo' && duo) duo.recibir(datos);
    if (evento === 'reaccion') mostrarReaccion(datos.emoji, datos.de);
    if (evento === 'toque') marcaToque(datos.x, datos.z, datos.de);
    if (evento === 'buenasnoches') pareja2.recibirBuenasNoches(datos.de);
    if (evento === 'golpes' && !UI.ocupado()) golpesVecino();
    if (evento === 'cafe') { mostrarReaccion('☕'); ui.aviso(`☕ ${(typeof datos.quien === 'string' && datos.quien) || 'Tu pareja'} te ha hecho un café`); }
    if (evento === 'estoy') {
      const nueva = !presencia.act || presencia.act === 'fuera' || Date.now() - presencia.t > 25000;
      presencia = { t: Date.now(), act: datos.act };
      if (nueva && datos.act !== 'fuera') tPresencia = 99;
      pintarPresencia();
    }
  }
});
avisos.usarSecreto(() => sync.secreto);

function claveSilencio() {
  return `hogar-silencio-${sync.codigo || ''}`;
}
function otroSilenciado() {
  try {
    return !!sync.codigo && localStorage.getItem(claveSilencio()) === '1';
  } catch (e) {
    return false;
  }
}
async function silenciarOtro(on) {
  try {
    if (on) localStorage.setItem(claveSilencio(), '1');
    else localStorage.removeItem(claveSilencio());
  } catch (e) {}
  return sync.silenciar(on);
}
let avisoExpulsion = false;
function expulsadoDeCasa() {
  if (avisoExpulsion) return;
  avisoExpulsion = true;
  try { inicio.olvidarPartidaActual(); } catch (e) {}
  ui.dialogo({
    titulo: '🚪 Ya no estás en esta casa',
    texto: 'Quien creó la casa te ha sacado de ella. Desde el menú principal puedes crear una casa nueva o unirte a otra con su código.',
    botones: [{ texto: 'Ir al menú', tipo: 'primario', accion: () => inicio.ctx.olvidarCasa() }]
  });
}

const duo = new Duo({
  trabajoHecho: id => trabajos.marcarHecho(id),
  sync, ui, sonido, juegos, estado, miniaturas,
  registrar: e => registrar(e),
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud()
});

let ultimoToque = 0;
const rayoToque = new THREE.Raycaster();
const sueloToque = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
renderer.domElement.addEventListener('pointerdown', e => {
  if (!sync.activo || !sync.enDirecto || performance.now() - ultimoToque < 350) return;
  ultimoToque = performance.now();
  const r = renderer.domElement.getBoundingClientRect();
  rayoToque.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camaraIso.camara);
  const p = new THREE.Vector3();
  if (rayoToque.ray.intersectPlane(sueloToque, p) && Math.abs(p.x) < 3.2 && Math.abs(p.z) < 3.2) sync.emitir('toque', { x: +p.x.toFixed(2), z: +p.z.toFixed(2) });
});

function pintarBotonReaccion() {}
window.avisarPareja = (tipo, texto) => {
  if (!sync || !sync.activo || !sync.codigo) return;
  const yo = sync.yo;
  const nombre = (estado.pareja && estado.pareja.nombres && estado.pareja.nombres[yo]) || 'Tu pareja';
  avisos.enviar(sync.codigo, yo, tipo, `💗 ${nombre}`, texto);
};
window.avisos = avisos;
setTimeout(() => sync && sync.activo && avisos.renovar(sync.codigo, sync.yo), 8000);

const TURNO_GEN = 120000;
function soyGenerador() {
  if (!sync || !sync.activo) return true;
  const g = estado.generador;
  return !g || g.hasta < Date.now() || g.yo === sync.yo;
}
function turnoGenerador() {
  if (visitando) return;
  if (sync && sync.activo && soyGenerador() && document.visibilityState === 'visible') {
    const g = estado.generador;
    const ahora = Date.now();
    if (!g || g.yo !== sync.yo || g.hasta - ahora < TURNO_GEN / 2) {
      estado.generador = { yo: sync.yo, hasta: ahora + TURNO_GEN };
      guardar();
    }
  }
  const si = soyGenerador();
  suciedad.genera = si;
  mascotas.trastadas = si;
}
turnoGenerador();
setInterval(turnoGenerador, 15000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') return turnoGenerador();
  const g = estado.generador;
  if (sync && sync.activo && g && g.yo === sync.yo && g.hasta > Date.now()) {
    estado.generador = { yo: sync.yo, hasta: 0 };
    guardar();
  }
});

pareja = new Pareja({
  estado, ui, sonido, sync, miniaturas, inventario, infoItem,
  piezasRegalo: PIEZAS_PREMIO.regalo(0xe58f9e),
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  dialogoAbierto: () => dialogoAbierto(),
  chip: () => pintarChipsVida(),
  comprar: (id, color, precio) => comprarDirecto(id, color, precio),
  instantanea,
  aplicarRemoto,
  abrirMas: () => mas.abrirAjustes(),
  abrirInicio: () => { ui.cerrarHojas(); inicio.mostrar(); },
  alDesconectar: () => { suciedad.genera = true; pintarBotonReaccion(); },
  alConectar: () => { pintarBotonReaccion(); sync.conectarDirecto(); pareja.recordar('pareja', '💑', 'Conectamos nuestras casas'); }
});
usos.ctx.pareja = pareja;
const pareja2 = new Pareja2({
  estado, ui, sonido, sync, pareja,
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  dialogoAbierto: () => dialogoAbierto(),
  abrirMas: () => ui.cerrarHojas()
});
usos.ctx.pareja2 = pareja2;
usos.ctx.pintarCuadro = () => mas.pintarNuevo();
usos.ctx.libro = () => sueno.libro(null);
mas.ctx.abrirPareja = () => pareja.abrir();
pareja.ctx.gestion = {
  silenciado: () => otroSilenciado(),
  silenciar: on => silenciarOtro(on),
  necesitaClave: () => inicio.necesitaClave(),
  gestionar: (accion, op) => inicio.gestionarOtro(accion, op)
};
pintarBotonReaccion();
sync.conectarDirecto();

function ponerMiNombre(nombre, yo) {
  if (!nombre) return;
  if (!estado.pareja) estado.pareja = { nombres: ['', ''], aniversario: '', cumples: ['', ''], casa: 'Nuestro Hogar' };
  if (!estado.pareja.nombres[yo]) estado.pareja.nombres[yo] = nombre;
}

const inicio = new Inicio({
  sync, ui, sonido,
  resumen() {
    const n = nivelCasa();
    const p = estado.pareja || {};
    const nombres = (p.nombres || []).filter(Boolean).join(' & ');
    const novedades = [];
    try {
      if (nuevoDia) novedades.push({ i: '🎁', t: 'Regalo' });
    } catch (e) {}
    if (trabajos && trabajos.pendientesHoy()) novedades.push({ i: trabajos.delDia().icono, t: 'Trabajo' });
    if (mascotas.lista.length) {
      const triste = mascotas.lista.some(m => m.hambre < 40 || m.felicidad < 40);
      novedades.push({ i: triste ? '🥺' : '🐾', t: triste ? '¡Hambre!' : `${mascotas.lista.length}` });
    }
    try {
      if (vida && vida.noLeidas()) novedades.push({ i: '✉️', t: `${vida.noLeidas()}` });
      if (pareja2 && pareja2.pendientePregunta()) novedades.push({ i: '💕', t: 'Pregunta' });
      const f = mas.proximaFecha();
      if (f && f.dias <= 14) novedades.push({ i: f.dias === 0 ? '🎉' : '📅', t: f.dias === 0 ? '¡Hoy!' : `${f.dias} d` });
    } catch (e) {}
    return {
      nivel: n, icono: CASAS[n].icono, nombreNivel: CASAS[n].nombre,
      casa: p.casa || 'Nuestro Hogar', nombres,
      monedas: estado.monedas || 0,
      racha: sync && sync.activo ? rachaPareja() : (estado.racha && estado.racha.n) || 0,
      acogedor: estado.puntuacion || acogedor().total,
      novedades: novedades.slice(0, 5)
    };
  },
  codigoLocal: () => sync.codigo || null,
  instantanea: (nombre, yo) => {
    ponerMiNombre(nombre, yo);
    return instantanea();
  },
  async conectar(codigo, yo, nombre, recienCreada, secreto) {
    if (recienCreada) {
      sync.usar(codigo, yo, 1, secreto);
    } else if (sync.codigo !== codigo || !sync.activo) {
      const datos = await sync.unirse(codigo, yo, secreto);
      if (!datos) throw new Error('sin casa');
      aplicarRemoto(datos, false, true);
      if (nivelXp() >= 3 || (estado.recuerdos || []).length >= 3 || (estado.diasJugados || 0) >= 3 || nivelCasa() >= 1) {
        try {
          localStorage.setItem('hogar-guia-tarde', '1');
        } catch (e) {}
      }
    } else {
      sync.conf.yo = yo;
      sync.guardarConf();
      sync.ponerSecreto(secreto);
      await sync.traer();
      sync.marcarCambio();
    }
    ponerMiNombre(nombre, yo);
    turnoGenerador();
    mas.montarCartel();
    guardar();
    pintarBotonReaccion();
    sync.conectarDirecto();
    pareja.recordar('pareja', '💑', 'Estrenamos nuestra casa compartida');
    sincronizarFotos();
  },
  cerrarSesion() {
    window.__sinGuardar = true;
    sync.salir();
    for (const h of [0, 1, 2]) borrarHueco(h);
    localStorage.removeItem('hogar-partida');
    location.reload();
  },
  olvidarCasa() {
    window.__sinGuardar = true;
    sync.salir();
    borrarHueco(HUECO);
    location.reload();
  },
  tipo: () => estado.tipo || 'pareja',
  ponerTipo(t) {
    estado.tipo = t === 'amigos' ? 'amigos' : 'pareja';
    aplicarTipo();
    guardar();
  }
});
inicio.mostrar();
inicio.continuarAccion();
setTimeout(() => {
  appLista();
  const carga = document.getElementById('carga');
  if (!carga) return;
  carga.classList.add('fuera');
  setTimeout(() => carga.remove(), 600);
}, 350);

async function sincronizarFotos() {
  if (!sync.activo) return;
  const r = await sync.listaFotos(mas.fotos.map(f => f.id));
  if (r) {
    const locales = mas.fotos.filter(f => !r.todas.includes(f.id));
    for (const f of locales) sync.subirFoto(f);
    if (locales.length) r.todas.push(...locales.map(f => f.id));
    mas.fusionarFotos(r);
  }
}

function tileHtml(t) {
  return `<button class="mas-tile${t.bloqueo ? ' bloqueado' : ''}" data-id="${t.id}"><span>${t.bloqueo ? '🔒' : t.icono}</span><b>${t.texto}</b><small>${t.bloqueo || t.sub}</small>${!t.bloqueo && t.insignia ? `<i class="insignia">${t.insignia}</i>` : ''}</button>`;
}

function abrirHub(titulo, tiles, volver = () => mas.abrir()) {
  const cuerpo = ui.abrirGen(titulo, `<div class="mas-rejilla">${tiles.map(tileHtml).join('')}</div>`, volver);
  cuerpo.querySelectorAll('.mas-tile').forEach(b => b.addEventListener('click', () => {
    const t = tiles.find(x => x.id === b.dataset.id);
    if (t.bloqueo) {
      sonido.error();
      return ui.aviso(`🔒 ${t.bloqueo}`, true);
    }
    sonido.tocar();
    t.accion();
  }));
}

function juegoTapando() {
  const j = document.getElementById('juego');
  const m = document.getElementById('minijuego');
  return !!((j && j.classList.contains('abierto')) || (m && m.classList.contains('abierto') && !m.classList.contains('oculto')) || document.querySelector('#zarpazo.abierto'));
}

function bloqueoSi(cond, texto) {
  return cond ? null : texto;
}

let ultimoTrabajo = null;
function abrirTrabajar() {
  let duoOferta = null;
  if (sync && sync.activo) {
    const ids = Object.keys(JUEGOS_DUO);
    const hoy = new Date();
    const id = ids[(hoy.getFullYear() * 400 + hoy.getMonth() * 31 + hoy.getDate()) % ids.length];
    const g = JUEGOS_DUO[id];
    const nombres = (estado.pareja && estado.pareja.nombres) || [];
    duoOferta = { duo: id, id: `duo-${id}`, icono: g.icono, nombre: g.nombre, texto: `👫 Trabajo de dos: con ${nombres[1 - sync.yo] || 'tu pareja'}, ${g.juntos ? 'juntos en persona (o en llamada), que hay que hablar' : 'cada uno desde su móvil'}. ${g.texto}` };
  }
  const hechos = Math.min(5, trabajos.datos().hoy.length);
  const pendientes = encargos.datos().activos.length;
  const mejor = trabajos.datos().mejor || {};
  const cuerpo = ui.abrirGen('💼 Trabajar', `
    <div class="tr-turnos tr-turnos-sueltos">${[0, 1, 2, 3, 4].map(i => `<i class="${i < hechos ? 'hecho' : ''}">${i < hechos ? '✓' : i + 1}</i>`).join('')}<em>${hechos < 5 ? 'Girad la ruleta: os toca un trabajo al azar' : '¡Buen día de trabajo! Podéis seguir girando'}</em></div>
    <div class="tr-ruleta">
      <div class="tr-ventana"><div class="tr-tira"></div><i class="tr-marca"></i></div>
      <div class="tr-resultado oculto"></div>
      <button class="primario tr-girar">🎰 Girar la ruleta</button>
    </div>
    ${duoOferta ? `<h4 class="gen-sub">Trabajo de dos</h4><div class="tr-ofertas"><button class="tr-oferta tr-duo"><span class="tr-ico">${duoOferta.icono}</span><div><b>${duoOferta.nombre}</b><small>${duoOferta.texto}</small></div><b class="tr-de-dos">👫 De 2</b></button></div>` : ''}
    <h4 class="gen-sub">Más formas de ganar</h4>
    <div class="tr-otros">
      <button data-a="encargos" class="${pendientes ? 'destacado' : ''}"><span>📞</span><b>Encargos</b><small>${pendientes ? `${pendientes} ${pendientes === 1 ? 'favor pendiente' : 'favores pendientes'}` : 'Os llamarán para pedir favores'}</small></button>
    </div>`);
  const tira = cuerpo.querySelector('.tr-tira');
  const ventana = cuerpo.querySelector('.tr-ventana');
  const boton = cuerpo.querySelector('.tr-girar');
  const res = cuerpo.querySelector('.tr-resultado');
  const ANCHO = 86;
  const orden = TRABAJOS.slice().sort(() => Math.random() - 0.5);
  const VUELTAS = 4;
  const items = [];
  for (let k = 0; k < VUELTAS + 1; k++) items.push(...orden);
  tira.innerHTML = items.map(t => `<div class="tr-item"><span>${t.icono}</span><small>${t.nombre}</small></div>`).join('');
  let girando = null, elegido = null;
  const centrar = i => (ventana.clientWidth / 2) - (i + 0.5) * ANCHO;
  const ponerX = x => { tira.style.transform = `translateX(${x}px)`; };
  ponerX(centrar(Math.floor(orden.length / 2)));
  const mostrar = (t, callado = false) => {
    elegido = t;
    tira.querySelectorAll('.tr-item').forEach((el, i) => el.classList.toggle('ganador', i === girando.meta));
    const m = mejor[t.id];
    const rep = trabajos.hechoHoy(t.id);
    res.innerHTML = `<b>${t.icono} ${t.nombre}</b><small>${t.texto}</small><em>${m ? `🏅 Vuestro mejor: ${Math.round(m * 100)}%` : '✨ Nuevo para vosotros'}${rep ? ' · 🔁 Ya hecho hoy' : ''}</em>`;
    res.classList.remove('oculto');
    boton.textContent = '▶ ¡A trabajar!';
    boton.classList.remove('girando');
    girando = { ...girando, fin: true };
    if (!callado) sonido.premio && sonido.premio();
  };
  const saltar = () => {
    if (!girando || girando.fin) return;
    girando.saltar = true;
  };
  const girar = () => {
    let cand = orden.map((t, k) => k).filter(k => !trabajos.hechoHoy(orden[k].id) && orden[k] !== ultimoTrabajo);
    if (!cand.length) cand = orden.map((t, k) => k).filter(k => orden[k] !== ultimoTrabajo);
    const i = cand[Math.floor(Math.random() * cand.length)];
    ultimoTrabajo = orden[i];
    trabajos.datos().toca = orden[i].id;
    guardar();
    const meta = orden.length * (VUELTAS - 1) + i;
    const x0 = centrar(Math.floor(orden.length / 2)), x1 = centrar(meta) + (Math.random() - 0.5) * ANCHO * 0.5;
    const dur = 1300;
    const t0 = performance.now();
    girando = { meta, fin: false, saltar: false };
    res.classList.add('oculto');
    boton.textContent = '⏩ Saltar';
    boton.classList.add('girando');
    let ultimoI = -1;
    const paso = ahora => {
      if (!cuerpo.isConnected) return;
      let u = Math.min(1, (ahora - t0) / dur);
      if (girando.saltar) u = 1;
      const e = 1 - Math.pow(1 - u, 4);
      const x = u >= 1 ? centrar(meta) : x0 + (x1 - x0) * e;
      ponerX(x);
      const iAct = Math.round((ventana.clientWidth / 2 - x) / ANCHO - 0.5);
      if (iAct !== ultimoI) { ultimoI = iAct; if (u < 1) sonido.tic && sonido.tic(); }
      if (u < 1) requestAnimationFrame(paso);
      else mostrar(orden[i]);
    };
    requestAnimationFrame(paso);
  };
  const fijo = TRABAJOS.find(x => x.id === trabajos.datos().toca);
  if (fijo) {
    const meta = orden.length * (VUELTAS - 1) + orden.indexOf(fijo);
    girando = { meta, fin: true };
    ponerX(centrar(meta));
    mostrar(fijo, true);
    cuerpo.querySelector('.tr-turnos em').textContent = 'Este es el trabajo que os ha tocado';
  }
  boton.addEventListener('click', () => {
    if (girando && !girando.fin) return saltar();
    if (elegido) return trabajos.trabajar(elegido);
    girar();
  });
  ventana.addEventListener('click', saltar);
  void ultimoTrabajo;
  const bDuo = cuerpo.querySelector('.tr-duo');
  if (bDuo) bDuo.addEventListener('click', () => duo.elegir(duoOferta.duo, () => { window.__trabajoDuo = duoOferta.id; }));
  cuerpo.querySelector('[data-a="encargos"]').addEventListener('click', () => abrirEncargos());
}

function abrirEncargos() {
  const agenda = encargos.agenda();
  const cuerpo = ui.abrirGen('📞 Encargos', `
    <p class="gen-intro">La familia, los vecinos y los amigos os llamarán de vez en cuando para pedir ayuda. Cuanto mejor lo hagáis, más os llamarán y para cosas mejor pagadas.</p>
    <div class="enc-agenda">${agenda.map(({ q, c, activo }) => `<button class="enc-fila${activo ? ' activo' : ''}" data-q="${q}"><img src="${miniaturas.personaje(c.personaje)}" alt=""><div><b>${c.nombre}${c.sub ? `<span>${c.sub}</span>` : ''}</b><small>${activo ? `📞 ${encargos.tipo(activo).titulo(encargos.receta(activo))} · 🪙 ${activo.pago}` : 'Ahora no necesita nada'}</small><i>${encargos.corazones(q)}</i></div>${activo ? '<em>!</em>' : ''}</button>`).join('')}</div>`, () => abrirTrabajar());
  cuerpo.querySelectorAll('.enc-fila.activo').forEach(b => b.addEventListener('click', () => {
    const e = encargos.datos().activos.find(a => a.quien === b.dataset.q);
    if (e) encargos.abrir(e);
  }));
}

function abrirGanar() {
  abrirTrabajar();
}

let firmaTrabajar = '';
function refrescarTrabajar() {
  const b = document.getElementById('btn-trabajar');
  if (!b || !trabajos) return;
  const quedan = trabajos.pendientesHoy();
  const gratis = !!ui.ruletaGratis;
  const firma = `${quedan}|${gratis}`;
  if (firma === firmaTrabajar) return;
  firmaTrabajar = firma;
  const ins = b.querySelector('.contador-trab');
  const texto = quedan ? String(quedan) : '';
  ins.textContent = texto;
  ins.classList.toggle('oculto', !texto);
  b.classList.toggle('pendiente', quedan > 0);
}

function abrirObjetivos() {
  abrirHub('Objetivos', [
    { id: 'sueno', icono: '🏡', texto: 'La casa de vuestros sueños', sub: estado.sueno && estado.sueno.final ? '¡Conseguida! Libro de recuerdos' : `${sueno.porcentaje()} % · ${sueno.completas()} de 8 sueños`, accion: () => sueno.abrir(() => abrirObjetivos()) },
    { id: 'logros', icono: '🏆', texto: 'Logros', sub: `${(estado.logros || []).length} de ${LOGROS.length}`, accion: abrirLogros },
    { id: 'ruleta', icono: ICONO_RULETA, texto: 'Zarpazo', sub: ui.ruletaGratis ? '¡Zarpazo gratis hoy!' : `${estado.tickets || 0} tickets`, insignia: ui.ruletaGratis ? '!' : null, accion: () => { ui.cerrarHojas(); setTimeout(() => ui.abrirRuleta(), 200); } },
    { id: 'album', icono: '📒', texto: 'Álbum y colecciones', sub: `${album.cuantas()} de ${album.total()} pegatinas · ${(estado.colecciones || []).length}/${COLECCIONES.length} colecciones`, insignia: album.pendientes() || ((estado.album && estado.album.nuevas.length) ? '!' : null), accion: () => album.abrir(() => abrirObjetivos()) }
  ]);
}

window.abrirGanar = () => abrirGanar();
window.abrirObjetivos = () => abrirObjetivos();

window.extrasMenu = () => {
  const nivel = nivelCasa();
  const h = estado.historia || 0;
  const tieneCocina = tieneCocinaEnCasa();
  return [
    { id: 'ruleta', icono: ICONO_RULETA, texto: 'Zarpazo', sub: ui.ruletaGratis ? '¡Tenéis un zarpazo gratis hoy!' : estado.tickets > 0 ? `Tenéis ${estado.tickets} ticket${estado.tickets > 1 ? 's' : ''} para jugar` : `Un zarpazo por 🪙 ${costeTirada()}`, insignia: ui.ruletaGratis || estado.tickets > 0 ? '!' : null, accion: () => { ui.cerrarHojas(); setTimeout(() => ui.abrirRuleta(), 200); } },
    { id: 'juntos', icono: '🤝', texto: 'Juntos', sub: juntos.resumenMenu(), insignia: juntos.pendiente() ? '!' : null, accion: () => juntos.abrir(() => mas.abrir()) },
    { id: 'mascotas', icono: '🐾', texto: 'Vuestras mascotas', sub: mascotas.lista.length ? `${mascotas.lista.length} en casa · cómo están` : 'Adoptad una en el mostrador de Pilar', accion: () => ui.abrirRefugio() },
    { id: 'objetivos', icono: '🏆', texto: 'Objetivos', sub: 'Sueños, logros y colecciones', accion: abrirObjetivos },
    { id: 'casas', icono: '🏗️', texto: 'Obras', sub: subObras(), accion: () => abrirObras(() => mas.abrir()) },
    { id: 'inmobiliaria', icono: '🔑', texto: 'Inmobiliaria', sub: estado.inversion ? `${estado.inversion.calle}${estado.inversion.inquilino ? ' · alquilado' : ''}` : 'Pisos para reformar y vender o alquilar', insignia: inmobiliaria && inmobiliaria.chips().length ? '!' : null, bloqueo: bloqueoSi(nivelXp() >= NIVEL_INMOBILIARIA && contexto().reformaCompleta(), `Llegad al nivel ${NIVEL_INMOBILIARIA}`), accion: () => inmobiliaria.abrir(() => mas.abrir()) },
    { id: 'nivel', icono: '⭐', texto: `Nivel ${nivelXp()}`, sub: 'Experiencia y desbloqueos', accion: () => experiencia.abrir(() => mas.abrir()) },
    { id: 'acogedor', icono: '🕯️', texto: `Acogedor: ${acogedor().total}`, sub: 'Qué hace la casa más acogedora', accion: () => { ui.cerrarHojas(); setTimeout(() => abrirAcogedor(), 220); } },
    { id: 'pedidos', icono: '📦', texto: 'Pedidos', sub: entregas.pedidos.length ? `${entregas.pedidos.length}/${MAX_PEDIDOS} · ${entregas.enPuerta().length} en la puerta` : 'Lo que habéis pedido a la tienda', accion: () => abrirPedidos() },
    { id: 'gemas', icono: '💎', texto: `Gemas: ${estado.gemas || 0}`, sub: 'Para ir más rápido', accion: () => abrirGemas() },
    { id: 'reformas', icono: '🪵', texto: 'Reformas', sub: 'Suelos, papel pintado, ventanas y luces LED', bloqueo: bloqueoSi(nivel >= 1 || h >= 4, 'Arreglad las grietas y la humedad'), accion: () => casa2.abrirReformas() },
    { id: 'cocina', icono: '🍳', texto: 'Cocina', sub: `${Object.values(estado.despensa || {}).reduce((a, b) => a + b, 0)} ingredientes · ${casa2.totalPlatos()} platos`, bloqueo: bloqueoSi(nivel >= 2 || tieneCocina || habsCasa().includes('Cocina'), 'Comprad un mueble de cocina en la tienda'), accion: () => casa2.abrirCocina(null) },
    { id: 'amigos', icono: '🏘️', texto: 'Social', sub: 'Vecinos, amigos, regalos, ranking y fiestas', bloqueo: bloqueoSi(nivel >= 1 || h >= 6, 'Avanzad en la historia (6/10)'), accion: () => social.abrir() }
  ];
};

const vida = new Vida({
  estado, ui, sonido, gestor, mascotas, miniaturas, escena, ambiente, inventario, juegos, sala,
  entregas,
  abrirTelefono: () => abrirTelefono(),
  abrirAscensor: () => { sonido.tocar(); abrirHabitaciones(); },
  programarRecordatorios: () => programarRecordatorios(),
  avisarPareja: (t, x) => window.avisarPareja && window.avisarPareja(t, x),
  pantalla: v => pantalla(v),
  particula: (emoji, m, n) => mascotas.eventos.particula(emoji, m, n),
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  dialogoAbierto: () => dialogoAbierto(),
  acogedor: () => acogedor().total,
  recordar: (...a) => pareja.recordar(...a),
  abrirMas: () => mas.abrir(),
  encargos: () => encargos,
  chip: () => pintarChipsVida()
});
entregas.ctx = { sala, vida, escena, aqui: () => !visitando && !enPiso() && plantaDe(estado.habActual || 0) === PLANTA_SALON, presente: () => !enMenu() && !visitando && !juegoTapando() && !enPiso() && plantaDe(estado.habActual || 0) === PLANTA_SALON };
function habsDisponibles() {
  return habsCasa().map((h, i) => i).filter(i => i !== INV && (i === 0 || (tienePlanta(i) && !(EXTERIORES[habsCasa()[i]] && habsCasa()[i] !== 'Azotea'))));
}
viajes = new Viajes({
  mascotas, sala, vida, entregas, ui, sonido, escena,
  habActual: () => estado.habActual || 0,
  habsDisponibles,
  nombreSitio: i => (i === 0 ? sitioPrincipal() : habsCasa()[i] === 'Azotea' ? 'la azotea' : `${nombrePlanta(plantaDe(i))} (${habsCasa()[i]})`),
  presente: () => !enMenu() && !visitando && !juegoTapando() && !document.hidden && !enPiso(),
  guardar: () => guardar()
});

const economia = new Economia({
  estado, ui, sonido, miniaturas, inventario, entregas,
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  abrirMas: () => mas.abrir()
});
ui.ponerMercadillo(economia.esFinde());

encargos = new Encargos({
  estado, ui, sonido, miniaturas, juegos,
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  ganar: (n, m, icono, exacto, texto) => ganar(n, m, icono, exacto, texto),
  chip: () => pintarChipsVida(),
  avisarPareja: (t, x) => window.avisarPareja && window.avisarPareja(t, x),
  tieneCocina: () => tieneCocinaEnCasa(),
  cocinar: r => casa2.juegoCoccion(r),
  imagenPuzzle: () => (mas.fotos.length && Math.random() < 0.7 ? mas.fotos[Math.floor(Math.random() * mas.fotos.length)].data : mas.capturar(600).toDataURL('image/jpeg', 0.85)),
  programarLlamada: cuando => { if (sync && sync.activo && sync.codigo) avisos.programar(sync.codigo, sync.yo, cuando, '📞 ¡Ring, ring!', 'Os han llamado por teléfono. Entrad a ver quién es y qué necesita', 'llamada', 'llamada'); },
  puedeLlamar: () => soyGenerador() && !visitando && !enMenu() && !(guia && guia.activa()) && !!estado.bienvenida && !document.querySelector('#juego.abierto:not(.oculto), #minijuego.abierto:not(.oculto)')
});
if (new URLSearchParams(location.search).has('encargo')) encargos.datos().proximo = 0;

function tieneCocinaEnCasa() {
  const esCocina = id => id === 'cocina' || (infoItem(id) || {}).como === 'cocina';
  return gestor.muebles.some(m => esCocina(m.userData.def.id)) || (estado.habs || []).some(x => (x.muebles || []).some(d => esCocina(d.id)));
}

experiencia = new Experiencia({
  estado: () => estado, ui, sonido,
  alCambiar: () => { experiencia.pintarPill(); },
  refrescarHud: () => refrescarHud(),
  abrirObras: () => abrirObras(),
  ocupado: () => visitando || enMenu() || !!(guia && guia.activa()) || !estado.bienvenida || !!ui.hojaAbierta || !!document.querySelector('#juego.abierto:not(.oculto), #minijuego.abierto:not(.oculto)')
});
experiencia.migrar();
if (estado.habActual === INV && !estado.inversion) estado.habActual = 0;

inmobiliaria = new Inmobiliaria({
  estado: () => estado, ui, sonido, miniaturas, infoItem,
  nivel: () => nivelXp(),
  reformada: () => contexto().reformaCompleta(),
  dentro: () => enPiso() && !visitando,
  acogedorAqui: () => acogedor().total,
  mueblesAqui: () => gestor.muebles.flatMap(m => m.userData.def.como ? [m.userData.def.id, m.userData.def.como] : [m.userData.def.id]),
  entrar: () => cambiarHabitacion(INV),
  salir: () => { if (enPiso()) cambiarHabitacion(0); },
  limpiarRastro: () => {
    const clave = `${nivelCasa()}-${INV}`;
    if (Array.isArray(estado.paredObjs)) estado.paredObjs = estado.paredObjs.filter(o => o.hab !== clave);
    if (Array.isArray(estado.cuadros)) estado.cuadros = estado.cuadros.filter(c => c.hab !== clave);
    if (estado.decor && estado.decor.salas) delete estado.decor.salas[clave];
  },
  jugar: id => juegos.jugar(id, { premio: `😊 +15 satisfacción · ⭐ ${xpDe('averia')}` }),
  ganarXp: n => experiencia.ganar(n),
  registrar: e => registrar(e),
  recordar: (icono, texto) => pareja.recordar(null, icono, texto),
  genera: () => soyGenerador(),
  chips: () => pintarChipsVida(),
  refrescarHud: () => refrescarHud(),
  guardar: () => guardar()
});
ui.puedeItem = d => puedeItem(d);
document.getElementById('pill-nivel').addEventListener('click', () => { sonido.tocar(); experiencia.abrir(); });
document.querySelector('#hud .pastilla.moneda').addEventListener('click', () => abrirGemas('monedas'));
document.getElementById('btn-ajustes').addEventListener('click', () => { sonido.tocar(); mas.abrirAjustes(); });
const menuCamara = document.getElementById('menu-camara');
const flechaCamara = document.getElementById('flecha-camara');
document.getElementById('btn-camara').addEventListener('click', e => {
  e.stopPropagation();
  sonido.tocar();
  menuCamara.querySelector('[data-c="calle"]').textContent = camaraIso.lejos ? '🏠 Volver al piso' : '🏙️ Ver desde la calle';
  menuCamara.classList.toggle('oculto');
});
menuCamara.querySelectorAll('button').forEach(b => b.addEventListener('click', e => {
  e.stopPropagation();
  sonido.tocar();
  menuCamara.classList.add('oculto');
  const c = b.dataset.c;
  if (c === 'centrar') centrarCamara();
  else if (c === 'calle') { const ir = !camaraIso.lejos; salirVistaEdificio(); camaraIso.vistaCalle(ir); edificio.verTorre(ir); }
  else if (c === 'plantas') verPlantasEdificio();
  else if (c === 'girar') camaraIso.rotar(Math.PI / 2);
  else if (c === 'foto') mas.modoFoto();
}));
function centrarCamara() {
  if (camaraIso.lejos) {
    salirVistaEdificio();
    if (camaraIso.lejos) { camaraIso.vistaCalle(false); edificio.verTorre(false); }
  }
  camaraIso.reiniciar();
}
const btnCentrar = document.getElementById('btn-centrar');
btnCentrar.addEventListener('click', e => {
  e.stopPropagation();
  sonido.tocar();
  centrarCamara();
  btnCentrar.classList.add('oculto');
  document.body.classList.remove('con-centrar');
});
let tCentrar = 0;
function revisarBotonCentrar(dt) {
  tCentrar -= dt;
  if (tCentrar > 0) return;
  tCentrar = 0.3;
  const ver = !enMenu() && !visitando && !document.body.classList.contains('modo-foto') && !camaraIso.agarrada && camaraIso.movida();
  btnCentrar.classList.toggle('oculto', !ver);
  document.body.classList.toggle('con-centrar', ver);
}
function verPlantasEdificio() {
  if (visitando || enPiso()) { ui.aviso('Solo se puede en vuestro edificio', true); return; }
  asegurarPlantas();
  const actual = plantaDe(estado.habActual || 0);
  const y0 = -actual * 3 - 0.6;
  const y1 = 3.1;
  edificio.verPlantas(true);
  camaraIso.vistaPlantas((y0 + y1) / 2, y1 - y0);
  botonSalirPlantas(true);
  if (actual === 0) ui.aviso('Estáis en el bajo: no hay plantas por debajo');
}

function botonSalirPlantas(si) {
  let b = document.getElementById('salir-plantas');
  if (!b && si) {
    b = document.createElement('button');
    b.id = 'salir-plantas';
    b.className = 'boton-grande verde';
    b.textContent = '🏠 Volver al piso';
    b.addEventListener('click', () => { sonido.tocar(); camaraIso.reiniciar(); salirVistaEdificio(); });
    document.body.appendChild(b);
  }
  if (b) b.classList.toggle('oculto', !si);
}

function salirVistaEdificio() {
  edificio.verPlantas(false);
  edificio.verTorre(false);
  botonSalirPlantas(false);
}

document.addEventListener('pointerdown', e => { if (!menuCamara.contains(e.target) && e.target.id !== 'btn-camara') menuCamara.classList.add('oculto'); });
flechaCamara.addEventListener('click', () => {
  sonido.tocar();
  camaraIso.enfocar(camaraIso.zona === 'balcon' ? 'piso' : 'balcon');
});
let anguloFlecha = 0;
const vC = new THREE.Vector3();
const vT = new THREE.Vector3();
function actualizarFlecha(dt) {
  const hay = !!camaraIso.extra && !visitando;
  flechaCamara.classList.toggle('oculto', !hay);
  if (!hay) return;
  const destino = camaraIso.zona === 'balcon' ? 'piso' : 'balcon';
  vC.copy(camaraIso.objetivo).setY(1).project(camaraIso.camara);
  vT.copy(camaraIso.centroZona(destino)).project(camaraIso.camara);
  const ang = Math.atan2(-(vT.y - vC.y), vT.x - vC.x);
  let d = ang - anguloFlecha;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  anguloFlecha += d * Math.min(1, dt * 8);
  const radio = 48;
  flechaCamara.style.transform = `translate(${(Math.cos(anguloFlecha) * radio).toFixed(1)}px, ${(Math.sin(anguloFlecha) * radio).toFixed(1)}px)`;
  flechaCamara.firstChild.style.transform = `rotate(${anguloFlecha.toFixed(3)}rad)`;
  flechaCamara.title = destino === 'balcon' ? 'Ir al balcón' : 'Volver al piso';
}
experiencia.pintarPill();

paredObjs = new ObjetosPared({
  gestor,
  estado: () => estado, ui, sonido, sala, telefono, ambiente,
  polvoVentana: () => polvoVentana(),
  limpiarVentana: () => limpiarVentana(),
  claveHab: () => `${nivelCasa()}-${estado.habActual || 0}`,
  visitando: () => !!visitando,
  controles: () => controles,
  cuadros: () => mas.cuadros,
  pantalla: v => pantalla(v),
  abrirTelefono: () => abrirTelefono(),
  cartel: () => (mas ? mas.cartel : null),
  abrirAjustes: () => mas && mas.abrirAjustes(),
  empezarEdicion: (ref, orig) => empezarEdicion(ref, () => Object.assign(ref, orig), 'pared'),
  marcarEdicion: () => marcarEdicion(),
  terminarEdicion: () => { if (edicion && edicion.clave === 'pared') terminarEdicion(); },
  limpiarSeleccion: () => {
    if (controles) controles.seleccionar(null);
    seleccionarMascota(null);
  },
  refrescarMenu: () => refrescarMenu(),
  ventanaGrande: () => !!(casa2 && casa2.ventanaGrande),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  inventario: () => inventario,
  pintarInventario: () => ui.pintarInventario(inventario),
  jugarMueble: id => jugarMueble(id),
  guardar: () => guardar()
});
mas.ctx.paredObjs = paredObjs;

casa2 = new Casa2({
  estado, ui, sonido, sala, gestor, juegos, inventario, miniaturas, escena, ambiente, mascotas,
  nivelCasa,
  multReforma: () => multOferta('reforma'),
  nombreHabitacion: () => nombreHab(estado.habActual || 0),
  sitioHabitacion: () => ((estado.habActual || 0) === 0 ? sitioPrincipal() : `«${nombreHab(estado.habActual || 0)}»`),
  aplicarEstilo: () => aplicarEstiloCasa(),
  pedirReforma: (...a) => pedirReforma(...a),
  pedidosLlenos: () => pedidosLlenos(),
  reformaEnCamino: clave => entregas.pedidos.some(p => p.items.some(it => String(it.id).startsWith(`reforma:${clave}:`))),
  idsEnCasa: () => idsEnCasa(),
  genera: () => soyGenerador(),
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  refrescarMenu: () => refrescarMenu(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  ganar,
  chip: () => pintarChipsVida(),
  abrirMas: () => mas.abrir(),
  alAplicar: () => paredObjs && paredObjs.pintar(),
  comprarVentana: () => paredObjs.comprarVentana()
});

mascotas2 = new Mascotas2({
  estado, ui, sonido, mascotas, juegos, inventario, miniaturas,
  adoptar: (e, g, r) => adoptar(e, g, r),
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  ganar,
  chip: () => pintarChipsVida(),
  cerrar: () => { ui.cerrarHojas(); refrescarMenu(); }
});

social = new Social({
  estado, ui, sonido, sync, gestor, mascotas, miniaturas, escena, casa2, sala, suciedad, inventario, minijuegos, arcade,
  esPlanta: m => usos.esPlanta(m),
  ganar: (n, texto) => ganar(n, null, '🪙', false, texto),
  ganarGemas: (n, motivo) => ganarGemas(n, motivo),
  xp: n => { if (experiencia) experiencia.ganar(n); },
  pintarInventario: () => ui.pintarInventario(inventario),
  infoItem: id => infoItem(id),
  visitando: () => visitando,
  noFiestaAqui: () => (visitando ? 'Estáis de visita: la fiesta se hace en vuestra casa' : enPiso() ? 'Las fiestas se hacen en vuestro piso, no en el de inversión' : (estado.habActual || 0) === INV ? 'Las fiestas se hacen en vuestro piso' : sala.esExterior() ? 'Montadla dentro de casa' : null),
  pantalla: v => pantalla(v),
  acogedor: () => acogedor().total,
  habitacionesDe: datos => habsCasa(datos.estado),
  plantaDe: (i, e) => plantaDe(i, e),
  nombrePlanta: p => nombrePlanta(p),
  efectoAscensor: (f, t) => efectoAscensor(f, t),
  camaraIso,
  quitarSuciedadRemota(hab, sid) {
    if (!visitando && !enPiso() && (estado.habActual || 0) === hab) {
      const d = suciedad.lista.find(x => x.id === sid);
      if (d) suciedad.limpiar(d, 'remoto');
    } else {
      const h = estado.habs && estado.habs[hab];
      if (h && Array.isArray(h.suciedad)) h.suciedad = h.suciedad.filter(x => x.id !== sid);
    }
    guardar();
  },
  regarRemoto(hab, uid) {
    const vivo = !visitando && !enPiso() && (estado.habActual || 0) === hab;
    const m = vivo ? gestor.muebles.find(x => x.userData.uid === uid) : null;
    if (m) {
      if (!m.userData.datos) m.userData.datos = {};
      m.userData.datos.agua = Date.now();
    } else {
      const h = estado.habs && estado.habs[hab];
      const d = h && (h.muebles || []).find(x => x.uid === uid);
      if (d) d.datos = { ...(d.datos || {}), agua: Date.now() };
    }
    guardar();
  },
  entrarVisita: datos => entrarVisita(datos),
  verHabitacionVisita: i => verHabitacionVisita(i),
  salirVisita: () => salirVisita(),
  guardar: () => guardar(),
  guardarSiempre: () => guardar(),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  abrirMas: () => mas.abrir()
});

trabajos = new Trabajos({
  estado, ui, sonido, juegos,
  guardar: () => guardar(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  ganar,
  chip: () => pintarChipsVida(),
  abrirMas: () => mas.abrir()
});

sorpresas = new Sorpresas({
  estado, ui, sonido, gestor, juegos, inventario, miniaturas, escena,
  adoptar: (e, g, r) => adoptar(e, g, r),
  visitando: () => visitando,
  genera: () => soyGenerador(),
  nombreHab: i => habsCasa()[i] || 'Salón',
  buscarMueble(uid, hab) {
    if (hab === (estado.habActual || 0)) {
      const m = gestor.muebles.find(x => x.userData.uid === uid);
      return m ? { nombre: m.userData.def.nombre } : null;
    }
    const h = estado.habs && estado.habs[hab];
    const d = h && (h.muebles || []).find(x => x.uid === uid);
    return d && infoItem(d.id) ? { nombre: infoItem(d.id).nombre } : null;
  },
  guardar: () => guardar(),
  refrescarHud: () => refrescarHud(),
  registrar: e => registrar(e),
  recordar: (...a) => pareja.recordar(...a),
  ganar,
  chip: () => pintarChipsVida()
});

function entrarVisita() {
  if (visitando) return;
  if (controles.seleccionado) controles.seleccionar(null);
  mascotaSel = null;
  ui.cerrarMenu();
  estado.habs = todasHabitaciones();
  guardar();
  casaAntesVisita = { muebles: gestor.serializar(), suciedad: suciedad.serializar(), sala: sala.estado() };
  visitaPrevia = { genera: suciedad.genera, trastadas: mascotas.trastadas };
  visitando = true;
  controles.soloMirar = true;
  suciedad.genera = false;
  mascotas.trastadas = false;
  for (const m of mascotas.lista) m.grupo.visible = false;
  vida.quitarVisitante();
  sorpresas.limpiar();
  sala.modoVisita(true);
  mas.cuadros.terminar(false);
  mas.cuadros.ocultar();
  if (mas.cartel) mas.cartel.grupo.visible = false;
  document.body.classList.add('visitando');
}

const CENTRO_VISITA = ['alfombra', 'mesa-centro', 'puff', 'alfombra-bano', 'mesa', 'mesa-comedor', 'cojin', 'cojines'];
function colocarAutoVisita(lista, semilla) {
  let r = 0;
  for (const ch of String(semilla)) r = (r * 31 + ch.charCodeAt(0)) >>> 0;
  const azar = () => { r = (r * 1664525 + 1013904223) >>> 0; return r / 4294967296; };
  const puestos = [];
  const orden = lista.map((d, k) => ({ d, k, def: gestor.def(d.id) })).filter(o => o.def).sort((a, b) => {
    const sa = a.def.suelo ? 1 : 0, sb = b.def.suelo ? 1 : 0;
    if (sa !== sb) return sa - sb;
    return (b.def.ancho || 1) * (b.def.fondo || 1) - (a.def.ancho || 1) * (a.def.fondo || 1);
  });
  const lx = gestor.lx, lz = gestor.lz;
  for (const { d, def } of orden) {
    const centro = def.suelo || CENTRO_VISITA.includes(def.como || d.id);
    const prueba = { userData: { def, alto: 0 } };
    let mejor = null;
    for (let rot = 0; rot < 4; rot++) {
      const [w, f] = gestor.medidas(def, rot);
      for (let x = -lx; x + w <= lx; x++) for (let z = -lz; z + f <= lz; z++) {
        const pegado = rot === 0 ? z === -lz : rot === 1 ? x === -lx : rot === 2 ? z + f === lz : x + w === lx;
        if (!centro && !pegado) continue;
        if (centro && rot > 1) continue;
        const a = def.suelo ? { valido: !gestor.vetado(x, z, w, f), base: 0 } : gestor.apoyo(prueba, x, z, rot);
        if (!a.valido || a.base !== 0) continue;
        const cx = (x + w / 2) * 0.5, cz = (z + f / 2) * 0.5;
        let p = centro ? Math.hypot(cx, cz) * 2 : (rot < 2 ? 0 : 1.2);
        if (!def.suelo) for (const q of puestos) {
          const dd = Math.hypot(cx - q.x, cz - q.z);
          if (dd < 1.6) p += (1.6 - dd) * 2.5;
        }
        p += azar() * (centro ? 0.3 : 1.4);
        if (!mejor || p < mejor.p) mejor = { x, z, rot, p, cx, cz };
      }
    }
    if (!mejor) continue;
    gestor.anadir(d.id, mejor.x, mejor.z, mejor.rot, { color: d.color, datos: d.datos ? { ...d.datos } : undefined });
    if (!def.suelo) puestos.push({ x: mejor.cx, z: mejor.cz });
  }
}

function colocarDisenoVisita(lista) {
  const lx = gestor.lx, lz = gestor.lz;
  const puestos = {};
  const FRENTE = ['s', 'e', 'n', 'o'];
  const MIRA = { n: 0, o: 1, s: 2, e: 3 };
  const cabe = (def, x, z, rot, encima) => {
    const a = def.suelo ? { valido: !gestor.vetado(x, z, ...gestor.medidas(def, rot)) && x >= -lx && z >= -lz && x + gestor.medidas(def, rot)[0] <= lx && z + gestor.medidas(def, rot)[1] <= lz, base: 0 } : gestor.apoyo({ userData: { def, alto: def.alto || 0 } }, x, z, rot);
    return a.valido && (encima ? a.base > 0.01 : a.base < 0.01);
  };
  for (const d of lista) {
    const def = gestor.def(d.id);
    if (!def) continue;
    let rot = 0, x = 0, z = 0, mover = [];
    const ref = d.sobre || d.junto || d.frente ? puestos[d.sobre || d.junto || d.frente] : null;
    if ((d.sobre || d.junto || d.frente) && !ref) continue;
    const t = d.t ?? 0.5;
    if (d.en === 'F' || d.en === 'A') {
      rot = d.en === 'F' ? 0 : 2;
      if (d.r !== undefined) rot = d.r;
      const [w, f] = gestor.medidas(def, rot);
      x = Math.round(-lx + t * (2 * lx - w));
      z = d.en === 'F' ? -lz : lz - f;
      mover = [[1, 0], [-1, 0], [2, 0], [-2, 0], [3, 0], [-3, 0], [4, 0], [-4, 0], [5, 0], [-5, 0]];
    } else if (d.en === 'I' || d.en === 'D') {
      rot = d.en === 'I' ? 1 : 3;
      if (d.r !== undefined) rot = d.r;
      const [w, f] = gestor.medidas(def, rot);
      z = Math.round(-lz + t * (2 * lz - f));
      x = d.en === 'I' ? -lx : lx - w;
      mover = [[0, 1], [0, -1], [0, 2], [0, -2], [0, 3], [0, -3], [0, 4], [0, -4], [0, 5], [0, -5]];
    } else if (d.en === 'C') {
      rot = d.r || 0;
      const [w, f] = gestor.medidas(def, rot);
      x = Math.round((d.u || 0) * lx - w / 2);
      z = Math.round((d.v || 0) * lz - f / 2);
      mover = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1], [2, 0], [-2, 0], [0, 2], [0, -2]];
    } else if (d.sobre) {
      rot = d.r ?? ref.rot;
      const [w, f] = gestor.medidas(def, rot);
      x = Math.round(ref.x + ref.w / 2 - w / 2) + (d.dx || 0);
      z = Math.round(ref.z + ref.f / 2 - f / 2) + (d.dz || 0);
      mover = [];
      for (let i = 0; i < ref.w; i++) for (let j = 0; j < ref.f; j++) mover.push([ref.x + i - x, ref.z + j - z]);
    } else {
      const lado = d.frente ? FRENTE[ref.rot] : d.lado;
      rot = d.r ?? MIRA[lado];
      const [w, f] = gestor.medidas(def, rot);
      const gap = d.dist || 0;
      if (lado === 'n' || lado === 's') {
        x = d.al ? (ref.rot === 3 ? ref.x + ref.w - w : ref.x) : Math.round(ref.x + ref.w / 2 - w / 2);
        z = lado === 'n' ? ref.z - f - gap : ref.z + ref.f + gap;
        if (d.al && (ref.rot === 0 || ref.rot === 2)) x = Math.round(ref.x + ref.w / 2 - w / 2);
      } else {
        z = d.al ? (ref.rot === 2 ? ref.z + ref.f - f : ref.z) : Math.round(ref.z + ref.f / 2 - f / 2);
        x = lado === 'o' ? ref.x - w - gap : ref.x + ref.w + gap;
        if (d.al && (ref.rot === 1 || ref.rot === 3)) z = Math.round(ref.z + ref.f / 2 - f / 2);
      }
      x += d.dx || 0;
      z += d.dz || 0;
      mover = lado === 'n' || lado === 's' ? [[1, 0], [-1, 0], [0, lado === 'n' ? -1 : 1], [2, 0], [-2, 0]] : [[0, 1], [0, -1], [lado === 'o' ? -1 : 1, 0], [0, 2], [0, -2]];
    }
    let pos = null;
    for (const [mx, mz] of [[0, 0], ...mover]) {
      if (cabe(def, x + mx, z + mz, rot, !!d.sobre)) { pos = [x + mx, z + mz]; break; }
    }
    if (!pos && !d.sobre) {
      for (const [pa, r] of [['F', 0], ['I', 1], ['D', 3], ['A', 2]]) {
        const [w, f] = gestor.medidas(def, r);
        const n = pa === 'F' || pa === 'A' ? 2 * lx - w : 2 * lz - f;
        for (let k = 0; k <= n && !pos; k++) {
          const px = pa === 'F' || pa === 'A' ? -lx + k : pa === 'I' ? -lx : lx - w;
          const pz = pa === 'I' || pa === 'D' ? -lz + k : pa === 'F' ? -lz : lz - f;
          if (cabe(def, px, pz, r, false)) { pos = [px, pz]; rot = r; }
        }
        if (pos) break;
      }
    }
    if (!pos) continue;
    const m = gestor.anadir(d.id, pos[0], pos[1], rot, { color: d.color, datos: d.datos ? { ...d.datos } : undefined });
    if (!m) continue;
    if (d.key) m.userData.npcKey = d.key;
    const [w, f] = gestor.medidas(def, rot);
    if (d.k) puestos[d.k] = { x: pos[0], z: pos[1], w, f, rot };
  }
}

function verHabitacionVisita(i) {
  const datos = social.visita.datos;
  const e = datos.estado;
  const n = (e.casa && e.casa.nivel) || 0;
  const casa = CASAS[n];
  for (const m of [...gestor.muebles]) gestor.quitar(m);
  suciedad.sincronizar([]);
  if (e.npc && !e.resuelto) resolverPisoVisita(e);
  anchoVisita = tamHab(i, e);
  aplicarTam();
  const vacia = { muebles: [], suciedad: [], paredes: [null, null, null, null] };
  const h = (e.habs && e.habs[i]) || (i === 0 ? { muebles: datos.muebles || [], suciedad: (datos.suciedad && datos.suciedad.lista) || [], paredes: (datos.sala && datos.sala.paredes) || vacia.paredes } : vacia);
  const autos = [];
  for (const d of [...(h.muebles || [])].sort((a, b) => (a.base || 0) - (b.base || 0))) {
    if (!infoItem(d.id)) continue;
    if (d.auto) autos.push(d);
    else {
      const m = gestor.anadir(d.id, d.x0, d.z0, d.rot, d);
      if (m && d.key) m.userData.npcKey = d.key;
    }
  }
  if (autos.some(d => d.diseno)) colocarDisenoVisita(autos);
  else if (autos.length) colocarAutoVisita(autos, `${(social.visita && social.visita.codigo) || 'v'}-${i}`);
  for (const d of h.suciedad || []) {
    if (d.auto) {
      const L = Math.max(0.5, tamHab(i, e)[0] / 2 - 0.6);
      const F = Math.max(0.5, tamHab(i, e)[1] / 2 - 0.6);
      const s = suciedad.anadir(d.tipo, d.tipo === 'telarana' ? (d.hueco !== undefined ? { hueco: d.hueco } : null) : { x: d.u * L, z: d.v * F }, false);
      if (s && d.ref) s.ref = d.ref;
    } else {
      const s = suciedad.anadir(d.tipo, d, false);
      if (s) s.ref = d.id;
    }
  }
  const ext = exteriorDe(habsCasa(e)[i], e);
  sala.modoExterior(ext ? ext.tipo : null);
  edificio.ponerTipo(habsCasa(e)[i] === 'Azotea' ? 'terraza' : e.npc ? (ext ? ext.tipo : null) : tipoEdificio(ext, n));
  sala.pintarSuelo(ext ? ext.suelo : casa.suelo);
  sala.pintarParedes(h.paredes || vacia.paredes, n > 0 || i > 0 ? casa.pared : null);
  ambiente.vista = ['calle', 'calle', 'tejados', 'jardin', 'colinas'][n];
  casa2.aplicar(((e.decor && e.decor.salas) || {})[`${n}-${i}`] || {});
  if (social && social.prepararAcciones) setTimeout(() => social.prepararAcciones(), 60);
  pintarFlechas();
}

function resolverPisoVisita(e) {
  e.resuelto = true;
  (e.habs || []).forEach((h, i) => {
    if (!h || !(h.muebles || []).some(d => d.auto)) return;
    anchoVisita = tamHab(i, e);
    aplicarTam();
    for (const m of [...gestor.muebles]) gestor.quitar(m);
    const autos = h.muebles.filter(d => d.auto && infoItem(d.id));
    if (autos.some(d => d.diseno)) colocarDisenoVisita(autos);
    else colocarAutoVisita(autos, `${(social.visita && social.visita.codigo) || 'v'}-${i}`);
    h.muebles = gestor.muebles.map(m => {
      const u = m.userData;
      return { id: u.def.id, x0: u.x0, z0: u.z0, rot: u.rot, base: +(u.base || 0).toFixed(3), color: u.color, datos: u.datos, key: u.npcKey };
    });
    for (const m of [...gestor.muebles]) gestor.quitar(m);
  });
}

function salirVisita() {
  if (!visitando) return;
  casaAntesVisita = null;
  for (const m of [...gestor.muebles]) gestor.quitar(m);
  suciedad.sincronizar([]);
  visitando = false;
  anchoVisita = null;
  aplicarTam();
  controles.soloMirar = false;
  sala.modoVisita(false);
  const h = habDe(estado.habActual || 0) || { muebles: [], suciedad: [], paredes: [null, null, null, null] };
  for (const d of [...(h.muebles || [])].sort((a, b) => a.base - b.base)) gestor.anadir(d.id, d.x0, d.z0, d.rot, d);
  for (const d of h.suciedad || []) suciedad.anadir(d.tipo, d, false);
  sala.pintarParedes(h.paredes, enPiso() || ((estado.habActual || 0) === 0 && nivelCasa() === 0) ? null : CASAS[nivelCasa()].pared);
  aplicarEstiloCasa();
  suciedad.genera = visitaPrevia ? visitaPrevia.genera : true;
  mascotas.trastadas = visitaPrevia ? visitaPrevia.trastadas : true;
  for (const m of mascotas.lista) m.grupo.visible = true;
  mas.pintarPared();
  if (mas.cartel) mas.cartel.grupo.visible = true;
  document.body.classList.remove('visitando');
  if (remotoPendiente) {
    const r = remotoPendiente;
    remotoPendiente = null;
    aplicarRemoto(...r);
  }
  if (guardarPendiente) {
    guardarPendiente = false;
    guardar();
  }
  pintarChipsVida();
  pintarFlechas();
}

const TEMAS_RETO = [
  { id: 'playa', nombre: 'Casa de playa', icono: '🏖️' },
  { id: 'romantico', nombre: 'Rincón romántico', icono: '💕' },
  { id: 'selva', nombre: 'Selva urbana (muchas plantas)', icono: '🌿' },
  { id: 'gamer', nombre: 'Cueva gamer', icono: '🎮' },
  { id: 'minimal', nombre: 'Minimalista (poquitas cosas)', icono: '🤍' },
  { id: 'abuela', nombre: 'Casa de la abuela', icono: '👵' },
  { id: 'fiesta', nombre: 'Listo para una fiesta', icono: '🎉' },
  { id: 'spa', nombre: 'Relax total', icono: '🧖' }
];

const ANIMOS = [
  ['😊', 'Feliz'], ['🥰', 'Con ganas de verte'], ['🤗', 'Necesito un abrazo'], ['😴', 'Con sueño'],
  ['😔', 'Un poco de bajón'], ['😤', 'Con estrés'], ['🤒', 'Me encuentro mal'], ['🍕', 'Con hambre'],
  ['📚', 'Estudiando'], ['💼', 'Trabajando'], ['😌', 'Tranquilidad total'], ['🎉', 'De fiesta']
];

function animoDe(yo) {
  const a = estado.animo && estado.animo[yo];
  return a && Date.now() - a.t < 20 * 3600000 ? a : null;
}

function abrirAnimo() {
  const yo = sync && sync.activo ? sync.yo : 0;
  const suyo = sync && sync.activo ? animoDe(1 - yo) : null;
  const mio = animoDe(yo);
  const { caja } = ui.dialogo({
    titulo: '💭 ¿Cómo estás?',
    html: `${suyo ? `<p class="animo-suyo">${escaparHtml(pareja.otro())} está: <b>${suyo.e} ${suyo.txt}</b></p>` : ''}
      <div class="animos">${ANIMOS.map(([e, t]) => `<button class="animo ${mio && mio.e === e ? 'activo' : ''}" data-e="${e}"><span>${e}</span><small>${t}</small></button>`).join('')}</div>`,
    botones: [{ texto: 'Cerrar', tipo: 'secundario' }]
  });
  caja.querySelectorAll('.animo').forEach(b => b.addEventListener('click', () => {
    const [e, t] = ANIMOS.find(a => a[0] === b.dataset.e);
    if (!estado.animo) estado.animo = {};
    estado.animo[yo] = { e, txt: t, t: Date.now() };
    guardar();
    if (sync && sync.activo && sync.emitir) sync.emitir('reaccion', { emoji: e });
    if (window.avisarPareja) window.avisarPareja('animo', `${e} ${t}`);
    sonido.arreglo();
    caja.querySelector('.dialogo-botones button').click();
    ui.aviso(`💭 ${e} ${t}`);
    pintarChipsVida();
  }));
}

function rachaPareja() {
  const r = estado.rachaPareja;
  if (!r) return 0;
  const ayer = new Date(Date.now() - 86400000).toDateString();
  return r.dia === new Date().toDateString() || r.dia === ayer ? r.n : 0;
}

function revisarRachaPareja(silencio = false) {
  let resultado = null;
  if (!sync || !sync.activo) return null;
  const hoy = new Date().toDateString();
  if (!estado.vistos) estado.vistos = {};
  let cambio = false;
  if (estado.vistos[sync.yo] !== hoy) {
    estado.vistos[sync.yo] = hoy;
    cambio = true;
  }
  const r = estado.rachaPareja || { n: 0, dia: null };
  if (estado.vistos[0] === hoy && estado.vistos[1] === hoy && r.dia !== hoy) {
    const ayer = new Date(Date.now() - 86400000).toDateString();
    estado.rachaPareja = { n: r.dia === ayer ? r.n + 1 : 1, dia: hoy };
    cambio = true;
    const n = estado.rachaPareja.n;
    if (n > 1) {
      estado.monedas += Math.min(5 * n, 50);
      const texto = `Racha de pareja: ${n} días entrando los dos (+${Math.min(5 * n, 50)} monedas)`;
      if (silencio) resultado = texto;
      else setTimeout(() => {
        sonido.premio();
        ui.aviso(`🔥 ¡${texto}!`);
      }, 2500);
    }
  }
  if (cambio) guardar();
  return resultado;
}

function escaparHtml(t) {
  return String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function pintarChipsVida() {
  const caja = document.getElementById('chips-vida');
  const chips = [];
  if (sync && sync.activo) {
    const suyo = animoDe(1 - sync.yo);
    const mio = animoDe(sync.yo);
    chips.push({ id: 'animo', texto: suyo ? `💭 ${suyo.e}` : mio ? `💭 ${mio.e}` : '💭 ¿Cómo estás?', accion: abrirAnimo });
  }

  const n = vida.noLeidas();
  for (const c of vida.cartasSinLeer()) chips.push({ id: `carta-${c.id}`, titulo: `Carta de ${c.de}`, texto: `${vida.iconoCarta(c)} ${c.titulo}`, accion: () => vida.abrirCarta(c) });
  if (pareja) chips.push(...pareja.chips());
  const ca = pareja2.chipCuentaAtras();
  if (ca) chips.push({ id: 'cuenta', texto: ca, accion: () => pareja2.abrirCuentaAtras() });
  if (pareja2.pendientePregunta() && gestor.muebles.some(m => m.userData.def.id === 'tarro-preguntas')) chips.push({ id: 'pregunta', texto: '💬 Pregunta del día', accion: () => pareja2.abrirPregunta() });
  if (RETO_ACTIVO && estado.reto && !estado.reto.terminado) {
    const min = Math.max(0, Math.ceil((estado.reto.fin - Date.now()) / 60000));
    chips.push({ id: 'reto', texto: `🎨 ${min} min`, accion: () => verReto() });
  }
  if (trabajos) {

  }
  if (casa2) chips.push(...casa2.chips());
  if (mascotas2) chips.push(...mascotas2.chips());
  if (sorpresas) chips.push(...sorpresas.chips());
  if (encargos) chips.push(...encargos.chips());
  if (inmobiliaria) chips.push(...inmobiliaria.chips());
  const URGENTES = ['visita', 'averia', 'nieve', 'gato', 'tesoro'];
  const urgentes = chips.filter(c => URGENTES.includes(c.id));
  mensajesTelefono = chips.filter(c => !URGENTES.includes(c.id) && c.id !== 'animo');
  const nuevas = noticiasNuevas();
  if (nuevas.length && !paloma.activa() && false) mensajesTelefono.unshift({ id: 'noticias', titulo: `📰 Noticias${nuevas.length > 1 ? ` (${nuevas.length} nuevas)` : ''}`, texto: `${nuevas[0].icono} ${nuevas[0].titulo === '¿Sabíais que…?' || nuevas[0].titulo === 'Noticias del barrio' ? nuevas[0].texto : nuevas[0].titulo}`, accion: () => abrirNoticias() });
  const vistos = vistosTelefono();
  telefono.marcar(mensajesTelefono.some(c => !vistos.includes(firmaMensaje(c))));
  if (telefonoAbierto) pintarTelefono();
  caja.innerHTML = urgentes.map(c => `<button class="pastilla reparto" data-id="${c.id}">${c.texto}</button>`).join('');
  caja.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    chips.find(c => c.id === b.dataset.id).accion();
    pintarChipsVida();
  }));
}

let mensajesTelefono = [];
let telefonoAbierto = null;

function firmaMensaje(c) {
  return c.id === 'correo' || c.id === 'animo' ? `${c.id}:${c.texto}` : `${c.id}:${c.texto.replace(/\d+/g, '#')}`;
}

function vistosTelefono() {
  try { return JSON.parse(localStorage.getItem('hogar-tel-vistos') || '[]'); } catch { return []; }
}

const TITULOS_TELEFONO = { correo: 'Cartas nuevas', animo: 'Cómo estáis hoy', cuenta: 'Cuenta atrás para veros', reto: 'Reto de decoración', trabajo: 'Trabajo del día', ropa: 'Ropa para lavar' };
let vistosAlAbrir = [];

function tituloMensaje(c) {
  if (c.titulo) return c.titulo;
  if (TITULOS_TELEFONO[c.id]) return TITULOS_TELEFONO[c.id];
  if (c.id.startsWith('cria-')) return 'Vuestra cría';
  return '';
}

function pintarTelefono() {
  const vistos = vistosAlAbrir;
  const lista = telefonoAbierto.caja.querySelector('.tel-lista');
  if (!lista) { telefonoAbierto = null; return; }
  lista.innerHTML = mensajesTelefono.length
    ? mensajesTelefono.map(c => {
      const t = tituloMensaje(c);
      return `<button class="tel-fila${vistos.includes(firmaMensaje(c)) ? '' : ' nuevo'}" data-id="${c.id}">${t ? `<b>${t}</b><small>${c.texto}</small>` : c.texto}</button>`;
    }).join('')
    : '<p class="tel-vacio">Nadie ha llamado… de momento 😌</p>';
  lista.querySelectorAll('.tel-fila').forEach(b => b.addEventListener('click', () => {
    const c = mensajesTelefono.find(x => x.id === b.dataset.id);
    sonido.tocar();
    telefonoAbierto.cerrar();
    telefonoAbierto = null;
    if (c) setTimeout(() => { c.accion(); pintarChipsVida(); }, 230);
  }));
}

function abrirTelefono() {
  sonido.tocar();
  const d = ui.dialogo({
    titulo: '☎️ Teléfono',
    html: '<div class="tel-lista"></div>',
    botones: [
      { texto: '📰 Periódico de hoy', tipo: 'secundario', accion: () => { telefonoAbierto = null; setTimeout(() => abrirNoticias(), 250); } },
      { texto: '📬 Cartas anteriores', tipo: 'secundario', accion: () => { telefonoAbierto = null; setTimeout(() => vida.abrirCorreo(), 250); } },
      { texto: 'Colgar', tipo: 'secundario', accion: () => { telefonoAbierto = null; } }
    ]
  });
  telefonoAbierto = d;
  vistosAlAbrir = vistosTelefono();
  pintarTelefono();
  try { localStorage.setItem('hogar-tel-vistos', JSON.stringify(mensajesTelefono.map(firmaMensaje))); } catch {}
  telefono.marcar(false);
}

function tocarIcono(rayo) {
  const lista = [];
  escena.traverse(o => {
    if (!o.isSprite || !(o.userData.exclamacion || o.userData.sed)) return;
    for (let p = o; p; p = p.parent) if (!p.visible) return;
    lista.push(o);
  });
  let mejor = null;
  let dMejor = Infinity;
  const w = new THREE.Vector3();
  const s = new THREE.Vector3();
  for (const o of lista) {
    o.getWorldPosition(w);
    o.getWorldScale(s);
    const radio = Math.max(0.16, s.x * 0.65);
    if (rayo.ray.distanceToPoint(w) > radio) continue;
    const d = rayo.ray.origin.distanceTo(w);
    if (d < dMejor) { dMejor = d; mejor = o; }
  }
  if (!mejor) return null;
  const f = resolverIcono(mejor);
  return f ? () => pulsarSprite(mejor, f) : null;
}

function pulsarSprite(sp, fn) {
  const base = sp.userData.escalaPulso || sp.scale.clone();
  sp.userData.escalaPulso = base;
  const t0 = performance.now();
  sonido.tic();
  const paso = () => {
    const k = Math.min(1, (performance.now() - t0) / 260);
    const e = 1 + Math.sin(k * Math.PI) * 0.45;
    sp.scale.set(base.x * e, base.y * e, base.z || 1);
    if (k < 1) requestAnimationFrame(paso);
    else sp.scale.copy(base);
  };
  requestAnimationFrame(paso);
  setTimeout(fn, 180);
}

function resolverIcono(mejor) {
  const dueno = test => { for (let p = mejor; p; p = p.parent) if (test(p)) return p; return null; };
  if (vida.visitante && dueno(p => p === vida.visitante)) return () => vida.atenderVisita();
  if (dueno(p => p === vida.cuadroLuz || p === vida.gotera)) return () => vida.arreglarAveria();
  if (telefono.excl === mejor) return () => { telefono.descolgado = 1.4; abrirTelefono(); };
  if (paloma.aviso === mejor) return () => { sonido.pop(); paloma.irse(); setTimeout(() => abrirNoticias(), 350); };
  const paq = dueno(p => p.userData && p.userData.pedido);
  if (paq && paq.userData.pedido.estado === 'puerta') return () => abrirPaquete(paq.userData.pedido);
  if (paq) return null;
  const mueble = (mejor.userData.mueble && gestor.muebles.includes(mejor.userData.mueble) ? mejor.userData.mueble : null) || dueno(p => p.userData && p.userData.def && gestor.muebles.includes(p));
  if (mueble && mejor.userData.robotLleno) return () => vaciarRobot();
  if (mueble && mejor.userData.sed) return () => { usos.regarDirecto(mueble).then(ok => { if (ok) refrescarHud(); }); };
  if (mueble) return () => interacciones.tocar(mueble);
  return null;
}

function noticiasVistas() {
  try { return Number(localStorage.getItem('hogar-noticias-vistas')) || 0; } catch { return 0; }
}

function periodicoLeidoHoy() {
  try { return localStorage.getItem('hogar-periodico-leido') === claveDia(); } catch { return false; }
}

function noticiasNuevas() {
  if (!estado.bienvenida || periodicoLeidoHoy()) return [];
  return listaNoticias(Date.now(), 1);
}

const paloma = new Paloma(escena);
mascotas.esNoche = () => ambiente.esNoche();
mascotas.hayVisita = () => !visitando && !!(vida.visitante || suciedad.visita);
mascotas.posVisita = () => (vida.visitante && vida.visitante.position) || (suciedad.visita && suciedad.visita.malla.position) || null;
mascotas.ventanas = () => {
  if (visitando || enMenu() || !paredObjs || sala.esExterior()) return [];
  return paredObjs.candidatos().filter(c => c.tipo === 'ventana' && c.obj.parent && c.obj.parent.visible).map(c => {
    c.obj.updateMatrixWorld(true);
    const p = escena.worldToLocal(c.obj.getWorldPosition(new THREE.Vector3()));
    const q = escena.worldToLocal(c.obj.localToWorld(new THREE.Vector3(0, 0, 1)));
    const n = q.sub(p).setY(0).normalize();
    return { x: p.x, z: p.z, nx: n.x, nz: n.z };
  });
};
function ventanaPaloma(llegada = true) {
  if (visitando || enMenu() || sala.esExterior() || sala.ventanaRota()) return null;
  const v = sala.ventana;
  if (!v || !v.parent || (llegada && !v.parent.visible)) return null;
  return v;
}

function tocarPaloma(r) {
  if (!paloma.tocar(r)) return null;
  return () => {
    sonido.pop();
    paloma.irse();
    setTimeout(() => abrirNoticias(), 350);
  };
}

let tPaloma = 8;
function revisarPaloma(dt) {
  const vv = ventanaPaloma(false);
  paloma.actualizar(dt, !!vv, !!vv && !sala.paredes[0].visible);
  const v = ventanaPaloma();
  tPaloma -= dt;
  if (tPaloma > 0) return;
  tPaloma = 5;
  if (paloma.activa() || !v || dialogoAbierto() || ui.hojaAbierta || (guia && guia.activa())) return;
  if (!noticiasNuevas().length) return;
  if (paloma.llegar(v)) {
    sonido.tono && [0, 0.18].forEach(t => sonido.tono(660, t, 0.12, { tipo: 'sine', volumen: 0.03 }));
    setTimeout(() => {
      const g = mascotas.lista.find(m => m.e.gato && !m.encima && !m.montaRobot && !m.viajando && !(m.ocupadoHasta > m.t) && ['quieto', 'sentado', 'tumbado', 'mirar', 'acicalarse', 'andar'].includes(m.estado));
      if (g && paloma.activa()) mascotas.asomarse(g);
    }, 3300);
    setTimeout(() => ui.avisoSuave('🕊️ Una paloma os ha traído el periódico de hoy a la ventana. ¡Tocadla!'), 2800);
  }
}

function irNoticia(ir) {
  if (ir === 'plantas') abrirHabitaciones();
  else if (ir === 'reforma') casa2.abrirReformas();
  else if (ir === 'ruleta') ui.abrirRuleta();
  else if (ir === 'tienda') ui.abrirTienda('mostrador');
}

function abrirNoticias() {
  sonido.tocar();
  if (paloma.posado()) paloma.irse();
  const vistas = noticiasVistas();
  const lista = listaNoticias(Date.now(), 1);
  try { localStorage.setItem('hogar-noticias-vistas', String(Date.now())); localStorage.setItem('hogar-periodico-leido', claveDia()); } catch {}
  const hoy = new Date();
  const fecha = (f => f.charAt(0).toUpperCase() + f.slice(1))(hoy.toLocaleDateString(idioma() === 'en' ? 'en-GB' : 'es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  const numero = Math.floor((hoy - new Date(2026, 0, 1)) / 86400000) + 1;
  const titular = t => {
    const m = t.match(/^(.{12,70}?)[:.](\s|$)/);
    return m ? [m[1], t.slice(m[0].length).trim()] : [t, ''];
  };
  const btn = (n, k) => n.ir ? `<button class="pe-ir" data-k="${k}">${n.boton || 'Ir'} →</button>` : '';
  const oferta = lista.map((n, k) => [n, k]).find(([n]) => n.tipo === 'oferta');
  const barrio = lista.map((n, k) => [n, k]).filter(([n]) => n.tipo === 'barrio');
  const trucos = lista.map((n, k) => [n, k]).filter(([n]) => n.tipo === 'truco');
  void vistas;
  const nueva = () => '';
  let cuerpo = '';
  if (!lista.length) cuerpo = '<p class="pe-vacio">Hoy todavía no ha salido ninguna edición. La paloma trae el periódico cuando hay noticias.</p>';
  else {
    const [p0, k0] = barrio[0] || trucos[0];
    const [t0, r0] = titular(p0.texto);
    cuerpo += `<article class="pe-portada">${nueva(p0)}<div class="pe-foto">${p0.icono === '📰' ? '🏙️' : p0.icono}</div><h2>${escaparHtml(t0)}</h2>${r0 ? `<p class="pe-entradilla">${escaparHtml(r0)}</p>` : ''}${btn(p0, k0)}</article>`;
    const resto = [...barrio.slice(p0.tipo === 'barrio' ? 1 : 0), ...trucos.slice(p0.tipo === 'truco' ? 1 : 0)];
    const cols = resto.filter(([n]) => n.tipo === 'barrio').map(([n, k]) => {
      const [t, r] = titular(n.texto);
      return `<article class="pe-breve">${nueva(n)}<h3>${escaparHtml(t)}</h3>${r ? `<p>${escaparHtml(r)}</p>` : ''}${btn(n, k)}</article>`;
    }).join('');
    const consejos = resto.filter(([n]) => n.tipo === 'truco').map(([n, k]) => `<li>${nueva(n)}<span>${n.icono}</span><p>${n.texto}${btn(n, k)}</p></li>`).join('');
    cuerpo += `<div class="pe-columnas">
      <div class="pe-col">${cols || ''}${oferta ? `<aside class="pe-anuncio">${nueva(oferta[0])}<small>PUBLICIDAD</small><b>${oferta[0].icono} ${escaparHtml(oferta[0].titulo.replace(/^Oferta de hoy: /, ''))}</b><p>${oferta[0].texto}</p>${btn(oferta[0], oferta[1])}</aside>` : ''}</div>
      <div class="pe-col"><section class="pe-consejos"><h4>Consejos del día</h4><ul>${consejos}</ul></section>
      <section class="pe-tiempo"><h4>El tiempo</h4><p>${ambiente.icono()} ${({ sol: 'Sol y cielo despejado. Buen día para ventilar la casa.', nubes: 'Nubes y claros. Ni frío ni calor.', lluvia: 'Lluvia: ideal para manta, sofá y peli.', nieve: '¡Nieve! Abrigaos bien antes de salir.' })[ambiente.clima] || 'Tiempo tranquilo en el barrio.'}</p></section></div>
    </div>`;
  }
  const capa = document.createElement('div');
  capa.id = 'periodico';
  capa.innerHTML = `<div class="pe-hoja">
    <button class="pe-cerrar" aria-label="Cerrar">✕</button>
    <header class="pe-cabecera"><div class="pe-fila"><span>Nº ${numero}</span><span>Edición del edificio</span><span>1 🪙</span></div><h1>La Gaceta del Portal</h1><div class="pe-fila pe-fecha"><span>${fecha}</span></div></header>
    ${cuerpo}
    <footer class="pe-pie">Traído por la paloma del tejado 🕊️ · Vuelve mañana con más noticias</footer>
  </div>`;
  document.body.appendChild(capa);
  requestAnimationFrame(() => capa.classList.add('abierto'));
  const cerrar = () => { capa.classList.remove('abierto'); setTimeout(() => capa.remove(), 300); };
  capa.querySelector('.pe-cerrar').addEventListener('click', () => { sonido.tocar(); cerrar(); });
  capa.addEventListener('click', e => { if (e.target === capa) cerrar(); });
  capa.querySelectorAll('.pe-ir').forEach(b => b.addEventListener('click', () => {
    const n = lista[Number(b.dataset.k)];
    sonido.tocar();
    cerrar();
    setTimeout(() => irNoticia(n.ir), 260);
  }));
  pintarChipsVida();
}

function idsDeseados(soloViejos = false, t = Date.now()) {
  const p = periodoMostrador(t);
  const ids = new Set();
  for (const lista of Object.values(estado.deseos || {})) for (const d of lista || []) if (!soloViejos || !d.t || periodoMostrador(d.t) < p) ids.add(d.id);
  return [...ids];
}

function deseosEnMostrador(t = Date.now()) {
  const mios = new Set(idsDeseados(false, t));
  if (!mios.size) return { periodo: periodoMostrador(t), salen: [] };
  const m = mostradorActual({ puede: d => puedeItem(d), imprescindibles: [], hueco: estado.huecoMostrador || null, deseados: idsDeseados(true, t), t });
  return { periodo: m.periodo, salen: m.items.filter(x => x.id && mios.has(x.id)).map(x => ({ ...x, info: infoItem(x.id) })).filter(x => x.info) };
}

function revisarDeseosMostrador() {
  if (!estado.bienvenida || visitando) return;
  const { periodo, salen } = deseosEnMostrador();
  if (estado.avisoDeseos === periodo) return;
  estado.avisoDeseos = periodo;
  guardar();
  if (!salen.length) return;
  const nombres = salen.map(x => x.info.nombre);
  const lista = nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}` : nombres[0];
  const precios = salen.map(x => `${x.info.nombre}: ${x.oferta ? `<s>🪙 ${x.info.precio}</s> <b>🪙 ${x.precio}</b> <em class="etq-oferta">-30%</em>` : `🪙 ${x.precio}`}`).join('<br>');
  ui.dialogo({
    imagen: miniaturas.personaje('lola'), personaje: true,
    titulo: '❤️ ¡Ha salido algo de vuestra lista de deseos!',
    texto: `¡Corred! Acabo de sacar ${lista} en el mostrador. Compradlo antes de que se acabe, que en ${textoCambio()} cambio los productos.`,
    html: `<p class="deseo-precios">${precios}</p>`,
    botones: [{ texto: '🛒 Ir a la tienda', tipo: 'primario', accion: () => setTimeout(() => ui.abrirTienda('mostrador'), 250) }, { texto: 'Luego', tipo: 'secundario' }]
  });
}
function regaloAlbanil() {
  if (!estado.bienvenida || visitando || estado.regaloAlbanil) return;
  const p = estado.pareja || {};
  const textos = [p.casa || '', ...(p.nombres || [])].join(' ');
  if (!/alba[ñn]il/i.test(textos)) return;
  estado.regaloAlbanil = true;
  const antes = estado.monedas;
  estado.monedas += 2000;
  pista('🎁', '+Regalo del albañil');
  guardar();
  ui.monedas(antes);
  refrescarHud();
  ui.dialogo({ prisa: true, titulo: '🎁 ¡Regalo para la casa!', texto: 'Os han llegado 🪙 2000 monedas para seguir con las obras. ¡A gastarlas bien!', botones: [{ texto: '¡Gracias!', tipo: 'primario' }] });
}
setTimeout(regaloAlbanil, 8000);
setInterval(regaloAlbanil, 30000);
setTimeout(revisarDeseosMostrador, 25000);
setInterval(revisarDeseosMostrador, 60000);

window.abrirNoticias = () => abrirNoticias();
let ultimaNoticiaAvisada = 0;
setInterval(() => {
  if (!estado.bienvenida || document.hidden) return;
  const nuevas = noticiasNuevas();
  const n = nuevas[0];
  if (!n || n.t <= ultimaNoticiaAvisada) return;
  if (!ultimaNoticiaAvisada) { ultimaNoticiaAvisada = n.t; pintarChipsVida(); return; }
  ultimaNoticiaAvisada = n.t;
  pintarChipsVida();

}, 30000);

function programarRecordatorios() {
  if (!sync || !sync.activo || !sync.codigo || !estado.bienvenida) return;
  const ahora = Date.now();
  const P = (clave, cuando, titulo, texto, tipo, para = null) => {
    if (cuando && cuando > ahora + 60000) avisos.programar(sync.codigo, sync.yo, cuando, titulo, texto, tipo, clave, para);
    else avisos.cancelar(sync.codigo, sync.yo, clave);
  };
  const v = estado.visita;
  const nombreV = v && vida.nombreVisitante ? vida.nombreVisitante(v.quien) : '';
  P('r-visita', v && v.hasta ? v.hasta - 150000 : 0, `⏳ ${nombreV || 'Vuestra visita'} se va a cansar`, 'Lleva un rato esperando en el ascensor. ¡Abridle antes de que se vaya!', 'visita');
  let hambre = 0;
  let quien = '';
  for (const m of mascotas.lista) {
    const t = ahora + Math.max(0, (m.hambre - 22) / 4) * 3600000;
    if (m.hambre > 22 && (!hambre || t < hambre)) { hambre = t; quien = m.nombre; }
  }
  P('r-hambre', hambre, `🍖 ${quien} tiene hambre`, `${quien} os está mirando con cara de pena junto al cuenco. ¡Ponedle de comer!`, 'hambre');
  let fav = 0;
  let favQuien = '';
  for (const e of (encargos && encargos.datos().activos) || []) {
    const t = e.fin - 3 * 3600000;
    if (e.fin > ahora && (!fav || t < fav)) { fav = t; favQuien = (CLIENTES[e.quien] && CLIENTES[e.quien].nombre) || 'Alguien'; }
  }
  P('r-favor', fav, `📞 ${favQuien} sigue esperando`, 'Os pidió un favor y aún no lo habéis hecho. Si tardáis mucho, lo dejará estar.', 'favor');
  let sed = 0;
  for (const m of gestor.muebles) {
    const d = m.userData.datos;
    if (d && typeof d.agua === 'number' && d.agua > 0) {
      const t = d.agua + 20 * 3600000;
      if (!sed || t < sed) sed = t;
    }
  }
  if (sed) {
    const h = new Date(sed);
    if (h.getHours() < 9) h.setHours(10, 0, 0, 0);
    else if (h.getHours() >= 22) { h.setDate(h.getDate() + 1); h.setHours(10, 0, 0, 0); }
    sed = h.getTime();
  }
  const tSig = ahora + msHastaCambio() + 60000;
  const sig = deseosEnMostrador(tSig);
  let tDeseo = 0;
  if (sig.salen.length) { const h = new Date(tSig); h.setHours(10, 0, 0, 0); tDeseo = h.getTime(); }
  P('r-deseo', tDeseo, '❤️ ¡Ha salido algo de vuestra lista de deseos!', `${sig.salen.map(x => x.info.nombre).join(', ')} está en el mostrador de Pilar. ¡Compradlo antes de que se acabe!`, 'tienda');
  P('r-plantas', sed, '🌱 Las plantas tienen sed', 'Hace casi un día que nadie las riega. ¡Coged la regadera!', 'plantas');
  const manana = new Date(ahora + 86400000);
  const o = ofertaDe(manana);
  manana.setHours(10, 30 + (sync.yo ? 3 : 0), 0, 0);
  P('r-oferta', manana.getTime(), `${o.icono} ${o.titulo}`, o.texto, 'oferta');
  const racha = new Date(ahora + 86400000);
  racha.setHours(20, 45, 0, 0);
  const rp = estado.rachaPareja && estado.rachaPareja.n > 1 ? estado.rachaPareja.n : 0;
  P(`r-racha-${sync.yo}`, racha.getTime(), rp ? `🔥 ¡No perdáis la racha de ${rp} días!` : '🏡 Vuestra casa os echa de menos', rp ? 'Entrad hoy los dos para que siga subiendo. Hay premio esperando.' : 'Pasad a ver cómo está todo: hay zarpazo gratis y la paloma con el periódico.', 'racha', sync.yo);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) programarRecordatorios();
});

function ordenarHud() {
  refrescarTrabajar();
  const prog = estado.reforma || sala.progreso();
  const enReforma = nivelCasa() === 0 && prog.hechos < prog.total;
  document.querySelector('#hud .pastilla.casa').classList.toggle('oculto', !enReforma);
  document.getElementById('pill-nivel').classList.toggle('oculto', enReforma);
  document.getElementById('pill-acogedor').classList.add('oculto');
  document.getElementById('pill-limpieza').classList.toggle('oculto', suciedad.limpieza() >= 100);
}

function empezarReto() {
  const tema = TEMAS_RETO[Math.floor(Math.random() * TEMAS_RETO.length)];
  ui.dialogo({
    imagen: miniaturas.personaje('lola'), personaje: true,
    titulo: `🎨 Reto: ${tema.icono} ${tema.nombre}`,
    texto: `Tenéis 10 minutos para decorar esta habitación con ese estilo. Al acabar, ${sync.activo ? pareja.otro() : 'tu pareja'} la puntuará de 1 a 5 estrellas.`,
    botones: [
      { texto: 'Otro tema', tipo: 'secundario', accion: () => setTimeout(empezarReto, 250) },
      {
        texto: '¡A decorar!', tipo: 'primario', accion: () => {
          estado.reto = { tema: tema.id, fin: Date.now() + 10 * 60000, de: sync.activo ? sync.yo : 0, terminado: false, estrellas: null };
          ui.cerrarHojas();
          guardar();
          pintarChipsVida();
        }
      }
    ]
  });
}

function verReto() {
  const r = estado.reto;
  const tema = TEMAS_RETO.find(t => t.id === r.tema);
  ui.dialogo({
    titulo: `🎨 ${tema.icono} ${tema.nombre}`,
    texto: `Quedan ${Math.max(0, Math.ceil((r.fin - Date.now()) / 60000))} minutos.`,
    botones: [{ texto: 'Seguir decorando', tipo: 'secundario' }, { texto: '¡Ya está!', tipo: 'primario', accion: () => terminarReto() }]
  });
}

function terminarReto() {
  const r = estado.reto;
  if (!r || r.terminado) return;
  r.terminado = true;
  r.foto = mas.capturar(320).toDataURL('image/jpeg', 0.7);
  guardar();
  pintarChipsVida();
  sonido.arreglo();
  ui.aviso(sync.activo ? `🎨 ¡Listo! Ahora ${pareja.otro()} lo puntuará` : '🎨 ¡Listo! Dale el móvil a tu pareja para que lo puntúe');
  if (!sync.activo) setTimeout(puntuarReto, 900);
}

function puntuarReto() {
  const r = estado.reto;
  if (!r || !r.terminado || r.estrellas) return false;
  if (sync.activo && r.de === sync.yo) return false;
  const tema = TEMAS_RETO.find(t => t.id === r.tema);
  const { caja } = ui.dialogo({
    titulo: `⭐ Puntúa el reto: ${tema.icono} ${tema.nombre}`,
    html: `<img class="foto-grande" src="${r.foto}" alt=""><div class="estrellas">${[1, 2, 3, 4, 5].map(n => `<button data-n="${n}">⭐</button>`).join('')}</div>`,
    botones: [{ texto: 'Luego', tipo: 'secundario' }]
  });
  caja.querySelectorAll('.estrellas button').forEach(b => b.addEventListener('click', () => {
    const n = Number(b.dataset.n);
    r.estrellas = n;
    estado.monedas += n * 10;
    registrar('reto');
    refrescarHud();
    guardar();
    caja.querySelector('.dialogo-botones button').click();
    sonido.premio();
    ui.aviso(`${'⭐'.repeat(n)} ¡+${n * 10} monedas!`);
    if (n === 5) pareja.recordar(null, '🎨', `Decoramos un ${tema.nombre.toLowerCase()} de 5 estrellas`);
  }));
  return true;
}

function aplicarTemporada() {
  edificio.ponerEstacion(estacion());
  const t = temporadaActual();
  ui.ponerTemporada(t && t !== 'aniversario' ? t : null, t ? NOMBRE_TEMPORADA[t] : '');
}

function revisarFechas(soloDatos = false) {
  if (dialogoAbierto() && !soloDatos) return false;
  if (!estado.celebrado) estado.celebrado = {};
  for (const f of mas.fechasEspeciales()) {
    if (estado.celebrado[f.clave]) continue;
    estado.celebrado[f.clave] = true;
    if (!f.temporada) pareja.recordar(null, f.titulo.includes('aniversario') ? '💍' : '🎂', f.titulo.replace(/!|¡/g, '').trim());
    else {
      estado.monedas += 75;
      estado.tickets += 1;
    }
    refrescarHud();
    guardar();
    if (soloDatos) return { icono: f.temporada ? '🎉' : f.titulo.includes('aniversario') ? '💍' : '🎂', titulo: f.titulo, texto: f.texto + (f.temporada ? '' : ' (+75 monedas y 1 ticket)'), boton: f.temporada ? { texto: '🛍️ A la tienda', accion: () => ui.abrirTienda('temporada') } : null };
    sonido.premio();
    ui.dialogo({
      imagen: miniaturas.personaje('lola'), personaje: true,
      titulo: f.titulo, texto: f.texto + (f.temporada ? '' : ' (+75 monedas y 1 ticket)'),
      confeti: true,
      botones: [{ texto: f.temporada ? '¡A la tienda!' : '¡Gracias, Pilar!', tipo: 'primario', accion: f.temporada ? () => ui.abrirTienda('temporada') : null }]
    });
    return true;
  }
  return false;
}

function pintarClima() {
  const el = document.getElementById('pill-clima');
  el.textContent = `${ambiente.icono()} ${ambiente.textoHora()}`;
}

function redimensionar() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camaraIso.redimensionar(w / h);
  medirMargenes();
}

let tMargenes = 0;
function medirMargenes() {
  const h = window.innerHeight;
  let arriba = 0;
  for (const sel of ['#hud .pastilla.casa', '#hud .hud-derecha .moneda']) {
    const el = document.querySelector(sel);
    const r = el ? el.getBoundingClientRect() : null;
    if (r && r.height > 0 && r.bottom < h * 0.3) arriba = Math.max(arriba, r.bottom + 6);
  }
  let abajo = 0;
  const lat = document.getElementById('lateral');
  const r = lat ? lat.getBoundingClientRect() : null;
  if (r && r.height > 0 && r.width > r.height && r.top > h * 0.6) abajo = h - r.top + 6;
  camaraIso.ponerMargenes(arriba, abajo, h);
}

window.addEventListener('resize', redimensionar);
document.addEventListener('gesturestart', e => e.preventDefault());

const hoy = new Date().toDateString();
const nuevoDia = estado.dia !== hoy;
const diasFuera = estado.dia ? Math.round((new Date(hoy) - new Date(estado.dia)) / 86400000) : 0;
let rachaPerdonada = false;
if (nuevoDia) {
  const ayer = new Date(Date.now() - 86400000).toDateString();
  const anteayer = new Date(Date.now() - 2 * 86400000).toDateString();
  const previa = estado.racha || { n: 0 };
  const semana = Math.floor(Math.max(0, previa.n - 1) / 7);
  if (estado.dia === ayer) estado.racha = { n: previa.n + 1, perdon: previa.perdon };
  else if (estado.dia === anteayer && previa.n > 0 && previa.perdon !== semana) {
    estado.racha = { n: previa.n + 1, perdon: semana };
    rachaPerdonada = true;
  } else estado.racha = { n: 1 };
  estado.gratis = true;
  estado.dia = hoy;
  estado.diasJugados = (estado.diasJugados || 0) + 1;
  estado.rachaMax = Math.max(estado.rachaMax || 0, estado.racha.n);
}

function quitarTerraza() {
  if (estado.patio !== 'terraza') return;
  const a = tamHab(0)[0];
  let n = 0;
  if ((estado.habActual || 0) === 0 && !enPiso()) {
    for (const m of [...gestor.muebles]) {
      const u = m.userData;
      const [w] = gestor.medidas(u.def, u.rot);
      if (u.x0 + w <= a) continue;
      inventario.anadir(u.def.id, u.color ?? null);
      gestor.quitar(m);
      n++;
    }
  } else if (estado.habs && estado.habs[0] && Array.isArray(estado.habs[0].muebles)) {
    estado.habs[0].muebles = estado.habs[0].muebles.filter(m => {
      const def = gestor.def(m.id);
      const w = def ? (m.rot % 2 === 0 ? def.ancho : def.fondo) : 1;
      if (m.x0 + w <= a) return true;
      inventario.anadir(m.id, m.color ?? null);
      n++;
      return false;
    });
  }
  delete estado.patio;
  delete estado.patioFilas;
  aplicarTam();
  guardar();
  if (n) setTimeout(() => ui.aviso(`🌇 La terraza ya no existe: lo que había en ella (${n}) está en el inventario`), 4000);
}
quitarTerraza();

aplicarTemporada();
pintarClima();
if (enPiso() && estado.inversion) sala.pintarParedes(estado.inversion.hab.paredes, null);
else if ((estado.habActual || 0) !== 0 && estado.habs && estado.habs[estado.habActual]) {
  sala.pintarParedes(estado.habs[estado.habActual].paredes, CASAS[nivelCasa()].pared);
}
aplicarEstiloCasa();
ui.pintarInventario(inventario);
refrescarHud();
redimensionar();
guardar();

guia = new Guia({
  ui, sonido, cara: miniaturas.personaje('lola'),
  categoriaTienda: () => ui.categoria,
  posPaquete: () => {
    const p = entregas.enPuerta().find(x => x.paquete);
    return p ? pantalla(p.paquete.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.25, 0))) : null;
  }
});
setInterval(() => guia && guia.ocultarSi(dialogoAbierto()), 300);
setInterval(() => {
  if (!enMenu() && !dialogoAbierto() && !ui.hojaAbierta && !(guia && guia.activa()) && performance.now() > 12000) mas.postalDelDia(true);
}, 5000);
function pendientesCasa() {
  const l = [];
  const suc = suciedad ? suciedad.lista.length : 0;
  if (suc) l.push(`🧽 ${suc} cosa${suc > 1 ? 's' : ''} por limpiar`);
  const hambre = mascotas.lista.filter(m => m.hambre < 40).length;
  if (hambre) l.push(`🍖 ${hambre === 1 ? '1 mascota tiene' : `${hambre} mascotas tienen`} hambre`);
  const sucias = mascotas.lista.filter(m => m.sucia > 0.5).length;
  if (sucias) l.push(`🛁 ${sucias === 1 ? '1 mascota necesita' : `${sucias} mascotas necesitan`} un baño`);
  const sed = gestor.muebles.filter(m => m.userData.datos && m.userData.datos.sed).length;
  if (sed) l.push(`💧 ${sed} planta${sed > 1 ? 's' : ''} con sed`);
  const paquetes = entregas.enPuerta().filter(p => p.paquete).length;
  if (paquetes) l.push(`📦 ${paquetes} paquete${paquetes > 1 ? 's' : ''} en la puerta`);
  if (inmobiliaria) for (const c of inmobiliaria.chips().slice(0, 2)) l.push(c.texto);
  const enc = encargos ? encargos.datos().activos.length : 0;
  if (enc) l.push(`📞 ${enc} ${enc === 1 ? 'encargo pendiente' : 'encargos pendientes'}`);
  const cartas = vida ? vida.noLeidas() : 0;
  if (cartas) l.push(`✉️ ${cartas} ${cartas === 1 ? 'carta sin leer' : 'cartas sin leer'}`);
  const listas = misionesListas();
  if (listas) l.push(`📋 ${listas} ${listas === 1 ? 'misión para recoger' : 'misiones para recoger'}`);
  if (trabajos && trabajos.pendientesHoy()) l.push(`💼 ${trabajos.pendientesHoy()} turnos de trabajo por hacer hoy`);
  if (polvoVentana() > 0.5) l.push('🪟 El cristal de la ventana tiene polvo');
  return l;
}

setTimeout(function alEntrar() {
  if (enMenu()) return setTimeout(alEntrar, 500);
  aplicarTam();
  let guiaTarde = false;
  try {
    guiaTarde = localStorage.getItem('hogar-guia-tarde') === '1';
    if (guiaTarde) localStorage.removeItem('hogar-guia-tarde');
  } catch (e) {}
  guia.empezar(guiaTarde || (estado.historia || 0) >= 3 || nivelCasa() >= 1);
  if (guiaTarde) {
    const yo = sync && sync.activo ? sync.yo : 0;
    const nombres = (estado.pareja && estado.pareja.nombres) || [];
    const chips = [`⭐ Nivel ${nivelXp()}`, `${CASAS[nivelCasa()].icono} ${CASAS[nivelCasa()].nombre}`];
    const obras = OBRAS.filter(o => obraHecha(o)).length;
    if (obras) chips.push(`🏗️ ${obras} ${obras === 1 ? 'obra' : 'obras'}`);
    mascotas.lista.forEach(m => chips.push(`🐾 ${m.nombre}`));
    if ((estado.recuerdos || []).length) chips.push(`🌳 ${estado.recuerdos.length} recuerdos`);
    chips.push(`🪙 ${estado.monedas || 0}`);
    chips.push(`🏡 Sueño al ${sueno.porcentaje()} %`);
    const dias = Math.max(1, estado.diasJugados || Math.round((Date.now() - (estado.inicio || Date.now())) / 86400000) || 1);
    marcarActividadVista();
    mostrarGuiaTarde(ui, { yo: nombres[yo] || '', otro: nombres[1 - yo] || '' }, { dias, chips });
    return;
  }
  if (!estado.bienvenida) {
    estado.bienvenida = true;
    estado.tickets += 1;
    refrescarHud();
    guardar();
    revisarRachaPareja();
    ui.dialogo({
      prisa: true,
      imagen: miniaturas.personaje('lola'), personaje: true,
      titulo: '¡Bienvenidos a casa!',
      texto: 'Soy Pilar, la de la tienda. Este piso está hecho un desastre… Tocad lo que esté roto y os diré qué hace falta. Lo que pidáis os lo subirá el repartidor en el ascensor. ¡Os regalo un ticket para el zarpazo del gato!',
      botones: [{ texto: '¡Vamos allá!', tipo: 'primario' }]
    });
    return;
  }
  const d = { nombre: '' };
  if (sync && sync.activo && estado.pareja && estado.pareja.nombres) d.nombre = estado.pareja.nombres[sync.yo] || '';
  const fecha = revisarFechas(true);
  if (fecha) { d.fecha = fecha; d.confeti = true; sonido.premio(); }
  const rp = revisarRachaPareja(true);
  if (rp) d.rachaPareja = rp;
  if (nuevoDia && habiaPartida) {
    const racha = estado.racha ? estado.racha.n : 1;
    estado.rachaPendiente = racha;
    const diaR = ((racha - 1) % 7) + 1;
    if (diasFuera >= 3) {
      const extra = Math.min(150, 30 * diasFuera);
      estado.monedas += extra;
      estado.tickets += 1;
      d.vuelta = `Hacía ${diasFuera} días que no veníais. Pilar os ha guardado +${extra} monedas y 1 ticket`;
    }
    d.racha = {
      titulo: diaR === 7 ? '¡Semana completa!' : `Día ${diaR} de 7`,
      racha,
      html: album.rachaHtml(racha),
      reclamar: () => {
        if (!estado.rachaPendiente) return null;
        const premio = album.premioRacha(estado.rachaPendiente);
        estado.rachaPendiente = null;
        const partes = [];
        if (premio.monedas) partes.push(`+${premio.monedas} 🪙`);
        if (premio.tickets) partes.push(`+${premio.tickets} 🎟️`);
        estado.gemas = (estado.gemas || 0) + 2;
        partes.push('+2 💎');
        partes.push(...premio.cosas);
        sonido.premio();
        refrescarHud();
        guardar();
        return partes.join(' · ');
      }
    };
    if (rachaPerdonada) d.vuelta = 'Ayer no pasasteis por casa, pero os hemos guardado la racha 😉 (un día de gracia por semana)';
    if (racha > 1) d.etiqueta = { texto: `🔥 ${racha} días seguidos`, color: '#f2a03c' };
    if (diaR === 7) d.confeti = true;
  }
  if (sync && sync.activo) {
    const otro = (estado.pareja && estado.pareja.nombres && estado.pareja.nombres[1 - sync.yo]) || 'Tu pareja';
    const nueva = actividadNueva(estado, sync.yo);
    if (nueva.length) d.pareja = nueva.map(a => ({ ...textoActividad(a, otro), t: a.t }));
    marcarActividadVista();
  }
  const ausencia = habiaPartida && tUltimaSesion && Date.now() - tUltimaSesion > 2 * 3600000;
  refrescarHud();
  guardar();
  if (d.racha || d.fecha || d.pareja || d.rachaPareja) {
    mostrarBienvenida(ui, d);
  }
}, 600);

setTimeout(() => mas.revisarDiario(), 4000);

const reloj = new THREE.Clock();
const puntoMenu = new THREE.Vector3();
let tGuardado = 0;
let avisoCabina = false;
let tChip = 0;
let tMisiones = 0;
let tFotos = 25;
let tProgreso = 0;
const lucesRelleno = [];
let lucesObjetivo = 0;

function estabilizarLuces() {
  let n = 0;
  escena.traverseVisible(o => { if (o.isPointLight && !o.userData.relleno) n++; });
  const objetivo = Math.max(lucesObjetivo, Math.ceil((n + 1) / 4) * 4);
  lucesObjetivo = objetivo;
  const faltan = Math.max(0, objetivo - n);
  while (lucesRelleno.length < faltan) {
    const l = new THREE.PointLight(0x000000, 0, 0.01);
    l.userData.relleno = true;
    l.position.set(0, -50, 0);
    escena.add(l);
    lucesRelleno.push(l);
  }
  lucesRelleno.forEach((l, i) => { l.visible = i < faltan; });
}

function colocarMenu(dt) {
  if (mascotaSel) {
    if (!mascotas.lista.includes(mascotaSel)) {
      mascotaSel = null;
      ui.cerrarMenu();
      return;
    }
    tRefrescoMenu += dt;
    if (tRefrescoMenu > 1.5) {
      tRefrescoMenu = 0;
      refrescarMenu();
    }
    const p = mascotaSel.grupo.position;
    puntoMenu.set(p.x, 0.5 * mascotaSel.e.tam, p.z);
  } else if (controles.seleccionado) {
    const m = controles.seleccionado;
    puntoMenu.set(m.position.x, m.userData.base + m.userData.alto + 0.15, m.position.z);
  } else if (paredObjs && paredObjs.sel) {
    if (!paredObjs.puntoMenu(puntoMenu)) return;
  } else return;
  if (controles.modo === 'arrastrar' || controles.modo === 'gesto' || controles.modo === 'colocar' || controles.modo === 'pared') {
    ui.posicionarMenu(null);
    return;
  }
  if (ui.hojaAbierta || document.querySelector('.pantalla.abierta')) {
    ui.posicionarMenu(null);
    return;
  }
  const s = pantalla(puntoMenu);
  ui.posicionarMenu(s.x, s.y);
}

if (new URLSearchParams(location.search).has('debug')) window.__h = { miniaturas, aplicarTam: () => aplicarTam(), repararFugaVisita: () => repararFugaVisita(), instantanea: () => instantanea(), ruidoVecinoAbajo: t => ruidoVecinoAbajo(t), plantaAbajoAjena: () => plantaAbajoAjena(), abrirGemas: s => abrirGemas(s), abrirHabitaciones: () => abrirHabitaciones(), revisarDeseosMostrador: () => revisarDeseosMostrador(), deseosEnMostrador: t => deseosEnMostrador(t), contexto: () => contexto(), viajes: () => viajes, cambiarHabitacion: i => cambiarHabitacion(i), habsCasa: () => habsCasa(), paloma: () => paloma, abrirObras: () => abrirObras(), abrirPedidos, hacerObra, ambienteObj: ambiente, inventario, minijuegos, encargos, THREE, sala, paredObjs, interacciones, controles, guia, telefono, entregas, trabajos, estado, gestor, mascotas, casa2, mascotas2, social, sorpresas, controles, sala, opcionesMueble, opcionesMascota, sync, lofi, mas, ui, aplicarEstiloCasa, acogedor, pintarChipsVida, experiencia, suciedad, vida, inmobiliaria: () => inmobiliaria, registrar, abrirObras, refrescarHud, inicio, camaraIso, duo, album, usos, renderer, escena, guardar, sueno, juegos, edificio, aplicarRemoto, instantanea, arcade };

renderer.setAnimationLoop(() => {
  const dt = Math.min(reloj.getDelta(), 0.1);
  revisarPresencia(dt);
  const enTienda = !!document.querySelector('#tienda.abierta');
  const fueraPiso = enTienda || !!document.querySelector('#juego:not(.oculto), #minijuego.abierto, #arcade, #zarpazo, #intro-juego, #foto-editor');
  sonido.ponerEnPiso(!fueraPiso && !enMenu());
  lofi.actualizar(ambiente.hora, !enMenu() && !enTienda && (!!usos.musica || !!social.fiesta), enMenu() ? 'menu' : enTienda ? 'tienda' : null);
  tCiudad -= dt;
  if (tCiudad <= 0) {
    tCiudad = 45 + Math.random() * 110;
    if (!fueraPiso && !document.hidden) sonido.ciudad();
  }
  if (enMenu() || juegoTapando()) { sync.actualizar(dt); return; }
  camaraIso.actualizar(dt);
  revisarBotonCentrar(dt);
  sala.actualizarParedes(camaraIso.direccionHorizontal());
  sala.marcarPuerta(gestor.rejilla.visible || !!(paredObjs && paredObjs.arrastrando) || !!(paredObjs && paredObjs.ctx.cuadros && paredObjs.ctx.cuadros() && paredObjs.ctx.cuadros().colocando), texturaVeto());
  sala.actualizar(dt);
  telefono.activo = !visitando;
  telefono.actualizar(dt);
  if (paredObjs) paredObjs.actualizar(dt);
  if (inmobiliaria && !visitando) inmobiliaria.actualizar(dt);
  actualizarPersonajes(dt);
  if (encargos) encargos.actualizar(dt);
  ambiente.actualizar(dt);
  usos.actualizar(dt);
  sync.actualizar(dt);
  animarToques(dt);
  if (!visitando) vida.actualizar(dt);
  casa2.actualizar(dt);
  social.actualizar(dt);
  sorpresas.actualizar(dt);
  globalThis.semillaCalle = (sync && sync.codigo) || 'solo';
  gestor.actualizar(dt);
  interacciones.actualizar(dt);
  mascotas.actualizar(dt);
  tMargenes -= dt;
  if (tMargenes <= 0) {
    tMargenes = 0.5;
    medirMargenes();
  }
  actualizarFlecha(dt);
  moverAmpliar();
  if (!camaraIso.lejos && (edificio.torreVisible || edificio.verTodas)) salirVistaEdificio();
  vecinosReaccionan(dt);
  tPolvo -= dt;
  if (tPolvo <= 0) {
    tPolvo = 3;
    sala.ponerPolvoVentana(polvoVentana());
  }
  entregas.actualizar(dt);
  revisarPaloma(dt);
  revisarRuidoAbajo(dt);
  if (viajes && !visitando) viajes.actualizar(dt);
  suciedad.visibilidadParedes(sala.visibles());
  suciedad.actualizar(dt, hayTrampa());
  mascotas.conRobot(suciedad.robot, dt);
  evitarChoques(dt);
  tMisiones += dt;
  if (tMisiones > 1) {
    tMisiones = 0;
    sacarDelAscensor();
    comprobarEvento();
    pintarClima();
    pareja.revisar();
    pareja.revisarPlanes();
    pareja2.revisarCuentaAtras();
    ambiente.furgoneta = entregas.pedidos.some(p => p.estado === 'camino');
    if (estado.reto && !estado.reto.terminado && Date.now() > estado.reto.fin) terminarReto();
    if (estado.reto && estado.reto.terminado && !estado.reto.estrellas && sync.activo && !dialogoAbierto()) puntuarReto();
    if (tProgreso === 0) pintarChipsVida();
    document.getElementById('acogedor-valor').textContent = acogedor().total;
    tProgreso += 1;
    if (tProgreso >= 3) {
      tProgreso = 0;
      revisarProgreso();
    }
    tFotos += 1;
    if (tFotos > 30) {
      tFotos = 0;
      sincronizarFotos();
    }
    ui.limpieza(suciedad.limpieza());
    ui.contadorMisiones(misionesListas());
    ui.chipEvento(textoChipEvento());
    ordenarHud();
  }
  colocarMenu(dt);
  tChip += dt;
  if (tChip > 0.25) {
    tChip = 0;
    const n = entregas.enPuerta().length;
    const s = entregas.segundosProximo();
    const bloqueado = s === 0 && entregas.visitaEnCabina();
    if (bloqueado && !avisoCabina && !UI.ocupado() && !enMenu()) {
      avisoCabina = true;
      ui.aviso('🛗 Hay una visita en el ascensor. Tocadla para atenderla y así el repartidor podrá subir');
    }
    if (!bloqueado) avisoCabina = false;
    if (bloqueado) ui.chipReparto(`📦 ${n ? `${n} · ` : ''}🛗 visita en el ascensor`, false);
    else if (s !== null) ui.chipReparto(`📦 ${n ? `${n} · ` : ''}${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, false);
    else if (n) ui.chipReparto(`📦 ${n} en la puerta`, true);
    else ui.chipReparto(null);
  }
  aplicarLuzMaqueta(ambiente);
  estabilizarLuces();
  edificio.actualizar(dt, camaraIso, sala.visibles());
  edificio.renderizar(renderer, escena, camaraIso.camara, [sala.hemi, sala.sol]);
  tGuardado += dt;
  if (tGuardado > 20) {
    tGuardado = 0;
    guardar();
  }
});

if ('serviceWorker' in navigator && !esApp) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && sync && sync.activo && sync.enDirecto) sync.emitir('estoy', { act: 'fuera' });
  if (!document.hidden) tPresencia = 99;
});

chat = new Chat({ sync, ui, sonido, estado, alCambiar: () => pintarPresencia(), abrirAnimo: () => abrirAnimo() });
document.getElementById('pill-pareja').addEventListener('click', () => { sonido.tocar(); chat.abrir(); });
setTimeout(() => sync && sync.activo && chat.sincronizar(), 6000);
setTimeout(() => {
  try {
    if (!estado.bienvenida || localStorage.getItem('hogar-nov-153')) return;
    localStorage.setItem('hogar-nov-153', '1');
    ui.aviso('🆕 ¡Pilar ha traído 19 muebles nuevos! Buscad la etiqueta NUEVO en la tienda');
  } catch (e) {}
}, 9000);
