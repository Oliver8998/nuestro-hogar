import { lienzo } from './trabajos4.js';
import { cronometro, bucle, marcador } from './trabajos2.js';
import { paredBonita, sueloMadera, rodapie } from './mjdibujo.js';

function emoji(g, e, x, y, tam) {
  g.font = `${tam}px serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#000';
  g.fillText(e, x, y);
}

const SECTORES = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

function puntuar(dx, dy, R) {
  const d = Math.hypot(dx, dy) / R;
  if (d < 0.05) return { p: 50, t: '¡DIANA!' };
  if (d < 0.11) return { p: 25, t: 'Bull 25' };
  if (d > 1) return { p: 0, t: 'Fuera' };
  let a = Math.atan2(dx, -dy) * 180 / Math.PI;
  if (a < 0) a += 360;
  const s = SECTORES[Math.floor(((a + 9) % 360) / 18)];
  if (d > 0.47 && d < 0.54) return { p: s * 3, t: `Triple ${s}` };
  if (d > 0.93) return { p: s * 2, t: `Doble ${s}` };
  return { p: s, t: String(s) };
}

function diana(g, cx, cy, R) {
  g.fillStyle = 'rgba(0,0,0,.25)';
  g.beginPath(); g.arc(cx + 5, cy + 8, R * 1.2, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1e1a18';
  g.beginPath(); g.arc(cx, cy, R * 1.2, 0, Math.PI * 2); g.fill();
  const anillo = (r0, r1, c1, c2) => {
    for (let i = 0; i < 20; i++) {
      const a0 = (i * 18 - 9 - 90) * Math.PI / 180, a1 = a0 + Math.PI / 10;
      g.fillStyle = i % 2 ? c2 : c1;
      g.beginPath(); g.arc(cx, cy, r1, a0, a1); g.arc(cx, cy, r0, a1, a0, true); g.fill();
    }
  };
  anillo(0.93 * R, R, '#d33b3b', '#2f8f4e');
  anillo(0.54 * R, 0.93 * R, '#1c1c1c', '#f1e3c3');
  anillo(0.47 * R, 0.54 * R, '#d33b3b', '#2f8f4e');
  anillo(0.11 * R, 0.47 * R, '#1c1c1c', '#f1e3c3');
  g.fillStyle = '#2f8f4e';
  g.beginPath(); g.arc(cx, cy, 0.11 * R, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#d33b3b';
  g.beginPath(); g.arc(cx, cy, 0.05 * R, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#c9ced3';
  g.lineWidth = 1;
  for (const r of [0.11, 0.47, 0.54, 0.93, 1]) { g.beginPath(); g.arc(cx, cy, r * R, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#fff';
  g.font = `900 ${Math.max(10, R * 0.11)}px system-ui, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  SECTORES.forEach((s, i) => { const a = (i * 18 - 90) * Math.PI / 180; g.fillText(s, cx + Math.cos(a) * R * 1.1, cy + Math.sin(a) * R * 1.1); });
}

function dardo(g, x, y, k = 1, color = '#e0533f', ang = -0.5) {
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.scale(k, k);
  g.fillStyle = '#9aa3ab';
  g.fillRect(-1, 0, 2, 6);
  g.fillStyle = '#3a3f44';
  g.beginPath(); g.roundRect(-2.5, 6, 5, 14, 2); g.fill();
  g.fillStyle = '#c9a24a';
  g.fillRect(-1, 20, 2, 10);
  g.fillStyle = color;
  g.beginPath(); g.moveTo(0, 26); g.lineTo(-8, 38); g.lineTo(0, 34); g.lineTo(8, 38); g.fill();
  g.restore();
}

export function jugarDiana(j, s) {
  j.info('Mantén pulsado para aguantar la respiración y apuntar mejor. Suelta para lanzar el dardo');
  const L = lienzo(j);
  const { g, W, H } = L;
  const R = Math.min(W * 0.31, H * 0.26);
  const cx = W / 2, cy = 58 + R * 1.25;
  const COLORES = ['#e0533f', '#3c7fd0', '#f2c15b'];
  let ronda = 0, dardoN = 0, total = 0, tt = 0, aliento = 1, sujeta = false, vuelo = null, clavados = [], rondas = [[], [], []], fin = false, pausa = 0, fase = Math.random() * 10;
  const mira = { x: cx, y: cy };
  const marcar = () => marcador(j, `🎯 Ronda ${Math.min(3, ronda + 1)}/3 · ${total} puntos`);
  marcar();
  L.abajo = () => { if (!vuelo && !fin && pausa <= 0) sujeta = true; };
  L.arriba = () => {
    if (!sujeta) return;
    sujeta = false;
    lanzar();
  };
  const lanzar = () => {
    vuelo = { x0: W / 2 + (dardoN - 1) * 40, y0: H + 20, x1: mira.x + (Math.random() - 0.5) * 6, y1: mira.y + (Math.random() - 0.5) * 6, t: 0 };
    s.sonido.ruido && s.sonido.ruido(0.12, { volumen: 0.04, freq: 1800, q: 1 });
  };
  j.botSoltar = () => { sujeta = true; L.arriba(); };
  j.estadoBot = () => ({ dx: mira.x - cx, dy: mira.y - cy, R, libre: !vuelo && !fin && pausa <= 0 });
  const terminar = () => {
    fin = true;
    const p = Math.max(0, Math.min(1, total / 300));
    setTimeout(() => (parar(), j.final(`¡${total} puntos con 9 dardos!${total >= 200 ? ' Menuda puntería 🎯' : ''}`, p)), 900);
  };
  const parar = bucle(j, dt => {
    tt += dt;
    pausa = Math.max(0, pausa - dt);
    const k = (sujeta && aliento > 0 ? 0.3 : sujeta ? 1.6 : 1) * (0.9 + ronda * 0.15);
    if (sujeta) aliento = Math.max(0, aliento - dt / 1.6);
    else aliento = Math.min(1, aliento + dt / 1.2);
    fase += dt * k;
    const amp = R * (0.38 + ronda * 0.08);
    mira.x = cx + Math.sin(fase * 1.3) * amp + Math.sin(fase * 3.1) * amp * 0.15;
    mira.y = cy + Math.sin(fase * 1.7 + 1) * amp * 0.8 + Math.cos(fase * 2.6) * amp * 0.12;
    if (vuelo) {
      vuelo.t += dt * 4;
      if (vuelo.t >= 1) {
        const r = puntuar(vuelo.x1 - cx, vuelo.y1 - cy, R);
        total += r.p;
        rondas[ronda].push(r.p);
        clavados.push({ x: vuelo.x1, y: vuelo.y1, c: COLORES[dardoN], fuera: r.p === 0 });
        L.flotar(vuelo.x1, vuelo.y1 - 24, r.p ? `${r.t}` : 'Fuera…', r.p >= 50 ? '#d93a2f' : r.p >= 30 ? '#d29f3a' : r.p ? '#3a8f5a' : '#888');
        if (r.p >= 50) L.chispa(vuelo.x1, vuelo.y1, '✨', 8);
        s.sonido.tic && s.sonido.tic();
        if (r.p >= 30 && s.sonido.tono) s.sonido.tono(880, 0.05, 0.12, { tipo: 'triangle', volumen: 0.08 });
        vuelo = null;
        dardoN++;
        if (dardoN >= 3) {
          dardoN = 0;
          ronda++;
          pausa = 1.2;
          if (ronda >= 3) terminar();
          else setTimeout(() => { clavados = []; }, 1000);
        }
        marcar();
      }
    }
    paredBonita(g, W, H, 0);
    g.fillStyle = 'rgba(40,25,15,.25)';
    g.beginPath(); g.roundRect(cx - R * 1.35, cy - R * 1.35, R * 2.7, R * 2.7, 14); g.fill();
    g.fillStyle = '#6b4a2a';
    g.beginPath(); g.roundRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6, 12); g.fill();
    g.fillStyle = '#8a6440';
    g.beginPath(); g.roundRect(cx - R * 1.26, cy - R * 1.26, R * 2.52, R * 2.52, 10); g.fill();
    diana(g, cx, cy, R);
    for (const d of clavados) dardo(g, d.x, d.y, 1.3, d.c);
    if (vuelo) {
      const t = vuelo.t;
      const x = vuelo.x0 + (vuelo.x1 - vuelo.x0) * t, y = vuelo.y0 + (vuelo.y1 - vuelo.y0) * t - Math.sin(t * Math.PI) * 40;
      dardo(g, x, y, 2.2 - t * 1.2, COLORES[dardoN]);
    }
    if (!vuelo && !fin && pausa <= 0) {
      const col = sujeta && aliento > 0 ? '#3a8f5a' : '#d93a2f';
      g.strokeStyle = col;
      g.lineWidth = 2.5;
      g.beginPath(); g.arc(mira.x, mira.y, 14, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(mira.x - 22, mira.y); g.lineTo(mira.x - 6, mira.y); g.moveTo(mira.x + 6, mira.y); g.lineTo(mira.x + 22, mira.y); g.moveTo(mira.x, mira.y - 22); g.lineTo(mira.x, mira.y - 6); g.moveTo(mira.x, mira.y + 6); g.lineTo(mira.x, mira.y + 22); g.stroke();
      g.fillStyle = col;
      g.beginPath(); g.arc(mira.x, mira.y, 2, 0, Math.PI * 2); g.fill();
    }
    const py = cy + R * 1.4 + 10;
    const pz = { x: 14, y: py, w: W - 28, h: Math.min(110, H - py - 10) };
    g.fillStyle = '#2f3a33';
    g.beginPath(); g.roundRect(pz.x, pz.y, pz.w, pz.h, 10); g.fill();
    g.strokeStyle = '#8a6440';
    g.lineWidth = 5;
    g.stroke();
    g.fillStyle = '#eef3ee';
    g.font = '700 13px "Comic Sans MS", system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const fila = (pz.h - 20) / 3;
    for (let r = 0; r < 3; r++) {
      const y = pz.y + 14 + fila * (r + 0.5);
      g.globalAlpha = r === ronda && !fin ? 1 : 0.65;
      g.fillText(`Ronda ${r + 1}:  ${rondas[r].map(p => p).join(' + ') || '—'}${rondas[r].length === 3 ? ` = ${rondas[r].reduce((a, b) => a + b, 0)}` : ''}`, pz.x + 14, y);
    }
    g.globalAlpha = 1;
    g.font = '900 15px "Comic Sans MS", system-ui, sans-serif';
    g.textAlign = 'right';
    g.fillText(`Total: ${total}`, pz.x + pz.w - 14, pz.y + pz.h - 14);
    for (let i = 0; i < 3 - dardoN && !fin; i++) dardo(g, pz.x + pz.w - 60 + i * 18, pz.y + 12, 0.7, COLORES[dardoN + i], 0.2);
    const bx = W - 18, by = cy - R * 0.9, bh = R * 1.6;
    g.fillStyle = 'rgba(255,255,255,.75)';
    g.beginPath(); g.roundRect(bx - 8, by - 6, 16, bh + 12, 8); g.fill();
    g.fillStyle = aliento > 0.3 ? '#5ab0e8' : '#e57373';
    g.beginPath(); g.roundRect(bx - 4, by + bh * (1 - aliento), 8, bh * aliento, 4); g.fill();
    emoji(g, '🫁', bx, by + bh + 22, 18);
    L.efectos(dt);
  });
  cronometro(j, 90, () => { parar(); if (!fin) { fin = true; j.final(`¡${total} puntos!`, Math.max(0, Math.min(1, total / 300))); } });
}

