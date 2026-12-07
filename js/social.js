import { paga } from './balance.js';
import * as THREE from 'three';
import { crearPersonaje, animarPersonaje } from './personajes.js';

const INVITADOS = {
  mama: 'Mamá',
  mateo: 'Mateo',
  sol: 'Sol',
  amigos: 'Dani',
  lola: 'Pilar'
};
const MUSICA = ['radio', 'piano', 'arcade', 'tele'];
const LAMPARAS = ['lampara', 'lampara-mesa', 'lampara-lava', 'lampara-corazon', 'arbol-navidad', 'calabaza', 'chimenea'];
const NOTAS_FIESTA = [523.3, 659.3, 784, 659.3, 587.3, 698.5, 880, 698.5];

function escapar(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function hoy() {
  return new Date().toDateString();
}

function hashTexto(t) {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
  return h >>> 0;
}

const F = (id, t, x = {}) => ({ id, en: 'F', t, ...x });
const I = (id, t, x = {}) => ({ id, en: 'I', t, ...x });
const D = (id, t, x = {}) => ({ id, en: 'D', t, ...x });
const A = (id, t, x = {}) => ({ id, en: 'A', t, ...x });
const C = (id, u, v, x = {}) => ({ id, en: 'C', u, v, ...x });
const S = (id, sobre, x = {}) => ({ id, sobre, ...x });
const J = (id, junto, lado, x = {}) => ({ id, junto, lado, ...x });
const Fr = (id, frente, dist = 0, x = {}) => ({ id, frente, dist, ...x });

export const SALONES_ANTIGUOS = [
  ['sofa', 'mesa-centro', 'tele', 'alfombra', 'planta', 'monstera', 'rosas', 'reloj-pie', 'lampara', 'arcade'],
  ['arcade', 'escritorio', 'ordenador', 'silla', 'libreria', 'cactus', 'lampara-arco', 'radio'],
  ['sofa-dos', 'monstera', 'planta', 'cactus', 'tulipanes', 'maceta-grande', 'tocadiscos', 'alfombra', 'arcade', 'lampara'],
  ['arcade', 'sofa', 'tele', 'consola', 'mesa-centro', 'nevera', 'planta', 'radio'],
  ['mostrador-tienda', 'libreria', 'frutero', 'butaca', 'planta', 'rosas', 'pecera', 'arcade', 'lampara']
];

const BANO = (x = {}) => [
  I('banera', 0, { k: 'banera' }), F('lavabo', 0.55, { k: 'lav' }), F('inodoro', 0.97), D('toallero', 0.35),
  Fr('alfombra-bano', 'banera', 0), D('planta', 0.95), ...(x.extra || [])
];

export const VECINOS = {
  mama: {
    nombre: 'Mamá', icono: '👵', piso: 'Casa de Mamá', planta: 'Nº 7 · 5º', record: 640, likes: 31, nivel: 3,
    saludo: '¡Ay, qué alegría que vengáis! Pasad, pasad, que tengo las plantas sedientas.',
    gracias: ['¡Qué detalle, cariño! Os lo guardo con mucho amor.', 'Uy, no hacía falta… ¡pero me encanta!'],
    habs: [
      { nombre: 'Salón', tam: [6, 6], decor: { suelo: 'roble', papel: 'flores', cortina: 'lino', bombilla: 'calida' }, variantes: [
        [F('tele', 0.5, { k: 'tv' }), Fr('alfombra', 'tv', 1), Fr('mesa-centro', 'tv', 2, { k: 'mc' }), Fr('sofa', 'tv', 4, { color: 1 }), S('rosas', 'mc'),
          F('reloj-pie', 0.06), F('planta', 0.94), I('butaca', 0.35, { k: 'but', color: 2 }), J('mesita', 'but', 's', { r: 1, k: 'mes' }), S('lampara-mesa', 'mes'),
          I('monstera', 0.92), D('arcade', 0.1), D('lampara', 0.55), D('libreria', 0.85)],
        [I('tele', 0.45, { k: 'tv' }), Fr('alfombra', 'tv', 1, { r: 1 }), Fr('mesa-centro', 'tv', 2, { k: 'mc' }), Fr('sofa', 'tv', 4), S('jarron', 'mc'),
          F('piano', 0.82, { k: 'piano' }), F('reloj-pie', 0.5), F('monstera', 0.05), D('arcade', 0.92), I('lampara', 0.95), F('planta', 0.3), D('butaca', 0.1, { color: 1 })]
      ] },
      { nombre: 'Cocina', tam: [5, 4], decor: { suelo: 'hidraulico', papel: 'vichy', cortina: 'mostaza' }, variantes: [
        [F('nevera', 0, { k: 'nev' }), F('encimera', 0.42, { k: 'enc' }), F('cocina', 0.64), F('encimera', 0.86, { k: 'enc2' }), S('cafetera', 'enc'), S('especiero', 'enc2'),
          C('mesa', 0, 0.45, { k: 'mesa' }), J('silla', 'mesa', 'o'), J('silla', 'mesa', 'e'), J('silla', 'mesa', 's'), S('frutero', 'mesa'), I('lavadora', 0.55), D('planta', 0.95)],
        [I('nevera', 0, { k: 'nev' }), I('encimera', 0.45, { k: 'enc' }), I('cocina', 0.7), S('microondas', 'enc'), F('encimera', 0.55, { k: 'enc2' }), S('cafetera', 'enc2'),
          C('isla', 0.25, 0.3, { k: 'isla' }), J('taburete', 'isla', 's', { dx: -1 }), J('taburete', 'isla', 's', { dx: 1 }), S('frutero', 'isla'), D('lavadora', 0.1), D('planta', 0.95)]
      ] },
      { nombre: 'Dormitorio', tam: [5, 5], decor: { suelo: 'roble', papel: 'rayas', cortina: 'rosa' }, variantes: [
        [F('cama-doble', 0.5, { k: 'cama', color: 1 }), J('mesita', 'cama', 'o', { r: 0, al: true, k: 'm1' }), J('mesita', 'cama', 'e', { r: 0, al: true, k: 'm2' }), S('lampara-mesa', 'm1'), S('jarron', 'm2'),
          I('comoda', 0.65, { k: 'com' }), S('velas', 'com'), D('espejo', 0.35), D('perchero', 0.9), Fr('alfombra', 'cama', 0), F('bonsai', 0.02)],
        [I('cama-doble', 0.4, { k: 'cama' }), J('mesita', 'cama', 'n', { r: 1, al: true, k: 'm1' }), S('lampara-mesa', 'm1'), F('comoda', 0.75, { k: 'com' }), S('jarron', 'com'),
          F('perchero', 0.97), D('espejo', 0.6), D('butaca', 0.15), F('tulipanes', 0.35)]
      ] },
      { nombre: 'Baño', tam: [4, 4], decor: { suelo: 'terrazo', papel: 'rayas', cortina: 'azul' }, variantes: [BANO(), [F('banera', 0.0, { k: 'banera' }), I('lavabo', 0.9), D('inodoro', 0.15), D('toallero', 0.6), Fr('alfombra-bano', 'banera', 0), F('planta', 0.97)]] }
    ],
    suciedad: [['polvo', 0.4, 0.5], ['telarana', 0, 0]]
  },
  mateo: {
    nombre: 'Mateo', icono: '🤓', piso: 'Piso de Mateo', planta: 'Nº 9 · 2ºB', record: 1420, likes: 12, nivel: 1,
    saludo: 'Hola, vecinos… perdonad el desorden. ¿Os atrevéis con mi récord en la recreativa?',
    gracias: ['Vaya… gracias. Nadie me regala nunca nada.', '¡Esto es justo lo que necesitaba! Bueno, creo.'],
    habs: [
      { nombre: 'Salón', tam: [5, 5], decor: { suelo: 'ceniza', led: 'azul', bombilla: 'fria' }, variantes: [
        [F('escritorio', 0.3, { k: 'esc' }), S('ordenador', 'esc'), Fr('silla', 'esc', 0), J('impresora', 'esc', 'e', { r: 0 }), F('libreria', 0.78, { k: 'lib' }), F('cactus', 1),
          I('arcade', 0.15), I('sofa-dos', 0.7, { k: 'sofa', color: 2 }), Fr('mesa-centro', 'sofa', 1, { k: 'mc' }), S('radio', 'mc'), D('lampara-arco', 0.3), D('caja', 0.85, { k: 'caja' }), S('caja', 'caja'), C('libros', 0.5, 0.6)],
        [I('escritorio', 0.25, { k: 'esc' }), S('ordenador', 'esc'), Fr('silla', 'esc', 0), F('arcade', 0.5), F('libreria', 0.9), D('sofa-dos', 0.55, { k: 'sofa' }), Fr('mesa-centro', 'sofa', 1, { k: 'mc' }), S('consola', 'mc'),
          I('caja', 0.8, { k: 'caja' }), S('caja', 'caja'), I('caja', 0.95), C('libros', -0.1, 0.7), F('cactus', 0.05), D('lampara', 0.05)]
      ] },
      { nombre: 'Dormitorio', tam: [4, 4], decor: { suelo: 'ceniza', papel: 'estrellas' }, variantes: [
        [F('cama', 0.25, { k: 'cama', color: 2 }), J('mesita', 'cama', 'e', { r: 0, al: true, k: 'm' }), S('libros', 'm'), D('perchero', 0.9), I('caja', 0.92), A('planta', 0.95), C('pelota', 0.3, 0.6)],
        [I('cama', 0.1, { k: 'cama' }), J('mesita', 'cama', 's', { r: 1, al: true, k: 'm' }), S('lampara-lava', 'm'), F('perchero', 0.95), D('caja', 0.4), D('libros', 0.6)]
      ] },
      { nombre: 'Azotea', tam: [5, 5], decor: {}, variantes: [
        [F('caja', 0.05, { k: 'c1' }), S('caja', 'c1'), F('caja', 0.2), F('bici', 0.55), D('tumbona', 0.25, { k: 'tum' }), D('sombrilla', 0.7), C('barbacoa', -0.15, 0.25),
          I('farola', 0.9), A('maceta-grande', 0.9), C('silla', 0.3, -0.2, { r: 2 }), F('cactus', 0.98)],
        [I('tumbona', 0.3), I('sombrilla', 0.75), F('barbacoa', 0.4), F('caja', 0.9, { k: 'c1' }), S('caja', 'c1'), D('bici', 0.5), C('mesa', 0.2, 0.2, { k: 'mesa' }), J('silla', 'mesa', 's'), J('silla', 'mesa', 'e'), A('farola', 0.1)]
      ] }
    ],
    suciedad: [['polvo', -0.5, 0.4], ['barro', 0.3, -0.2], ['bichos', 0.5, 0.6]]
  },
  sol: {
    nombre: 'Sol', icono: '🌻', piso: 'Estudio de Sol', planta: 'Nº 11 · 4ºA', record: 980, likes: 57, nivel: 1, azoteaJardin: true,
    saludo: '¡Bienvenidos a mi jungla! Si veis una planta mustia, salvadla, porfa 🌿',
    gracias: ['¡AAAH, me encanta! Ahora mismo lo pongo.', '¡Sois los mejores vecinos del mundo!'],
    habs: [
      { nombre: 'Estudio', tam: [6, 6], decor: { suelo: 'blanca', papel: 'hojas', cortina: 'estor', led: 'calida' }, variantes: [
        [I('cama', 0.75, { k: 'cama', color: 3 }), J('mesita', 'cama', 'n', { r: 1, al: true, k: 'm' }), S('lampara-mesa', 'm'), F('encimera', 0.12, { k: 'enc' }), F('cocina', 0.32), S('cafetera', 'enc'),
          F('sofa-dos', 0.78, { k: 'sofa' }), Fr('alfombra', 'sofa', 0), Fr('mesa-centro', 'sofa', 1, { k: 'mc' }), S('tocadiscos', 'mc'),
          D('maceta-grande', 0.02), D('monstera', 0.22), D('arcade', 0.48), D('huerto', 0.78), A('planta', 0.55), A('cactus', 0.8), F('monstera', 0.55), C('caballete', 0.15, 0.55), F('bonsai', 1), I('tulipanes', 0.3)],
        [F('cama', 0.85, { k: 'cama', color: 3 }), J('mesita', 'cama', 'o', { r: 0, al: true, k: 'm' }), S('planta', 'm'), I('encimera', 0.2, { k: 'enc' }), I('cocina', 0.4), S('cafetera', 'enc'),
          D('sofa-dos', 0.45, { k: 'sofa' }), Fr('alfombra', 'sofa', 0, { r: 1 }), Fr('mesa-centro', 'sofa', 1, { k: 'mc' }), S('tocadiscos', 'mc'), F('arcade', 0.1),
          F('maceta-grande', 0.45), F('monstera', 0.6), D('monstera', 0.05), D('huerto', 0.9), I('planta', 0.8), I('cactus', 0.95), C('caballete', -0.2, 0.45), A('bonsai', 0.3), A('tulipanes', 0.5)]
      ] },
      { nombre: 'Azotea', tam: [6, 6], decor: {}, variantes: [
        [F('huerto', 0.15), F('huerto', 0.45), F('cerezo', 0.85), I('columpio', 0.45), D('hamaca', 0.5), C('mesa-picnic', 0.05, 0.25), A('maceta-grande', 0.1), A('maceta-grande', 0.9), C('gnomo', 0.6, 0.65), F('farolillos', 0.65), I('planta', 0.95)],
        [F('cerezo', 0.1), F('huerto', 0.55), F('huerto', 0.85), D('columpio', 0.5), C('fuente', -0.1, 0.1), I('hamaca', 0.5), A('maceta-grande', 0.5), C('gnomo', 0.55, -0.4), I('farolillos', 0.1), A('bonsai', 0.9)]
      ] }
    ],
    suciedad: [['barro', -0.3, 0.3]]
  },
  amigos: {
    nombre: 'Dani', icono: '🎮', piso: 'Piso de Dani', planta: 'Nº 9 · 3ºC', record: 2150, likes: 22, nivel: 2,
    saludo: '¡Ey! Mi casa es vuestra casa. Si me ganáis en la arcade os invito a algo.',
    gracias: ['¡Toma ya! Gracias, de verdad.', '¡Me flipa! Os debo una.'],
    habs: [
      { nombre: 'Salón', tam: [6, 6], decor: { suelo: 'nogal', papel: 'estrellas', led: 'morado', bombilla: 'rosa' }, variantes: [
        [F('tele', 0.5, { k: 'tv' }), J('consola', 'tv', 'e', { r: 0 }), Fr('alfombra', 'tv', 1), Fr('puff', 'tv', 2, { dx: -1, color: 2 }), Fr('puff', 'tv', 2, { dx: 1, color: 3 }), Fr('sofa', 'tv', 4, { color: 2 }),
          D('arcade', 0.12), I('estanteria', 0.3, { k: 'est' }), S('libros', 'est'), I('lampara-lava', 0.6), F('planta', 0.96), D('radio', 0.6), D('neon-corazon', 0.85), F('bici', 0.08, { r: 0 })],
        [I('tele', 0.5, { k: 'tv' }), J('consola', 'tv', 's', { r: 1 }), Fr('alfombra', 'tv', 1, { r: 1 }), Fr('sofa', 'tv', 4), F('arcade', 0.15), F('arcade', 0.45), F('estanteria', 0.8, { k: 'est' }), S('radio', 'est'),
          D('puff-corazon', 0.1), I('lampara-lava', 0.95), F('planta', 1), D('neon-corazon', 0.95)]
      ] },
      { nombre: 'Cocina', tam: [4, 4], decor: { suelo: 'terrazo', papel: 'ladrillo' }, variantes: [
        [F('nevera', 0, { k: 'nev' }), F('encimera', 0.6, { k: 'enc' }), F('cocina', 0.95), S('microondas', 'enc'), C('mesa', 0.1, 0.45, { k: 'mesa' }), J('silla', 'mesa', 's'), J('silla', 'mesa', 'e'), S('frutero', 'mesa'), I('caja', 0.9)]
      ] },
      { nombre: 'Dormitorio', tam: [5, 4], decor: { suelo: 'ceniza', papel: 'estrellas', led: 'azul' }, variantes: [
        [F('cama', 0.2, { k: 'cama', color: 2 }), J('mesita', 'cama', 'o', { r: 0, al: true, k: 'm' }), S('lampara-lava', 'm'), I('escritorio', 0.85, { k: 'esc' }), S('ordenador', 'esc'), Fr('silla', 'esc', 0),
          D('bici', 0.5), F('cactus', 0.95), F('perchero', 0.7)],
        [I('cama', 0.2, { k: 'cama' }), F('escritorio', 0.75, { k: 'esc' }), S('ordenador', 'esc'), Fr('silla', 'esc', 0), D('perchero', 0.1), D('bici', 0.8), I('cactus', 0.95)]
      ] }
    ],
    suciedad: [['polvo', 0.2, 0.6], ['caca', -0.6, -0.4], ['barro', 0.6, -0.5], ['telarana', 0, 0]]
  },
  lola: {
    nombre: 'Pilar', icono: '🛍️', piso: 'Casa de Pilar', planta: 'Nº 3 · Bajo B', record: 760, likes: 44, nivel: 4,
    saludo: '¡Hola, clientes favoritos! Aquí guardo lo que no cabe en la tienda… y alguna sorpresa.',
    gracias: ['¡Qué apañados! Esto lo pongo en el escaparate.', '¡Gracias, tesoros! Lo voy a cuidar un montón.'],
    habs: [
      { nombre: 'Salón', tam: [7, 6], decor: { suelo: 'marmol', papel: 'rayas', cortina: 'granate', bombilla: 'calida' }, variantes: [
        [F('chimenea', 0.5, { k: 'chim' }), Fr('alfombra', 'chim', 1), Fr('mesa-centro', 'chim', 2, { k: 'mc' }), Fr('sofa', 'chim', 4, { color: 3 }), S('rosas', 'mc'),
          I('butaca', 0.4, { k: 'b1', color: 1 }), D('butaca', 0.4, { color: 1 }), J('mesita', 'b1', 'n', { r: 1, k: 'mes' }), S('lampara-mesa', 'mes'),
          F('reloj-pie', 0.06), F('monstera', 0.94), I('piano', 0.9), D('arcade', 0.9), D('acuario', 0.1, { k: 'acu' })],
        [I('chimenea', 0.45, { k: 'chim' }), Fr('alfombra', 'chim', 1, { r: 1 }), Fr('mesa-centro', 'chim', 2, { k: 'mc' }), Fr('sofa', 'chim', 4), S('jarron', 'mc'),
          F('piano', 0.2), F('reloj-pie', 0.5), F('libreria', 0.7), F('monstera', 0.95), A('arcade', 0.9), I('lampara-arco', 0.95), D('sillon-huevo', 0.05)]
      ] },
      { nombre: 'Cocina', tam: [6, 5], decor: { suelo: 'ajedrez', papel: 'vichy', cortina: 'lino' }, variantes: [
        [F('nevera', 0, { k: 'nev' }), F('encimera', 0.38, { k: 'enc' }), F('cocina', 0.58), F('encimera', 0.78, { k: 'enc2' }), F('encimera', 0.98, { k: 'enc3' }), S('cafetera', 'enc'), S('microondas', 'enc2'), S('especiero', 'enc3'),
          C('isla', 0, 0.25, { k: 'isla' }), J('taburete', 'isla', 's', { dx: -1 }), J('taburete', 'isla', 's'), J('taburete', 'isla', 's', { dx: 1 }), S('frutero', 'isla'), I('lavadora', 0.6), D('planta', 0.9), D('huerto', 0.4)]
      ] },
      { nombre: 'Comedor', tam: [5, 5], decor: { suelo: 'nogal', papel: 'flores', cortina: 'granate' }, variantes: [
        [C('mesa', 0, 0.1, { k: 'mesa' }), J('silla', 'mesa', 'n'), J('silla', 'mesa', 's'), J('silla', 'mesa', 'o'), J('silla', 'mesa', 'e'), S('jarron', 'mesa'),
          F('recibidor', 0.5, { k: 'rec' }), S('velas', 'rec'), F('planta', 0.05), F('planta', 0.95), I('tocadiscos', 0.5), D('lampara', 0.15), D('pecera', 0.7)]
      ] },
      { nombre: 'Dormitorio', tam: [6, 6], decor: { suelo: 'blanca', papel: 'lunares', cortina: 'rosa', led: 'rosa' }, variantes: [
        [F('cama-doble', 0.5, { k: 'cama', color: 2 }), J('mesita', 'cama', 'o', { r: 0, al: true, k: 'm1' }), J('mesita', 'cama', 'e', { r: 0, al: true, k: 'm2' }), S('lampara-mesa', 'm1'), S('lampara-mesa', 'm2'),
          Fr('alfombra', 'cama', 0), I('comoda', 0.6, { k: 'com' }), S('jarron', 'com'), D('espejo', 0.3), D('perchero', 0.6), D('sillon-huevo', 0.9), I('reloj-pie', 0.95)],
        [I('cama-doble', 0.35, { k: 'cama' }), J('mesita', 'cama', 'n', { r: 1, al: true, k: 'm1' }), S('lampara-mesa', 'm1'), F('comoda', 0.7, { k: 'com' }), S('velas', 'com'), F('espejo', 0.95),
          D('sillon-huevo', 0.1), D('perchero', 0.5), A('monstera', 0.95)]
      ] },
      { nombre: 'Baño', tam: [4, 4], decor: { suelo: 'marmol', papel: 'rayas', cortina: 'lino' }, variantes: [BANO({ extra: [A('jarron', 0.9)] })] },
      { nombre: 'Almacén', tam: [5, 4], decor: { suelo: 'ceniza', papel: 'ladrillo' }, variantes: [
        [F('estanteria', 0.15), F('estanteria', 0.5), F('estanteria', 0.85), I('mostrador-tienda', 0.5, { k: 'most' }), S('cafetera', 'most'),
          C('caja', 0.3, 0.3, { k: 'c1' }), S('caja', 'c1', { k: 'c2' }), S('caja', 'c2'), C('caja', 0.5, 0.3), C('caja', 0.3, 0.6), D('banco-trabajo', 0.6, { k: 'banco' }), S('regalos', 'banco'), D('frutero', 0.05)]
      ] }
    ],
    suciedad: [['polvo', -0.4, -0.5]]
  }
};

const PISOS_NPC = { mama: [3, 5, 6, 7], mateo: [3, 2, 4], sol: [3, 4], amigos: [3, 2, 5], lola: [3, 2, 1, 5, 6, 0] };
const SUCIOS_NPC = { mama: ['polvo', 'telarana'], mateo: ['polvo', 'barro', 'bichos', 'telarana'], sol: ['barro', 'polvo'], amigos: ['polvo', 'barro', 'telarana', 'bichos'], lola: ['polvo', 'telarana'] };
const PLANTAS_IDS = ['planta', 'cactus', 'jarron', 'cerezo', 'rosas', 'maceta-grande', 'monstera', 'bonsai', 'tulipanes'];
const SED_H = 20;
const FRASES_TELE = ['😂', '📺', '😮', '🤣'];
const FRASES_PASEO = ['Voy un momento arriba, ahora vuelvo.', 'Voy a ver cómo está la cocina…', 'Tengo que mirar una cosa abajo.'];

const FRASES_GEMA = ['¡Anda! Algo brilla por aquí…', '💎 ¡Una gema escondida!', '¡Qué suerte! Estaba detrás del mueble.'];

export class Social {
  constructor(ctx) {
    this.ctx = ctx;
    this.visita = null;
    this.fiesta = null;
    this.t = 0;
    const barra = document.createElement('div');
    barra.id = 'visita-barra';
    barra.className = 'oculto';
    barra.innerHTML = `
      <div class="vb-cab"><b></b><small></small></div>
      <div class="vb-habs"><button data-h="-1">‹</button><span></span><button data-h="1">›</button></div>
      <div class="vb-botones"><button class="vb-like">❤️ Me gusta</button><button class="vb-regalo">🎁 Regalo</button><button class="vb-nota">📝 Nota</button><button class="vb-volver primario">🏠 Volver</button></div>
      <div class="vb-ayuda"></div>`;
    document.body.appendChild(barra);
    this.barra = barra;
    barra.querySelectorAll('.vb-habs button').forEach(b => b.addEventListener('click', () => this.moverHab(Number(b.dataset.h))));
    barra.querySelector('.vb-like').addEventListener('click', () => this.like());
    barra.querySelector('.vb-nota').addEventListener('click', () => this.nota());
    barra.querySelector('.vb-regalo').addEventListener('click', () => this.regalar());
    this.marcas = [];
    const capaM = document.createElement('div');
    capaM.id = 'visita-marcas';
    document.body.appendChild(capaM);
    this.capaMarcas = capaM;
    barra.querySelector('.vb-volver').addEventListener('click', () => this.volver());
  }

  get estado() {
    return this.ctx.estado;
  }

  amigos() {
    if (!this.estado.amigos) this.estado.amigos = [];
    return this.estado.amigos;
  }

  abrir() {
    const { ui, sync } = this.ctx;
    const amigos = this.amigos();
    const recibidas = (this.estado.visitas || []).slice(-6).reverse();
    const vecinos = Object.entries(VECINOS).map(([id, v]) => {
      const a = this.ayudasHoy(`npc-${id}`);
      const hechas = (a.regadas || []).length + (a.limpias || 0) + (a.arcade ? 1 : 0);
      return `<button class="vecino-fila" data-vecino="${id}"><span class="vec-ico">${v.icono}</span><div><b>${v.piso}</b><small>${v.planta} · ${v.habs.length > 1 ? `🏠 ${v.habs.length} plantas` : '🏠 1 planta'} · ❤️ ${v.likes + ((this.estado.likesNpc || {})[id] || 0)}${hechas ? ` · 🤝 ${hechas} ayudas hoy` : ''}</small></div><em>Visitar ›</em></button>`;
    }).join('');
    const cuerpo = ui.abrirGen('🏘️ Social', `
      <p class="gen-intro">Visitad a vuestros vecinos y amigos: dadles un me gusta, dejadles regalos, regadles las plantas, limpiad un poco o batid su récord en la arcade. Algunos días hay una 💎 escondida que solo encuentra quien visita…</p>
      <h4 class="gen-sub">🏘️ Vecinos de la calle</h4>
      <div class="vecinos">${vecinos}</div>
      <h4 class="gen-sub">👫 Amigos</h4>
      <div class="codigo-propio">${sync.activo ? `Vuestro código para que os visiten:<b>${sync.codigo}</b>` : 'Conectad la casa desde el menú principal para que vuestros amigos os puedan visitar.'}</div>
      <div class="campo fila-campo"><input id="cod-visita" maxlength="8" placeholder="Código de un amigo" autocapitalize="characters"><button class="primario" id="ir-visita">Visitar</button></div>
      ${amigos.length ? `<h4 class="gen-sub">Casas de amigos</h4><div class="amigos">${amigos.map(a => `<div class="amigo"><span>🏠</span><div><b>${escapar(a.nombre || a.codigo)}</b><small>${a.codigo}</small></div><button data-ir="${a.codigo}">Visitar</button><button class="quitar" data-quitar="${a.codigo}">✕</button></div>`).join('')}</div>` : ''}
      <div class="botones-social">
        <button class="fila-accion" id="ver-ranking"><span>🏆</span><div><b>Ranking de casas</b><small>Las casas más acogedoras de vuestros amigos</small></div></button>
        <button class="fila-accion" id="montar-fiesta"><span>🎉</span><div><b>Montar una fiesta</b><small>${this.puedeFiesta() ? 'Invitad gente: cuentan la comida, la música y las luces' : 'Ya habéis hecho fiesta hoy. ¡Mañana más!'}</small></div></button>
      </div>
      ${recibidas.length ? `<h4 class="gen-sub">Os han visitado</h4><div class="visitas-recibidas">${recibidas.map(v => `<div><b>${v.like ? '❤️' : '📝'} ${escapar(v.de || 'Alguien')}</b>${v.nota ? `<small>"${escapar(v.nota)}"</small>` : ''}${v.codigo && /^[A-Z0-9]{4,8}$/.test(v.codigo) ? `<button class="vis-bloquear" data-bloquear="${v.codigo}" data-nombre="${escapar(v.de || 'Alguien')}">🚫 Bloquear</button>` : ''}</div>`).join('')}</div>` : ''}
      ${(this.estado.bloqueados || []).length ? `<button class="enlace" id="ver-bloqueados">🚫 Casas bloqueadas (${this.estado.bloqueados.length})</button>` : ''}
      <p class="gen-intro">❤️ ${this.estado.likes || 0} me gusta en vuestra casa</p>`, () => this.ctx.abrirMas());
    const input = cuerpo.querySelector('#cod-visita');
    cuerpo.querySelector('#ir-visita').addEventListener('click', () => this.visitar(input.value.trim().toUpperCase()));
    cuerpo.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => this.visitar(b.dataset.ir)));
    cuerpo.querySelectorAll('[data-quitar]').forEach(b => b.addEventListener('click', () => {
      this.estado.amigos = amigos.filter(a => a.codigo !== b.dataset.quitar);
      this.ctx.guardar();
      this.abrir();
    }));
    cuerpo.querySelectorAll('[data-vecino]').forEach(b => b.addEventListener('click', () => this.visitarVecino(b.dataset.vecino)));
    cuerpo.querySelectorAll('[data-bloquear]').forEach(b => b.addEventListener('click', () => this.bloquear(b.dataset.bloquear, b.dataset.nombre)));
    const vb = cuerpo.querySelector('#ver-bloqueados');
    if (vb) vb.addEventListener('click', () => this.verBloqueados());
    cuerpo.querySelector('#ver-ranking').addEventListener('click', () => this.ranking());
    cuerpo.querySelector('#montar-fiesta').addEventListener('click', () => this.prepararFiesta());
  }

  async visitar(codigo) {
    const { ui, sync } = this.ctx;
    if (!/^[A-Z0-9]{4,8}$/.test(codigo)) {
      ui.aviso('Escribid un código válido', true);
      return;
    }
    if (codigo === sync.codigo) {
      ui.aviso('¡Esa es vuestra casa! 😄', true);
      return;
    }
    ui.aviso('🚶 Yendo de visita…');
    let datos = null;
    try {
      datos = await sync.verCasa(codigo);
    } catch (e) {
      ui.aviso('No hay conexión ahora mismo', true);
      return;
    }
    if (!datos || !datos.estado) {
      ui.aviso('No existe ninguna casa con ese código', true);
      return;
    }
    const e = datos.estado;
    const nombre = (e.pareja && e.pareja.casa) || 'Casa de amigos';
    const amigos = this.amigos();
    const ya = amigos.find(a => a.codigo === codigo);
    if (ya) ya.nombre = nombre;
    else amigos.push({ codigo, nombre });
    this.estado.amigos = amigos.slice(-20);
    this.ctx.guardar();
    ui.cerrarHojas();
    this.aplicarOcultos(codigo, datos);
    this.visita = { codigo, datos, nombre, hab: 0 };
    this.npc = null;
    this.barra.classList.remove('es-npc');
    this.ctx.entrarVisita(datos);
    this.ctx.verHabitacionVisita(0);
    this.pintarBarra();
    this.barra.classList.remove('oculto');
    this.ctx.sonido.premio();
  }

  pintarBarra() {
    const v = this.visita;
    const e = v.datos.estado;
    const nombres = e.pareja && e.pareja.nombres ? e.pareja.nombres.filter(Boolean).join(' y ') : '';
    const habs = this.ctx.habitacionesDe(v.datos);
    this.barra.querySelector('.vb-cab b').textContent = `🏠 ${v.nombre}`;
    this.barra.querySelector('.vb-cab small').textContent = `${nombres ? `${nombres} · ` : ''}❤️ ${e.likes || 0}`;
    this.barra.querySelector('.vb-habs span').textContent = habs[v.hab] || 'Salón';
    this.barra.querySelector('.vb-habs').classList.toggle('oculto', habs.length < 2);
    const dado = (this.estado.likesDados || {})[v.codigo] === hoy();
    this.barra.querySelector('.vb-like').classList.toggle('dado', dado);
  }

  moverHab(d) {
    const v = this.visita;
    const n = this.ctx.habitacionesDe(v.datos).length;
    this.irHab((v.hab + d + n) % n);
  }

  miNombre() {
    const p = this.estado.pareja;
    return (p && p.casa) || 'Unos amigos';
  }

  async like() {
    const v = this.visita;
    if (!this.estado.likesDados) this.estado.likesDados = {};
    if (v.npc) {
      if (this.estado.likesDados[v.codigo] === hoy()) {
        this.ctx.ui.aviso('Ya le habéis dado un me gusta hoy ❤️');
        return;
      }
      this.estado.likesDados[v.codigo] = hoy();
      if (!this.estado.likesNpc) this.estado.likesNpc = {};
      this.estado.likesNpc[v.npc] = (this.estado.likesNpc[v.npc] || 0) + 1;
      this.ctx.guardarSiempre();
      this.ctx.sonido.premio();
      this.reaccion('❤️');
      this.hablarNpc(['¡Ay, gracias! ❤️', '¡Qué bonito que os guste!', '¡Me habéis alegrado el día!'][Math.floor(Math.random() * 3)]);
      this.ctx.xp(3);
      this.pintarBarra();
      return;
    }
    if (this.estado.likesDados[v.codigo] === hoy()) {
      this.ctx.ui.aviso('Ya les habéis dado un me gusta hoy ❤️');
      return;
    }
    const ok = await this.ctx.sync.mandarA(v.codigo, 'visita', { like: true, de: this.miNombre(), codigo: this.ctx.sync.codigo || null });
    if (!ok) {
      this.ctx.ui.aviso('No se ha podido enviar', true);
      return;
    }
    this.estado.likesDados[v.codigo] = hoy();
    this.ctx.guardarSiempre();
    v.datos.estado.likes = (v.datos.estado.likes || 0) + 1;
    this.ctx.sonido.premio();
    this.ctx.ui.aviso('❤️ ¡Les ha llegado vuestro me gusta!');
    this.reaccion('❤️');
    this.pintarBarra();
  }

  reaccion(emoji) {
    const r = document.createElement('div');
    r.className = 'reaccion-grande';
    r.textContent = emoji;
    r.style.left = '45%';
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 2600);
  }

  casaNpc(id) {
    if (!this.estado.casasNpc) this.estado.casasNpc = {};
    let st = this.estado.casasNpc[id];
    if (!st) st = this.estado.casasNpc[id] = { t: Date.now() - 10 * 3600000, suc: {}, agua: {} };
    return st;
  }

  simularCasa(id) {
    const v = VECINOS[id];
    const st = this.casaNpc(id);
    const ahora = Date.now();
    const horas = Math.min(72, (ahora - st.t) / 3600000);
    if (horas < 0.02) return st;
    v.habs.forEach((h, i) => {
      const tipos = h.nombre === 'Azotea' ? ['barro', 'polvo'] : SUCIOS_NPC[id] || ['polvo'];
      const L = st.suc[i] || (st.suc[i] = []);
      let quitar = Math.floor(horas / 9 + Math.random() * 0.6);
      while (quitar-- > 0 && L.length) L.splice(Math.floor(Math.random() * L.length), 1);
      let n = Math.floor(horas / (i === 0 ? 4 : 7) + Math.random() * 0.7);
      while (n-- > 0 && L.length < (i === 0 ? 4 : 3)) {
        let tipo = tipos[Math.floor(Math.random() * tipos.length)];
        const huecos = [0, 1, 2, 3, 4, 5].filter(k => !L.some(x => x.tipo === 'telarana' && x.hueco === k));
        if (tipo === 'telarana' && !huecos.length) tipo = 'polvo';
        L.push({ ref: `n${ahora.toString(36)}${Math.random().toString(36).slice(2, 6)}`, tipo, u: Math.random() * 1.6 - 0.8, v: Math.random() * 1.6 - 0.8, ...(tipo === 'telarana' ? { hueco: huecos[Math.floor(Math.random() * huecos.length)] } : {}) });
      }
    });
    for (const k of Object.keys(st.agua)) {
      if (ahora - st.agua[k] > 30 * 3600000 && Math.random() < Math.min(0.9, horas / 24)) st.agua[k] = ahora - Math.random() * 8 * 3600000;
    }
    st.t = ahora;
    return st;
  }

  estadoVecino(id) {
    const v = VECINOS[id];
    const dia = Math.floor(Date.now() / 86400000);
    const turno = Math.floor(dia / 3) + (this.turnoExtra || 0);
    const nivel = v.nivel || 1;
    const st = this.simularCasa(id);
    const pisos = PISOS_NPC[id] || [];
    const habs = v.habs.map((h, i) => {
      const lista = h.variantes[(hashTexto(`${id}-${h.nombre}`) + turno) % h.variantes.length];
      const cuenta = {};
      const muebles = lista.map(x => {
        const n = cuenta[x.id] = (cuenta[x.id] || 0) + 1;
        const key = `${h.nombre}:${x.id}:${n}`;
        if (PLANTAS_IDS.includes(x.id) && st.agua[key] === undefined) st.agua[key] = Date.now() - (hashTexto(key) % 34) * 3600000;
        return { ...x, auto: true, diseno: true, key };
      });
      if (i === 0) (st.regalos || []).forEach((r, k) => {
        if (!r || !r.id) return;
        const key = `regalo:${r.id}:${k}`;
        if (PLANTAS_IDS.includes(r.id) && st.agua[key] === undefined) st.agua[key] = Date.now();
        muebles.push({ id: r.id, en: k % 2 ? 'D' : 'A', t: 0.25 + 0.25 * k, color: r.color ?? undefined, auto: true, diseno: true, key });
      });
      const sucio = (st.suc[i] || []).map(d => ({ ...d, auto: true }));
      return { muebles, suciedad: sucio, paredes: [null, null, null, null] };
    });
    const salas = {};
    v.habs.forEach((h, i) => { salas[`${nivel}-${i}`] = h.decor || {}; });
    const plantas = {};
    v.habs.forEach((h, i) => { if (i > 0 && h.nombre !== 'Azotea') plantas[h.nombre] = pisos[i] ?? (3 + i); });
    return {
      npc: id, npcHabs: v.habs.map(h => h.nombre), casa: { nivel }, tamSalon: v.habs[0].tam, plantas, azoteaJardin: !!v.azoteaJardin,
      tamPlantasDim: Object.fromEntries(v.habs.slice(1).map(h => [h.nombre, h.tam])), habs, decor: { salas },
      likes: v.likes + ((this.estado.likesNpc || {})[id] || 0), pareja: { casa: v.piso, nombres: [v.nombre] }
    };
  }

  plantaSedienta(m) {
    const v = this.visita;
    if (!v || !this.ctx.esPlanta(m)) return false;
    const ahora = Date.now();
    if (v.npc) {
      const k = m.userData.npcKey;
      if (!k) return false;
      const t = this.casaNpc(v.npc).agua[k];
      return t === undefined || ahora - t > SED_H * 3600000;
    }
    const dat = m.userData.datos;
    const oc = this.ocultosAmigo(v.codigo).agua[`${v.hab}:${m.userData.uid}`];
    if (oc && ahora - oc < 18 * 3600000) return false;
    return !(dat && typeof dat.agua === 'number' && ahora - dat.agua < 18 * 3600000);
  }

  ocultosAmigo(codigo) {
    if (!this.estado.ayudasAmigo) this.estado.ayudasAmigo = {};
    let o = this.estado.ayudasAmigo[codigo];
    if (!o || Date.now() - (o.t || 0) > 3 * 86400000) o = this.estado.ayudasAmigo[codigo] = { t: Date.now(), suc: [], agua: {} };
    return o;
  }

  aplicarOcultos(codigo, datos) {
    const o = this.ocultosAmigo(codigo);
    const e = datos.estado;
    const quita = l => (l || []).filter(d => !o.suc.includes(d.id));
    (e.habs || []).forEach(h => { if (h) h.suciedad = quita(h.suciedad); });
    if (datos.suciedad && datos.suciedad.lista) datos.suciedad.lista = quita(datos.suciedad.lista);
  }

  irHab(i) {
    const v = this.visita;
    if (!v) return;
    const n = this.ctx.habitacionesDe(v.datos).length;
    if (i < 0 || i >= n || i === v.hab) return;
    const e = v.datos.estado;
    const pa = this.ctx.plantaDe(v.hab, e);
    const pd = this.ctx.plantaDe(i, e);
    v.hab = i;
    if (pa !== pd && this.ctx.camaraIso) {
      this.ctx.camaraIso.desfaseY = (pa - pd) * 3;
      this.ctx.efectoAscensor(pd > pa ? '▲' : '▼', `${this.ctx.nombrePlanta(pd)} · ${this.ctx.habitacionesDe(v.datos)[i] || ''}`);
    } else this.ctx.sonido.pop();
    this.ctx.verHabitacionVisita(i);
    this.pintarBarra();
  }

  visitarVecino(id) {
    const v = VECINOS[id];
    if (!v) return;
    if (this.ctx.visitando && this.ctx.visitando()) this.volver(true);
    const { ui } = this.ctx;
    ui.cerrarHojas();
    ui.aviso(`🚶 Yendo a ${v.piso.toLowerCase().startsWith('casa') ? 'la' : 'el'} ${v.piso.charAt(0).toLowerCase() + v.piso.slice(1)}…`);
    const datos = { estado: this.estadoVecino(id) };
    this.visita = { codigo: `npc-${id}`, npc: id, datos, nombre: v.piso, hab: 0 };
    this.npc = { id, hab: 0, fig: null, ruta: [], est: 'idle', t: 4, tFuera: 0, llegar: false };
    this.barra.classList.add('es-npc');
    this.ctx.entrarVisita(datos);
    this.ctx.verHabitacionVisita(0);
    this.pintarBarra();
    this.barra.classList.remove('oculto');
    this.ctx.sonido.premio();
    const hora = new Date().getHours();
    const saludo = hora >= 23 || hora < 7 ? '¿A estas horas? ¡Si estaba ya en pijama! Pasad, pasad…' : v.saludo;
    setTimeout(() => this.hablarNpc(saludo, 4200), 900);
  }

  ayudasHoy(codigo) {
    if (!this.estado.ayudas) this.estado.ayudas = {};
    const d = hoy();
    let a = this.estado.ayudas[codigo];
    if (!a || a.dia !== d) {
      a = { dia: d, regadas: [], limpias: 0, arcade: false, regalo: false };
      this.estado.ayudas[codigo] = a;
      for (const k of Object.keys(this.estado.ayudas)) if (this.estado.ayudas[k].dia !== d) delete this.estado.ayudas[k];
    }
    return a;
  }

  gemaHoy(codigo) {
    const dia = Math.floor(Date.now() / 86400000);
    const dias = hashTexto(`dias-${codigo}`);
    const diaSemana = new Date().getDay();
    if (!((dias >> diaSemana) & 1) && !((dias >> (diaSemana + 7)) & 1)) return false;
    if ((hashTexto(`gema-${codigo}-${dia}`) % 100) >= 45) return false;
    return (this.estado.gemasVisita || {})[codigo] !== hoy();
  }

  limpiarMarcas() {
    for (const m of this.marcas) m.el.remove();
    this.marcas = [];
    this.quitarNpc();
    if (this.gemaMalla) {
      if (this.gemaMalla.parent) this.gemaMalla.parent.remove(this.gemaMalla);
      this.gemaMalla = null;
    }
  }

  marca(icono, pos, accion, clase = '') {
    const el = document.createElement('button');
    el.className = `marca-visita ${clase}`;
    el.innerHTML = icono;
    this.capaMarcas.appendChild(el);
    const m = { el, pos: pos.clone(), accion };
    el.addEventListener('click', ev => {
      ev.stopPropagation();
      if (this.ocupadoAccion) return;
      accion(m);
    });
    this.marcas.push(m);
    return m;
  }

  quitarMarca(m) {
    m.el.classList.add('hecha');
    setTimeout(() => m.el.remove(), 400);
    this.marcas = this.marcas.filter(x => x !== m);
    this.actualizarAyuda();
  }

  prepararAcciones() {
    this.limpiarMarcas();
    const v = this.visita;
    if (!v || !this.ctx.visitando()) return;
    const { gestor, suciedad } = this.ctx;
    const a = this.ayudasHoy(v.codigo);
    const amigo = !v.npc;
    const ahora = Date.now();
    void amigo;
    void ahora;
    gestor.muebles.forEach((m, k) => {
      if (!this.plantaSedienta(m)) return;
      const clave = `${v.hab}-${k}`;
      const alto = (m.userData.base || 0) + (m.userData.alto || 0.8) + 0.25;
      const mk = this.marca('💧', new THREE.Vector3(m.position.x, alto, m.position.z), x => this.regar(x, m, clave), 'm-regar');
      mk.mueble = m;
    });
    for (const d of [...suciedad.lista]) {
      if (!d.grupo) continue;
      const p = d.grupo.position.clone();
      p.y = Math.max(p.y, 0) + 0.35;
      const mk = this.marca('🧽', p, x => this.limpiar(x, d), 'm-limpiar');
      mk.sucio = d;
    }
    const arc = gestor.muebles.find(m => m.userData.def.id === 'arcade');
    if (arc) {
      const rec = this.recordVisita();
      this.marca(`🕹️<small>${a.arcade ? '✓' : rec}</small>`, new THREE.Vector3(arc.position.x, (arc.userData.alto || 1.6) + 0.35, arc.position.z), () => this.jugarArcade(), 'm-arcade');
    }
    if (this.gemaHoy(v.codigo) && gestor.muebles.length) {
      const lista = gestor.muebles.filter(m => !m.userData.def.pared);
      const m = lista[hashTexto(`sitio-${v.codigo}-${hoy()}`) % lista.length];
      if (m) {
        const lado = (hashTexto(v.codigo) % 2) ? 1 : -1;
        const w = (m.userData.def.ancho || 1) * 0.25 + 0.12;
        const pos = new THREE.Vector3(m.position.x + lado * w, 0.08, m.position.z + 0.1);
        const gema = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshStandardMaterial({ color: 0x7fe3ff, emissive: 0x3ab8e8, emissiveIntensity: 0.9, roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.9 }));
        gema.position.copy(pos);
        this.ctx.escena.add(gema);
        this.gemaMalla = gema;
        this.marca('✨', pos.clone().setY(0.18), mk => this.cogerGema(mk), 'm-gema');
      }
    }
    if (v.npc) this.mostrarNpc();
    this.actualizarAyuda();
  }

  actualizarAyuda() {
    const n = this.marcas.filter(m => !m.el.classList.contains('m-npc')).length;
    const ayuda = this.barra.querySelector('.vb-ayuda');
    if (ayuda) ayuda.textContent = n ? 'Tocad 💧 para regar, 🧽 para limpiar y 🕹️ para batir su récord' : '¡Todo en orden por aquí! ✨';
  }

  fraseNpc() {
    const v = this.visita;
    const a = this.ayudasHoy(v.codigo);
    const n = a.regadas.length + a.limpias + (a.arcade ? 1 : 0);
    if (n >= 3) return '¡Qué apañados sois! Me habéis dejado la casa como nueva.';
    if (a.arcade) return '¿Cómo habéis hecho tantos puntos? ¡Tramposos! 😄';
    return VECINOS[v.npc].saludo;
  }

  hablarNpc(texto, ms = 3200) {
    const v = this.visita;
    if (!v) return;
    if (v.npc && !this.npcFigura) {
      const otra = this.npc ? this.ctx.habitacionesDe(v.datos)[this.npc.hab] : null;
      this.ctx.ui.avisoSuave(`${VECINOS[v.npc].icono} ${VECINOS[v.npc].nombre}${otra ? ` está en ${otra === 'Baño' || otra === 'Almacén' || otra === 'Estudio' || otra === 'Salón' || otra === 'Comedor' || otra === 'Dormitorio' ? 'el' : 'la'} ${otra.toLowerCase()}` : ''}: ${texto}`);
      return;
    }
    const pos = this.npcFigura ? this.npcFigura.position.clone().setY(1.95) : new THREE.Vector3(0, 2, 0);
    const p = this.ctx.pantalla(pos);
    const el = document.createElement('div');
    el.className = 'bocadillo-3d bocadillo-npc';
    el.style.animationDuration = `${ms}ms`;
    el.textContent = v.npc ? `${VECINOS[v.npc].nombre}: ${texto}` : texto;
    const medio = Math.min(130, innerWidth * 0.4);
    el.style.left = `${Math.max(medio + 8, Math.min(innerWidth - medio - 8, p.x))}px`;
    el.style.top = `${Math.max(90, p.y)}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), ms);
  }

  avisarAmigo(datos) {
    const v = this.visita;
    if (!v || v.npc || !this.ctx.sync.mandarA) return;
    this.ctx.sync.mandarA(v.codigo, 'visita', { ...datos, de: this.miNombre(), codigo: this.ctx.sync.codigo || null }).catch(() => {});
  }

  async regar(mk, m, clave) {
    this.ocupadoAccion = true;
    const def = m && m.userData && m.userData.def;
    const ok = await this.ctx.minijuegos.jugar('regar', { agua: 1, planta: def ? (def.como || def.id) : null }, '🌱 Planta del vecino feliz · 🪙 8');
    this.ocupadoAccion = false;
    if (!ok) return;
    const v = this.visita;
    const a = this.ayudasHoy(v.codigo);
    if (!a.regadas.includes(clave)) a.regadas.push(clave);
    if (!m.userData.datos) m.userData.datos = {};
    m.userData.datos.agua = Date.now();
    if (v.npc && m.userData.npcKey) this.casaNpc(v.npc).agua[m.userData.npcKey] = Date.now();
    if (!v.npc) {
      this.ocultosAmigo(v.codigo).agua[`${v.hab}:${m.userData.uid}`] = Date.now();
      this.avisarAmigo({ ayuda: 'regar', hab: v.hab, uid: m.userData.uid, silencio: a.regadas.length > 1 });
    }
    this.quitarMarca(mk);
    if (this.darPremio(a)) {
      this.ctx.ganar(8, 'Plantas del vecino');
      this.ctx.xp(4);
    }
    if (a.regadas.length === 1) this.hablarNpc(this.visita.npc ? '¡Gracias! Mis plantas os lo agradecen 🌿' : '💧 ¡Regada!');
    this.ctx.guardarSiempre();
  }

  async limpiar(mk, d) {
    this.ocupadoAccion = true;
    const ok = await this.ctx.minijuegos.jugar(d.tipo === 'pis' || d.tipo === 'caca' ? 'barro' : d.tipo, null, '✨ Casa del vecino limpia · 🪙 10');
    this.ocupadoAccion = false;
    if (!ok) return;
    const v = this.visita;
    const a = this.ayudasHoy(v.codigo);
    a.limpias++;
    if (this.ctx.suciedad.lista.includes(d)) this.ctx.suciedad.limpiar(d, 'visita');
    this.olvidarSucio(d);
    if (!v.npc && d.ref) {
      this.ocultosAmigo(v.codigo).suc.push(d.ref);
      this.avisarAmigo({ ayuda: 'limpiar', hab: v.hab, sid: d.ref, silencio: a.limpias > 1 });
    }
    this.quitarMarca(mk);
    if (this.darPremio(a)) {
      this.ctx.ganar(10, 'Limpieza vecinal');
      this.ctx.xp(4);
    }
    if (a.limpias === 1 && this.visita.npc) this.hablarNpc('¡Uy, qué vergüenza! Gracias por limpiar 🙈');
    this.ctx.guardarSiempre();
  }

  quitarNpc() {
    if (this.npcFigura) {
      if (this.npcFigura.parent) this.npcFigura.parent.remove(this.npcFigura);
      this.npcFigura = null;
    }
    if (this.npc) {
      if (this.npc.teleOn && this.npc.teleOn.parent) this.apagarTele();
      this.npc.fig = null;
      this.npc.ruta = [];
      this.npc.est = 'idle';
      this.npc.t = 1.5 + Math.random() * 2;
    }
    this.marcaNpc = null;
  }

  mostrarNpc() {
    const v = this.visita;
    const n = this.npc;
    if (!v || !n || n.hab !== v.hab || n.fig) return;
    const { mascotas, sala } = this.ctx;
    let p;
    try { p = crearPersonaje(v.npc); } catch (e) { return; }
    let pos = null;
    if (n.llegar && sala.posAscensor) {
      pos = sala.posAscensor(true);
      n.llegar = false;
      n.est = 'idle';
      n.t = 0.2;
    } else pos = (mascotas.sitioLibre && mascotas.sitioLibre()) || new THREE.Vector3(0, 0, 0.5);
    p.position.set(pos.x, 0, pos.z);
    p.rotation.y = Math.atan2(-pos.x, 3 - pos.z);
    this.ctx.escena.add(p);
    this.npcFigura = p;
    n.fig = p;
    this.marcaNpc = this.marca('💬', new THREE.Vector3(pos.x, 1.75, pos.z), () => this.hablarNpc(this.fraseNpc()), 'm-npc');
  }

  andarNpc(destino, alLlegar) {
    const n = this.npc;
    if (!n || !n.fig) return false;
    const r = this.ctx.mascotas.rutaHasta(n.fig.position, destino);
    if (!r) return false;
    n.ruta = r;
    n.est = 'andar';
    n.alLlegar = alLlegar;
    return true;
  }

  mirarA(obj) {
    const f = this.npc && this.npc.fig;
    if (!f || !obj) return;
    f.rotation.y = Math.atan2(obj.x - f.position.x, obj.z - f.position.z);
  }

  apagarTele() {
    const n = this.npc;
    if (!n || !n.teleOn) return;
    const t = n.teleOn;
    n.teleOn = null;
    if (t.parent && t.userData.encendido && this.ctx.gestor.alternarEncendido) this.ctx.gestor.alternarEncendido(t);
  }

  hacerNpc(anim, seg, alAcabar, icono = null) {
    const n = this.npc;
    if (!n || !n.fig) return;
    animarPersonaje(n.fig, anim);
    n.est = 'hacer';
    n.t = seg;
    n.alAcabar = alAcabar;
    n.icono = icono;
    n.tIcono = 0.4;
  }

  particulaNpc(emoji, k = 1) {
    const f = this.npc && this.npc.fig;
    if (!f) return;
    const p = this.ctx.pantalla(new THREE.Vector3(f.position.x, 1.5, f.position.z));
    this.ctx.ui.particula(emoji, p.x, p.y, k);
  }

  decidirNpc() {
    const v = this.visita;
    const n = this.npc;
    const { gestor, suciedad, sala } = this.ctx;
    const habs = this.ctx.habitacionesDe(v.datos);
    const sucios = suciedad.lista.filter(d => !d.limpia && d.grupo);
    const sedientas = gestor.muebles.filter(m => this.plantaSedienta(m));
    const tele = gestor.muebles.find(m => m.userData.def.id === 'tele');
    const arc = gestor.muebles.find(m => m.userData.def.id === 'arcade');
    const ops = [
      [sucios.length ? 0.3 : 0, () => {
        const d = sucios[Math.floor(Math.random() * sucios.length)];
        const dest = new THREE.Vector3(THREE.MathUtils.clamp(d.x, -sala.ancho() / 2 + 0.4, sala.ancho() / 2 - 0.4), 0, THREE.MathUtils.clamp(d.z, -sala.fondo() / 2 + 0.4, sala.fondo() / 2 - 0.4));
        return this.andarNpc(dest, () => {
          this.mirarA(d.grupo ? d.grupo.position : dest);
          this.hacerNpc('interact-right', 2.4, () => {
            if (suciedad.lista.includes(d)) suciedad.limpiar(d, 'visita');
            this.olvidarSucio(d);
            const mk = this.marcas.find(x => x.sucio === d);
            if (mk) this.quitarMarca(mk);
            this.particulaNpc('✨', 3);
            this.ctx.guardarSiempre();
          }, '🧽');
        });
      }],
      [sedientas.length ? 0.28 : 0, () => {
        const m = sedientas[Math.floor(Math.random() * sedientas.length)];
        const dest = this.ctx.mascotas.frenteDe(m);
        return dest && this.andarNpc(dest, () => {
          this.mirarA(m.position);
          this.hacerNpc('interact-right', 2, () => {
            if (m.userData.npcKey) this.casaNpc(v.npc).agua[m.userData.npcKey] = Date.now();
            const mk = this.marcas.find(x => x.mueble === m);
            if (mk) this.quitarMarca(mk);
            this.particulaNpc('💧', 2);
            this.ctx.guardarSiempre();
          }, '💧');
        });
      }],
      [tele ? 0.2 : 0, () => {
        const dest = this.ctx.mascotas.frenteDe(tele);
        return dest && this.andarNpc(dest, () => {
          this.mirarA(tele.position);
          if (!tele.userData.encendido && gestor.alternarEncendido) { gestor.alternarEncendido(tele); n.teleOn = tele; }
          this.hacerNpc('idle', 10 + Math.random() * 8, () => this.apagarTele(), FRASES_TELE);
        });
      }],
      [arc ? 0.16 : 0, () => {
        const dest = this.ctx.mascotas.frenteDe(arc);
        return dest && this.andarNpc(dest, () => {
          this.mirarA(arc.position);
          this.hacerNpc('interact-right', 7 + Math.random() * 5, () => this.particulaNpc(Math.random() < 0.5 ? '🏆' : '😤', 2), ['🕹️', '👾', '⭐']);
        });
      }],
      [0.25, () => {
        const dest = this.ctx.mascotas.sitioLibre();
        return dest && this.andarNpc(dest, () => { n.est = 'idle'; n.t = 2 + Math.random() * 4; });
      }],
      [habs.length > 1 ? 0.14 : 0, () => {
        const dest = sala.posAscensor ? sala.posAscensor(true) : null;
        if (!dest) return false;
        return this.andarNpc(dest, () => {
          const otras = habs.map((_, i) => i).filter(i => i !== n.hab);
          const nueva = otras[Math.floor(Math.random() * otras.length)];
          if (Math.random() < 0.5) this.hablarNpc(FRASES_PASEO[Math.floor(Math.random() * FRASES_PASEO.length)], 2400);
          setTimeout(() => {
            if (this.npc !== n || this.visita !== v) return;
            this.quitarNpc();
            n.hab = nueva;
            n.tFuera = 18 + Math.random() * 25;
          }, 900);
          n.est = 'esperar';
        });
      }]
    ];
    const total = ops.reduce((a, o) => a + o[0], 0);
    for (let intento = 0; intento < 4; intento++) {
      let r = Math.random() * total;
      for (const [w, f] of ops) {
        r -= w;
        if (r <= 0) {
          if (w > 0 && f()) return;
          break;
        }
      }
    }
    n.est = 'idle';
    n.t = 2 + Math.random() * 3;
  }

  actualizarNpc(dt) {
    const v = this.visita;
    const n = this.npc;
    if (!v || !n || !v.npc || !this.ctx.visitando()) return;
    if (this.ocupadoAccion) return;
    if (n.hab !== v.hab) {
      n.tFuera -= dt;
      if (n.tFuera > 0) return;
      n.tFuera = 25 + Math.random() * 30;
      const st = this.casaNpc(v.npc);
      const L = st.suc[n.hab];
      if (Math.random() < 0.45) {
        n.hab = v.hab;
        n.llegar = true;
        this.mostrarNpc();
        this.ctx.sonido.tono && this.ctx.sonido.tono(1175, 0, 0.2, { tipo: 'sine', volumen: 0.04 });
        setTimeout(() => this.hablarNpc(['¡Ya estoy aquí!', '¿Qué tal por aquí?', 'Uf, qué escaleras… menos mal que hay ascensor.'][Math.floor(Math.random() * 3)], 2400), 700);
      } else if (L && L.length && Math.random() < 0.6) {
        L.splice(Math.floor(Math.random() * L.length), 1);
        const h = v.datos.estado.habs[n.hab];
        if (h) h.suciedad = (st.suc[n.hab] || []).map(d => ({ ...d, auto: true }));
      }
      return;
    }
    const f = n.fig;
    if (!f) return;
    f.position.y = 0;
    if (this.marcaNpc) this.marcaNpc.pos.set(f.position.x, 1.75, f.position.z);
    if (n.est === 'andar') {
      const obj = n.ruta[0];
      if (!obj) {
        n.est = 'idle';
        n.t = 0.5;
        animarPersonaje(f, 'idle');
        const cb = n.alLlegar;
        n.alLlegar = null;
        if (cb) cb();
        return;
      }
      animarPersonaje(f, 'walk');
      const dx = obj.x - f.position.x;
      const dz = obj.z - f.position.z;
      const d = Math.hypot(dx, dz);
      const paso = 1.05 * dt;
      if (d > 0.001) {
        let dif = Math.atan2(dx, dz) - f.rotation.y;
        dif = Math.atan2(Math.sin(dif), Math.cos(dif));
        f.rotation.y += dif * Math.min(1, dt * 10);
      }
      if (d <= paso) {
        f.position.x = obj.x;
        f.position.z = obj.z;
        n.ruta.shift();
      } else {
        f.position.x += dx / d * paso;
        f.position.z += dz / d * paso;
      }
      return;
    }
    if (n.est === 'esperar') return;
    n.t -= dt;
    if (n.est === 'hacer') {
      n.tIcono -= dt;
      if (n.icono && n.tIcono <= 0) {
        n.tIcono = 1.6 + Math.random();
        const ic = Array.isArray(n.icono) ? n.icono[Math.floor(Math.random() * n.icono.length)] : n.icono;
        this.particulaNpc(ic, 1);
        if (Array.isArray(n.icono) && n.icono.includes('🕹️') && this.ctx.sonido.tono) this.ctx.sonido.tono(660 + Math.random() * 600, 0, 0.06, { tipo: 'square', volumen: 0.012, piso: true });
      }
      if (n.t <= 0) {
        animarPersonaje(f, 'idle');
        const cb = n.alAcabar;
        n.alAcabar = null;
        n.est = 'idle';
        n.t = 2 + Math.random() * 4;
        if (cb) cb();
      }
      return;
    }
    if (n.t <= 0) this.decidirNpc();
  }

  darPremio(a) {
    a.premios = (a.premios || 0) + 1;
    return a.premios <= 10;
  }

  olvidarSucio(d) {
    const v = this.visita;
    if (!v || !v.npc) return;
    const st = this.casaNpc(v.npc);
    const L = st.suc[v.hab];
    if (L && d.ref) st.suc[v.hab] = L.filter(x => x.ref !== d.ref);
    const h = v.datos.estado.habs[v.hab];
    if (h && d.ref) h.suciedad = (h.suciedad || []).filter(x => x.ref !== d.ref);
  }

  recordVisita() {
    const v = this.visita;
    if (v.npc) return VECINOS[v.npc].record;
    const ar = v.datos.estado.arcade;
    const top = ar && Array.isArray(ar.top) ? ar.top[0] : null;
    return top ? top.p : 300;
  }

  jugarArcade() {
    const v = this.visita;
    const record = this.recordVisita();
    const nombre = v.npc ? VECINOS[v.npc].nombre : v.nombre;
    const a = this.ayudasHoy(v.codigo);
    this.ctx.arcade.abrir({
      nombre, record,
      alSuperar: p => {
        if (a.arcade) { this.ctx.ui.aviso('🏆 ¡Otra vez récord! (el premio ya lo cobrasteis hoy)'); return; }
        a.arcade = true;
        this.ctx.guardarSiempre();
        setTimeout(() => {
          this.ctx.ganar(40, 'Récord de arcade batido');
          this.ctx.xp(10);
          this.avisarAmigo({ ayuda: 'arcade', puntos: p });
          this.prepararAcciones();
        }, 900);
      }
    });
  }

  cogerGema(mk) {
    const v = this.visita;
    if (!this.estado.gemasVisita) this.estado.gemasVisita = {};
    this.estado.gemasVisita[v.codigo] = hoy();
    this.quitarMarca(mk);
    if (this.gemaMalla) {
      if (this.gemaMalla.parent) this.gemaMalla.parent.remove(this.gemaMalla);
      this.gemaMalla = null;
    }
    this.ctx.sonido.premio();
    this.reaccion('💎');
    this.ctx.ganarGemas(1, FRASES_GEMA[Math.floor(Math.random() * FRASES_GEMA.length)]);
    this.ctx.guardarSiempre();
  }

  regalar() {
    const { ui, inventario, infoItem } = this.ctx;
    const v = this.visita;
    if (!v) return;
    const a = this.ayudasHoy(v.codigo);
    if (a.regalo) {
      ui.aviso('🎁 Hoy ya les habéis dejado un regalo. ¡Mañana más!');
      return;
    }
    const items = inventario.items.filter(it => { const i = infoItem(it.id); return i && !i.herramienta && i.tipo === 'mueble' && !i.mascota; });
    if (!items.length) {
      ui.aviso('🎒 No tenéis nada en la mochila para regalar', true);
      return;
    }
    const { caja } = ui.dialogo({
      prisa: true,
      titulo: `🎁 Regalo para ${v.npc ? VECINOS[v.npc].nombre : v.nombre}`,
      texto: 'Elegid algo de vuestra mochila. Se lo dejaréis envuelto en la puerta.',
      html: `<div class="regalo-lista">${items.map((it, k) => `<button class="regalo-item" data-k="${k}">${ui.img(ui.mini.item(it.id, it.color))}<small>${escapar(infoItem(it.id).nombre)}</small></button>`).join('')}</div>`,
      botones: [{ texto: 'Cancelar', tipo: 'secundario' }]
    });
    caja.querySelectorAll('.regalo-item').forEach(b => b.addEventListener('click', async () => {
      const it = items[Number(b.dataset.k)];
      const info = infoItem(it.id);
      if (!v.npc) {
        const ok = await this.ctx.sync.mandarA(v.codigo, 'visita', { regalo: { id: it.id, color: it.color ?? null }, de: this.miNombre(), codigo: this.ctx.sync.codigo || null });
        if (!ok) { ui.aviso('No se ha podido enviar', true); return; }
      }
      inventario.quitar(it.id, it.color);
      a.regalo = true;
      this.ctx.pintarInventario();
      if (ui.cerrarDialogoActual) ui.cerrarDialogoActual();
      this.ctx.sonido.premio();
      this.reaccion('🎁');
      if (v.npc) {
        const st = this.casaNpc(v.npc);
        st.regalos = [...(st.regalos || []), { id: it.id, color: it.color ?? null }].slice(-3);
        const vec = VECINOS[v.npc];
        this.hablarNpc(vec.gracias[Math.floor(Math.random() * vec.gracias.length)], 3800);
        const vuelta = Math.max(15, Math.round((info.precio || 60) * 0.35));
        setTimeout(() => this.ctx.ganar(vuelta, `${vec.nombre} os lo agradece`), 1200);
        if (Math.random() < 0.25) setTimeout(() => this.ctx.ganarGemas(1, `${vec.nombre} os da una gema de agradecimiento`), 2200);
      } else ui.aviso(`🎁 ¡Les habéis dejado ${info.nombre.toLowerCase()}!`);
      this.ctx.xp(5);
      this.ctx.guardarSiempre();
    }));
  }

  nota() {
    const { ui } = this.ctx;
    const v = this.visita;
    const { caja } = ui.dialogo({
      titulo: `📝 Nota para ${v.nombre}`,
      texto: 'La verán cuando entren en su casa.',
      html: '<div class="campo"><textarea maxlength="120" rows="3" placeholder="¡Qué salón más bonito! 😍"></textarea></div>',
      botones: [
        { texto: 'Cancelar', tipo: 'secundario' },
        {
          texto: 'Dejar nota', tipo: 'primario', accion: async c => {
            const texto = c.querySelector('textarea').value.trim();
            if (!texto) return;
            const ok = await this.ctx.sync.mandarA(v.codigo, 'visita', { nota: texto, de: this.miNombre(), codigo: this.ctx.sync.codigo || null });
            ui.aviso(ok ? '📝 ¡Nota dejada!' : 'No se ha podido enviar', !ok);
            if (ok) this.ctx.sonido.pop();
          }
        }
      ]
    });
    setTimeout(() => caja.querySelector('textarea').focus(), 250);
  }

  volver(silencio = false) {
    if (!this.visita) return;
    this.quitarNpc();
    this.npc = null;
    this.limpiarMarcas();
    this.visita = null;
    this.barra.classList.add('oculto');
    this.ctx.salirVisita();
    if (!silencio) this.ctx.sonido.pop();
  }

  bloquear(codigo, nombre) {
    const { ui } = this.ctx;
    ui.dialogo({
      titulo: `🚫 ¿Bloquear a ${nombre}?`,
      texto: 'No os llegarán más notas, me gusta, regalos ni ayudas de esa casa. Lo podéis deshacer cuando queráis.',
      botones: [
        { texto: 'Cancelar', tipo: 'secundario' },
        {
          texto: 'Bloquear', tipo: 'rosa', accion: () => {
            if (!this.estado.bloqueados) this.estado.bloqueados = [];
            if (!this.estado.bloqueados.some(x => x.codigo === codigo)) this.estado.bloqueados.push({ codigo, nombre: String(nombre).slice(0, 30) });
            this.estado.visitas = (this.estado.visitas || []).filter(v => v.codigo !== codigo);
            this.estado.amigos = this.amigos().filter(a => a.codigo !== codigo);
            this.ctx.guardar();
            ui.aviso(`🚫 ${nombre} bloqueado`);
            this.abrir();
          }
        }
      ]
    });
  }

  verBloqueados() {
    const lista = this.estado.bloqueados || [];
    const cuerpo = this.ctx.ui.abrirGen('🚫 Casas bloqueadas', lista.length ? `<div class="amigos">${lista.map(b => `<div class="amigo"><span>🚫</span><div><b>${escapar(b.nombre || b.codigo)}</b><small>${escapar(b.codigo)}</small></div><button data-desbloquear="${escapar(b.codigo)}">Desbloquear</button></div>`).join('')}</div>` : '<p class="gen-intro">No habéis bloqueado a nadie.</p>', () => this.abrir());
    cuerpo.querySelectorAll('[data-desbloquear]').forEach(b => b.addEventListener('click', () => {
      this.estado.bloqueados = (this.estado.bloqueados || []).filter(x => x.codigo !== b.dataset.desbloquear);
      this.ctx.guardar();
      this.ctx.ui.aviso('Desbloqueado');
      this.verBloqueados();
    }));
  }

  recibir(m) {
    const d = m.datos || {};
    if (d.codigo && (this.estado.bloqueados || []).some(b => b.codigo === d.codigo)) return;
    if (d.ayuda && d.sid && this.ctx.quitarSuciedadRemota) this.ctx.quitarSuciedadRemota(d.hab || 0, d.sid);
    if (d.ayuda && d.uid && this.ctx.regarRemoto) this.ctx.regarRemoto(d.hab || 0, d.uid);
    if (d.ayuda && d.silencio) {
      this.ctx.guardar();
      return;
    }
    if (d.regalo || d.ayuda) {
      const quien = d.de || 'Alguien';
      if (d.regalo && this.ctx.infoItem(d.regalo.id)) {
        this.ctx.inventario.anadir(d.regalo.id, d.regalo.color ?? null);
        this.ctx.pintarInventario();
      }
      if (!this.estado.visitas) this.estado.visitas = [];
      const texto = d.regalo ? `os ha dejado un regalo: ${this.ctx.infoItem(d.regalo.id) ? this.ctx.infoItem(d.regalo.id).nombre : 'algo'}` : d.ayuda === 'regar' ? 'os ha regado las plantas' : d.ayuda === 'limpiar' ? 'os ha limpiado un poco la casa' : `ha batido vuestro récord de la arcade${d.puntos ? ` con ${d.puntos}` : ''}`;
      this.estado.visitas.push({ de: quien, like: false, nota: texto, fecha: Date.parse(m.creado) || Date.now(), codigo: typeof d.codigo === 'string' ? d.codigo : null });
      this.estado.visitas = this.estado.visitas.slice(-20);
      this.ctx.sonido.mascota();
      this.ctx.ui.aviso(`${d.regalo ? '🎁' : d.ayuda === 'arcade' ? '🕹️' : '🤝'} ${quien} ${texto}`);
      this.ctx.guardar();
      return;
    }
    if (!this.estado.visitas) this.estado.visitas = [];
    this.estado.visitas.push({ de: d.de, like: !!d.like, nota: d.nota || null, fecha: Date.parse(m.creado) || Date.now(), codigo: typeof d.codigo === 'string' ? d.codigo : null });
    this.estado.visitas = this.estado.visitas.slice(-20);
    if (d.like) this.estado.likes = (this.estado.likes || 0) + 1;
    this.ctx.registrar('like-recibido');
    this.ctx.sonido.mascota();
    this.ctx.ui.aviso(d.like ? `❤️ A ${d.de || 'alguien'} le encanta vuestra casa` : `📝 ${d.de || 'Alguien'} os ha dejado una nota: "${d.nota}"`);
    this.ctx.guardar();
  }

  async ranking() {
    const { ui, sync } = this.ctx;
    const amigos = this.amigos();
    const codigos = [...(sync.activo ? [sync.codigo] : []), ...amigos.map(a => a.codigo)];
    if (!amigos.length) {
      ui.aviso('Visitad alguna casa de amigos primero', true);
      return;
    }
    const cuerpo = ui.abrirGen('🏆 Ranking', '<p class="gen-intro">Cargando…</p>', () => this.abrir());
    let filas = [];
    try {
      filas = await sync.ranking(codigos);
    } catch (e) {
      cuerpo.innerHTML = '<p class="gen-intro">No hay conexión ahora mismo.</p>';
      return;
    }
    if (!sync.activo) filas.push({ id: 'yo', p: this.ctx.acogedor(), n: this.miNombre(), l: this.estado.likes || 0, yo: true });
    filas = filas.map(f => ({ ...f, yo: f.yo || f.id === sync.codigo, p: Number(f.p) || 0, l: Number(f.l) || 0 })).sort((a, b) => b.p - a.p || b.l - a.l);
    const iconos = ['🏚️', '🏠', '🌇', '🏡', '🏰'];
    cuerpo.innerHTML = `<p class="gen-intro">Ordenado por lo acogedora que es cada casa (y luego por los me gusta).</p>
      <div class="podio">${filas.map((f, i) => `<div class="fila-podio ${f.yo ? 'yo' : ''}"><em>${i < 3 ? ['🥇', '🥈', '🥉'][i] : `${i + 1}º`}</em><span>${iconos[Number(f.c) || 0] || '🏠'}</span><b>${escapar(f.n || f.id)}${f.yo ? ' (vosotros)' : ''}</b><i>🕯️ ${f.p} · ❤️ ${f.l}</i></div>`).join('')}</div>`;
    const pos = filas.findIndex(f => f.yo) + 1;
    if (pos === 1 && filas.length > 1) this.ctx.registrar('ranking-primero');
  }

  puedeFiesta() {
    return Date.now() - (this.estado.ultimaFiesta || 0) > 20 * 3600000;
  }

  prepararFiesta() {
    const { ui } = this.ctx;
    if (this.fiesta) return;
    const no = this.ctx.noFiestaAqui && this.ctx.noFiestaAqui();
    if (no) {
      ui.aviso(`🎉 ${no}`, true);
      return;
    }
    if (!this.puedeFiesta()) {
      ui.aviso('Ya habéis hecho una fiesta hoy 🥳', true);
      return;
    }
    const elegidos = new Set(['sol', 'amigos']);
    const pintar = caja => {
      caja.querySelectorAll('.invitado').forEach(b => b.classList.toggle('activo', elegidos.has(b.dataset.id)));
    };
    const platos = this.ctx.casa2.totalPlatos();
    const { caja } = ui.dialogo({
      titulo: '🎉 ¿A quién invitáis?',
      texto: `Contará la comida (${platos ? `tenéis ${platos} plato${platos > 1 ? 's' : ''}` : 'no tenéis platos: ¡cocinad antes!'}), la música, las luces y lo acogedora que esté esta habitación.`,
      html: `<p class="in-premio">🎁 Recompensa: hasta 🪙 ${paga(150 + Object.keys(INVITADOS).length * 10)} · ⭐ fiesta</p><div class="invitados">${Object.entries(INVITADOS).map(([id, n]) => `<button class="invitado" data-id="${id}"><img src="${this.ctx.miniaturas.personaje(id)}" alt=""><small>${n}</small></button>`).join('')}</div>`,
      botones: [
        { texto: 'Ahora no', tipo: 'secundario' },
        {
          texto: '¡Que empiece la fiesta!', tipo: 'primario', accion: () => {
            if (elegidos.size < 1) return;
            this.empezarFiesta([...elegidos]);
          }
        }
      ]
    });
    caja.querySelectorAll('.invitado').forEach(b => b.addEventListener('click', () => {
      if (elegidos.has(b.dataset.id)) elegidos.delete(b.dataset.id);
      else elegidos.add(b.dataset.id);
      pintar(caja);
    }));
    pintar(caja);
  }

  puntuarFiesta(invitados) {
    const { gestor, casa2 } = this.ctx;
    const ids = gestor.muebles.map(m => m.userData.def.id);
    const usados = Math.min(3, casa2.totalPlatos());
    const comida = usados / 3;
    const musica = ids.some(id => id === 'radio' || id === 'piano') ? 1 : ids.some(id => MUSICA.includes(id)) ? 0.5 : 0;
    const lamparas = gestor.muebles.filter(m => LAMPARAS.includes(m.userData.def.id) && m.userData.encendido).length;
    const luces = Math.min(1, (casa2.led ? 0.5 : 0) + (casa2.bombilla ? 0.25 : 0) + lamparas * 0.25);
    const acog = this.ctx.acogedor() / 100;
    const gente = Math.min(1, invitados.length / 3);
    const media = comida * 0.3 + musica * 0.2 + luces * 0.2 + acog * 0.2 + gente * 0.1;
    return { comida, musica, luces, acog, gente, usados, estrellas: Math.max(1, Math.min(5, Math.round(1 + media * 4))) };
  }

  sitiosFiesta(n) {
    const { sala, mascotas } = this.ctx;
    const libre = mascotas.libreChoque ? mascotas.libreChoque() : null;
    const W = sala.ancho() / 2 - 0.45;
    const D = sala.fondo() / 2 - 0.45;
    const zona = sala.zonaPuerta ? sala.zonaPuerta() : null;
    const asc = sala.posAscensor ? sala.posAscensor(true) : null;
    const sitios = [];
    const cands = [];
    for (let x = -W; x <= W + 0.001; x += 0.25) for (let z = -D; z <= D + 0.001; z += 0.25) cands.push([x, z]);
    for (let k = cands.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [cands[k], cands[j]] = [cands[j], cands[k]];
    }
    const cajas = this.ctx.gestor.muebles.filter(m => !m.userData.def.suelo).map(m => new THREE.Box3().setFromObject(m).expandByScalar(0.3));
    const v = new THREE.Vector3();
    for (const [x, z] of cands) {
      if (sitios.length >= n) break;
      if (libre && !libre(x, z, { r: 0.32 })) continue;
      v.set(x, 0.3, z);
      if (cajas.some(c => c.containsPoint(v))) continue;
      if (zona && asc && Math.abs(z - asc.z) < 0.75 && x < -sala.ancho() / 2 + 1.3) continue;
      if (sitios.some(s => Math.hypot(s.x - x, s.z - z) < 0.85)) continue;
      sitios.push(new THREE.Vector3(x, 0, z));
    }
    while (sitios.length < n) sitios.push(new THREE.Vector3((sitios.length - n / 2) * 0.6, 0, 0));
    return sitios;
  }

  empezarFiesta(invitados) {
    const { ui, escena } = this.ctx;
    ui.cerrarHojas();
    const sitios = this.sitiosFiesta(invitados.length);
    const figuras = invitados.map((id, i) => {
      const p = crearPersonaje(id);
      p.position.copy(sitios[i]);
      p.rotation.y = Math.atan2(-p.position.x, -p.position.z) + Math.PI;
      p.userData.ry0 = Math.atan2(-p.position.x, -p.position.z);
      p.scale.setScalar(1.2);
      p.userData.fase = Math.random() * 6;
      p.userData.idFiesta = id;
      escena.add(p);
      return p;
    });
    const DURA = 40;
    const capa = document.createElement('div');
    capa.id = 'capa-fiesta';
    capa.innerHTML = `<div class="fi-barra"><b>🎉 Fiesta</b><div class="fi-progreso"><i></i></div><span class="fi-puntos">😄 0</span></div><small class="fi-ayuda">Tocad a los invitados que piden algo antes de que se aburran</small>`;
    document.body.appendChild(capa);
    this.fiesta = { figuras, invitados, inicio: this.t, fin: this.t + DURA, dura: DURA, tNota: 0, nota: 0, tConfeti: 0, capa, pedidos: [], tPedido: 1.6, atendidos: 0, fallados: 0 };
    document.body.classList.add('de-fiesta');
    ui.aviso('🎉 ¡Fiesta en casa! Atended a los invitados');
    this.ctx.sonido.premio();
  }

  nuevoPedidoFiesta() {
    const f = this.fiesta;
    const libres = f.figuras.filter(p => !f.pedidos.some(x => x.p === p));
    if (!libres.length) return;
    const p = libres[Math.floor(Math.random() * libres.length)];
    const quiere = ['🍕', '🥤', '🎵', '🍰', '🧃', '🍿', '💃'][Math.floor(Math.random() * 7)];
    const el = document.createElement('button');
    el.className = 'fi-pide';
    el.innerHTML = `<span>${quiere}</span><i></i>`;
    document.body.appendChild(el);
    const ped = { p, el, t: 0, dura: 4.2 };
    const servir = e => {
      e.stopPropagation();
      e.preventDefault();
      if (!f.pedidos.includes(ped)) return;
      f.pedidos.splice(f.pedidos.indexOf(ped), 1);
      f.atendidos++;
      el.classList.add('servido');
      setTimeout(() => el.remove(), 350);
      this.ctx.sonido.pop();
      const r = el.getBoundingClientRect();
      this.ctx.ui.particula('😄', r.left + r.width / 2, r.top, 3);
    };
    el.addEventListener('pointerdown', servir);
    f.pedidos.push(ped);
  }

  terminarFiesta() {
    const f = this.fiesta;
    const { ui, escena, casa2 } = this.ctx;
    for (const p of f.figuras) escena.remove(p);
    for (const x of f.pedidos) x.el.remove();
    if (f.capa) f.capa.remove();
    document.body.classList.remove('de-fiesta');
    this.fiesta = null;
    const r = this.puntuarFiesta(f.invitados);
    const total = f.atendidos + f.fallados;
    r.animo = total ? f.atendidos / total : 0.5;
    r.estrellas = Math.max(1, Math.min(5, Math.round(r.estrellas * 0.6 + (1 + r.animo * 4) * 0.4)));
    for (let k = 0; k < r.usados; k++) {
      const id = Object.keys(casa2.platos())[0];
      if (id) casa2.quitarPlato(id);
    }
    const monedas = paga(30 * r.estrellas + f.invitados.length * 10);
    this.estado.ultimaFiesta = Date.now();
    this.estado.monedas += monedas;
    this.ctx.registrar(r.estrellas >= 5 ? 'fiesta-perfecta' : 'fiesta');
    this.ctx.recordar(r.estrellas >= 5 ? 'fiesta5' : null, '🎉', `Hicimos una fiesta en casa (${'⭐'.repeat(r.estrellas)})`);
    this.ctx.refrescarHud();
    this.ctx.guardar();
    const barra = (t, v) => `<div class="stat"><span>${t}</span><div class="barra-stat"><i style="width:${Math.round(v * 100)}%;background:#e58f9e"></i></div></div>`;
    ui.dialogo({
      titulo: `${'⭐'.repeat(r.estrellas)}${'☆'.repeat(5 - r.estrellas)}`,
      texto: r.estrellas >= 5 ? '¡La mejor fiesta del año! Nadie se quería ir.' : r.estrellas >= 3 ? '¡Se lo han pasado genial!' : 'Ha estado bien, pero podría ser mejor…',
      html: `<div class="fiesta-notas">${barra('😄 Invitados atendidos', r.animo)}${barra('🍕 Comida', r.comida)}${barra('🎵 Música', r.musica)}${barra('💡 Luces', r.luces)}${barra('🕯️ Acogedor', r.acog)}${barra('👥 Gente', r.gente)}</div><p class="gen-intro">Atendisteis ${f.atendidos} de ${total} peticiones · +${monedas} monedas</p>`,
      confeti: r.estrellas >= 4,
      botones: [{ texto: '¡Qué fiestón!', tipo: 'primario' }]
    });
  }

  actualizar(dt) {
    this.t += dt;
    if (this.marcas && this.marcas.length) {
      for (const m of this.marcas) {
        const p = this.ctx.pantalla(m.pos);
        m.el.style.left = `${p.x}px`;
        m.el.style.top = `${p.y}px`;
      }
    }
    if (this.gemaMalla) {
      this.gemaMalla.rotation.y += dt * 2;
      this.gemaMalla.position.y = 0.08 + Math.sin(this.t * 3) * 0.02;
    }
    this.actualizarNpc(dt);
    const f = this.fiesta;
    if (!f) return;
    for (const p of f.figuras) {
      const fa = p.userData.fase + this.t * 7;
      p.position.y = Math.abs(Math.sin(fa)) * 0.12;
      p.rotation.y = (p.userData.ry0 || 0) + Math.sin(fa * 0.5) * 0.6;
      p.rotation.z = Math.sin(fa) * 0.08;
    }
    const k = Math.min(1, (this.t - f.inicio) / f.dura);
    if (f.capa) {
      f.capa.querySelector('.fi-progreso i').style.width = `${Math.round(k * 100)}%`;
      f.capa.querySelector('.fi-puntos').textContent = `😄 ${f.atendidos}${f.fallados ? ` · 😴 ${f.fallados}` : ''}`;
    }
    f.tPedido -= dt;
    if (f.tPedido <= 0 && this.t < f.fin - 3) {
      f.tPedido = 1.3 + Math.random() * 1.4;
      this.nuevoPedidoFiesta();
    }
    for (const x of [...f.pedidos]) {
      x.t += dt;
      const pos = this.ctx.pantalla(new THREE.Vector3(x.p.position.x, 1.75, x.p.position.z));
      x.el.style.left = `${pos.x}px`;
      x.el.style.top = `${pos.y}px`;
      x.el.querySelector('i').style.width = `${Math.max(0, 1 - x.t / x.dura) * 100}%`;
      if (x.t >= x.dura) {
        f.pedidos.splice(f.pedidos.indexOf(x), 1);
        f.fallados++;
        x.el.classList.add('fallado');
        setTimeout(() => x.el.remove(), 400);
        this.ctx.sonido.tono && this.ctx.sonido.tono(220, 0, 0.18, { tipo: 'sine', volumen: 0.04 });
      }
    }
    f.tNota -= dt;
    if (f.tNota <= 0) {
      f.tNota = 0.28;
      const n = NOTAS_FIESTA[f.nota % NOTAS_FIESTA.length];
      this.ctx.sonido.tono(n, 0, 0.22, { tipo: 'triangle', volumen: 0.05 });
      if (f.nota % 2 === 0) this.ctx.sonido.tono(n / 4, 0, 0.25, { tipo: 'sine', volumen: 0.08 });
      f.nota++;
    }
    f.tConfeti -= dt;
    if (f.tConfeti <= 0) {
      f.tConfeti = 0.6;
      const p = this.ctx.pantalla(new THREE.Vector3((Math.random() - 0.5) * 4, 2.2, (Math.random() - 0.5) * 4));
      this.ctx.ui.particula(['🎉', '🎊', '✨', '🎈', '🥳'][Math.floor(Math.random() * 5)], p.x, p.y, 3);
    }
    if (this.t >= f.fin) this.terminarFiesta();
  }
}
