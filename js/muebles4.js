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
