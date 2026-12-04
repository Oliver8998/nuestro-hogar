export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer' };

export const TANDA = [
  { id: 'sofa-chester', como: 'sofa', estilo: 'clasico', categoria: 'muebles', nombre: 'Sofá Chesterfield', precio: 420, ancho: 4, fondo: 2, piezas: [
    [1.9, 0.3, 0.85, 0, 0.24, 0.05, 0x7a3b2a, { rugosidad: 0.45 }],
    [2.0, 0.75, 0.9, 0, 0.42, 0, 0x7a3b2a, { rugosidad: 0.45 }],
    [1.6, 0.12, 0.62, 0, 0.45, 0.1, 0x8a4532, { rugosidad: 0.45 }],
    [0.06, 0.1, 0.06, 0, 0.05, 0, 0x3a2418]
  ], colores: { grupos: [[0, 1], [2]], paleta: [[0x7a3b2a, 0x8a4532], [0x2f5a45, 0x3a6a52], [0x6a2030, 0x7a2a3a], [0x24324e, 0x2e3e60], [0x2a2626, 0x3a3434]] }},

  { id: 'sofa-esquina', como: 'sofa', estilo: 'moderno', categoria: 'muebles', nombre: 'Sofá esquinero', precio: 520, ancho: 4, fondo: 3, piezas: [
    [2.0, 0.3, 1.5, 0, 0.2, 0, 0x9aa0a6],
    [2.0, 0.6, 0.2, 0, 0.45, -0.65, 0x9aa0a6],
    [0.2, 0.55, 0.85, -0.9, 0.3, -0.3, 0x9aa0a6],
    [1.8, 0.12, 0.6, 0, 0.45, -0.2, 0xb4b9be],
    [1.7, 0.4, 0.15, 0, 0.65, -0.5, 0xb4b9be],
    [0.04, 0.06, 0.04, 0, 0.03, 0, 0x2a2a2a]
  ], colores: { grupos: [[0, 1, 2], [3, 4]], paleta: [[0x9aa0a6, 0xb4b9be], [0x3e4a5c, 0x52607a], [0xc9b49a, 0xdccab2], [0x5a6e4e, 0x6e8460], [0xb86a4e, 0xcc8266]] }},

  { id: 'sofa-curvo', como: 'sofa', estilo: 'futurista', categoria: 'muebles', nombre: 'Sofá curvo futurista', precio: 640, nivel: 3, ancho: 4, fondo: 2, piezas: [
    [2.0, 0.8, 0.9, 0, 0.4, 0, 0xf2f2f4, { rugosidad: 0.2 }],
    [1.7, 0.12, 0.6, 0, 0.42, 0.1, 0x6fd3f0],
    [1.9, 0.02, 0.02, 0, 0.06, 0.4, 0x6fd3f0, { brillo: true }]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0xf2f2f4, 0x6fd3f0, 0x6fd3f0], [0x2a2a30, 0xe05aa8, 0xe05aa8], [0xf2f2f4, 0xf2a04a, 0xf2a04a], [0x2a2a30, 0x7ee05a, 0x7ee05a]] },
    encendible: { piezas: [2], luz: 0.15, intensidad: 0.8, colorLuz: 0x6fd3f0, inicial: true } },

  { id: 'sofa-rustico', como: 'sofa', estilo: 'rustico', categoria: 'muebles', nombre: 'Sofá rústico de madera', precio: 360, ancho: 4, fondo: 2, piezas: [
    [2.0, 0.8, 0.9, 0, 0.4, 0, 0x8a5a3c],
    [1.7, 0.14, 0.65, 0, 0.42, 0.08, 0xe6dccb],
    [1.7, 0.4, 0.15, 0, 0.66, -0.25, 0xe6dccb],
    [0.3, 0.3, 0.12, 0, 0.65, 0, 0xb86a4e]
  ], colores: { grupos: [[0], [1, 2], [3]], paleta: [[0x8a5a3c, 0xe6dccb, 0xb86a4e], [0x5a3d2a, 0xc9b49a, 0x6a8a5a], [0xa87a50, 0xf2efe9, 0x5a7ab8], [0x6b4a33, 0x8a9a7a, 0xe0b04a]] }},

  { id: 'futon', como: 'cama', estilo: 'japones', categoria: 'muebles', nombre: 'Futón japonés', precio: 260, ancho: 4, fondo: 3, piezas: [
    [1.6, 0.12, 1.4, 0, 0.06, 0, 0xc9a66b],
    [1.4, 0.12, 1.3, 0, 0.18, 0, 0xf2efe9],
    [0.5, 0.1, 0.3, 0, 0.29, -0.45, 0x5a7ab8]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0xc9a66b, 0xf2efe9, 0x5a7ab8], [0x6b4a33, 0xe6dccb, 0xb84a4a], [0xd9c29a, 0x8a9a7a, 0xf2efe9], [0x3a2a20, 0x2e3e60, 0xe0b04a]] }},

  { id: 'sillon-relax', como: 'butaca', estilo: 'moderno', categoria: 'muebles', nombre: 'Sillón reclinable', precio: 340, ancho: 2, fondo: 3, piezas: [
    [0.7, 0.3, 0.7, 0, 0.3, 0, 0x5a4a40],
    [0.7, 0.7, 0.2, 0, 0.65, -0.35, 0x5a4a40],
    [0.12, 0.4, 0.7, 0, 0.45, 0, 0x5a4a40],
    [0.55, 0.12, 0.45, 0, 0.32, 0.55, 0x5a4a40],
    [0.5, 0.05, 0.5, 0, 0.03, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0, 1, 2, 3]], paleta: [[0x5a4a40], [0x8a8f95], [0x2e3e60], [0xb86a4e], [0x2a2626]] }},

  { id: 'sillon-mimbre', como: 'butaca', estilo: 'boho', categoria: 'muebles', nombre: 'Sillón pavo real de mimbre', precio: 290, ancho: 2, fondo: 2, piezas: [
    [1.1, 1.3, 0.3, 0, 0.9, -0.2, 0xc9a66b],
    [0.6, 0.4, 0.6, 0, 0.2, 0.05, 0xc9a66b],
    [0.55, 0.1, 0.5, 0, 0.45, 0.08, 0xf2efe9]
  ], colores: { grupos: [[2]], paleta: [[0xf2efe9], [0xe8a0a8], [0x8fbfe0], [0xf2d06b], [0x8a9a7a]] }},

  { id: 'silla-gamer', como: 'silla', estilo: 'gamer', categoria: 'muebles', nombre: 'Silla gamer', precio: 230, ancho: 1, fondo: 1, piezas: [
    [0.5, 0.1, 0.5, 0, 0.48, 0, 0x2a2a30],
    [0.5, 0.8, 0.12, 0, 0.95, -0.22, 0x2a2a30],
    [0.1, 0.8, 0.13, 0, 0.95, -0.22, 0xe05050],
    [0.6, 0.05, 0.6, 0, 0.08, 0, 0x3a3a3a, { metal: 0.6, rugosidad: 0.3 }],
    [0.06, 0.06, 0.06, 0, 0.03, 0, 0x111111]
  ], colores: { grupos: [[0, 1], [2]], paleta: [[0x2a2a30, 0xe05050], [0x2a2a30, 0x4fa0f0], [0xf2f2f4, 0xe05aa8], [0x2a2a30, 0x7ee05a], [0x2a2a30, 0xf2d06b]] }},

  { id: 'puf-pera', como: 'puff', estilo: 'moderno', categoria: 'deco', nombre: 'Puf pera', precio: 70, ancho: 1, fondo: 1, soporte: 0.35, piezas: [
    [0.6, 0.6, 0.6, 0, 0.3, 0, 0xe0905a]
  ], colores: { grupos: [[0]], paleta: [[0xe0905a], [0x5a7ab8], [0x8a9a7a], [0xe8a0a8], [0x4a4a52]] }},

  { id: 'banco-rustico', estilo: 'rustico', categoria: 'muebles', nombre: 'Banco rústico', precio: 120, ancho: 3, fondo: 1, soporte: 0.47, piezas: [
    [1.3, 0.07, 0.38, 0, 0.42, 0, 0x8a5a3c],
    [0.08, 0.4, 0.3, 0, 0.2, 0, 0x6b4a33],
    [1.1, 0.05, 0.32, 0, 0.47, 0, 0xb84a4a]
  ], colores: { grupos: [[0, 1], [2]], paleta: [[0x8a5a3c, 0xb84a4a], [0x5a3d2a, 0xe6dccb], [0xa87a50, 0x5a7ab8], [0x6b4a33, 0x6a8a5a]] }},

  { id: 'mesa-rustica', como: 'mesa', estilo: 'rustico', categoria: 'muebles', nombre: 'Mesa de comedor rústica', precio: 380, ancho: 4, fondo: 2, soporte: 0.8, piezas: [
    [1.9, 0.07, 0.9, 0, 0.77, 0, 0x8a5a3c],
    [0.1, 0.73, 0.7, 0, 0.37, 0, 0x6b4a33]
  ], colores: { grupos: [[0, 1]], paleta: [[0x8a5a3c], [0x5a3d2a], [0xa87a50], [0xc9a66b]] }},

  { id: 'mesa-cristal', como: 'mesa-centro', estilo: 'moderno', categoria: 'muebles', nombre: 'Mesa de centro de cristal', precio: 210, ancho: 2, fondo: 1, soporte: 0.42, piezas: [
    [0.95, 0.02, 0.5, 0, 0.41, 0, 0xcfe8f0, { transparente: 0.35, rugosidad: 0.05 }],
    [0.95, 0.4, 0.5, 0, 0.2, 0, 0xd9b45a, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[1]], paleta: [[0xd9b45a], [0x2a2a2a], [0xcfd6dc], [0xc98a6a]] }},

  { id: 'mesa-futurista', como: 'mesa-centro', estilo: 'futurista', categoria: 'muebles', nombre: 'Mesa de centro futurista', precio: 300, nivel: 3, ancho: 2, fondo: 1, soporte: 0.4, piezas: [
    [0.9, 0.3, 0.45, 0, 0.2, 0, 0xf2f2f4, { rugosidad: 0.2 }],
    [0.9, 0.02, 0.45, 0, 0.05, 0, 0x6fd3f0, { brillo: true }],
    [0.95, 0.04, 0.5, 0, 0.38, 0, 0x2a2a30, { rugosidad: 0.15 }]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0xf2f2f4, 0x6fd3f0, 0x2a2a30], [0x2a2a30, 0xe05aa8, 0xf2f2f4], [0xf2f2f4, 0x7ee05a, 0xf2f2f4]] },
    encendible: { piezas: [1], luz: 0.1, intensidad: 0.6, colorLuz: 0x6fd3f0, inicial: true } },

  { id: 'estanteria-escalera', estilo: 'nordico', categoria: 'muebles', nombre: 'Estantería escalera', precio: 160, ancho: 2, fondo: 1, piezas: [
    [0.7, 1.8, 0.4, 0, 0.9, 0, 0xd9c29a],
    [0.65, 0.03, 0.35, 0, 0.6, 0, 0xd9c29a],
    [0.15, 0.2, 0.15, 0, 1.0, 0, 0x8fbfa0]
  ], colores: { grupos: [[0, 1]], paleta: [[0xd9c29a], [0xf2efe9], [0x2a2a2a], [0x8a5a3c]] }},

  { id: 'aparador-retro', estilo: 'retro', categoria: 'muebles', nombre: 'Aparador retro', precio: 330, ancho: 3, fondo: 1, soporte: 0.72, piezas: [
    [1.4, 0.5, 0.42, 0, 0.45, 0, 0x9a6a40],
    [0.4, 0.4, 0.02, 0, 0.45, 0.21, 0xe0b04a],
    [0.02, 0.22, 0.02, 0, 0.11, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0x9a6a40, 0xe0b04a], [0x9a6a40, 0x5a8a7a], [0xf2efe9, 0xe07a5a], [0x5a3d2a, 0x8fbfe0]] }},

  { id: 'cama-futurista', como: 'cama-doble', estilo: 'futurista', categoria: 'muebles', nombre: 'Cama flotante con luces', precio: 780, nivel: 3, ancho: 4, fondo: 4, piezas: [
    [1.9, 0.25, 2.0, 0, 0.25, 0, 0xf2f2f4, { rugosidad: 0.2 }],
    [1.8, 0.2, 1.85, 0, 0.45, 0.05, 0xf6f6f8],
    [2.0, 0.8, 0.12, 0, 0.6, -0.96, 0xf2f2f4, { rugosidad: 0.2 }],
    [1.84, 0.05, 1.2, 0, 0.56, 0.35, 0x4a5a8a],
    [0.6, 0.12, 0.3, 0, 0.6, -0.7, 0xffffff],
    [1.8, 0.02, 1.9, 0, 0.1, 0, 0x6fd3f0, { brillo: true }]
  ], colores: { grupos: [[0, 2], [3], [5]], paleta: [[0xf2f2f4, 0x4a5a8a, 0x6fd3f0], [0x2a2a30, 0x8a4ab8, 0xe05aa8], [0xf2f2f4, 0xd9d9d9, 0xf2a04a], [0x2a2a30, 0x2e5a4e, 0x7ee05a]] },
    encendible: { piezas: [5], luz: 0.15, intensidad: 1.0, colorLuz: 0x6fd3f0, inicial: true } },

  { id: 'cama-rustica', como: 'cama-doble', estilo: 'rustico', categoria: 'muebles', nombre: 'Cama rústica de troncos', precio: 560, ancho: 4, fondo: 4, piezas: [
    [1.95, 0.3, 2.0, 0, 0.2, 0, 0x8a5a3c],
    [1.8, 0.22, 1.85, 0, 0.42, 0.05, 0xf6f1e4],
    [1.84, 0.06, 1.25, 0, 0.55, 0.33, 0xb84a4a],
    [0.65, 0.14, 0.32, 0, 0.6, -0.68, 0xf2efe9]
  ], colores: { grupos: [[2]], paleta: [[0xb84a4a], [0x2e5a4e], [0x2e3e60], [0xc9a66b], [0x6a4a6a]] }},

  { id: 'lampara-anillo', estilo: 'futurista', categoria: 'deco', nombre: 'Lámpara de anillo LED', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.05, 0.3, 0, 0.025, 0, 0x2a2a30],
    [0.5, 0.5, 0.05, 0, 1.1, 0, 0xf2f2f4, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0xf2f2f4], [0x6fd3f0], [0xe05aa8], [0xf2a04a], [0x7ee05a]] },
    encendible: { piezas: [1], luz: 1.1, intensidad: 1.4, inicial: true } },

  { id: 'estufa-lena', estilo: 'rustico', categoria: 'muebles', nombre: 'Estufa de leña', precio: 480, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.5, 0.6, 0.45, 0, 0.35, 0, 0x2a2626, { metal: 0.5, rugosidad: 0.5 }],
    [0.3, 0.22, 0.02, 0, 0.38, 0.23, 0xffa040, { brillo: true }],
    [0.14, 1.2, 0.14, 0, 1.3, -0.05, 0x2a2626, { metal: 0.5, rugosidad: 0.5 }],
    [0.4, 0.15, 0.2, 0, 0.08, 0, 0x8a5a3c]
  ], colores: { grupos: [[0, 2]], paleta: [[0x2a2626], [0x6a2a2a], [0x2e3e4e], [0xd9d2c5]] },
    encendible: { piezas: [1], luz: 0.4, intensidad: 2.5, colorLuz: 0xff8a3a, inicial: false } },

  { id: 'mueble-tv', estilo: 'nordico', categoria: 'muebles', nombre: 'Mueble de TV nórdico', precio: 240, ancho: 3, fondo: 1, soporte: 0.5, piezas: [
    [1.4, 0.32, 0.4, 0, 0.32, 0, 0xf2efe9],
    [0.42, 0.26, 0.02, 0, 0.32, 0.2, 0xd9c29a],
    [0.04, 0.16, 0.04, 0, 0.08, 0, 0xd9c29a]
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0xf2efe9, 0xd9c29a], [0x2a2a2a, 0xc9a66b], [0x8fa8a0, 0xd9c29a], [0xd9c29a, 0xf2efe9]] }}
];
