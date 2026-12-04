export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial' };

export const TANDA = [
  { id: 'cocina-retro', como: 'cocina', estilo: 'retro', categoria: 'muebles', nombre: 'Cocina retro', precio: 520, nivel: 2, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.84, 0.5, 0, 0.42, 0, 0x9fd8c4],
    [1.0, 0.05, 0.52, 0, 0.885, 0, 0xf6f3ec, { rugosidad: 0.3 }],
    [0.28, 0.28, 0.02, -0.22, 0.42, 0.25, 0x2a2a2a, { rugosidad: 0.15 }],
    [0.4, 0.025, 0.025, -0.22, 0.65, 0.27, 0xcfd6dc, { metal: 0.85, rugosidad: 0.2 }],
    [0.15, 0.02, 0.15, -0.3, 0.915, -0.05, 0x222222],
    [0.15, 0.02, 0.15, 0.25, 0.915, -0.05, 0x222222],
    [0.96, 0.25, 0.04, 0, 1.03, -0.24, 0xf6f3ec]
  ], colores: { grupos: [[0]], paleta: [[0x9fd8c4], [0xf2b8c4], [0xf2d77a], [0x9cc8ec], [0xe0605a]] }},

  { id: 'cocina-rustica', como: 'cocina', estilo: 'rustico', categoria: 'muebles', nombre: 'Cocina rústica de hierro', precio: 560, nivel: 2, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.84, 0.5, 0, 0.42, 0, 0x8a5a3c],
    [1.0, 0.06, 0.52, 0, 0.885, 0, 0x2a2626, { metal: 0.5, rugosidad: 0.45 }],
    [0.98, 0.5, 0.03, 0, 1.17, -0.24, 0x5a7ab8],
    [0.7, 0.3, 0.3, 0, 1.6, -0.1, 0xc9783e, { metal: 0.7, rugosidad: 0.35 }],
    [0.4, 0.34, 0.02, -0.22, 0.42, 0.25, 0x2a2626, { metal: 0.5, rugosidad: 0.45 }]
  ], colores: { grupos: [[0], [2]], paleta: [[0x8a5a3c, 0x5a7ab8], [0xe6dccb, 0x6a9a7a], [0x5a3d2a, 0xc04f4d], [0x6a8a7a, 0xe0b04a]] }},

  { id: 'cocina-moderna', como: 'cocina', estilo: 'moderno', categoria: 'muebles', nombre: 'Cocina moderna con inducción', precio: 640, nivel: 3, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.84, 0.5, 0, 0.42, 0, 0xf2f2f2, { rugosidad: 0.35 }],
    [1.0, 0.04, 0.52, 0, 0.88, 0, 0xe6e3de, { rugosidad: 0.25 }],
    [0.58, 0.006, 0.42, -0.15, 0.903, 0, 0x111111, { rugosidad: 0.1 }],
    [0.5, 0.36, 0.02, -0.2, 0.46, 0.25, 0x151515, { rugosidad: 0.1 }],
    [0.6, 0.4, 0.35, 0, 1.7, -0.08, 0xcfd6dc, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0xf2f2f2, 0xe6e3de], [0x2a2a2e, 0xd9d2c5], [0x5a6e5e, 0xf2efe9], [0x3e4a6a, 0xe6e3de], [0xc9b49a, 0x2a2a2e]] }},

  { id: 'nevera-retro', como: 'nevera', estilo: 'retro', categoria: 'muebles', nombre: 'Nevera retro', precio: 420, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.6, 1.5, 0.6, 0, 0.8, 0, 0xf2b8c4, { rugosidad: 0.3 }],
    [0.05, 0.3, 0.05, 0.24, 1.1, 0.32, 0xcfd6dc, { metal: 0.85, rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2b8c4], [0x9fd8c4], [0xf2d77a], [0x9cc8ec], [0xe0605a], [0xf6f3ec]] }},

  { id: 'nevera-americana', como: 'nevera', estilo: 'moderno', categoria: 'muebles', nombre: 'Nevera americana', precio: 760, nivel: 3, ancho: 2, fondo: 1, piezas: [
    [0.9, 1.8, 0.65, 0, 0.9, 0, 0xcfd6dc, { metal: 0.75, rugosidad: 0.3 }],
    [0.2, 0.3, 0.02, -0.22, 1.2, 0.33, 0x111111, { rugosidad: 0.15 }],
    [0.03, 0.8, 0.04, 0, 1.0, 0.35, 0xb8bec4, { metal: 0.85, rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0xcfd6dc], [0x2a2a2e], [0xf2f2f2], [0x3a4048]] }},

  { id: 'encimera-rustica', como: 'encimera', estilo: 'rustico', categoria: 'muebles', nombre: 'Fregadero de granja', precio: 380, ancho: 2, fondo: 1, soporte: 0.92, piezas: [
    [0.96, 0.84, 0.5, 0, 0.42, 0, 0xe6dccb],
    [1.0, 0.06, 0.52, 0, 0.87, 0, 0xa87a50],
    [0.5, 0.22, 0.45, -0.15, 0.8, 0.04, 0xf6f3ec, { rugosidad: 0.3 }],
    [0.03, 0.25, 0.03, -0.15, 1.0, -0.2, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }],
    [0.5, 0.6, 0.02, -0.15, 0.4, 0.26, 0xd9c9a8]
  ], colores: { grupos: [[0], [4]], paleta: [[0xe6dccb, 0xd9c9a8], [0x6a8a7a, 0xf2efe9], [0x5a7ab8, 0xe6dccb], [0xf2efe9, 0xc04f4d]] }},

  { id: 'isla-moderna', como: 'isla', estilo: 'moderno', categoria: 'muebles', nombre: 'Isla de mármol', precio: 690, nivel: 3, ancho: 3, fondo: 2, soporte: 0.94, piezas: [
    [1.3, 0.86, 0.62, 0, 0.43, -0.05, 0x2e3e4e],
    [1.46, 0.05, 0.86, 0, 0.89, 0.05, 0xf4f2ee, { rugosidad: 0.2 }],
    [0.03, 0.3, 0.03, 0.35, 1.05, -0.2, 0x1a1a1a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0x2e3e4e, 0xf4f2ee], [0xf2f2f2, 0x2a2a2e], [0x5a6e5e, 0xf4f2ee], [0xc9b49a, 0xf4f2ee]] }},

  { id: 'mesa-redonda', como: 'mesa', estilo: 'nordico', categoria: 'muebles', nombre: 'Mesa redonda nórdica', precio: 230, ancho: 2, fondo: 2, soporte: 0.755, piezas: [
    [0.95, 0.04, 0.95, 0, 0.735, 0, 0xf2efe9],
    [0.1, 0.7, 0.1, 0, 0.35, 0, 0xd9c29a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xf2efe9, 0xd9c29a], [0xd9c29a, 0xd9c29a], [0x2a2a2a, 0x2a2a2a], [0xf2efe9, 0x8a5a3c]] }},

  { id: 'mesa-industrial', como: 'mesa', estilo: 'industrial', categoria: 'muebles', nombre: 'Mesa industrial', precio: 340, ancho: 4, fondo: 2, soporte: 0.78, piezas: [
    [1.9, 0.06, 0.9, 0, 0.75, 0, 0x8a5a3c],
    [0.06, 0.72, 0.8, 0, 0.36, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0x8a5a3c], [0xa87a50], [0x5a3d2a], [0xc9a66b]] }},

  { id: 'mesa-marmol', como: 'mesa', estilo: 'clasico', categoria: 'muebles', nombre: 'Mesa de mármol', precio: 480, nivel: 2, ancho: 3, fondo: 2, soporte: 0.76, piezas: [
    [1.4, 0.04, 0.85, 0, 0.74, 0, 0xf4f2ee, { rugosidad: 0.2 }],
    [0.05, 0.72, 0.05, 0, 0.36, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0xf4f2ee, 0xd9b45a], [0x2a2a2e, 0xd9b45a], [0xe8d8cc, 0x2a2a2a], [0x6a7a6e, 0xd9b45a]] }},

  { id: 'silla-nordica', como: 'silla', estilo: 'nordico', categoria: 'muebles', nombre: 'Silla nórdica', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.4, 0.44, 0, 0.6, -0.02, 0xf2efe9, { rugosidad: 0.4 }],
    [0.04, 0.44, 0.04, 0, 0.22, 0, 0xd9c29a],
    [0.3, 0.01, 0.3, 0, 0.3, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x2a2a2e], [0xe8a0a8], [0x8fbfa0], [0xf2d06b], [0x9cc8ec]] }},

  { id: 'silla-rustica', como: 'silla', estilo: 'rustico', categoria: 'muebles', nombre: 'Silla de enea', precio: 60, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.9, 0.44, 0, 0.45, 0, 0x8a5a3c],
    [0.4, 0.04, 0.38, 0, 0.45, 0.02, 0xd9b878]
  ], colores: { grupos: [[0]], paleta: [[0x8a5a3c], [0x5a3d2a], [0x6a8a7a], [0xe6dccb], [0x5a7ab8]] }},

  { id: 'silla-industrial', como: 'silla', estilo: 'industrial', categoria: 'muebles', nombre: 'Silla metálica industrial', precio: 65, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.85, 0.44, 0, 0.42, 0, 0xe05a4a, { metal: 0.5, rugosidad: 0.35 }]
  ], colores: { grupos: [[0]], paleta: [[0xe05a4a], [0x2a2a2a], [0x8fc8b8], [0xf2c94c], [0x9aa0a6], [0xf2efe9]] }},

  { id: 'silla-terciopelo', como: 'silla', estilo: 'clasico', categoria: 'muebles', nombre: 'Silla de terciopelo', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.5, 0.46, 0, 0.6, -0.02, 0x2e5a4e, { rugosidad: 0.9 }],
    [0.03, 0.45, 0.03, 0, 0.22, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0]], paleta: [[0x2e5a4e], [0xc06a78], [0x2e3e60], [0xd9a441], [0x6a2a3a], [0xd9c9b0]] }},

  { id: 'taburete-bar', como: 'taburete', estilo: 'moderno', categoria: 'muebles', nombre: 'Taburete alto con respaldo', precio: 90, ancho: 1, fondo: 1, soporte: 0.72, piezas: [
    [0.42, 0.35, 0.42, 0, 0.82, -0.03, 0xe8a07a, { rugosidad: 0.6 }],
    [0.4, 0.7, 0.4, 0, 0.35, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0]], paleta: [[0xe8a07a], [0x2a2a2e], [0xf2efe9], [0x8fbfa0], [0x5a7ab8]] }},

  { id: 'vitrina-clasica', estilo: 'clasico', categoria: 'muebles', nombre: 'Vitrina con vajilla', precio: 520, nivel: 2, ancho: 2, fondo: 1, piezas: [
    [0.96, 1.9, 0.44, 0, 0.95, 0, 0x6b4a33],
    [0.4, 0.9, 0.02, 0, 1.35, 0.21, 0xcfe8f0, { transparente: 0.3, rugosidad: 0.05 }],
    [0.2, 0.2, 0.02, 0, 1.3, 0, 0xf2efe9]
  ], colores: { grupos: [[0]], paleta: [[0x6b4a33], [0xf2efe9], [0x6a8a7a], [0x8a5a3c], [0x2e3e60]] }},

  { id: 'estanteria-cocina', estilo: 'rustico', categoria: 'muebles', nombre: 'Estantería de despensa', precio: 210, ancho: 2, fondo: 1, piezas: [
    [0.96, 0.04, 0.36, 0, 0.5, 0, 0xa87a50],
    [0.03, 1.6, 0.03, 0, 0.8, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.4 }],
    [0.1, 0.15, 0.1, 0, 1.0, 0, 0xffffff, { transparente: 0.5, rugosidad: 0.1 }],
    [0.15, 0.15, 0.15, 0, 1.4, 0, 0x6a9a5a]
  ], colores: { grupos: [[0]], paleta: [[0xa87a50], [0xd9c29a], [0x5a3d2a], [0xf2efe9]] }},

  { id: 'lampara-industrial', estilo: 'industrial', categoria: 'deco', nombre: 'Lámpara trípode industrial', precio: 160, ancho: 1, fondo: 1, piezas: [
    [0.5, 1.4, 0.5, 0, 0.7, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.35 }],
    [0.36, 0.3, 0.3, 0, 1.45, 0.05, 0x2a2a2a, { metal: 0.6, rugosidad: 0.35 }],
    [0.12, 0.12, 0.12, 0, 1.38, 0.12, 0xfff3c4, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0x2a2a2a], [0xd9b45a], [0x6a8a7a], [0xe0605a], [0xf2efe9]] },
    encendible: { piezas: [2], luz: 1.35, intensidad: 1.6, colorLuz: 0xffd28a, inicial: true } },

  { id: 'carrito-cocina', estilo: 'retro', categoria: 'muebles', nombre: 'Carrito de cocina', precio: 140, ancho: 1, fondo: 1, piezas: [
    [0.45, 0.85, 0.35, 0, 0.45, 0, 0x9fd8c4, { metal: 0.4, rugosidad: 0.4 }],
    [0.42, 0.06, 0.32, 0, 0.5, 0, 0x9fd8c4, { metal: 0.4, rugosidad: 0.4 }],
    [0.05, 0.05, 0.05, 0, 0.025, 0, 0x2a2a2a]
  ], colores: { grupos: [[0, 1]], paleta: [[0x9fd8c4], [0xf2b8c4], [0xf2d77a], [0x2a2a2a], [0xf2efe9]] }},

  { id: 'botellero', estilo: 'rustico', categoria: 'deco', nombre: 'Botellero de madera', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.9, 0.3, 0, 0.45, 0, 0xa87a50],
    [0.07, 0.07, 0.28, 0, 0.5, 0, 0x2e5a3a, { rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0xa87a50], [0x5a3d2a], [0xd9c29a], [0x2a2a2a]] }}
];
