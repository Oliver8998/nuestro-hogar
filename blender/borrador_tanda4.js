export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial' };

export const TANDA = [
  { id: 'guitarra', estilo: 'boho', categoria: 'deco', nombre: 'Guitarra española', precio: 140, ancho: 1, fondo: 1, piezas: [
    [0.38, 1.0, 0.1, 0, 0.55, 0, 0xd9a060],
    [0.2, 0.3, 0.2, 0, 0.15, -0.05, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0xd9a060], [0x8a4a2a], [0x2a2a2a], [0xe8a0a8]] }},

  { id: 'guitarra-electrica', estilo: 'retro', categoria: 'deco', nombre: 'Guitarra eléctrica y ampli', precio: 260, ancho: 2, fondo: 1, piezas: [
    [0.34, 1.0, 0.06, 0, 0.6, 0, 0xe05a4a],
    [0.4, 0.4, 0.24, 0, 0.2, 0, 0x2a2a2a],
    [0.2, 0.3, 0.2, 0, 0.15, -0.05, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0xe05a4a], [0x5a9fd6], [0xf2efe9], [0x2a2a2a], [0xf2d06b]] }},

  { id: 'piano-vertical', como: 'piano', estilo: 'clasico', categoria: 'muebles', nombre: 'Piano vertical', precio: 900, nivel: 3, ancho: 3, fondo: 2, soporte: 1.25, piezas: [
    [1.4, 1.2, 0.5, 0, 0.6, 0, 0x3a2418, { rugosidad: 0.3 }],
    [1.2, 0.03, 0.14, 0, 0.75, 0.25, 0xf6f1e4],
    [1.1, 0.02, 0.08, 0, 0.77, 0.23, 0x1a1a1a],
    [0.6, 0.45, 0.4, 0, 0.23, 0.6, 0x3a2418, { rugosidad: 0.3 }]
  ], colores: { grupos: [[0, 3]], paleta: [[0x3a2418], [0x1a1a1a], [0xf2efe9], [0x8a5a3c]] }},

  { id: 'bateria', estilo: 'moderno', categoria: 'deco', nombre: 'Batería', precio: 620, nivel: 2, ancho: 3, fondo: 2, piezas: [
    [0.55, 0.45, 0.4, 0, 0.3, 0, 0xc04f4d, { rugosidad: 0.25 }],
    [0.3, 0.2, 0.3, 0, 0.5, 0.3, 0xf2efe9],
    [0.4, 0.02, 0.4, 0, 1.0, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }],
    [0.3, 0.5, 0.3, 0, 0.25, 0.6, 0x2a2a2a]
  ], colores: { grupos: [[0]], paleta: [[0xc04f4d], [0x2a2a2e], [0x5a7ab8], [0xf2efe9], [0x8a5a3c]] }},

  { id: 'escritorio-gamer', como: 'escritorio', estilo: 'gamer', categoria: 'muebles', nombre: 'Escritorio gamer', precio: 680, nivel: 2, ancho: 3, fondo: 1, soporte: 0.76, piezas: [
    [1.4, 0.04, 0.6, 0, 0.74, 0, 0x2a2a2e],
    [0.05, 0.72, 0.5, 0, 0.36, 0, 0x2a2a2e, { metal: 0.5, rugosidad: 0.35 }],
    [1.38, 0.01, 0.58, 0, 0.765, 0, 0x2e3e60],
    [0.6, 0.35, 0.03, 0, 1.05, -0.2, 0x111111, { rugosidad: 0.15 }],
    [1.4, 0.015, 0.015, 0, 0.72, 0.3, 0xe05aa8, { brillo: true }]
  ], colores: { grupos: [[0, 1], [4]], paleta: [[0x2a2a2e, 0xe05aa8], [0x2a2a2e, 0x6fd3f0], [0xf2f2f2, 0x7ee05a], [0x2a2a2e, 0xe05050]] },
    encendible: { piezas: [4], luz: 0.75, intensidad: 0.8, colorLuz: 0xe05aa8, inicial: true } },

  { id: 'mesa-billar', estilo: 'clasico', categoria: 'muebles', nombre: 'Mesa de billar', precio: 1100, nivel: 3, ancho: 5, fondo: 3, soporte: 0.82, piezas: [
    [2.2, 0.2, 1.3, 0, 0.7, 0, 0x5a3520],
    [1.96, 0.02, 1.06, 0, 0.8, 0, 0x2e7a4a, { rugosidad: 0.95 }],
    [0.15, 0.6, 0.15, 0, 0.3, 0, 0x5a3520]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0x5a3520, 0x2e7a4a], [0x2a2a2a, 0x2e4a8a], [0x8a5a3c, 0x8a2a2a], [0xf2efe9, 0x5a7a9a]] }},

  { id: 'futbolin', estilo: 'retro', categoria: 'muebles', nombre: 'Futbolín', precio: 560, nivel: 2, ancho: 3, fondo: 2, piezas: [
    [1.3, 0.3, 0.75, 0, 0.75, 0, 0x2e5a8a],
    [1.2, 0.01, 0.66, 0, 0.66, 0, 0x3a8a4a],
    [0.12, 0.6, 0.12, 0, 0.3, 0, 0x2a2a2a],
    [0.04, 0.1, 0.04, 0, 0.7, 0, 0xe05050],
    [0.04, 0.1, 0.04, 0, 0.7, 0, 0xf2d06b]
  ], colores: { grupos: [[0]], paleta: [[0x2e5a8a], [0xc04f4d], [0x8a5a3c], [0x2a2a2a]] }},

  { id: 'diana', estilo: 'rustico', categoria: 'deco', pared: true, anchoPared: 0.95, altoPared: 0.62, alturaPared: 1.55, nombre: 'Diana de dardos', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.44, 0.05, 0, 0, 0.06, 0x2a2a2a],
    [0.56, 0.56, 0.04, 0, 0, 0.02, 0x8a5a3c]
  ], colores: { grupos: [[1]], paleta: [[0x8a5a3c], [0x2a2a2a], [0xc9a66b], [0x2e5a4e]] }},

  { id: 'pinball', como: 'arcade', estilo: 'retro', categoria: 'muebles', nombre: 'Máquina de pinball', precio: 980, nivel: 3, rareza: 'raro', ancho: 1, fondo: 3, piezas: [
    [0.52, 0.3, 1.3, 0, 0.88, 0.05, 0x3a2a7a],
    [0.56, 0.78, 0.2, 0, 1.6, -0.62, 0x3a2a7a],
    [0.5, 0.42, 0.01, 0, 1.75, -0.515, 0xf2a040, { brillo: true }],
    [0.46, 0.02, 1.2, 0, 1.0, 0.05, 0x2e5a8a],
    [0.06, 0.8, 0.06, 0, 0.4, 0, 0x2a2a2e, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0x3a2a7a], [0xc0304a], [0x1e3e6a], [0x2a2a2e], [0x2e6a4a]] },
    encendible: { piezas: [2], luz: 1.7, intensidad: 1.0, colorLuz: 0xf2a040, inicial: true } },

  { id: 'mesa-ajedrez', estilo: 'clasico', categoria: 'muebles', nombre: 'Mesa de ajedrez', precio: 260, ancho: 2, fondo: 2, soporte: 0.72, piezas: [
    [0.6, 0.04, 0.6, 0, 0.7, 0, 0x6b4a33],
    [0.1, 0.68, 0.1, 0, 0.34, 0, 0x6b4a33],
    [0.4, 0.004, 0.4, 0, 0.723, 0, 0xf2efe9]
  ], colores: { grupos: [[0, 1]], paleta: [[0x6b4a33], [0x2a2a2a], [0xc9a66b]] }},

  { id: 'estanteria-cubos', estilo: 'nordico', categoria: 'muebles', nombre: 'Estantería de cubos', precio: 230, ancho: 2, fondo: 1, piezas: [
    [0.96, 1.5, 0.4, 0, 0.75, 0, 0xf2efe9],
    [0.3, 0.3, 0.3, 0, 0.4, 0, 0xc9a66b],
    [0.3, 0.3, 0.3, 0, 0.4, 0, 0x8fa8a0]
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0xf2efe9, 0xc9a66b], [0x2a2a2a, 0xd9c29a], [0xd9c29a, 0xf2efe9], [0x8a5a3c, 0x8fa8a0]] }},

  { id: 'chaise-longue', como: 'sofa', estilo: 'clasico', alturaAsiento: 0.45, categoria: 'muebles', nombre: 'Chaise longue', precio: 420, nivel: 2, ancho: 2, fondo: 4, piezas: [
    [0.7, 0.3, 1.7, 0, 0.25, 0, 0xb84a5a],
    [0.7, 0.5, 0.3, 0, 0.6, -0.7, 0xb84a5a],
    [0.04, 0.12, 0.04, 0, 0.05, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0xb84a5a], [0x2e5a4e], [0xe6dccb], [0x2e3e60], [0xd9a441]] }},

  { id: 'lampara-papel', estilo: 'japones', categoria: 'deco', nombre: 'Lámpara de papel', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.03, 0.3, 0, 0.015, 0, 0x2a2a2a],
    [0.36, 1.1, 0.36, 0, 0.7, 0, 0xfff3d8, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0x2a2a2a], [0xc9a66b], [0xf2efe9]] },
    encendible: { piezas: [1], luz: 0.8, intensidad: 1.3, colorLuz: 0xffd8a0, inicial: true } },

  { id: 'lampara-bolas', estilo: 'futurista', categoria: 'deco', nombre: 'Lámpara de bolas', precio: 200, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.04, 0.3, 0, 0.02, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }],
    [0.16, 0.16, 0.16, 0, 1.2, 0, 0xfff6e0, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0xd9b45a], [0x2a2a2a], [0xcfd6dc]] },
    encendible: { piezas: [1], luz: 1.3, intensidad: 1.4, colorLuz: 0xfff0d0, inicial: true } },

  { id: 'pantalla-cine', estilo: 'moderno', categoria: 'muebles', nombre: 'Rincón de cine', precio: 760, nivel: 3, ancho: 4, fondo: 1, piezas: [
    [1.8, 1.0, 0.03, 0, 1.3, -0.1, 0xf6f6f6, { rugosidad: 0.9 }],
    [0.06, 1.9, 0.06, 0, 0.95, -0.12, 0x2a2a2a, { metal: 0.6, rugosidad: 0.35 }],
    [1.4, 0.4, 0.38, 0, 0.2, 0.0, 0x2a2a2e]
  ], colores: { grupos: [[2]], paleta: [[0x2a2a2e], [0xf2efe9], [0x8a5a3c]] }},

  { id: 'mueble-vinilos', como: 'tocadiscos', estilo: 'retro', categoria: 'muebles', nombre: 'Mueble tocadiscos', precio: 420, nivel: 2, ancho: 2, fondo: 1, soporte: 0.72, piezas: [
    [0.96, 0.58, 0.42, 0, 0.42, 0, 0x9a6a40],
    [0.3, 0.012, 0.3, -0.18, 0.745, 0.0, 0x1a1a1a],
    [0.09, 0.014, 0.09, -0.18, 0.747, 0.0, 0xe07a5a],
    [0.04, 0.13, 0.04, 0, 0.065, 0, 0x5a3d2a]
  ], colores: { grupos: [[0]], paleta: [[0x9a6a40], [0xf2efe9], [0x5a3d2a], [0x5a8a7a]] }},

  { id: 'cojines-suelo', como: 'puff', estilo: 'boho', alturaAsiento: 0.2, categoria: 'deco', nombre: 'Rincón de cojines', precio: 180, ancho: 2, fondo: 2, soporte: 0.2, piezas: [
    [0.6, 0.15, 0.6, 0, 0.08, 0, 0xd98a5a],
    [0.6, 0.15, 0.6, 0, 0.08, 0, 0x5a8a7a],
    [0.6, 0.15, 0.6, 0, 0.08, 0, 0xe8c070],
    [0.5, 0.3, 0.5, 0, 0.15, 0, 0xc9a66b]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0xd98a5a, 0x5a8a7a, 0xe8c070], [0xb84a5a, 0x2e3e60, 0xe6dccb], [0x8fbfa0, 0xe8a0a8, 0xf2d06b], [0x5a3d2a, 0xc9a66b, 0xf2efe9]] }},

  { id: 'barra-bar', estilo: 'industrial', categoria: 'muebles', nombre: 'Barra de bar', precio: 640, nivel: 3, ancho: 3, fondo: 1, soporte: 1.06, piezas: [
    [1.4, 1.0, 0.4, 0, 0.5, 0, 0x5a3d2a],
    [1.5, 0.06, 0.5, 0, 1.03, 0.03, 0x2a2a2a, { rugosidad: 0.3 }],
    [1.4, 0.03, 0.03, 0, 0.2, 0.25, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0x5a3d2a, 0x2a2a2a], [0x8a5a3c, 0xf4f2ee], [0x2a2a2e, 0xa87a50], [0x2e5a4e, 0x2a2a2a]] }},

  { id: 'planta-paraiso', estilo: 'moderno', categoria: 'deco', nombre: 'Ave del paraíso', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.4, 0.36, 0, 0.2, 0, 0xf2efe9],
    [0.8, 1.2, 0.8, 0, 1.0, 0, 0x3a7a4a]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x2a2a2a], [0xc0704a], [0xc9a66b]] }},

  { id: 'globo-vintage', estilo: 'retro', categoria: 'deco', nombre: 'Mueble bar globo', precio: 380, nivel: 2, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.5, 0.5, 0.5, 0, 0.6, 0, 0xd9c08a],
    [0.5, 0.35, 0.5, 0, 0.18, 0, 0x6b4a33]
  ], colores: { grupos: [[1]], paleta: [[0x6b4a33], [0x2a2a2a], [0xa87a50]] }}
];
