export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial', mediterraneo: 'Mediterráneo' };

const D = { categoria: 'deco' };
const W = (a, h, y = 1.55) => ({ categoria: 'deco', pared: true, anchoPared: a, altoPared: h, alturaPared: y, ancho: 1, fondo: 1 });

export const TANDA = [
  { ...W(0.9, 0.7), id: 'cuadro-abstracto', estilo: 'moderno', nombre: 'Cuadro abstracto', precio: 120, piezas: [
    [0.84, 0.64, 0.03, 0, 0, 0.015, 0x2a2a2a],
    [0.78, 0.58, 0.02, 0, 0, 0.035, 0xf2ebe0],
    [0.3, 0.3, 0.01, -0.12, 0.04, 0.05, 0xd98a5a],
    [0.3, 0.2, 0.01, 0.15, -0.08, 0.05, 0x2e5a6a]
  ], colores: { grupos: [[2], [3]], paleta: [[0xd98a5a, 0x2e5a6a], [0xe8c070, 0xb84a5a], [0x8fa890, 0xe8a0a8], [0x2a2a2a, 0xc9a66b]] }},

  { ...W(1.0, 0.8), id: 'cuadro-paisaje', estilo: 'clasico', nombre: 'Paisaje con marco dorado', precio: 220, nivel: 2, piezas: [
    [0.96, 0.76, 0.06, 0, 0, 0.03, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }],
    [0.8, 0.6, 0.02, 0, 0, 0.04, 0x8fb8d0]
  ], colores: { grupos: [[0]], paleta: [[0xd9b45a], [0xc0c0c8], [0x5a3d2a], [0x2a2a2a]] }},

  { ...W(0.85, 0.85), id: 'espejo-sol', estilo: 'boho', nombre: 'Espejo sol de ratán', precio: 160, piezas: [
    [0.82, 0.82, 0.03, 0, 0, 0.02, 0xc9a66b],
    [0.32, 0.32, 0.02, 0, 0, 0.04, 0xd6e2e8, { metal: 0.5, rugosidad: 0.15 }]
  ], colores: { grupos: [[0]], paleta: [[0xc9a66b], [0x8a5a3c], [0xf2efe9], [0x2a2a2a]] }},

  { ...W(0.75, 0.75), id: 'reloj-sol', estilo: 'retro', nombre: 'Reloj sol retro', precio: 140, piezas: [
    [0.72, 0.72, 0.03, 0, 0, 0.02, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }],
    [0.26, 0.26, 0.03, 0, 0, 0.04, 0xf2ebe0],
    [0.02, 0.1, 0.01, 0, 0.03, 0.06, 0x2a2a2a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xd9b45a, 0xf2ebe0], [0x8a5a3c, 0xe8c070], [0x2a2a2a, 0xe05a4a], [0x5a9fd6, 0xf2efe9]] }},

  { ...W(0.6, 0.6), id: 'reloj-industrial', estilo: 'industrial', nombre: 'Reloj de estación', precio: 150, piezas: [
    [0.56, 0.56, 0.08, 0, 0, 0.04, 0x3a3a3a, { metal: 0.6, rugosidad: 0.4 }],
    [0.48, 0.48, 0.01, 0, 0, 0.07, 0xf2ebe0],
    [0.02, 0.2, 0.01, 0, 0.06, 0.09, 0x1a1a1a]
  ], colores: { grupos: [[0]], paleta: [[0x3a3a3a], [0x6a7a5a], [0x8a4a2a], [0xf2efe9]] }},

  { ...W(1.0, 0.9, 1.45), id: 'estantes-flotantes', estilo: 'nordico', nombre: 'Baldas flotantes con plantas', precio: 180, piezas: [
    [0.9, 0.03, 0.2, 0, 0, 0.1, 0xd9b98a],
    [0.3, 0.3, 0.15, 0, 0.15, 0.1, 0x5a8a4a],
    [0.2, 0.2, 0.15, 0, 0.1, 0.1, 0xb84a4a]
  ], colores: { grupos: [[0]], paleta: [[0xd9b98a], [0xf2efe9], [0x2a2a2a], [0x8a5a3c]] }},

  { ...W(0.6, 1.0, 1.5), id: 'macrame', estilo: 'boho', nombre: 'Tapiz de macramé', precio: 110, piezas: [
    [0.6, 0.03, 0.03, 0, 0.42, 0.03, 0x8a5a3c],
    [0.5, 0.8, 0.02, 0, 0, 0.03, 0xf2ebe0]
  ], colores: { grupos: [[1]], paleta: [[0xf2ebe0], [0xe8c070], [0xd98a5a], [0x8fa890]] }},

  { ...W(0.5, 1.25, 1.5), id: 'kakejiku', estilo: 'japones', nombre: 'Pergamino colgante', precio: 130, piezas: [
    [0.38, 0.9, 0.005, 0, 0, 0.012, 0xf2ebd8],
    [0.46, 1.1, 0.005, 0, 0, 0.008, 0x3a5a4a],
    [0.5, 0.03, 0.03, 0, -0.56, 0.02, 0x2a1a10]
  ], colores: { grupos: [[1]], paleta: [[0x3a5a4a], [0x8a3a3a], [0x2e3e60], [0xc9a66b]] }},

  { ...W(1.0, 0.75), id: 'paneles-hex', estilo: 'gamer', nombre: 'Paneles hexagonales LED', precio: 240, nivel: 2, piezas: [
    [0.9, 0.7, 0.02, 0, 0, 0.03, 0x7f5af0, { brillo: true }],
    [0.95, 0.75, 0.03, 0, 0, 0.015, 0x1a1a1e]
  ], colores: { grupos: [[0]], paleta: [[0x7f5af0], [0x2ad4ff], [0xff4fa0], [0x4ff08a], [0xffb340]] }},

  { ...W(0.95, 0.75), id: 'platos-pared', estilo: 'mediterraneo', nombre: 'Platos de cerámica', precio: 120, piezas: [
    [0.9, 0.7, 0.02, 0, 0, 0.015, 0xf6f1e6],
    [0.8, 0.6, 0.01, 0, 0, 0.03, 0x2e5aa8]
  ], colores: { grupos: [[1]], paleta: [[0x2e5aa8], [0x3a8a7a], [0xd9703a], [0xe8c040]] }},

  { ...D, id: 'alfombra-persa', estilo: 'clasico', nombre: 'Alfombra persa', precio: 260, nivel: 2, suelo: true, ancho: 4, fondo: 3, piezas: [
    [1.9, 0.02, 1.4, 0, 0.01, 0, 0x8a2a2a],
    [1.9, 0.022, 1.4, 0, 0.011, 0, 0x1e2a4a],
    [1.6, 0.024, 1.1, 0, 0.012, 0, 0xe0c48a]
  ], colores: { grupos: [[0], [1]], paleta: [[0x8a2a2a, 0x1e2a4a], [0x1e2a4a, 0x8a2a2a], [0x2e5a4a, 0xe0c48a], [0xc0704a, 0x3a2a20]] }},

  { ...D, id: 'alfombra-yute', estilo: 'boho', nombre: 'Alfombra redonda de yute', precio: 140, suelo: true, ancho: 3, fondo: 3, piezas: [
    [1.4, 0.02, 1.4, 0, 0.01, 0, 0xc9a66b],
    [1.2, 0.022, 1.2, 0, 0.011, 0, 0xa8844a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xc9a66b, 0xa8844a], [0xe6dccb, 0xc9b89a], [0x8a7a6a, 0x6a5a4a]] }},

  { ...D, id: 'alfombra-bereber', estilo: 'nordico', nombre: 'Alfombra bereber', precio: 200, suelo: true, ancho: 4, fondo: 3, piezas: [
    [1.9, 0.03, 1.4, 0, 0.015, 0, 0xefe8da],
    [1.7, 0.032, 1.2, 0, 0.016, 0, 0x2a2a2a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xefe8da, 0x2a2a2a], [0xe6dccb, 0xc0704a], [0xd9d2c5, 0x5a7a8a], [0x3a3a3a, 0xefe8da]] }},

  { ...D, id: 'ficus-lira', estilo: 'moderno', nombre: 'Ficus lira', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.36, 0.36, 0, 0.18, 0, 0xd9c49a],
    [0.6, 1.2, 0.6, 0, 1.0, 0, 0x3a6a3a]
  ], colores: { grupos: [[0]], paleta: [[0xd9c49a], [0xf2efe9], [0x2a2a2a], [0xc0704a]] }},

  { ...D, id: 'jarron-pampas', estilo: 'boho', nombre: 'Jarrón con pampas', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.5, 0.3, 0, 0.25, 0, 0xe6dccb],
    [0.6, 0.7, 0.6, 0, 0.95, 0, 0xe8d8b0]
  ], colores: { grupos: [[0], [1]], paleta: [[0xe6dccb, 0xe8d8b0], [0xc0704a, 0xf2e6cf], [0x2a2a2a, 0xe8c8b8], [0x8fa890, 0xd9c090]] }},

  { ...D, id: 'escultura-anillo', estilo: 'moderno', nombre: 'Escultura de anillo', precio: 170, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.25, 0.3, 0, 0.125, 0, 0xe6e2da],
    [0.5, 0.5, 0.08, 0, 0.55, 0, 0xc9a66b, { metal: 0.5, rugosidad: 0.35 }]
  ], colores: { grupos: [[1]], paleta: [[0xc9a66b], [0xc0c0c8], [0x2a2a2a], [0xc0704a]] }},

  { ...D, id: 'lampara-sal', estilo: 'rustico', nombre: 'Lámpara de sal', precio: 100, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.08, 0.3, 0, 0.04, 0, 0x8a5a3c],
    [0.28, 0.4, 0.28, 0, 0.28, 0, 0xf2a070, { brillo: true, transparente: 0.95 }]
  ], colores: { grupos: [[0]], paleta: [[0x8a5a3c], [0x5a3d2a], [0xd9b98a]] },
    encendible: { piezas: [1], luz: 0.35, intensidad: 1, colorLuz: 0xff9a5a, inicial: true } },

  { ...D, id: 'ikebana', estilo: 'japones', nombre: 'Ikebana', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.45, 0.15, 0.45, 0, 0.075, 0, 0x2a1a10],
    [0.26, 0.1, 0.26, 0, 0.2, 0, 0x3a3a3a],
    [0.3, 0.6, 0.2, 0, 0.55, 0, 0x5a3d2a],
    [0.2, 0.2, 0.2, 0, 0.6, 0, 0xf2a0b0]
  ], colores: { grupos: [[3]], paleta: [[0xf2a0b0], [0xffffff], [0xe05050], [0xf2d06b]] }},

  { ...D, id: 'holograma', estilo: 'futurista', nombre: 'Proyector de hologramas', precio: 320, nivel: 3, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.34, 0.5, 0.34, 0, 0.25, 0, 0xe8ecf0, { metal: 0.3, rugosidad: 0.2 }],
    [0.4, 0.5, 0.4, 0, 0.85, 0, 0x5ae0ff, { brillo: true, transparente: 0.6 }]
  ], colores: { grupos: [[0]], paleta: [[0xe8ecf0], [0x2a2a2e], [0xc0c0c8]] },
    encendible: { piezas: [1], brillo: 0x5ae0ff, luz: 0.9, intensidad: 1.2, colorLuz: 0x5ae0ff, inicial: true } },

  { ...D, id: 'escalera-mantas', estilo: 'rustico', nombre: 'Escalera de mantas', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.5, 1.6, 0.3, 0, 0.8, 0, 0x8a5a3c],
    [0.42, 0.5, 0.06, 0, 1.0, 0, 0xc0704a],
    [0.42, 0.4, 0.06, 0, 0.6, 0, 0xe6dccb]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0x8a5a3c, 0xc0704a, 0xe6dccb], [0xd9b98a, 0x8fa890, 0xf2efe9], [0x5a3d2a, 0xe8c070, 0x5a7ab8], [0xf2efe9, 0x5a7ab8, 0xe8a0a8]] }}
];
