export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial', mediterraneo: 'Mediterráneo' };

const M = { categoria: 'mascotas', paraMascota: true };
const CAMA = (h) => ({ categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: h });

export const TANDA = [
  { ...CAMA(0.21), id: 'cama-sofa-perro', estilo: 'clasico', nombre: 'Sofá chester para perro', precio: 220, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.4, 0.6, 0, 0.2, 0, 0x7a2a3a, { rugosidad: 0.6 }],
    [0.6, 0.08, 0.45, 0, 0.17, 0.04, 0xe8dcc8],
    [0.06, 0.06, 0.06, 0, 0.03, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0x7a2a3a, 0xe8dcc8], [0x2e4a3a, 0xe8dcc8], [0x2a3a5a, 0xf2efe9], [0x8a5a3c, 0xe6dccb]] }},

  { ...CAMA(0.12), id: 'cama-donut', estilo: 'moderno', nombre: 'Cama donut de pelo', precio: 140, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.22, 0.8, 0, 0.11, 0, 0xe6dccb, { rugosidad: 0.95 }],
    [0.5, 0.08, 0.5, 0, 0.08, 0, 0xf2ebe0, { rugosidad: 0.95 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0xe6dccb], [0xc9c4c0], [0xe8b4bd], [0x8a8a8a], [0xc9a66b]] }},

  { ...CAMA(0.07), id: 'cama-cueva', estilo: 'nordico', nombre: 'Cueva de fieltro para gatos', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.48, 0.38, 0.48, 0, 0.19, -0.05, 0x9a9a9a, { rugosidad: 0.95 }],
    [0.4, 0.06, 0.42, 0, 0.03, 0.02, 0xe6dccb]
  ], colores: { grupos: [[0], [1]], paleta: [[0x9a9a9a, 0xe6dccb], [0x5a6a7a, 0xf2efe9], [0xc0704a, 0xe6dccb], [0x8fa890, 0xf2efe9]] }},

  { ...CAMA(0.13), id: 'cama-capsula', estilo: 'futurista', nombre: 'Cápsula para mascotas', precio: 300, nivel: 2, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.5, 0.8, 0, 0.25, 0, 0xf2f4f6, { rugosidad: 0.2 }],
    [0.6, 0.06, 0.6, 0, 0.1, 0, 0x8fa8c8],
    [0.7, 0.02, 0.7, 0, 0.03, 0, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[1], [2]], paleta: [[0x8fa8c8, 0x5ae0ff], [0xe8a0c8, 0xff6ab0], [0x2a2a2e, 0x7f5af0], [0xa8d8b8, 0x4ff08a]] }},

  { ...CAMA(0.24), id: 'cama-palet', estilo: 'rustico', nombre: 'Cama de palé para perro', precio: 150, ancho: 2, fondo: 2, piezas: [
    [0.84, 0.16, 0.7, 0, 0.08, 0, 0xc9a66b],
    [0.74, 0.08, 0.6, 0, 0.2, 0, 0x8a6a5a],
    [0.3, 0.12, 0.12, 0, 0.27, -0.2, 0xe6dccb]
  ], colores: { grupos: [[1], [2]], paleta: [[0x8a6a5a, 0xe6dccb], [0x5a6a4a, 0xc0704a], [0x3a4a6a, 0xf2efe9], [0xb84a4a, 0xe6dccb]] }},

  { ...CAMA(0.09), id: 'cama-tipi', estilo: 'boho', nombre: 'Tipi para mascotas', precio: 180, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.9, 0.8, 0, 0.45, 0, 0xf2ebe0],
    [0.05, 1.1, 0.05, 0, 0.55, 0, 0xc9a66b],
    [0.5, 0.06, 0.5, 0, 0.05, 0, 0xd98a5a]
  ], colores: { grupos: [[0], [2]], paleta: [[0xf2ebe0, 0xd98a5a], [0xe6dccb, 0x8fa890], [0xf2efe9, 0xe8a0a8], [0x5a6a7a, 0xe8c070]] }},

  { ...CAMA(0.25), id: 'cama-retro', estilo: 'retro', nombre: 'Cama retro con patas', precio: 190, ancho: 2, fondo: 2, piezas: [
    [0.82, 0.1, 0.58, 0, 0.2, 0, 0x9a6a3a, { rugosidad: 0.45 }],
    [0.7, 0.07, 0.48, 0, 0.22, 0, 0xe8c070],
    [0.03, 0.18, 0.03, 0, 0.09, 0, 0x2a2a2a, { metal: 0.7, rugosidad: 0.35 }]
  ], colores: { grupos: [[1]], paleta: [[0xe8c070], [0x3a8a7a], [0xd9703a], [0x5a9fd6], [0xf2efe9]] }},

  { ...CAMA(0.15), id: 'cama-gamer', estilo: 'gamer', nombre: 'Cama gamer para mascotas', precio: 240, ancho: 2, fondo: 2, piezas: [
    [0.82, 0.3, 0.72, 0, 0.15, 0, 0x1e1e22],
    [0.6, 0.07, 0.5, 0, 0.12, 0.02, 0xc03a3a],
    [0.8, 0.02, 0.7, 0, 0.03, 0, 0xff3a5a, { brillo: true }]
  ], colores: { grupos: [[1], [2]], paleta: [[0xc03a3a, 0xff3a5a], [0x2a7ae0, 0x2ad4ff], [0x7f3ad0, 0xff4fa0], [0x3ab060, 0x4ff08a]] }},

  { ...CAMA(0.15), id: 'cama-zabuton', estilo: 'japones', nombre: 'Zabutón sobre tatami', precio: 160, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.08, 0.8, 0, 0.04, 0, 0x5a3d2a],
    [0.66, 0.03, 0.66, 0, 0.085, 0, 0xc8c08a],
    [0.55, 0.07, 0.55, 0, 0.13, 0, 0x3a5a7a]
  ], colores: { grupos: [[2]], paleta: [[0x3a5a7a], [0x8a3a3a], [0x4a6a4a], [0xc9a66b]] }},

  { ...CAMA(0.23), id: 'cama-elevada', estilo: 'industrial', nombre: 'Cama elevada de tubo', precio: 170, ancho: 2, fondo: 2, piezas: [
    [0.82, 0.2, 0.62, 0, 0.1, 0, 0x3a3a3a, { metal: 0.7, rugosidad: 0.4 }],
    [0.76, 0.02, 0.56, 0, 0.2, 0, 0x6a7a5a],
    [0.06, 0.06, 0.06, 0, 0.2, 0, 0x8a8a8a, { metal: 0.8, rugosidad: 0.3 }]
  ], colores: { grupos: [[1]], paleta: [[0x6a7a5a], [0x8a6a4a], [0x2a2a2a], [0xc0704a]] }},

  { ...M, comedero: true, id: 'comedero-madera', estilo: 'nordico', nombre: 'Comedero doble de madera', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.16, 0.26, 0, 0.08, 0, 0xd9b98a],
    [0.18, 0.06, 0.18, 0, 0.16, 0, 0xf2efe9]
  ], colores: { grupos: [[1]], paleta: [[0xf2efe9], [0x8fa890], [0xe8b4bd], [0x2a2a2a]] }},

  { ...M, comedero: true, id: 'comedero-automatico', estilo: 'futurista', nombre: 'Comedero automático', precio: 210, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.3, 0.3, 0, 0.15, 0, 0xf2f4f6, { rugosidad: 0.25 }],
    [0.26, 0.25, 0.26, 0, 0.42, 0, 0xcfe8f4, { transparente: 0.45, rugosidad: 0.05 }],
    [0.16, 0.04, 0.16, 0, 0.04, 0.16, 0x8a8f95, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2f4f6], [0x2a2a2e], [0xe8c8d8], [0xc8e0d0]] }},

  { ...M, comedero: true, id: 'comedero-japones', estilo: 'japones', nombre: 'Cuencos en bandeja de bambú', precio: 100, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.04, 0.3, 0, 0.02, 0, 0xc9b07a],
    [0.16, 0.07, 0.16, 0, 0.075, 0, 0xf2ebe0]
  ], colores: { grupos: [[1]], paleta: [[0xf2ebe0], [0x2a3a5a], [0x8a3a3a], [0x4a6a5a]] }},

  { ...M, comedero: true, id: 'fuente-mascota', estilo: 'moderno', nombre: 'Fuente de agua para mascotas', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.34, 0.14, 0.34, 0, 0.07, 0, 0xf2efe9, { rugosidad: 0.3 }],
    [0.28, 0.02, 0.28, 0, 0.13, 0, 0x8fd0e8, { transparente: 0.65, rugosidad: 0.05 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x8fa890], [0xe8b4bd], [0x5a9fd6], [0x2a2a2a]] }},

  { ...M, comedero: true, id: 'comedero-mediterraneo', estilo: 'mediterraneo', nombre: 'Comedero de cerámica pintada', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.12, 0.26, 0, 0.06, 0, 0xc0704a],
    [0.18, 0.07, 0.18, 0, 0.15, 0, 0xf6f1e6],
    [0.17, 0.01, 0.17, 0, 0.16, 0, 0x2e5aa8]
  ], colores: { grupos: [[2]], paleta: [[0x2e5aa8], [0x3a8a7a], [0xd9703a], [0xe8c040]] }},

  { categoria: 'mascotas', como: 'rascador', id: 'rascador-cactus', estilo: 'boho', nombre: 'Rascador cactus', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.05, 0.44, 0, 0.025, 0, 0xe6d6b8],
    [0.2, 0.8, 0.2, 0, 0.45, 0, 0x6a9a5a],
    [0.08, 0.06, 0.08, 0, 0.88, 0, 0xf2a0b0]
  ], colores: { grupos: [[1], [2]], paleta: [[0x6a9a5a, 0xf2a0b0], [0x8fbfa0, 0xf2d06b], [0x4a7a5a, 0xffffff], [0xa8c890, 0xe05050]] }},

  { categoria: 'mascotas', como: 'torre-gato', camaMascota: true, alturaCama: 1.44, soporte: 1.36, id: 'arbol-gato', estilo: 'nordico', nombre: 'Árbol de abedul para gatos', precio: 360, nivel: 2, ancho: 2, fondo: 2, piezas: [
    [0.14, 1.5, 0.14, 0, 0.75, 0, 0xf2efe9],
    [0.5, 0.05, 0.5, 0, 0.9, 0, 0xd9b98a],
    [0.4, 0.06, 0.4, 0, 1.4, 0, 0xe6dccb],
    [0.7, 0.4, 0.7, 0, 1.75, 0, 0x8fa890]
  ], colores: { grupos: [[2], [3]], paleta: [[0xe6dccb, 0x8fa890], [0x9a9a9a, 0xe8c070], [0xe8b4bd, 0x6a9a5a], [0x5a6a7a, 0xd98a5a]] }},

  { categoria: 'mascotas', como: 'rascador', camaMascota: true, alturaCama: 0.13, id: 'rascador-carton', estilo: 'moderno', nombre: 'Rascador ondulado de cartón', precio: 70, ancho: 2, fondo: 1, piezas: [
    [0.7, 0.2, 0.32, 0, 0.1, 0, 0xc8a070],
    [0.72, 0.2, 0.02, 0, 0.1, 0.16, 0xf2efe9]
  ], colores: { grupos: [[1]], paleta: [[0xf2efe9], [0x2a2a2a], [0xe8b4bd], [0x8fa890]] }},

  { categoria: 'mascotas', como: 'caseta', id: 'caseta-moderna', estilo: 'moderno', nombre: 'Caseta moderna', precio: 320, nivel: 2, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.6, 0.8, 0, 0.3, 0, 0xd9b98a],
    [0.92, 0.05, 0.92, 0, 0.66, 0, 0x2a2a2a],
    [0.5, 0.06, 0.5, 0, 0.08, 0, 0x8fa890]
  ], colores: { grupos: [[1], [2]], paleta: [[0x2a2a2a, 0x8fa890], [0xf2efe9, 0xe8c070], [0x5a6a7a, 0xe6dccb], [0xc0704a, 0x2a3a5a]] }},

  { categoria: 'mascotas', como: 'caseta', id: 'caseta-rustica', estilo: 'rustico', nombre: 'Caseta de troncos', precio: 300, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.55, 0.8, 0, 0.28, 0, 0x8a5a3c],
    [0.95, 0.3, 0.95, 0, 0.75, 0, 0x5a3d2a],
    [0.24, 0.08, 0.02, 0, 0.62, 0.42, 0xd9b98a]
  ], colores: { grupos: [[1]], paleta: [[0x5a3d2a], [0x8a3a3a], [0x3a4a3a], [0x5a5a5a]] }}
];
