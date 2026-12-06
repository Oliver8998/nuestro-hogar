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
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Mantén pulsado para aguantar la respiración y apuntar mejor. Suelta para lanzar el dardo');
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
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Toca o mantén a la izquierda o a la derecha para mover al gato. ¡Sube todo lo que puedas sin caerte!');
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
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Toca la izquierda o la derecha para mover las palas. ¡Que no se cuele la bola!');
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
  const marcar = () => marcador(j, `🎱 ${puntos} · bolas: ${'●'.repeat(bolas)}${multi > 1 ? ` · ×${multi}` : ''}`);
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
