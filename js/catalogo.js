import { encarecer, caro } from './balance.js';
const PI = Math.PI;

export const PRECIO_RAREZA = { raro: 150, epico: 350, legendario: 700 };

export const RAREZAS = {
  comun: { nombre: 'Común', color: '#9aa5b1' },
  raro: { nombre: 'Raro', color: '#4f8fe0' },
  epico: { nombre: 'Épico', color: '#a35ee0' },
  legendario: { nombre: 'Legendario', color: '#f0a020' }
};

export const CATALOGO = [
  { id: 'colchon', categoria: 'muebles', nombre: 'Colchón viejo', precio: 0, enTienda: false, ancho: 2, fondo: 4, piezas: [
    [1, 0.18, 2, 0, 0.09, 0, 0xcfc6b0],
    [0.7, 0.08, 0.35, 0, 0.22, -0.7, 0xeeeeee]
  ]},

  { id: 'silla', categoria: 'muebles', nombre: 'Silla', precio: 60, ancho: 1, fondo: 1, piezas: [
    [0.42, 0.05, 0.42, 0, 0.45, 0, 0xa8794f],
    [0.42, 0.45, 0.05, 0, 0.7, -0.19, 0xa8794f],
    [0.04, 0.45, 0.04, -0.18, 0.225, -0.18, 0x7a5535],
    [0.04, 0.45, 0.04, 0.18, 0.225, -0.18, 0x7a5535],
    [0.04, 0.45, 0.04, -0.18, 0.225, 0.18, 0x7a5535],
    [0.04, 0.45, 0.04, 0.18, 0.225, 0.18, 0x7a5535]
  ], colores: { grupos: [[0, 1], [2, 3, 4, 5]], paleta: [
    [0xa8794f, 0x7a5535], [0xf2efe9, 0xd8d2c8], [0x3d3d3d, 0x262626], [0x7fa3c6, 0x5d7fa1], [0xe58f9e, 0xc96f7e]
  ]}},

  { id: 'mesita', categoria: 'muebles', nombre: 'Mesita de noche', precio: 50, ancho: 1, fondo: 1, soporte: 0.5, piezas: [
    [0.44, 0.46, 0.4, 0, 0.23, 0, 0xb98a5e],
    [0.46, 0.04, 0.42, 0, 0.48, 0, 0xa07450],
    [0.34, 0.14, 0.02, 0, 0.32, 0.205, 0xc99b6e],
    [0.05, 0.05, 0.05, 0, 0.32, 0.22, 0xe0c878, 'esfera']
  ], colores: { grupos: [[0, 2], [1]], paleta: [
    [0xb98a5e, 0xa07450], [0xf2efe9, 0xd9b98c], [0x9bb8d9, 0xf2efe9], [0xf4b3be, 0xf2efe9]
  ]}},

  { id: 'mesa', categoria: 'muebles', nombre: 'Mesa', precio: 100, ancho: 2, fondo: 2, soporte: 0.755, piezas: [
    [0.95, 0.05, 0.95, 0, 0.73, 0, 0xa8794f],
    [0.06, 0.7, 0.06, -0.42, 0.35, -0.42, 0x7a5535],
    [0.06, 0.7, 0.06, 0.42, 0.35, -0.42, 0x7a5535],
    [0.06, 0.7, 0.06, -0.42, 0.35, 0.42, 0x7a5535],
    [0.06, 0.7, 0.06, 0.42, 0.35, 0.42, 0x7a5535]
  ], colores: { grupos: [[0], [1, 2, 3, 4]], paleta: [
    [0xa8794f, 0x7a5535], [0xf2efe9, 0xd8d2c8], [0x3d3d3d, 0x262626], [0xd9b98c, 0xb8976b]
  ]}},

  { id: 'escritorio', categoria: 'muebles', nombre: 'Escritorio', precio: 140, ancho: 2, fondo: 1, soporte: 0.75, piezas: [
    [0.98, 0.04, 0.48, 0, 0.73, 0, 0xd9b98c],
    [0.3, 0.22, 0.44, 0.3, 0.6, 0, 0xd9b98c],
    [0.04, 0.71, 0.04, -0.45, 0.355, -0.2, 0x3d3d3d],
    [0.04, 0.71, 0.04, -0.45, 0.355, 0.2, 0x3d3d3d],
    [0.04, 0.71, 0.04, 0.45, 0.355, -0.2, 0x3d3d3d],
    [0.04, 0.71, 0.04, 0.45, 0.355, 0.2, 0x3d3d3d],
    [0.12, 0.03, 0.02, 0.3, 0.6, 0.225, 0x3d3d3d]
  ], colores: { grupos: [[0, 1]], paleta: [[0xd9b98c], [0xf2efe9], [0x8b5a3c], [0x9bb8d9]] }},

  { id: 'comoda', categoria: 'muebles', nombre: 'Cómoda', precio: 150, ancho: 2, fondo: 1, soporte: 0.8, piezas: [
    [0.96, 0.76, 0.44, 0, 0.38, 0, 0xe8dccb],
    [0.98, 0.04, 0.46, 0, 0.78, 0, 0xc9a57a],
    [0.88, 0.2, 0.02, 0, 0.15, 0.225, 0xf2e9dc],
    [0.88, 0.2, 0.02, 0, 0.38, 0.225, 0xf2e9dc],
    [0.88, 0.2, 0.02, 0, 0.61, 0.225, 0xf2e9dc],
    [0.05, 0.05, 0.05, 0, 0.15, 0.24, 0xc9a57a, 'esfera'],
    [0.05, 0.05, 0.05, 0, 0.38, 0.24, 0xc9a57a, 'esfera'],
    [0.05, 0.05, 0.05, 0, 0.61, 0.24, 0xc9a57a, 'esfera']
  ], colores: { grupos: [[0], [2, 3, 4]], paleta: [
    [0xe8dccb, 0xf2e9dc], [0x9bb8d9, 0xb5cce4], [0xa8d8c8, 0xc2e6da], [0xf4b3be, 0xf8ccd3], [0x6d4c3d, 0x8a6550]
  ]}},

  { id: 'estanteria', categoria: 'muebles', nombre: 'Estantería', precio: 130, ancho: 2, fondo: 1, soporte: 1.6, piezas: [
    [0.04, 1.6, 0.35, -0.48, 0.8, 0, 0x9c6b45],
    [0.04, 1.6, 0.35, 0.48, 0.8, 0, 0x9c6b45],
    [0.92, 0.03, 0.35, 0, 0.05, 0, 0x9c6b45],
    [0.92, 0.03, 0.35, 0, 0.55, 0, 0x9c6b45],
    [0.92, 0.03, 0.35, 0, 1.05, 0, 0x9c6b45],
    [0.96, 0.03, 0.35, 0, 1.585, 0, 0x9c6b45],
    [0.1, 0.25, 0.25, -0.3, 0.2, 0, 0xc0504d],
    [0.08, 0.22, 0.25, -0.18, 0.19, 0, 0x4f81bd],
    [0.3, 0.2, 0.25, 0.2, 0.68, 0, 0x9bbb59],
    [0.07, 0.24, 0.24, 0.25, 1.19, 0, 0xe0c878]
  ], colores: { grupos: [[0, 1, 2, 3, 4, 5]], paleta: [[0x9c6b45], [0xf2efe9], [0x3d3d3d], [0xd9b98c]] }},

  { id: 'tele', categoria: 'muebles', nombre: 'Tele', precio: 230, ancho: 2, fondo: 1, piezas: [
    [0.95, 0.45, 0.4, 0, 0.225, 0, 0x6d4c3d],
    [0.2, 0.05, 0.15, 0, 0.475, -0.05, 0x333333],
    [0.85, 0.5, 0.05, 0, 0.75, -0.05, 0x222222]
  ], encendible: { piezas: [2], brillo: 0x6fa8dc, inicial: false },
  colores: { grupos: [[0]], paleta: [[0x6d4c3d], [0xf2efe9], [0x3d3d3d], [0xd9b98c]] }},

  { id: 'nevera', categoria: 'muebles', nombre: 'Nevera', precio: 250, ancho: 2, fondo: 2, soporte: 1.8, piezas: [
    [0.85, 1.8, 0.75, 0, 0.9, 0, 0xf2f2f2],
    [0.86, 0.02, 0.76, 0, 1.2, 0, 0xdddddd],
    [0.04, 0.4, 0.04, 0.33, 1.45, 0.39, 0x999999]
  ], colores: { grupos: [[0]], paleta: [[0xf2f2f2], [0xa8d8c8], [0xf2b8c6], [0x3d3d3d], [0xf2d06b]] }},

  { id: 'cocina', categoria: 'muebles', nombre: 'Cocina con horno', precio: 320, ancho: 2, fondo: 1, soporte: 0.91, cocina: true, piezas: [
    [0.96, 0.86, 0.48, 0, 0.43, 0, 0xf2efe9],
    [1.0, 0.05, 0.5, 0, 0.885, 0, 0x4a4a4a, { rugosidad: 0.4 }],
    [0.46, 0.34, 0.02, -0.22, 0.4, 0.245, 0x2b2b2b, { rugosidad: 0.2 }],
    [0.4, 0.025, 0.025, -0.22, 0.62, 0.265, 0xbfc5ca, 'cil', { rz: PI / 2, metal: 0.6, rugosidad: 0.3 }],
    [0.15, 0.02, 0.15, -0.34, 0.915, -0.08, 0x1e1e1e, 'cil'],
    [0.15, 0.02, 0.15, -0.1, 0.915, -0.08, 0x1e1e1e, 'cil'],
    [0.34, 0.03, 0.3, 0.26, 0.905, 0.02, 0xc8ced3, { metal: 0.6, rugosidad: 0.3 }],
    [0.03, 0.22, 0.03, 0.26, 1.0, -0.17, 0xbfc5ca, 'cil', { metal: 0.6, rugosidad: 0.3 }],
    [0.42, 0.06, 0.02, -0.22, 0.74, 0.245, 0x3d3d3d],
    [0.4, 0.62, 0.02, 0.26, 0.42, 0.245, 0xe6dfd2]
  ], colores: { grupos: [[0, 9]], paleta: [[0xf2efe9, 0xe6dfd2], [0xa8d8c8, 0x92c4b3], [0xf4b3be, 0xe39daa], [0xb98a5e, 0xa07450], [0x3d3d3d, 0x4f4f4f]] }},

  { id: 'lavadora', categoria: 'muebles', nombre: 'Lavadora', precio: 280, ancho: 1, fondo: 1, soporte: 0.85, lavadora: true, piezas: [
    [0.46, 0.84, 0.46, 0, 0.42, 0, 0xf4f4f4],
    [0.44, 0.1, 0.02, 0, 0.76, 0.235, 0xdfe4e8],
    [0.3, 0.04, 0.3, 0, 0.42, 0.24, 0xbfc5ca, 'cil', { rx: PI / 2, metal: 0.5, rugosidad: 0.3 }],
    [0.22, 0.03, 0.22, 0, 0.42, 0.252, 0x7fa3bf, 'cil', { rx: PI / 2, rugosidad: 0.1 }],
    [0.05, 0.03, 0.05, 0.14, 0.76, 0.25, 0x8a8f95, 'cil', { rx: PI / 2 }]
  ], colores: { grupos: [[0]], paleta: [[0xf4f4f4], [0xb8c6d1], [0xf4c6cf], [0x3d3d3d]] }},

  { id: 'chimenea', categoria: 'muebles', nombre: 'Chimenea', precio: 900, nivel: 3, ancho: 3, fondo: 1, soporte: 1.38, chimenea: true, piezas: [
    [1.4, 0.12, 0.48, 0, 0.06, 0, 0xa59c90],
    [0.3, 1.02, 0.4, -0.55, 0.63, -0.04, 0xd8cfc2],
    [0.3, 1.02, 0.4, 0.55, 0.63, -0.04, 0xd8cfc2],
    [1.4, 0.24, 0.42, 0, 1.22, -0.03, 0xd8cfc2],
    [1.55, 0.06, 0.48, 0, 1.36, 0, 0x8a6a4a],
    [0.8, 0.98, 0.04, 0, 0.6, -0.22, 0x2b2420],
    [0.5, 0.1, 0.1, 0, 0.17, -0.06, 0x6b4a30, 'cil', { rz: PI / 2 }],
    [0.44, 0.09, 0.09, 0, 0.25, -0.03, 0x7a5535, 'cil', { rz: PI / 2, ry: 0.35 }],
    [0.22, 0.42, 0.2, 0, 0.42, -0.05, 0xffa030, 'esfera'],
    [0.14, 0.28, 0.14, -0.11, 0.36, -0.01, 0xffd060, 'esfera']
  ], encendible: { piezas: [8, 9], luz: 0.5, colorLuz: 0xff8a3a, intensidad: 4, inicial: false },
  colores: { grupos: [[1, 2, 3]], paleta: [[0xd8cfc2], [0xb5654a], [0xf2efe9], [0x8a8f95]] }},

  { id: 'sofa', categoria: 'muebles', nombre: 'Sofá', precio: 280, ancho: 4, fondo: 2, piezas: [
    [1.9, 0.4, 0.85, 0, 0.2, 0.05, 0x6b8fb3],
    [1.9, 0.55, 0.2, 0, 0.55, -0.38, 0x5d7fa1],
    [0.18, 0.6, 0.85, -0.86, 0.3, 0.05, 0x5d7fa1],
    [0.18, 0.6, 0.85, 0.86, 0.3, 0.05, 0x5d7fa1],
    [0.8, 0.1, 0.6, -0.42, 0.45, 0.08, 0x7fa3c6],
    [0.8, 0.1, 0.6, 0.42, 0.45, 0.08, 0x7fa3c6]
  ], colores: { grupos: [[0], [1, 2, 3], [4, 5]], paleta: [
    [0x6b8fb3, 0x5d7fa1, 0x7fa3c6], [0x7a9e6b, 0x6a8c5c, 0x93b884], [0xd99aa5, 0xc78893, 0xe8b4bd],
    [0x8c8c8c, 0x7a7a7a, 0xa3a3a3], [0xd1a34a, 0xbb8f3d, 0xe2bb6a]
  ]}},

  { id: 'cama', categoria: 'muebles', nombre: 'Cama', precio: 380, ancho: 3, fondo: 4, piezas: [
    [1.4, 0.3, 1.95, 0, 0.15, 0, 0x8b5a3c],
    [1.3, 0.2, 1.8, 0, 0.4, 0.05, 0xf3efe6],
    [1.4, 0.9, 0.08, 0, 0.45, -0.95, 0x8b5a3c],
    [0.5, 0.1, 0.3, -0.3, 0.55, -0.7, 0xf0eae1],
    [0.5, 0.1, 0.3, 0.3, 0.55, -0.7, 0xf0eae1],
    [1.32, 0.04, 1.1, 0, 0.51, 0.4, 0xe58f9e]
  ], colores: { grupos: [[5]], paleta: [[0xe58f9e], [0x7fa3c6], [0x93b884], [0xf2d06b], [0xb39ddb], [0xf3efe6]] }},

  { id: 'caja', categoria: 'deco', nombre: 'Caja', precio: 10, ancho: 1, fondo: 1, soporte: 0.42, piezas: [
    [0.45, 0.4, 0.45, 0, 0.2, 0, 0xb8875a],
    [0.46, 0.03, 0.1, 0, 0.405, 0, 0xd9c27a]
  ]},

  { id: 'libros', categoria: 'deco', nombre: 'Pila de libros', precio: 20, ancho: 1, fondo: 1, soporte: 0.15, piezas: [
    [0.3, 0.05, 0.22, 0, 0.025, 0, 0xc0504d],
    [0.28, 0.05, 0.2, 0.01, 0.075, 0.01, 0x4f81bd, { ry: 0.2 }],
    [0.26, 0.05, 0.21, -0.01, 0.125, 0, 0x9bbb59, { ry: -0.15 }]
  ]},

  { id: 'cactus', categoria: 'deco', nombre: 'Cactus', precio: 20, ancho: 1, fondo: 1, piezas: [
    [0.16, 0.12, 0.16, 0, 0.06, 0, 0xc96f4a, 'cil'],
    [0.09, 0.24, 0.09, 0, 0.24, 0, 0x5a9e4b, 'cil'],
    [0.09, 0.09, 0.09, 0, 0.36, 0, 0x5a9e4b, 'esfera'],
    [0.05, 0.1, 0.05, 0.065, 0.26, 0, 0x5a9e4b, 'cil'],
    [0.05, 0.05, 0.05, 0.065, 0.31, 0, 0x5a9e4b, 'esfera'],
    [0.04, 0.04, 0.04, 0, 0.405, 0, 0xf28aa0, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0xc96f4a], [0xf2efe9], [0x7fa3c6], [0xf2d06b]] }},

  { id: 'jarron', categoria: 'deco', nombre: 'Jarrón con flores', precio: 30, ancho: 1, fondo: 1, piezas: [
    [0.16, 0.26, 0.16, 0, 0.13, 0, 0x7fa3c6, 'cil'],
    [0.02, 0.18, 0.02, 0, 0.33, 0, 0x5a9e4b, 'cil'],
    [0.1, 0.1, 0.1, 0, 0.44, 0, 0xf28aa0, 'esfera'],
    [0.08, 0.08, 0.08, 0.07, 0.4, 0.03, 0xf7e07a, 'esfera'],
    [0.08, 0.08, 0.08, -0.06, 0.41, -0.03, 0xb39ddb, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0x7fa3c6], [0xf2efe9], [0xe58f9e], [0xa8d8c8]] }},

  { id: 'radio', categoria: 'deco', nombre: 'Radio retro', precio: 45, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.18, 0.12, 0, 0.09, 0, 0xe58f9e],
    [0.1, 0.012, 0.1, -0.06, 0.09, 0.061, 0x3d3d3d, 'cil', { rx: PI / 2 }],
    [0.08, 0.05, 0.01, 0.07, 0.1, 0.061, 0xf2efe9],
    [0.012, 0.22, 0.012, 0.1, 0.27, 0, 0x999999, 'cil', { rz: -0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0xe58f9e], [0x7fa3c6], [0xa8d8c8], [0xf2d06b], [0x3d3d3d]] }},

  { id: 'lampara-mesa', categoria: 'deco', nombre: 'Lámpara de mesa', precio: 40, ancho: 1, fondo: 1, piezas: [
    [0.14, 0.03, 0.14, 0, 0.015, 0, 0x3d3d3d, 'cil'],
    [0.02, 0.22, 0.02, 0, 0.13, 0, 0x3d3d3d, 'cil'],
    [0.22, 0.16, 0.22, 0, 0.3, 0, 0xfff1c9, 'cil']
  ], encendible: { piezas: [2], luz: 0.3, intensidad: 1.5, inicial: true },
  colores: { grupos: [[2]], paleta: [[0xfff1c9], [0xffd1dc], [0xd1ecff], [0xd9f7d1]] }},

  { id: 'planta', categoria: 'deco', nombre: 'Planta', precio: 40, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.3, 0.3, 0, 0.15, 0, 0xc96f4a, 'cil'],
    [0.45, 0.5, 0.45, 0, 0.55, 0, 0x5a9e4b, 'esfera'],
    [0.3, 0.3, 0.3, 0.08, 0.8, 0.05, 0x6db35a, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0xc96f4a], [0xf2efe9], [0x3d3d3d], [0x7fa3c6], [0xe0c06a]] }},

  { id: 'puff', categoria: 'deco', nombre: 'Puf', precio: 50, ancho: 1, fondo: 1, soporte: 0.375, piezas: [
    [0.4, 0.34, 0.4, 0, 0.17, 0, 0xe8b4bd, 'cil'],
    [0.38, 0.035, 0.38, 0, 0.357, 0, 0xf2c9cf, 'cil']
  ], colores: { grupos: [[0], [1]], paleta: [
    [0xe8b4bd, 0xf2c9cf], [0x9bb8d9, 0xb5cce4], [0xf2d06b, 0xf7e2a0], [0x8c8c8c, 0xa8a8a8]
  ]}},

  { id: 'espejo', categoria: 'deco', nombre: 'Espejo de pie', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.34, 0.04, 0.26, 0, 0.02, 0, 0xd9b98c],
    [0.4, 1.4, 0.05, 0, 0.76, -0.05, 0xd9b98c],
    [0.32, 1.28, 0.01, 0, 0.76, -0.02, 0xdfeef5, { metal: 0.6, rugosidad: 0.1 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0xd9b98c], [0xf2efe9], [0x3d3d3d], [0xe0c06a]] }},

  { id: 'lampara', categoria: 'deco', nombre: 'Lámpara de pie', precio: 75, ancho: 1, fondo: 1, piezas: [
    [0.25, 0.04, 0.25, 0, 0.02, 0, 0x444444, 'cil'],
    [0.03, 1.3, 0.03, 0, 0.67, 0, 0x444444, 'cil'],
    [0.35, 0.3, 0.35, 0, 1.4, 0, 0xfff1c9, 'cil']
  ], encendible: { piezas: [2], luz: 1.35, inicial: true },
  colores: { grupos: [[2]], paleta: [[0xfff1c9], [0xffd1dc], [0xd1ecff], [0xd9f7d1], [0xffe08a]] }},

  { id: 'alfombra', categoria: 'deco', nombre: 'Alfombra', precio: 90, suelo: true, ancho: 4, fondo: 3, piezas: [
    [1.9, 0.02, 1.4, 0, 0.01, 0, 0xd9a5b3],
    [1.6, 0.025, 1.1, 0, 0.012, 0, 0xe8c2cc]
  ], colores: { grupos: [[0], [1]], paleta: [
    [0xd9a5b3, 0xe8c2cc], [0xa5c4d9, 0xc2d8e8], [0xb3d9a5, 0xcce8c2], [0xe0c48a, 0xf0dcaf], [0x8c8c8c, 0xb0b0b0]
  ]}},

  { id: 'pelota', categoria: 'mascotas', nombre: 'Pelota', precio: 25, ancho: 1, fondo: 1, paraMascota: true, juguete: true, piezas: [
    [0.16, 0.16, 0.16, 0, 0.08, 0, 0xe8c547, 'esfera'],
    [0.165, 0.03, 0.165, 0, 0.08, 0, 0xf0eae1, 'cil', { rx: 0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0xe8c547], [0xe05050], [0x5a9fd6], [0x6cc08a]] }},

  { id: 'comedero', categoria: 'mascotas', nombre: 'Comedero', precio: 60, ancho: 1, fondo: 1, paraMascota: true, comedero: true, piezas: [
    [0.3, 0.08, 0.3, 0, 0.04, 0, 0xe58f9e, 'cil'],
    [0.22, 0.03, 0.22, 0, 0.075, 0, 0x8a5a3c, 'cil']
  ], colores: { grupos: [[0]], paleta: [[0xe58f9e], [0x7fa3c6], [0x6cc08a], [0xf2d06b]] }},

  { id: 'cama-mascota', categoria: 'mascotas', nombre: 'Cama de mascota', precio: 100, ancho: 2, fondo: 2, paraMascota: true, camaMascota: true, piezas: [
    [0.8, 0.16, 0.8, 0, 0.08, 0, 0x9bb8d9, 'cil'],
    [0.62, 0.06, 0.62, 0, 0.14, 0, 0xdbe7f3, 'cil']
  ], colores: { grupos: [[0], [1]], paleta: [
    [0x9bb8d9, 0xdbe7f3], [0xe58f9e, 0xf8dde2], [0x6cc08a, 0xd8efdf], [0x8b5a3c, 0xe8d8c4]
  ]}},

  { id: 'cojin-gato', categoria: 'mascotas', nombre: 'Cojín para gatos', precio: 45, ancho: 1, fondo: 1, paraMascota: true, camaMascota: true, alturaCama: 0.095, piezas: [
    [0.42, 0.07, 0.42, 0, 0.035, 0, 0xe8b4bd, 'cil'],
    [0.32, 0.04, 0.32, 0, 0.075, 0, 0xf8dde2, 'cil']
  ], colores: { grupos: [[0], [1]], paleta: [
    [0xe8b4bd, 0xf8dde2], [0x9bb8d9, 0xdbe7f3], [0xf2d06b, 0xfaf0c8], [0x8c8c8c, 0xd0d0d0]
  ]}},

  { id: 'cesta-gato', categoria: 'mascotas', nombre: 'Cesta de mimbre', precio: 85, ancho: 2, fondo: 1, paraMascota: true, camaMascota: true, alturaCama: 0.19, piezas: [
    [0.74, 0.17, 0.4, 0, 0.085, 0, 0xc9a66b, 'redonda', { radio: 0.4 }],
    [0.64, 0.05, 0.32, 0, 0.165, 0, 0xc8453f, 'redonda', { radio: 0.4 }],
    [0.6, 0.02, 0.03, 0, 0.19, -0.07, 0xf2efe9],
    [0.6, 0.02, 0.03, 0, 0.19, 0.07, 0xf2efe9]
  ], colores: { grupos: [[1]], paleta: [[0xc8453f], [0x5a8fc8], [0x6cc08a], [0xf2d06b]] }},

  { id: 'hamaca-gato', categoria: 'mascotas', nombre: 'Hamaca columpio para gatos', precio: 160, ancho: 2, fondo: 1, paraMascota: true, camaMascota: true, alturaCama: 0.32, piezas: [
    [0.04, 0.56, 0.04, -0.34, 0.28, -0.16, 0xb8875a, 'cil'],
    [0.04, 0.56, 0.04, -0.34, 0.28, 0.16, 0xb8875a, 'cil'],
    [0.04, 0.56, 0.04, 0.34, 0.28, -0.16, 0xb8875a, 'cil'],
    [0.04, 0.56, 0.04, 0.34, 0.28, 0.16, 0xb8875a, 'cil'],
    [0.72, 0.035, 0.035, 0, 0.56, -0.16, 0xb8875a],
    [0.72, 0.035, 0.035, 0, 0.56, 0.16, 0xb8875a],
    [0.72, 0.035, 0.36, 0, 0.03, 0, 0xb8875a],
    [0.01, 0.24, 0.01, -0.27, 0.43, -0.12, 0xf0eae1, 'cil'],
    [0.01, 0.24, 0.01, -0.27, 0.43, 0.12, 0xf0eae1, 'cil'],
    [0.01, 0.24, 0.01, 0.27, 0.43, -0.12, 0xf0eae1, 'cil'],
    [0.01, 0.24, 0.01, 0.27, 0.43, 0.12, 0xf0eae1, 'cil'],
    [0.56, 0.04, 0.27, 0, 0.3, 0, 0x7fa3c6, 'redonda', { radio: 0.5 }]
  ], colores: { grupos: [[11]], paleta: [[0x7fa3c6], [0xe58f9e], [0x93b884], [0xf2d06b], [0x9a9a9a]] }},

  { id: 'cama-alta', categoria: 'mascotas', nombre: 'Cama en altura para gatos', precio: 190, ancho: 1, fondo: 1, paraMascota: true, camaMascota: true, alturaCama: 0.84, piezas: [
    [0.38, 0.04, 0.38, 0, 0.02, 0, 0xd9c29a],
    [0.07, 0.72, 0.07, 0, 0.38, 0, 0xc9a66b, 'cil'],
    [0.44, 0.11, 0.44, 0, 0.77, 0, 0xd9c29a, 'cil'],
    [0.36, 0.04, 0.36, 0, 0.82, 0, 0xe8b4bd, 'cil'],
    [0.008, 0.22, 0.008, 0.2, 0.62, 0, 0xf0eae1, 'cil'],
    [0.06, 0.06, 0.06, 0.2, 0.5, 0, 0xe58f9e, 'esfera']
  ], colores: { grupos: [[2, 0], [3]], paleta: [[0xd9c29a, 0xe8b4bd], [0xf2efe9, 0x9bb8d9], [0x6a4a3a, 0xf2d06b], [0x9a9a9a, 0x9bd9c4]] }},

  { id: 'rascador', categoria: 'mascotas', nombre: 'Rascador', precio: 110, ancho: 1, fondo: 1, soporte: 0.9, piezas: [
    [0.44, 0.05, 0.44, 0, 0.025, 0, 0xd9c29a],
    [0.12, 0.8, 0.12, 0, 0.45, 0, 0xc9a66b, 'cil'],
    [0.38, 0.05, 0.38, 0, 0.875, 0, 0xd9c29a],
    [0.008, 0.3, 0.008, 0.14, 0.71, 0, 0xf0eae1, 'cil'],
    [0.07, 0.07, 0.07, 0.14, 0.55, 0, 0xe58f9e, 'esfera']
  ]},

  { id: 'caseta', categoria: 'mascotas', nombre: 'Caseta', precio: 220, ancho: 2, fondo: 2, piezas: [
    [0.85, 0.6, 0.85, 0, 0.3, 0, 0xc0504d],
    [0.6, 0.05, 0.95, -0.21, 0.74, 0, 0x6d4c3d, { rz: 0.62 }],
    [0.6, 0.05, 0.95, 0.21, 0.74, 0, 0x6d4c3d, { rz: -0.62 }],
    [0.32, 0.38, 0.02, 0, 0.19, 0.43, 0x3b2f26],
    [0.85, 0.3, 0.03, 0, 0.66, 0.42, 0xc0504d, { rz: PI / 4, ry: 0 }]
  ], colores: { grupos: [[0, 4]], paleta: [[0xc0504d], [0x7fa3c6], [0xf2d06b], [0x6cc08a]] }},

  { id: 'robot', categoria: 'limpieza', nombre: 'Robot friegasuelos', precio: 600, ancho: 1, fondo: 1, paraMascota: true, robot: true, piezas: [
    [0.44, 0.04, 0.3, 0, 0.02, -0.05, 0xd8d0c4],
    [0.3, 0.1, 0.06, 0, 0.07, -0.17, 0xf2efe9],
    [0.06, 0.03, 0.02, 0, 0.1, -0.14, 0x6cc08a, { brillo: true }],
    [0.34, 0.07, 0.34, 0, 0.075, 0.06, 0xf7f4ef, 'cil'],
    [0.12, 0.02, 0.12, 0, 0.12, 0.06, 0x3b2f26, 'cil'],
    [0.03, 0.02, 0.03, 0.09, 0.12, 0.06, 0x6cc08a, 'cil', { brillo: true }]
  ]},

  { id: 'arenero', categoria: 'limpieza', nombre: 'Arenero', precio: 140, ancho: 2, fondo: 1, paraMascota: true, arenero: true, piezas: [
    [0.8, 0.14, 0.42, 0, 0.07, 0, 0x7fa3c6],
    [0.72, 0.03, 0.34, 0, 0.13, 0, 0xe8d8b0],
    [0.05, 0.05, 0.05, 0.2, 0.15, 0.05, 0xd9c49a, 'esfera'],
    [0.04, 0.04, 0.04, -0.15, 0.15, -0.06, 0xd9c49a, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0x7fa3c6], [0xe58f9e], [0x6cc08a], [0xf2d06b]] }},

  { id: 'trampa', categoria: 'limpieza', nombre: 'Trampa para bichos', precio: 100, ancho: 1, fondo: 1, paraMascota: true, trampa: true, piezas: [
    [0.26, 0.06, 0.26, 0, 0.03, 0, 0x6cc08a],
    [0.18, 0.06, 0.18, 0, 0.08, 0, 0xf2d06b, 'cil'],
    [0.08, 0.02, 0.02, 0.09, 0.03, 0.13, 0x3b2f26]
  ]},

  { id: 'lampara-lava', categoria: 'deco', nombre: 'Lámpara de lava', enTienda: false, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.2, 0.12, 0.2, 0, 0.06, 0, 0x6b5bb5, 'cil'],
    [0.15, 0.36, 0.15, 0, 0.3, 0, 0xc27ee8, 'cil', { transparente: 0.85 }],
    [0.08, 0.08, 0.08, 0.02, 0.24, 0, 0xff9a3c, 'esfera', { brillo: true }],
    [0.06, 0.07, 0.06, -0.02, 0.38, 0.01, 0xff7a3c, 'esfera', { brillo: true }],
    [0.12, 0.06, 0.12, 0, 0.51, 0, 0x6b5bb5, 'cil']
  ], encendible: { piezas: [1], luz: 0.35, intensidad: 1.2, colorLuz: 0xc27ee8, inicial: true }},

  { id: 'peluche', categoria: 'deco', nombre: 'Oso de peluche', enTienda: false, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.32, 0.34, 0.28, 0, 0.17, 0, 0xb07a4f, 'esfera'],
    [0.26, 0.24, 0.24, 0, 0.42, 0.02, 0xb07a4f, 'esfera'],
    [0.09, 0.09, 0.06, -0.1, 0.53, 0, 0xb07a4f, 'esfera'],
    [0.09, 0.09, 0.06, 0.1, 0.53, 0, 0xb07a4f, 'esfera'],
    [0.11, 0.08, 0.07, 0, 0.4, 0.12, 0xe8cfa8, 'esfera'],
    [0.035, 0.035, 0.03, -0.05, 0.46, 0.12, 0x222222, 'esfera'],
    [0.035, 0.035, 0.03, 0.05, 0.46, 0.12, 0x222222, 'esfera'],
    [0.12, 0.05, 0.05, 0, 0.29, 0.12, 0xe58f9e]
  ]},

  { id: 'globo', categoria: 'deco', nombre: 'Globo terráqueo', enTienda: false, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.22, 0.03, 0.22, 0, 0.015, 0, 0x8b5a3c, 'cil'],
    [0.03, 0.3, 0.03, 0, 0.17, 0, 0x8b5a3c, 'cil'],
    [0.34, 0.34, 0.34, 0, 0.5, 0, 0x5a9fd6, 'esfera'],
    [0.16, 0.14, 0.08, 0.06, 0.56, 0.13, 0x6db35a, 'esfera'],
    [0.12, 0.1, 0.07, -0.1, 0.44, 0.11, 0x6db35a, 'esfera'],
    [0.1, 0.12, 0.07, -0.12, 0.55, -0.1, 0x6db35a, 'esfera']
  ]},

  { id: 'puff-corazon', categoria: 'deco', nombre: 'Puf corazón', enTienda: false, rareza: 'raro', ancho: 2, fondo: 2, piezas: [
    [0.86, 0.78, 0.34, 0, 0.17, 0, 0xe0505f, 'corazon', { rx: -PI / 2 }]
  ], colores: { grupos: [[0]], paleta: [[0xe0505f], [0xf4b3be], [0xb39ddb]] }},

  { id: 'acuario', categoria: 'deco', nombre: 'Acuario', enTienda: false, rareza: 'epico', ancho: 2, fondo: 1, soporte: 1.0, piezas: [
    [0.96, 0.45, 0.42, 0, 0.225, 0, 0x3d3d3d],
    [0.9, 0.5, 0.38, 0, 0.71, 0, 0x7fc8e8, { transparente: 0.45 }],
    [0.88, 0.04, 0.36, 0, 0.48, 0, 0xe8d8a8],
    [0.09, 0.05, 0.03, -0.2, 0.7, 0.05, 0xff8c42, 'esfera'],
    [0.07, 0.045, 0.03, 0.15, 0.8, -0.05, 0xffd23f, 'esfera'],
    [0.07, 0.045, 0.03, 0.02, 0.62, 0.08, 0xff5d8f, 'esfera'],
    [0.04, 0.28, 0.04, 0.32, 0.62, 0, 0x3d9e4b, 'cil'],
    [0.04, 0.2, 0.04, 0.27, 0.58, 0.06, 0x4fb35e, 'cil'],
    [0.92, 0.03, 0.4, 0, 0.975, 0, 0x3d3d3d]
  ], encendible: { piezas: [1], brillo: 0x7fd8f8, luz: 0.8, intensidad: 1.2, colorLuz: 0x7fd8f8, inicial: true }},

  { id: 'arcade', categoria: 'deco', nombre: 'Máquina arcade', enTienda: false, rareza: 'epico', ancho: 2, fondo: 2, piezas: [
    [0.7, 1.55, 0.6, 0, 0.775, -0.05, 0x6b4fb5],
    [0.5, 0.4, 0.02, 0, 1.15, 0.255, 0x222222],
    [0.66, 0.08, 0.3, 0, 0.9, 0.35, 0x4a3590, { rx: -0.3 }],
    [0.06, 0.04, 0.06, -0.15, 0.95, 0.38, 0xe05050, 'cil'],
    [0.06, 0.04, 0.06, 0, 0.95, 0.38, 0xf2d06b, 'cil'],
    [0.06, 0.04, 0.06, 0.15, 0.95, 0.38, 0x5a9fd6, 'cil'],
    [0.66, 0.16, 0.04, 0, 1.45, 0.25, 0xffd23f, { brillo: true }]
  ], encendible: { piezas: [1], brillo: 0x6fe3a0, luz: 1.2, intensidad: 1, colorLuz: 0x6fe3a0, inicial: true },
  colores: { grupos: [[0]], paleta: [[0x6b4fb5], [0xe05050], [0x3d3d3d], [0x5a9fd6]] }},

  { id: 'sillon-huevo', categoria: 'muebles', nombre: 'Sillón huevo', enTienda: false, rareza: 'epico', ancho: 2, fondo: 2, piezas: [
    [0.7, 0.04, 0.7, 0, 0.02, -0.05, 0x3d3d3d, 'cil'],
    [0.05, 1.8, 0.05, 0, 0.9, -0.38, 0x3d3d3d, 'cil'],
    [0.05, 0.05, 0.42, 0, 1.8, -0.18, 0x3d3d3d],
    [0.02, 0.32, 0.02, 0, 1.63, 0.02, 0x999999, 'cil'],
    [0.7, 0.9, 0.62, 0, 0.98, 0.05, 0xd9b98c, 'esfera'],
    [0.5, 0.32, 0.36, 0, 0.82, 0.2, 0xf2efe9, 'esfera']
  ], colores: { grupos: [[5]], paleta: [[0xf2efe9], [0xe58f9e], [0x7fa3c6], [0xf2d06b]] }},

  { id: 'piano', categoria: 'muebles', nombre: 'Piano de cola', enTienda: false, rareza: 'legendario', ancho: 3, fondo: 2, soporte: 1.08, piezas: [
    [1.3, 0.35, 0.8, 0, 0.75, -0.05, 0x1a1a1a, { rugosidad: 0.25 }],
    [1.25, 0.03, 0.7, 0, 1.06, -0.12, 0x1a1a1a, { rx: -0.45, rugosidad: 0.25 }],
    [1.1, 0.04, 0.15, 0, 0.78, 0.42, 0xf0eae1],
    [1.0, 0.03, 0.06, 0, 0.81, 0.39, 0x222222],
    [0.08, 0.58, 0.08, -0.5, 0.29, 0.25, 0x1a1a1a, 'cil'],
    [0.08, 0.58, 0.08, 0.5, 0.29, 0.25, 0x1a1a1a, 'cil'],
    [0.08, 0.58, 0.08, 0, 0.29, -0.35, 0x1a1a1a, 'cil']
  ]},

  { id: 'placa-suenos', categoria: 'deco', nombre: 'Placa de la casa soñada', enTienda: false, rareza: 'legendario', ancho: 1, fondo: 1, piezas: [
    [0.5, 0.08, 0.34, 0, 0.04, 0, 0x6d4c3d],
    [0.07, 0.55, 0.07, 0, 0.35, 0, 0x6d4c3d],
    [0.62, 0.42, 0.05, 0, 0.82, 0, 0xd9b44a, { metal: 0.7, rugosidad: 0.3 }],
    [0.5, 0.3, 0.02, 0, 0.82, 0.03, 0xf3e3b0],
    [0.12, 0.12, 0.12, 0, 0.86, 0.05, 0xe05070, 'esfera']
  ]},
  { id: 'cerezo', categoria: 'deco', nombre: 'Cerezo en flor', enTienda: false, rareza: 'legendario', ancho: 2, fondo: 2, piezas: [
    [0.45, 0.4, 0.45, 0, 0.2, 0, 0xd9b98c, 'cil'],
    [0.1, 0.9, 0.1, 0, 0.85, 0, 0x6b4f36, 'cil'],
    [0.05, 0.5, 0.05, 0.15, 1.2, 0, 0x6b4f36, 'cil', { rz: -0.7 }],
    [0.8, 0.6, 0.8, 0, 1.55, 0, 0xf6b8c8, 'esfera'],
    [0.5, 0.4, 0.5, 0.3, 1.4, 0.15, 0xf9cbd6, 'esfera'],
    [0.5, 0.4, 0.5, -0.3, 1.45, -0.1, 0xf3a6ba, 'esfera']
  ]},
  { id: 'ordenador', categoria: 'deco', pareja: true, uso: 'Teletrabajo y, con una impresora, cartas para tu pareja', nombre: 'Ordenador portátil', precio: 260, ancho: 1, fondo: 1, ordenador: true, piezas: [
    [0.36, 0.02, 0.26, 0, 0.01, 0.02, 0x9aa0a6, { metal: 0.4, rugosidad: 0.4 }],
    [0.34, 0.005, 0.22, 0, 0.022, 0.02, 0x3d3d3d],
    [0.36, 0.24, 0.015, 0, 0.13, -0.11, 0x9aa0a6, { rx: -0.2, metal: 0.4, rugosidad: 0.4 }],
    [0.32, 0.2, 0.005, 0, 0.13, -0.1, 0x223040, { rx: -0.2 }]
  ], encendible: { piezas: [3], brillo: 0x7fb8e8, luz: 0.25, intensidad: 0.6, colorLuz: 0x9fd0ff, inicial: false },
  colores: { grupos: [[0, 2]], paleta: [[0x9aa0a6], [0xf2b8c6], [0x3d3d3d], [0xd9c27a]] }},

  { id: 'impresora', categoria: 'deco', pareja: true, uso: 'Junto al ordenador, imprime cartas para tu pareja', nombre: 'Impresora', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.38, 0.14, 0.3, 0, 0.07, 0, 0xe8e6e1, { rugosidad: 0.5 }],
    [0.32, 0.02, 0.12, 0, 0.145, -0.07, 0x3d3d3d],
    [0.26, 0.2, 0.005, 0, 0.22, -0.11, 0xffffff, { rx: -0.35 }],
    [0.3, 0.02, 0.12, 0, 0.045, 0.19, 0xd0cec8],
    [0.24, 0.004, 0.1, 0, 0.058, 0.19, 0xffffff],
    [0.04, 0.02, 0.01, 0.13, 0.1, 0.152, 0x6cc36a]
  ], colores: { grupos: [[0]], paleta: [[0xe8e6e1], [0x3d3d3d], [0xf2b8c6], [0x9fc4e0]] }},
  { id: 'caballete', categoria: 'deco', pareja: true, uso: 'Pintad un cuadro para colgarlo en casa', nombre: 'Caballete de pintar', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.04, 1.5, 0.04, -0.24, 0.74, 0.06, 0x9c6b45, { rz: 0.14, rx: -0.08 }],
    [0.04, 1.5, 0.04, 0.24, 0.74, 0.06, 0x9c6b45, { rz: -0.14, rx: -0.08 }],
    [0.04, 1.4, 0.04, 0, 0.68, -0.22, 0x9c6b45, { rx: 0.32 }],
    [0.62, 0.04, 0.1, 0, 0.6, 0.12, 0x9c6b45],
    [0.56, 0.62, 0.03, 0, 0.94, 0.11, 0xf7f3ea, { rx: -0.08 }],
    [0.16, 0.12, 0.006, -0.1, 1.04, 0.128, 0xe07a8a, { rx: -0.08 }],
    [0.12, 0.1, 0.006, 0.12, 0.88, 0.128, 0x7fb8e8, { rx: -0.08 }],
    [0.1, 0.08, 0.006, -0.02, 0.8, 0.128, 0xf2c94c, { rx: -0.08 }]
  ]},
  { id: 'calendario', categoria: 'deco', pareja: true, uso: 'Cuenta atrás para veros y vuestros planes', nombre: 'Calendario de mesa', precio: 35, ancho: 1, fondo: 1, piezas: [
    [0.28, 0.22, 0.015, 0, 0.1, 0.035, 0xf7f3ea, { rx: -0.32 }],
    [0.28, 0.22, 0.015, 0, 0.1, -0.035, 0xb79c7e, { rx: 0.32 }],
    [0.28, 0.05, 0.02, 0, 0.19, 0.008, 0xd9534f, { rx: -0.32 }],
    [0.1, 0.08, 0.004, 0, 0.09, 0.07, 0x3d3d3d, { rx: -0.32 }],
    [0.04, 0.03, 0.03, -0.08, 0.215, 0, 0x8a8f95, 'cil', { rz: 1.57 }],
    [0.04, 0.03, 0.03, 0.08, 0.215, 0, 0x8a8f95, 'cil', { rz: 1.57 }]
  ], colores: { grupos: [[2]], paleta: [[0xd9534f], [0xf2b8c6], [0x7fb8e8], [0x6cc36a]] }},
  { id: 'tarro-preguntas', categoria: 'deco', pareja: true, uso: 'Una pregunta para los dos cada día y el quiz de pareja', nombre: 'Tarro de preguntas', precio: 30, ancho: 1, fondo: 1, piezas: [
    [0.2, 0.26, 0.2, 0, 0.13, 0, 0xcfe8f0, 'cil', { transparente: 0.45, rugosidad: 0.1 }],
    [0.21, 0.04, 0.21, 0, 0.28, 0, 0xd9a441, 'cil'],
    [0.07, 0.04, 0.05, 0.03, 0.04, 0.02, 0xf2b8c6, { ry: 0.5 }],
    [0.07, 0.04, 0.05, -0.04, 0.07, -0.02, 0xfff1a8, { ry: -0.4 }],
    [0.07, 0.04, 0.05, 0.01, 0.11, 0.04, 0xb8e0c8, { ry: 1.1 }],
    [0.07, 0.04, 0.05, -0.02, 0.15, -0.03, 0xc9b8f0, { ry: 0.2 }],
    [0.14, 0.05, 0.005, 0, 0.13, 0.101, 0xfff7ec]
  ]},
  { id: 'corcho', categoria: 'deco', pareja: true, uso: 'Vuestras metas y la lista de deseos', nombre: 'Tablón de corcho', precio: 55, ancho: 2, fondo: 1, piezas: [
    [0.04, 1.3, 0.04, -0.38, 0.62, 0.08, 0x8a5a3c, { rx: -0.12 }],
    [0.04, 1.3, 0.04, 0.38, 0.62, 0.08, 0x8a5a3c, { rx: -0.12 }],
    [0.04, 1.2, 0.04, 0, 0.6, -0.2, 0x8a5a3c, { rx: 0.25 }],
    [0.92, 0.62, 0.04, 0, 1.02, 0.02, 0x8a5a3c, { rx: -0.12 }],
    [0.84, 0.54, 0.02, 0, 1.02, 0.045, 0xc99a63, { rx: -0.12 }],
    [0.18, 0.16, 0.005, -0.25, 1.1, 0.062, 0xfff1a8, { rx: -0.12, rz: 0.08 }],
    [0.16, 0.18, 0.005, 0.02, 0.98, 0.062, 0xf2b8c6, { rx: -0.12, rz: -0.06 }],
    [0.2, 0.14, 0.005, 0.26, 1.08, 0.062, 0xb8e0c8, { rx: -0.12, rz: 0.05 }],
    [0.04, 0.04, 0.04, -0.25, 1.17, 0.07, 0xd9534f, 'esfera'],
    [0.04, 0.04, 0.04, 0.02, 1.06, 0.07, 0x4a90d9, 'esfera'],
    [0.04, 0.04, 0.04, 0.26, 1.14, 0.07, 0xf2c94c, 'esfera']
  ]},
  { id: 'cofre', categoria: 'deco', pareja: true, uso: 'Cápsula del tiempo: mensajes que se abren en el futuro', nombre: 'Cofre del tiempo', precio: 65, ancho: 1, fondo: 1, piezas: [
    [0.5, 0.26, 0.34, 0, 0.13, 0, 0x8a5a3c],
    [0.52, 0.1, 0.36, 0, 0.31, 0, 0x9c6b45],
    [0.04, 0.37, 0.37, -0.16, 0.18, 0, 0xd9c27a, { metal: 0.6, rugosidad: 0.35 }],
    [0.04, 0.37, 0.37, 0.16, 0.18, 0, 0xd9c27a, { metal: 0.6, rugosidad: 0.35 }],
    [0.08, 0.1, 0.03, 0, 0.25, 0.18, 0xd9c27a, { metal: 0.6, rugosidad: 0.35 }],
    [0.06, 0.06, 0.01, 0, 0.4, 0.13, 0xe07a8a, { rx: -0.6 }]
  ]},

  { id: 'guirnalda', categoria: 'deco', nombre: 'Guirnalda de luces', precio: 70, ancho: 2, fondo: 1, uso: 'Luces cálidas que de noche se ven desde la calle', piezas: [
    [0.06, 0.08, 0.06, -0.42, 1.36, 0, 0xfff1a8, 'esfera'],
    [0.06, 0.08, 0.06, -0.28, 1.31, 0, 0xffc9a0, 'esfera'],
    [0.06, 0.08, 0.06, -0.14, 1.27, 0, 0xfff1a8, 'esfera'],
    [0.06, 0.08, 0.06, 0.00, 1.26, 0, 0xffd6e0, 'esfera'],
    [0.06, 0.08, 0.06, 0.14, 1.27, 0, 0xfff1a8, 'esfera'],
    [0.06, 0.08, 0.06, 0.28, 1.31, 0, 0xffc9a0, 'esfera'],
    [0.06, 0.08, 0.06, 0.42, 1.36, 0, 0xfff1a8, 'esfera'],
    [0.04, 1.45, 0.04, -0.47, 0.72, 0, 0x3d3d3d, 'cil'],
    [0.04, 1.45, 0.04, 0.47, 0.72, 0, 0x3d3d3d, 'cil'],
    [0.16, 0.05, 0.16, -0.47, 0.025, 0, 0x3d3d3d, 'cil'],
    [0.16, 0.05, 0.16, 0.47, 0.025, 0, 0x3d3d3d, 'cil'],
    [0.96, 0.012, 0.012, 0, 1.33, 0, 0x2f2f2f]
  ], encendible: { piezas: [0, 1, 2, 3, 4, 5, 6], luz: 1.3, intensidad: 1.6, colorLuz: 0xffd59a, inicial: true }},
  { id: 'velas', categoria: 'deco', nombre: 'Velas', precio: 30, ancho: 1, fondo: 1, uso: 'Encendedlas para una noche acogedora', piezas: [
    [0.3, 0.02, 0.3, 0, 0.01, 0, 0xd9c9b0, 'cil'],
    [0.08, 0.18, 0.08, -0.06, 0.11, 0.03, 0xfff6e8, 'cil'],
    [0.07, 0.12, 0.07, 0.06, 0.08, -0.03, 0xfff6e8, 'cil'],
    [0.06, 0.08, 0.06, 0.04, 0.06, 0.07, 0xfff6e8, 'cil'],
    [0.025, 0.05, 0.025, -0.06, 0.225, 0.03, 0xffb84a, 'cono'],
    [0.022, 0.045, 0.022, 0.06, 0.162, -0.03, 0xffb84a, 'cono'],
    [0.02, 0.04, 0.02, 0.04, 0.12, 0.07, 0xffb84a, 'cono']
  ], encendible: { piezas: [4, 5, 6], luz: 0.25, intensidad: 0.9, colorLuz: 0xffb060, inicial: true }},
  { id: 'farolillos', categoria: 'deco', enTienda: false, rareza: 'epico', nombre: 'Farolillos de papel', ancho: 2, fondo: 1, uso: 'Regalo por completar los retos de una semana. De noche brillan de colores', piezas: [
    [0.16, 0.2, 0.16, -0.32, 1.22, 0, 0xf28a7a, 'esfera'],
    [0.16, 0.2, 0.16, -0.1, 1.17, 0, 0xf7d36b, 'esfera'],
    [0.16, 0.2, 0.16, 0.12, 1.17, 0, 0x8fd0b8, 'esfera'],
    [0.16, 0.2, 0.16, 0.33, 1.22, 0, 0xc9a8f0, 'esfera'],
    [0.04, 1.5, 0.04, -0.47, 0.75, 0, 0x8a5a3c, 'cil'],
    [0.04, 1.5, 0.04, 0.47, 0.75, 0, 0x8a5a3c, 'cil'],
    [0.16, 0.05, 0.16, -0.47, 0.025, 0, 0x8a5a3c, 'cil'],
    [0.16, 0.05, 0.16, 0.47, 0.025, 0, 0x8a5a3c, 'cil'],
    [0.96, 0.012, 0.012, 0, 1.36, 0, 0x2f2f2f]
  ], encendible: { piezas: [0, 1, 2, 3], luz: 1.2, intensidad: 1.4, colorLuz: 0xffc890, inicial: true }},

  { id: 'huerto', categoria: 'deco', nombre: 'Huerto en jardinera', precio: 180, ancho: 2, fondo: 1, huerto: true, piezas: [
    [0.9, 0.3, 0.42, 0, 0.15, 0, 0x9c6b45],
    [0.84, 0.04, 0.36, 0, 0.29, 0, 0x5e4329],
    [0.7, 0.06, 0.2, 0, 0.33, 0, 0x7cc46a],
    [0.7, 0.22, 0.24, 0, 0.42, 0, 0x5a9e4b],
    [0.08, 0.08, 0.08, 0.2, 0.45, 0.06, 0xe05050, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0x9c6b45], [0xf2efe9], [0x7fa3c6], [0x6d4c3d]] }},

  { id: 'arbol-recuerdos', categoria: 'deco', pareja: true, uso: 'Guarda vuestros recuerdos y el libro de vuestra historia', nombre: 'Árbol de recuerdos', precio: 80, ancho: 2, fondo: 2, piezas: [
    [0.4, 0.3, 0.4, 0, 0.15, 0, 0xd9c29a, 'cil'],
    [0.08, 0.8, 0.08, 0, 0.7, 0, 0x7a5a3a, 'cil'],
    [0.7, 0.55, 0.7, 0, 1.25, 0, 0x7cbf6a, 'esfera', { transparente: 0.35 }]
  ]},
  { id: 'barbacoa', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Barbacoa', precio: 260, ancho: 2, fondo: 1, piezas: [
    [0.8, 0.12, 0.4, 0, 0.75, 0, 0x3d3d3d, { metal: 0.4, rugosidad: 0.4 }],
    [0.72, 0.02, 0.34, 0, 0.82, 0, 0x8a8f95, { metal: 0.6, rugosidad: 0.3 }],
    [0.06, 0.7, 0.06, -0.35, 0.35, 0, 0x3d3d3d],
    [0.06, 0.7, 0.06, 0.35, 0.35, 0, 0x3d3d3d],
    [0.7, 0.02, 0.32, 0, 0.3, 0, 0x6a4a33]
  ]},
  { id: 'tumbona', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Tumbona', precio: 180, ancho: 1, fondo: 3, soporte: 0.3, piezas: [
    [0.45, 0.06, 1.1, 0, 0.27, 0.15, 0xf2efe9],
    [0.42, 0.06, 0.5, 0, 0.5, -0.5, 0xf2efe9, { rx: -0.9 }],
    [0.4, 0.3, 0.05, 0, 0.12, 0.65, 0x8a8f95],
    [0.4, 0.3, 0.05, 0, 0.12, -0.3, 0x8a8f95]
  ], colores: { grupos: [[0, 1]], paleta: [[0xf2efe9], [0x5a9fd6], [0xf2d06b], [0xe58f9e]] }},
  { id: 'sombrilla', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Sombrilla', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.06, 0.3, 0, 0.03, 0, 0x3d3d3d, 'cil'],
    [0.04, 1.9, 0.04, 0, 0.95, 0, 0xf2efe9, 'cil'],
    [1.6, 0.35, 1.6, 0, 1.85, 0, 0xe05050, 'cono']
  ], colores: { grupos: [[2]], paleta: [[0xe05050], [0x5a9fd6], [0xf2d06b], [0x6cc08a]] }},
  { id: 'farola', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Farola de jardín', precio: 140, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.08, 0.3, 0, 0.04, 0, 0x2f3a36, 'cil'],
    [0.07, 1.6, 0.07, 0, 0.85, 0, 0x2f3a36, 'cil'],
    [0.3, 0.05, 0.3, 0, 1.66, 0, 0x2f3a36, 'cil'],
    [0.24, 0.3, 0.24, 0, 1.83, 0, 0xfff1c9, 'cil'],
    [0.38, 0.16, 0.38, 0, 2.06, 0, 0x2f3a36, 'cono']
  ], encendible: { piezas: [3], luz: 1.85, inicial: true, intensidad: 5, colorLuz: 0xffd28a },
  colores: { grupos: [[0, 1, 2, 4]], paleta: [[0x2f3a36], [0x6a4a3a], [0xf2efe9], [0x3d5a80]] }},
  { id: 'maceta-grande', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Olivo en maceta', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.42, 0.4, 0.42, 0, 0.2, 0, 0xc0704a, 'cil'],
    [0.06, 0.6, 0.06, 0, 0.7, 0, 0x7a5a3a, 'cil'],
    [0.6, 0.45, 0.6, 0, 1.15, 0, 0x8aa86a, 'esfera']
  ]},
  { id: 'columpio', categoria: 'exterior', exterior: true, nivel: 3, nombre: 'Columpio', precio: 420, ancho: 4, fondo: 2, piezas: [
    [0.08, 1.8, 0.08, -0.9, 0.9, 0, 0x8a5a3c],
    [0.08, 1.8, 0.08, 0.9, 0.9, 0, 0x8a5a3c],
    [1.9, 0.08, 0.08, 0, 1.8, 0, 0x8a5a3c],
    [0.7, 0.05, 0.3, 0, 0.45, 0, 0xe05050],
    [0.02, 1.3, 0.02, -0.3, 1.1, 0, 0xd9c29a],
    [0.02, 1.3, 0.02, 0.3, 1.1, 0, 0xd9c29a]
  ], colores: { grupos: [[3]], paleta: [[0xe05050], [0x5a9fd6], [0xf2d06b], [0x6cc08a]] }},
  { id: 'piscina-hinchable', categoria: 'exterior', exterior: true, nivel: 3, nombre: 'Piscina hinchable', precio: 300, ancho: 4, fondo: 4, piezas: [
    [1.8, 0.3, 1.8, 0, 0.15, 0, 0x5a9fd6, 'cil'],
    [1.6, 0.02, 1.6, 0, 0.25, 0, 0x8fd3f4, 'cil', { transparente: 0.8, rugosidad: 0.1 }],
    [0.3, 0.2, 0.3, 0.4, 0.33, 0.3, 0xf2d06b, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0x5a9fd6], [0xe58f9e], [0x6cc08a], [0xf2d06b]] }},
  { id: 'mesa-picnic', categoria: 'exterior', exterior: true, nivel: 3, nombre: 'Mesa de picnic', precio: 240, ancho: 3, fondo: 3, soporte: 0.75, piezas: [
    [1.3, 0.06, 0.7, 0, 0.72, 0, 0xa4825c],
    [1.3, 0.05, 0.25, 0, 0.42, 0.55, 0xa4825c],
    [1.3, 0.05, 0.25, 0, 0.42, -0.55, 0xa4825c],
    [0.08, 0.75, 1.3, -0.5, 0.37, 0, 0x8a6a48, { rx: 0 }],
    [0.08, 0.75, 1.3, 0.5, 0.37, 0, 0x8a6a48],
    [1.3, 0.005, 0.7, 0, 0.755, 0, 0xe05050]
  ]},
  { id: 'piscina', categoria: 'exterior', exterior: true, nivel: 4, nombre: 'Piscina', precio: 1200, ancho: 6, fondo: 4, suelo: true, piezas: [
    [3, 0.12, 2, 0, 0.06, 0, 0xf2efe9],
    [2.7, 0.02, 1.7, 0, 0.11, 0, 0x4fb3e0, { transparente: 0.85, rugosidad: 0.05 }],
    [0.06, 0.5, 0.4, 1.3, 0.3, 0, 0xc0c4c8, { metal: 0.6, rugosidad: 0.3 }]
  ]},
  { id: 'fuente', categoria: 'exterior', exterior: true, nivel: 4, nombre: 'Fuente', precio: 900, ancho: 2, fondo: 2, piezas: [
    [0.95, 0.3, 0.95, 0, 0.15, 0, 0xd8d0c4, 'cil'],
    [0.85, 0.02, 0.85, 0, 0.29, 0, 0x8fd3f4, 'cil', { transparente: 0.8, rugosidad: 0.05 }],
    [0.15, 0.6, 0.15, 0, 0.5, 0, 0xd8d0c4, 'cil'],
    [0.45, 0.1, 0.45, 0, 0.82, 0, 0xd8d0c4, 'cil']
  ]},

  { id: 'mapa-mundi', categoria: 'deco', pareja: true, uso: 'Marcad los sitios a los que habéis viajado', nombre: 'Mapa del mundo', precio: 120, ancho: 2, fondo: 1, piezas: [
    [0.04, 1.3, 0.04, -0.35, 0.62, 0.08, 0x8a5a3c, { rx: -0.12 }],
    [1.0, 0.55, 0.03, 0, 1.0, 0.02, 0xbfe0ee, { rx: -0.12 }],
    [0.04, 1.3, 0.04, 0.35, 0.62, 0.08, 0x8a5a3c, { rx: -0.12 }],
    [0.04, 1.2, 0.04, 0, 0.6, -0.2, 0x8a5a3c, { rx: 0.25 }],
    [1.06, 0.04, 0.06, 0, 0.7, 0.07, 0x8a5a3c]
  ]},
  { id: 'arbol-navidad', categoria: 'temporada', temporada: 'navidad', enTienda: false, nombre: 'Árbol de Navidad', precio: 220, ancho: 2, fondo: 2, piezas: [
    [0.3, 0.2, 0.3, 0, 0.1, 0, 0xc0504d, 'cil'],
    [0.08, 0.3, 0.08, 0, 0.3, 0, 0x6b4f36, 'cil'],
    [0.8, 0.6, 0.8, 0, 0.6, 0, 0x2f7d4a, 'cono'],
    [0.62, 0.5, 0.62, 0, 0.95, 0, 0x358a52, 'cono'],
    [0.42, 0.42, 0.42, 0, 1.25, 0, 0x3c9a5c, 'cono'],
    [0.12, 0.12, 0.04, 0, 1.5, 0, 0xffd23f, 'esfera', { brillo: true }],
    [0.06, 0.06, 0.06, 0.2, 0.7, 0.2, 0xe05050, 'esfera']
  ], encendible: { piezas: [5, 6], luz: 1.2, intensidad: 1.2, colorLuz: 0xffd890, inicial: true }},

  { id: 'muneco-nieve', categoria: 'temporada', temporada: 'navidad', enTienda: false, nombre: 'Muñeco de nieve', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.42, 0.46, 0, 0.21, 0, 0xf6f9fb, 'esfera', { rugosidad: 0.95 }],
    [0.34, 0.32, 0.34, 0, 0.55, 0, 0xf6f9fb, 'esfera', { rugosidad: 0.95 }],
    [0.25, 0.24, 0.25, 0, 0.8, 0, 0xf6f9fb, 'esfera', { rugosidad: 0.95 }],
    [0.3, 0.3, 0.5, 0, 0.7, 0, 0xd64545, 'toro', { rx: PI / 2, tubo: 0.12 }],
    [0.07, 0.2, 0.03, 0.08, 0.6, 0.14, 0xd64545, { rz: 0.2 }],
    [0.04, 0.12, 0.04, 0, 0.8, 0.16, 0xf2903a, 'cono', { rx: PI / 2 }],
    [0.025, 0.025, 0.025, -0.045, 0.85, 0.11, 0x222222, 'esfera'],
    [0.025, 0.025, 0.025, 0.045, 0.85, 0.11, 0x222222, 'esfera'],
    [0.22, 0.02, 0.22, 0, 0.9, 0, 0x2a2a2a, 'cil'],
    [0.15, 0.13, 0.15, 0, 0.97, 0, 0x2a2a2a, 'cil'],
    [0.152, 0.025, 0.152, 0, 0.935, 0, 0xd64545, 'cil'],
    [0.025, 0.025, 0.025, 0, 0.6, 0.165, 0x222222, 'esfera'],
    [0.025, 0.025, 0.025, 0, 0.5, 0.17, 0x222222, 'esfera'],
    [0.018, 0.34, 0.018, -0.25, 0.62, 0, 0x6a4a2a, 'cil', { rz: 1.0 }],
    [0.018, 0.34, 0.018, 0.25, 0.62, 0, 0x6a4a2a, 'cil', { rz: -1.0 }],
    [0.6, 0.02, 0.6, 0, 0.01, 0, 0xeef3f7, 'esfera', { rugosidad: 0.95 }]
  ], colores: { grupos: [[4]], paleta: [[0xc0504d], [0x5a9fd6], [0x6cc08a], [0xf2d06b]] }},

  { id: 'regalos', categoria: 'temporada', temporada: 'navidad', enTienda: false, nombre: 'Montón de regalos', precio: 90, ancho: 1, fondo: 1, soporte: 0.25, piezas: [
    [0.3, 0.25, 0.3, -0.05, 0.125, -0.03, 0xe05050],
    [0.2, 0.18, 0.2, 0.13, 0.09, 0.1, 0x5a9fd6],
    [0.16, 0.14, 0.16, -0.1, 0.32, -0.04, 0x6cc08a, { ry: 0.4 }]
  ]},

  { id: 'calabaza', categoria: 'temporada', temporada: 'halloween', enTienda: false, nombre: 'Calabaza con cara', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.42, 0.32, 0.42, 0, 0.16, 0, 0xf28a2c, 'esfera'],
    [0.04, 0.08, 0.04, 0, 0.35, 0, 0x5a7a3a, 'cil'],
    [0.2, 0.08, 0.02, 0, 0.16, 0.2, 0xffd060, { brillo: true }]
  ], encendible: { piezas: [2], luz: 0.2, intensidad: 1.0, colorLuz: 0xffa040, inicial: true }},

  { id: 'fantasma', categoria: 'temporada', temporada: 'halloween', enTienda: false, nombre: 'Fantasmita', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.32, 0.5, 0.32, 0, 0.3, 0, 0xf4f4f8, 'esfera'],
    [0.05, 0.07, 0.03, -0.06, 0.38, 0.14, 0x222222, 'esfera'],
    [0.05, 0.07, 0.03, 0.06, 0.38, 0.14, 0x222222, 'esfera']
  ]},

  { id: 'caldero', categoria: 'temporada', temporada: 'halloween', enTienda: false, nombre: 'Caldero burbujeante', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.4, 0.3, 0.4, 0, 0.18, 0, 0x2a2a2a, 'esfera'],
    [0.3, 0.02, 0.3, 0, 0.3, 0, 0x7ee05a, 'cil', { brillo: true }]
  ], encendible: { piezas: [1], luz: 0.4, intensidad: 0.9, colorLuz: 0x7ee05a, inicial: true }},

  { id: 'lampara-corazon', categoria: 'temporada', temporada: 'sanvalentin', enTienda: false, nombre: 'Lámpara corazón', precio: 140, ancho: 1, fondo: 1, piezas: [
    [0.2, 0.04, 0.2, 0, 0.02, 0, 0xf2efe9, 'cil'],
    [0.3, 0.27, 0.11, 0, 0.165, 0, 0xf06080, 'corazon']
  ], encendible: { piezas: [1], luz: 0.3, intensidad: 1.0, colorLuz: 0xff7090, inicial: true }},

  { id: 'rosas', categoria: 'temporada', temporada: 'sanvalentin', enTienda: false, nombre: 'Ramo de rosas', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.14, 0.24, 0.14, 0, 0.12, 0, 0xe8f4f8, 'cil', { transparente: 0.6 }],
    [0.02, 0.2, 0.02, 0, 0.32, 0, 0x4a8a3c, 'cil'],
    [0.2, 0.12, 0.2, 0, 0.44, 0, 0xd02040, 'esfera']
  ]},

  { id: 'cojin-corazon', categoria: 'temporada', temporada: 'sanvalentin', enTienda: false, nombre: 'Cojín corazón', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.32, 0.14, 0, 0.17, 0.02, 0xf06080, 'corazon', { rx: -0.18 }]
  ], colores: { grupos: [[0]], paleta: [[0xf06080], [0xe0505f], [0xf4b3be], [0xb39ddb]] }},
  { id: 'cama-doble', categoria: 'muebles', nombre: 'Cama de matrimonio', precio: 560, ancho: 4, fondo: 4, piezas: [
    [1.9, 0.3, 1.95, 0, 0.15, 0, 0xd9c4a8],
    [1.8, 0.22, 1.8, 0, 0.41, 0.05, 0xf6f2ea],
    [1.95, 1.0, 0.14, 0, 0.6, -0.95, 0xb8a48c],
    [1.75, 0.6, 0.06, 0, 0.75, -0.87, 0xcdb9a0],
    [0.7, 0.13, 0.34, -0.42, 0.58, -0.68, 0xffffff],
    [0.7, 0.13, 0.34, 0.42, 0.58, -0.68, 0xffffff],
    [1.84, 0.05, 1.2, 0, 0.54, 0.35, 0x8fa9c9],
    [1.86, 0.06, 0.28, 0, 0.56, 0.86, 0x6f8db3]
  ], colores: { grupos: [[0, 2], [3], [6], [7]], paleta: [
    [0xd9c4a8, 0xcdb9a0, 0x8fa9c9, 0x6f8db3], [0x8b5a3c, 0xa8794f, 0xe8b4bd, 0xd98a9a], [0xf2efe9, 0xe0d8cc, 0x93b884, 0x6f9a5f], [0x3d3d3d, 0x5a5a5a, 0xf2d06b, 0xd9b04a]
  ]}},

  { id: 'sofa-dos', categoria: 'muebles', nombre: 'Sofá de dos plazas', precio: 200, ancho: 3, fondo: 2, piezas: [
    [1.35, 0.38, 0.8, 0, 0.19, 0.05, 0xd98a6a],
    [1.35, 0.5, 0.18, 0, 0.55, -0.36, 0xc4775a],
    [0.16, 0.55, 0.8, -0.6, 0.29, 0.05, 0xc4775a],
    [0.16, 0.55, 0.8, 0.6, 0.29, 0.05, 0xc4775a],
    [0.5, 0.1, 0.56, -0.26, 0.43, 0.08, 0xe8a07f],
    [0.5, 0.1, 0.56, 0.26, 0.43, 0.08, 0xe8a07f],
    [0.05, 0.1, 0.05, -0.6, 0.02, 0.38, 0x5a3d2a, 'cil'],
    [0.05, 0.1, 0.05, 0.6, 0.02, 0.38, 0x5a3d2a, 'cil']
  ], colores: { grupos: [[0], [1, 2, 3], [4, 5]], paleta: [
    [0xd98a6a, 0xc4775a, 0xe8a07f], [0x6b9e8a, 0x5a8a77, 0x84b5a1], [0x9a8bc4, 0x8576b0, 0xb3a6d9], [0xe6d5b8, 0xd4c2a3, 0xf2e6d0], [0x4a4a52, 0x3a3a42, 0x62626c]
  ]}},

  { id: 'butaca', categoria: 'muebles', nombre: 'Butaca de lectura', precio: 170, ancho: 2, fondo: 2, piezas: [
    [0.72, 0.32, 0.7, 0, 0.26, 0.04, 0x7a9e6b],
    [0.72, 0.62, 0.16, 0, 0.62, -0.3, 0x6a8c5c],
    [0.12, 0.42, 0.66, -0.33, 0.42, 0.04, 0x6a8c5c],
    [0.12, 0.42, 0.66, 0.33, 0.42, 0.04, 0x6a8c5c],
    [0.52, 0.08, 0.52, 0, 0.45, 0.08, 0x93b884],
    [0.04, 0.12, 0.04, -0.3, 0.05, 0.3, 0x5a3d2a, 'cil'],
    [0.04, 0.12, 0.04, 0.3, 0.05, 0.3, 0x5a3d2a, 'cil'],
    [0.04, 0.12, 0.04, -0.3, 0.05, -0.28, 0x5a3d2a, 'cil'],
    [0.04, 0.12, 0.04, 0.3, 0.05, -0.28, 0x5a3d2a, 'cil']
  ], colores: { grupos: [[0], [1, 2, 3], [4]], paleta: [
    [0x7a9e6b, 0x6a8c5c, 0x93b884], [0xb5524a, 0x9e443d, 0xcc6a61], [0xe2bb6a, 0xd1a34a, 0xf0d08c], [0x5d7fa1, 0x4e6d8c, 0x7fa3c6]
  ]}},

  { id: 'mesa-centro', categoria: 'muebles', nombre: 'Mesa de centro', precio: 90, ancho: 2, fondo: 1, soporte: 0.42, piezas: [
    [0.95, 0.05, 0.48, 0, 0.4, 0, 0xc49a6c],
    [0.85, 0.03, 0.4, 0, 0.14, 0, 0xc49a6c],
    [0.05, 0.4, 0.05, -0.42, 0.2, -0.19, 0x3d3d3d, 'cil'],
    [0.05, 0.4, 0.05, 0.42, 0.2, -0.19, 0x3d3d3d, 'cil'],
    [0.05, 0.4, 0.05, -0.42, 0.2, 0.19, 0x3d3d3d, 'cil'],
    [0.05, 0.4, 0.05, 0.42, 0.2, 0.19, 0x3d3d3d, 'cil'],
    [0.2, 0.06, 0.15, 0.2, 0.19, 0, 0xe58f9e]
  ], colores: { grupos: [[0, 1], [2, 3, 4, 5]], paleta: [
    [0xc49a6c, 0x3d3d3d], [0xf2efe9, 0xd9b98c], [0x3d3d3d, 0xb08d57], [0xdfeef5, 0xc9c9c9]
  ]}},

  { id: 'libreria', categoria: 'muebles', nombre: 'Librería', precio: 220, ancho: 2, fondo: 1, piezas: [
    [0.96, 1.8, 0.04, 0, 0.9, -0.2, 0xe8dccb],
    [0.04, 1.8, 0.42, -0.46, 0.9, 0, 0xe8dccb],
    [0.04, 1.8, 0.42, 0.46, 0.9, 0, 0xe8dccb],
    [0.96, 0.04, 0.42, 0, 0.02, 0, 0xe8dccb],
    [0.96, 0.04, 0.42, 0, 0.6, 0, 0xe8dccb],
    [0.96, 0.04, 0.42, 0, 1.2, 0, 0xe8dccb],
    [0.96, 0.04, 0.42, 0, 1.8, 0, 0xe8dccb],
    [0.08, 0.42, 0.3, -0.35, 0.25, 0, 0xc0504d],
    [0.07, 0.38, 0.3, -0.27, 0.23, 0, 0x4f81bd],
    [0.09, 0.44, 0.3, -0.18, 0.26, 0, 0xf2c14e],
    [0.07, 0.36, 0.3, -0.09, 0.22, 0, 0x6db35a],
    [0.24, 0.3, 0.3, 0.25, 0.19, 0, 0x9a8bc4, 'esfera'],
    [0.08, 0.4, 0.3, 0.3, 0.84, 0, 0x8b5a3c],
    [0.07, 0.42, 0.3, 0.21, 0.85, 0, 0xe58f9e],
    [0.08, 0.38, 0.3, 0.12, 0.83, 0, 0x5a9fd6],
    [0.16, 0.22, 0.16, -0.28, 0.73, 0, 0x6db35a, 'esfera'],
    [0.14, 0.14, 0.14, -0.28, 0.66, 0, 0xc96f4a, 'cil'],
    [0.08, 0.44, 0.3, -0.36, 1.46, 0, 0x3d3d3d],
    [0.07, 0.4, 0.3, -0.28, 1.44, 0, 0xf2efe9],
    [0.08, 0.42, 0.3, -0.19, 1.45, 0, 0xc0504d],
    [0.3, 0.05, 0.24, 0.24, 1.25, 0, 0x4f81bd],
    [0.28, 0.05, 0.24, 0.24, 1.3, 0, 0xf2c14e]
  ], colores: { grupos: [[0, 1, 2, 3, 4, 5, 6]], paleta: [[0xe8dccb], [0xa8794f], [0x3d3d3d], [0xf2efe9], [0x9bb8d9]] }},

  { id: 'taburete', categoria: 'muebles', nombre: 'Taburete alto', precio: 55, ancho: 1, fondo: 1, soporte: 0.72, piezas: [
    [0.34, 0.05, 0.34, 0, 0.7, 0, 0xd9b98c, 'cil'],
    [0.03, 0.68, 0.03, -0.12, 0.34, -0.12, 0x3d3d3d, 'cil'],
    [0.03, 0.68, 0.03, 0.12, 0.34, -0.12, 0x3d3d3d, 'cil'],
    [0.03, 0.68, 0.03, -0.12, 0.34, 0.12, 0x3d3d3d, 'cil'],
    [0.03, 0.68, 0.03, 0.12, 0.34, 0.12, 0x3d3d3d, 'cil'],
    [0.3, 0.02, 0.3, 0, 0.25, 0, 0x3d3d3d, 'cil']
  ], colores: { grupos: [[0]], paleta: [[0xd9b98c], [0xe58f9e], [0x5a9fd6], [0xf2d06b], [0x3d3d3d]] }},

  { id: 'recibidor', categoria: 'muebles', nombre: 'Mueble recibidor', precio: 130, ancho: 2, fondo: 1, soporte: 0.82, piezas: [
    [0.96, 0.7, 0.36, 0, 0.43, 0, 0xf2efe9],
    [0.98, 0.04, 0.38, 0, 0.8, 0, 0xc49a6c],
    [0.04, 0.1, 0.04, -0.42, 0.04, 0.14, 0xc49a6c, 'cil'],
    [0.04, 0.1, 0.04, 0.42, 0.04, 0.14, 0xc49a6c, 'cil'],
    [0.04, 0.1, 0.04, -0.42, 0.04, -0.14, 0xc49a6c, 'cil'],
    [0.04, 0.1, 0.04, 0.42, 0.04, -0.14, 0xc49a6c, 'cil'],
    [0.002, 0.6, 0.002, 0, 0.43, 0.181, 0xd8d2c8],
    [0.03, 0.03, 0.02, -0.06, 0.45, 0.19, 0xc9a35a, 'esfera'],
    [0.03, 0.03, 0.02, 0.06, 0.45, 0.19, 0xc9a35a, 'esfera'],
    [0.2, 0.05, 0.2, 0.28, 0.845, 0, 0xc96f4a, 'cil'],
    [0.06, 0.02, 0.04, 0.26, 0.875, 0.02, 0xc9a35a]
  ], colores: { grupos: [[0], [1, 2, 3, 4, 5]], paleta: [[0xf2efe9, 0xc49a6c], [0x6b8fb3, 0xf2efe9], [0x3d3d3d, 0xc49a6c], [0xa8d8c8, 0xf2efe9], [0xe8b4bd, 0xf2efe9]] }},

  { id: 'perchero', categoria: 'muebles', nombre: 'Perchero', precio: 60, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.04, 0.3, 0, 0.02, 0, 0x8b5a3c, 'cil'],
    [0.04, 1.6, 0.04, 0, 0.82, 0, 0x8b5a3c, 'cil'],
    [0.03, 0.22, 0.03, 0, 1.55, 0, 0x8b5a3c, 'cil', { rz: PI / 2 }],
    [0.03, 0.22, 0.03, 0, 1.55, 0, 0x8b5a3c, 'cil', { rx: PI / 2 }],
    [0.26, 0.5, 0.12, 0.1, 1.25, 0.04, 0xc0504d, { rz: 0.1 }],
    [0.22, 0.12, 0.22, -0.02, 1.66, 0, 0x3d3d3d, 'cil'],
    [0.3, 0.02, 0.3, -0.02, 1.6, 0, 0x3d3d3d, 'cil']
  ], colores: { grupos: [[4]], paleta: [[0xc0504d], [0x5d7fa1], [0xe2bb6a], [0x6a8c5c]] }},

  { id: 'monstera', categoria: 'deco', nombre: 'Monstera', precio: 85, ancho: 1, fondo: 1, piezas: [
    [0.34, 0.34, 0.34, 0, 0.17, 0, 0xf2efe9, 'cil'],
    [0.03, 0.6, 0.03, 0, 0.6, 0, 0x4f7a3a, 'cil'],
    [0.42, 0.04, 0.3, -0.18, 0.86, 0.05, 0x3f8f4a, 'esfera', { rz: 0.5 }],
    [0.4, 0.04, 0.3, 0.2, 0.95, -0.04, 0x47a052, 'esfera', { rz: -0.5 }],
    [0.36, 0.04, 0.28, 0.02, 1.08, 0.14, 0x3f8f4a, 'esfera', { rx: -0.5 }],
    [0.34, 0.04, 0.3, -0.04, 0.78, -0.18, 0x47a052, 'esfera', { rx: 0.6 }],
    [0.3, 0.04, 0.24, 0.16, 0.7, 0.16, 0x52ad5c, 'esfera', { rz: -0.8 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0xc96f4a], [0x3d3d3d], [0xd9b98c]] }},

  { id: 'bonsai', categoria: 'deco', nombre: 'Bonsái', enTienda: false, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.32, 0.08, 0.22, 0, 0.04, 0, 0x6a4a3a],
    [0.04, 0.2, 0.04, 0, 0.17, 0, 0x7a5a3a, 'cil', { rz: 0.3 }],
    [0.04, 0.14, 0.04, 0.05, 0.3, 0, 0x7a5a3a, 'cil', { rz: -0.6 }],
    [0.2, 0.1, 0.16, -0.05, 0.3, 0, 0x5a9e4b, 'esfera'],
    [0.18, 0.09, 0.14, 0.1, 0.38, 0.02, 0x6db35a, 'esfera'],
    [0.14, 0.08, 0.12, -0.02, 0.43, -0.02, 0x5a9e4b, 'esfera']
  ]},

  { id: 'tocadiscos', categoria: 'deco', nombre: 'Tocadiscos', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.42, 0.1, 0.34, 0, 0.05, 0, 0x8b5a3c],
    [0.3, 0.012, 0.3, -0.04, 0.106, 0, 0x1a1a1a, 'cil'],
    [0.09, 0.014, 0.09, -0.04, 0.108, 0, 0xe05050, 'cil'],
    [0.02, 0.02, 0.18, 0.15, 0.12, 0.02, 0xc9c9c9, { ry: 0.3 }],
    [0.4, 0.012, 0.32, 0, 0.165, -0.16, 0xdfeef5, { transparente: 0.4, rx: -1.2 }]
  ], colores: { grupos: [[0]], paleta: [[0x8b5a3c], [0xf2efe9], [0x3d3d3d], [0x7fa3c6], [0xe58f9e]] }},

  { id: 'lampara-arco', categoria: 'deco', nombre: 'Lámpara de arco', precio: 150, ancho: 2, fondo: 1, piezas: [
    [0.28, 0.06, 0.28, -0.35, 0.03, 0, 0xdfe2e6, 'cil', { metal: 0.2, rugosidad: 0.3 }],
    [0.03, 1.5, 0.03, -0.35, 0.78, 0, 0xc9a35a, 'cil', { metal: 0.6, rugosidad: 0.3 }],
    [0.03, 0.75, 0.03, -0.08, 1.62, 0, 0xc9a35a, 'cil', { rz: -1.0, metal: 0.6, rugosidad: 0.3 }],
    [0.32, 0.22, 0.32, 0.2, 1.5, 0, 0xfff1c9, 'cono']
  ], encendible: { piezas: [3], luz: 1.3, intensidad: 2, inicial: true },
  colores: { grupos: [[1, 2]], paleta: [[0xc9a35a], [0x3d3d3d], [0xf2efe9], [0xb5524a]] }},

  { id: 'reloj-pie', categoria: 'deco', nombre: 'Reloj de pie', enTienda: false, rareza: 'epico', ancho: 1, fondo: 1, piezas: [
    [0.42, 1.8, 0.3, 0, 0.9, -0.02, 0x6a3f24],
    [0.34, 0.02, 0.34, 0, 1.5, 0.135, 0xf2e6d0, 'cil', { rx: PI / 2 }],
    [0.012, 0.12, 0.01, 0, 1.54, 0.15, 0x222222],
    [0.08, 0.012, 0.01, 0.03, 1.5, 0.15, 0x222222],
    [0.28, 0.8, 0.02, 0, 0.75, 0.135, 0x2a1a10, { transparente: 0.55 }],
    [0.015, 0.5, 0.015, 0, 0.86, 0.11, 0xc9a35a, 'cil', { metal: 0.7, rugosidad: 0.3 }],
    [0.12, 0.03, 0.12, 0, 0.6, 0.11, 0xe0c060, 'cil', { rx: PI / 2, metal: 0.7, rugosidad: 0.3 }],
    [0.48, 0.1, 0.34, 0, 1.82, -0.02, 0x5a341d]
  ], colores: { grupos: [[0, 7]], paleta: [[0x6a3f24, 0x5a341d], [0x1a1a1a, 0x111111], [0xf2efe9, 0xe0d8cc], [0x6b8fb3, 0x5d7fa1]] }},

  { id: 'neon-corazon', categoria: 'deco', nombre: 'Neón de corazón', enTienda: false, rareza: 'epico', ancho: 1, fondo: 1, piezas: [
    [0.5, 0.04, 0.4, 0, 0.02, 0, 0x222222],
    [0.04, 0.6, 0.04, 0, 0.32, -0.12, 0x222222, 'cil'],
    [0.5, 0.46, 0.08, 0, 0.82, -0.1, 0xff4fa3, 'corazon', { brillo: true }]
  ], encendible: { piezas: [2], brillo: 0xff4fa3, luz: 0.85, intensidad: 1.6, colorLuz: 0xff4fa3, inicial: true },
  colores: { grupos: [[2]], paleta: [[0xff4fa3], [0x4fd8ff], [0xb36bff], [0xffd23f]] }},

  { id: 'consola', categoria: 'deco', nombre: 'Videoconsola', precio: 160, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.08, 0.26, 0, 0.04, 0, 0xf2efe9],
    [0.3, 0.012, 0.2, 0, 0.086, 0, 0x3d3d3d],
    [0.06, 0.01, 0.01, 0.1, 0.05, 0.131, 0x4fd8ff, { brillo: true }],
    [0.16, 0.04, 0.09, -0.05, 0.11, 0.06, 0x3d3d3d, { ry: 0.3 }],
    [0.16, 0.04, 0.09, 0.12, 0.11, 0.06, 0xe05050, { ry: -0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x1a1a1a], [0xb36bff], [0xe05050]] }},

  { id: 'hamaca', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Hamaca', precio: 230, ancho: 4, fondo: 2, piezas: [
    [0.08, 1.5, 0.08, -0.9, 0.75, 0, 0x8a5a3c, 'cil'],
    [0.08, 1.5, 0.08, 0.9, 0.75, 0, 0x8a5a3c, 'cil'],
    [1.45, 0.2, 0.6, 0, 0.6, 0, 0xf2d06b, 'esfera'],
    [0.02, 0.82, 0.02, -0.78, 1.02, 0, 0xd9c29a, 'cil', { rz: 0.31 }],
    [0.02, 0.82, 0.02, 0.78, 1.02, 0, 0xd9c29a, 'cil', { rz: -0.31 }],
    [0.36, 0.12, 0.26, 0.48, 0.74, 0, 0xffffff, 'esfera']
  ], colores: { grupos: [[2]], paleta: [[0xf2d06b], [0xe05050], [0x5a9fd6], [0x6cc08a], [0xf2efe9]] }},

  { id: 'gnomo', categoria: 'exterior', exterior: true, nombre: 'Gnomo de jardín', enTienda: false, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.24, 0.26, 0.2, 0, 0.13, 0, 0x5a9fd6, 'esfera'],
    [0.16, 0.16, 0.15, 0, 0.32, 0, 0xf2c9a0, 'esfera'],
    [0.14, 0.14, 0.1, 0, 0.27, 0.05, 0xf2efe9, 'esfera'],
    [0.18, 0.3, 0.18, 0, 0.52, 0, 0xe05050, 'cono'],
    [0.04, 0.04, 0.04, 0, 0.33, 0.08, 0xe58f9e, 'esfera']
  ]},

  { id: 'bici', categoria: 'exterior', exterior: true, nivel: 2, nombre: 'Bicicleta', precio: 200, ancho: 3, fondo: 1, piezas: [
    [0.6, 0.05, 0.6, -0.5, 0.3, 0, 0x2a2a2a, 'cil', { rx: PI / 2 }],
    [0.6, 0.05, 0.6, 0.5, 0.3, 0, 0x2a2a2a, 'cil', { rx: PI / 2 }],
    [0.48, 0.055, 0.48, -0.5, 0.3, 0, 0xd8d8d8, 'cil', { rx: PI / 2 }],
    [0.48, 0.055, 0.48, 0.5, 0.3, 0, 0xd8d8d8, 'cil', { rx: PI / 2 }],
    [0.04, 0.8, 0.04, 0, 0.52, 0, 0x5a9fd6, 'cil', { rz: PI / 2 }],
    [0.04, 0.5, 0.04, -0.15, 0.42, 0, 0x5a9fd6, 'cil', { rz: 0.6 }],
    [0.04, 0.4, 0.04, 0.45, 0.48, 0, 0x5a9fd6, 'cil', { rz: -0.3 }],
    [0.18, 0.05, 0.1, -0.2, 0.68, 0, 0x3d3d3d],
    [0.04, 0.34, 0.04, 0.5, 0.7, 0, 0x3d3d3d, 'cil', { rx: PI / 2 }],
    [0.22, 0.12, 0.2, 0.62, 0.6, 0, 0xc49a6c]
  ], colores: { grupos: [[4, 5, 6]], paleta: [[0x5a9fd6], [0xe05050], [0x6cc08a], [0xf2d06b], [0xe58f9e]] }},

  { id: 'jacuzzi', categoria: 'exterior', exterior: true, nivel: 3, nombre: 'Jacuzzi', enTienda: false, rareza: 'legendario', ancho: 3, fondo: 3, soporte: 0.62, piezas: [
    [1.4, 0.6, 1.4, 0, 0.3, 0, 0x8a6a4a],
    [1.24, 0.04, 1.24, 0, 0.57, 0, 0x6fd3f0, { transparente: 0.75, rugosidad: 0.05 }],
    [0.1, 0.05, 0.1, -0.3, 0.6, 0.2, 0xffffff, 'esfera'],
    [0.08, 0.04, 0.08, 0.25, 0.6, -0.3, 0xffffff, 'esfera'],
    [0.07, 0.04, 0.07, 0.1, 0.6, 0.35, 0xffffff, 'esfera'],
    [1.46, 0.06, 1.46, 0, 0.62, 0, 0xa8845e]
  ], encendible: { piezas: [1], brillo: 0x6fd3f0, luz: 0.7, intensidad: 1.2, colorLuz: 0x6fd3f0, inicial: true },
  colores: { grupos: [[0, 5]], paleta: [[0x8a6a4a, 0xa8845e], [0xf2efe9, 0xdfe2e6], [0x3d3d3d, 0x5a5a5a]] }},
  { id: 'encimera', categoria: 'muebles', nombre: 'Encimera con fregadero', precio: 260, ancho: 2, fondo: 1, soporte: 0.92, piezas: [
    [0.98, 0.84, 0.48, 0, 0.42, 0, 0xf2efe9],
    [1.0, 0.05, 0.5, 0, 0.865, 0, 0x9a9a9a, { rugosidad: 0.4 }],
    [0.4, 0.04, 0.32, -0.22, 0.875, 0.02, 0xcfd6dc, { metal: 0.7, rugosidad: 0.25 }],
    [0.03, 0.2, 0.03, -0.22, 0.98, -0.17, 0xcfd6dc, 'cil', { metal: 0.8, rugosidad: 0.2 }],
    [0.03, 0.03, 0.12, -0.22, 1.07, -0.12, 0xcfd6dc, { metal: 0.8, rugosidad: 0.2 }],
    [0.002, 0.7, 0.002, 0, 0.42, 0.241, 0xd8d2c8],
    [0.1, 0.02, 0.02, -0.1, 0.65, 0.25, 0x9a9a9a],
    [0.1, 0.02, 0.02, 0.1, 0.65, 0.25, 0x9a9a9a],
    [0.24, 0.02, 0.16, 0.25, 0.9, 0, 0xc49a6c]
  ], colores: { grupos: [[0], [1]], paleta: [[0xf2efe9, 0x9a9a9a], [0x6b8fb3, 0xf2efe9], [0x7a9e6b, 0xd9c4a8], [0x3d3d3d, 0xc49a6c], [0xe8b4bd, 0xf2efe9]] }},

  { id: 'isla', categoria: 'muebles', nombre: 'Isla de cocina', precio: 420, ancho: 3, fondo: 2, soporte: 0.94, piezas: [
    [1.3, 0.86, 0.6, 0, 0.43, -0.05, 0x6b8fb3],
    [1.44, 0.06, 0.86, 0, 0.89, 0.05, 0xf2efe9, { rugosidad: 0.3 }],
    [0.002, 0.7, 0.002, -0.32, 0.43, 0.251, 0x4e6d8c],
    [0.002, 0.7, 0.002, 0.32, 0.43, 0.251, 0x4e6d8c],
    [0.3, 0.12, 0.3, 0.35, 0.98, -0.05, 0xc96f4a, 'cil'],
    [0.12, 0.1, 0.1, 0.3, 1.06, -0.05, 0xe05050, 'esfera'],
    [0.1, 0.1, 0.1, 0.4, 1.06, 0, 0xf2c14e, 'esfera']
  ], colores: { grupos: [[0], [1]], paleta: [[0x6b8fb3, 0xf2efe9], [0x7a9e6b, 0xf2efe9], [0xf2efe9, 0x3d3d3d], [0x3d3d3d, 0xd9b98c], [0xe8b4bd, 0xf2efe9]] }},

  { id: 'microondas', categoria: 'deco', nombre: 'Microondas', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.44, 0.26, 0.32, 0, 0.13, 0, 0xf2efe9],
    [0.28, 0.18, 0.01, -0.05, 0.13, 0.161, 0x2a2a2a, { transparente: 0.8 }],
    [0.08, 0.18, 0.01, 0.16, 0.13, 0.161, 0x9a9a9a],
    [0.05, 0.02, 0.005, 0.16, 0.18, 0.168, 0x4fd88a, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x3d3d3d], [0xe05050], [0x9bd9c4]] }},

  { id: 'cafetera', categoria: 'deco', nombre: 'Cafetera', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.26, 0.04, 0.22, 0, 0.02, 0, 0x2a2a2a],
    [0.24, 0.36, 0.08, 0, 0.2, -0.07, 0xc0504d],
    [0.24, 0.08, 0.2, 0, 0.36, -0.01, 0xc0504d],
    [0.03, 0.04, 0.03, 0, 0.3, 0.03, 0x2a2a2a, 'cil'],
    [0.09, 0.08, 0.09, 0, 0.08, 0.04, 0xf2efe9, 'cil']
  ], colores: { grupos: [[1, 2]], paleta: [[0xc0504d], [0x3d3d3d], [0xcfd6dc], [0xf2d06b], [0x9bd9c4]] }},

  { id: 'especiero', categoria: 'deco', nombre: 'Especiero', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.4, 0.03, 0.14, 0, 0.015, 0, 0xc49a6c],
    [0.4, 0.03, 0.14, 0, 0.2, 0, 0xc49a6c],
    [0.02, 0.22, 0.14, -0.19, 0.11, 0, 0xc49a6c],
    [0.02, 0.22, 0.14, 0.19, 0.11, 0, 0xc49a6c],
    [0.07, 0.14, 0.07, -0.13, 0.1, 0, 0xe05050, 'cil'],
    [0.07, 0.14, 0.07, -0.04, 0.1, 0, 0x6db35a, 'cil'],
    [0.07, 0.14, 0.07, 0.05, 0.1, 0, 0xf2c14e, 'cil'],
    [0.07, 0.14, 0.07, 0.14, 0.1, 0, 0x8b5a3c, 'cil'],
    [0.07, 0.12, 0.07, -0.08, 0.28, 0, 0xf2efe9, 'cil'],
    [0.07, 0.12, 0.07, 0.08, 0.28, 0, 0x3d3d3d, 'cil']
  ]},

  { id: 'frutero', categoria: 'deco', nombre: 'Frutero', precio: 40, ancho: 1, fondo: 1, piezas: [
    [0.34, 0.08, 0.34, 0, 0.04, 0, 0xd9b98c, 'cil'],
    [0.13, 0.13, 0.13, -0.06, 0.13, 0, 0xe05050, 'esfera'],
    [0.12, 0.12, 0.12, 0.07, 0.13, 0.04, 0xf2a03a, 'esfera'],
    [0.22, 0.06, 0.07, 0.02, 0.15, -0.06, 0xf2d06b, 'esfera', { rz: 0.4 }],
    [0.11, 0.11, 0.11, 0.0, 0.22, 0.0, 0x6db35a, 'esfera']
  ]},

  { id: 'banera', categoria: 'muebles', nombre: 'Bañera', precio: 520, ancho: 2, fondo: 4, piezas: [
    [0.9, 0.55, 1.7, 0, 0.3, 0, 0xf6f6f4, { rugosidad: 0.25 }],
    [0.76, 0.02, 1.56, 0, 0.5, 0, 0x8fd3f4, { transparente: 0.75, rugosidad: 0.05 }],
    [0.16, 0.08, 0.12, -0.15, 0.53, 0.3, 0xffffff, 'esfera'],
    [0.2, 0.08, 0.14, 0.12, 0.53, 0.1, 0xffffff, 'esfera'],
    [0.14, 0.07, 0.1, 0.05, 0.53, 0.5, 0xffffff, 'esfera'],
    [0.03, 0.2, 0.03, 0, 0.68, -0.8, 0xcfd6dc, 'cil', { metal: 0.8, rugosidad: 0.2 }],
    [0.12, 0.1, 0.1, 0.2, 0.55, -0.3, 0xf2d06b, 'esfera'],
    [0.06, 0.12, 0.06, -0.36, 0.08, 0.72, 0xc9a35a, 'esfera'],
    [0.06, 0.12, 0.06, 0.36, 0.08, 0.72, 0xc9a35a, 'esfera'],
    [0.06, 0.12, 0.06, -0.36, 0.08, -0.72, 0xc9a35a, 'esfera'],
    [0.06, 0.12, 0.06, 0.36, 0.08, -0.72, 0xc9a35a, 'esfera']
  ], colores: { grupos: [[0]], paleta: [[0xf6f6f4], [0xe8b4bd], [0x9bd9c4], [0x3d3d3d]] }},

  { id: 'lavabo', categoria: 'muebles', nombre: 'Lavabo con espejo', precio: 240, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.7, 0.42, 0, 0.35, 0, 0xc49a6c],
    [0.84, 0.06, 0.46, 0, 0.73, 0, 0xf6f6f4],
    [0.4, 0.08, 0.3, 0, 0.79, 0.02, 0xffffff, 'cil'],
    [0.03, 0.14, 0.03, 0, 0.84, -0.15, 0xcfd6dc, 'cil', { metal: 0.8, rugosidad: 0.2 }],
    [0.6, 0.8, 0.03, 0, 1.4, -0.2, 0xc9a35a],
    [0.54, 0.74, 0.01, 0, 1.4, -0.18, 0xdfeef5, { metal: 0.6, rugosidad: 0.08 }],
    [0.06, 0.12, 0.06, 0.3, 0.82, 0.08, 0xe58f9e, 'cil'],
    [0.06, 0.1, 0.06, -0.3, 0.81, 0.06, 0x9bd9c4, 'cil']
  ], colores: { grupos: [[0], [4]], paleta: [[0xc49a6c, 0xc9a35a], [0xf2efe9, 0xf2efe9], [0x6b8fb3, 0xcfd6dc], [0x3d3d3d, 0x3d3d3d]] }},

  { id: 'inodoro', categoria: 'muebles', nombre: 'Inodoro', precio: 180, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.38, 0.4, 0, 0.19, 0.04, 0xf6f6f4, 'esfera'],
    [0.26, 0.2, 0.3, 0, 0.12, 0.04, 0xf6f6f4, 'cil'],
    [0.32, 0.03, 0.36, 0, 0.4, 0.05, 0xf6f6f4, 'cil'],
    [0.36, 0.38, 0.14, 0, 0.55, -0.17, 0xf6f6f4],
    [0.06, 0.02, 0.03, 0.1, 0.75, -0.17, 0xcfd6dc]
  ], colores: { grupos: [[2]], paleta: [[0xf6f6f4], [0xc49a6c], [0xe8b4bd], [0x3d3d3d]] }},

  { id: 'toallero', categoria: 'deco', nombre: 'Toallero', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.03, 0.2, 0, 0.015, 0, 0xcfd6dc, { metal: 0.7, rugosidad: 0.3 }],
    [0.03, 1.0, 0.03, -0.12, 0.5, 0, 0xcfd6dc, 'cil', { metal: 0.7, rugosidad: 0.3 }],
    [0.03, 1.0, 0.03, 0.12, 0.5, 0, 0xcfd6dc, 'cil', { metal: 0.7, rugosidad: 0.3 }],
    [0.03, 0.27, 0.03, 0, 0.95, 0, 0xcfd6dc, 'cil', { rz: PI / 2, metal: 0.7, rugosidad: 0.3 }],
    [0.28, 0.5, 0.06, 0, 0.72, 0, 0x9bd9c4],
    [0.22, 0.3, 0.05, 0, 0.36, 0.01, 0xe8b4bd]
  ], colores: { grupos: [[4], [5]], paleta: [[0x9bd9c4, 0xe8b4bd], [0xf2efe9, 0x6b8fb3], [0xf2d06b, 0xf2efe9], [0xb39ddb, 0xf2efe9]] }},

  { id: 'alfombra-bano', categoria: 'deco', nombre: 'Alfombrilla de baño', precio: 35, suelo: true, ancho: 2, fondo: 1, piezas: [
    [0.8, 0.02, 0.45, 0, 0.01, 0, 0x9bd9c4]
  ], colores: { grupos: [[0]], paleta: [[0x9bd9c4], [0xe8b4bd], [0xf2efe9], [0xb39ddb], [0xf2d06b]] }},

  { id: 'pecera', categoria: 'mascotas', nombre: 'Pecera redonda', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.34, 0.36, 0, 0.19, 0, 0x9fdcf5, 'esfera', { transparente: 0.4, rugosidad: 0.05 }],
    [0.3, 0.04, 0.3, 0, 0.03, 0, 0xe8d8a8, 'cil'],
    [0.07, 0.05, 0.03, -0.04, 0.2, 0, 0xff8c42, 'esfera'],
    [0.06, 0.04, 0.03, 0.06, 0.15, 0.03, 0xf2d06b, 'esfera'],
    [0.03, 0.12, 0.03, 0.06, 0.1, -0.06, 0x5aa86a, 'cil']
  ]},

  { id: 'jaula', categoria: 'mascotas', nombre: 'Jaula de pájaro', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.04, 0.3, 0, 0.02, 0, 0xc9a35a, 'cil'],
    [0.02, 1.1, 0.02, 0, 0.55, 0, 0xc9a35a, 'cil'],
    [0.36, 0.04, 0.36, 0, 1.12, 0, 0xc9a35a, 'cil'],
    [0.34, 0.42, 0.34, 0, 1.35, 0, 0xc9a35a, 'cil', { transparente: 0.25, metal: 0.6 }],
    [0.3, 0.14, 0.3, 0, 1.62, 0, 0xc9a35a, 'cono'],
    [0.02, 0.2, 0.02, 0, 1.28, 0, 0xa8794f, 'cil', { rz: PI / 2 }],
    [0.09, 0.09, 0.08, 0, 1.36, 0, 0x6cc0e8, 'esfera'],
    [0.03, 0.02, 0.03, 0.04, 1.37, 0.03, 0xf2a03a, 'cono', { rz: -PI / 2 }]
  ], colores: { grupos: [[6]], paleta: [[0x6cc0e8], [0xf2d06b], [0x6cc08a], [0xe05050]] }},

  { id: 'torre-gato', categoria: 'mascotas', nombre: 'Torre para gatos', precio: 300, ancho: 2, fondo: 2, soporte: 1.42, camaMascota: true, alturaCama: 1.53, piezas: [
    [0.9, 0.06, 0.9, 0, 0.03, 0, 0xd9c29a],
    [0.12, 1.4, 0.12, -0.25, 0.73, -0.25, 0xc9a66b, 'cil'],
    [0.12, 0.9, 0.12, 0.25, 0.48, 0.25, 0xc9a66b, 'cil'],
    [0.5, 0.36, 0.5, -0.2, 0.25, 0.15, 0xd9c29a],
    [0.18, 0.2, 0.02, -0.2, 0.24, 0.401, 0x3b2f26, 'cil', { rx: PI / 2 }],
    [0.46, 0.05, 0.46, 0.22, 0.93, 0.22, 0xd9c29a],
    [0.5, 0.05, 0.5, -0.22, 1.42, -0.22, 0xd9c29a],
    [0.4, 0.1, 0.4, -0.22, 1.48, -0.22, 0xe8b4bd, 'cil'],
    [0.008, 0.25, 0.008, 0.36, 0.8, 0.22, 0xf0eae1, 'cil'],
    [0.07, 0.07, 0.07, 0.36, 0.66, 0.22, 0xe58f9e, 'esfera']
  ], colores: { grupos: [[0, 3, 5, 6], [7]], paleta: [[0xd9c29a, 0xe8b4bd], [0x9a9a9a, 0x9bd9c4], [0xf2efe9, 0xb39ddb], [0x6a4a3a, 0xf2d06b]] }},

  { id: 'tulipanes', categoria: 'temporada', temporada: 'primavera', enTienda: false, nombre: 'Jarrón de tulipanes', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.2, 0.3, 0.2, 0, 0.15, 0, 0x8fd3f4, 'cil', { arriba: 0.75, transparente: 0.55, rugosidad: 0.1 }],
    [0.15, 0.012, 0.15, 0, 0.23, 0, 0x9fd8f0, 'cil', { transparente: 0.5 }],
    [0.014, 0.36, 0.014, -0.045, 0.45, 0.01, 0x4f9a4a, 'cil', { rz: 0.18 }],
    [0.014, 0.4, 0.014, 0.02, 0.47, 0.03, 0x4f9a4a, 'cil', { rz: -0.08 }],
    [0.014, 0.34, 0.014, 0.05, 0.44, -0.03, 0x4f9a4a, 'cil', { rz: -0.22 }],
    [0.014, 0.3, 0.014, -0.02, 0.42, -0.05, 0x4f9a4a, 'cil', { rx: 0.2 }],
    [0.08, 0.11, 0.08, -0.08, 0.66, 0.01, 0xf04f7a, 'cil', { arriba: 1.25, rz: 0.18 }],
    [0.085, 0.06, 0.085, -0.077, 0.6, 0.01, 0xf04f7a, 'esfera'],
    [0.08, 0.11, 0.08, 0.03, 0.71, 0.03, 0xf7c548, 'cil', { arriba: 1.25, rz: -0.08 }],
    [0.085, 0.06, 0.085, 0.032, 0.65, 0.03, 0xf7c548, 'esfera'],
    [0.08, 0.11, 0.08, 0.1, 0.64, -0.03, 0xb36bff, 'cil', { arriba: 1.25, rz: -0.22 }],
    [0.085, 0.06, 0.085, 0.097, 0.58, -0.03, 0xb36bff, 'esfera'],
    [0.08, 0.11, 0.08, -0.02, 0.6, -0.1, 0xff8c5a, 'cil', { arriba: 1.25, rx: 0.2 }],
    [0.085, 0.06, 0.085, -0.02, 0.545, -0.09, 0xff8c5a, 'esfera'],
    [0.05, 0.26, 0.02, -0.08, 0.36, 0.06, 0x5aa86a, 'esfera', { rz: 0.5 }],
    [0.05, 0.24, 0.02, 0.08, 0.35, -0.05, 0x5aa86a, 'esfera', { rz: -0.5 }]
  ]},
  { id: 'cometa', categoria: 'temporada', temporada: 'primavera', enTienda: false, nombre: 'Cometa de colores', precio: 80, ancho: 1, fondo: 1, piezas: [
    [0.16, 0.03, 0.16, 0, 0.015, 0, 0x8b5a3c, 'cil'],
    [0.018, 1.0, 0.018, 0, 0.5, 0, 0x8b5a3c, 'cil'],
    [0.38, 0.38, 0.015, 0, 1.18, 0, 0xe05050, { rz: PI / 4 }],
    [0.19, 0.19, 0.018, 0.067, 1.247, 0, 0xf2d06b, { rz: PI / 4 }],
    [0.19, 0.19, 0.018, -0.067, 1.113, 0, 0x5a9fd6, { rz: PI / 4 }],
    [0.012, 0.54, 0.012, 0, 1.18, 0.012, 0xfaf1e2, 'cil'],
    [0.38, 0.012, 0.012, 0, 1.18, 0.012, 0xfaf1e2, 'cil', { rz: PI / 2 }],
    [0.008, 0.3, 0.008, 0.02, 0.8, 0.01, 0xfaf1e2, 'cil', { rz: -0.15 }],
    [0.07, 0.035, 0.012, 0.04, 0.74, 0.012, 0x6db35a, 'esfera'],
    [0.07, 0.035, 0.012, 0.0, 0.62, 0.012, 0xf2a03a, 'esfera'],
    [0.07, 0.035, 0.012, 0.03, 0.5, 0.012, 0xe58f9e, 'esfera']
  ]},
  { id: 'regadera', categoria: 'temporada', temporada: 'primavera', enTienda: false, nombre: 'Regadera con flores', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.26, 0.24, 0.26, 0, 0.12, 0, 0x7fb8a8, 'cil', { metal: 0.3, rugosidad: 0.4 }],
    [0.27, 0.27, 0.4, 0, 0.24, 0, 0x6aa394, 'toro', { rx: PI / 2, tubo: 0.06 }],
    [0.03, 0.3, 0.03, 0.2, 0.25, 0, 0x7fb8a8, 'cil', { rz: -0.9, metal: 0.3 }],
    [0.07, 0.04, 0.07, 0.33, 0.35, 0, 0x6aa394, 'cil', { rz: -0.9, arriba: 1.6 }],
    [0.22, 0.22, 0.25, -0.05, 0.3, 0, 0x6aa394, 'toro', { arco: PI, tubo: 0.08 }],
    [0.012, 0.2, 0.012, -0.04, 0.32, 0.03, 0x4f9a4a, 'cil'],
    [0.012, 0.24, 0.012, 0.03, 0.34, -0.03, 0x4f9a4a, 'cil', { rz: -0.15 }],
    [0.06, 0.06, 0.06, -0.04, 0.43, 0.03, 0xfff3c4, 'esfera'],
    [0.025, 0.025, 0.025, -0.04, 0.44, 0.06, 0xf2d06b, 'esfera'],
    [0.06, 0.06, 0.06, 0.05, 0.47, -0.04, 0xf58cb8, 'esfera'],
    [0.025, 0.025, 0.025, 0.05, 0.48, -0.01, 0xf2d06b, 'esfera']
  ]},
  { id: 'ventilador', categoria: 'temporada', temporada: 'verano', enTienda: false, nombre: 'Ventilador', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.32, 0.05, 0.32, 0, 0.025, 0, 0xf2efe9, 'cil', { arriba: 0.85 }],
    [0.035, 0.9, 0.035, 0, 0.48, 0, 0xdfe2e6, 'cil', { metal: 0.4, rugosidad: 0.3 }],
    [0.12, 0.12, 0.14, 0, 0.98, -0.07, 0xf2efe9, 'redonda'],
    [0.4, 0.09, 0.015, 0, 1.0, 0.03, 0x9bd9c4, 'esfera', { transparente: 0.9 }],
    [0.09, 0.4, 0.015, 0, 1.0, 0.03, 0x9bd9c4, 'esfera', { transparente: 0.9 }],
    [0.06, 0.04, 0.06, 0, 1.0, 0.045, 0xf2efe9, 'cil', { rx: PI / 2 }],
    [0.5, 0.5, 0.5, 0, 1.0, 0.03, 0xdfe2e6, 'toro', { tubo: 0.03, metal: 0.4 }],
    [0.5, 0.5, 0.5, 0, 1.0, 0.07, 0xdfe2e6, 'toro', { tubo: 0.02, metal: 0.4 }],
    [0.012, 0.48, 0.012, 0, 1.0, 0.075, 0xdfe2e6, 'cil'],
    [0.012, 0.48, 0.012, 0, 1.0, 0.075, 0xdfe2e6, 'cil', { rz: PI / 2 }]
  ], encendible: { piezas: [5], luz: 1.0, intensidad: 0.01, inicial: true },
  colores: { grupos: [[3, 4]], paleta: [[0x9bd9c4], [0xf4b3be], [0xf2d06b], [0x8fc7ef]] }},
  { id: 'flotador', categoria: 'temporada', temporada: 'verano', enTienda: false, nombre: 'Flotador de donut', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.5, 0.5, 0.75, 0, 0.075, 0, 0xe8b47a, 'toro', { rx: PI / 2, tubo: 0.24, rugosidad: 0.4 }],
    [0.5, 0.5, 0.5, 0, 0.125, 0, 0xf4a3be, 'toro', { rx: PI / 2, tubo: 0.25, rugosidad: 0.3 }],
    [0.05, 0.012, 0.015, 0.14, 0.18, 0.05, 0xffffff, { ry: 0.4 }],
    [0.05, 0.012, 0.015, -0.12, 0.18, -0.08, 0x5a9fd6, { ry: 1.1 }],
    [0.05, 0.012, 0.015, 0.0, 0.18, 0.17, 0xf2d06b, { ry: -0.3 }],
    [0.05, 0.012, 0.015, -0.16, 0.18, 0.1, 0x6db35a, { ry: 0.8 }],
    [0.05, 0.012, 0.015, 0.1, 0.18, -0.15, 0xe05050, { ry: 2.1 }],
    [0.05, 0.012, 0.015, 0.18, 0.18, -0.03, 0xb36bff, { ry: 1.6 }]
  ]},
  { id: 'tumbona-playa', categoria: 'temporada', temporada: 'verano', enTienda: false, nombre: 'Tumbona de playa', precio: 150, ancho: 2, fondo: 3, piezas: [
    [0.5, 0.02, 0.55, 0, 0.23, 0.27, 0x5a9fd6],
    [0.5, 0.02, 0.5, 0, 0.42, -0.16, 0x5a9fd6, { rx: 0.87 }],
    [0.5, 0.024, 0.07, 0, 0.232, 0.12, 0xffffff],
    [0.5, 0.024, 0.07, 0, 0.232, 0.42, 0xffffff],
    [0.03, 0.035, 0.57, -0.265, 0.22, 0.27, 0xc49a6c],
    [0.03, 0.035, 0.57, 0.265, 0.22, 0.27, 0xc49a6c],
    [0.03, 0.035, 0.52, -0.265, 0.41, -0.16, 0xc49a6c, { rx: 0.87 }],
    [0.03, 0.035, 0.52, 0.265, 0.41, -0.16, 0xc49a6c, { rx: 0.87 }],
    [0.03, 0.22, 0.03, -0.265, 0.11, 0.52, 0xc49a6c],
    [0.03, 0.22, 0.03, 0.265, 0.11, 0.52, 0xc49a6c],
    [0.03, 0.22, 0.03, -0.265, 0.11, 0.02, 0xc49a6c],
    [0.03, 0.22, 0.03, 0.265, 0.11, 0.02, 0xc49a6c],
    [0.32, 0.07, 0.15, 0, 0.6, -0.32, 0xfaf1e2, 'redonda', { rx: 0.87, radio: 0.45 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0x5a9fd6], [0xe05050], [0xf2d06b], [0x6cc08a]] }},
  { id: 'castanas', categoria: 'temporada', temporada: 'otono', enTienda: false, nombre: 'Cesta de castañas', precio: 70, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.16, 0.36, 0, 0.08, 0, 0xc49a5e, 'cil', { arriba: 1.22, rugosidad: 0.95 }],
    [0.44, 0.44, 0.6, 0, 0.16, 0, 0x8a6a40, 'toro', { rx: PI / 2, tubo: 0.05 }],
    [0.37, 0.37, 0.6, 0, 0.03, 0, 0x8a6a40, 'toro', { rx: PI / 2, tubo: 0.05 }],
    [0.4, 0.02, 0.4, 0, 0.152, 0, 0x4a2a16, 'cil'],
    [0.4, 0.34, 0.3, 0, 0.16, 0, 0x8a6a40, 'toro', { arco: PI, tubo: 0.06 }],
    [0.085, 0.07, 0.08, -0.08, 0.19, 0.04, 0x6a3a1e, 'esfera', { rugosidad: 0.35 }],
    [0.085, 0.07, 0.08, 0.04, 0.2, 0.07, 0x7a4524, 'esfera', { rugosidad: 0.35, rz: 0.4 }],
    [0.085, 0.07, 0.08, 0.1, 0.19, -0.04, 0x6a3a1e, 'esfera', { rugosidad: 0.35, rz: -0.3 }],
    [0.085, 0.07, 0.08, -0.03, 0.2, -0.08, 0x7a4524, 'esfera', { rugosidad: 0.35 }],
    [0.085, 0.07, 0.08, -0.11, 0.19, -0.06, 0x5e321a, 'esfera', { rugosidad: 0.35, rx: 0.4 }],
    [0.085, 0.07, 0.08, 0.0, 0.225, 0.0, 0x6a3a1e, 'esfera', { rugosidad: 0.35 }],
    [0.05, 0.025, 0.05, 0.0, 0.25, 0.02, 0xd8b48a, 'esfera'],
    [0.14, 0.24, 0.14, 0.27, 0.12, 0.08, 0xf2e6c9, 'cono', { rx: PI, rz: -0.3 }],
    [0.06, 0.05, 0.06, 0.3, 0.25, 0.09, 0x6a3a1e, 'esfera', { rugosidad: 0.35 }],
    [0.06, 0.05, 0.06, 0.25, 0.24, 0.07, 0x7a4524, 'esfera', { rugosidad: 0.35 }],
    [0.14, 0.012, 0.08, -0.24, 0.006, 0.14, 0xd9822b, 'esfera', { ry: 0.5 }],
    [0.12, 0.012, 0.07, -0.16, 0.006, 0.22, 0xc0504d, 'esfera', { ry: -0.4 }]
  ]},
  { id: 'paraguero', categoria: 'temporada', temporada: 'otono', enTienda: false, nombre: 'Paragüero', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.26, 0.5, 0.26, 0, 0.25, 0, 0x3d5a6c, 'cil', { arriba: 1.08, metal: 0.3, rugosidad: 0.35 }],
    [0.29, 0.29, 0.5, 0, 0.5, 0, 0x2c4250, 'toro', { rx: PI / 2, tubo: 0.06, metal: 0.3 }],
    [0.25, 0.01, 0.25, 0, 0.496, 0, 0x151515, 'cil'],
    [0.27, 0.02, 0.27, 0, 0.12, 0, 0xc9a35a, 'cil', { metal: 0.6, rugosidad: 0.3 }],
    [0.13, 0.52, 0.13, -0.045, 0.74, 0.0, 0xd64545, 'cono', { rx: PI, rz: 0.12 }],
    [0.07, 0.02, 0.07, -0.055, 0.82, 0.0, 0xf2efe9, 'cil', { rz: 0.12 }],
    [0.018, 0.17, 0.018, -0.07, 1.06, 0, 0x2a2a2a, 'cil', { rz: 0.12 }],
    [0.1, 0.1, 0.25, -0.12, 1.14, 0, 0x6a3f24, 'toro', { arco: PI, rz: PI, tubo: 0.16 }],
    [0.12, 0.5, 0.12, 0.05, 0.72, 0.04, 0x3f6fb3, 'cono', { rx: PI, rz: -0.12 }],
    [0.06, 0.02, 0.06, 0.06, 0.82, 0.04, 0xf2d06b, 'cil', { rz: -0.12 }],
    [0.018, 0.14, 0.018, 0.072, 1.02, 0.04, 0x2a2a2a, 'cil', { rz: -0.12 }],
    [0.04, 0.1, 0.04, 0.082, 1.13, 0.04, 0xc49a6c, 'cil', { rz: -0.12 }],
    [0.4, 0.004, 0.34, 0.03, 0.002, 0.05, 0x9fc6dc, 'esfera', { transparente: 0.5, rugosidad: 0.05 }]
  ]},
  { id: 'trineo', categoria: 'temporada', temporada: 'invierno', enTienda: false, nombre: 'Trineo de madera', precio: 140, ancho: 2, fondo: 1, piezas: [
    [0.82, 0.04, 0.12, -0.02, 0.24, -0.12, 0xb5524a, 'redonda'],
    [0.82, 0.04, 0.12, -0.02, 0.24, 0.0, 0xc0604d, 'redonda'],
    [0.82, 0.04, 0.12, -0.02, 0.24, 0.12, 0xb5524a, 'redonda'],
    [0.86, 0.025, 0.025, -0.04, 0.03, -0.17, 0x3d3d3d, { metal: 0.5 }],
    [0.86, 0.025, 0.025, -0.04, 0.03, 0.17, 0x3d3d3d, { metal: 0.5 }],
    [0.2, 0.2, 0.15, 0.39, 0.13, -0.17, 0x3d3d3d, 'toro', { arco: PI, rz: -PI / 2, tubo: 0.07, metal: 0.5 }],
    [0.2, 0.2, 0.15, 0.39, 0.13, 0.17, 0x3d3d3d, 'toro', { arco: PI, rz: -PI / 2, tubo: 0.07, metal: 0.5 }],
    [0.03, 0.2, 0.03, -0.32, 0.13, -0.15, 0x8a5a3c, 'cil'],
    [0.03, 0.2, 0.03, 0.22, 0.13, -0.15, 0x8a5a3c, 'cil'],
    [0.03, 0.2, 0.03, -0.32, 0.13, 0.15, 0x8a5a3c, 'cil'],
    [0.03, 0.2, 0.03, 0.22, 0.13, 0.15, 0x8a5a3c, 'cil'],
    [0.36, 0.05, 0.36, -0.12, 0.28, 0, 0xf2efe9, 'redonda', { radio: 0.45 }],
    [0.36, 0.012, 0.06, -0.12, 0.31, 0.0, 0xe05050],
    [0.2, 0.14, 0.16, 0.18, 0.33, 0.0, 0x5a9fd6, 'redonda'],
    [0.21, 0.02, 0.04, 0.18, 0.4, 0.0, 0xf2d06b],
    [0.04, 0.02, 0.17, 0.18, 0.4, 0.0, 0xf2d06b]
  ]},
  { id: 'chocolate', categoria: 'temporada', temporada: 'invierno', enTienda: false, nombre: 'Chocolate con churros', precio: 60, ancho: 1, fondo: 1, piezas: [
    [0.32, 0.02, 0.32, 0, 0.01, 0, 0xfaf1e2, 'cil'],
    [0.12, 0.13, 0.12, -0.06, 0.085, 0, 0xc0504d, 'cil', { arriba: 1.08 }],
    [0.11, 0.01, 0.11, -0.06, 0.15, 0, 0x4a2414, 'cil', { rugosidad: 0.3 }],
    [0.07, 0.08, 0.25, 0.0, 0.09, 0, 0xc0504d, 'toro', { arco: PI, rz: -PI / 2, tubo: 0.14 }],
    [0.04, 0.03, 0.04, -0.05, 0.16, 0.01, 0xffffff, 'esfera'],
    [0.035, 0.2, 0.035, 0.08, 0.035, 0.05, 0xd9a55a, 'redonda', { rz: PI / 2, ry: 0.4, radio: 0.45 }],
    [0.035, 0.2, 0.035, 0.1, 0.035, -0.02, 0xcf9a4e, 'redonda', { rz: PI / 2, ry: 0.1, radio: 0.45 }],
    [0.035, 0.2, 0.035, 0.07, 0.065, 0.01, 0xd9a55a, 'redonda', { rz: PI / 2, ry: 0.25, radio: 0.45 }],
    [0.2, 0.005, 0.1, 0.08, 0.072, 0.01, 0xfffbf2, { ry: 0.25, transparente: 0.5 }]
  ]},
  { id: 'mantas', categoria: 'temporada', temporada: 'invierno', enTienda: false, nombre: 'Cesta de mantas', precio: 100, ancho: 1, fondo: 1, piezas: [
    [0.4, 0.3, 0.4, 0, 0.15, 0, 0xc49a5e, 'cil', { arriba: 1.12, rugosidad: 0.95 }],
    [0.46, 0.46, 0.6, 0, 0.3, 0, 0x8a6a40, 'toro', { rx: PI / 2, tubo: 0.05 }],
    [0.38, 0.12, 0.3, 0, 0.34, 0.0, 0xc0504d, 'redonda', { rz: 0.15, radio: 0.45 }],
    [0.38, 0.012, 0.3, 0, 0.36, 0.0, 0xfaf1e2, { rz: 0.15 }],
    [0.36, 0.11, 0.28, 0.03, 0.44, -0.02, 0x6b8fb3, 'redonda', { rz: -0.1, radio: 0.45 }],
    [0.36, 0.012, 0.28, 0.03, 0.455, -0.02, 0xfaf1e2, { rz: -0.1 }],
    [0.14, 0.4, 0.04, 0.2, 0.25, 0.12, 0xc0504d, 'redonda', { rz: -0.2, radio: 0.45 }],
    [0.06, 0.04, 0.05, 0.2, 0.06, 0.13, 0xfaf1e2, 'esfera'],
    [0.06, 0.04, 0.05, 0.24, 0.06, 0.12, 0xfaf1e2, 'esfera']
  ]},

  { id: 'coche', categoria: 'muebles', nombre: 'Coche', precio: 3000, ancho: 4, fondo: 8, piezas: [
    [1.7, 0.55, 3.8, 0, 0.45, 0, 0xe05050, { rugosidad: 0.3 }],
    [1.5, 0.5, 1.9, 0, 0.95, -0.2, 0xe05050, { rugosidad: 0.3 }],
    [1.42, 0.42, 1.96, 0, 0.97, -0.2, 0x9fc6dc, { transparente: 0.7, rugosidad: 0.05 }],
    [0.62, 0.25, 0.62, -0.82, 0.31, 1.2, 0x222222, 'cil', { rz: PI / 2 }],
    [0.62, 0.25, 0.62, 0.82, 0.31, 1.2, 0x222222, 'cil', { rz: PI / 2 }],
    [0.62, 0.25, 0.62, -0.82, 0.31, -1.2, 0x222222, 'cil', { rz: PI / 2 }],
    [0.62, 0.25, 0.62, 0.82, 0.31, -1.2, 0x222222, 'cil', { rz: PI / 2 }],
    [0.28, 0.14, 0.04, -0.55, 0.55, 1.9, 0xfff3c4, { brillo: true }],
    [0.28, 0.14, 0.04, 0.55, 0.55, 1.9, 0xfff3c4, { brillo: true }],
    [0.28, 0.1, 0.04, -0.6, 0.55, -1.91, 0xc02020, { brillo: true }],
    [0.28, 0.1, 0.04, 0.6, 0.55, -1.91, 0xc02020, { brillo: true }]
  ], colores: { grupos: [[0, 1]], paleta: [[0xe05050], [0x5a9fd6], [0xf2efe9], [0x3d3d3d], [0xf2d06b], [0x6cc08a]] }},

  { id: 'banco-trabajo', categoria: 'muebles', nombre: 'Banco de trabajo', precio: 280, ancho: 3, fondo: 1, soporte: 0.92, piezas: [
    [1.4, 0.08, 0.5, 0, 0.88, 0, 0xc49a6c],
    [0.08, 0.84, 0.08, -0.65, 0.42, -0.2, 0x6a4a3a],
    [0.08, 0.84, 0.08, 0.65, 0.42, -0.2, 0x6a4a3a],
    [0.08, 0.84, 0.08, -0.65, 0.42, 0.2, 0x6a4a3a],
    [0.08, 0.84, 0.08, 0.65, 0.42, 0.2, 0x6a4a3a],
    [1.3, 0.04, 0.44, 0, 0.3, 0, 0x6a4a3a],
    [1.4, 0.7, 0.03, 0, 1.3, -0.24, 0x8a6a4a],
    [0.04, 0.3, 0.04, -0.4, 1.3, -0.2, 0x9a9a9a, { rz: 0.5 }],
    [0.25, 0.04, 0.04, -0.1, 1.35, -0.2, 0xe05050],
    [0.05, 0.25, 0.05, 0.3, 1.3, -0.2, 0xf2d06b, 'cil'],
    [0.3, 0.14, 0.18, 0.4, 0.99, 0.05, 0xe05050]
  ]},

  { id: 'mostrador-tienda', categoria: 'muebles', nombre: 'Mostrador de tienda', precio: 350, ancho: 3, fondo: 1, soporte: 0.95, piezas: [
    [1.4, 0.9, 0.5, 0, 0.45, 0, 0xf2efe9],
    [1.46, 0.05, 0.56, 0, 0.925, 0, 0xc49a6c],
    [1.4, 0.2, 0.02, 0, 0.6, 0.26, 0x6cc08a],
    [0.3, 0.2, 0.24, 0.45, 1.05, 0, 0x3d3d3d],
    [0.24, 0.12, 0.02, 0.45, 1.12, 0.12, 0x9fdcb0, { brillo: true }],
    [0.16, 0.2, 0.16, -0.4, 1.05, 0, 0xf2d06b, 'cil'],
    [0.1, 0.1, 0.1, -0.15, 1.0, 0.05, 0xe05050, 'esfera']
  ], colores: { grupos: [[2]], paleta: [[0x6cc08a], [0xe05050], [0x5a9fd6], [0xf2d06b]] }},

  // Tanda 1 de estilos (blender/m_tanda1.py)

  { id: 'sofa-chester', alturaAsiento: 0.5, como: 'sofa', estilo: 'clasico', categoria: 'muebles', nombre: 'Sofá Chesterfield', precio: 420, ancho: 4, fondo: 2, piezas: [
    [1.9, 0.3, 0.85, 0, 0.24, 0.05, 0x7a3b2a, { rugosidad: 0.45 }],
    [2.0, 0.75, 0.9, 0, 0.42, 0, 0x7a3b2a, { rugosidad: 0.45 }],
    [1.6, 0.12, 0.62, 0, 0.45, 0.1, 0x8a4532, { rugosidad: 0.45 }],
    [0.06, 0.1, 0.06, 0, 0.05, 0, 0x3a2418]
  ], colores: { grupos: [[0, 1], [2]], paleta: [[0x7a3b2a, 0x8a4532], [0x2f5a45, 0x3a6a52], [0x6a2030, 0x7a2a3a], [0x24324e, 0x2e3e60], [0x2a2626, 0x3a3434]] }},

  { id: 'sofa-esquina', alturaAsiento: 0.44, como: 'sofa', estilo: 'moderno', categoria: 'muebles', nombre: 'Sofá esquinero', precio: 520, ancho: 4, fondo: 3, piezas: [
    [2.0, 0.3, 1.5, 0, 0.2, 0, 0x9aa0a6],
    [2.0, 0.6, 0.2, 0, 0.45, -0.65, 0x9aa0a6],
    [0.2, 0.55, 0.85, -0.9, 0.3, -0.3, 0x9aa0a6],
    [1.8, 0.12, 0.6, 0, 0.45, -0.2, 0xb4b9be],
    [1.7, 0.4, 0.15, 0, 0.65, -0.5, 0xb4b9be],
    [0.04, 0.06, 0.04, 0, 0.03, 0, 0x2a2a2a]
  ], colores: { grupos: [[0, 1, 2], [3, 4]], paleta: [[0x9aa0a6, 0xb4b9be], [0x3e4a5c, 0x52607a], [0xc9b49a, 0xdccab2], [0x5a6e4e, 0x6e8460], [0xb86a4e, 0xcc8266]] }},

  { id: 'sofa-curvo', alturaAsiento: 0.48, como: 'sofa', estilo: 'futurista', categoria: 'muebles', nombre: 'Sofá curvo futurista', precio: 640, nivel: 3, ancho: 4, fondo: 2, piezas: [
    [2.0, 0.8, 0.9, 0, 0.4, 0, 0xf2f2f4, { rugosidad: 0.2 }],
    [1.7, 0.12, 0.6, 0, 0.42, 0.1, 0x6fd3f0],
    [1.9, 0.02, 0.02, 0, 0.06, 0.4, 0x6fd3f0, { brillo: true }]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0xf2f2f4, 0x6fd3f0, 0x6fd3f0], [0x2a2a30, 0xe05aa8, 0xe05aa8], [0xf2f2f4, 0xf2a04a, 0xf2a04a], [0x2a2a30, 0x7ee05a, 0x7ee05a]] },
    encendible: { piezas: [2], luz: 0.15, intensidad: 0.8, colorLuz: 0x6fd3f0, inicial: true } },

  { id: 'sofa-rustico', alturaAsiento: 0.46, como: 'sofa', estilo: 'rustico', categoria: 'muebles', nombre: 'Sofá rústico de madera', precio: 360, ancho: 4, fondo: 2, piezas: [
    [2.0, 0.8, 0.9, 0, 0.4, 0, 0x8a5a3c],
    [1.7, 0.14, 0.65, 0, 0.42, 0.08, 0xe6dccb],
    [1.7, 0.4, 0.15, 0, 0.66, -0.25, 0xe6dccb],
    [0.3, 0.3, 0.12, 0, 0.65, 0, 0xb86a4e]
  ], colores: { grupos: [[0], [1, 2], [3]], paleta: [[0x8a5a3c, 0xe6dccb, 0xb86a4e], [0x5a3d2a, 0xc9b49a, 0x6a8a5a], [0xa87a50, 0xf2efe9, 0x5a7ab8], [0x6b4a33, 0x8a9a7a, 0xe0b04a]] }},

  { id: 'futon', alturaAsiento: 0.25, como: 'cama', estilo: 'japones', categoria: 'muebles', nombre: 'Futón japonés', precio: 260, ancho: 4, fondo: 3, piezas: [
    [1.6, 0.12, 1.4, 0, 0.06, 0, 0xc9a66b],
    [1.4, 0.12, 1.3, 0, 0.18, 0, 0xf2efe9],
    [0.5, 0.1, 0.3, 0, 0.29, -0.45, 0x5a7ab8]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0xc9a66b, 0xf2efe9, 0x5a7ab8], [0x6b4a33, 0xe6dccb, 0xb84a4a], [0xd9c29a, 0x8a9a7a, 0xf2efe9], [0x3a2a20, 0x2e3e60, 0xe0b04a]] }},

  { id: 'sillon-relax', alturaAsiento: 0.48, como: 'butaca', estilo: 'moderno', categoria: 'muebles', nombre: 'Sillón reclinable', precio: 340, ancho: 2, fondo: 3, piezas: [
    [0.7, 0.3, 0.7, 0, 0.3, 0, 0x5a4a40],
    [0.7, 0.7, 0.2, 0, 0.65, -0.35, 0x5a4a40],
    [0.12, 0.4, 0.7, 0, 0.45, 0, 0x5a4a40],
    [0.55, 0.12, 0.45, 0, 0.32, 0.55, 0x5a4a40],
    [0.5, 0.05, 0.5, 0, 0.03, 0, 0x2a2a2a, { metal: 0.6, rugosidad: 0.3 }]
  ], colores: { grupos: [[0, 1, 2, 3]], paleta: [[0x5a4a40], [0x8a8f95], [0x2e3e60], [0xb86a4e], [0x2a2626]] }},

  { id: 'sillon-mimbre', alturaAsiento: 0.53, como: 'butaca', estilo: 'boho', categoria: 'muebles', nombre: 'Sillón pavo real de mimbre', precio: 290, ancho: 2, fondo: 2, piezas: [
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

  { id: 'puf-pera', alturaAsiento: 0.3, como: 'puff', estilo: 'moderno', categoria: 'deco', nombre: 'Puf pera', precio: 70, ancho: 1, fondo: 1, soporte: 0.35, piezas: [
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
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0xf2efe9, 0xd9c29a], [0x2a2a2a, 0xc9a66b], [0x8fa8a0, 0xd9c29a], [0xd9c29a, 0xf2efe9]] }},

  // Tanda 2: cocina y comedor (blender/m_tanda2.py)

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
  ], colores: { grupos: [[0]], paleta: [[0xa87a50], [0x5a3d2a], [0xd9c29a], [0x2a2a2a]] }},

  // Tanda 3: dormitorio y baño (blender/m_tanda3.py)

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
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0xc9a66b, 0xf2efe9], [0x8a5a3c, 0xe8a0a8], [0xf2efe9, 0x8fbfe0], [0x2a2a2a, 0xf2d06b]] }},

  // Tanda 4: salón y ocio (blender/m_tanda4.py). diana: pared: true (se cuelga con paredObjs)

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
  ], colores: { grupos: [[1]], paleta: [[0x6b4a33], [0x2a2a2a], [0xa87a50]] }},

  // Tanda 5: exterior y jardín (blender/m_tanda5.py). Peces del estanque, pájaro del bebedero y llamas del brasero se animan en usos.js
  { categoria: 'exterior', exterior: true, nivel: 2, id: 'barbacoa-obra', como: 'barbacoa', estilo: 'rustico', nombre: 'Barbacoa de obra', precio: 520, ancho: 3, fondo: 1, soporte: 0.9, piezas: [
    [1.4, 0.9, 0.48, 0, 0.45, 0, 0xc0704a],
    [1.44, 0.06, 0.5, 0, 0.92, 0, 0xd9d2c5],
    [0.5, 0.6, 0.44, 0, 1.25, -0.02, 0xc0704a],
    [0.5, 0.02, 0.36, 0, 0.98, 0.02, 0x3a3a3a, { metal: 0.6, rugosidad: 0.35 }]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0xc0704a, 0xd9d2c5], [0xd9d2c5, 0x8a8a8a], [0x8a8a7a, 0xe6dccb], [0xe8d8b8, 0x5a5a5a]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'kamado', como: 'barbacoa', estilo: 'moderno', nombre: 'Barbacoa kamado', precio: 480, ancho: 2, fondo: 1, piezas: [
    [0.5, 0.55, 0.5, 0, 0.62, 0, 0x2e6a4a, { rugosidad: 0.3 }],
    [0.4, 0.4, 0.4, 0, 0.2, 0, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }],
    [0.3, 0.03, 0.2, 0, 0.7, 0, 0x8a5a3c]
  ], colores: { grupos: [[0]], paleta: [[0x2e6a4a], [0xc04f4d], [0x2a2a2e], [0x5a7ab8]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'mesa-teca', como: 'mesa', estilo: 'nordico', nombre: 'Mesa de jardín con sillas', precio: 560, ancho: 4, fondo: 3, soporte: 0.75, piezas: [
    [1.4, 0.04, 0.8, 0, 0.73, 0, 0xc9a66b],
    [0.06, 0.7, 0.06, 0, 0.35, 0, 0xc9a66b],
    [0.45, 0.8, 0.45, 0, 0.4, 0.6, 0xc9a66b],
    [0.4, 0.05, 0.4, 0, 0.45, 0.6, 0xf2efe9]
  ], colores: { grupos: [[0, 1, 2], [3]], paleta: [[0xc9a66b, 0xf2efe9], [0x8a5a3c, 0x5a7ab8], [0x8a8f95, 0xe8c070], [0xf2efe9, 0x8fa890]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'set-bistro', estilo: 'clasico', nombre: 'Mesa bistró de forja', precio: 260, ancho: 2, fondo: 2, soporte: 0.72, piezas: [
    [0.6, 0.03, 0.6, 0, 0.7, 0, 0x2e4a3a, { metal: 0.5, rugosidad: 0.4 }],
    [0.4, 0.9, 0.4, 0, 0.45, 0, 0x2e4a3a, { metal: 0.5, rugosidad: 0.4 }],
    [0.3, 0.04, 0.3, 0, 0.46, 0, 0xe8a0a8]
  ], colores: { grupos: [[0, 1], [2]], paleta: [[0x2e4a3a, 0xe8a0a8], [0x2a2a2a, 0xf2d06b], [0xf2efe9, 0x5a7ab8], [0x6a8aa0, 0xf2efe9]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'sofa-palets', como: 'sofa', alturaAsiento: 0.42, estilo: 'boho', nombre: 'Sofá de palets', precio: 300, ancho: 4, fondo: 2, piezas: [
    [1.9, 0.3, 0.85, 0, 0.15, 0, 0xc9a66b],
    [1.8, 0.14, 0.7, 0, 0.37, 0.05, 0xf2efe9],
    [1.8, 0.4, 0.15, 0, 0.6, -0.3, 0xf2efe9],
    [0.3, 0.3, 0.12, 0, 0.6, 0, 0xe8a05a]
  ], colores: { grupos: [[1, 2], [3]], paleta: [[0xf2efe9, 0xe8a05a], [0x8fa890, 0xf2efe9], [0x5a7ab8, 0xf2d06b], [0xd9c9a8, 0xb84a4a]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'tumbona-ratan', como: 'tumbona', estilo: 'moderno', nombre: 'Tumbona de ratán', precio: 340, ancho: 2, fondo: 4, soporte: 0.35, piezas: [
    [0.7, 0.3, 1.9, 0, 0.18, 0, 0x6b5a48],
    [0.62, 0.08, 1.2, 0, 0.34, 0.3, 0xf2efe9],
    [0.62, 0.08, 0.6, 0, 0.55, -0.6, 0xf2efe9]
  ], colores: { grupos: [[0], [1, 2]], paleta: [[0x6b5a48, 0xf2efe9], [0x2a2a2a, 0x8fbfe0], [0xc9a66b, 0xe8c070], [0x8a8f95, 0xe8a0a8]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'balancin', como: 'sofa', alturaAsiento: 0.48, estilo: 'clasico', nombre: 'Balancín de porche', precio: 420, ancho: 4, fondo: 2, piezas: [
    [1.9, 1.9, 0.9, 0, 0.95, 0, 0xf2efe9],
    [1.3, 0.1, 0.5, 0, 0.5, 0, 0x8fbfe0],
    [1.4, 0.06, 0.1, 0, 1.95, 0, 0xf2efe9]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0xf2efe9, 0x8fbfe0], [0x2e4a3a, 0xf2d06b], [0x8a5a3c, 0xe8a0a8], [0x6a8aa0, 0xf2efe9]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'pergola', estilo: 'mediterraneo', nombre: 'Pérgola con enredadera', precio: 780, nivel: 3, ancho: 4, fondo: 4, piezas: [
    [0.12, 2.3, 0.12, 0, 1.15, 0, 0xa87a50],
    [2.1, 0.1, 0.1, 0, 2.3, 0, 0xa87a50],
    [1.8, 0.2, 1.8, 0, 2.38, 0, 0x5a8a4a],
    [0.1, 0.1, 0.1, 0, 2.2, 0, 0xc98ad8]
  ], colores: { grupos: [[0, 1], [3]], paleta: [[0xa87a50, 0xc98ad8], [0xf2efe9, 0xf2a0b8], [0x5a3d2a, 0xf2efe9], [0x2a2a2a, 0xe05050]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'sillon-colgante', estilo: 'boho', nombre: 'Sillón colgante', precio: 380, ancho: 2, fondo: 2, piezas: [
    [0.8, 1.9, 0.8, 0, 0.95, 0, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }],
    [0.8, 1.0, 0.8, 0, 0.9, 0, 0xc9a66b],
    [0.6, 0.12, 0.5, 0, 0.6, 0.05, 0xf2efe9]
  ], colores: { grupos: [[1], [2]], paleta: [[0xc9a66b, 0xf2efe9], [0x2a2a2a, 0xe8a05a], [0xf2efe9, 0x8fa890], [0x8a5a3c, 0xe8a0a8]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'brasero', estilo: 'rustico', nombre: 'Brasero de jardín', precio: 260, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.3, 0.8, 0, 0.15, 0, 0x8a8a7a],
    [0.3, 0.3, 0.3, 0, 0.4, 0, 0xffa040, { brillo: true }],
    [0.5, 0.1, 0.5, 0, 0.3, 0, 0x5a3d2a]
  ], colores: { grupos: [[0]], paleta: [[0x8a8a7a], [0xc0704a], [0x2a2a2a], [0xd9d2c5]] },
    encendible: { piezas: [1], luz: 0.6, intensidad: 2.5, colorLuz: 0xff8a3a, inicial: false } },

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'estanque', estilo: 'japones', nombre: 'Estanque con peces', precio: 640, nivel: 3, ancho: 3, fondo: 3, piezas: [
    [1.3, 0.12, 1.3, 0, 0.06, 0, 0x8a8a7a],
    [1.1, 0.02, 1.1, 0, 0.08, 0, 0x4a8aa0, { transparente: 0.8, rugosidad: 0.05 }],
    [0.1, 0.03, 0.06, 0, 0.07, 0, 0xf28a3a],
    [0.1, 0.03, 0.06, 0, 0.07, 0, 0xf2efe9]
  ]},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'invernadero', estilo: 'clasico', nombre: 'Mini invernadero', precio: 560, nivel: 3, ancho: 2, fondo: 2, piezas: [
    [0.9, 1.6, 0.9, 0, 0.8, 0, 0xf2efe9],
    [0.86, 1.5, 0.86, 0, 0.8, 0, 0xcfe8f0, { transparente: 0.3, rugosidad: 0.05 }],
    [0.3, 0.3, 0.3, 0, 0.5, 0, 0x5a8a4a]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x2e4a3a], [0x2a2a2a]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'cobertizo', estilo: 'rustico', nombre: 'Caseta de herramientas', precio: 680, nivel: 3, ancho: 3, fondo: 2, piezas: [
    [1.3, 1.6, 0.9, 0, 0.8, 0, 0x8fa890],
    [1.5, 0.1, 1.1, 0, 1.8, 0, 0x5a3d2a],
    [0.5, 1.3, 0.03, 0, 0.7, 0.45, 0xf2efe9]
  ], colores: { grupos: [[0], [2]], paleta: [[0x8fa890, 0xf2efe9], [0xb84a4a, 0xf2efe9], [0x5a7ab8, 0xf2efe9], [0x8a5a3c, 0xe8c070]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'limonero', estilo: 'mediterraneo', nombre: 'Limonero en maceta', precio: 170, ancho: 1, fondo: 1, piezas: [
    [0.42, 0.4, 0.42, 0, 0.2, 0, 0xc0704a],
    [0.06, 0.6, 0.06, 0, 0.7, 0, 0x7a5a3a],
    [0.6, 0.5, 0.6, 0, 1.2, 0, 0x4a8a3a]
  ], colores: { grupos: [[0]], paleta: [[0xc0704a], [0xf2efe9], [0x5a7ab8], [0x2a2a2a]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'palmera', estilo: 'mediterraneo', nombre: 'Palmera en maceta', precio: 260, ancho: 2, fondo: 2, piezas: [
    [0.5, 0.45, 0.5, 0, 0.22, 0, 0xd9d2c5],
    [0.12, 1.6, 0.12, 0, 1.2, 0, 0x8a6a48],
    [1.4, 0.6, 1.4, 0, 2.0, 0, 0x4a8a3a]
  ], colores: { grupos: [[0]], paleta: [[0xd9d2c5], [0xc0704a], [0x2a2a2a]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'jardinera-lavanda', estilo: 'mediterraneo', nombre: 'Jardinera de lavanda', precio: 140, ancho: 2, fondo: 1, piezas: [
    [0.9, 0.35, 0.35, 0, 0.175, 0, 0xa87a50],
    [0.8, 0.35, 0.3, 0, 0.5, 0, 0x8a6ac0]
  ], colores: { grupos: [[0], [1]], paleta: [[0xa87a50, 0x8a6ac0], [0xf2efe9, 0xc98ad8], [0xc0704a, 0xf2a0b8], [0x2a2a2a, 0xf2efe9]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'jardin-cactus', estilo: 'boho', nombre: 'Rincón de cactus', precio: 190, ancho: 2, fondo: 2, piezas: [
    [0.9, 0.05, 0.9, 0, 0.025, 0, 0xd9c29a],
    [0.2, 0.9, 0.2, 0, 0.45, 0, 0x5a8a5a],
    [0.3, 0.2, 0.3, 0, 0.1, 0, 0x9a9a8a]
  ]},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'farolillos-solares', estilo: 'moderno', nombre: 'Farolillos solares', precio: 110, ancho: 2, fondo: 1, piezas: [
    [0.05, 0.6, 0.05, 0, 0.3, 0, 0x2a2a2a, { metal: 0.5, rugosidad: 0.4 }],
    [0.1, 0.1, 0.1, 0, 0.6, 0, 0xfff3c4, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0x2a2a2a], [0xd9b45a], [0xf2efe9]] },
    encendible: { piezas: [1], luz: 0.6, intensidad: 0.8, colorLuz: 0xfff0c0, inicial: true } },

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'bebedero', estilo: 'clasico', nombre: 'Bebedero de pájaros', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.8, 0.3, 0, 0.4, 0, 0xd9d2c5],
    [0.5, 0.06, 0.5, 0, 0.82, 0, 0xd9d2c5],
    [0.44, 0.01, 0.44, 0, 0.84, 0, 0x8fc8e0, { transparente: 0.7, rugosidad: 0.05 }],
    [0.08, 0.08, 0.12, 0, 0.9, 0, 0x5a8ac0]
  ], colores: { grupos: [[0, 1]], paleta: [[0xd9d2c5], [0x8a8a7a], [0x6a8a7a], [0xc0704a]] }},

  { categoria: 'exterior', exterior: true, nivel: 2, id: 'carretilla', estilo: 'rustico', nombre: 'Carretilla con flores', precio: 150, ancho: 2, fondo: 1, piezas: [
    [0.6, 0.25, 0.4, 0, 0.45, 0, 0xa87a50],
    [0.3, 0.05, 0.3, 0, 0.2, 0, 0x2a2a2a],
    [0.5, 0.2, 0.35, 0, 0.6, 0, 0x5a8a4a]
  ], colores: { grupos: [[0]], paleta: [[0xa87a50], [0x5a7ab8], [0xb84a4a], [0x6a8a7a]] }},

  // Tanda 6: decoración (blender/m_tanda6.py). 10 de pared (pared: true, se cuelgan con paredObjs). El holograma gira en usos.js
  { categoria: 'deco', pared: true, anchoPared: 0.9, altoPared: 0.7, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'cuadro-abstracto', estilo: 'moderno', nombre: 'Cuadro abstracto', precio: 120, piezas: [
    [0.84, 0.64, 0.03, 0, 0, 0.015, 0x2a2a2a],
    [0.78, 0.58, 0.02, 0, 0, 0.035, 0xf2ebe0],
    [0.3, 0.3, 0.01, -0.12, 0.04, 0.05, 0xd98a5a],
    [0.3, 0.2, 0.01, 0.15, -0.08, 0.05, 0x2e5a6a]
  ], colores: { grupos: [[2], [3]], paleta: [[0xd98a5a, 0x2e5a6a], [0xe8c070, 0xb84a5a], [0x8fa890, 0xe8a0a8], [0x2a2a2a, 0xc9a66b]] }},

  { categoria: 'deco', pared: true, anchoPared: 1.0, altoPared: 0.8, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'cuadro-paisaje', estilo: 'clasico', nombre: 'Paisaje con marco dorado', precio: 220, nivel: 2, piezas: [
    [0.96, 0.76, 0.06, 0, 0, 0.03, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }],
    [0.8, 0.6, 0.02, 0, 0, 0.04, 0x8fb8d0]
  ], colores: { grupos: [[0]], paleta: [[0xd9b45a], [0xc0c0c8], [0x5a3d2a], [0x2a2a2a]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.85, altoPared: 0.85, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'espejo-sol', estilo: 'boho', nombre: 'Espejo sol de ratán', precio: 160, piezas: [
    [0.82, 0.82, 0.03, 0, 0, 0.02, 0xc9a66b],
    [0.32, 0.32, 0.02, 0, 0, 0.04, 0xd6e2e8, { metal: 0.5, rugosidad: 0.15 }]
  ], colores: { grupos: [[0]], paleta: [[0xc9a66b], [0x8a5a3c], [0xf2efe9], [0x2a2a2a]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.75, altoPared: 0.75, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'reloj-sol', estilo: 'retro', nombre: 'Reloj sol retro', precio: 140, piezas: [
    [0.72, 0.72, 0.03, 0, 0, 0.02, 0xd9b45a, { metal: 0.8, rugosidad: 0.3 }],
    [0.26, 0.26, 0.03, 0, 0, 0.04, 0xf2ebe0],
    [0.02, 0.1, 0.01, 0, 0.03, 0.06, 0x2a2a2a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xd9b45a, 0xf2ebe0], [0x8a5a3c, 0xe8c070], [0x2a2a2a, 0xe05a4a], [0x5a9fd6, 0xf2efe9]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.6, altoPared: 0.6, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'reloj-industrial', estilo: 'industrial', nombre: 'Reloj de estación', precio: 150, piezas: [
    [0.56, 0.56, 0.08, 0, 0, 0.04, 0x3a3a3a, { metal: 0.6, rugosidad: 0.4 }],
    [0.48, 0.48, 0.01, 0, 0, 0.07, 0xf2ebe0],
    [0.02, 0.2, 0.01, 0, 0.06, 0.09, 0x1a1a1a]
  ], colores: { grupos: [[0]], paleta: [[0x3a3a3a], [0x6a7a5a], [0x8a4a2a], [0xf2efe9]] }},

  { categoria: 'deco', pared: true, anchoPared: 1.0, altoPared: 0.9, alturaPared: 1.45, ancho: 1, fondo: 1, id: 'estantes-flotantes', estilo: 'nordico', nombre: 'Baldas flotantes con plantas', precio: 180, piezas: [
    [0.9, 0.03, 0.2, 0, 0, 0.1, 0xd9b98a],
    [0.3, 0.3, 0.15, 0, 0.15, 0.1, 0x5a8a4a],
    [0.2, 0.2, 0.15, 0, 0.1, 0.1, 0xb84a4a]
  ], colores: { grupos: [[0]], paleta: [[0xd9b98a], [0xf2efe9], [0x2a2a2a], [0x8a5a3c]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.6, altoPared: 1.0, alturaPared: 1.5, ancho: 1, fondo: 1, id: 'macrame', estilo: 'boho', nombre: 'Tapiz de macramé', precio: 110, piezas: [
    [0.6, 0.03, 0.03, 0, 0.42, 0.03, 0x8a5a3c],
    [0.5, 0.8, 0.02, 0, 0, 0.03, 0xf2ebe0]
  ], colores: { grupos: [[1]], paleta: [[0xf2ebe0], [0xe8c070], [0xd98a5a], [0x8fa890]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.5, altoPared: 1.25, alturaPared: 1.5, ancho: 1, fondo: 1, id: 'kakejiku', estilo: 'japones', nombre: 'Pergamino colgante', precio: 130, piezas: [
    [0.38, 0.9, 0.005, 0, 0, 0.012, 0xf2ebd8],
    [0.46, 1.1, 0.005, 0, 0, 0.008, 0x3a5a4a],
    [0.5, 0.03, 0.03, 0, -0.56, 0.02, 0x2a1a10]
  ], colores: { grupos: [[1]], paleta: [[0x3a5a4a], [0x8a3a3a], [0x2e3e60], [0xc9a66b]] }},

  { categoria: 'deco', pared: true, anchoPared: 1.0, altoPared: 0.75, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'paneles-hex', estilo: 'gamer', nombre: 'Paneles hexagonales LED', precio: 240, nivel: 2, piezas: [
    [0.9, 0.7, 0.02, 0, 0, 0.03, 0x7f5af0, { brillo: true }],
    [0.95, 0.75, 0.03, 0, 0, 0.015, 0x1a1a1e]
  ], colores: { grupos: [[0]], paleta: [[0x7f5af0], [0x2ad4ff], [0xff4fa0], [0x4ff08a], [0xffb340]] }},

  { categoria: 'deco', pared: true, anchoPared: 0.95, altoPared: 0.75, alturaPared: 1.55, ancho: 1, fondo: 1, id: 'platos-pared', estilo: 'mediterraneo', nombre: 'Platos de cerámica', precio: 120, piezas: [
    [0.9, 0.7, 0.02, 0, 0, 0.015, 0xf6f1e6],
    [0.8, 0.6, 0.01, 0, 0, 0.03, 0x2e5aa8]
  ], colores: { grupos: [[1]], paleta: [[0x2e5aa8], [0x3a8a7a], [0xd9703a], [0xe8c040]] }},

  { categoria: 'deco', id: 'alfombra-persa', estilo: 'clasico', nombre: 'Alfombra persa', precio: 260, nivel: 2, suelo: true, ancho: 4, fondo: 3, piezas: [
    [1.9, 0.02, 1.4, 0, 0.01, 0, 0x8a2a2a],
    [1.9, 0.022, 1.4, 0, 0.011, 0, 0x1e2a4a],
    [1.6, 0.024, 1.1, 0, 0.012, 0, 0xe0c48a]
  ], colores: { grupos: [[0], [1]], paleta: [[0x8a2a2a, 0x1e2a4a], [0x1e2a4a, 0x8a2a2a], [0x2e5a4a, 0xe0c48a], [0xc0704a, 0x3a2a20]] }},

  { categoria: 'deco', id: 'alfombra-yute', estilo: 'boho', nombre: 'Alfombra redonda de yute', precio: 140, suelo: true, ancho: 3, fondo: 3, piezas: [
    [1.4, 0.02, 1.4, 0, 0.01, 0, 0xc9a66b],
    [1.2, 0.022, 1.2, 0, 0.011, 0, 0xa8844a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xc9a66b, 0xa8844a], [0xe6dccb, 0xc9b89a], [0x8a7a6a, 0x6a5a4a]] }},

  { categoria: 'deco', id: 'alfombra-bereber', estilo: 'nordico', nombre: 'Alfombra bereber', precio: 200, suelo: true, ancho: 4, fondo: 3, piezas: [
    [1.9, 0.03, 1.4, 0, 0.015, 0, 0xefe8da],
    [1.7, 0.032, 1.2, 0, 0.016, 0, 0x2a2a2a]
  ], colores: { grupos: [[0], [1]], paleta: [[0xefe8da, 0x2a2a2a], [0xe6dccb, 0xc0704a], [0xd9d2c5, 0x5a7a8a], [0x3a3a3a, 0xefe8da]] }},

  { categoria: 'deco', id: 'ficus-lira', estilo: 'moderno', nombre: 'Ficus lira', precio: 150, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.36, 0.36, 0, 0.18, 0, 0xd9c49a],
    [0.6, 1.2, 0.6, 0, 1.0, 0, 0x3a6a3a]
  ], colores: { grupos: [[0]], paleta: [[0xd9c49a], [0xf2efe9], [0x2a2a2a], [0xc0704a]] }},

  { categoria: 'deco', id: 'jarron-pampas', estilo: 'boho', nombre: 'Jarrón con pampas', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.5, 0.3, 0, 0.25, 0, 0xe6dccb],
    [0.6, 0.7, 0.6, 0, 0.95, 0, 0xe8d8b0]
  ], colores: { grupos: [[0], [1]], paleta: [[0xe6dccb, 0xe8d8b0], [0xc0704a, 0xf2e6cf], [0x2a2a2a, 0xe8c8b8], [0x8fa890, 0xd9c090]] }},

  { categoria: 'deco', id: 'escultura-anillo', estilo: 'moderno', nombre: 'Escultura de anillo', precio: 170, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.25, 0.3, 0, 0.125, 0, 0xe6e2da],
    [0.5, 0.5, 0.08, 0, 0.55, 0, 0xc9a66b, { metal: 0.5, rugosidad: 0.35 }]
  ], colores: { grupos: [[1]], paleta: [[0xc9a66b], [0xc0c0c8], [0x2a2a2a], [0xc0704a]] }},

  { categoria: 'deco', id: 'lampara-sal', estilo: 'rustico', nombre: 'Lámpara de sal', precio: 100, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.08, 0.3, 0, 0.04, 0, 0x8a5a3c],
    [0.28, 0.4, 0.28, 0, 0.28, 0, 0xf2a070, { brillo: true, transparente: 0.95 }]
  ], colores: { grupos: [[0]], paleta: [[0x8a5a3c], [0x5a3d2a], [0xd9b98a]] },
    encendible: { piezas: [1], luz: 0.35, intensidad: 1, colorLuz: 0xff9a5a, inicial: true } },

  { categoria: 'deco', id: 'ikebana', estilo: 'japones', nombre: 'Ikebana', precio: 110, ancho: 1, fondo: 1, piezas: [
    [0.45, 0.15, 0.45, 0, 0.075, 0, 0x2a1a10],
    [0.26, 0.1, 0.26, 0, 0.2, 0, 0x3a3a3a],
    [0.3, 0.6, 0.2, 0, 0.55, 0, 0x5a3d2a],
    [0.2, 0.2, 0.2, 0, 0.6, 0, 0xf2a0b0]
  ], colores: { grupos: [[3]], paleta: [[0xf2a0b0], [0xffffff], [0xe05050], [0xf2d06b]] }},

  { categoria: 'deco', id: 'holograma', estilo: 'futurista', nombre: 'Proyector de hologramas', precio: 320, nivel: 3, rareza: 'raro', ancho: 1, fondo: 1, piezas: [
    [0.34, 0.5, 0.34, 0, 0.25, 0, 0xe8ecf0, { metal: 0.3, rugosidad: 0.2 }],
    [0.4, 0.5, 0.4, 0, 0.85, 0, 0x5ae0ff, { brillo: true, transparente: 0.6 }]
  ], colores: { grupos: [[0]], paleta: [[0xe8ecf0], [0x2a2a2e], [0xc0c0c8]] },
    encendible: { piezas: [1], brillo: 0x5ae0ff, luz: 0.9, intensidad: 1.2, colorLuz: 0x5ae0ff, inicial: true } },

  { categoria: 'deco', id: 'escalera-mantas', estilo: 'rustico', nombre: 'Escalera de mantas', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.5, 1.6, 0.3, 0, 0.8, 0, 0x8a5a3c],
    [0.42, 0.5, 0.06, 0, 1.0, 0, 0xc0704a],
    [0.42, 0.4, 0.06, 0, 0.6, 0, 0xe6dccb]
  ], colores: { grupos: [[0], [1], [2]], paleta: [[0x8a5a3c, 0xc0704a, 0xe6dccb], [0xd9b98a, 0x8fa890, 0xf2efe9], [0x5a3d2a, 0xe8c070, 0x5a7ab8], [0xf2efe9, 0x5a7ab8, 0xe8a0a8]] }},

  // Tanda 7: mascotas (blender/m_tanda7.py). Las cosas de perro (cama-sofa-perro, cama-palet, caseta-moderna, caseta-rustica) están modeladas en modelos10.glb pero se quedan fuera hasta que haya perro (ver blender/borrador_tanda7.js)
  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.12, id: 'cama-donut', estilo: 'moderno', nombre: 'Cama donut de pelo', precio: 140, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.22, 0.8, 0, 0.11, 0, 0xe6dccb, { rugosidad: 0.95 }],
    [0.5, 0.08, 0.5, 0, 0.08, 0, 0xf2ebe0, { rugosidad: 0.95 }]
  ], colores: { grupos: [[0, 1]], paleta: [[0xe6dccb], [0xc9c4c0], [0xe8b4bd], [0x8a8a8a], [0xc9a66b]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.07, id: 'cama-cueva', estilo: 'nordico', nombre: 'Cueva de fieltro para gatos', precio: 130, ancho: 1, fondo: 1, piezas: [
    [0.48, 0.38, 0.48, 0, 0.19, -0.05, 0x9a9a9a, { rugosidad: 0.95 }],
    [0.4, 0.06, 0.42, 0, 0.03, 0.02, 0xe6dccb]
  ], colores: { grupos: [[0], [1]], paleta: [[0x9a9a9a, 0xe6dccb], [0x5a6a7a, 0xf2efe9], [0xc0704a, 0xe6dccb], [0x8fa890, 0xf2efe9]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.13, id: 'cama-capsula', estilo: 'futurista', nombre: 'Cápsula para mascotas', precio: 300, nivel: 2, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.5, 0.8, 0, 0.25, 0, 0xf2f4f6, { rugosidad: 0.2 }],
    [0.6, 0.06, 0.6, 0, 0.1, 0, 0x8fa8c8],
    [0.7, 0.02, 0.7, 0, 0.03, 0, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[1], [2]], paleta: [[0x8fa8c8, 0x5ae0ff], [0xe8a0c8, 0xff6ab0], [0x2a2a2e, 0x7f5af0], [0xa8d8b8, 0x4ff08a]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.09, id: 'cama-tipi', estilo: 'boho', nombre: 'Tipi para mascotas', precio: 180, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.9, 0.8, 0, 0.45, 0, 0xf2ebe0],
    [0.05, 1.1, 0.05, 0, 0.55, 0, 0xc9a66b],
    [0.5, 0.06, 0.5, 0, 0.05, 0, 0xd98a5a]
  ], colores: { grupos: [[0], [2]], paleta: [[0xf2ebe0, 0xd98a5a], [0xe6dccb, 0x8fa890], [0xf2efe9, 0xe8a0a8], [0x5a6a7a, 0xe8c070]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.25, id: 'cama-retro', estilo: 'retro', nombre: 'Cama retro con patas', precio: 190, ancho: 2, fondo: 2, piezas: [
    [0.82, 0.1, 0.58, 0, 0.2, 0, 0x9a6a3a, { rugosidad: 0.45 }],
    [0.7, 0.07, 0.48, 0, 0.22, 0, 0xe8c070],
    [0.03, 0.18, 0.03, 0, 0.09, 0, 0x2a2a2a, { metal: 0.7, rugosidad: 0.35 }]
  ], colores: { grupos: [[1]], paleta: [[0xe8c070], [0x3a8a7a], [0xd9703a], [0x5a9fd6], [0xf2efe9]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.15, id: 'cama-gamer', estilo: 'gamer', nombre: 'Cama gamer para mascotas', precio: 240, ancho: 2, fondo: 2, piezas: [
    [0.82, 0.3, 0.72, 0, 0.15, 0, 0x1e1e22],
    [0.6, 0.07, 0.5, 0, 0.12, 0.02, 0xc03a3a],
    [0.8, 0.02, 0.7, 0, 0.03, 0, 0xff3a5a, { brillo: true }]
  ], colores: { grupos: [[1], [2]], paleta: [[0xc03a3a, 0xff3a5a], [0x2a7ae0, 0x2ad4ff], [0x7f3ad0, 0xff4fa0], [0x3ab060, 0x4ff08a]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.15, id: 'cama-zabuton', estilo: 'japones', nombre: 'Zabutón sobre tatami', precio: 160, ancho: 2, fondo: 2, piezas: [
    [0.8, 0.08, 0.8, 0, 0.04, 0, 0x5a3d2a],
    [0.66, 0.03, 0.66, 0, 0.085, 0, 0xc8c08a],
    [0.55, 0.07, 0.55, 0, 0.13, 0, 0x3a5a7a]
  ], colores: { grupos: [[2]], paleta: [[0x3a5a7a], [0x8a3a3a], [0x4a6a4a], [0xc9a66b]] }},

  { categoria: 'mascotas', paraMascota: true, camaMascota: true, alturaCama: 0.23, id: 'cama-elevada', estilo: 'industrial', nombre: 'Cama elevada de tubo', precio: 170, ancho: 2, fondo: 2, piezas: [
    [0.82, 0.2, 0.62, 0, 0.1, 0, 0x3a3a3a, { metal: 0.7, rugosidad: 0.4 }],
    [0.76, 0.02, 0.56, 0, 0.2, 0, 0x6a7a5a],
    [0.06, 0.06, 0.06, 0, 0.2, 0, 0x8a8a8a, { metal: 0.8, rugosidad: 0.3 }]
  ], colores: { grupos: [[1]], paleta: [[0x6a7a5a], [0x8a6a4a], [0x2a2a2a], [0xc0704a]] }},

  { categoria: 'mascotas', paraMascota: true, comedero: true, id: 'comedero-madera', estilo: 'nordico', nombre: 'Comedero doble de madera', precio: 90, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.16, 0.26, 0, 0.08, 0, 0xd9b98a],
    [0.18, 0.06, 0.18, 0, 0.16, 0, 0xf2efe9]
  ], colores: { grupos: [[1]], paleta: [[0xf2efe9], [0x8fa890], [0xe8b4bd], [0x2a2a2a]] }},

  { categoria: 'mascotas', paraMascota: true, comedero: true, id: 'comedero-automatico', estilo: 'futurista', nombre: 'Comedero automático', precio: 210, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.3, 0.3, 0.3, 0, 0.15, 0, 0xf2f4f6, { rugosidad: 0.25 }],
    [0.26, 0.25, 0.26, 0, 0.42, 0, 0xcfe8f4, { transparente: 0.45, rugosidad: 0.05 }],
    [0.16, 0.04, 0.16, 0, 0.04, 0.16, 0x8a8f95, { metal: 0.8, rugosidad: 0.25 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2f4f6], [0x2a2a2e], [0xe8c8d8], [0xc8e0d0]] }},

  { categoria: 'mascotas', paraMascota: true, comedero: true, id: 'comedero-japones', estilo: 'japones', nombre: 'Cuencos en bandeja de bambú', precio: 100, ancho: 1, fondo: 1, piezas: [
    [0.46, 0.04, 0.3, 0, 0.02, 0, 0xc9b07a],
    [0.16, 0.07, 0.16, 0, 0.075, 0, 0xf2ebe0]
  ], colores: { grupos: [[1]], paleta: [[0xf2ebe0], [0x2a3a5a], [0x8a3a3a], [0x4a6a5a]] }},

  { categoria: 'mascotas', paraMascota: true, comedero: true, id: 'fuente-mascota', estilo: 'moderno', nombre: 'Fuente de agua para mascotas', precio: 120, ancho: 1, fondo: 1, piezas: [
    [0.34, 0.14, 0.34, 0, 0.07, 0, 0xf2efe9, { rugosidad: 0.3 }],
    [0.28, 0.02, 0.28, 0, 0.13, 0, 0x8fd0e8, { transparente: 0.65, rugosidad: 0.05 }]
  ], colores: { grupos: [[0]], paleta: [[0xf2efe9], [0x8fa890], [0xe8b4bd], [0x5a9fd6], [0x2a2a2a]] }},

  { categoria: 'mascotas', paraMascota: true, comedero: true, id: 'comedero-mediterraneo', estilo: 'mediterraneo', nombre: 'Comedero de cerámica pintada', precio: 110, ancho: 1, fondo: 1, piezas: [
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

  // Tanda 8: más cocina y baño (blender/m_tanda8.py). Las llamas del horno de pizza (pieza 2) se animan en usos.js
  { categoria: 'muebles', id: 'cocina-industrial', como: 'cocina', estilo: 'industrial', nombre: 'Cocina de acero industrial', precio: 620, nivel: 3, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.86, 0.5, 0, 0.43, 0, 0xc8ccd0, { metal: 0.45, rugosidad: 0.35 }],
    [0.96, 0.04, 0.52, 0, 0.88, 0, 0xd8dce0, { metal: 0.45, rugosidad: 0.3 }],
    [0.5, 0.3, 0.3, 0, 1.6, -0.1, 0x3a3a3a, { metal: 0.6, rugosidad: 0.4 }]
  ], colores: { grupos: [[0]], paleta: [[0xc8ccd0], [0x2a2a2a], [0x6a7a5a], [0xa83a2a]] }},

  { categoria: 'muebles', id: 'cocina-nordica', como: 'cocina', estilo: 'nordico', nombre: 'Cocina nórdica', precio: 520, nivel: 2, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.86, 0.5, 0, 0.43, 0, 0xf2efe9],
    [0.98, 0.04, 0.52, 0, 0.88, 0, 0xd9b98a],
    [0.96, 0.5, 0.3, 0, 1.6, -0.1, 0xf2efe9]
  ], colores: { grupos: [[0, 2], [1]], paleta: [[0xf2efe9, 0xd9b98a], [0x8fa8a0, 0xd9b98a], [0x5a6a7a, 0xe6dccb], [0xe8d8c4, 0x8a6a4a]] }},

  { categoria: 'muebles', id: 'cocina-japonesa', como: 'cocina', estilo: 'japones', nombre: 'Cocina japonesa de madera', precio: 560, nivel: 2, ancho: 2, fondo: 1, soporte: 0.91, piezas: [
    [0.96, 0.86, 0.5, 0, 0.43, 0, 0xc9a070],
    [0.98, 0.04, 0.52, 0, 0.88, 0, 0x3a3a3a],
    [0.3, 0.2, 0.3, 0.25, 1.0, 0, 0x2a2420]
  ], colores: { grupos: [[0]], paleta: [[0xc9a070], [0x8a5a3c], [0xe6dccb], [0x3a3a3a]] }},

  { categoria: 'muebles', id: 'horno-pizza', como: 'cocina', estilo: 'mediterraneo', nombre: 'Horno de leña para pizzas', precio: 480, nivel: 2, ancho: 2, fondo: 2, soporte: 0.8, piezas: [
    [0.9, 0.8, 0.8, 0, 0.4, 0, 0xe6dccb],
    [0.8, 0.5, 0.7, 0, 1.05, 0, 0xc0704a],
    [0.3, 0.2, 0.05, 0, 0.95, 0.38, 0xffa040, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0xc0704a], [0xe6dccb], [0x2e5aa8], [0x8a8a80]] },
    encendible: { piezas: [2], luz: 1.0, intensidad: 2, colorLuz: 0xff8a3a, inicial: false } },

  { categoria: 'muebles', id: 'nevera-smart', como: 'nevera', estilo: 'futurista', nombre: 'Nevera inteligente', precio: 820, nivel: 3, ancho: 2, fondo: 1, piezas: [
    [0.9, 1.85, 0.66, 0, 0.925, 0, 0x2a2e34, { metal: 0.6, rugosidad: 0.25 }],
    [0.3, 0.42, 0.01, -0.2, 1.3, 0.335, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[0]], paleta: [[0x2a2e34], [0xe8ecf0], [0x8a6a9a], [0x3a5a4a]] }},

  { categoria: 'muebles', id: 'isla-rustica', como: 'isla', estilo: 'rustico', nombre: 'Isla de carnicero', precio: 640, nivel: 3, ancho: 3, fondo: 2, soporte: 0.94, piezas: [
    [1.3, 0.86, 0.6, 0, 0.43, -0.05, 0x5a7a6a],
    [1.36, 0.08, 0.7, 0, 0.9, -0.05, 0xc9a070],
    [0.3, 0.2, 0.3, 0, 0.25, 0, 0xb08860]
  ], colores: { grupos: [[0]], paleta: [[0x5a7a6a], [0xe6dccb], [0x2a3a5a], [0x8a3a3a]] }},

  { categoria: 'muebles', id: 'fregadero-granja', como: 'encimera', estilo: 'clasico', nombre: 'Fregadero de granja', precio: 420, nivel: 2, ancho: 2, fondo: 1, soporte: 0.92, piezas: [
    [0.98, 0.84, 0.48, 0, 0.42, 0, 0x6a8aa0],
    [1.0, 0.05, 0.5, 0, 0.88, 0, 0xe8e4dc, { rugosidad: 0.3 }],
    [0.5, 0.25, 0.1, 0, 0.7, 0.24, 0xf6f4f0, { rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0x6a8aa0], [0xf2efe9], [0x4a6a5a], [0x2a2a2a]] }},

  { categoria: 'muebles', id: 'lavavajillas', como: 'encimera', estilo: 'moderno', nombre: 'Lavavajillas con encimera', precio: 460, nivel: 2, ancho: 2, fondo: 1, soporte: 0.92, piezas: [
    [0.98, 0.84, 0.48, 0, 0.42, 0, 0xf2efe9, { rugosidad: 0.3 }],
    [1.0, 0.04, 0.5, 0, 0.88, 0, 0x3a3a3a],
    [0.44, 0.7, 0.02, 0.24, 0.42, 0.245, 0xc8ccd0, { metal: 0.85, rugosidad: 0.3 }]
  ], colores: { grupos: [[0], [1]], paleta: [[0xf2efe9, 0x3a3a3a], [0x2a2a2a, 0xe8e4dc], [0x8fa8a0, 0xf2efe9], [0xd9b98a, 0x2a2a2a]] }},

  { categoria: 'muebles', id: 'despensa', estilo: 'clasico', nombre: 'Alacena con tarros', precio: 380, nivel: 2, ancho: 2, fondo: 1, piezas: [
    [0.9, 1.9, 0.42, 0, 0.95, 0, 0xe6dccb],
    [0.8, 0.8, 0.02, 0, 1.4, 0.2, 0xcfe8f0, { transparente: 0.3, rugosidad: 0.05 }]
  ], colores: { grupos: [[0]], paleta: [[0xe6dccb], [0x8fa8a0], [0x5a3d2a], [0x2a3a5a]] }},

  { categoria: 'deco', id: 'cafetera-espresso', como: 'cafetera', estilo: 'retro', nombre: 'Cafetera espresso retro', precio: 180, ancho: 1, fondo: 1, piezas: [
    [0.36, 0.38, 0.3, 0, 0.19, 0, 0xc03a3a, { rugosidad: 0.25 }],
    [0.3, 0.04, 0.26, 0, 0.4, 0, 0xc8ccd0, { metal: 0.9, rugosidad: 0.2 }]
  ], colores: { grupos: [[0]], paleta: [[0xc03a3a], [0x8fd0c0], [0xf2e6c8], [0x2a2a2a]] }},

  { categoria: 'muebles', id: 'banera-esquina', como: 'banera', estilo: 'futurista', nombre: 'Bañera de esquina con luces', precio: 900, nivel: 3, ancho: 3, fondo: 3, piezas: [
    [1.3, 0.55, 1.3, 0, 0.28, 0, 0xf2f4f6, { rugosidad: 0.15 }],
    [1.0, 0.02, 1.0, 0, 0.45, 0, 0x8fd0e8, { transparente: 0.6, rugosidad: 0.05 }],
    [1.2, 0.02, 1.2, 0, 0.03, 0, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[2]], paleta: [[0x5ae0ff], [0xff6ab0], [0x7f5af0], [0x4ff08a], [0xffb340]] }},

  { categoria: 'muebles', id: 'ducha-industrial', como: 'banera', estilo: 'industrial', nombre: 'Ducha de obra industrial', precio: 680, nivel: 3, ancho: 2, fondo: 2, piezas: [
    [0.9, 0.06, 0.9, 0, 0.03, 0, 0x6a6a66],
    [0.9, 2.0, 0.9, 0, 1.0, 0, 0xcfe8f0, { transparente: 0.25, rugosidad: 0.05 }],
    [0.9, 2.0, 0.05, 0, 1.0, -0.43, 0xf2efe9],
    [0.3, 0.02, 0.3, 0, 1.95, -0.2, 0x2a2a2a, { metal: 0.7, rugosidad: 0.35 }]
  ], colores: { grupos: [[2]], paleta: [[0xf2efe9], [0x3a3a3a], [0x5a7a6a], [0xc0704a]] }},

  { categoria: 'muebles', id: 'lavabo-rustico', como: 'lavabo', estilo: 'rustico', nombre: 'Lavabo de madera reciclada', precio: 360, nivel: 2, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.8, 0.44, 0, 0.4, 0, 0x8a6a4a],
    [0.4, 0.14, 0.32, 0, 0.88, 0, 0xe8e4dc, { rugosidad: 0.3 }],
    [0.6, 0.8, 0.03, 0, 1.55, -0.2, 0xe4eef2, { metal: 0.25, rugosidad: 0.18 }]
  ], colores: { grupos: [[0]], paleta: [[0x8a6a4a], [0x5a3d2a], [0xc9a070], [0x6a7a6a]] }},

  { categoria: 'muebles', id: 'lavabo-japones', como: 'lavabo', estilo: 'japones', nombre: 'Lavabo de hinoki', precio: 380, nivel: 2, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.75, 0.44, 0, 0.38, 0, 0xe0c49a],
    [0.36, 0.12, 0.36, 0, 0.82, 0, 0x2a2a2a, { rugosidad: 0.3 }],
    [0.5, 0.6, 0.03, 0, 1.5, -0.2, 0xe4eef2, { metal: 0.25, rugosidad: 0.18 }]
  ], colores: { grupos: [[1]], paleta: [[0x2a2a2a], [0xf2efe9], [0x8a8a80], [0x3a5a7a]] }},

  { categoria: 'muebles', id: 'lavabo-mediterraneo', como: 'lavabo', estilo: 'mediterraneo', nombre: 'Lavabo con azulejos', precio: 340, nivel: 2, ancho: 2, fondo: 1, soporte: 0.88, piezas: [
    [0.8, 0.8, 0.44, 0, 0.4, 0, 0xf6f1e6],
    [0.8, 0.8, 0.03, 0, 1.3, -0.21, 0x2e5aa8],
    [0.5, 0.6, 0.04, 0, 1.45, -0.19, 0x3a6a9a]
  ], colores: { grupos: [[1], [2]], paleta: [[0x2e5aa8, 0x3a6a9a], [0x3a8a7a, 0x3a8a7a], [0xd9703a, 0xf6f1e6], [0xe8c040, 0x5a3d2a]] }},

  { categoria: 'muebles', id: 'inodoro-inteligente', como: 'inodoro', estilo: 'futurista', nombre: 'Inodoro inteligente', precio: 420, nivel: 2, ancho: 1, fondo: 1, piezas: [
    [0.4, 0.45, 0.6, 0, 0.23, 0, 0xf2f4f6, { rugosidad: 0.15 }],
    [0.06, 0.02, 0.1, 0.2, 0.45, 0.1, 0x5ae0ff, { brillo: true }]
  ], colores: { grupos: [[1]], paleta: [[0x5ae0ff], [0x7f5af0], [0x4ff08a], [0xffb340]] }},

  { categoria: 'muebles', id: 'inodoro-clasico', como: 'inodoro', estilo: 'clasico', nombre: 'Inodoro victoriano de cadena', precio: 300, ancho: 1, fondo: 1, piezas: [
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

function pintura(id, nombre, color) {
  return {
    id, categoria: 'reparar', nombre, precio: 45, usos: 2, pinta: color, pista: 'Arrástrala hasta una pared',
    piezas: [
      [0.28, 0.26, 0.28, 0, 0.13, 0, 0xd0d0d0, 'cil', { metal: 0.4, rugosidad: 0.4 }],
      [0.29, 0.1, 0.29, 0, 0.13, 0, color, 'cil'],
      [0.26, 0.02, 0.26, 0, 0.27, 0, color, 'cil'],
      [0.03, 0.3, 0.03, 0.13, 0.4, 0.05, 0xb07a4f, 'cil', { rz: -0.4 }],
      [0.08, 0.08, 0.03, 0.07, 0.26, 0.05, color, { rz: -0.4 }]
    ]
  };
}

export const MATERIALES = [
  { id: 'regadera-mano', categoria: 'limpieza', nombre: 'Regadera', precio: 30, herramienta: true, pista: 'Llenadla en un grifo (fregadero, lavabo, váter, bañera…) y tocad una planta para regarla', piezas: [
    [0.25, 0.03, 0.25, 0, 0.022, 0, 0x3f8f65, 'cil', { metal: 0.4, rugosidad: 0.35 }],
    [0.24, 0.2, 0.24, 0, 0.13, 0, 0x5cb88a, 'cil', { arriba: 0.86, metal: 0.35, rugosidad: 0.32 }],
    [0.236, 0.024, 0.236, 0, 0.15, 0, 0xf2d06b, 'cil', { arriba: 0.97, metal: 0.5, rugosidad: 0.3 }],
    [0.21, 0.21, 0.3, 0, 0.232, 0, 0x3f8f65, 'toro', { rx: PI / 2, tubo: 0.07, metal: 0.4, rugosidad: 0.3 }],
    [0.19, 0.006, 0.19, 0, 0.231, 0, 0x234a35, 'cil'],
    [0.04, 0.3, 0.04, -0.2, 0.17, 0, 0x5cb88a, 'cil', { rz: 0.85, arriba: 0.7, metal: 0.35, rugosidad: 0.32 }],
    [0.085, 0.035, 0.085, -0.322, 0.277, 0, 0xc9ccd1, 'cil', { rz: 0.85, arriba: 1.3, metal: 0.7, rugosidad: 0.25 }],
    [0.105, 0.006, 0.105, -0.336, 0.29, 0, 0x8f969d, 'cil', { rz: 0.85, metal: 0.7, rugosidad: 0.3 }],
    [0.2, 0.17, 0.06, 0.02, 0.232, 0, 0x3f8f65, 'toro', { arco: PI, tubo: 0.12, metal: 0.4, rugosidad: 0.3 }],
    [0.1, 0.14, 0.06, 0.1, 0.13, 0, 0x3f8f65, 'toro', { arco: PI, tubo: 0.14, rz: -PI / 2, metal: 0.4, rugosidad: 0.3 }]
  ]},
  { id: 'insecticida', categoria: 'limpieza', nombre: 'Insecticida', precio: 35, usos: 4, limpia: 'bichos', pista: 'Arrástralo hasta los bichos (o a la habitación si hay cucarachas)', piezas: [
    [0.12, 0.3, 0.12, 0, 0.15, 0, 0x5ac8a8, 'cil'],
    [0.125, 0.1, 0.125, 0, 0.14, 0, 0xf0eae1, 'cil'],
    [0.08, 0.06, 0.08, 0, 0.33, 0, 0xf0eae1, 'cil'],
    [0.07, 0.03, 0.03, 0.04, 0.35, 0, 0xe05050]
  ]},
  { id: 'limpiador', categoria: 'limpieza', nombre: 'Fregona y cubo', precio: 15, usos: 6, limpia: 'barro', pista: 'Arrástralo hasta las manchas del suelo', piezas: [
    [0.3, 0.25, 0.3, 0, 0.125, 0, 0x5a9fd6, 'cil'],
    [0.26, 0.02, 0.26, 0, 0.24, 0, 0xc8e6f5, 'cil'],
    [0.03, 0.7, 0.03, 0.05, 0.5, 0, 0xd9b98c, 'cil', { rz: 0.2 }],
    [0.18, 0.08, 0.18, -0.02, 0.24, 0, 0xf2efe9, 'esfera']
  ]},
  { id: 'clavos', categoria: 'reparar', nombre: 'Martillo y clavos', precio: 25, pista: 'Arrástralo hasta la tabla levantada', piezas: [
    [0.05, 0.4, 0.05, 0, 0.2, 0, 0xb07a4f, 'cil'],
    [0.24, 0.07, 0.08, 0.03, 0.42, 0, 0x8c8c8c, { metal: 0.6, rugosidad: 0.3 }],
    [0.015, 0.1, 0.015, 0.15, 0.05, 0.06, 0xaaaaaa, 'cil'],
    [0.015, 0.1, 0.015, 0.19, 0.05, 0.0, 0xaaaaaa, 'cil']
  ]},
  { id: 'cristal', categoria: 'reparar', nombre: 'Cristal', precio: 90, pista: 'Arrástralo hasta la ventana rota', piezas: [
    [0.5, 0.6, 0.03, 0, 0.3, 0, 0xa9d4e8, { transparente: 0.75 }],
    [0.06, 0.4, 0.01, -0.1, 0.33, 0.02, 0xf0eae1, { rz: 0.5 }],
    [0.03, 0.2, 0.01, 0.05, 0.38, 0.02, 0xf0eae1, { rz: 0.5 }]
  ]},
  { id: 'masilla', categoria: 'reparar', nombre: 'Masilla', precio: 30, pista: 'Arrástrala hasta las grietas de la pared', piezas: [
    [0.28, 0.24, 0.28, 0, 0.12, 0, 0xf2efe9, 'cil'],
    [0.3, 0.03, 0.3, 0, 0.255, 0, 0xb0b0b0, 'cil'],
    [0.12, 0.01, 0.18, 0.1, 0.3, 0.05, 0x8c8c8c, { rx: 0.3, metal: 0.5 }]
  ]},
  { id: 'antihumedad', categoria: 'reparar', nombre: 'Antihumedad', precio: 35, pista: 'Arrástralo hasta las manchas de humedad', piezas: [
    [0.12, 0.32, 0.12, 0, 0.16, 0, 0x5a9fd6, 'cil'],
    [0.1, 0.08, 0.1, 0, 0.36, 0, 0xf0eae1, 'cil'],
    [0.06, 0.08, 0.02, 0, 0.17, 0.06, 0xf0eae1, 'esfera']
  ]},
  pintura('pintura-crema', 'Pintura crema', 0xf3eadb),
  pintura('pintura-rosa', 'Pintura rosa', 0xf6d5da),
  pintura('pintura-azul', 'Pintura azul', 0xd3e4f2),
  pintura('pintura-verde', 'Pintura verde', 0xd8ead2),
  pintura('pintura-amarilla', 'Pintura amarilla', 0xf7e7b5),
  pintura('pintura-lila', 'Pintura lila', 0xe2d7f0),
  { id: 'atrapapolvo', categoria: 'limpieza', nombre: 'Bayeta atrapapolvo', precio: 10, usos: 5, pista: 'Arrástrala hasta el polvo', limpia: 'polvo', piezas: [
    [0.34, 0.04, 0.26, 0, 0.02, 0, 0xf2d06b, { ry: 0.3 }],
    [0.34, 0.04, 0.26, 0.02, 0.06, 0.01, 0x7fa3c6, { ry: -0.2 }],
    [0.2, 0.06, 0.2, 0.05, 0.1, 0.03, 0xf0eae1, 'esfera']
  ]},
  { id: 'plumero', categoria: 'limpieza', nombre: 'Plumero', precio: 12, usos: 6, pista: 'Arrástralo hasta las telarañas', limpia: 'telarana', piezas: [
    [0.03, 0.45, 0.03, 0, 0.22, 0, 0xb07a4f, 'cil'],
    [0.2, 0.26, 0.2, 0, 0.55, 0, 0xf4b3be, 'esfera'],
    [0.16, 0.2, 0.16, 0.06, 0.6, 0.04, 0xf2d06b, 'esfera']
  ]},
  { id: 'bolsitas', categoria: 'limpieza', nombre: 'Bolsitas para cacas', precio: 10, usos: 10, pista: 'Arrástralas hasta la caca', limpia: 'caca', piezas: [
    [0.14, 0.24, 0.14, 0, 0.12, 0, 0x6cc08a, 'cil'],
    [0.15, 0.04, 0.15, 0, 0.25, 0, 0x4e9d6b, 'cil'],
    [0.12, 0.14, 0.02, 0.1, 0.1, 0.06, 0xa8e0b8, { rz: 0.3 }]
  ]},
  { id: 'servicio-limpieza', categoria: 'limpieza', nombre: 'Robot de limpieza (3 días)', precio: 350, servicio: 'limpiadora', pista: 'Robi, un robot de limpieza, vendrá a dejar la casa reluciente cada poco rato durante 3 días', piezas: [
    [0.5, 0.12, 0.5, 0, 0.06, 0, 0x5ac8b8, 'cil'],
    [0.42, 0.4, 0.42, 0, 0.32, 0, 0xdfe8ee, 'cil', { metal: 0.3, rugosidad: 0.35 }],
    [0.48, 0.34, 0.38, 0, 0.7, 0, 0xdfe8ee, { metal: 0.3, rugosidad: 0.35 }],
    [0.38, 0.22, 0.02, 0, 0.7, 0.195, 0x223a40],
    [0.07, 0.09, 0.02, -0.08, 0.72, 0.21, 0x7ff0d8, 'esfera', { brillo: true }],
    [0.07, 0.09, 0.02, 0.08, 0.72, 0.21, 0x7ff0d8, 'esfera', { brillo: true }],
    [0.02, 0.14, 0.02, 0, 0.94, 0, 0xdfe8ee, 'cil'],
    [0.08, 0.08, 0.08, 0, 1.03, 0, 0xf4b3be, 'esfera']
  ]},
  { id: 'jardin', categoria: 'limpieza', enTienda: false, nombre: 'Jardín para el perro', precio: 800, servicio: 'jardin', pista: 'Un trocito de césped junto a la casa: los perros harán ahí sus cosas', piezas: [
    [0.9, 0.1, 0.9, 0, 0.05, 0, 0x8a6a4a],
    [0.88, 0.04, 0.88, 0, 0.12, 0, 0x7cc46a],
    [0.04, 0.22, 0.9, -0.43, 0.24, 0, 0xf0eae1],
    [0.9, 0.22, 0.04, 0, 0.24, -0.43, 0xf0eae1],
    [0.08, 0.08, 0.08, 0.2, 0.18, 0.2, 0xf28aa0, 'esfera'],
    [0.07, 0.07, 0.07, 0.28, 0.17, 0.1, 0xf7e07a, 'esfera'],
    [0.3, 0.3, 0.3, -0.15, 0.3, -0.15, 0x5a9e4b, 'esfera']
  ]},
  { id: 'pienso', categoria: 'mascotas', nombre: 'Comida para mascotas', precio: 20, usos: 5, pista: 'Toca a tu mascota y dale de comer', piezas: [
    [0.3, 0.4, 0.15, 0, 0.2, 0, 0xd9a05a],
    [0.2, 0.15, 0.01, 0, 0.22, 0.08, 0xf0eae1],
    [0.08, 0.05, 0.02, 0, 0.22, 0.09, 0xc0504d, 'esfera']
  ]},
  { id: 'chuches', categoria: 'mascotas', nombre: 'Chuches', precio: 15, usos: 6, pista: 'Toca a tu mascota y dale un premio', piezas: [
    [0.22, 0.25, 0.22, 0, 0.125, 0, 0xe8f4f8, 'cil', { transparente: 0.55 }],
    [0.24, 0.05, 0.24, 0, 0.27, 0, 0xe58f9e, 'cil'],
    [0.07, 0.07, 0.07, -0.04, 0.06, 0.03, 0xf2d06b, 'esfera'],
    [0.07, 0.07, 0.07, 0.04, 0.07, -0.02, 0xe05050, 'esfera'],
    [0.07, 0.07, 0.07, 0.01, 0.13, 0.03, 0x6cc08a, 'esfera'],
    [0.07, 0.07, 0.07, -0.03, 0.15, -0.04, 0x5a9fd6, 'esfera']
  ]},
  { id: 'acc-lazo', categoria: 'mascotas', nombre: 'Lazo para mascota', precio: 45, accesorio: 'lazo', pista: 'Toca a tu mascota → 🎀 Ropa', piezas: [
    [0.14, 0.2, 0.14, -0.1, 0.12, 0, 0xe05070, 'cono', { rz: Math.PI / 2 }],
    [0.14, 0.2, 0.14, 0.1, 0.12, 0, 0xe05070, 'cono', { rz: -Math.PI / 2 }],
    [0.08, 0.08, 0.08, 0, 0.12, 0, 0xc0405a, 'esfera']
  ]},
  { id: 'acc-gorro', categoria: 'mascotas', nombre: 'Gorrito de lana', precio: 60, accesorio: 'gorro', pista: 'Toca a tu mascota → 🎀 Ropa', piezas: [
    [0.26, 0.3, 0.26, 0, 0.2, 0, 0xd23c3c, 'cono'],
    [0.3, 0.06, 0.3, 0, 0.05, 0, 0xf7f4ef, 'cil'],
    [0.08, 0.08, 0.08, 0, 0.37, 0, 0xf7f4ef, 'esfera']
  ]},
  { id: 'acc-collar', categoria: 'mascotas', nombre: 'Collar con chapita', precio: 40, accesorio: 'collar', pista: 'Toca a tu mascota → 🎀 Ropa', piezas: [
    [0.3, 0.04, 0.3, 0, 0.1, 0, 0x4f81bd, 'cil'],
    [0.07, 0.07, 0.02, 0, 0.06, 0.15, 0xf2c84b, 'cil', { rx: Math.PI / 2, metal: 0.6, rugosidad: 0.3 }]
  ]},
  { id: 'acc-gafas', categoria: 'mascotas', nombre: 'Gafas de sol', precio: 70, accesorio: 'gafas', pista: 'Toca a tu mascota → 🎀 Ropa', piezas: [
    [0.12, 0.02, 0.12, -0.08, 0.1, 0, 0x1e1e1e, 'cil', { rx: Math.PI / 2 }],
    [0.12, 0.02, 0.12, 0.08, 0.1, 0, 0x1e1e1e, 'cil', { rx: Math.PI / 2 }],
    [0.06, 0.015, 0.015, 0, 0.1, 0, 0x1e1e1e]
  ]},
  { id: 'acc-corona', categoria: 'mascotas', nombre: 'Corona real', precio: 150, accesorio: 'corona', pista: 'Toca a tu mascota → 🎀 Ropa', piezas: [
    [0.24, 0.1, 0.24, 0, 0.05, 0, 0xf2c84b, 'cil', { metal: 0.6, rugosidad: 0.3 }],
    [0.05, 0.08, 0.05, 0.09, 0.14, 0, 0xf2c84b, 'cono', { metal: 0.6, rugosidad: 0.3 }],
    [0.05, 0.08, 0.05, -0.09, 0.14, 0, 0xf2c84b, 'cono', { metal: 0.6, rugosidad: 0.3 }],
    [0.05, 0.08, 0.05, 0, 0.14, 0.09, 0xf2c84b, 'cono', { metal: 0.6, rugosidad: 0.3 }],
    [0.04, 0.04, 0.04, 0, 0.05, 0.12, 0xe05070, 'esfera']
  ]},
  { id: 'vale-zorro', categoria: 'mascotas', nombre: 'Zorrito', enTienda: false, rareza: 'legendario', mascota: 'zorro', pista: 'Tócalo para darle la bienvenida a casa' },
  { id: 'vale-dragon', categoria: 'mascotas', nombre: 'Panda', enTienda: false, rareza: 'legendario', mascota: 'panda', pista: 'Tócalo para darle la bienvenida a casa' },
  { id: 'vale-pinguino', categoria: 'mascotas', nombre: 'Pingüino', enTienda: false, rareza: 'epico', mascota: 'pinguino', pista: 'Tócalo para darle la bienvenida a casa' }
];

export function infoItem(id) {
  const mueble = CATALOGO.find(d => d.id === id);
  if (mueble) return { ...mueble, tipo: 'mueble' };
  const material = MATERIALES.find(d => d.id === id);
  return material ? { ...material, tipo: 'material' } : null;
}

export function precioVenta(info) {
  const base = info.precio ?? PRECIO_RAREZA[info.rareza] ?? 0;
  return Math.floor(base / 4);
}

const USOS = {
  tele: 'Tocadla para poner dibujos: las mascotas se sientan a verlos',
  nevera: 'Dejad notitas pegadas para tu pareja',
  cocina: 'Para cocinar recetas con ingredientes de la despensa',
  lavadora: 'Lavad aquí la ropa sucia de casa',
  chimenea: 'Encendedla en invierno y la casa será más acogedora',
  sofa: 'Relax: las mascotas se suben a haceros compañía. Con el uso se desgasta y se puede tapizar',
  'sillon-huevo': 'Relax: las mascotas se suben a haceros compañía',
  puff: 'Relax con las mascotas. Con el uso se desgasta y se puede tapizar',
  'puff-corazon': 'Relax: las mascotas se suben a haceros compañía',
  cama: 'Con el uso se desgasta y se puede tapizar',
  silla: 'Con el uso se desgasta y se puede tapizar',
  radio: 'Pone música, y vuestra canción si la apuntáis en Ajustes',
  piano: 'Tocadlo o dejad que os enseñe canciones',
  acuario: 'Dadles de comer cada día: con 5 días seguidos tendrán crías',
  huerto: 'Plantad, regad y cosechad: da monedas e ingredientes',
  comedero: 'Para que coman vuestras mascotas',
  'cama-mascota': 'Las mascotas duermen aquí',
  rascador: 'Las mascotas juegan y se suben aquí',
  pelota: 'Juguete para las mascotas',
  caseta: 'Una casita para que descansen las mascotas',
  robot: 'Va limpiando solo la suciedad del suelo',
  arenero: 'Gatos, conejos y koalas hacen aquí sus cosas en vez de en el suelo',
  trampa: 'Atrapa los bichos que aparezcan por casa',
  'cama-doble': 'Una cama grande para los dos. Con el uso se desgasta y se puede tapizar',
  'sofa-dos': 'Relax: las mascotas se suben a haceros compañía. Con el uso se desgasta y se puede tapizar',
  butaca: 'Leed un rato: os relaja y suma a lo acogedor',
  libreria: 'Cuanto más llena, más acogedora la casa',
  tocadiscos: 'Pone vinilos: música relajante para toda la casa',
  'reloj-pie': 'Su péndulo no para y da las horas',
  consola: 'Para echar unas partidas a Neon Run desde el sofá',
  hamaca: 'Para echarse la siesta al aire libre',
  bici: 'Dad un paseo por el barrio',
  jacuzzi: 'Burbujas calentitas para los dos',
  encimera: 'Fregad los platos y dejad cosas encima',
  isla: 'Poned taburetes alrededor y desayunad juntos',
  microondas: 'Calentad algo rapidito',
  cafetera: 'Haced café: si tu pareja está conectada, le llega uno a ella también',
  banera: 'Un baño de espuma relajante (y sirve para bañar a las mascotas)',
  lavabo: 'Lavaos los dientes y miraos al espejo',
  pecera: 'Los peces nadan solos, ni hay que limpiarla',
  jaula: 'Un pajarito que canta por las mañanas',
  'torre-gato': 'Los gatos trepan, rascan y se echan la siesta arriba',
  ventilador: 'Encendedlo en verano para estar fresquitos',
  coche: 'Para el garaje: dad una vuelta por la ciudad',
  'banco-trabajo': 'Para el taller: arreglad y fabricad cosas',
  'mostrador-tienda': 'Para vuestra tienda del bajo'
};
const PLANTAS_USO = ['planta', 'cactus', 'jarron', 'cerezo', 'rosas', 'maceta-grande', 'monstera', 'bonsai', 'tulipanes'];
for (const d of CATALOGO) {
  if (d.uso) continue;
  if (USOS[d.id]) d.uso = USOS[d.id];
  else if (PLANTAS_USO.includes(d.id)) d.uso = 'Regadla una vez al día para que esté bonita';
  else if (d.encendible) d.uso = 'Tocadla para encenderla o apagarla';
}

const ESCALA_VISUAL = {
  jarron: 1.7, cactus: 1.6, radio: 1.35, 'lampara-mesa': 1.4, libros: 1.3, pelota: 1.4, trampa: 1.35, comedero: 1.3,
  'lampara-lava': 1.3, calendario: 1.4, 'tarro-preguntas': 1.5, velas: 1.45, 'lampara-corazon': 1.4, rosas: 1.5,
  'cojin-corazon': 1.25, impresora: 1.1, peluche: 1.15, caballete: 0.9, bonsai: 1.5, tocadiscos: 1.25, consola: 1.3, gnomo: 1.4, microondas: 1.1, cafetera: 1.4, especiero: 1.3, frutero: 1.4, pecera: 1.3, tulipanes: 1.4, castanas: 1.4, chocolate: 1.5, flotador: 1.3
};
for (const d of CATALOGO) if (ESCALA_VISUAL[d.id]) d.escala = ESCALA_VISUAL[d.id];

export const ESTILOS = { clasico: 'Clásico', moderno: 'Moderno', futurista: 'Futurista', rustico: 'Rústico', nordico: 'Nórdico', boho: 'Boho', retro: 'Retro', japones: 'Japonés', gamer: 'Gamer', industrial: 'Industrial', mediterraneo: 'Mediterráneo' };

export const NOVEDADES = ['cocina-industrial', 'cocina-nordica', 'cocina-japonesa', 'horno-pizza', 'nevera-smart', 'isla-rustica', 'fregadero-granja', 'lavavajillas', 'despensa', 'cafetera-espresso', 'banera-esquina', 'ducha-industrial', 'lavabo-rustico', 'lavabo-japones', 'lavabo-mediterraneo', 'inodoro-inteligente', 'inodoro-clasico', 'cesto-ropa', 'espejo-led', 'carrito-bano', 'cama-donut', 'cama-cueva', 'cama-capsula', 'cama-tipi', 'cama-retro', 'cama-gamer', 'cama-zabuton', 'cama-elevada', 'comedero-madera', 'comedero-automatico', 'comedero-japones', 'fuente-mascota', 'comedero-mediterraneo', 'rascador-cactus', 'arbol-gato', 'rascador-carton', 'cuadro-abstracto', 'cuadro-paisaje', 'espejo-sol', 'reloj-sol', 'reloj-industrial', 'estantes-flotantes', 'macrame', 'kakejiku', 'paneles-hex', 'platos-pared', 'alfombra-persa', 'alfombra-yute', 'alfombra-bereber', 'ficus-lira', 'jarron-pampas', 'escultura-anillo', 'lampara-sal', 'ikebana', 'holograma', 'escalera-mantas', 'barbacoa-obra', 'kamado', 'mesa-teca', 'set-bistro', 'sofa-palets', 'tumbona-ratan', 'balancin', 'pergola', 'sillon-colgante', 'brasero', 'estanque', 'invernadero', 'cobertizo', 'limonero', 'palmera', 'jardinera-lavanda', 'jardin-cactus', 'farolillos-solares', 'bebedero', 'carretilla', 'guitarra', 'guitarra-electrica', 'piano-vertical', 'bateria', 'escritorio-gamer', 'mesa-billar', 'futbolin', 'diana', 'pinball', 'mesa-ajedrez', 'estanteria-cubos', 'chaise-longue', 'lampara-papel', 'lampara-bolas', 'pantalla-cine', 'mueble-vinilos', 'cojines-suelo', 'barra-bar', 'planta-paraiso', 'globo-vintage', 'cama-dosel', 'cama-nordica', 'cama-capitone', 'litera', 'mesita-retro', 'mesita-rustica', 'armario-clasico', 'armario-moderno', 'tocador', 'comoda-retro', 'biombo', 'burro-ropa', 'espejo-arco', 'ducha', 'banera-moderna', 'ofuro', 'lavabo-pedestal', 'lavabo-doble', 'inodoro-moderno', 'estanteria-bano', 'cocina-retro', 'cocina-rustica', 'cocina-moderna', 'nevera-retro', 'nevera-americana', 'encimera-rustica', 'isla-moderna', 'mesa-redonda', 'mesa-industrial', 'mesa-marmol', 'silla-nordica', 'silla-rustica', 'silla-industrial', 'silla-terciopelo', 'taburete-bar', 'vitrina-clasica', 'estanteria-cocina', 'lampara-industrial', 'carrito-cocina', 'botellero', 'sofa-chester', 'sofa-esquina', 'sofa-curvo', 'sofa-rustico', 'futon', 'sillon-relax', 'sillon-mimbre', 'silla-gamer', 'puf-pera', 'banco-rustico', 'mesa-rustica', 'mesa-cristal', 'mesa-futurista', 'estanteria-escalera', 'aparador-retro', 'cama-futurista', 'cama-rustica', 'lampara-anillo', 'estufa-lena', 'mueble-tv', 'coche', 'banco-trabajo', 'mostrador-tienda', 'encimera', 'isla', 'microondas', 'cafetera', 'especiero', 'frutero', 'banera', 'lavabo', 'inodoro', 'toallero', 'alfombra-bano', 'pecera', 'jaula', 'torre-gato', 'tulipanes', 'cometa', 'ventilador', 'flotador', 'castanas', 'paraguero', 'trineo', 'chocolate', 'regadera', 'tumbona-playa', 'mantas', 'muneco-nieve', 'cama-doble', 'sofa-dos', 'butaca', 'mesa-centro', 'libreria', 'taburete', 'recibidor', 'perchero', 'monstera', 'bonsai', 'tocadiscos', 'lampara-arco', 'reloj-pie', 'neon-corazon', 'consola', 'hamaca', 'gnomo', 'bici', 'jacuzzi'];
for (const d of CATALOGO) if (NOVEDADES.includes(d.id)) d.nuevo = true;

encarecer(CATALOGO);
encarecer(MATERIALES);
for (const k of Object.keys(PRECIO_RAREZA)) PRECIO_RAREZA[k] = caro(PRECIO_RAREZA[k]);
