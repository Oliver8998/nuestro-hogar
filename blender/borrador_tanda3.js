export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial' };

export const TANDA = [
  { id: 'cama-dosel', como: 'cama-doble', estilo: 'clasico', categoria: 'muebles', nombre: 'Cama con dosel', precio: 820, nivel: 3, ancho: 4, fondo: 4, piezas: [
    [1.95, 0.3, 2.0, 0, 0.2, 0, 0xf2efe9],
    [1.8, 0.22, 1.85, 0, 0.42, 0.05, 0xf6f1e4],
    [1.86, 0.06, 1.25, 0, 0.55, 0.33, 0xe8c4c8],
    [0.65, 0.14, 0.32, 0, 0.6, -0.68, 0xffffff],
    [0.3, 2.0, 0.3, 0, 1.0, 0, 0xf6f1e4, { transparente: 0.55 }]
  ], colores: { grupos: [[0], [2], [4]], paleta: [[0xf2efe9, 0xe8c4c8, 0xf6f1e4], [0x6b4a33, 0x2e5a4e, 0xe6dccb], [0x2a2a2e, 0x6a2a3a, 0xd9c9b0], [0xd9c29a, 0x9cc8ec, 0xffffff]] }},

  { id: 'cama-nordica', como: 'cama', estilo: 'nordico', categoria: 'muebles', nombre: 'Cama nórdica', precio: 380, ancho: 3, fondo: 4, piezas: [
    [1.4, 0.25, 1.95, 0, 0.18, 0, 0xd9c29a],
    [1.3, 0.2, 1.8, 0, 0.38, 0.05, 0xf6f1e4],
    [1.4, 0.9, 0.08, 0, 0.5, -0.95, 0xd9c29a],
    [1.32, 0.05, 1.15, 0, 0.5, 0.38, 0x8fa8a0],
    [0.5, 0.12, 0.3, 0, 0.55, -0.7, 0xf2efe9]
  ], colores: { grupos: [[0, 2], [3]], paleta: [[0xd9c29a, 0x8fa8a0], [0xf2efe9, 0xd9b8c4], [0x8a5a3c, 0xe6dccb], [0x2a2a2a, 0x5a7ab8]] }},

  { id: 'cama-capitone', como: 'cama-doble', estilo: 'moderno', categoria: 'muebles', nombre: 'Cama tapizada capitoné', precio: 690, nivel: 2, ancho: 4, fondo: 4, piezas: [
    [1.95, 0.3, 2.0, 0, 0.2, 0, 0x8a8f95],
    [1.8, 0.22, 1.85, 0, 0.42, 0.05, 0xf6f1e4],
    [2.0, 1.2, 0.15, 0, 0.6, -0.96, 0x8a8f95],
    [1.86, 0.06, 1.25, 0, 0.55, 0.33, 0xf2efe9],
    [0.65, 0.14, 0.32, 0, 0.6, -0.68, 0xd9d2c5]
  ], colores: { grupos: [[0, 2], [3]], paleta: [[0x8a8f95, 0xf2efe9], [0x2e3e60, 0xf2efe9], [0xc9b49a, 0xf6f1e4], [0x6a8a7a, 0xe6dccb], [0xd9a8b0, 0xffffff]] }},

  { id: 'litera', como: 'cama', estilo: 'rustico', categoria: 'muebles', nombre: 'Litera', precio: 540, nivel: 2, ancho: 3, fondo: 4, piezas: [
    [1.2, 1.8, 2.0, 0, 0.9, 0, 0xa87a50],
    [1.1, 0.15, 1.9, 0, 0.3, 0, 0xf6f1e4],
    [1.1, 0.15, 1.9, 0, 1.3, 0, 0xf6f1e4],
    [1.12, 0.05, 1.3, 0, 0.4, 0.25, 0x5a7ab8],
    [1.12, 0.05, 1.3, 0, 1.4, 0.25, 0xe05a4a]
  ], colores: { grupos: [[0], [3], [4]], paleta: [[0xa87a50, 0x5a7ab8, 0xe05a4a], [0xf2efe9, 0x8fbfa0, 0xf2d06b], [0x5a3d2a, 0x2e3e60, 0xb84a4a], [0x9cc8ec, 0xf2efe9, 0xe8a0a8]] }},

  { id: 'mesita-retro', como: 'mesita', estilo: 'retro', categoria: 'muebles', nombre: 'Mesita retro', precio: 90, ancho: 1, fondo: 1, soporte: 0.5, piezas: [
    [0.44, 0.24, 0.38, 0, 0.38, 0, 0x9a6a40],
    [0.4, 0.1, 0.02, 0, 0.42, 0.19, 0xe0b04a],
    [0.02, 0.26, 0.02, 0, 0.13, 0, 0x5a3d2a]
  ], colores: { grupos: [[0], [1]], paleta: [[0x9a6a40, 0xe0b04a], [0x9a6a40, 0x5a8a7a], [0xf2efe9, 0xe07a5a], [0x5a3d2a, 0x8fbfe0]] }},

  { id: 'mesita-rustica', como: 'mesita', estilo: 'rustico', categoria: 'muebles', nombre: 'Mesita de tronco', precio: 70, ancho: 1, fondo: 1, soporte: 0.5, piezas: [
    [0.4, 0.48, 0.4, 0, 0.24, 0, 0x8a5a3c, 'cil'],
    [0.4, 0.02, 0.4, 0, 0.485, 0, 0xd9b48a, 'cil']
  ], colores: { grupos: [[0]], paleta: [[0x8a5a3c], [0x6b4a33], [0xa87a50]] }},

  { id: 'armario-clasico', estilo: 'clasico', categoria: 'muebles', nombre: 'Armario ropero', precio: 520, ancho: 2, fondo: 1, piezas: [
    [0.98, 1.9, 0.5, 0, 0.95, 0, 0x6b4a33],
    [0.46, 1.5, 0.02, 0, 1.0, 0.25, 0x6b4a33],
    [0.3, 1.1, 0.01, 0, 1.05, 0.26, 0xcfe0e8, { metal: 0.6, rugosidad: 0.08 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0x6b4a33], [0xf2efe9], [0x8a5a3c], [0x6a8a7a], [0x2e3e60]] }},

  { id: 'armario-moderno', estilo: 'moderno', categoria: 'muebles', nombre: 'Armario de puertas correderas', precio: 640, nivel: 2, ancho: 3, fondo: 1, piezas: [
    [1.46, 2.0, 0.55, 0, 1.0, 0, 0xf2f2f2, { rugosidad: 0.35 }],
    [0.73, 1.9, 0.02, 0, 1.0, 0.28, 0xf2f2f2, { rugosidad: 0.35 }],
    [0.73, 1.9, 0.02, 0, 1.0, 0.29, 0xcfe0e8, { metal: 0.6, rugosidad: 0.08 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0xf2f2f2], [0x2a2a2e], [0xd9c29a], [0x8a8f95], [0x6a8a7a]] }},

  { id: 'tocador', estilo: 'clasico', categoria: 'muebles', nombre: 'Tocador con espejo', precio: 420, nivel: 2, ancho: 2, fondo: 1, soporte: 0.76, piezas: [
    [0.96, 0.75, 0.44, 0, 0.38, -0.02, 0xf2efe9],
    [0.6, 0.8, 0.04, 0, 1.2, -0.2, 0xd9b45a, { metal: 0.7, rugosidad: 0.3 }],
    [0.5, 0.7, 0.01, 0, 1.2, -0.18, 0xcfe0e8, { metal: 0.6, rugosidad: 0.08 }],
    [0.34, 0.45, 0.34, 0, 0.22, 0.4, 0xe8c4c8]
  ], colores: { grupos: [[0], [3]], paleta: [[0xf2efe9, 0xe8c4c8], [0x6b4a33, 0x2e5a4e], [0x2a2a2e, 0xd9c9b0], [0xe8c4c8, 0xf2efe9]] }},

  { id: 'comoda-retro', como: 'comoda', estilo: 'retro', categoria: 'muebles', nombre: 'Cómoda retro', precio: 300, ancho: 2, fondo: 1, soporte: 0.8, piezas: [
    [0.96, 0.6, 0.44, 0, 0.5, 0, 0x9a6a40],
    [0.44, 0.17, 0.02, 0, 0.5, 0.22, 0xe0b04a],
    [0.44, 0.17, 0.02, 0, 0.5, 0.22, 0x5a8a7a],
    [0.04, 0.2, 0.04, 0, 0.1, 0, 0x5a3d2a]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0x9a6a40, 0xe0b04a, 0x5a8a7a], [0xf2efe9, 0xe07a5a, 0x5a7ab8], [0x5a3d2a, 0xf2efe9, 0xf2efe9], [0x6a8a7a, 0xf2d06b, 0xe8a0a8]] }},

  { id: 'biombo', estilo: 'japones', categoria: 'deco', nombre: 'Biombo japonés', precio: 180, ancho: 2, fondo: 1, piezas: [
    [1.0, 1.6, 0.04, 0, 0.8, 0, 0x3a2a20],
    [0.95, 1.45, 0.02, 0, 0.82, 0, 0xf6f1e4, { transparente: 0.85 }],
    [0.2, 0.2, 0.01, 0, 1.2, 0.02, 0xe07a8a]
  ], colores: { grupos: [[0], [2]], paleta: [[0x3a2a20, 0xe07a8a], [0xc9a66b, 0x5a8a4a], [0x8a2a2a, 0xf2d06b], [0x2a2a2a, 0x5a7ab8]] }},

  { id: 'burro-ropa', estilo: 'industrial', categoria: 'muebles', nombre: 'Burro de ropa', precio: 150, ancho: 2, fondo: 1, piezas: [
    [0.9, 1.6, 0.4, 0, 0.8, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.35 }],
    [0.9, 0.03, 0.35, 0, 0.15, 0, 0xa87a50],
    [0.2, 0.7, 0.05, 0, 1.0, 0, 0xe0b04a],
    [0.2, 0.6, 0.05, 0, 1.0, 0, 0x5a7ab8],
    [0.2, 0.8, 0.05, 0, 1.0, 0, 0xe8a0a8]
  ], colores: { grupos: [[0]], paleta: [[0x2a2a2a], [0xd9b45a], [0xf2efe9], [0xcfd6dc]] }},

  { id: 'espejo-arco', como: 'espejo', estilo: 'boho', categoria: 'deco', nombre: 'Espejo de arco', precio: 160, ancho: 1, fondo: 1, piezas: [
    [0.5, 1.6, 0.05, 0, 0.8, -0.05, 0xc9a66b],
    [0.42, 1.5, 0.01, 0, 0.8, -0.02, 0xcfe0e8, { metal: 0.6, rugosidad: 0.08 }]
  ], colores: { grupos: [[0]], paleta: [[0xc9a66b], [0xd9b45a], [0x2a2a2a], [0xf2efe9]] }},

  { id: 'ducha', como: 'banera', estilo: 'moderno', categoria: 'muebles', nombre: 'Ducha con mampara', precio: 620, nivel: 2, ancho: 2, fondo: 2, piezas: [
    [0.9, 0.08, 0.9, 0, 0.04, 0, 0xf2f2f2, { rugosidad: 0.3 }],
    [0.9, 2.0, 0.9, 0, 1.0, 0, 0xcfe8f0, { transparente: 0.25, rugosidad: 0.05 }],
    [0.9, 2.0, 0.05, 0, 1.0, -0.43, 0xe6e3de],
    [0.2, 0.02, 0.2, 0, 1.9, -0.25, 0xcfd6dc, { metal: 0.85, rugosidad: 0.2 }]
  ], colores: { grupos: [[2]], paleta: [[0xe6e3de], [0x8fb8c8], [0x2a2a2e], [0xd9c29a], [0x8fa890]] }},

  { id: 'banera-moderna', como: 'banera', estilo: 'moderno', categoria: 'muebles', nombre: 'Bañera exenta', precio: 880, nivel: 3, ancho: 2, fondo: 4, piezas: [
    [0.85, 0.55, 1.7, 0, 0.28, 0, 0xf6f6f6, { rugosidad: 0.2 }],
    [0.7, 0.02, 1.5, 0, 0.45, 0, 0x8fd0e8, { transparente: 0.7, rugosidad: 0.05 }],
    [0.03, 0.9, 0.03, 0, 0.45, -0.95, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0]], paleta: [[0xf6f6f6], [0x2a2a2e], [0xd9c9b0], [0x6a8a7a]] }},

  { id: 'ofuro', como: 'banera', estilo: 'japones', categoria: 'muebles', nombre: 'Bañera japonesa de madera', precio: 760, nivel: 3, ancho: 2, fondo: 2, piezas: [
    [0.9, 0.6, 0.9, 0, 0.3, 0, 0xd9b48a],
    [0.8, 0.02, 0.8, 0, 0.5, 0, 0x8fd0e8, { transparente: 0.7, rugosidad: 0.05 }],
    [0.92, 0.05, 0.05, 0, 0.2, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.35 }]
  ], colores: { grupos: [[0]], paleta: [[0xd9b48a], [0xa87a50], [0xe6dccb]] }},

  { id: 'lavabo-pedestal', como: 'lavabo', estilo: 'clasico', categoria: 'muebles', nombre: 'Lavabo de pie', precio: 260, ancho: 1, fondo: 1, soporte: 0.86, piezas: [
    [0.2, 0.8, 0.2, 0, 0.4, 0, 0xf6f6f6, { rugosidad: 0.2 }],
    [0.48, 0.15, 0.4, 0, 0.8, 0, 0xf6f6f6, { rugosidad: 0.2 }],
    [0.03, 0.15, 0.03, 0, 0.92, -0.15, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }],
    [0.5, 0.5, 0.04, 0, 1.4, -0.22, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }],
    [0.44, 0.44, 0.01, 0, 1.4, -0.2, 0xcfe0e8, { metal: 0.6, rugosidad: 0.08 }]
  ], colores: { grupos: [[2, 3]], paleta: [[0xd9b45a], [0xcfd6dc], [0x2a2a2a]] }},

  { id: 'lavabo-doble', como: 'lavabo', estilo: 'moderno', categoria: 'muebles', nombre: 'Mueble de lavabo doble', precio: 580, nivel: 2, ancho: 3, fondo: 1, soporte: 0.88, piezas: [
    [1.4, 0.5, 0.46, 0, 0.55, 0, 0xd9c29a],
    [1.44, 0.04, 0.48, 0, 0.82, 0, 0xf4f2ee, { rugosidad: 0.2 }],
    [0.4, 0.12, 0.3, 0, 0.9, 0.02, 0xf6f6f6, { rugosidad: 0.2 }],
    [0.03, 0.2, 0.03, 0, 0.95, -0.17, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }],
    [1.3, 0.7, 0.03, 0, 1.45, -0.22, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }],
    [1.24, 0.64, 0.01, 0, 1.45, -0.2, 0xcfe0e8, { metal: 0.6, rugosidad: 0.08 }]
  ], colores: { grupos: [[0], [3, 4]], paleta: [[0xd9c29a, 0x2a2a2a], [0x2a2a2e, 0xd9b45a], [0x6a8a7a, 0x2a2a2a], [0xf2f2f2, 0xcfd6dc]] }},

  { id: 'inodoro-moderno', como: 'inodoro', estilo: 'moderno', categoria: 'muebles', nombre: 'Inodoro suspendido', precio: 260, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.34, 0.5, 0, 0.38, 0.03, 0xf6f6f6, { rugosidad: 0.2 }],
    [0.5, 1.1, 0.14, 0, 0.55, -0.18, 0xd9d2c5],
    [0.16, 0.1, 0.01, 0, 0.95, -0.105, 0xf2f2f2]
  ], colores: { grupos: [[1]], paleta: [[0xd9d2c5], [0x2a2a2e], [0x8fa890], [0xf2f2f2]] }},

  { id: 'estanteria-bano', estilo: 'boho', categoria: 'muebles', nombre: 'Estantería de bambú', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.45, 1.5, 0.32, 0, 0.75, 0, 0xc9a66b],
    [0.25, 0.08, 0.2, 0, 0.9, 0, 0xf2efe9],
    [0.25, 0.08, 0.2, 0, 0.6, 0, 0x8fc0b0],
    [0.15, 0.2, 0.15, 0, 1.4, 0, 0x6a9a5a]
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0xc9a66b, 0xf2efe9], [0x8a5a3c, 0xe8a0a8], [0xf2efe9, 0x8fbfe0], [0x2a2a2a, 0xf2d06b]] }}
];
