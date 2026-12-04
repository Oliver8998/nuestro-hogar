export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial', mediterraneo: 'Mediterráneo' };

const E = { categoria: 'exterior', exterior: true, nivel: 2 };

export const TANDA = [
  { ...E, id: 'barbacoa-obra', como: 'barbacoa', estilo: 'rustico', nombre: 'Barbacoa de obra', precio: 520, ancho: 3, fondo: 1, soporte: 0.9, piezas: [
    [1.4, 0.9, 0.48, 0, 0.45, 0, 0xc0704a],
    [1.44, 0.06, 0.5, 0, 0.92, 0, 0xd9d2c5],
    [0.5, 0.6, 0.44, 0, 1.25, -0.02, 0xc0704a],
    [0.5, 0.02, 0.36, 0, 0.98, 0.02, 0x3a3a3a, { metal: 0.6, rugosidad: 0.35 }]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0xc0704a, 0xd9d2c5], [0xd9d2c5, 0x8a8a8a], [0x8a8a7a, 0xe6dccb], [0xe8d8b8, 0x5a5a5a]] }},

  { ...E, id: 'kamado', como: 'barbacoa', estilo: 'moderno', nombre: 'Barbacoa kamado', precio: 480, ancho: 2, fondo: 1, piezas: [
    [0.5, 0.55, 0.5, 0, 0.62, 0, 0x2e6a4a, { rugosidad: 0.3 }],
    [0.4, 0.4, 0.4, 0, 0.2, 0, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }],
    [0.3, 0.03, 0.2, 0, 0.7, 0, 0x8a5a3c]
  ], colores: { grupos: [[0]], paleta: [[0x2e6a4a], [0xc04f4d], [0x2a2a2e], [0x5a7ab8]] }},

  { ...E, id: 'mesa-teca', como: 'mesa', estilo: 'nordico', nombre: 'Mesa de jardín con sillas', precio: 560, ancho: 4, fondo: 3, soporte: 0.75, piezas: [
    [1.4, 0.04, 0.8, 0, 0.73, 0, 0xc9a66b],
    [0.06, 0.7, 0.06, 0, 0.35, 0, 0xc9a66b],
    [0.45, 0.8, 0.45, 0, 0.4, 0.6, 0xc9a66b],
    [0.4, 0.05, 0.4, 0, 0.45, 0.6, 0xf2efe9]
  ], colores: { grupos: [[0, 1, 2], [3]], paleta: [[0xc9a66b, 0xf2efe9], [0x8a5a3c, 0x5a7ab8], [0x8a8f95, 0xe8c070], [0xf2efe9, 0x8fa890]] }},

  { ...E, id: 'set-bistro', estilo: 'clasico', nombre: 'Mesa bistró de forja', precio: 260, ancho: 2, fondo: 2, soporte: 0.72, piezas: [
    [0.6, 0.03, 0.6, 0, 0.7, 0, 0x2e4a3a, { metal: 0.5, rugosidad: 0.4 }],
    [0.4, 0.9, 0.4, 0, 0.45, 0, 0x2e4a3a, { metal: 0.5, rugosidad: 0.4 }],
    [0.3, 0.04, 0.3, 0, 0.46, 0, 0xe8a0a8]
  ], colores: { grupos: [[0, 1], [2]], paleta: [[0x2e4a3a, 0xe8a0a8], [0x2a2a2a, 0xf2d06b], [0xf2efe9, 0x5a7ab8], [0x6a8aa0, 0xf2efe9]] }},

  { ...E, id: 'sofa-palets', como: 'sofa', alturaAsiento: 0.42, estilo: 'boho', nombre: 'Sofá de palets', precio: 300, ancho: 4, fondo: 2, piezas: [
    [1.9, 0.3, 0.85, 0, 0.15, 0, 0xc9a66b],
    [1.8, 0.14, 0.7, 0, 0.37, 0.05, 0xf2efe9],
    [1.8, 0.4, 0.15, 0, 0.6, -0.3, 0xf2efe9],
    [0.3, 0.3, 0.12, 0, 0.6, 0, 0xe8a05a]
  ], colores: { grupos: [[1, 2], [3]], paleta: [[0xf2efe9, 0xe8a05a], [0x8fa890, 0xf2efe9], [0x5a7ab8, 0xf2d06b], [0xd9c9a8, 0xb84a4a]] }},

  { ...E, id: 'tumbona-ratan', como: 'tumbona', estilo: 'moderno', nombre: 'Tumbona de ratán', precio: 340, ancho: 2, fondo: 4, soporte: 0.35, piezas: [
    [0.7, 0.3, 1.9, 0, 0.18, 0, 0x6b5a48],
    [0.62, 0.08, 1.2, 0, 0.34, 0.3, 0xf2efe9],
    [0.62, 0.08, 0.6, 0, 0.55, -0.6, 0xf2efe9]
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0x6b5a48, 0xf2efe9], [0x2a2a2a, 0x8fbfe0], [0xc9a66b, 0xe8c070], [0x8a8f95, 0xe8a0a8]] }},

  { ...E, id: 'balancin', como: 'sofa', alturaAsiento: 0.48, estilo: 'clasico', nombre: 'Balancín de porche', precio: 420, ancho: 4, fondo: 2, piezas: [
    [1.9, 1.9, 0.9, 0, 0.95, 0, 0xf2efe9],
    [1.3, 0.1, 0.5, 0, 0.5, 0, 0x8fbfe0],
    [1.4, 0.06, 0.1, 0, 1.95, 0, 0xf2efe9]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0xf2efe9, 0x8fbfe0], [0x2e4a3a, 0xf2d06b], [0x8a5a3c, 0xe8a0a8], [0x6a8aa0, 0xf2efe9]] }},

  { ...E, id: 'pergola', estilo: 'mediterraneo', nombre: 'Pérgola con enredadera', precio: 780, nivel: 3, ancho: 4, fondo: 4, piezas: [
    [0.12, 2.3, 0.12, 0, 1.15, 0, 0xa87a50],
    [2.1, 0.1, 0.1, 0, 2.3, 0, 0xa87a50],
    [1.8, 0.2, 1.8, 0, 2.38, 0, 0x5a8a4a],
    [0.1, 0.1, 0.1, 0, 2.2, 0, 0xc98ad8]
  ], colores: { grupos: [[0, 1], [3]], paleta: [[0xa87a50, 0xc98ad8], [0xf2efe9, 0xf2a0b8], [0x5a3d2a, 0xf2efe9], [0x2a2a2a, 0xe05050]] }},

  { ...E, id: 'sillon-colgante', estilo: 'boho', nombre: 'Sillón colgante', precio: 380, ancho: 2, fondo: 2, piezas: [
    [0.8, 1.9, 0.8, 0, 0.95, 0, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }],
    [0.8, 1.0, 0.8, 0, 0.9, 0, 0xc9a66b],
    [0.6, 0.12, 0.5, 0, 0.6, 0.05, 0xf2efe9]
  ], colores: { grupos: [[1], [2]], paleta: [[0xc9a66b, 0xf2efe9], [0x2a2a2a, 0xe8a05a], [0xf2efe9, 0x8fa890], [0x8a5a3c, 0xe8a0a8]] }},

  { ...E, id: 'brasero', estilo: 'rustico', nombre: 'Brasero de jardín', precio: 260, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.3, 0.8, 0, 0.15, 0, 0x8a8a7a],
    [0.3, 0.3, 0.3, 0, 0.4, 0, 0xffa040, { brillo: true }],
    [0.5, 0.1, 0.5, 0, 0.3, 0, 0x5a3d2a]
  ], colores: { grupos: [[0]], paleta: [[0x8a8a7a], [0xc0704a], [0x2a2a2a], [0xd9d2c5]] },
    encendible: { piezas: [1], luz: 0.6, intensidad: 2.5, colorLuz: 0xff8a3a, inicial: false } },

  { ...E, id: 'estanque', estilo: 'japones', nombre: 'Estanque con peces', precio: 640, nivel: 3, ancho: 3, fondo: 3, piezas: [
    [1.3, 0.12, 1.3, 0, 0.06, 0, 0x8a8a7a],
    [1.1, 0.02, 1.1, 0, 0.08, 0, 0x4a8aa0, { transparente: 0.8, rugosidad: 0.05 }],
    [0.1, 0.03, 0.06, 0, 0.07, 0, 0xf28a3a],
    [0.1, 0.03, 0.06, 0, 0.07, 0, 0xf2efe9]
  ]},

  { ...E, id: 'invernadero', estilo: 'clasico', nombre: 'Mini invernadero', precio: 560, nivel: 3, ancho: 2, fondo: 2, piezas: [
    [0.9, 1.6, 0.9, 0, 0.8, 0, 0xf2efe9],
    [0.86, 1.5, 0.86, 0, 0.8, 0, 0xcfe8f0, { transparente: 0.3, rugosidad: 0.05 }],
    [0.3, 0.3, 0.3, 0, 0.5, 0, 0x5a8a4a]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x2e4a3a], [0x2a2a2a]] }},

  { ...E, id: 'cobertizo', estilo: 'rustico', nombre: 'Caseta de herramientas', precio: 680, nivel: 3, ancho: 3, fondo: 2, piezas: [
    [1.3, 1.6, 0.9, 0, 0.8, 0, 0x8fa890],
    [1.5, 0.1, 1.1, 0, 1.8, 0, 0x5a3d2a],
    [0.5, 1.3, 0.03, 0, 0.7, 0.45, 0xf2efe9]
  ], colores: { grupos: [[0], [2]], paleta: [[0x8fa890, 0xf2efe9], [0xb84a4a, 0xf2efe9], [0x5a7ab8, 0xf2efe9], [0x8a5a3c, 0xe8c070]] }},

  { ...E, id: 'limonero', estilo: 'mediterraneo', nombre: 'Limonero en maceta', precio: 170, ancho: 1, fondo: 1, piezas: [
    [0.42, 0.4, 0.42, 0, 0.2, 0, 0xc0704a],
    [0.06, 0.6, 0.06, 0, 0.7, 0, 0x7a5a3a],
    [0.6, 0.5, 0.6, 0, 1.2, 0, 0x4a8a3a]
  ], colores: { grupos: [[0]], paleta: [[0xc0704a], [0xf2efe9], [0x5a7ab8], [0x2a2a2a]] }},

  { ...E, id: 'palmera', estilo: 'mediterraneo', nombre: 'Palmera en maceta', precio: 260, ancho: 2, fondo: 2, piezas: [
    [0.5, 0.45, 0.5, 0, 0.22, 0, 0xd9d2c5],
    [0.12, 1.6, 0.12, 0, 1.2, 0, 0x8a6a48],
    [1.4, 0.6, 1.4, 0, 2.0, 0, 0x4a8a3a]
  ], colores: { grupos: [[0]], paleta: [[0xd9d2c5], [0xc0704a], [0x2a2a2a]] }},

  { ...E, id: 'jardinera-lavanda', estilo: 'mediterraneo', nombre: 'Jardinera de lavanda', precio: 140, ancho: 2, fondo: 1, piezas: [
    [0.9, 0.35, 0.35, 0, 0.175, 0, 0xa87a50],
    [0.8, 0.35, 0.3, 0, 0.5, 0, 0x8a6ac0]
  ], colores: { grupos: [[0], [1]], paleta: [[0xa87a50, 0x8a6ac0], [0xf2efe9, 0xc98ad8], [0xc0704a, 0xf2a0b8], [0x2a2a2a, 0xf2efe9]] }},

  { ...E, id: 'jardin-cactus', estilo: 'boho', nombre: 'Rincón de cactus', precio: 190, ancho: 2, fondo: 2, piezas: [
    [0.9, 0.05, 0.9, 0, 0.025, 0, 0xd9c29a],
    [0.2, 0.9, 0.2, 0, 0.45, 0, 0x5a8a5a],
    [0.3, 0.2, 0.3, 0, 0.1, 0, 0x9a9a8a]
  ]},

  { ...E, id: 'farolillos-solares', estilo: 'moderno', nombre: 'Farolillos solares', precio: 110, ancho: 2, fondo: 1, piezas: [
    [0.05, 0.6, 0.05, 0, 0.3, 0, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }],
    [0.1, 0.1, 0.1, 0, 0.6, 0, 0xfff3c4, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0x2a2a2a], [0xd9b45a], [0xf2efe9]] },
    encendible: { piezas: [1], luz: 0.6, intensidad: 0.8, colorLuz: 0xfff0c0, inicial: true } },

  { ...E, id: 'bebedero', estilo: 'clasico', nombre: 'Bebedero de pájaros', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.8, 0.3, 0, 0.4, 0, 0xd9d2c5],
    [0.5, 0.06, 0.5, 0, 0.82, 0, 0xd9d2c5],
    [0.44, 0.01, 0.44, 0, 0.84, 0, 0x8fc8e0, { transparente: 0.7, rugosidad: 0.05 }],
    [0.08, 0.08, 0.12, 0, 0.9, 0, 0x5a8ac0]
  ], colores: { grupos: [[0, 1]], paleta: [[0xd9d2c5], [0x8a8a7a], [0x6a8a7a], [0xc0704a]] }},

  { ...E, id: 'carretilla', estilo: 'rustico', nombre: 'Carretilla con flores', precio: 150, ancho: 2, fondo: 1, piezas: [
    [0.6, 0.25, 0.4, 0, 0.45, 0, 0xa87a50],
    [0.3, 0.05, 0.3, 0, 0.2, 0, 0x2a2a2a],
    [0.5, 0.2, 0.35, 0, 0.6, 0, 0x5a8a4a]
  ], colores: { grupos: [[0]], paleta: [[0xa87a50], [0x5a7ab8], [0xb84a4a], [0x6a8a7a]] }}
];
