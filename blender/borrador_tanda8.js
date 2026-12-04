export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial', mediterraneo: 'Mediterráneo' };

const MU = { categoria: 'muebles' };

export const TANDA = [
  { ...MU, id: 'cocina-industrial', como: 'cocina', estilo: 'industrial', nombre: 'Cocina de acero industrial', precio: 620, nivel: 3, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.86, 0.5, 0, 0.43, 0, 0xc8ccd0, { metal: 0.45, rugosidad: 0.35 }],
    [0.96, 0.04, 0.52, 0, 0.88, 0, 0xd8dce0, { metal: 0.45, rugosidad: 0.3 }],
    [0.5, 0.3, 0.3, 0, 1.6, -0.1, 0x3a3a3a, { metal: 0.6, rugosidad: 0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0xc8ccd0], [0x2a2a2a], [0x6a7a5a], [0xa83a2a]] }},

  { ...MU, id: 'cocina-nordica', como: 'cocina', estilo: 'nordico', nombre: 'Cocina nórdica', precio: 520, nivel: 2, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.86, 0.5, 0, 0.43, 0, 0xf2efe9],
    [0.98, 0.04, 0.52, 0, 0.88, 0, 0xd9b98a],
    [0.96, 0.5, 0.3, 0, 1.6, -0.1, 0xf2efe9]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0xf2efe9, 0xd9b98a], [0x8fa8a0, 0xd9b98a], [0x5a6a7a, 0xe6dccb], [0xe8d8c4, 0x8a6a4a]] }},

  { ...MU, id: 'cocina-japonesa', como: 'cocina', estilo: 'japones', nombre: 'Cocina japonesa de madera', precio: 560, nivel: 2, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.86, 0.5, 0, 0.43, 0, 0xc9a070],
    [0.98, 0.04, 0.52, 0, 0.88, 0, 0x3a3a3a],
    [0.3, 0.2, 0.3, 0.25, 1.0, 0, 0x2a2420]
  ], colores: { grupos: [[0]], paleta: [[0xc9a070], [0x8a5a3c], [0xe6dccb], [0x3a3a3a]] }},

  { ...MU, id: 'horno-pizza', como: 'cocina', estilo: 'mediterraneo', nombre: 'Horno de leña para pizzas', precio: 480, nivel: 2, ancho: 2, fondo: 2, soporte: 0.8, piezas: [
    [0.9, 0.8, 0.8, 0, 0.4, 0, 0xe6dccb],
    [0.8, 0.5, 0.7, 0, 1.05, 0, 0xc0704a],
    [0.3, 0.2, 0.05, 0, 0.95, 0.38, 0xffa040, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0xc0704a], [0xe6dccb], [0x2e5aa8], [0x8a8a80]] },
    encendible: { piezas: [2], luz: 1.0, intensidad: 2, colorLuz: 0xff8a3a, inicial: false } },

  { ...MU, id: 'nevera-smart', como: 'nevera', estilo: 'futurista', nombre: 'Nevera inteligente', precio: 820, nivel: 3, ancho: 2, fondo: 1, piezas: [
    [0.9, 1.85, 0.66, 0, 0.925, 0, 0x2a2e34, { metal: 0.6, rugosidad: 0.25 }],
    [0.3, 0.42, 0.01, -0.2, 1.3, 0.335, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0x2a2e34], [0xe8ecf0], [0x8a6a9a], [0x3a5a4a]] }},

  { ...MU, id: 'isla-rustica', como: 'isla', estilo: 'rustico', nombre: 'Isla de carnicero', precio: 640, nivel: 3, ancho: 3, fondo: 2, soporte: 0.94, piezas: [
    [1.3, 0.86, 0.6, 0, 0.43, -0.05, 0x5a7a6a],
    [1.36, 0.08, 0.7, 0, 0.9, -0.05, 0xc9a070],
    [0.3, 0.2, 0.3, 0, 0.25, 0, 0xb08860]
  ], colores: { grupos: [[0]], paleta: [[0x5a7a6a], [0xe6dccb], [0x2a3a5a], [0x8a3a3a]] }},

  { ...MU, id: 'fregadero-granja', como: 'encimera', estilo: 'clasico', nombre: 'Fregadero de granja', precio: 420, nivel: 2, ancho: 2, fondo: 1, soporte: 0.92, piezas: [
    [0.98, 0.84, 0.48, 0, 0.42, 0, 0x6a8aa0],
    [1.0, 0.05, 0.5, 0, 0.88, 0, 0xe8e4dc, { rugosidad: 0.3 }],
    [0.5, 0.25, 0.1, 0, 0.7, 0.24, 0xf6f4f0, { rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0x6a8aa0], [0xf2efe9], [0x4a6a5a], [0x2a2a2a]] }},

  { ...MU, id: 'lavavajillas', como: 'encimera', estilo: 'moderno', nombre: 'Lavavajillas con encimera', precio: 460, nivel: 2, ancho: 2, fondo: 1, soporte: 0.92, piezas: [
    [0.98, 0.84, 0.48, 0, 0.42, 0, 0xf2efe9, { rugosidad: 0.3 }],
    [1.0, 0.04, 0.5, 0, 0.88, 0, 0x3a3a3a],
    [0.44, 0.7, 0.02, 0.24, 0.42, 0.245, 0xc8ccd0, { metal: 0.85, rugosidad: 0.3 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0xf2efe9, 0x3a3a3a], [0x2a2a2a, 0xe8e4dc], [0x8fa8a0, 0xf2efe9], [0xd9b98a, 0x2a2a2a]] }},

  { ...MU, id: 'despensa', estilo: 'clasico', nombre: 'Alacena con tarros', precio: 380, nivel: 2, ancho: 2, fondo: 1, piezas: [
    [0.9, 1.9, 0.42, 0, 0.95, 0, 0xe6dccb],
    [0.8, 0.8, 0.02, 0, 1.4, 0.2, 0xcfe8f0, { transparente: 0.3, rugosidad: 0.05 }]
  ], colores: { grupos: [[0]], paleta: [[0xe6dccb], [0x8fa8a0], [0x5a3d2a], [0x2a3a5a]] }},

  { categoria: 'deco', id: 'cafetera-espresso', estilo: 'retro', nombre: 'Cafetera espresso retro', precio: 180, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.38, 0.3, 0, 0.19, 0, 0xc03a3a, { rugosidad: 0.25 }],
    [0.3, 0.04, 0.26, 0, 0.4, 0, 0xc8ccd0, { metal: 0.9, rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0xc03a3a], [0x8fd0c0], [0xf2e6c8], [0x2a2a2a]] }},

  { ...MU, id: 'banera-esquina', como: 'banera', estilo: 'futurista', nombre: 'Bañera de esquina con luces', precio: 900, nivel: 3, ancho: 3, fondo: 3, piezas: [
    [1.3, 0.55, 1.3, 0, 0.28, 0, 0xf2f4f6, { rugosidad: 0.15 }],
    [1.0, 0.02, 1.0, 0, 0.45, 0, 0x8fd0e8, { transparente: 0.6, rugosidad: 0.05 }],
    [1.2, 0.02, 1.2, 0, 0.03, 0, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[2]], paleta: [[0x5ae0ff], [0xff6ab0], [0x7f5af0], [0x4ff08a], [0xffb340]] }},

  { ...MU, id: 'ducha-industrial', como: 'banera', estilo: 'industrial', nombre: 'Ducha de obra industrial', precio: 680, nivel: 3, ancho: 2, fondo: 2, piezas: [
    [0.9, 0.06, 0.9, 0, 0.03, 0, 0x6a6a66],
    [0.9, 2.0, 0.9, 0, 1.0, 0, 0xcfe8f0, { transparente: 0.25, rugosidad: 0.05 }],
    [0.9, 2.0, 0.05, 0, 1.0, -0.43, 0xf2efe9],
    [0.3, 0.02, 0.3, 0, 1.95, -0.2, 0x2a2a2a, { metal: 0.7, rugosidad: 0.35 }]
  ], colores: { grupos: [[2]], paleta: [[0xf2efe9], [0x3a3a3a], [0x5a7a6a], [0xc0704a]] }},

  { ...MU, id: 'lavabo-rustico', como: 'lavabo', estilo: 'rustico', nombre: 'Lavabo de madera reciclada', precio: 360, nivel: 2, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.8, 0.44, 0, 0.4, 0, 0x8a6a4a],
    [0.4, 0.14, 0.32, 0, 0.88, 0, 0xe8e4dc, { rugosidad: 0.3 }],
    [0.6, 0.8, 0.03, 0, 1.55, -0.2, 0xe4eef2, { metal: 0.25, rugosidad: 0.18 }]
  ], colores: { grupos: [[0]], paleta: [[0x8a6a4a], [0x5a3d2a], [0xc9a070], [0x6a7a6a]] }},

  { ...MU, id: 'lavabo-japones', como: 'lavabo', estilo: 'japones', nombre: 'Lavabo de hinoki', precio: 380, nivel: 2, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.75, 0.44, 0, 0.38, 0, 0xe0c49a],
    [0.36, 0.12, 0.36, 0, 0.82, 0, 0x2a2a2a, { rugosidad: 0.3 }],
    [0.5, 0.6, 0.03, 0, 1.5, -0.2, 0xe4eef2, { metal: 0.25, rugosidad: 0.18 }]
  ], colores: { grupos: [[1]], paleta: [[0x2a2a2a], [0xf2efe9], [0x8a8a80], [0x3a5a7a]] }},

  { ...MU, id: 'lavabo-mediterraneo', como: 'lavabo', estilo: 'mediterraneo', nombre: 'Lavabo con azulejos', precio: 340, nivel: 2, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.8, 0.44, 0, 0.4, 0, 0xf6f1e6],
    [0.8, 0.8, 0.03, 0, 1.3, -0.21, 0x2e5aa8],
    [0.5, 0.6, 0.04, 0, 1.45, -0.19, 0x3a6a9a]
  ], colores: { grupos: [[1], [2]], paleta: [[0x2e5aa8, 0x3a6a9a], [0x3a8a7a, 0x3a8a7a], [0xd9703a, 0xf6f1e6], [0xe8c040, 0x5a3d2a]] }},

  { ...MU, id: 'inodoro-inteligente', como: 'inodoro', estilo: 'futurista', nombre: 'Inodoro inteligente', precio: 420, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.4, 0.45, 0.6, 0, 0.23, 0, 0xf2f4f6, { rugosidad: 0.15 }],
    [0.06, 0.02, 0.1, 0.2, 0.45, 0.1, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0x5ae0ff], [0x7f5af0], [0x4ff08a], [0xffb340]] }},

  { ...MU, id: 'inodoro-clasico', como: 'inodoro', estilo: 'clasico', nombre: 'Inodoro victoriano de cadena', precio: 300, ancho: 1, fondo: 1, piezas: [
    [0.38, 0.42, 0.5, 0, 0.21, 0.04, 0xf6f4f0, { rugosidad: 0.2 }],
    [0.42, 0.22, 0.2, 0, 1.9, -0.18, 0x5a3d2a],
    [0.3, 0.03, 0.34, 0, 0.42, 0.06, 0x5a3d2a]
  ], colores: { grupos: [[1, 2]], paleta: [[0x5a3d2a], [0x2a2a2a], [0xf2efe9], [0x8a6a4a]] }},

  { categoria: 'deco', id: 'cesto-ropa', estilo: 'boho', nombre: 'Cesto de la ropa', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.4, 0.55, 0.4, 0, 0.28, 0, 0xc9a66b],
    [0.3, 0.15, 0.3, 0, 0.6, 0, 0xe8a0a8]
  ], colores: { grupos: [[0]], paleta: [[0xc9a66b], [0xf2efe9], [0x8a6a4a], [0x3a3a3a]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.75, altoPared: 0.95, alturaPared: 1.5, ancho: 1, fondo: 1, id: 'espejo-led', estilo: 'moderno', nombre: 'Espejo de baño con luz', precio: 180, piezas: [
    [0.7, 0.9, 0.02, 0, 0, 0.02, 0xe4eef2, { metal: 0.25, rugosidad: 0.18 }],
    [0.72, 0.92, 0.02, 0, 0, 0.012, 0xfff3d8, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0xfff3d8], [0xd8f0ff], [0xffd8c0]] }},

  { categoria: 'deco', id: 'carrito-bano', estilo: 'nordico', nombre: 'Carrito de baño', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.8, 0.34, 0, 0.4, 0, 0xf2efe9, { metal: 0.3, rugosidad: 0.4 }],
    [0.3, 0.2, 0.2, 0, 0.7, 0, 0x8fa8a0]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x8fa8a0], [0xe8b4bd], [0x2a2a2a]] }}
];