const GATO_PIX = [
  'o........o',
  'oo......oo',
  'oooooooooo',
  'okwooookwo',
  'oooopooooo',
  'wooooooooo',
  '.oooooooo.',
  '.odoooodo.',
  '.oo....oo.'
];
const COL_PIX = { o: '#f08c2a', d: '#a8561a', w: '#fff3e0', k: '#1a1a1a', p: '#f07c9a' };

function pixGato(g, x, y, escala, mira, estira) {
  g.save();
  g.translate(x, y);
  g.scale(mira, 1 + estira);
  GATO_PIX.forEach((fila, r) => [...fila].forEach((c, k) => {
    if (c === '.') return;
    g.fillStyle = COL_PIX[c];
    g.fillRect((k - 5) * escala, (r - 9) * escala, escala, escala);
  }));
  g.restore();
}

export function jugarConsola(j, s) {
  j.info('Toca o mantén a la izquierda o a la derecha para mover al gato. ¡Sube todo lo que puedas sin caerte!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const pantalla = { x: 10, y: 44, w: W - 20, h: H - 54 };
  const P = pantalla;
  let gato = { x: P.w / 2, y: P.h - 60, vx: 0, vy: -760, mira: 1, estira: 0 };
  let camara = 0, alto = 0, peces = 0, dir = 0, plataformas = [], cogidos = [], fin = false, tt = 0, ultimoY = P.h - 20;
  const pulsando = new Map();
  const ESC = 4;
  const crear = y => {
    const nivel = Math.min(1, -y / 9000);
    const r = Math.random();
    const tipo = r < 0.12 + nivel * 0.18 ? 'mueve' : r < 0.2 + nivel * 0.2 ? 'muelle' : 'normal';
    const w = 64 - nivel * 16;
    const p = { x: 10 + Math.random() * (P.w - w - 20), y, w, tipo, vx: tipo === 'mueve' ? (Math.random() < 0.5 ? -1 : 1) * (50 + nivel * 70) : 0, roto: 0 };
    plataformas.push(p);
    if (Math.random() < 0.35) cogidos.push({ x: p.x + p.w / 2, y: y - 26, ok: false });
    if (Math.random() < 0.1 + nivel * 0.25) plataformas.push({ x: 10 + Math.random() * (P.w - 70), y: y - 30 - Math.random() * 20, w: 56, tipo: 'rompe', vx: 0, roto: 0 });
  };
  plataformas.push({ x: 0, y: P.h - 20, w: P.w, tipo: 'normal', vx: 0, roto: 0 });
  const generar = () => {
    while (ultimoY > camara - 60) {
      const nivel = Math.min(1, -ultimoY / 9000);
      ultimoY -= 52 + Math.random() * (40 + nivel * 55);
      crear(ultimoY);
    }
  };
  generar();
  const marcar = () => marcador(j, `🐱 ${Math.floor(alto / 10)} m · 🐟 ${peces}`);
  marcar();
  const actualizarDir = () => {
    let d = 0;
    for (const x of pulsando.values()) d += x < W / 2 ? -1 : 1;
    dir = Math.max(-1, Math.min(1, d));
  };
  const cv = g.canvas;
  const px = e => { const b = cv.getBoundingClientRect(); return (e.clientX - b.left) / b.width * W; };
  cv.addEventListener('pointerdown', e => { pulsando.set(e.pointerId, px(e)); actualizarDir(); });
  cv.addEventListener('pointermove', e => { if (pulsando.has(e.pointerId)) { pulsando.set(e.pointerId, px(e)); actualizarDir(); } });
  const suelta = e => { pulsando.delete(e.pointerId); actualizarDir(); };
  cv.addEventListener('pointerup', suelta);
  cv.addEventListener('pointercancel', suelta);
  j.botDir = d => { dir = d; };
  j.estadoBot = () => ({ x: gato.x, y: gato.y, vy: gato.vy, w: P.w, plats: plataformas.filter(p => p.tipo !== 'rompe' && p.y > camara - 40 && p.y < camara + P.h).map(p => [p.x, p.y, p.w]) });
  const acabar = txt => {
    if (fin) return;
    fin = true;
    s.sonido.error && s.sonido.error();
    const total = Math.floor(alto / 10) + peces * 10;
    setTimeout(() => { parar(); j.final(`${txt} ¡${Math.floor(alto / 10)} metros y ${peces} 🐟!`, Math.max(0, Math.min(1, total / 900))); }, 900);
  };
  const parar = bucle(j, dt => {
    tt += dt;
    if (!fin) {
      gato.vx += (dir * 300 - gato.vx) * Math.min(1, dt * 9);
      if (dir) gato.mira = dir;
      gato.x += gato.vx * dt;
      if (gato.x < -10) gato.x += P.w + 20;
      if (gato.x > P.w + 10) gato.x -= P.w + 20;
      const vy0 = gato.vy;
      gato.vy += 1500 * dt;
      const y0 = gato.y;
      gato.y += gato.vy * dt;
      gato.estira = Math.max(-0.25, Math.min(0.25, -gato.vy / 3200));
      if (gato.vy > 0) {
        for (const p of plataformas) {
          if (p.roto) continue;
          if (y0 <= p.y && gato.y >= p.y && gato.x > p.x - 14 && gato.x < p.x + p.w + 14) {
            if (p.tipo === 'rompe') { p.roto = 0.01; s.sonido.chasquido && s.sonido.chasquido(); continue; }
            gato.y = p.y;
            gato.vy = p.tipo === 'muelle' ? -1250 : -760;
            if (p.tipo === 'muelle') { p.salta = 0.3; s.sonido.tono && s.sonido.tono(660, 0, 0.18, { tipo: 'square', volumen: 0.05 }); s.sonido.tono && s.sonido.tono(990, 0.08, 0.15, { tipo: 'square', volumen: 0.05 }); }
            else s.sonido.tono && s.sonido.tono(440, 0, 0.06, { tipo: 'square', volumen: 0.04 });
            break;
          }
        }
      }
      for (const c of cogidos) if (!c.ok && Math.abs(c.x - gato.x) < 20 && Math.abs(c.y - (gato.y - 18)) < 22) { c.ok = true; peces++; L.flotar(c.x + P.x, c.y - camara + P.y - 10, '+10', '#f2c15b'); s.sonido.tono && s.sonido.tono(1320, 0, 0.08, { tipo: 'square', volumen: 0.04 }); marcar(); }
      const objetivo = gato.y - P.h * 0.45;
      if (objetivo < camara) camara = objetivo;
      alto = Math.max(alto, P.h - 20 - gato.y);
      if (Math.floor(alto / 10) % 5 === 0) marcar();
      if (gato.y - camara > P.h + 40) acabar('¡Al vacío!');
      void vy0;
    }
    for (const p of plataformas) {
      if (p.vx) { p.x += p.vx * dt; if (p.x < 4 || p.x + p.w > P.w - 4) p.vx *= -1; }
      if (p.roto) p.roto += dt;
      if (p.salta) p.salta = Math.max(0, p.salta - dt);
    }
    plataformas = plataformas.filter(p => p.y - camara < P.h + 60 && p.roto < 0.8);
    cogidos = cogidos.filter(c => !c.ok && c.y - camara < P.h + 60);
    generar();
    g.fillStyle = '#1b1b22';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#2c2c36';
    g.beginPath(); g.roundRect(P.x - 6, P.y - 6, P.w + 12, P.h + 12, 18); g.fill();
    g.save();
    g.beginPath(); g.roundRect(P.x, P.y, P.w, P.h, 12); g.clip();
    const k = Math.min(1, alto / 8000);
    const cielo = g.createLinearGradient(0, P.y, 0, P.y + P.h);
    const mezcla = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const arr = k < 0.5 ? mezcla([112, 196, 240], [248, 150, 110], k * 2) : mezcla([248, 150, 110], [26, 22, 60], (k - 0.5) * 2);
    const abj = k < 0.5 ? mezcla([200, 236, 255], [255, 214, 150], k * 2) : mezcla([255, 214, 150], [60, 40, 100], (k - 0.5) * 2);
    cielo.addColorStop(0, `rgb(${arr})`);
    cielo.addColorStop(1, `rgb(${abj})`);
    g.fillStyle = cielo;
    g.fillRect(P.x, P.y, P.w, P.h);
    if (k > 0.5) {
      g.fillStyle = `rgba(255,255,255,${(k - 0.5) * 2})`;
      for (let i = 0; i < 40; i++) g.fillRect(P.x + ((i * 97) % P.w), P.y + ((i * 53 - camara * 0.1) % P.h + P.h) % P.h, 2, 2);
    }
    g.fillStyle = 'rgba(255,255,255,.7)';
    for (let i = 0; i < 4; i++) {
      const ny = P.y + (((i * 170 - camara * 0.3) % (P.h + 80)) + P.h + 80) % (P.h + 80) - 40;
      const nx = P.x + ((i * 131) % (P.w - 60));
      for (let q = 0; q < 4; q++) g.fillRect(nx + q * 12, ny - (q % 2) * 6, 16, 10);
    }
    for (const p of plataformas) {
      const x = P.x + p.x, y = P.y + p.y - camara;
      const col = p.tipo === 'mueve' ? ['#4f8fe0', '#2f5fa8'] : p.tipo === 'rompe' ? ['#b07a4a', '#7a5030'] : p.tipo === 'muelle' ? ['#6cc04a', '#3e8a2a'] : ['#6cc04a', '#3e8a2a'];
      g.save();
      if (p.roto) { g.globalAlpha = 1 - p.roto / 0.8; g.translate(0, p.roto * 120); }
      g.fillStyle = col[1];
      g.fillRect(x, y, p.w, 12);
      g.fillStyle = col[0];
      g.fillRect(x, y, p.w, 6);
      g.fillStyle = 'rgba(0,0,0,.18)';
      for (let q = 8; q < p.w; q += 12) g.fillRect(x + q, y + 6, 2, 6);
      if (p.tipo === 'rompe') { g.fillStyle = '#4a3020'; g.fillRect(x + p.w * 0.45, y, 3, 12); g.fillRect(x + p.w * 0.45 - 6, y + 5, 8, 2); }
      g.restore();
      if (p.tipo === 'muelle') {
        const sh = p.salta ? 16 : 8;
        g.fillStyle = '#d93a2f';
        for (let q = 0; q < 3; q++) g.fillRect(x + p.w / 2 - 8, y - sh + q * (sh / 3), 16, 2);
        g.fillStyle = '#9aa3ab';
        g.fillRect(x + p.w / 2 - 10, y - sh - 3, 20, 4);
      }
    }
    for (const c of cogidos) {
      const x = P.x + c.x, y = P.y + c.y - camara + Math.sin(tt * 4 + c.x) * 3;
      g.fillStyle = '#5ab0e8';
      g.fillRect(x - 8, y - 4, 12, 8);
      g.fillRect(x + 4, y - 7, 4, 14);
      g.fillStyle = '#1a1a1a';
      g.fillRect(x - 6, y - 2, 2, 2);
    }
    pixGato(g, P.x + gato.x, P.y + gato.y - camara, ESC, gato.mira, gato.estira);
    g.restore();
    g.fillStyle = 'rgba(255,255,255,.06)';
    g.beginPath(); g.moveTo(P.x + 20, P.y); g.lineTo(P.x + 70, P.y); g.lineTo(P.x + 20, P.y + P.h * 0.4); g.fill();
    g.fillStyle = '#fff';
    g.font = '900 16px "Courier New", monospace';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.fillText(`${Math.floor(alto / 10)} m`, P.x + 10, P.y + 8);
    g.textAlign = 'right';
    g.fillText(`🐟 ${peces}`, P.x + P.w - 10, P.y + 8);
    if (fin) { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(P.x, P.y, P.w, P.h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 26px "Courier New", monospace'; g.fillText('GAME OVER', W / 2, H / 2 - 12); }
    L.efectos(dt);
  });
  cronometro(j, 80, () => acabar('¡Tiempo!'));
}

function cercano(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return [ax + dx * t, ay + dy * t, t];
}

export function jugarPinball(j, s) {
  j.info('Toca la izquierda o la derecha para mover las palas. ¡Que no se cuele la bola!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const T = { x: 8, y: 44, w: W - 16, h: H - 50 };
  const izq = T.x, der = T.x + T.w, arriba = T.y, abajo = T.y + T.h;
  const carril = der - 26;
  const cx = (izq + carril) / 2;
  const R = 7;
  const fy = abajo - 56, fl = Math.min(58, (carril - izq) * 0.21), fsep = fl + 16;
  const palas = [
    { px: cx - fsep, py: fy, lado: 1, ang: 0.52, activa: false, w: 0 },
    { px: cx + fsep, py: fy, lado: -1, ang: 0.52, activa: false, w: 0 }
  ];
  const muros = [
    [izq, abajo - 40, izq, arriba + 70], [izq, arriba + 70, izq + 50, arriba + 10], [izq + 50, arriba + 10, der - 60, arriba + 10], [der - 60, arriba + 10, der, arriba + 70], [der, arriba + 70, der, abajo],
    [carril, abajo, carril, arriba + 120],
    [izq, abajo - 130, cx - fsep, fy], [carril, abajo - 130, cx + fsep, fy]
  ];
  const tirachinas = [
    { a: [izq + 52, abajo - 190], b: [cx - fsep + 4, fy - 50] },
    { a: [carril - 52, abajo - 190], b: [cx + fsep - 4, fy - 50] }
  ];
  const bumpers = [
    { x: cx - 52, y: arriba + 120, r: 20, luz: 0 },
    { x: cx + 52, y: arriba + 120, r: 20, luz: 0 },
    { x: cx, y: arriba + 175, r: 22, luz: 0 }
  ];
  const lucesArriba = [0, 1, 2].map(i => ({ x: cx - 50 + i * 50, y: arriba + 46, on: false }));
  const dianas = [0, 1, 2].map(i => ({ x: izq + 4, y: arriba + 230 + i * 34, caida: false, luz: 0 }));
  let bola = null, bolas = 3, puntos = 0, multi = 1, tt = 0, fin = false, espera = 0.6, mensaje = null, salvar = 0;
  const marcar = () => marcador(j, `🎱 ${puntos} · bolas: ${'●'.repeat(Math.max(0, bolas))}${multi > 1 ? ` · ×${multi}` : ''}`);
  marcar();
  const sumar = (n, x, y) => { puntos += n * multi; if (x !== undefined) L.flotar(x, y - 16, `+${n * multi}`, '#f2c15b'); marcar(); };
  const sacar = () => { bola = { x: (carril + der) / 2, y: abajo - 20, vx: 0, vy: -(1150 + Math.random() * 120) }; salvar = 6; s.sonido.ruido && s.sonido.ruido(0.25, { volumen: 0.06, freq: 500, q: 0.7 }); };
  const cv = g.canvas;
  const lados = new Map();
  const px = e => { const b = cv.getBoundingClientRect(); return (e.clientX - b.left) / b.width * W; };
  const aplicar = () => {
    const l = [...lados.values()];
    const antes = palas.map(p => p.activa);
    palas[0].activa = l.includes(0);
    palas[1].activa = l.includes(1);
    palas.forEach((p, i) => { if (p.activa && !antes[i]) s.sonido.tono && s.sonido.tono(180, 0, 0.05, { tipo: 'square', volumen: 0.05 }); });
  };
  cv.addEventListener('pointerdown', e => { lados.set(e.pointerId, px(e) < W / 2 ? 0 : 1); aplicar(); });
  const suelta = e => { lados.delete(e.pointerId); aplicar(); };
  cv.addEventListener('pointerup', suelta);
  cv.addEventListener('pointercancel', suelta);
  j.botPala = (i, on) => { palas[i].activa = on; };
  j.estadoBot = () => ({ b: bola && [bola.x, bola.y, bola.vx, bola.vy], palas: palas.map(p => [p.px, p.py]), fy });
  const punta = p => { const a = p.activa ? -0.42 : 0.52; return [p.px + Math.cos(p.lado === 1 ? a : Math.PI - a) * fl, p.py + Math.sin(a) * fl]; };
  const choqueSeg = (ax, ay, bx, by, e = 0.55, vSup = null, kick = 0) => {
    const [qx, qy] = cercano(bola.x, bola.y, ax, ay, bx, by);
    let nx = bola.x - qx, ny = bola.y - qy;
    const d = Math.hypot(nx, ny);
    if (d >= R || d === 0) return false;
    nx /= d; ny /= d;
    bola.x = qx + nx * R;
    bola.y = qy + ny * R;
    const sv = vSup ? vSup(qx, qy) : [0, 0];
    const rvx = bola.vx - sv[0], rvy = bola.vy - sv[1];
    const vn = rvx * nx + rvy * ny;
    if (vn < 0) {
      bola.vx -= (1 + e) * vn * nx;
      bola.vy -= (1 + e) * vn * ny;
      if (kick) { bola.vx += nx * kick; bola.vy += ny * kick; }
    }
    return true;
  };
  const paso = h => {
    bola.vy += 820 * h;
    bola.x += bola.vx * h;
    bola.y += bola.vy * h;
    for (const m of muros) choqueSeg(...m, 0.45);
    for (const t of tirachinas) if (choqueSeg(...t.a, ...t.b, 0.4, null, 380)) { t.luz = 0.2; sumar(10, bola.x, bola.y); s.sonido.tono && s.sonido.tono(520, 0, 0.05, { tipo: 'square', volumen: 0.04 }); }
    for (const p of palas) {
      const [tx, ty] = punta(p);
      const w = p.w;
      choqueSeg(p.px, p.py, tx, ty, 0.3, (qx, qy) => [-(qy - p.py) * w, (qx - p.px) * w]);
    }
    for (const bm of bumpers) {
      const dx = bola.x - bm.x, dy = bola.y - bm.y, d = Math.hypot(dx, dy);
      if (d < bm.r + R) {
        const nx = dx / d, ny = dy / d;
        bola.x = bm.x + nx * (bm.r + R);
        bola.y = bm.y + ny * (bm.r + R);
        const vn = bola.vx * nx + bola.vy * ny;
        bola.vx -= 2 * vn * nx; bola.vy -= 2 * vn * ny;
        bola.vx += nx * 260; bola.vy += ny * 260;
        bm.luz = 0.25;
        sumar(100, bm.x, bm.y - bm.r);
        s.sonido.tono && s.sonido.tono(880 + Math.random() * 200, 0, 0.07, { tipo: 'square', volumen: 0.05 });
      }
    }
    for (const dn of dianas) {
      if (dn.caida) continue;
      if (choqueSeg(dn.x, dn.y - 12, dn.x, dn.y + 12, 0.6) || (bola.x < dn.x + R + 4 && Math.abs(bola.y - dn.y) < 14)) {
        dn.caida = true;
        if (bola.vx < 0) bola.vx = Math.abs(bola.vx) * 0.6 + 60;
        sumar(250, dn.x + 20, dn.y);
        if (dianas.every(d => d.caida)) { sumar(1000); mensaje = { t: 1.6, txt: '¡DIANAS! +1000' }; setTimeout(() => dianas.forEach(d => { d.caida = false; }), 1500); }
      }
    }
    for (const l of lucesArriba) if (!l.on && Math.abs(bola.x - l.x) < 12 && Math.abs(bola.y - l.y) < 12) {
      l.on = true;
      sumar(50);
      if (lucesArriba.every(q => q.on)) { multi = Math.min(5, multi + 1); mensaje = { t: 1.6, txt: `¡MULTIPLICADOR ×${multi}!` }; setTimeout(() => lucesArriba.forEach(q => { q.on = false; }), 700); marcar(); }
    }
    const v = Math.hypot(bola.vx, bola.vy);
    if (v > 1500) { bola.vx *= 1500 / v; bola.vy *= 1500 / v; }
  };
  const parar = bucle(j, dt => {
    tt += dt;
    for (const p of palas) {
      const meta = p.activa ? -0.42 : 0.52;
      const nuevo = p.ang + Math.sign(meta - p.ang) * Math.min(Math.abs(meta - p.ang), dt * 22);
      p.w = (nuevo - p.ang) / Math.max(dt, 1e-4) * (p.lado === 1 ? 1 : -1);
      p.ang = nuevo;
    }
    if (!bola && !fin) { espera -= dt; if (espera <= 0) sacar(); }
    if (bola) {
      salvar = Math.max(0, salvar - dt);
      const n = 8;
      for (let i = 0; i < n; i++) {
        palas.forEach(p => { p._a = p.ang; });
        paso(dt / n);
      }
      if (Math.hypot(bola.vx, bola.vy) < 25) { bola.quieta = (bola.quieta || 0) + dt; if (bola.quieta > 1.2) { bola.vx = (Math.random() - 0.5) * 300; bola.vy = -350; bola.quieta = 0; mensaje = { t: 1, txt: '¡Meneo!' }; } } else bola.quieta = 0;
      if (bola.y > abajo + 20) {
        if (salvar > 0) { mensaje = { t: 1.3, txt: '¡Bola salvada!' }; bola = null; espera = 0.4; }
        else {
          bolas--;
          bola = null;
          multi = 1;
          s.sonido.error && s.sonido.error();
          marcar();
          if (bolas <= 0) { fin = true; setTimeout(() => { parar(); j.final(`¡${puntos} puntos en el pinball!`, Math.max(0, Math.min(1, puntos / 9000))); }, 900); }
          else { espera = 1.2; mensaje = { t: 1.2, txt: 'Bola perdida…' }; }
        }
      }
    }
    const fondo = g.createLinearGradient(0, T.y, 0, abajo);
    fondo.addColorStop(0, '#1c2a5a');
    fondo.addColorStop(1, '#3a1c4a');
    g.fillStyle = '#120c1c';
    g.fillRect(0, 0, W, H);
    g.fillStyle = fondo;
    g.beginPath(); g.roundRect(T.x, T.y, T.w, T.h, 30); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.05)';
    for (let i = -10; i < 20; i++) { g.beginPath(); g.moveTo(T.x + i * 30, T.y); g.lineTo(T.x + i * 30 + 200, abajo); g.stroke(); }
    g.fillStyle = 'rgba(255,200,80,.12)';
    g.font = '900 34px "Courier New", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('OUR', cx, arriba + 260);
    g.fillText('PLACE', cx, arriba + 296);
    g.lineCap = 'round';
    g.strokeStyle = '#c9ced3';
    g.lineWidth = 4;
    for (const m of muros) { g.beginPath(); g.moveTo(m[0], m[1]); g.lineTo(m[2], m[3]); g.stroke(); }
    for (const t of tirachinas) {
      t.luz = Math.max(0, (t.luz || 0) - dt);
      g.strokeStyle = t.luz ? '#fff' : '#ff5fa0';
      g.lineWidth = 6;
      g.shadowColor = '#ff5fa0';
      g.shadowBlur = t.luz ? 16 : 6;
      g.beginPath(); g.moveTo(...t.a); g.lineTo(...t.b); g.stroke();
      g.shadowBlur = 0;
    }
    for (const bm of bumpers) {
      bm.luz = Math.max(0, bm.luz - dt);
      const r = bm.r + (bm.luz ? 3 : 0);
      g.shadowColor = '#4fd8ff';
      g.shadowBlur = bm.luz ? 22 : 8;
      g.fillStyle = bm.luz ? '#fff' : '#2f8fd0';
      g.beginPath(); g.arc(bm.x, bm.y, r, 0, Math.PI * 2); g.fill();
      g.shadowBlur = 0;
      g.fillStyle = '#e0533f';
      g.beginPath(); g.arc(bm.x, bm.y, r * 0.6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff';
      g.font = '900 11px system-ui';
      g.fillText('100', bm.x, bm.y + 1);
    }
    for (const l of lucesArriba) {
      g.fillStyle = l.on ? '#ffe066' : 'rgba(255,224,102,.2)';
      g.shadowColor = '#ffe066';
      g.shadowBlur = l.on ? 14 : 0;
      g.beginPath(); g.arc(l.x, l.y, 7, 0, Math.PI * 2); g.fill();
      g.shadowBlur = 0;
    }
    for (const dn of dianas) {
      g.fillStyle = dn.caida ? 'rgba(255,255,255,.12)' : '#f2c15b';
      g.fillRect(dn.x, dn.y - 12, dn.caida ? 3 : 8, 24);
    }
    for (const p of palas) {
      const [tx, ty] = punta({ ...p, activa: p.ang < 0.05 });
      const a = p.ang, ex = p.px + Math.cos(p.lado === 1 ? a : Math.PI - a) * fl, ey = p.py + Math.sin(a) * fl;
      void tx; void ty;
      g.strokeStyle = '#f5f0e0';
      g.lineWidth = 12;
      g.beginPath(); g.moveTo(p.px, p.py); g.lineTo(ex, ey); g.stroke();
      g.strokeStyle = '#e0533f';
      g.lineWidth = 6;
      g.beginPath(); g.moveTo(p.px, p.py); g.lineTo(ex, ey); g.stroke();
    }
    if (salvar > 0 && bola) { g.fillStyle = `rgba(108,192,138,${0.5 + 0.4 * Math.sin(tt * 10)})`; g.fillRect(cx - 14, abajo - 10, 28, 6); }
    if (bola) {
      const gb = g.createRadialGradient(bola.x - 2, bola.y - 2, 1, bola.x, bola.y, R);
      gb.addColorStop(0, '#fff');
      gb.addColorStop(1, '#8d959c');
      g.fillStyle = gb;
      g.beginPath(); g.arc(bola.x, bola.y, R, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#fff';
    g.font = '900 15px "Courier New", monospace';
    g.textAlign = 'center';
    g.fillText(String(puntos).padStart(6, '0'), cx, T.y + 26);
    if (mensaje) {
      mensaje.t -= dt;
      g.fillStyle = '#ffe066';
      g.font = '900 18px "Courier New", monospace';
      g.fillText(mensaje.txt, cx, arriba + 345);
      if (mensaje.t <= 0) mensaje = null;
    }
    if (fin) { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '900 26px "Courier New", monospace'; g.fillText('GAME OVER', W / 2, H / 2); }
    L.efectos(dt);
  });
  cronometro(j, 120, () => { if (!fin) { fin = true; parar(); j.final(`¡${puntos} puntos en el pinball!`, Math.max(0, Math.min(1, puntos / 9000))); } });
}

const COL_BOLAS = ['#f2c15b', '#3c7fd0', '#e0533f', '#7a4ab0', '#f08c2a', '#2f8f4e', '#8a2a2a', '#1c1c1c', '#f2c15b', '#3c7fd0'];

export function jugarBillar(j, s) {
  j.info('Arrastra hacia atrás desde cualquier sitio para apuntar y cargar el golpe. Suelta para tirar');
  const L = lienzo(j);
  const { g, W, H } = L;
  const M = 14, T = { x: 22, y: 76, w: W - 44, h: H - 76 - 56 };
  const r = Math.min(9, T.w / 34), PR = r * 1.75;
  const troneras = [[T.x, T.y], [T.x + T.w, T.y], [T.x, T.y + T.h / 2], [T.x + T.w, T.y + T.h / 2], [T.x, T.y + T.h], [T.x + T.w, T.y + T.h]];
  const cx = T.x + T.w / 2;
  const salida = { x: cx, y: T.y + T.h * 0.78 };
  const bolas = [];
  const apex = T.y + T.h * 0.3;
  let n = 1;
  for (let fila = 0; fila < 4; fila++) for (let k = 0; k <= fila; k++) bolas.push({ x: cx + (k - fila / 2) * r * 2.05, y: apex - fila * r * 1.8, vx: 0, vy: 0, n: n++, dentro: 0 });
  const blanca = { x: salida.x, y: salida.y, vx: 0, vy: 0, n: 0, dentro: 0, blanca: true };
  let tiros = 12, metidas = 0, apunta = null, tt = 0, fin = false, enJuego = false, falta = false, metidasTiro = 0, combo = 0;
  const todas = () => [blanca, ...bolas];
  const marcar = () => marcador(j, `🎱 ${metidas}/10 metidas · tiros: ${tiros}`);
  marcar();
  const quietas = () => todas().every(b => b.dentro || Math.hypot(b.vx, b.vy) < 4);
  const tirar = (ang, fuerza) => {
    const v = 250 + fuerza * 1150;
    blanca.vx = Math.cos(ang) * v;
    blanca.vy = Math.sin(ang) * v;
    tiros--;
    enJuego = true;
    falta = false;
    metidasTiro = 0;
    s.sonido.tic && s.sonido.tic();
    marcar();
  };
  L.abajo = p => { if (!fin && quietas() && !blanca.dentro) apunta = { x0: p.x, y0: p.y, x: p.x, y: p.y }; };
  L.mover = p => { if (apunta) { apunta.x = p.x; apunta.y = p.y; } };
  L.arriba = () => {
    if (!apunta) return;
    const dx = apunta.x0 - apunta.x, dy = apunta.y0 - apunta.y;
    const d = Math.hypot(dx, dy);
    if (d > 12) tirar(Math.atan2(dy, dx), Math.min(1, d / 150));
    apunta = null;
  };
  j.botTiro = (ang, f) => { if (quietas()) tirar(ang, f); };
  j.estadoBot = () => ({ quieto: quietas() && !fin && enJuego === false, c: [blanca.x, blanca.y], b: bolas.filter(b => !b.dentro).map(b => [b.x, b.y]), t: troneras, r });
  const terminar = () => {
    if (fin) return;
    fin = true;
    setTimeout(() => { parar(); j.final(metidas >= 10 ? `¡Mesa limpia con ${tiros} tiros de sobra! 🎱` : `¡${metidas} bolas metidas!`, Math.max(0, Math.min(1, metidas / 10 + (metidas >= 10 ? tiros * 0.03 : 0)))); }, 700);
  };
  const paso = h => {
    const bs = todas().filter(b => !b.dentro);
    for (const b of bs) {
      b.x += b.vx * h;
      b.y += b.vy * h;
      const v = Math.hypot(b.vx, b.vy);
      if (v > 0) { const f = Math.max(0, v - (40 + v * 0.9) * h) / v; b.vx *= f; b.vy *= f; }
      for (const [px, py] of troneras) if (Math.hypot(b.x - px, b.y - py) < PR) {
        b.dentro = 0.01;
        b.vx = b.vy = 0;
        s.sonido.tono && s.sonido.tono(160, 0, 0.12, { tipo: 'sine', volumen: 0.1 });
        if (b.blanca) { falta = true; L.flotar(b.x, b.y - 20, '¡Falta!', '#d9534f'); }
        else { metidas++; metidasTiro++; L.flotar(b.x, b.y - 20, metidasTiro > 1 ? `¡Doble! +${metidasTiro}` : '¡Dentro!', '#3a8f5a'); L.chispa(b.x, b.y, '✨', 5); marcar(); }
        break;
      }
      if (b.dentro) continue;
      const cerca = troneras.some(([px, py]) => Math.hypot(b.x - px, b.y - py) < PR * 1.7);
      if (!cerca) {
        if (b.x < T.x + r) { b.x = T.x + r; b.vx = Math.abs(b.vx) * 0.78; }
        if (b.x > T.x + T.w - r) { b.x = T.x + T.w - r; b.vx = -Math.abs(b.vx) * 0.78; }
        if (b.y < T.y + r) { b.y = T.y + r; b.vy = Math.abs(b.vy) * 0.78; }
        if (b.y > T.y + T.h - r) { b.y = T.y + T.h - r; b.vy = -Math.abs(b.vy) * 0.78; }
      }
    }
    for (let i = 0; i < bs.length; i++) for (let k = i + 1; k < bs.length; k++) {
      const a = bs[i], b = bs[k];
      if (a.dentro || b.dentro) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d < 2 * r && d > 0) {
        const nx = dx / d, ny = dy / d, sol = 2 * r - d;
        a.x -= nx * sol / 2; a.y -= ny * sol / 2; b.x += nx * sol / 2; b.y += ny * sol / 2;
        const vn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (vn > 0) {
          a.vx -= vn * nx * 0.96; a.vy -= vn * ny * 0.96; b.vx += vn * nx * 0.96; b.vy += vn * ny * 0.96;
          if (vn > 60 && s.sonido.tono) s.sonido.tono(1400, 0, 0.03, { tipo: 'sine', volumen: Math.min(0.08, vn / 9000) });
        }
      }
    }
  };
  const rayo = (ox, oy, ang) => {
    const dx = Math.cos(ang), dy = Math.sin(ang);
    let mejor = 2000, golpe = null;
    for (const b of bolas) {
      if (b.dentro) continue;
      const fx = b.x - ox, fy = b.y - oy, t = fx * dx + fy * dy;
      if (t <= 0) continue;
      const d2 = fx * fx + fy * fy - t * t;
      if (d2 > 4 * r * r) continue;
      const tc = t - Math.sqrt(4 * r * r - d2);
      if (tc < mejor) { mejor = tc; golpe = b; }
    }
    const pared = Math.min(dx > 0 ? (T.x + T.w - r - ox) / dx : dx < 0 ? (T.x + r - ox) / dx : 2000, dy > 0 ? (T.y + T.h - r - oy) / dy : dy < 0 ? (T.y + r - oy) / dy : 2000);
    if (pared < mejor) { mejor = pared; golpe = null; }
    return { x: ox + dx * mejor, y: oy + dy * mejor, golpe };
  };
  const parar = bucle(j, dt => {
    tt += dt;
    for (let i = 0; i < 6; i++) paso(dt / 6);
    for (const b of todas()) if (b.dentro && b.dentro < 1) b.dentro += dt * 3;
    if (enJuego && quietas()) {
      enJuego = false;
      if (falta || blanca.dentro) {
        blanca.dentro = 0; blanca.x = salida.x; blanca.y = salida.y; blanca.vx = blanca.vy = 0;
        while (bolas.some(b => !b.dentro && Math.hypot(b.x - blanca.x, b.y - blanca.y) < 2.2 * r)) blanca.y += r;
        tiros = Math.max(0, tiros - 1);
        marcar();
      }
      if (metidas >= 10 || tiros <= 0) terminar();
    }
    g.fillStyle = '#2a1a10';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#6b3f22';
    g.beginPath(); g.roundRect(T.x - M, T.y - M, T.w + 2 * M, T.h + 2 * M, 16); g.fill();
    g.fillStyle = '#8a5530';
    g.beginPath(); g.roundRect(T.x - M + 3, T.y - M + 3, T.w + 2 * M - 6, T.h + 2 * M - 6, 13); g.fill();
    const fe = g.createRadialGradient(cx, T.y + T.h / 2, 20, cx, T.y + T.h / 2, T.h * 0.7);
    fe.addColorStop(0, '#2fa05a');
    fe.addColorStop(1, '#1d6e3c');
    g.fillStyle = fe;
    g.fillRect(T.x, T.y, T.w, T.h);
    g.strokeStyle = 'rgba(255,255,255,.18)';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(T.x, salida.y); g.lineTo(T.x + T.w, salida.y); g.stroke();
    g.fillStyle = '#f3e6d6';
    for (const k of [0.25, 0.5, 0.75]) { g.beginPath(); g.arc(T.x - M / 2, T.y + T.h * k, 2, 0, Math.PI * 2); g.arc(T.x + T.w + M / 2, T.y + T.h * k, 2, 0, Math.PI * 2); g.fill(); }
    for (const [px, py] of troneras) { g.fillStyle = '#0d0d0d'; g.beginPath(); g.arc(px, py, PR, 0, Math.PI * 2); g.fill(); }
    if (apunta && quietas()) {
      const dx = apunta.x0 - apunta.x, dy = apunta.y0 - apunta.y;
      const d = Math.hypot(dx, dy);
      if (d > 6) {
        const ang = Math.atan2(dy, dx), f = Math.min(1, d / 150);
        const hit = rayo(blanca.x, blanca.y, ang);
        g.setLineDash([5, 5]);
        g.strokeStyle = 'rgba(255,255,255,.75)';
        g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(blanca.x, blanca.y); g.lineTo(hit.x, hit.y); g.stroke();
        g.setLineDash([]);
        g.beginPath(); g.arc(hit.x, hit.y, r, 0, Math.PI * 2); g.stroke();
        if (hit.golpe) {
          const nx = hit.golpe.x - hit.x, ny = hit.golpe.y - hit.y, nd = Math.hypot(nx, ny);
          g.strokeStyle = 'rgba(255,240,150,.8)';
          g.beginPath(); g.moveTo(hit.golpe.x, hit.golpe.y); g.lineTo(hit.golpe.x + nx / nd * 50, hit.golpe.y + ny / nd * 50); g.stroke();
        }
        const atras = 14 + f * 50;
        g.save();
        g.translate(blanca.x, blanca.y);
        g.rotate(ang);
        g.fillStyle = '#d9b47a';
        g.fillRect(-atras - 220, -3, 220, 6);
        g.fillStyle = '#2a1a10';
        g.fillRect(-atras - 220, -4, 60, 8);
        g.fillStyle = '#5ab0e8';
        g.fillRect(-atras - 4, -3, 4, 6);
        g.restore();
        g.fillStyle = 'rgba(0,0,0,.5)';
        g.beginPath(); g.roundRect(W / 2 - 60, H - 34, 120, 14, 7); g.fill();
        g.fillStyle = f > 0.8 ? '#e0533f' : f > 0.5 ? '#f2c15b' : '#6cc08a';
        g.beginPath(); g.roundRect(W / 2 - 58, H - 32, 116 * f, 10, 5); g.fill();
      }
    }
    for (const b of todas()) {
      if (b.dentro >= 1) continue;
      const k = 1 - (b.dentro || 0) * 0.6;
      g.globalAlpha = 1 - (b.dentro || 0);
      g.fillStyle = 'rgba(0,0,0,.3)';
      g.beginPath(); g.arc(b.x + 2, b.y + 3, r * k, 0, Math.PI * 2); g.fill();
      if (b.blanca) g.fillStyle = '#fbf8ef';
      else g.fillStyle = COL_BOLAS[b.n - 1];
      g.beginPath(); g.arc(b.x, b.y, r * k, 0, Math.PI * 2); g.fill();
      if (!b.blanca && b.n > 8) { g.fillStyle = '#fbf8ef'; g.beginPath(); g.arc(b.x, b.y, r * k, -0.6, 0.6); g.arc(b.x, b.y, r * k, Math.PI - 0.6, Math.PI + 0.6); g.fill(); }
      if (!b.blanca) {
        g.fillStyle = '#fff';
        g.beginPath(); g.arc(b.x, b.y, r * 0.5 * k, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#222';
        g.font = `900 ${Math.round(r * 0.75)}px system-ui`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(b.n, b.x, b.y + 0.5);
      }
      g.fillStyle = 'rgba(255,255,255,.5)';
      g.beginPath(); g.arc(b.x - r * 0.35, b.y - r * 0.35, r * 0.25, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
    }
    for (let i = 0; i < 10; i++) {
      const b = bolas[i];
      const x = W / 2 - 4.5 * 20 + i * 20, y = T.y - M - 12;
      g.fillStyle = b.dentro ? COL_BOLAS[i] : 'rgba(255,255,255,.12)';
      g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
    }
    L.efectos(dt);
  });
  cronometro(j, 150, () => terminar());
}

export function jugarFutbolin(j, s) {
  j.info('Arrastra a izquierda y derecha para mover a tus jugadores azules. Toca para chutar cuando les llegue la bola');
  const L = lienzo(j);
  const { g, W, H } = L;
  const C = { x: 26, y: 54, w: W - 52, h: H - 64 };
  const porteria = C.w * 0.38;
  const cx = C.x + C.w / 2;
  const R = 8, MR = 11;
  const barras = [
    { y: C.y + C.h * 0.9, n: 1, eq: 'yo', esp: 0 },
    { y: C.y + C.h * 0.68, n: 3, eq: 'el', esp: C.w * 0.3 },
    { y: C.y + C.h * 0.32, n: 3, eq: 'yo', esp: C.w * 0.3 },
    { y: C.y + C.h * 0.1, n: 1, eq: 'el', esp: 0 }
  ];
  barras.forEach(b => { b.off = 0; b.chuta = 0; });
  let bola, gf = 0, gc = 0, tt = 0, meta = 0, pausa = 1, fin = false, ultimo = null, mensaje = null, quieta = 0;
  const saque = hacia => { bola = { x: cx, y: C.y + C.h / 2, vx: (Math.random() - 0.5) * 120, vy: hacia * 90 }; pausa = 0.8; };
  saque(Math.random() < 0.5 ? 1 : -1);
  const marcar = () => marcador(j, `⚽ Tú ${gf} – ${gc} Rival`);
  marcar();
  const hombres = b => Array.from({ length: b.n }, (_, i) => cx + b.off + (i - (b.n - 1) / 2) * b.esp);
  const limite = b => (C.w - b.esp * (b.n - 1)) / 2 - MR - 4;
  L.abajo = p => { meta = p.x - cx; barras.forEach(b => { if (b.eq === 'yo') b.chuta = 0.22; }); s.sonido.tic && s.sonido.tic(); };
  L.mover = p => { if (L.pulsado) meta = p.x - cx; };
  j.botMover = x => { meta = x - cx; };
  j.botChuta = () => barras.forEach(b => { if (b.eq === 'yo') b.chuta = 0.22; });
  j.estadoBot = () => ({ b: [bola.x, bola.y, bola.vx, bola.vy], yo: barras.filter(b => b.eq === 'yo').map(b => [b.y, hombres(b)]) });
  const terminar = () => {
    if (fin) return;
    fin = true;
    setTimeout(() => { parar(); j.final(gf > gc ? `¡Has ganado ${gf}–${gc}! ⚽` : gf === gc ? `Empate a ${gf}` : `Has perdido ${gf}–${gc}…`, Math.max(0, Math.min(1, 0.35 + (gf - gc) * 0.15 + gf * 0.05))); }, 1000);
  };
  const gol = mio => {
    if (mio) gf++; else gc++;
    mensaje = { t: 1.2, txt: mio ? '¡GOOOL!' : 'Gol del rival…' };
    if (mio) { s.sonido.arreglo(); L.chispa(cx, C.y + 20, '⚽', 8); } else s.sonido.error();
    marcar();
    if (gf >= 5 || gc >= 5) terminar();
    else saque(mio ? 1 : -1);
  };
  const parar = bucle(j, dt => {
    tt += dt;
    for (const b of barras) {
      b.chuta = Math.max(0, b.chuta - dt);
      const lim = limite(b);
      let objetivo;
      if (b.eq === 'yo') objetivo = meta;
      else {
        const hs = hombres(b);
        let mejor = 0, dmin = 1e9;
        hs.forEach((x, i) => { const d = Math.abs(x - bola.x); if (d < dmin) { dmin = d; mejor = i; } });
        objetivo = b.off + (bola.x - hs[mejor]) + Math.sin(tt * 1.3 + b.y) * 10;
        if (Math.abs(bola.y - b.y) < 28 && Math.abs(bola.x - hs[mejor]) < 18 && b.chuta <= 0 && Math.random() < dt * 6) b.chuta = 0.22;
      }
      objetivo = Math.max(-lim, Math.min(lim, objetivo));
      const vmax = b.eq === 'yo' ? 900 : 230 + Math.min(120, tt * 2);
      b.off += Math.sign(objetivo - b.off) * Math.min(Math.abs(objetivo - b.off), vmax * dt);
    }
    if (!fin) {
      if (pausa > 0) pausa -= dt;
      else {
        const n = 4;
        for (let k = 0; k < n; k++) {
          const h = dt / n;
          bola.x += bola.vx * h;
          bola.y += bola.vy * h;
          const f = Math.max(0, 1 - 0.35 * h);
          bola.vx *= f; bola.vy *= f;
          if (bola.x < C.x + R) { bola.x = C.x + R; bola.vx = Math.abs(bola.vx) * 0.85; }
          if (bola.x > C.x + C.w - R) { bola.x = C.x + C.w - R; bola.vx = -Math.abs(bola.vx) * 0.85; }
          const enPorteria = Math.abs(bola.x - cx) < porteria / 2;
          if (bola.y < C.y + R) { if (enPorteria) { gol(true); break; } bola.y = C.y + R; bola.vy = Math.abs(bola.vy) * 0.85; }
          if (bola.y > C.y + C.h - R) { if (enPorteria) { gol(false); break; } bola.y = C.y + C.h - R; bola.vy = -Math.abs(bola.vy) * 0.85; }
          for (const b of barras) for (const x of hombres(b)) {
            const dx = bola.x - x, dy = bola.y - b.y, d = Math.hypot(dx, dy);
            if (d < R + MR && d > 0) {
              const nx = dx / d, ny = dy / d;
              bola.x = x + nx * (R + MR);
              bola.y = b.y + ny * (R + MR);
              const hacia = b.eq === 'yo' ? -1 : 1;
              if (b.chuta > 0) {
                bola.vy = hacia * (620 + Math.random() * 160);
                bola.vx = nx * 260 + (Math.random() - 0.5) * 200;
                if (s.sonido.tono) s.sonido.tono(220, 0, 0.06, { tipo: 'square', volumen: 0.07 });
                b.chuta = 0;
              } else {
                const vn = bola.vx * nx + bola.vy * ny;
                if (vn < 0) { bola.vx -= 1.7 * vn * nx; bola.vy -= 1.7 * vn * ny; }
                const sal = bola.vx * nx + bola.vy * ny;
                if (sal < 260) { bola.vx += nx * (260 - sal); bola.vy += ny * (260 - sal); }
              }
            }
          }
        }
        if (!ultimo || Math.hypot(bola.x - ultimo.x, bola.y - ultimo.y) > 14) { ultimo = { x: bola.x, y: bola.y }; quieta = 0; }
        else { quieta += dt; if (quieta > 1.2) { bola.x += (cx - bola.x) * 0.15; bola.vx = (cx - bola.x) * 2 + (Math.random() - 0.5) * 120; bola.vy = (Math.random() < 0.5 ? -1 : 1) * 160; quieta = 0; } }
      }
    }
    g.fillStyle = '#3a2a20';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#5a3a24';
    g.beginPath(); g.roundRect(C.x - 14, C.y - 14, C.w + 28, C.h + 28, 12); g.fill();
    g.fillStyle = '#2f9a4e';
    g.fillRect(C.x, C.y, C.w, C.h);
    g.fillStyle = 'rgba(255,255,255,.06)';
    for (let i = 0; i < 8; i++) if (i % 2) g.fillRect(C.x, C.y + C.h * i / 8, C.w, C.h / 8);
    g.strokeStyle = 'rgba(255,255,255,.7)';
    g.lineWidth = 2;
    g.strokeRect(C.x + 2, C.y + 2, C.w - 4, C.h - 4);
    g.beginPath(); g.moveTo(C.x, C.y + C.h / 2); g.lineTo(C.x + C.w, C.y + C.h / 2); g.stroke();
    g.beginPath(); g.arc(cx, C.y + C.h / 2, C.w * 0.14, 0, Math.PI * 2); g.stroke();
    g.strokeRect(cx - porteria * 0.75, C.y + 2, porteria * 1.5, C.h * 0.1);
    g.strokeRect(cx - porteria * 0.75, C.y + C.h * 0.9 - 2, porteria * 1.5, C.h * 0.1);
    g.fillStyle = '#e8e8e8';
    g.fillRect(cx - porteria / 2, C.y - 12, porteria, 12);
    g.fillRect(cx - porteria / 2, C.y + C.h, porteria, 12);
    g.fillStyle = '#c94a3a';
    g.fillRect(cx - porteria / 2, C.y - 4, porteria, 4);
    g.fillStyle = '#3c7fd0';
    g.fillRect(cx - porteria / 2, C.y + C.h, porteria, 4);
    if (!fin) {
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.beginPath(); g.arc(bola.x + 2, bola.y + 3, R, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(bola.x, bola.y, R, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#222';
      g.beginPath(); g.arc(bola.x + Math.cos(tt * 8) * 2, bola.y + Math.sin(tt * 8) * 2, R * 0.35, 0, Math.PI * 2); g.fill();
    }
    for (const b of barras) {
      g.fillStyle = '#c9ced3';
      g.fillRect(0, b.y - 3, W, 6);
      g.fillStyle = '#8d959c';
      g.fillRect(0, b.y + 1, W, 2);
      const azul = b.eq === 'yo';
      for (const x of hombres(b)) {
        const pie = b.chuta > 0 ? (azul ? -1 : 1) * 12 * Math.sin((b.chuta / 0.22) * Math.PI) : 0;
        g.fillStyle = '#2a2a2a';
        g.beginPath(); g.ellipse(x, b.y + pie + (azul ? -6 : 6), 5, 7, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = azul ? '#3c7fd0' : '#c94a3a';
        g.beginPath(); g.roundRect(x - MR, b.y - 7, MR * 2, 14, 6); g.fill();
        g.fillStyle = '#f5d0b0';
        g.beginPath(); g.arc(x, b.y, 5.5, 0, Math.PI * 2); g.fill();
        g.fillStyle = azul ? '#1f4f9a' : '#8a2a2a';
        g.beginPath(); g.arc(x, b.y - 1.5, 5.5, Math.PI, 0); g.fill();
      }
      g.fillStyle = '#2a2a2a';
      g.beginPath(); g.roundRect(azul ? W - 16 : 0, b.y - 7, 16, 14, 4); g.fill();
    }
    if (mensaje) {
      mensaje.t -= dt;
      g.fillStyle = 'rgba(0,0,0,.45)';
      g.beginPath(); g.roundRect(W / 2 - 100, C.y + C.h / 2 - 26, 200, 52, 14); g.fill();
      g.fillStyle = '#fff';
      g.font = '900 26px system-ui';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(mensaje.txt, W / 2, C.y + C.h / 2);
      if (mensaje.t <= 0) mensaje = null;
    }
    L.efectos(dt);
  });
  cronometro(j, 90, () => terminar());
}

const PIEZA = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
const PROBLEMAS = [
  { w: 'Kg1 Ra1 Pf2 Pg2 Ph2', b: 'Kg8 Pf7 Pg7 Ph7', sol: ['a1a8'], pista: 'El rey negro no tiene salida por detrás…' },
  { w: 'Ke1 Qh5 Bc4 Ra1 Rh1 Nb1 Ng1 Bc1 Pa2 Pb2 Pc2 Pd2 Pe4 Pf2 Pg2 Ph2', b: 'Ke8 Qd8 Ra8 Rh8 Bc8 Bf8 Nc6 Nf6 Pa7 Pb7 Pc7 Pd7 Pe5 Pf7 Pg7 Ph7', sol: ['h5f7'], pista: 'El mate del pastor' },
  { w: 'Kg1 Ne5 Pg2 Ph2', b: 'Kh8 Rg8 Pg7 Ph7', sol: ['e5f7'], pista: 'Mate de la coz: el rey se ahoga con sus piezas' },
  { w: 'Kg6 Qa1', b: 'Kh8', sol: ['a1a8', 'a1g7'], pista: 'La dama con ayuda del rey' },
  { w: 'Kg6 Rb2', b: 'Kh8', sol: ['b2b8'], pista: 'La torre a la última fila' },
  { w: 'Kc3 Ra7 Rb6', b: 'Kh8', sol: ['b6b8'], pista: 'Mate de la escalera' },
  { w: 'Kg1 Qh5 Bd3', b: 'Kg8 Rf8 Pf7 Pg7', sol: ['h5h7'], pista: 'Dama y alfil en diagonal' },
  { w: 'Kg1 Rb7 Nf6', b: 'Kh8', sol: ['b7h7'], pista: 'Mate árabe: torre y caballo' }
];

export function jugarAjedrez(j, s) {
  j.info('Juegas con blancas. Toca una pieza y luego la casilla: ¡encuentra el jaque mate en una jugada!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const lado = Math.min(W - 24, H - 170);
  const B = { x: (W - lado) / 2, y: 92, c: lado / 8 };
  const orden = PROBLEMAS.map((_, i) => i).sort(() => Math.random() - 0.5);
  let idx = 0, resueltos = 0, intentos = 0, sel = null, piezas = null, anim = null, tt = 0, fin = false, estado = null, sacudir = 0, aviso = null;
  const cargar = () => {
    const p = PROBLEMAS[orden[idx]];
    piezas = [];
    for (const [lista, col] of [[p.w, 'w'], [p.b, 'b']]) for (const t of lista.split(' ')) piezas.push({ t: t[0], c: col, f: t.charCodeAt(1) - 97, r: Number(t[2]) - 1 });
    intentos = 0; sel = null; estado = null;
  };
  cargar();
  const marcar = () => marcador(j, `♞ Problema ${Math.min(idx + 1, PROBLEMAS.length)}/${PROBLEMAS.length} · ✔ ${resueltos}`);
  marcar();
  const casilla = p => { const f = Math.floor((p.x - B.x) / B.c), r = 7 - Math.floor((p.y - B.y) / B.c); return f >= 0 && f < 8 && r >= 0 && r < 8 ? [f, r] : null; };
  const en = (f, r) => piezas.find(q => q.f === f && q.r === r);
  const nombre = (f, r) => String.fromCharCode(97 + f) + (r + 1);
  const siguiente = () => {
    idx++;
    if (idx >= PROBLEMAS.length) return terminar();
    cargar();
    marcar();
  };
  const mover = (desde, f, r) => {
    const jug = nombre(desde.f, desde.r) + nombre(f, r);
    const p = PROBLEMAS[orden[idx]];
    if (p.sol.includes(jug)) {
      const comida = en(f, r);
      anim = { q: desde, x0: desde.f, y0: desde.r, f, r, t: 0, comida, ok: true };
      resueltos++;
      estado = 'mate';
      s.sonido.arreglo();
      marcar();
    } else {
      intentos++;
      sacudir = 0.35;
      s.sonido.error();
      aviso = { t: 1.6, txt: intentos >= 2 ? `Era ${p.sol[0].slice(0, 2)} → ${p.sol[0].slice(2)}` : `No es mate. Pista: ${p.pista}` };
      if (intentos >= 2) {
        const [a, b] = [p.sol[0].slice(0, 2), p.sol[0].slice(2)];
        const q = en(a.charCodeAt(0) - 97, Number(a[1]) - 1);
        anim = { q, x0: q.f, y0: q.r, f: b.charCodeAt(0) - 97, r: Number(b[1]) - 1, t: 0, comida: en(b.charCodeAt(0) - 97, Number(b[1]) - 1), ok: false };
        estado = 'visto';
      }
    }
    sel = null;
  };
  L.abajo = p => {
    if (fin || anim || estado) return;
    const c = casilla(p);
    if (!c) return;
    const q = en(c[0], c[1]);
    if (q && q.c === 'w') { sel = q; s.sonido.tic && s.sonido.tic(); return; }
    if (sel) mover(sel, c[0], c[1]);
  };
  j.estadoBot = () => {
    if (fin || anim || estado) return { nada: 1 };
    const p = PROBLEMAS[orden[idx]];
    const sol = Math.random() < 0.85 ? p.sol[0] : 'a1a2';
    const pos = t => [B.x + (t.charCodeAt(0) - 97 + 0.5) * B.c, B.y + (7 - (Number(t[1]) - 1) + 0.5) * B.c];
    return { a: pos(sol.slice(0, 2)), b: pos(sol.slice(2)) };
  };
  const terminar = () => {
    if (fin) return;
    fin = true;
    setTimeout(() => { parar(); j.final(`¡${resueltos} de ${PROBLEMAS.length} mates encontrados! ♞`, Math.max(0, Math.min(1, resueltos / PROBLEMAS.length))); }, 600);
  };
  const parar = bucle(j, dt => {
    tt += dt;
    sacudir = Math.max(0, sacudir - dt);
    if (anim) {
      anim.t += dt * 2.5;
      if (anim.t >= 1) {
        if (anim.comida) piezas = piezas.filter(q => q !== anim.comida);
        anim.q.f = anim.f; anim.q.r = anim.r;
        const ok = anim.ok;
        anim = null;
        if (ok) { L.chispa(W / 2, B.y + lado / 2, '👑', 8); aviso = { t: 1.2, txt: '¡JAQUE MATE!' }; }
        setTimeout(siguiente, ok ? 1300 : 1700);
      }
    }
    g.fillStyle = '#3a2a20';
    g.fillRect(0, 0, W, H);
    const ox = sacudir ? Math.sin(tt * 70) * 5 : 0;
    g.fillStyle = '#5a3a24';
    g.beginPath(); g.roundRect(B.x - 10 + ox, B.y - 10, lado + 20, lado + 20, 10); g.fill();
    for (let f = 0; f < 8; f++) for (let r = 0; r < 8; r++) {
      g.fillStyle = (f + r) % 2 ? '#f0dcb4' : '#b58863';
      g.fillRect(B.x + f * B.c + ox, B.y + (7 - r) * B.c, B.c, B.c);
    }
    if (sel) { g.fillStyle = 'rgba(108,192,138,.55)'; g.fillRect(B.x + sel.f * B.c + ox, B.y + (7 - sel.r) * B.c, B.c, B.c); }
    g.fillStyle = 'rgba(255,255,255,.7)';
    g.font = `700 ${Math.round(B.c * 0.22)}px system-ui`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) { g.fillText(String.fromCharCode(97 + i), B.x + (i + 0.5) * B.c + ox, B.y + lado + 6); }
    for (const q of piezas) {
      let f = q.f, r = q.r;
      if (anim && anim.q === q) { const k = Math.min(1, anim.t); f = anim.x0 + (anim.f - anim.x0) * k; r = anim.y0 + (anim.r - anim.y0) * k; }
      if (anim && anim.comida === q && anim.t > 0.8) continue;
      const x = B.x + (f + 0.5) * B.c + ox, y = B.y + (7.5 - r) * B.c;
      g.font = `${Math.round(B.c * 0.82)}px "Segoe UI Symbol", "DejaVu Sans", serif`;
      g.lineWidth = 2.2;
      g.strokeStyle = q.c === 'w' ? '#2a2a2a' : '#e8e0d0';
      g.fillStyle = q.c === 'w' ? '#fffaf0' : '#1f1a18';
      g.strokeText(PIEZA[q.t], x, y + B.c * 0.04);
      g.fillText(PIEZA[q.t], x, y + B.c * 0.04);
      if (estado === 'mate' && !anim && q.t === 'K' && q.c === 'b') { g.strokeStyle = '#e0533f'; g.lineWidth = 3; g.strokeRect(x - B.c / 2 + 2, y - B.c / 2 + 2, B.c - 4, B.c - 4); }
    }
    g.fillStyle = '#f3e6d6';
    g.font = '800 14px system-ui';
    g.fillText('Juegan blancas · mate en 1', W / 2, 70);
    if (aviso) {
      aviso.t -= dt;
      L.bocadillo(W / 2, B.y + lado + 44, aviso.txt, W - 30);
      if (aviso.t <= 0) aviso = null;
    }
    L.efectos(dt);
  });
  cronometro(j, 120, () => terminar());
}

const PADS_D = [
  { n: 'Charles', c: '#f2c15b', f: 'charles' },
  { n: 'Caja', c: '#e8e8e8', f: 'caja' },
  { n: 'Tom', c: '#e0533f', f: 'tom' },
  { n: 'Plato', c: '#f2c15b', f: 'plato' },
  { n: 'Bombo', c: '#3c7fd0', f: 'bombo' }
];

export function jugarBateria(j, s) {
  j.info('Toca cada tambor justo cuando el aro de luz se cierre sobre él');
  const L = lienzo(j);
  const { g, W, H } = L;
  const top = 70, alto = H - top - 20;
  const pr = Math.min(W * 0.12, alto * 0.11);
  const pads = [
    { x: W * 0.2, y: top + alto * 0.18, r: pr },
    { x: W * 0.27, y: top + alto * 0.5, r: pr * 1.05 },
    { x: W * 0.73, y: top + alto * 0.5, r: pr },
    { x: W * 0.8, y: top + alto * 0.16, r: pr * 1.15 },
    { x: W * 0.5, y: top + alto * 0.8, r: pr * 1.35 }
  ].map((p, i) => ({ ...p, ...PADS_D[i], golpe: 0 }));
  const APROX = 1.1;
  let notas = [], tt = 0, aciertos = 0, perfectos = 0, fallos = 0, racha = 0, mejor = 0, total = 0, prox = 1.2, compas = 0, fin = false;
  const marcar = () => marcador(j, `🥁 ${aciertos} golpes${racha >= 5 ? ` · racha ×${racha}` : ''}`);
  marcar();
  const sonar = f => {
    const sn = s.sonido;
    if (!sn.tono) return;
    if (f === 'bombo') { sn.tono(70, 0, 0.25, { tipo: 'sine', volumen: 0.35 }); sn.tono(110, 0, 0.06, { tipo: 'triangle', volumen: 0.1 }); }
    else if (f === 'caja') { sn.ruido && sn.ruido(0.12, { volumen: 0.18, freq: 1800, q: 0.6 }); sn.tono(190, 0, 0.08, { tipo: 'triangle', volumen: 0.1 }); }
    else if (f === 'tom') { sn.tono(140, 0, 0.22, { tipo: 'sine', volumen: 0.25 }); }
    else if (f === 'charles') { sn.ruido && sn.ruido(0.05, { volumen: 0.12, freq: 8000, q: 1 }); }
    else { sn.ruido && sn.ruido(0.6, { volumen: 0.12, freq: 6000, q: 0.5 }); }
  };
  const PATRONES = [[4, 0, 1, 0, 4, 4, 1, 0], [4, 0, 1, 0, 4, 0, 1, 3], [4, 0, 1, 2, 4, 0, 1, 2], [4, 3, 1, 0, 4, 2, 1, 2], [0, 1, 0, 1, 4, 2, 2, 3]];
  const golpear = i => {
    const p = pads[i];
    p.golpe = 0.15;
    sonar(p.f);
    let mejorN = null, d = 1;
    for (const n of notas) if (n.p === i && !n.hecha) { const dd = Math.abs(n.t - tt); if (dd < d) { d = dd; mejorN = n; } }
    if (mejorN && d < 0.17) {
      mejorN.hecha = 'bien';
      mejorN.vida = 0.3;
      aciertos++;
      racha++;
      mejor = Math.max(mejor, racha);
      const perf = d < 0.06;
      if (perf) perfectos++;
      L.flotar(p.x, p.y - p.r - 10, perf ? '¡Perfecto!' : 'Bien', perf ? '#f2c15b' : '#6cc08a');
    } else { racha = 0; fallos++; }
    marcar();
  };
  L.abajo = pt => {
    let mejor = -1, dm = 1e9;
    pads.forEach((p, i) => { const d = Math.hypot(pt.x - p.x, pt.y - p.y) - p.r; if (d < dm) { dm = d; mejor = i; } });
    if (dm < 30) golpear(mejor);
  };
  j.botGolpe = i => golpear(i);
  j.estadoBot = () => ({ notas: notas.filter(n => !n.hecha).map(n => [n.p, n.t - tt]) });
  const parar = bucle(j, dt => {
    tt += dt;
    const bpm = Math.min(132, 96 + tt * 0.9);
    const corchea = 60 / bpm / 2;
    prox -= dt;
    if (prox <= 0 && tt < 42) {
      const pat = PATRONES[Math.min(PATRONES.length - 1, Math.floor(tt / 9))];
      const v = pat[compas % 8];
      if (!(v === 0 && Math.random() < 0.4 - Math.min(0.3, tt * 0.01))) { notas.push({ p: v, t: tt + APROX }); total++; }
      compas++;
      prox = corchea * (tt < 10 ? 2 : 1);
    }
    for (const n of notas) {
      if (n.hecha) { n.vida -= dt; continue; }
      if (tt - n.t > 0.18) { n.hecha = 'mal'; n.vida = 0.3; racha = 0; marcar(); }
    }
    notas = notas.filter(n => !n.hecha || n.vida > 0);
    const fondo = g.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, H * 0.8);
    fondo.addColorStop(0, '#3a2a5a');
    fondo.addColorStop(1, '#120c1c');
    g.fillStyle = fondo;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 3; i++) {
      const a = Math.sin(tt * 0.8 + i * 2) * 0.4;
      g.fillStyle = ['rgba(240,124,154,.10)', 'rgba(79,216,255,.10)', 'rgba(242,193,91,.10)'][i];
      g.beginPath(); g.moveTo(W * (0.2 + i * 0.3), 0); g.lineTo(W * (0.2 + i * 0.3) + Math.sin(a) * W - 60, H); g.lineTo(W * (0.2 + i * 0.3) + Math.sin(a) * W + 60, H); g.fill();
    }
    for (const p of pads) {
      p.golpe = Math.max(0, p.golpe - dt);
      const k = 1 - p.golpe * 0.6;
      if (p.f === 'charles' || p.f === 'plato') {
        g.strokeStyle = '#8d959c';
        g.lineWidth = 3;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y + p.r * 2.2); g.stroke();
        const gr = g.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 2, p.x, p.y, p.r);
        gr.addColorStop(0, '#fff3c0');
        gr.addColorStop(1, '#c9972a');
        g.fillStyle = gr;
        g.beginPath(); g.ellipse(p.x, p.y + (p.golpe ? 3 : 0), p.r * k, p.r * 0.45 * k, Math.sin(tt * 30) * p.golpe, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(120,80,10,.5)';
        g.lineWidth = 1;
        for (let q = 1; q < 4; q++) { g.beginPath(); g.ellipse(p.x, p.y + (p.golpe ? 3 : 0), p.r * k * q / 4, p.r * 0.45 * k * q / 4, 0, 0, Math.PI * 2); g.stroke(); }
      } else {
        g.fillStyle = p.f === 'bombo' ? '#1f4f9a' : p.f === 'tom' ? '#a83a2a' : '#c9ced3';
        g.beginPath(); g.arc(p.x, p.y + 6, p.r, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#c9ced3';
        g.beginPath(); g.arc(p.x, p.y, p.r * 1.02, 0, Math.PI * 2); g.fill();
        g.fillStyle = p.golpe ? '#fff' : p.f === 'tom' ? '#f6e6dc' : p.f === 'bombo' ? '#eef3fb' : '#f3efe6';
        g.beginPath(); g.arc(p.x, p.y, p.r * 0.92 * k + p.r * 0.08, 0, Math.PI * 2); g.fill();
        if (p.f === 'bombo') { g.fillStyle = '#3c7fd0'; g.font = `900 ${Math.round(p.r * 0.36)}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OUR PLACE', p.x, p.y); }
      }
      g.fillStyle = 'rgba(255,255,255,.6)';
      g.font = '800 11px system-ui';
      g.textAlign = 'center';
      g.fillText(p.n, p.x, p.y + p.r + (p.f === 'charles' || p.f === 'plato' ? -p.r * 0.3 : 14));
    }
    for (const n of notas) {
      const p = pads[n.p];
      const falta = n.t - tt;
      if (n.hecha) {
        g.strokeStyle = n.hecha === 'bien' ? `rgba(108,192,138,${n.vida * 3})` : `rgba(224,83,63,${n.vida * 3})`;
        g.lineWidth = 5;
        g.beginPath(); g.arc(p.x, p.y, p.r * (1 + (0.3 - n.vida) * 2), 0, Math.PI * 2); g.stroke();
        continue;
      }
      if (falta > APROX) continue;
      const rr = p.r * (1 + Math.max(0, falta) / APROX * 1.1);
      g.strokeStyle = Math.abs(falta) < 0.08 ? '#fff' : p.c === '#e8e8e8' ? '#4fd8ff' : p.c;
      g.shadowColor = g.strokeStyle;
      g.shadowBlur = 10;
      g.lineWidth = 4;
      g.globalAlpha = Math.min(1, (APROX - falta) * 3);
      g.beginPath(); g.arc(p.x, p.y, rr, 0, Math.PI * 2); g.stroke();
      g.globalAlpha = 1;
      g.shadowBlur = 0;
    }
    if (tt > 44 && !fin) {
      fin = true;
      parar();
      j.final(`¡${aciertos} golpes a ritmo!${mejor >= 10 ? ` Racha máxima: ${mejor}` : ''}`, Math.max(0, Math.min(1, (aciertos + perfectos * 0.3) / Math.max(10, total) )));
    }
    L.efectos(dt);
  });
  cronometro(j, 46, () => { if (!fin) { fin = true; parar(); j.final(`¡${aciertos} golpes a ritmo!`, Math.max(0, Math.min(1, aciertos / Math.max(10, total)))); } });
}

const CUERDAS_G = [['Mi', 82.4], ['La', 110], ['Re', 146.8], ['Sol', 196], ['Si', 246.9], ['Mi', 329.6]];

export function jugarGuitarra(j, s) {
  j.info('Desliza arriba o abajo para girar la clavija hasta dejar la aguja en el centro. Afina las 6 cuerdas y luego rasguea');
  const L = lienzo(j);
  const { g, W, H } = L;
  const cuerdas = CUERDAS_G.map(([n, f], i) => ({ n, f, des: (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 30), ok: false, vib: 0, i }));
  let actual = 0, quieto = 0, tt = 0, fase = 'afinar', rasgueos = 0, ultimoY = null, pulso = 0, fin = false, inicio = 0, giro = 0;
  const marcar = () => marcador(j, fase === 'afinar' ? `🎸 Cuerda ${actual + 1}/6 · afinadas ${cuerdas.filter(c => c.ok).length}` : `🎸 ¡Rasguea! ${rasgueos}/4`);
  marcar();
  const sonarCuerda = (c, vol = 0.12) => {
    if (!s.sonido.tono) return;
    const f = c.f * Math.pow(2, c.des / 1200);
    s.sonido.tono(f, 0, 1.1, { tipo: 'triangle', volumen: vol });
    s.sonido.tono(f * 2, 0, 0.6, { tipo: 'sine', volumen: vol * 0.3 });
    c.vib = 1;
  };
  const mastil = { x: W * 0.5, top: 64, bajo: H * 0.62 };
  const xs = i => mastil.x + (i - 2.5) * Math.min(18, W * 0.05);
  L.abajo = p => { ultimoY = p.y; if (fase === 'rasguear') ultimoY = p.x; };
  L.mover = p => {
    if (!L.pulsado || ultimoY === null || fin) return;
    if (fase === 'afinar') {
      const dy = p.y - ultimoY;
      cuerdas[actual].des -= dy * 0.35;
      giro -= dy * 0.05;
      ultimoY = p.y;
    } else {
      for (let i = 0; i < 6; i++) { const x = xs(i); if ((ultimoY - x) * (p.x - x) < 0) sonarCuerda(cuerdas[i], 0.07); }
      if (Math.abs(p.x - ultimoY) > 0) {}
      ultimoY = p.x;
    }
  };
  L.arriba = () => {
    if (fase === 'rasguear' && !fin) { rasgueos++; L.chispa(W / 2, H * 0.4, '🎶', 5); marcar(); if (rasgueos >= 4) terminar(); }
    ultimoY = null;
  };
  j.botAfinar = d => { if (fase === 'afinar') cuerdas[actual].des += d; };
  j.botRasguea = () => { cuerdas.forEach((c, i) => setTimeout(() => sonarCuerda(c, 0.07), i * 25)); L.arriba(); };
  j.estadoBot = () => ({ fase, des: fase === 'afinar' ? cuerdas[actual].des : 0 });
  const terminar = () => {
    if (fin) return;
    fin = true;
    const seg = tt - inicio;
    setTimeout(() => { parar(); j.final(`¡Guitarra afinada en ${Math.round(inicio)} s y canción tocada! 🎸`, Math.max(0.3, Math.min(1, 1.15 - inicio / 60))); }, 900);
    void seg;
  };
  const parar = bucle(j, dt => {
    tt += dt;
    pulso -= dt;
    const c = cuerdas[actual];
    if (fase === 'afinar') {
      if (pulso <= 0) { sonarCuerda(c); pulso = 1.3; }
      if (Math.abs(c.des) < 4) {
        quieto += dt;
        if (quieto > 0.7) {
          c.ok = true;
          c.des = 0;
          s.sonido.tono && s.sonido.tono(c.f * 4, 0, 0.15, { tipo: 'sine', volumen: 0.06 });
          L.flotar(xs(actual), mastil.top + 40, '✔', '#6cc08a');
          actual++;
          quieto = 0;
          pulso = 0.3;
          if (actual >= 6) { fase = 'rasguear'; inicio = tt; actual = 5; s.sonido.arreglo(); }
          marcar();
        }
      } else quieto = 0;
    }
    for (const q of cuerdas) q.vib = Math.max(0, q.vib - dt * 1.2);
    const fondo = g.createLinearGradient(0, 0, 0, H);
    fondo.addColorStop(0, '#f3e6d6');
    fondo.addColorStop(1, '#d8c2a6');
    g.fillStyle = fondo;
    g.fillRect(0, 0, W, H);
    const cuerpoY = mastil.bajo;
    g.fillStyle = '#b5763a';
    g.beginPath(); g.ellipse(W / 2, cuerpoY + 60, W * 0.42, 110, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#c98a4a';
    g.beginPath(); g.ellipse(W / 2, cuerpoY + 60, W * 0.4, 104, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2a1a10';
    g.beginPath(); g.arc(W / 2, cuerpoY + 40, 34, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#7a4a2a';
    g.fillRect(W / 2 - 40, cuerpoY + 100, 80, 10);
    g.fillStyle = '#5a3a1e';
    g.fillRect(xs(0) - 12, mastil.top + 50, xs(5) - xs(0) + 24, cuerpoY - mastil.top - 10);
    g.fillStyle = '#c9ced3';
    for (let k = 1; k < 8; k++) g.fillRect(xs(0) - 12, mastil.top + 50 + k * 34, xs(5) - xs(0) + 24, 2);
    g.fillStyle = '#4a2e18';
    g.beginPath(); g.roundRect(xs(0) - 26, mastil.top - 20, xs(5) - xs(0) + 52, 72, 12); g.fill();
    cuerdas.forEach((q, i) => {
      const lado = i < 3 ? -1 : 1;
      const py = mastil.top - 6 + (i % 3) * 22;
      const px = lado < 0 ? xs(0) - 40 : xs(5) + 40;
      g.strokeStyle = '#d9d9d9';
      g.lineWidth = 1;
      g.beginPath(); g.moveTo(px, py); g.lineTo(xs(i), mastil.top + 50); g.stroke();
      g.save();
      g.translate(px, py);
      if (i === actual && fase === 'afinar') g.rotate(giro);
      g.fillStyle = i === actual && fase === 'afinar' ? '#f2c15b' : q.ok ? '#6cc08a' : '#e8e0d0';
      g.beginPath(); g.ellipse(0, 0, 13, 8, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#8a6a2a';
      g.lineWidth = 1.5;
      g.stroke();
      g.restore();
      g.fillStyle = '#4b3426';
      g.font = '800 10px system-ui';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(q.n, px + lado * 22, py);
    });
    cuerdas.forEach((q, i) => {
      const x = xs(i);
      g.strokeStyle = i === actual && fase === 'afinar' ? '#f2c15b' : '#e8e8e8';
      g.lineWidth = 1 + (5 - i) * 0.35;
      g.beginPath();
      for (let y = mastil.top + 50; y <= cuerpoY + 105; y += 6) g.lineTo(x + Math.sin(y * 0.3 + tt * 60) * q.vib * 2.5, y);
      g.stroke();
    });
    const af = { x: 18, y: H - 112, w: W - 36, h: 96 };
    g.fillStyle = '#1f2328';
    g.beginPath(); g.roundRect(af.x, af.y, af.w, af.h, 14); g.fill();
    if (fase === 'afinar') {
      const cx = af.x + af.w / 2, cy = af.y + af.h - 14;
      g.strokeStyle = '#3a3f46';
      g.lineWidth = 10;
      g.beginPath(); g.arc(cx, cy, 64, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      g.strokeStyle = '#6cc08a';
      g.beginPath(); g.arc(cx, cy, 64, Math.PI * 1.5 - 0.06, Math.PI * 1.5 + 0.06); g.stroke();
      const a = Math.PI * 1.5 + Math.max(-1, Math.min(1, c.des / 50)) * Math.PI * 0.35;
      const okv = Math.abs(c.des) < 4;
      g.strokeStyle = okv ? '#6cc08a' : '#e0533f';
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70); g.stroke();
      g.fillStyle = '#fff';
      g.font = '900 22px system-ui';
      g.fillText(c.n, af.x + 34, af.y + 30);
      g.font = '700 11px system-ui';
      g.fillStyle = okv ? '#6cc08a' : '#aab';
      g.fillText(okv ? '¡Afinada!' : c.des > 0 ? 'Muy aguda ↓' : 'Muy grave ↑', af.x + af.w - 50, af.y + 30);
      g.fillStyle = '#aab';
      g.fillText(`${c.des > 0 ? '+' : ''}${Math.round(c.des)}`, cx, af.y + 18);
    } else {
      g.fillStyle = '#6cc08a';
      g.font = '900 18px system-ui';
      g.fillText('¡Todas afinadas! 🎶', af.x + af.w / 2, af.y + 34);
      g.fillStyle = '#fff';
      g.font = '700 13px system-ui';
      g.fillText('Desliza de lado sobre las cuerdas para rasguear', af.x + af.w / 2, af.y + 62);
      g.fillText('●'.repeat(rasgueos) + '○'.repeat(Math.max(0, 4 - rasgueos)), af.x + af.w / 2, af.y + 82);
    }
    L.efectos(dt);
  });
  cronometro(j, 70, () => { if (!fin) { fin = true; parar(); const n = cuerdas.filter(c => c.ok).length; j.final(`${n} de 6 cuerdas afinadas`, Math.max(0, Math.min(1, n / 8))); } });
}
