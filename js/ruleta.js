import { CATALOGO, MATERIALES } from './catalogo.js';

export const COSTE_TIRADA = 290;

export const ICONO_RULETA = '<svg class="ico-ruleta" viewBox="0 0 64 64" aria-hidden="true"><circle cx="38" cy="38" r="20" fill="#e56b8a"/><path d="M20 30 C32 22 46 26 56 34 M19 40 C32 33 47 36 57 45 M24 50 C34 44 46 47 52 54 M30 19 C27 32 30 46 38 57 M42 18 C40 30 44 44 52 52" fill="none" stroke="#fbd0db" stroke-width="2.4" stroke-linecap="round"/><g fill="#f0a64a" stroke="#fff" stroke-width="2"><ellipse cx="18" cy="22" rx="10" ry="9"/><circle cx="8" cy="10" r="4.2"/><circle cx="16" cy="6.5" r="4.2"/><circle cx="25" cy="8" r="4.2"/><circle cx="30" cy="15" r="4"/></g></svg>';

export const SEGMENTOS = [
  { tipo: 'monedas', cantidad: 20, tam: 12, color: '#f2c75c' },
  { tipo: 'item', rareza: 'raro', tam: 11, color: '#7fb2ec' },
  { tipo: 'nada', tam: 10, color: '#9c8f86' },
  { tipo: 'item', rareza: 'comun', tam: 13, color: '#8fcfa6' },
  { tipo: 'ticket', cantidad: 1, tam: 5, color: '#f08aa4' },
  { tipo: 'monedas', cantidad: 60, tam: 10, color: '#f0a64a' },
  { tipo: 'perder', cantidad: 100, tam: 7, color: '#e0604f' },
  { tipo: 'item', rareza: 'epico', tam: 8, color: '#b07ee0' },
  { tipo: 'monedas', cantidad: 10, tam: 11, color: '#e8d49a' },
  { tipo: 'item', rareza: 'legendario', tam: 4, color: '#ffb52e' }
];

const TOTAL_TAM = SEGMENTOS.reduce((s, x) => s + x.tam, 0);
let acum = 0;
for (const s of SEGMENTOS) {
  s.ini = acum / TOTAL_TAM;
  acum += s.tam;
  s.fin = acum / TOTAL_TAM;
}

export function segmentoEn(fraccion) {
  const f = ((fraccion % 1) + 1) % 1;
  const i = SEGMENTOS.findIndex(s => f >= s.ini && f < s.fin);
  return i < 0 ? SEGMENTOS.length - 1 : i;
}

const COMUNES = ['pintura-crema', 'pintura-rosa', 'pintura-azul', 'pintura-verde', 'pintura-amarilla', 'pintura-lila', 'pienso', 'chuches', 'pelota', 'cactus', 'jarron', 'libros'];

export function poolDe(rareza) {
  if (rareza === 'comun') return COMUNES;
  return [...CATALOGO, ...MATERIALES].filter(d => d.rareza === rareza && !(d.mascota && d.mascota !== 'gato')).map(d => d.id);
}

export const PIEZAS_PREMIO = {
  monedas: [
    [0.3, 0.06, 0.3, 0, 0.03, 0, 0xf2c84b, 'cil', { metal: 0.5, rugosidad: 0.35 }],
    [0.3, 0.06, 0.3, 0.02, 0.09, 0.01, 0xf7d65e, 'cil', { metal: 0.5, rugosidad: 0.35 }],
    [0.3, 0.06, 0.3, -0.01, 0.15, -0.01, 0xf2c84b, 'cil', { metal: 0.5, rugosidad: 0.35 }],
    [0.3, 0.06, 0.3, 0.12, 0.15, 0.2, 0xf7d65e, 'cil', { metal: 0.5, rugosidad: 0.35, rx: 1.2 }]
  ],
  ticket: [
    [0.5, 0.04, 0.28, 0, 0.02, 0, 0xf28aa0],
    [0.04, 0.045, 0.28, 0.12, 0.022, 0, 0xf0eae1],
    [0.12, 0.05, 0.12, -0.08, 0.025, 0, 0xffe08a, 'cil']
  ],
  regalo: color => [
    [0.4, 0.34, 0.4, 0, 0.17, 0, color],
    [0.44, 0.08, 0.44, 0, 0.36, 0, color],
    [0.08, 0.42, 0.42, 0, 0.21, 0, 0xf0eae1],
    [0.42, 0.42, 0.08, 0, 0.21, 0, 0xf0eae1],
    [0.12, 0.1, 0.06, -0.06, 0.44, 0, 0xf0eae1, 'esfera', { rz: 0.5 }],
    [0.12, 0.1, 0.06, 0.06, 0.44, 0, 0xf0eae1, 'esfera', { rz: -0.5 }]
  ]
};

export const COLOR_REGALO = { comun: 0x9aa5b1, raro: 0x4f8fe0, epico: 0xa35ee0, legendario: 0xf0a020 };

export function elegirSegmento() {
  let r = Math.random() * TOTAL_TAM;
  for (let i = 0; i < SEGMENTOS.length; i++) {
    r -= SEGMENTOS[i].tam;
    if (r <= 0) return i;
  }
  return 0;
}

export function resolverPremio(indice) {
  const s = SEGMENTOS[indice];
  if (s.tipo !== 'item') return { ...s };
  const pool = poolDe(s.rareza);
  return { tipo: 'item', rareza: s.rareza, id: pool[Math.floor(Math.random() * pool.length)] };
}
