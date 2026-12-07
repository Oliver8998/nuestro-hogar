import { lienzo } from './trabajos4.js';
import { cronometro, bucle, marcador } from './trabajos2.js';
import { paredBonita, sueloMadera } from './mjdibujo.js';

const azar = n => Math.floor(Math.random() * n);
const elegir = l => l[azar(l.length)];
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function emoji(g, e, x, y, tam, rot = 0) {
  g.save();
  g.translate(x, y);
  if (rot) g.rotate(rot);
  g.font = `${tam}px serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#000';
  g.fillText(e, 0, 0);
  g.restore();
}

function texto(g, t, x, y, tam = 14, color = '#4b3426', peso = 800, alin = 'center') {
  g.font = `${peso} ${tam}px system-ui, sans-serif`;
  g.fillStyle = color;
  g.textAlign = alin;
  g.textBaseline = 'middle';
  g.fillText(t, x, y);
}

function caja(g, x, y, w, h, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

function fin(j, parar, txt, p) {
  if (j._fin) return;
  j._fin = true;
  parar();
  j.final(txt, lim(p));
}

const CREMAS = [['vainilla', '#fff3cf', '#f2dca0'], ['chocolate', '#8a5a3c', '#6a3f26'], ['fresa', '#f7b8c8', '#e58fa6'], ['limón', '#fff6a0', '#e8d860'], ['pistacho', '#cfe8a8', '#a8c878']];

function tartaletas(j, s) {
  j.info('Mantén pulsado para echar crema y suelta justo en la raya. ¡Sin pasarte!');
  const L = lienzo(j);
  const { g, W, H } = L;
  let ronda = 0, nivel = 0, echando = false, objetivo = 0.6, total = 0, crema = CREMAS[0], pausa = 0, tt = 0, resultado = null, gotas = [];
  const tw = Math.min(W * 0.7, 250), th = Math.min(H * 0.32, 170), tx = W / 2, ty = H * 0.62;
  const nueva = () => { nivel = 0; objetivo = 0.45 + Math.random() * 0.4; crema = CREMAS[azar(CREMAS.length)]; resultado = null; marcador(j, `🥧 Tartaleta ${ronda + 1} de 5`); };
  nueva();
  const soltar = () => {
    if (!echando) return;
    echando = false;
    if (nivel === 0) return;
    const err = Math.abs(nivel - objetivo);
    const p = nivel > objetivo + 0.04 ? Math.max(0, 0.4 - err * 3) : Math.max(0, 1 - err * 6);
    total += p;
    resultado = p > 0.8 ? '¡Perfecta!' : p > 0.5 ? '¡Bien!' : nivel > objetivo ? '¡Rebosa!' : 'Le falta…';
    L.flotar(tx, ty - th * 0.9, resultado, p > 0.5 ? '#3a8f5a' : '#d9534f');
    if (p > 0.8) L.chispa(tx, ty - th * 0.5, '✨', 8);
    s.sonido[p > 0.7 ? 'arreglo' : p > 0.3 ? 'pop' : 'error']();
    ronda++;
    pausa = 0.9;
  };
  L.abajo = () => { if (pausa <= 0 && !j._fin) echando = true; };
  L.arriba = soltar;
  j.bot = () => { if (pausa <= 0 && !echando && nivel === 0) echando = true; if (echando && nivel >= objetivo - 0.015) soltar(); };
  const parar = bucle(j, dt => {
    tt += dt;
    if (pausa > 0) { pausa -= dt; if (pausa <= 0) { if (ronda >= 5) return fin(j, parar, total > 4.2 ? '¡Tartaletas de pastelería!' : total > 2.5 ? '¡Muy apañadas!' : 'Alguna se ha desbordado…', total / 5); nueva(); } }
    if (echando) {
      nivel = Math.min(1.08, nivel + dt * (0.32 + nivel * 0.45));
      if (nivel > 1) { gotas.push({ x: tx + (Math.random() < 0.5 ? -1 : 1) * tw * 0.48, y: ty - th * 0.1, t: 0 }); }
    }
    paredBonita(g, W, H, 2);
    caja(g, 0, H * 0.78, W, H * 0.22, 0, '#c99a62');
    caja(g, 0, H * 0.78, W, 8, 0, '#a87a48');
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath(); g.ellipse(tx, ty + th * 0.08, tw * 0.62, 16, 0, 0, Math.PI * 2); g.fill();
    const base = ty, top = ty - th;
    g.save();
    g.beginPath();
    g.moveTo(tx - tw / 2, top + th * 0.25);
    g.lineTo(tx - tw * 0.4, base);
    g.lineTo(tx + tw * 0.4, base);
    g.lineTo(tx + tw / 2, top + th * 0.25);
    g.closePath();
    g.fillStyle = '#d99a52';
    g.fill();
    g.clip();
    for (let i = -8; i <= 8; i++) { g.fillStyle = i % 2 ? '#e8b06a' : '#d99a52'; g.fillRect(tx + i * tw / 14, top, tw / 28, th * 1.2); }
    const lleno = base - 8 - nivel * (th * 0.75 - 8);
    g.fillStyle = crema[1];
    g.beginPath();
    g.moveTo(tx - tw, base);
    for (let x = -tw; x <= tw; x += 6) g.lineTo(tx + x, lleno + Math.sin(x * 0.12 + tt * 4) * (echando ? 3 : 1.5));
    g.lineTo(tx + tw, base);
    g.fill();
    g.fillStyle = crema[2];
    g.fillRect(tx - tw, lleno + 6, tw * 2, 3);
    g.restore();
    const ry = base - 8 - objetivo * (th * 0.75 - 8);
    g.setLineDash([7, 5]);
    g.strokeStyle = '#d93a2f';
    g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(tx - tw * 0.55, ry); g.lineTo(tx + tw * 0.55, ry); g.stroke();
    g.setLineDash([]);
    emoji(g, '◀', tx + tw * 0.6, ry, 14);
    for (const d of [...gotas]) { d.t += dt; g.fillStyle = crema[1]; g.beginPath(); g.ellipse(d.x, d.y + d.t * 60, 5, 8, 0, 0, Math.PI * 2); g.fill(); if (d.t > 1.2) gotas.splice(gotas.indexOf(d), 1); }
    const mx = tx, my = top - 40 - (echando ? 6 : 0);
    g.save();
    g.translate(mx, my);
    g.fillStyle = '#f5f0e6';
    g.beginPath(); g.moveTo(-34, -60); g.lineTo(34, -60); g.lineTo(6, 0); g.lineTo(-6, 0); g.fill();
    g.fillStyle = crema[1];
    g.beginPath(); g.moveTo(-22, -40); g.lineTo(22, -40); g.lineTo(6, -2); g.lineTo(-6, -2); g.fill();
    g.fillStyle = '#9aa3ab';
    g.beginPath(); g.moveTo(-5, 0); g.lineTo(5, 0); g.lineTo(0, 10); g.fill();
    g.restore();
    if (echando) { g.fillStyle = crema[1]; g.fillRect(mx - 3, my + 10, 6, lleno - my - 10); }
    texto(g, `Crema de ${crema[0]}`, W / 2, H * 0.88, 15, '#5a3a24');
    texto(g, echando ? 'Echando…' : pausa > 0 ? '' : 'Mantén pulsado', W / 2, H * 0.93, 12, '#8a6a4a', 700);
    L.efectos(dt);
  });
}

function cesped(j, s) {
  j.info('Arrastra el dedo para cortar todo el césped. ¡Cuidado con las flores 🌼 del vecino!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const C = 9, F = 12;
  const cw = W / C, chh = (H - 40) / F, oy = 40;
  const flores = new Set();
  while (flores.size < 7) flores.add(azar(C * F));
  const corte = new Array(C * F).fill(0);
  const pisada = new Set();
  const total = C * F - flores.size;
  let cortadas = 0, pisadas = 0, cort = { x: W / 2, y: H - 30 }, ang = 0, tt = 0, ruta = null, rk = 0;
  const marcar = () => marcador(j, `🌱 ${Math.round(cortadas / total * 100)}% cortado${pisadas ? ` · 🥀 ${pisadas}` : ''}`);
  marcar();
  const pasar = (x, y) => {
    ang = Math.atan2(y - cort.y, x - cort.x) || ang;
    cort = { x, y };
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const c = Math.floor(x / cw) + dx, f = Math.floor((y - oy) / chh) + dy;
      if (c < 0 || c >= C || f < 0 || f >= F) continue;
      const cx = (c + 0.5) * cw, cy = oy + (f + 0.5) * chh;
      if (Math.hypot(cx - x, cy - y) > cw * 0.9) continue;
      const i = f * C + c;
      if (flores.has(i)) { if (Math.hypot(cx - x, cy - y) < cw * 0.55 && !pisada.has(i)) { pisada.add(i); pisadas++; s.sonido.error(); L.flotar(cx, cy - 20, '¡Mi flor!', '#d9534f'); marcar(); } continue; }
      if (!corte[i]) { corte[i] = 1; cortadas++; if (cortadas % 5 === 0) s.sonido.tic && s.sonido.tic(); marcar(); if (cortadas === total) terminar(); }
    }
  };
  L.abajo = p => pasar(p.x, p.y);
  L.mover = p => { if (L.pulsado) pasar(p.x, p.y); };
  let botC = 0;
  j.bot = dt => {
    j._botOn = true;
    botC += dt;
    if (botC < 0.07) return;
    botC = 0;
    if (!ruta) { ruta = []; for (let f = 0; f < F; f++) for (let k = 0; k < C; k++) { const c = f % 2 ? C - 1 - k : k; ruta.push([(c + 0.5) * cw, oy + (f + 0.5) * chh, f * C + c]); } }
    let n = 0;
    while (rk < ruta.length && n < 1) { const [x, y, i] = ruta[rk]; rk++; if (flores.has(i) || corte[i]) continue; const vec = [...flores].some(q => Math.abs(q % C - i % C) <= 1 && Math.abs(Math.floor(q / C) - Math.floor(i / C)) <= 1); pasar(x + (vec ? 0 : 0), y + (vec ? -chh * 0.3 : 0)); n++; }
  };
  const terminar = () => fin(j, parar, pisadas ? `Césped cortado… y ${pisadas} flores pisadas` : cortadas === total ? '¡Césped de campo de golf!' : `${Math.round(cortadas / total * 100)}% cortado`, cortadas / total - pisadas * 0.12);
  const parar = bucle(j, dt => {
    tt += dt;
    g.fillStyle = '#3f8f3a';
    g.fillRect(0, 0, W, H);
    for (let f = 0; f < F; f++) for (let c = 0; c < C; c++) {
      const i = f * C + c, x = c * cw, y = oy + f * chh;
      g.fillStyle = corte[i] ? (f % 2 ? '#7cc860' : '#86d26a') : '#4a9a3e';
      g.fillRect(x, y, cw + 1, chh + 1);
      if (!corte[i] && !flores.has(i)) {
        g.strokeStyle = '#2f7a2c';
        g.lineWidth = 2;
        for (let k = 0; k < 4; k++) { const bx = x + cw * (0.2 + k * 0.2), by = y + chh * 0.85; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + Math.sin(tt * 2 + i + k) * 3, by - chh * 0.4, bx + Math.sin(tt * 2 + i + k) * 5, by - chh * 0.7); g.stroke(); }
      }
      if (flores.has(i)) emoji(g, pisada.has(i) ? '🥀' : '🌼', x + cw / 2, y + chh / 2, Math.min(cw, chh) * 0.8);
    }
    g.fillStyle = '#c9a26a';
    g.fillRect(0, 0, W, oy);
    for (let x = 0; x < W; x += 22) { g.fillStyle = '#e8d2a6'; g.fillRect(x + 2, 4, 18, oy - 8); }
    g.save();
    g.translate(cort.x, cort.y);
    g.rotate(ang + Math.PI / 2);
    caja(g, -16, -20, 32, 40, 8, '#e0533f');
    caja(g, -12, -14, 24, 22, 6, '#c94a3a');
    g.fillStyle = '#222';
    for (const [x, y] of [[-18, -14], [14, -14], [-18, 10], [14, 10]]) g.fillRect(x, y, 4, 9);
    g.strokeStyle = '#555';
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(-10, 20); g.lineTo(-12, 40); g.moveTo(10, 20); g.lineTo(12, 40); g.moveTo(-12, 40); g.lineTo(12, 40); g.stroke();
    g.restore();
    if (L.pulsado || j._botOn) for (let k = 0; k < 2; k++) L.particulas.push({ x: cort.x, y: cort.y, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 60, vida: 0.4, color: '#5aa83e', r: 2 });
    L.efectos(dt);
  });
  cronometro(j, 25, terminar);
}

function gotas(j, s) {
  j.info('Mueve el cubo arrastrando para recoger las gotas que caen de las tuberías');
  const L = lienzo(j);
  const { g, W, H } = L;
  const fugas = [0.14, 0.32, 0.5, 0.68, 0.86].map(x => ({ x: W * x, aviso: 0 }));
  let x = W / 2, meta = W / 2, gs = [], cogidas = 0, caidas = 0, sig = 0.6, tt = 0, cubo = 0, charcos = [];
  const piso = H - 40, cy = piso - 34;
  const marcar = () => marcador(j, `💧 ${cogidas} recogidas · 💦 ${caidas} al suelo`);
  marcar();
  L.abajo = p => { meta = p.x; };
  L.mover = p => { meta = p.x; };
  j.bot = () => { const b = gs.filter(q => q.y < cy).sort((a, b2) => b2.y - a.y)[0]; if (b) meta = b.x; };
  const parar = bucle(j, dt => {
    tt += dt;
    x += (lim(meta, 34, W - 34) - x) * Math.min(1, dt * 16);
    if (tt > sig) {
      sig = tt + Math.max(0.33, 0.85 - tt * 0.02);
      const f = elegir(fugas);
      f.aviso = 0.35;
      const grande = Math.random() < 0.15;
      setTimeout(() => gs.push({ x: f.x, y: 70, v: H * (0.45 + Math.random() * 0.2 + tt * 0.012), grande }), 350);
    }
    for (const q of [...gs]) {
      q.y += q.v * dt;
      if (q.y > cy - 8 && q.y < cy + 14 && Math.abs(q.x - x) < 34) {
        gs.splice(gs.indexOf(q), 1);
        cogidas += q.grande ? 2 : 1;
        cubo = Math.min(1, cubo + (q.grande ? 0.08 : 0.04));
        s.sonido.pop && s.sonido.pop();
        if (q.grande) L.flotar(x, cy - 40, '¡Gotón! +2', '#3c7fd0');
        marcar();
      } else if (q.y > piso) {
        gs.splice(gs.indexOf(q), 1);
        caidas++;
        charcos.push({ x: q.x, r: 6 });
        s.sonido.tic && s.sonido.tic();
        marcar();
      }
    }
    sueloMadera(g, W, H, 0);
    g.save(); g.beginPath(); g.rect(0, 0, W, piso); g.clip(); paredBonita(g, W, H, 3); g.restore();
    caja(g, 0, 40, W, 22, 0, '#8d959c');
    caja(g, 0, 40, W, 6, 0, '#b9c2c9');
    for (const f of fugas) {
      f.aviso = Math.max(0, f.aviso - dt);
      caja(g, f.x - 12, 58, 24, 10, 3, '#6b737a');
      if (f.aviso) { g.fillStyle = '#5ab0e8'; g.beginPath(); g.ellipse(f.x, 70 + (0.35 - f.aviso) * 10, 4, 5 + (0.35 - f.aviso) * 8, 0, 0, Math.PI * 2); g.fill(); }
    }
    g.fillStyle = 'rgba(90,176,232,.45)';
    for (const c of charcos) { c.r = Math.min(26, c.r + dt * 8); g.beginPath(); g.ellipse(c.x, piso + 10, c.r, c.r * 0.3, 0, 0, Math.PI * 2); g.fill(); }
    for (const q of gs) {
      const r = q.grande ? 9 : 6;
      g.fillStyle = '#5ab0e8';
      g.beginPath(); g.moveTo(q.x, q.y - r * 2); g.quadraticCurveTo(q.x + r, q.y, q.x, q.y + r); g.quadraticCurveTo(q.x - r, q.y, q.x, q.y - r * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,.6)';
      g.beginPath(); g.arc(q.x - r * 0.3, q.y - r * 0.2, r * 0.25, 0, Math.PI * 2); g.fill();
    }
    g.save();
    g.translate(x, cy);
    g.fillStyle = '#3c7fd0';
    g.beginPath(); g.moveTo(-30, -18); g.lineTo(30, -18); g.lineTo(24, 26); g.lineTo(-24, 26); g.fill();
    g.fillStyle = '#5ab0e8';
    g.fillRect(-27, 22 - cubo * 38, 54, cubo * 38 + 2);
    g.fillStyle = '#2f5fa8';
    g.fillRect(-32, -20, 64, 6);
    g.strokeStyle = '#8d959c';
    g.lineWidth = 3;
    g.beginPath(); g.arc(0, -18, 26, Math.PI, 0); g.stroke();
    g.restore();
    L.efectos(dt);
  });
  cronometro(j, 25, () => { const p = cogidas / Math.max(1, cogidas + caidas); fin(j, parar, p > 0.85 ? '¡Ni una gota al suelo!' : p > 0.5 ? 'Casi todo recogido' : 'Se ha encharcado un poco…', p); });
}

const TRASTOS = ['👓', '🔑', '📻', '☂️', '🧦', '📮', '🕰️', '🎩', '🪥', '📒', '🧶', '🥄', '🪀', '🧸', '🔦', '🧤', '🪒', '📷', '🎺', '🧲', '🪁', '🎲', '⚽', '🧯', '🪓', '🎻', '🥾', '🧳', '📯', '🪆'];

function buscar(j, s) {
  j.info('Don Ramón no encuentra nada en el trastero. ¡Toca lo que te pide!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const lista = [...TRASTOS].sort(() => Math.random() - 0.5).slice(0, 5);
  let ronda = 0, aciertos = 0, fallos = 0, cosas = [], tt = 0, linterna = null, pausa = 0;
  const repisas = 4, ry0 = 120, rh = (H - ry0 - 20) / repisas;
  const montar = () => {
    const obj = lista[ronda];
    const resto = TRASTOS.filter(c => c !== obj).sort(() => Math.random() - 0.5).slice(0, 17 + ronda);
    cosas = [...resto, obj].sort(() => Math.random() - 0.5).map((e, i) => {
      const fila = i % repisas;
      return { e, x: 24 + Math.random() * (W - 48), y: ry0 + fila * rh + rh * 0.55 + (Math.random() - 0.5) * 10, r: (Math.random() - 0.5) * 0.8, t: 26 + Math.random() * 10, mal: 0 };
    });
    cosas.sort((a, b) => a.y - b.y);
    marcador(j, `🔍 ${ronda + 1} de ${lista.length}${fallos ? ` · ❌ ${fallos}` : ''}`);
  };
  montar();
  const tocar = p => {
    if (pausa > 0 || j._fin) return;
    let mejor = null, d = 26;
    for (const c of cosas) { const dd = Math.hypot(c.x - p.x, c.y - p.y); if (dd < d) { d = dd; mejor = c; } }
    if (!mejor) return;
    if (mejor.e === lista[ronda]) {
      aciertos++;
      s.sonido.arreglo();
      L.chispa(mejor.x, mejor.y, '✨', 8);
      L.flotar(mejor.x, mejor.y - 24, '¡Ese!', '#3a8f5a');
      ronda++;
      pausa = 0.7;
    } else {
      fallos++;
      mejor.mal = 0.5;
      s.sonido.error();
      marcador(j, `🔍 ${ronda + 1} de ${lista.length} · ❌ ${fallos}`);
    }
  };
  L.abajo = tocar;
  L.mover = p => { linterna = p; };
  let espera = 0;
  j.bot = dt => { espera += dt; if (espera > 0.9 && pausa <= 0) { espera = 0; const c = cosas.find(q => q.e === lista[ronda]); if (c) tocar({ x: c.x, y: c.y }); } };
  const terminar = () => fin(j, parar, aciertos >= lista.length ? '¡Lo habéis encontrado todo!' : 'Algo ha aparecido…', aciertos / lista.length - fallos * 0.06);
  const parar = bucle(j, dt => {
    tt += dt;
    if (pausa > 0) { pausa -= dt; if (pausa <= 0) { if (ronda >= lista.length) return terminar(); montar(); } }
    g.fillStyle = '#5a4030';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,.15)';
    for (let x = 0; x < W; x += 40) g.fillRect(x, 0, 2, H);
    for (let k = 0; k < repisas; k++) {
      const y = ry0 + (k + 1) * rh - 6;
      caja(g, 6, y, W - 12, 10, 3, '#a8763a');
      caja(g, 6, y + 8, W - 12, 4, 2, '#7a5028');
    }
    for (const c of cosas) {
      c.mal = Math.max(0, c.mal - dt);
      emoji(g, c.e, c.x + (c.mal ? Math.sin(tt * 60) * 3 : 0), c.y, c.t, c.r);
    }
    const lx = linterna ? linterna.x : W / 2 + Math.sin(tt * 0.7) * W * 0.3, ly = linterna ? linterna.y : ry0 + rh * 2 + Math.sin(tt * 1.1) * rh;
    const grd = g.createRadialGradient(lx, ly, 30, lx, ly, Math.max(W, H) * 0.7);
    grd.addColorStop(0, 'rgba(0,0,0,0)');
    grd.addColorStop(0.35, 'rgba(0,0,0,.25)');
    grd.addColorStop(1, 'rgba(0,0,0,.55)');
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);
    emoji(g, '👴', 36, 76, 40);
    caja(g, 66, 50, W - 80, 52, 14, '#fffaf0');
    g.beginPath(); g.moveTo(66, 70); g.lineTo(58, 78); g.lineTo(66, 84); g.fill();
    texto(g, '¿Dónde está mi…', 80, 66, 12, '#7a6a5a', 700, 'left');
    if (ronda < lista.length) emoji(g, lista[ronda], W - 50, 76, 34);
    texto(g, ronda < lista.length ? '¡Búscalo!' : '¡Gracias!', 80, 88, 15, '#4b3426', 900, 'left');
    L.efectos(dt);
  });
  cronometro(j, 30, terminar);
}

function escalera(j, s) {
  j.info('Sube la caja por la escalera: toca izquierda y derecha alternando, ¡sin perder el equilibrio!');
  const L = lienzo(j);
  const { g, W, H } = L;
  let toca = 0, escalones = 0, eq = 0, caidas = 0, tt = 0, pisada = 0, aviso = 0, botT = 0;
  const N = 40;
  const marcar = () => marcador(j, `🪜 Escalón ${escalones} de ${N}${caidas ? ` · 😵 ${caidas}` : ''}`);
  marcar();
  const bI = { x: 14, y: H - 78, w: W / 2 - 20, h: 62, texto: '🦶 Izq.', fuente: 18 };
  const bD = { x: W / 2 + 6, y: H - 78, w: W / 2 - 20, h: 62, texto: 'Der. 🦶', fuente: 18 };
  const pie = l => {
    if (j._fin) return;
    if (l === toca) { escalones++; toca = 1 - toca; eq *= 0.6; pisada = 0.15; s.sonido.tic && s.sonido.tic(); if (escalones % 10 === 0) L.flotar(W / 2, 110, `¡Planta ${escalones / 10}!`, '#3a8f5a'); }
    else { eq += l ? 0.45 : -0.45; s.sonido.error(); }
    marcar();
    if (escalones >= N) terminar();
  };
  L.abajo = p => pie(p.x < W / 2 ? 0 : 1);
  j.bot = dt => { botT += dt; if (botT > 0.16) { botT = 0; pie(Math.abs(eq) > 0.5 && Math.random() < 0.3 ? (eq > 0 ? 0 : 1) : toca); } };
  const terminar = () => fin(j, parar, escalones >= N ? (caidas ? '¡Arriba! Con algún susto' : '¡Caja arriba sin un rasguño!') : `Os habéis quedado en el escalón ${escalones}`, escalones / N - caidas * 0.1);
  const parar = bucle(j, dt => {
    tt += dt;
    eq += (Math.random() - 0.5) * dt * 1.2;
    eq *= 1 + dt * 0.4;
    if (Math.abs(eq) >= 1) { caidas++; eq = 0; escalones = Math.max(0, escalones - 4); aviso = 1.2; s.sonido.error(); marcar(); }
    pisada = Math.max(0, pisada - dt);
    aviso = Math.max(0, aviso - dt);
    paredBonita(g, W, H, 1);
    const paso = 26, alto = 18;
    const off = (escalones % 8) * 0;
    g.fillStyle = '#c99a62';
    for (let k = -2; k < 14; k++) {
      const x = W * 0.12 + k * paso, y = H - 110 - k * alto + (escalones % 1) * alto + off;
      caja(g, x, y, W, alto + 2, 0, k % 2 ? '#c99a62' : '#b88a52');
      caja(g, x, y, W, 4, 0, '#e0b880');
    }
    g.strokeStyle = '#6b4a2a';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(W * 0.12 - 2 * paso, H - 140 + 2 * alto); g.lineTo(W * 0.12 + 14 * paso, H - 140 - 14 * alto); g.stroke();
    const px = W * 0.12 + 3.5 * paso, py = H - 110 - 3 * alto;
    g.save();
    g.translate(px, py);
    g.rotate(eq * 0.45);
    const bota = pisada ? -4 : 0;
    g.fillStyle = '#3c5fa8';
    g.fillRect(-10, -36 + bota, 8, 36);
    g.fillRect(2, -36 - (toca ? 6 : 0) + bota, 8, 36 - (toca ? 6 : 0));
    g.fillStyle = '#e0533f';
    g.beginPath(); g.roundRect(-14, -78 + bota, 28, 44, 8); g.fill();
    g.fillStyle = '#f5d0b0';
    g.beginPath(); g.arc(0, -90 + bota, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4a2e18';
    g.beginPath(); g.arc(0, -94 + bota, 12, Math.PI, 0); g.fill();
    g.fillStyle = '#c9965a';
    g.fillRect(-26, -120 + bota, 52, 36);
    g.fillStyle = '#a8763a';
    g.fillRect(-26, -106 + bota, 52, 5);
    texto(g, 'FRÁGIL', 0, -112 + bota, 9, '#d93a2f', 900);
    g.restore();
    caja(g, W / 2 - 90, 70, 180, 14, 7, 'rgba(255,255,255,.85)');
    caja(g, W / 2 - 20, 71, 40, 12, 6, '#cfe8c4');
    g.fillStyle = Math.abs(eq) > 0.6 ? '#e0533f' : '#4b3426';
    g.beginPath(); g.arc(W / 2 + lim(eq, -1, 1) * 84, 77, 8, 0, Math.PI * 2); g.fill();
    texto(g, '⚖️', W / 2 - 104, 77, 16);
    if (aviso) L.bocadillo(W / 2, 120, '¡Uy! Casi se cae. Bajas unos escalones', W - 40);
    L.boton({ ...bI, color: toca === 0 ? '#ffe9a0' : '#fff' }, false);
    L.boton({ ...bD, color: toca === 1 ? '#ffe9a0' : '#fff' }, false);
    L.efectos(dt);
  });
  cronometro(j, 22, terminar);
}

const PLANTAS_R = [['🪴', 1], ['🌵', 0.4], ['🌿', 1.1], ['🌻', 1.2], ['🌱', 1.3], ['🌷', 1.15]];

function regar(j, s) {
  j.info('Toca cada planta para regarla. Ni muy seca ni encharcada: ¡en la zona verde!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const ps = PLANTAS_R.map(([e, k], i) => ({ e, sed: 0.045 * k, agua: 0.45 + Math.random() * 0.2, x: W * (0.2 + (i % 3) * 0.3), y: 140 + Math.floor(i / 3) * (H - 160) / 2, riego: 0 }));
  let bien = 0, muestras = 0, tt = 0, botT = 0;
  marcador(j, '🌱 Mantenlas a todas contentas');
  const regarP = p => { p.agua = Math.min(1.1, p.agua + 0.18); p.riego = 0.5; s.sonido.agua && s.sonido.agua(); };
  L.abajo = pt => { const p = ps.find(q => Math.abs(q.x - pt.x) < W * 0.15 && Math.abs(q.y - pt.y) < 90); if (p) regarP(p); };
  j.bot = dt => { botT += dt; if (botT > 0.3) { botT = 0; const p = ps.filter(q => q.agua < 0.48).sort((a, b) => a.agua - b.agua)[0]; if (p) regarP(p); } };
  const parar = bucle(j, dt => {
    tt += dt;
    let ok = 0;
    for (const p of ps) {
      p.agua = Math.max(0, p.agua - p.sed * dt * 1.6);
      p.riego = Math.max(0, p.riego - dt);
      if (p.agua >= 0.35 && p.agua <= 0.8) { bien++; ok++; }
      muestras++;
    }
    marcador(j, `🌱 ${ok} de 6 contentas`);
    paredBonita(g, W, H, 0);
    for (let f = 0; f < 2; f++) { const y = 140 + f * (H - 160) / 2 + 48; caja(g, 8, y, W - 16, 12, 4, '#a8763a'); caja(g, 8, y + 10, W - 16, 5, 2, '#7a5028'); }
    for (const p of ps) {
      const v = p.agua;
      const seca = v < 0.35, ahog = v > 0.8;
      const caida = seca ? (0.35 - v) * 1.4 : 0;
      g.save();
      g.translate(p.x, p.y);
      g.fillStyle = '#c96a3a';
      g.beginPath(); g.moveTo(-24, 8); g.lineTo(24, 8); g.lineTo(18, 46); g.lineTo(-18, 46); g.fill();
      caja(g, -27, 4, 54, 9, 3, '#b25a2e');
      g.fillStyle = ahog ? '#3a2a1a' : seca ? '#c8a878' : '#5a3a24';
      g.fillRect(-22, 6, 44, 5);
      g.rotate(caida * (p.x < W / 2 ? -1 : 1));
      g.filter = seca ? `saturate(${0.4 + v}) brightness(${0.9 + v * 0.3})` : 'none';
      emoji(g, p.e, 0, -18, 46);
      g.filter = 'none';
      g.restore();
      const bx = p.x - 34, by = p.y + 30;
      caja(g, bx - 6, by - 46, 8, 56, 4, 'rgba(0,0,0,.15)');
      g.fillStyle = 'rgba(108,192,138,.35)';
      g.fillRect(bx - 6, by + 10 - 56 * 0.8, 8, 56 * 0.45);
      g.fillStyle = seca ? '#e0a040' : ahog ? '#3c5fa8' : '#5ab0e8';
      g.fillRect(bx - 5, by + 10 - Math.min(1, v) * 56, 6, Math.min(1, v) * 56);
      if (ahog) emoji(g, '💦', p.x + 26, p.y - 34, 16);
      if (seca) emoji(g, '🥵', p.x + 26, p.y - 34, 16);
      if (p.riego) {
        emoji(g, '🚿', p.x + 20, p.y - 56, 26, -0.6);
        g.fillStyle = '#5ab0e8';
        for (let k = 0; k < 5; k++) g.fillRect(p.x + 4 - k * 4, p.y - 46 + ((tt * 120 + k * 9) % 30), 2, 6);
      }
    }
    L.efectos(dt);
  });
  cronometro(j, 28, () => { const p = bien / Math.max(1, muestras); fin(j, parar, p > 0.85 ? '¡Plantas felices!' : p > 0.6 ? 'Han sobrevivido todas' : 'Alguna lo ha pasado mal…', p * 1.08); });
}

const LAMINAS = ['🌻', '🏔️', '🌊', '🐈', '🌅', '⛵', '🍎', '🦜'];

function cuadros(j, s) {
  j.info('El cuadro se balancea: toca para clavarlo cuando esté recto');
  const L = lienzo(j);
  const { g, W, H } = L;
  let ang = 0, t = 0, vel = 2.2, ronda = 0, total = 0, pausa = 0, colgados = [], lam = LAMINAS[0], tt = 0;
  marcador(j, '🖼️ Cuadro 1 de 5');
  const cx = W / 2, cy = 110, cw = Math.min(150, W * 0.42), chh = cw * 0.8;
  const clavar = () => {
    if (pausa > 0 || j._fin) return;
    const p = Math.max(0, 1 - Math.abs(ang) / 12);
    total += p;
    s.sonido[p > 0.75 ? 'arreglo' : p > 0.35 ? 'pop' : 'error']();
    L.flotar(cx, cy + chh + 40, p > 0.85 ? '¡Rectísimo!' : p > 0.5 ? 'Casi recto' : '¡Torcido!', p > 0.5 ? '#3a8f5a' : '#d9534f');
    colgados.push({ e: lam, ang, x: [0.2, 0.8, 0.22, 0.78, 0.5][ronda] * W, y: [H * 0.58, H * 0.58, H * 0.8, H * 0.8, H * 0.69][ronda] });
    ronda++;
    pausa = 0.8;
  };
  L.abajo = clavar;
  j.bot = () => { if (Math.abs(ang) < 1.2 && pausa <= 0) clavar(); };
  const marco = (x, y, w, h, a, e, k = 1) => {
    g.save();
    g.translate(x, y);
    g.rotate(a * Math.PI / 180);
    g.strokeStyle = '#4b3426';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-w * 0.3, 14 * k); g.moveTo(0, 0); g.lineTo(w * 0.3, 14 * k); g.stroke();
    g.fillStyle = 'rgba(0,0,0,.2)';
    g.fillRect(-w / 2 + 4, 14 * k + 5, w, h);
    caja(g, -w / 2, 14 * k, w, h, 4, '#8a5a2c');
    caja(g, -w / 2 + 7 * k, 14 * k + 7 * k, w - 14 * k, h - 14 * k, 2, '#fbf6ea');
    emoji(g, e, 0, 14 * k + h / 2, h * 0.5);
    g.restore();
  };
  const parar = bucle(j, dt => {
    tt += dt;
    if (pausa > 0) { pausa -= dt; if (pausa <= 0) { if (ronda >= 5) return fin(j, parar, total > 4 ? '¡Rectísimos!' : total > 2.5 ? 'Un poco torcidillos' : 'Parece una casa encantada…', total / 5); vel += 0.5; lam = LAMINAS[(ronda * 3) % LAMINAS.length]; marcador(j, `🖼️ Cuadro ${ronda + 1} de 5`); ang = 0; } }
    else { t += dt * vel; ang = Math.sin(t) * 28 + Math.sin(t * 2.3) * 6; }
    paredBonita(g, W, H, 0);
    for (const c of colgados) { g.fillStyle = '#555'; g.beginPath(); g.arc(c.x, c.y, 3, 0, Math.PI * 2); g.fill(); marco(c.x, c.y, cw * 0.55, chh * 0.55, c.ang, c.e, 0.6); }
    if (pausa <= 0 || colgados.length < ronda) {}
    if (pausa <= 0) {
      g.fillStyle = '#555';
      g.beginPath(); g.arc(cx, cy, 4, 0, Math.PI * 2); g.fill();
      marco(cx, cy, cw, chh, ang, lam);
      caja(g, cx - 60, 62, 120, 18, 9, '#e8d84a');
      caja(g, cx - 58, 64, 116, 14, 7, '#f6f0a0');
      g.fillStyle = Math.abs(ang) < 3 ? '#6cc08a' : '#3c7fd0';
      g.beginPath(); g.ellipse(cx + lim(ang / 30, -1, 1) * 50, 71, 9, 5, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#4b3426'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(cx - 10, 64); g.lineTo(cx - 10, 78); g.moveTo(cx + 10, 64); g.lineTo(cx + 10, 78); g.stroke();
    }
    emoji(g, '🔨', W - 40, H - 40, 34, -0.4 + (pausa > 0.6 ? 0.8 : 0));
    L.efectos(dt);
  });
}



const CARNES = [['🥩', 'Filete'], ['🍗', 'Muslo'], ['🌭', 'Salchicha'], ['🍖', 'Costilla'], ['🌽', 'Mazorca'], ['🍢', 'Brocheta']];

function parrilla(j, s) {
  j.info('Toca la carne cuando esté dorada para darle la vuelta, y otra vez para servirla. ¡Que no se queme!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const gx = 20, gy = 110, gw = W - 40, gh = Math.min(H - 220, 300);
  const huecos = Array.from({ length: 6 }, (_, i) => ({ x: gx + gw * ((i % 3) + 0.5) / 3, y: gy + gh * (Math.floor(i / 3) + 0.5) / 2, p: null }));
  let servidas = 0, quemadas = 0, crudas = 0, tt = 0, humo = [], plato = [];
  const poner = h => { const c = elegir(CARNES); h.p = { e: c[0], lado: 0, coc: 0, v: 0.16 + Math.random() * 0.1, gira: 0 }; };
  huecos.forEach((h, i) => setTimeout(() => poner(h), i * 700));
  const marcar = () => marcador(j, `🍽️ ${servidas} servidas${quemadas ? ` · 🔥 ${quemadas}` : ''}`);
  marcar();
  const tocar = h => {
    const p = h.p;
    if (!p || p.gira > 0) return;
    if (p.coc < 0.55) { crudas++; s.sonido.error(); L.flotar(h.x, h.y - 30, '¡Aún cruda!', '#d9534f'); return; }
    if (p.lado === 0) { p.lado = 1; p.coc = 0; p.gira = 0.3; s.sonido.chasquido && s.sonido.chasquido(); }
    else { servidas++; s.sonido.arreglo(); L.flotar(h.x, h.y - 30, p.coc < 1 ? '¡En su punto!' : '¡Bien hecha!', '#3a8f5a'); plato.push(p.e); if (plato.length > 8) plato.shift(); h.p = null; marcar(); setTimeout(() => poner(h), 900); }
  };
  L.abajo = pt => { const h = huecos.find(q => Math.abs(q.x - pt.x) < gw / 6 && Math.abs(q.y - pt.y) < gh / 4); if (h) tocar(h); };
  j.bot = () => { for (const h of huecos) if (h.p && h.p.coc > 0.75 && h.p.coc < 1.1) { tocar(h); break; } };
  const parar = bucle(j, dt => {
    tt += dt;
    for (const h of huecos) {
      const p = h.p;
      if (!p) continue;
      p.gira = Math.max(0, p.gira - dt);
      p.coc += p.v * dt;
      if (p.coc > 0.9 && Math.random() < dt * 6) humo.push({ x: h.x + (Math.random() - 0.5) * 30, y: h.y - 10, t: 0, n: p.coc > 1.15 });
      if (p.coc > 1.35) { quemadas++; s.sonido.error(); L.flotar(h.x, h.y - 30, '¡Carbonizada!', '#d9534f'); h.p = null; marcar(); setTimeout(() => poner(h), 1100); }
    }
    const cielo = g.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, '#9fdcf5');
    cielo.addColorStop(0.5, '#e8f4d8');
    cielo.addColorStop(1, '#7cbf5a');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, H);
    emoji(g, '🌳', 30, 80, 50);
    emoji(g, '🌳', W - 30, 70, 44);
    caja(g, gx - 14, gy - 14, gw + 28, gh + 28, 18, '#2a2a2e');
    const fuego = g.createRadialGradient(W / 2, gy + gh / 2, 10, W / 2, gy + gh / 2, gw * 0.7);
    fuego.addColorStop(0, `rgba(255,${120 + Math.sin(tt * 5) * 20},40,1)`);
    fuego.addColorStop(1, '#5a1a0a');
    g.fillStyle = fuego;
    g.fillRect(gx, gy, gw, gh);
    g.fillStyle = 'rgba(255,200,80,.6)';
    for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(gx + ((i * 53) % gw), gy + ((i * 37) % gh), 3 + Math.sin(tt * 4 + i) * 2, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#4a4a4f';
    g.lineWidth = 4;
    for (let x = gx + 10; x < gx + gw; x += 16) { g.beginPath(); g.moveTo(x, gy); g.lineTo(x, gy + gh); g.stroke(); }
    for (const h of huecos) {
      const p = h.p;
      if (!p) continue;
      const k = p.coc;
      const bri = k < 0.55 ? 1.4 - k * 0.6 : k < 1 ? 1.07 - (k - 0.55) * 0.3 : Math.max(0.25, 0.94 - (k - 1) * 2);
      g.filter = `brightness(${bri.toFixed(2)}) saturate(${(k < 0.55 ? 0.6 + k : 1).toFixed(2)})`;
      const esc = p.gira ? Math.abs(Math.cos((0.3 - p.gira) / 0.3 * Math.PI)) : 1;
      g.save(); g.translate(h.x, h.y - (p.gira ? Math.sin((0.3 - p.gira) / 0.3 * Math.PI) * 30 : 0)); g.scale(1, esc);
      emoji(g, p.e, 0, 0, 52);
      g.restore();
      g.filter = 'none';
      if (k >= 0.75 && k < 1.1) { g.strokeStyle = 'rgba(255,240,160,.9)'; g.lineWidth = 3; g.beginPath(); g.arc(h.x, h.y, 34 + Math.sin(tt * 10) * 2, 0, Math.PI * 2); g.stroke(); }
      const bw = gw / 3 - 26, bx = h.x - bw / 2, by = h.y + 34;
      caja(g, bx, by, bw, 7, 3, 'rgba(0,0,0,.5)');
      g.fillStyle = 'rgba(108,192,138,.8)';
      g.fillRect(bx + bw * 0.55 / 1.35, by, bw * 0.55 / 1.35, 7);
      g.fillStyle = k > 1.1 ? '#e0533f' : '#fff';
      g.fillRect(bx, by + 1, Math.min(bw, bw * k / 1.35), 5);
      texto(g, p.lado ? '2ª cara' : '1ª cara', h.x, by + 18, 10, '#fff', 800);
    }
    for (const m of [...humo]) { m.t += dt; g.fillStyle = m.n ? `rgba(40,40,40,${0.5 * (1 - m.t)})` : `rgba(230,230,230,${0.45 * (1 - m.t)})`; g.beginPath(); g.arc(m.x + Math.sin(m.t * 4) * 8, m.y - m.t * 60, 6 + m.t * 12, 0, Math.PI * 2); g.fill(); if (m.t > 1) humo.splice(humo.indexOf(m), 1); }
    const py = H - 56;
    g.fillStyle = '#fff';
    g.beginPath(); g.ellipse(W / 2, py, W * 0.36, 26, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#d8d0c0'; g.lineWidth = 3; g.stroke();
    plato.forEach((e, i) => emoji(g, e, W / 2 - 84 + (i % 8) * 24, py - 4, 26));
    L.efectos(dt);
  });
  cronometro(j, 35, () => fin(j, parar, quemadas ? `${servidas} servidas y ${quemadas} carbonizadas` : `¡${servidas} en su punto!`, servidas / 12 - quemadas * 0.06 - crudas * 0.02));
}

const COLORES_G = ['#e0533f', '#3c7fd0', '#f2c15b', '#6cc08a', '#a070d8', '#f07c9a'];

function globos(j, s) {
  j.info('Toca muchas veces para inflar el globo y para justo dentro de la marca. ¡Si te pasas, explota!');
  const L = lienzo(j);
  const { g, W, H } = L;
  let tam = 0, objetivo = 0.7, ronda = 0, total = 0, color = COLORES_G[0], pausa = 0, explota = 0, atados = [], tt = 0, rompe = 0, botT = 0;
  const cx = W / 2, cy = H * 0.45, R = Math.min(W * 0.36, H * 0.26);
  const bS = { x: 16, y: H - 76, w: W / 2 - 22, h: 60, texto: '💨 Soplar', fuente: 18 };
  const bA = { x: W / 2 + 6, y: H - 76, w: W / 2 - 22, h: 60, texto: '🎀 Atar', fuente: 18 };
  const nuevo = () => { tam = 0; objetivo = 0.55 + Math.random() * 0.3; color = COLORES_G[ronda % COLORES_G.length]; rompe = objetivo + 0.12 + Math.random() * 0.05; marcador(j, `🎈 Globo ${ronda + 1} de 5`); };
  nuevo();
  const siguiente = p => { total += p; ronda++; pausa = 0.8; };
  const soplar = () => {
    if (pausa > 0 || j._fin) return;
    tam += 0.045 + Math.random() * 0.03;
    s.sonido.tono && s.sonido.tono(200 + tam * 300, 0, 0.08, { hasta: 260 + tam * 300, volumen: 0.04 });
    if (tam > rompe) { explota = 0.6; s.sonido.error(); L.chispa(cx, cy, '💥', 8, 220); L.flotar(cx, cy - R, '¡PUM!', '#d9534f'); tam = 0; siguiente(0); }
  };
  const atar = () => {
    if (pausa > 0 || tam <= 0 || j._fin) return;
    const p = Math.max(0, 1 - Math.abs(tam - objetivo) * 5);
    s.sonido[p > 0.7 ? 'arreglo' : 'pop']();
    L.flotar(cx, cy - R * tam - 20, p > 0.8 ? '¡Perfecto!' : p > 0.4 ? 'Vale' : tam < objetivo ? '¡Muy pequeño!' : '¡Casi explota!', p > 0.4 ? '#3a8f5a' : '#d9534f');
    atados.push({ c: color, k: tam, x: cx, y: cy, vx: (atados.length % 2 ? 1 : -1) * (40 + Math.random() * 30) });
    tam = 0;
    siguiente(p);
  };
  L.abajo = p => { if (L.dentro(p, bA)) atar(); else soplar(); };
  j.bot = dt => { botT += dt; if (botT > 0.13) { botT = 0; if (tam > 0 && tam >= objetivo - 0.03) atar(); else soplar(); } };
  const globo = (x, y, k, c, a = 0) => {
    const r = R * Math.max(0.12, k);
    g.save(); g.translate(x, y); g.rotate(a);
    g.strokeStyle = '#7a6a5a'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, r * 1.15); g.quadraticCurveTo(10, r * 1.6, -4, r * 2.2); g.stroke();
    g.fillStyle = c;
    g.beginPath(); g.ellipse(0, 0, r * 0.86, r * 1.05, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(-5, r * 1.02); g.lineTo(5, r * 1.02); g.lineTo(0, r * 1.15); g.fill();
    g.fillStyle = 'rgba(255,255,255,.45)';
    g.beginPath(); g.ellipse(-r * 0.35, -r * 0.45, r * 0.16, r * 0.28, -0.5, 0, Math.PI * 2); g.fill();
    g.restore();
  };
  const parar = bucle(j, dt => {
    tt += dt;
    explota = Math.max(0, explota - dt);
    if (pausa > 0) { pausa -= dt; if (pausa <= 0) { if (ronda >= 5) return fin(j, parar, total > 4 ? '¡Fiesta con globos perfectos!' : total > 2.5 ? 'Algún globo pochito' : '¡Cuántos estallidos!', total / 5); nuevo(); } }
    const cielo = g.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, '#8fd0f0');
    cielo.addColorStop(1, '#e8f6ff');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.85)';
    for (const [x, y] of [[W * 0.2, 80], [W * 0.75, 130]]) { g.beginPath(); g.arc(x + Math.sin(tt * 0.3) * 10, y, 16, 0, Math.PI * 2); g.arc(x + 18 + Math.sin(tt * 0.3) * 10, y - 8, 20, 0, Math.PI * 2); g.arc(x + 38 + Math.sin(tt * 0.3) * 10, y, 15, 0, Math.PI * 2); g.fill(); }
    for (const a of atados) { a.y -= dt * 70; a.x += a.vx * dt; globo(a.x, a.y, a.k * 0.6, a.c, Math.sin(tt * 2 + a.x) * 0.15); }
    g.strokeStyle = 'rgba(217,58,47,.8)';
    g.setLineDash([6, 6]);
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(cx, cy, R * objetivo * 0.86, R * objetivo * 1.05, 0, 0, Math.PI * 2); g.stroke();
    g.setLineDash([]);
    if (pausa <= 0 && tam > 0) globo(cx, cy, tam, color, Math.sin(tt * 3) * 0.04 * (tam > objetivo ? 3 : 1));
    if (tam > objetivo + 0.04 && pausa <= 0) texto(g, '¡Cuidado!', cx, cy - R * 1.25, 16, '#d93a2f', 900);
    caja(g, 0, H - 92, W, 92, 0, 'rgba(255,255,255,.6)');
    L.boton(bS);
    L.boton({ ...bA, color: '#ffe9a0' });
    if (explota) { g.fillStyle = `rgba(255,255,255,${explota})`; g.fillRect(0, 0, W, H); }
    L.efectos(dt);
  });
}

function hoguera(j, s) {
  j.info('Frota los palitos arrastrando el dedo de lado a lado, rápido, hasta que prenda');
  const L = lienzo(j);
  const { g, W, H } = L;
  let ux = null, dir = 0, calor = 0, ronda = 0, encendidas = 0, tt = 0, llamas = 0, palo = 0, chispas = [], botX = 0;
  marcador(j, '🔥 Hoguera 1 de 3');
  const fx = W / 2, fy = H * 0.62;
  const frotar = x => {
    if (ux === null) { ux = x; return; }
    const dx = x - ux;
    if (Math.abs(dx) < 3) return;
    const d = Math.sign(dx);
    if (d !== dir) { dir = d; calor += 0.035; if (Math.random() < 0.3) s.sonido.ruido && s.sonido.ruido(0.05, { freq: 2500, q: 1, volumen: 0.05 }); }
    calor += Math.abs(dx) * 0.0006;
    palo = lim(palo + dx * 0.004, -1, 1);
    if (calor > 0.5 && Math.random() < 0.3) chispas.push({ x: fx + palo * 20, y: fy - 20, vx: (Math.random() - 0.5) * 80, vy: -60 - Math.random() * 60, t: 0 });
    ux = x;
  };
  L.abajo = p => { ux = p.x; };
  L.mover = p => { if (L.pulsado) frotar(p.x); };
  L.arriba = () => { ux = null; };
  j.bot = dt => { if (llamas > 0) return; botX += dt * 24; frotar(W / 2 + Math.sin(botX) * 60); };
  const terminar = () => fin(j, parar, encendidas >= 3 ? '¡Fuego de campamento!' : `Habéis encendido ${encendidas} de 3`, encendidas / 3);
  const parar = bucle(j, dt => {
    tt += dt;
    if (llamas > 0) { llamas -= dt; if (llamas <= 0) { ronda++; if (ronda >= 3) return terminar(); marcador(j, `🔥 Hoguera ${ronda + 1} de 3`); } }
    else {
      calor = Math.max(0, calor - dt * 0.12);
      if (calor >= 1) { encendidas++; calor = 0; llamas = 1.6; s.sonido.arreglo(); L.chispa(fx, fy - 40, '🔥', 6); }
    }
    const cielo = g.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, '#0f1530');
    cielo.addColorStop(1, '#2a2048');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff';
    for (let i = 0; i < 30; i++) { g.globalAlpha = 0.4 + 0.4 * Math.sin(tt * 2 + i); g.fillRect((i * 97) % W, (i * 41) % (H * 0.5), 2, 2); }
    g.globalAlpha = 1;
    emoji(g, '🌙', W - 50, 70, 34);
    g.fillStyle = '#1a2a1a';
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * W / 5 - 30, H * 0.62); g.lineTo(i * W / 5 + 10, H * 0.38); g.lineTo(i * W / 5 + 50, H * 0.62); g.fill(); }
    g.fillStyle = '#3a2e22';
    g.fillRect(0, H * 0.62, W, H);
    const luz = llamas > 0 ? 1 : calor;
    const halo = g.createRadialGradient(fx, fy - 20, 5, fx, fy - 20, 200);
    halo.addColorStop(0, `rgba(255,160,60,${0.55 * luz})`);
    halo.addColorStop(1, 'rgba(255,160,60,0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; caja(g, fx + Math.cos(a) * 70 - 12, fy + 10 + Math.sin(a) * 18 - 8, 24, 16, 8, '#7d8a95'); }
    g.save(); g.translate(fx, fy); g.rotate(0.5); caja(g, -60, -6, 120, 12, 6, '#6b4a2a'); g.restore();
    g.save(); g.translate(fx, fy); g.rotate(-0.5); caja(g, -60, -6, 120, 12, 6, '#7a5530'); g.restore();
    if (llamas <= 0) {
      g.save(); g.translate(fx + palo * 24, fy - 30); g.rotate(palo * 0.2);
      caja(g, -5, -60, 10, 70, 5, '#a8763a');
      g.restore();
      if (calor > 0.3) { g.fillStyle = `rgba(160,160,160,${calor * 0.6})`; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(fx + Math.sin(tt * 3 + k) * 10, fy - 20 - ((tt * 40 + k * 20) % 60), 8 + k * 3, 0, Math.PI * 2); g.fill(); } }
    } else {
      for (let k = 0; k < 7; k++) {
        const h = 60 + Math.sin(tt * 12 + k * 2) * 18;
        g.fillStyle = ['#ff4a1a', '#ff8a2a', '#ffd24a'][k % 3];
        g.beginPath(); g.moveTo(fx - 40 + k * 13, fy); g.quadraticCurveTo(fx - 50 + k * 13, fy - h * 0.6, fx - 34 + k * 13, fy - h); g.quadraticCurveTo(fx - 26 + k * 13, fy - h * 0.5, fx - 26 + k * 13, fy); g.fill();
      }
    }
    for (const c of [...chispas]) { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; g.fillStyle = `rgba(255,200,80,${1 - c.t})`; g.fillRect(c.x, c.y, 3, 3); if (c.t > 1) chispas.splice(chispas.indexOf(c), 1); }
    caja(g, 30, H - 50, W - 60, 16, 8, 'rgba(255,255,255,.2)');
    const k = llamas > 0 ? 1 : calor;
    const gc = g.createLinearGradient(30, 0, W - 30, 0);
    gc.addColorStop(0, '#f2c15b'); gc.addColorStop(1, '#e0533f');
    g.fillStyle = gc;
    caja(g, 32, H - 48, (W - 64) * k, 12, 6, gc);
    texto(g, llamas > 0 ? '¡Prendió!' : '↔ Frota rápido', W / 2, H - 70, 14, '#fff', 900);
    L.efectos(dt);
  });
  cronometro(j, 30, terminar);
}

const PRODUCTOS_C = ['🍞', '🥛', '🍎', '🧀', '🥚', '🍌', '🥕', '🐟', '🍅'];
const CARAS_C = ['🧑', '👩', '👴', '👧', '🧔', '👵', '👨‍🦰', '👩‍🦱', '🧓', '👦'];

function cola(j, s) {
  j.info('Mira lo que pide el cliente de delante y dáselo rápido');
  const L = lienzo(j);
  const { g, W, H } = L;
  const prods = PRODUCTOS_C.slice(0, 6);
  const fila = [];
  let atendidos = 0, enfadados = 0, fallos = 0, sig = 1.5, tt = 0, sale = [], sacude = 0, botT = 0;
  const nuevo = () => fila.push({ cara: elegir(CARAS_C), quiere: elegir(prods), dos: Math.random() < Math.min(0.4, tt * 0.015) ? elegir(prods) : null, pac: 1, x: W + 30 });
  for (let i = 0; i < 3; i++) nuevo();
  const marcar = () => marcador(j, `😊 ${atendidos} atendidos${enfadados ? ` · 😠 ${enfadados}` : ''}`);
  marcar();
  const my = H * 0.42;
  const cs = (W - 40) / 3, chh = Math.min(70, (H - my - 40) / 2);
  const botones = prods.map((e, i) => ({ e, x: 20 + (i % 3) * cs + 4, y: my + 20 + Math.floor(i / 3) * (chh + 8), w: cs - 8, h: chh }));
  const dar = e => {
    const c = fila[0];
    if (!c) return;
    if (c.quiere === e || c.dos === e) {
      if (c.quiere === e) c.quiere = null; else c.dos = null;
      s.sonido.tic && s.sonido.tic();
      if (!c.quiere && !c.dos) { fila.shift(); atendidos++; sale.push({ ...c, t: 0, ok: true }); s.sonido.comprar && s.sonido.comprar(); marcar(); }
      else if (!c.quiere) { c.quiere = c.dos; c.dos = null; }
    } else { fallos++; c.pac -= 0.2; sacude = 0.3; s.sonido.error(); }
  };
  L.abajo = p => { const b = botones.find(q => L.dentro(p, q)); if (b) { b.t = 0.15; dar(b.e); } };
  j.bot = dt => { botT += dt; if (botT > 0.7 && fila[0] && fila[0].x < W * 0.3) { botT = 0; const b = botones.find(q => q.e === fila[0].quiere); if (b) { b.t = 0.15; dar(b.e); } } };
  const parar = bucle(j, dt => {
    tt += dt;
    sacude = Math.max(0, sacude - dt);
    if (tt > sig && fila.length < 6) { nuevo(); sig = tt + Math.max(0.9, 2 - tt * 0.04); }
    if (fila.length) { fila[0].pac -= dt * 0.18; if (fila[0].pac <= 0) { const c = fila.shift(); enfadados++; sale.push({ ...c, t: 0, ok: false }); s.sonido.error(); marcar(); } }
    paredBonita(g, W, H, 2);
    caja(g, 0, 40, W, 50, 0, '#f2c15b');
    for (let x = 0; x < W; x += 30) { g.fillStyle = (x / 30) % 2 ? '#fff' : '#e0533f'; g.beginPath(); g.moveTo(x, 90); g.lineTo(x + 15, 104); g.lineTo(x + 30, 90); g.fill(); }
    texto(g, 'ULTRAMARINOS', W / 2, 65, 18, '#7a3a1a', 900);
    fila.forEach((c, i) => {
      const meta = W * 0.2 + i * W * 0.15;
      c.x += (meta - c.x) * Math.min(1, dt * 5);
      const tam = i === 0 ? 54 : 38;
      const y = my - 26 - (i === 0 ? 0 : 6);
      emoji(g, c.cara, c.x + (i === 0 && sacude ? Math.sin(tt * 60) * 4 : 0), y, tam);
      if (i === 0) {
        caja(g, c.x + 26, y - 74, c.dos ? 96 : 64, 46, 12, '#fff');
        g.beginPath(); g.moveTo(c.x + 30, y - 30); g.lineTo(c.x + 20, y - 20); g.lineTo(c.x + 44, y - 30); g.fill();
        if (c.quiere) emoji(g, c.quiere, c.x + 58, y - 51, 30);
        if (c.dos) emoji(g, c.dos, c.x + 90, y - 51, 30);
        caja(g, c.x - 26, y + 30, 52, 6, 3, 'rgba(0,0,0,.15)');
        caja(g, c.x - 26, y + 30, 52 * Math.max(0, c.pac), 6, 3, c.pac > 0.5 ? '#6cc08a' : c.pac > 0.25 ? '#f2c15b' : '#e57373');
      }
    });
    for (const c of [...sale]) { c.t += dt; g.globalAlpha = Math.max(0, 1 - c.t * 1.5); emoji(g, c.ok ? '😊' : '😠', c.x - c.t * 160, my - 30, 44); g.globalAlpha = 1; if (c.t > 0.7) sale.splice(sale.indexOf(c), 1); }
    caja(g, 0, my, W, H - my, 0, '#a8763a');
    caja(g, 0, my, W, 10, 0, '#c9965a');
    for (const b of botones) {
      b.t = Math.max(0, (b.t || 0) - dt);
      caja(g, b.x, b.y + 3, b.w, b.h, 12, '#7a5028');
      caja(g, b.x, b.y + (b.t ? 3 : 0), b.w, b.h, 12, fila[0] && (fila[0].quiere === b.e) && tt < 6 ? '#fff3c0' : '#fbf6ea');
      emoji(g, b.e, b.x + b.w / 2, b.y + b.h / 2 + (b.t ? 3 : 0), Math.min(40, b.h * 0.6));
    }
    L.efectos(dt);
  });
  cronometro(j, 30, () => fin(j, parar, enfadados ? `${atendidos} atendidos y ${enfadados} se fueron enfadados` : `¡${atendidos} clientes contentos!`, atendidos / 16 - enfadados * 0.08 - fallos * 0.02));
}

function bici(j, s) {
  j.info('Toca para saltar los baches y los conos. ¡No se te caigan los pedidos!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const suelo = H * 0.72, bx = W * 0.22;
  let y = 0, vy = 0, vidas = 5, saltados = 0, tt = 0, sig = 1, obst = [], fondo = 0, golpe = 0, caidos = [];
  const marcar = () => marcador(j, `📦 Pedidos intactos: ${Math.max(0, vidas)} · 🦘 ${saltados}`);
  marcar();
  const saltar = () => { if (y === 0 && !j._fin) { vy = 640; s.sonido.tono && s.sonido.tono(500, 0, 0.12, { hasta: 900, volumen: 0.05 }); } };
  L.abajo = saltar;
  j.bot = () => { const vel = W * (0.45 + tt * 0.012); const o = obst.find(q => !q.golpe && q.x > bx && q.x - bx < vel * 0.17 + 22); if (o) saltar(); };
  const terminar = () => fin(j, parar, vidas === 5 ? '¡Repartido todo sin un rasguño!' : vidas > 0 ? `Repartido, con ${5 - vidas} pedidos chafados` : '¡Los pedidos por los suelos!', Math.max(0, vidas / 5) * 0.7 + Math.min(1, saltados / 14) * 0.3);
  const parar = bucle(j, dt => {
    tt += dt;
    golpe = Math.max(0, golpe - dt);
    vy -= 1900 * dt;
    y = Math.max(0, y + vy * dt);
    if (y === 0) vy = 0;
    const vel = W * (0.45 + tt * 0.012);
    fondo += vel * dt;
    if (tt > sig) {
      sig = tt + 1.1 + Math.random() * 1.1 - Math.min(0.5, tt * 0.015);
      obst.push({ x: W + 30, tipo: elegir(['cono', 'bache', 'cono', 'charco']), golpe: false });
    }
    for (const o of [...obst]) {
      o.x -= vel * dt;
      if (!o.golpe && Math.abs(o.x - bx) < 22 && y < 26) {
        o.golpe = true; vidas--; golpe = 0.5; s.sonido.error(); caidos.push({ x: bx, y: suelo - 60, vx: -60, vy: -200, t: 0 }); marcar();
        if (vidas <= 0) return terminar();
      }
      if (o.x < -40) { if (!o.golpe) { saltados++; marcar(); } obst.splice(obst.indexOf(o), 1); }
    }
    const cielo = g.createLinearGradient(0, 0, 0, suelo);
    cielo.addColorStop(0, '#9fdcf5'); cielo.addColorStop(1, '#e8f6ff');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) {
      const x = ((i * 120 - fondo * 0.3) % (W + 120) + W + 120) % (W + 120) - 60;
      const hh = 80 + (i * 37) % 60;
      caja(g, x, suelo - 30 - hh, 90, hh, 4, ['#f4c8a0', '#c8dcf0', '#f0d8a8', '#d8c8f0'][i % 4]);
      g.fillStyle = 'rgba(255,255,255,.7)';
      for (let k = 0; k < 3; k++) for (let q = 0; q < Math.floor(hh / 30); q++) g.fillRect(x + 10 + k * 26, suelo - 20 - hh + q * 28, 16, 16);
    }
    caja(g, 0, suelo - 30, W, 30, 0, '#d8d0c0');
    g.fillStyle = '#c8c0b0';
    for (let x = -(fondo % 40); x < W; x += 40) g.fillRect(x, suelo - 30, 2, 30);
    caja(g, 0, suelo, W, H - suelo, 0, '#555a60');
    g.fillStyle = '#fff';
    for (let x = -(fondo % 60); x < W; x += 60) g.fillRect(x, suelo + 40, 30, 5);
    for (const o of obst) {
      if (o.tipo === 'cono') { emoji(g, '🚧', o.x, suelo - 14, 34); }
      else if (o.tipo === 'bache') { g.fillStyle = '#2a2e32'; g.beginPath(); g.ellipse(o.x, suelo + 4, 22, 7, 0, 0, Math.PI * 2); g.fill(); }
      else { g.fillStyle = 'rgba(90,176,232,.7)'; g.beginPath(); g.ellipse(o.x, suelo + 4, 24, 6, 0, 0, Math.PI * 2); g.fill(); }
    }
    g.save();
    g.translate(bx, suelo - y);
    g.rotate(golpe ? Math.sin(tt * 40) * 0.2 : vy > 0 ? -0.15 : 0);
    emoji(g, '🚴', 0, -26, 54);
    caja(g, -30, -52, 22, 16, 3, '#c9965a');
    texto(g, `${vidas}`, -19, -44, 10, '#fff', 900);
    g.restore();
    for (const c of [...caidos]) { c.t += dt; c.vy += 600 * dt; c.x += c.vx * dt; c.y += c.vy * dt; emoji(g, '📦', c.x, c.y, 22, c.t * 6); if (c.t > 1.2) caidos.splice(caidos.indexOf(c), 1); }
    L.efectos(dt);
  });
  cronometro(j, 28, terminar);
}

function bandeja(j, s) {
  j.info('La bandeja se inclina: mantén pulsado el lado contrario para que no se caigan los vasos');
  const L = lienzo(j);
  const { g, W, H } = L;
  let ang = 0, v = 0, empuje = 0, vasos = 4, estable = 0, total = 0, tt = 0, caen = [];
  const bebidas = ['🍹', '🥤', '🍷', '🧃'];
  marcador(j, '🥤 Vasos: 4');
  L.abajo = p => { empuje = p.x < W / 2 ? -1 : 1; };
  L.mover = p => { if (L.pulsado) empuje = p.x < W / 2 ? -1 : 1; };
  L.arriba = () => { empuje = 0; };
  j.bot = () => { const e = ang + v * 0.35; empuje = e > 0.3 ? -1 : e < -0.3 ? 1 : 0; };
  const terminar = () => fin(j, parar, vasos === 4 ? '¡Camarero del año!' : vasos > 0 ? `Llegaron ${vasos} de 4 vasos` : 'Todo por el suelo… ¡a fregar!', (vasos / 4) * 0.7 + (estable / Math.max(1, total)) * 0.3);
  const cx = W / 2, cy = H * 0.5;
  const parar = bucle(j, dt => {
    tt += dt;
    const viento = Math.sin(tt * 0.9) * 0.6 + Math.sin(tt * 2.3 + 1) * 0.4;
    v += (viento * (1 + tt * 0.03) + empuje * 2.2 + ang * 0.6) * dt * 22;
    v *= Math.pow(0.92, dt * 60);
    ang += v * dt;
    total += dt;
    if (Math.abs(ang) < 8) estable += dt;
    if (Math.abs(ang) > 22) {
      vasos--;
      s.sonido.error();
      caen.push({ e: bebidas[vasos] || '🥤', x: cx + Math.sign(ang) * W * 0.3, y: cy - 30, vx: Math.sign(ang) * 120, vy: -100, t: 0 });
      ang *= 0.3; v = 0;
      marcador(j, `🥤 Vasos: ${Math.max(0, vasos)}`);
      if (vasos <= 0) return terminar();
    }
    paredBonita(g, W, H, 1);
    sueloMadera(g, W, H, 0);
    g.save(); g.beginPath(); g.rect(0, 0, W, H * 0.72); g.clip(); paredBonita(g, W, H, 1); g.restore();
    caja(g, 20, H * 0.6, 70, 10, 3, '#a8763a');
    caja(g, W - 90, H * 0.6, 70, 10, 3, '#a8763a');
    emoji(g, '🕯️', 55, H * 0.6 - 16, 24);
    emoji(g, '💐', W - 55, H * 0.6 - 20, 30);
    g.save();
    g.translate(cx, cy);
    g.rotate(ang * Math.PI / 180);
    g.fillStyle = '#f5d0b0';
    g.beginPath(); g.ellipse(0, 26, 18, 12, 0, 0, Math.PI * 2); g.fill();
    caja(g, -W * 0.36, 0, W * 0.72, 12, 6, '#c9ced3');
    caja(g, -W * 0.36, 0, W * 0.72, 4, 2, '#e8ecef');
    for (let i = 0; i < vasos; i++) emoji(g, bebidas[i], -W * 0.24 + i * W * 0.16, -22, 38, Math.sin(tt * 6 + i) * Math.abs(ang) * 0.01);
    g.restore();
    caja(g, cx - 3, cy + 30, 6, H, 3, '#2a2a2a');
    for (const c of [...caen]) { c.t += dt; c.vy += 900 * dt; c.x += c.vx * dt; c.y += c.vy * dt; emoji(g, c.e, c.x, c.y, 34, c.t * 8); if (c.y > H * 0.8) { L.chispa(c.x, H * 0.8, '💦', 5); caen.splice(caen.indexOf(c), 1); } }
    caja(g, W / 2 - 80, 60, 160, 12, 6, 'rgba(255,255,255,.8)');
    caja(g, W / 2 - 15, 61, 30, 10, 5, '#cfe8c4');
    g.fillStyle = Math.abs(ang) > 15 ? '#e0533f' : '#4b3426';
    g.beginPath(); g.arc(W / 2 + lim(ang / 22, -1, 1) * 76, 66, 7, 0, Math.PI * 2); g.fill();
    if (empuje) emoji(g, empuje < 0 ? '👈' : '👉', empuje < 0 ? 40 : W - 40, H - 50, 40);
    texto(g, 'Mantén el lado contrario', W / 2, H - 22, 12, '#5a3a24');
    L.efectos(dt);
  });
  cronometro(j, 25, terminar);
}


const DIRS = { arriba: [0, -1], abajo: [0, 1], izq: [-1, 0], der: [1, 0] };

function controles(L, alto, alMover) {
  const { g, W, H } = L;
  const t = Math.min(52, alto * 0.42), cx = W / 2, cy = H - alto / 2;
  const bs = [['arriba', cx, cy - t * 0.55, '▲'], ['abajo', cx, cy + t * 0.55, '▼'], ['izq', cx - t * 1.15, cy + t * 0.55, '◀'], ['der', cx + t * 1.15, cy + t * 0.55, '▶']].map(([d, x, y, e]) => ({ d, x: x - t / 2, y: y - t * 0.45, w: t, h: t * 0.9, e, p: 0 }));
  let ini = null;
  const C = {
    abajo: p => {
      const b = bs.find(q => L.dentro(p, q));
      if (b) { b.p = 0.12; alMover(b.d); ini = null; return true; }
      ini = p;
      return false;
    },
    arriba: p => {
      if (!ini || !p) return;
      const dx = p.x - ini.x, dy = p.y - ini.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) alMover(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'der' : 'izq') : (dy > 0 ? 'abajo' : 'arriba'));
      ini = null;
    },
    pintar: dt => {
      caja(g, 0, H - alto, W, alto, 0, 'rgba(255,250,240,.9)');
      for (const b of bs) { b.p = Math.max(0, b.p - dt); caja(g, b.x, b.y + 3, b.w, b.h, 12, '#c9b89a'); caja(g, b.x, b.y + (b.p ? 3 : 0), b.w, b.h, 12, b.p ? '#ffe9a0' : '#fff'); texto(g, b.e, b.x + b.w / 2, b.y + b.h / 2 + (b.p ? 3 : 0), 18, '#4b3426', 900); }
    }
  };
  return C;
}

function cocheArriba(g, x, y, w, h, color, abuela = false) {
  caja(g, x - w / 2 + 3, y - h / 2 + 5, w, h, 10, 'rgba(0,0,0,.25)');
  g.fillStyle = '#1c1c1c';
  for (const [dx, dy] of [[-0.55, -0.3], [0.45, -0.3], [-0.55, 0.22], [0.45, 0.22]]) g.fillRect(x + dx * w, y + dy * h, w * 0.1, h * 0.18);
  caja(g, x - w / 2, y - h / 2, w, h, 10, color);
  caja(g, x - w * 0.36, y - h * 0.3, w * 0.72, h * 0.18, 5, '#bfe2f2');
  caja(g, x - w * 0.36, y + h * 0.18, w * 0.72, h * 0.14, 5, '#9cc8de');
  caja(g, x - w * 0.38, y - h * 0.1, w * 0.76, h * 0.26, 6, 'rgba(255,255,255,.18)');
  g.fillStyle = '#fff6a0';
  g.fillRect(x - w * 0.4, y - h / 2, w * 0.18, 4);
  g.fillRect(x + w * 0.22, y - h / 2, w * 0.18, 4);
  if (abuela) emoji(g, '👵', x, y + h * 0.02, w * 0.5);
}

function conducir(j, s) {
  j.info('¡Llegáis tarde al médico! Toca a izquierda o derecha para cambiar de carril y esquiva todo');
  const L = lienzo(j);
  const { g, W, H } = L;
  const N = 3, ancho = (W * 0.72) / N, x0 = W * 0.14;
  const px = k => x0 + (k + 0.5) * ancho;
  const META = 14000, VMAX = 520, yo = H - 90;
  let carril = 1, x = px(1), vel = 0, dist = 0, t = 0, choques = 0, flash = 0, raya = 0, sig = 0.6, obs = [], botT = 0;
  const cambiar = d => { const n = lim(carril + d, 0, N - 1); if (n !== carril) { carril = n; s.sonido.tic && s.sonido.tic(); } };
  L.abajo = p => cambiar(p.x < W / 2 ? -1 : 1);
  j.bot = dt => {
    botT += dt; if (botT < 0.12) return; botT = 0;
    const peligro = k => obs.some(o => o.k === k && o.tipo !== 'charco' && !o.golpe && o.y > yo - 330 && o.y < yo + 40);
    if (peligro(carril)) { const op = [carril - 1, carril + 1].filter(k => k >= 0 && k < N && !peligro(k)); if (op.length) cambiar(op[0] - carril); }
  };
  const terminar = llego => fin(j, parar, llego ? (choques ? `Llegasteis en ${Math.round(t)} s con ${choques} sustos` : `¡En ${Math.round(t)} s y sin un rasguño!`) : 'Llegasteis tarde al médico…', Math.max(0, (llego ? lim(1 - (t - 26) / 28) : (dist / META) * 0.45) - choques * 0.06));
  const parar = bucle(j, dt => {
    t += dt;
    vel = Math.min(VMAX + t * 6, vel + dt * 260);
    dist += vel * dt;
    x += (px(carril) - x) * Math.min(1, dt * 12);
    raya = (raya + vel * dt) % 80;
    sig -= dt;
    if (sig <= 0) {
      sig = Math.max(0.32, 0.9 - t * 0.012) * (0.7 + Math.random() * 0.6);
      const tipo = Math.random() < 0.7 ? 'coche' : elegir(['cono', 'bache', 'charco']);
      const libres = [0, 1, 2].filter(k => !obs.some(o => o.k === k && o.y < 140));
      if (libres.length > 1) obs.push({ k: elegir(libres), y: -70, tipo, v: tipo === 'coche' ? 150 + Math.random() * 160 : 0, color: elegir(['#5a9fd6', '#6cc08a', '#f2c15b', '#b39ddb', '#e0533f', '#f08c2a']) });
    }
    for (const o of [...obs]) {
      o.y += (vel - o.v) * dt;
      const alto = o.tipo === 'coche' ? 78 : 40;
      if (!o.golpe && o.k === carril && Math.abs(px(o.k) - x) < ancho * 0.6 && Math.abs(o.y - yo) < (alto + 70) / 2 - 8) {
        o.golpe = true;
        if (o.tipo === 'charco') { vel *= 0.75; s.sonido.agua && s.sonido.agua(); L.flotar(x, yo - 50, '¡Splash!', '#3c7fd0'); }
        else { choques++; vel *= 0.2; flash = 0.4; s.sonido.error(); L.flotar(x, yo - 50, '¡Ay!', '#d9534f'); }
      }
      if (o.y > H + 100) obs.splice(obs.indexOf(o), 1);
    }
    flash = Math.max(0, flash - dt);
    g.fillStyle = '#7cbf5a';
    g.fillRect(0, 0, W, H);
    for (let k = -1; k < H / 80 + 2; k++) {
      const y = k * 80 + raya - 40;
      emoji(g, k % 2 ? '🌳' : '🌲', x0 * 0.45, y, 26);
      emoji(g, ['🏠', '🌲', '🏡', '🌳'][((k % 4) + 4) % 4], W - x0 * 0.45, y + 30, 26);
    }
    caja(g, x0 - 8, 0, W * 0.72 + 16, H, 0, '#d8d0c0');
    caja(g, x0, 0, W * 0.72, H, 0, '#4a4f55');
    g.fillStyle = '#fff';
    for (let k = 1; k < N; k++) for (let y = -80 + raya; y < H; y += 80) g.fillRect(x0 + k * ancho - 2, y, 4, 40);
    for (const o of obs) {
      const ox = px(o.k);
      if (o.tipo === 'coche') cocheArriba(g, ox, o.y, ancho * 0.6, 78, o.color);
      else if (o.tipo === 'cono') emoji(g, '🚧', ox, o.y, 34);
      else if (o.tipo === 'bache') { g.fillStyle = '#2a2e32'; g.beginPath(); g.ellipse(ox, o.y, 22, 12, 0, 0, Math.PI * 2); g.fill(); }
      else { g.fillStyle = 'rgba(90,176,232,.75)'; g.beginPath(); g.ellipse(ox, o.y, 26, 14, 0, 0, Math.PI * 2); g.fill(); }
    }
    cocheArriba(g, x, yo, ancho * 0.62, 80, flash > 0 && Math.floor(flash * 20) % 2 ? '#fff' : '#e58f9e', true);
    const pct = Math.min(1, dist / META);
    caja(g, 20, 34, W - 40, 12, 6, 'rgba(255,255,255,.85)');
    caja(g, 22, 36, (W - 44) * pct, 8, 4, '#6cc08a');
    emoji(g, '🚗', 22 + (W - 44) * pct, 40, 16);
    emoji(g, '🏥', W - 20, 40, 20);
    marcador(j, `🏥 ${Math.round(pct * 100)}% · ⏱️ ${Math.round(t)} s${choques ? ` · 💥 ${choques}` : ''}`);
    if (dist >= META) return terminar(true);
    L.efectos(dt);
  });
  cronometro(j, 75, () => terminar(false));
}

function cruzar(j, s) {
  j.info('Lleva a Don Ramón al mercado: cruza la avenida sin que le pille nada. ¡3 viajes!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const C = 7, F = 10, pad = 110, top = 30;
  const cw = W / C, ch = (H - pad - top) / F;
  const carriles = [];
  for (let f = 1; f < F - 1; f++) {
    if (f === 5) continue;
    const dir = f % 2 ? 1 : -1;
    const v = (1.4 + Math.random() * 1.6 + (f > 5 ? 0.6 : 0)) * dir;
    const lista = [];
    let pos = Math.random() * 2;
    while (pos < C + 2) { const largo = Math.random() < 0.3 ? 2 : 1; lista.push({ x: pos, largo, color: elegir(['#5a9fd6', '#e05050', '#6cc08a', '#f2d06b', '#b39ddb']), bici: largo === 1 && Math.random() < 0.3 }); pos += largo + 1.6 + Math.random() * 2.2; }
    carriles.push({ f, v, lista, ancho: pos });
  }
  let jx = 3, jy = F - 1, viajes = 0, golpes = 0, aturdido = 0, tt = 0, salto = 0, botT = 0;
  marcador(j, '🛒 0 de 3 viajes');
  const mover = d => {
    if (aturdido > 0 || j._fin) return;
    const [dx, dy] = DIRS[d];
    jx = lim(jx + dx, 0, C - 1); jy = lim(jy + dy, 0, F - 1);
    salto = 0.12;
    s.sonido.tic && s.sonido.tic();
    if (jy === 0) { viajes++; s.sonido.arreglo(); L.chispa((jx + 0.5) * cw, top + ch / 2, '🛒', 5); marcador(j, `🛒 ${viajes} de 3 viajes${golpes ? ` · 😵 ${golpes}` : ''}`); jy = F - 1; jx = 3; if (viajes >= 3) terminar(); }
  };
  const ctl = controles(L, pad, mover);
  L.abajo = p => ctl.abajo(p);
  L.arriba = p => ctl.arriba(p);
  const ocupa = (f, x0, t) => { const cr = carriles.find(c => c.f === f); if (!cr) return false; return cr.lista.some(v => { let vx = v.x + cr.v * t; return jx + 0.85 > vx && jx + 0.15 < vx + v.largo; }); };
  j.bot = dt => {
    botT += dt; if (botT < 0.2 || aturdido > 0) return; botT = 0;
    const seguro = (f, ts) => ts.every(q => !ocupa(f, jx, q));
    if (seguro(jy - 1, [0, 0.2, 0.45])) mover('arriba');
    else if (!seguro(jy, [0, 0.2, 0.35])) { if (jy < F - 1 && seguro(jy + 1, [0, 0.2, 0.45])) mover('abajo'); }
  };
  const terminar = () => fin(j, parar, viajes >= 3 ? (golpes ? `Mercado hecho, con ${golpes} sustos` : '¡Ni un susto! Don Ramón está encantado') : `Solo ${viajes} viajes…`, viajes / 3 - golpes * 0.07);
  const parar = bucle(j, dt => {
    tt += dt;
    aturdido = Math.max(0, aturdido - dt);
    salto = Math.max(0, salto - dt);
    g.fillStyle = '#4a4f55';
    g.fillRect(0, 0, W, H);
    caja(g, 0, top, W, ch, 0, '#f3e6d6');
    for (let k = 0; k < C; k++) { caja(g, k * cw + 2, top + 2, cw - 4, ch * 0.35, 3, k % 2 ? '#e0533f' : '#fff'); emoji(g, ['🍎', '🥖', '🐟', '🧀', '🌷', '🥕', '🍇'][k], (k + 0.5) * cw, top + ch * 0.65, ch * 0.5); }
    caja(g, 0, top + 5 * ch, W, ch, 0, '#d8d0c0');
    caja(g, 0, top + (F - 1) * ch, W, ch, 0, '#d8d0c0');
    g.fillStyle = '#e8e0d0';
    for (let x = 0; x < W; x += 24) { g.fillRect(x, top + 5 * ch + 2, 1, ch - 4); g.fillRect(x, top + (F - 1) * ch + 2, 1, ch - 4); }
    g.fillStyle = 'rgba(255,255,255,.6)';
    for (let f = 1; f < F - 1; f++) if (f !== 5 && f !== 4) for (let x = 6; x < W; x += 30) g.fillRect(x, top + (f + 1) * ch - 1, 14, 2);
    emoji(g, '🚦', W - 14, top + 5.5 * ch, ch * 0.7);
    for (const cr of carriles) for (const v of cr.lista) {
      v.x += cr.v * dt;
      if (cr.v > 0 && v.x > C + 1) v.x -= cr.ancho;
      if (cr.v < 0 && v.x + v.largo < -1) v.x += cr.ancho;
      const vx = v.x * cw, vy = top + cr.f * ch;
      if (v.bici) emoji(g, '🚴', vx + cw / 2, vy + ch / 2, ch * 0.8);
      else {
        caja(g, vx + 4, vy + 6, v.largo * cw - 8, ch - 12, 8, v.color);
        caja(g, vx + (cr.v > 0 ? v.largo * cw - cw * 0.5 : cw * 0.18), vy + 10, cw * 0.3, ch - 20, 4, '#cfe8f2');
        g.fillStyle = '#1c1c1c';
        g.fillRect(vx + 10, vy + 3, 10, 4); g.fillRect(vx + v.largo * cw - 20, vy + 3, 10, 4); g.fillRect(vx + 10, vy + ch - 7, 10, 4); g.fillRect(vx + v.largo * cw - 20, vy + ch - 7, 10, 4);
      }
      if (aturdido <= 0 && cr.f === jy && jx + 0.8 > v.x && jx + 0.2 < v.x + v.largo) { golpes++; aturdido = 0.8; s.sonido.error(); L.flotar((jx + 0.5) * cw, top + jy * ch, '¡Pitaaa!', '#d9534f'); jy = F - 1; jx = 3; marcador(j, `🛒 ${viajes} de 3 viajes · 😵 ${golpes}`); }
    }
    emoji(g, aturdido > 0 ? '😵' : '👴', (jx + 0.5) * cw, top + (jy + 0.5) * ch - (salto ? 6 : 0), ch * 0.85);
    ctl.pintar(dt);
    L.efectos(dt);
  });
  cronometro(j, 50, terminar);
}

function pasear(j, s) {
  j.info('Pasea a Toby: desliza o usa las flechas para que coja los huesos. ¡Sin enredarse ni chocar!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const pad = 110, top = 30, C = 12, F = 14;
  const cw = W / C, ch = (H - pad - top) / F;
  const arboles = new Set();
  while (arboles.size < 7) { const x = azar(C), y = azar(F); if (y > 4 && y < 10 && x > 1) continue; arboles.add(`${x},${y}`); }
  let cuerpo = [[5, 7], [4, 7], [3, 7]], dir = [1, 0], sigDir = [1, 0], hueso = null, comidos = 0, paso = 0, vivo = true, empezado = false, tt = 0;
  const libre = (x, y) => x >= 0 && y >= 0 && x < C && y < F && !arboles.has(`${x},${y}`) && !cuerpo.some(([a, b]) => a === x && b === y);
  const ponerHueso = () => { for (let k = 0; k < 200; k++) { const x = azar(C), y = azar(F); if (libre(x, y)) { hueso = [x, y]; return; } } };
  ponerHueso();
  marcador(j, '🦴 0 huesos');
  const girar = d => { empezado = true; const nd = DIRS[d]; if (nd[0] === -dir[0] && nd[1] === -dir[1]) return; sigDir = nd; };
  const ctl = controles(L, pad, girar);
  L.abajo = p => { if (!ctl.abajo(p)) empezado = true; };
  L.arriba = p => ctl.arriba(p);
  j.bot = () => {
    empezado = true;
    const [hx, hy] = cuerpo[0];
    const prev = new Map(), cola2 = [[hx, hy]];
    prev.set(`${hx},${hy}`, null);
    let fin2 = null;
    while (cola2.length) {
      const [x, y] = cola2.shift();
      if (hueso && x === hueso[0] && y === hueso[1]) { fin2 = [x, y]; break; }
      for (const d of Object.values(DIRS)) { const nx = x + d[0], ny = y + d[1], k = `${nx},${ny}`; if (!prev.has(k) && libre(nx, ny)) { prev.set(k, [x, y]); cola2.push([nx, ny]); } }
    }
    let paso1 = null;
    if (fin2) { let c = fin2; while (prev.get(`${c[0]},${c[1]}`) && (prev.get(`${c[0]},${c[1]}`)[0] !== hx || prev.get(`${c[0]},${c[1]}`)[1] !== hy)) c = prev.get(`${c[0]},${c[1]}`); paso1 = c; }
    const op = paso1 ? [[paso1[0] - hx, paso1[1] - hy]] : Object.values(DIRS).filter(d => libre(hx + d[0], hy + d[1]));
    if (op.length) { const d = op[0]; if (!(d[0] === -dir[0] && d[1] === -dir[1])) sigDir = d; }
  };
  const terminar = choque => fin(j, parar, choque ? `¡Toby se ha enredado! ${comidos} huesos` : `¡Paseo completo! ${comidos} huesos`, comidos / 14 - (choque ? 0.1 : 0));
  const parar = bucle(j, dt => {
    tt += dt;
    if (empezado && vivo) paso += dt;
    const intervalo = Math.max(0.11, 0.2 - comidos * 0.007);
    if (vivo && paso >= intervalo) {
      paso = 0;
      dir = sigDir;
      const [hx, hy] = cuerpo[0], nx = hx + dir[0], ny = hy + dir[1];
      if (!libre(nx, ny)) { vivo = false; s.sonido.error(); setTimeout(() => terminar(true), 600); }
      else {
        cuerpo.unshift([nx, ny]);
        if (hueso && nx === hueso[0] && ny === hueso[1]) { comidos++; s.sonido.pop && s.sonido.pop(); L.chispa((nx + 0.5) * cw, top + (ny + 0.5) * ch, '🦴', 4); marcador(j, `🦴 ${comidos} huesos`); ponerHueso(); }
        else cuerpo.pop();
      }
    }
    g.fillStyle = '#8fd06a';
    g.fillRect(0, 0, W, H);
    for (let f = 0; f < F; f++) for (let c = 0; c < C; c++) if ((f + c) % 2) { g.fillStyle = '#86c862'; g.fillRect(c * cw, top + f * ch, cw, ch); }
    g.strokeStyle = '#e8d8b0';
    g.lineWidth = ch * 0.6;
    g.beginPath(); g.moveTo(0, top + ch * 7.5); g.bezierCurveTo(W * 0.3, top + ch * 3, W * 0.7, top + ch * 12, W, top + ch * 6); g.stroke();
    for (const a of arboles) { const [x, y] = a.split(',').map(Number); g.fillStyle = 'rgba(0,0,0,.15)'; g.beginPath(); g.ellipse((x + 0.5) * cw, top + (y + 0.85) * ch, cw * 0.45, ch * 0.2, 0, 0, Math.PI * 2); g.fill(); emoji(g, '🌳', (x + 0.5) * cw, top + (y + 0.45) * ch, ch * 1.1); }
    if (hueso) emoji(g, '🦴', (hueso[0] + 0.5) * cw, top + (hueso[1] + 0.5) * ch + Math.sin(tt * 5) * 2, ch * 0.8);
    g.strokeStyle = '#d93a2f';
    g.lineWidth = 3;
    g.beginPath();
    cuerpo.forEach(([x, y], i) => { const X = (x + 0.5) * cw, Y = top + (y + 0.5) * ch; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); });
    g.stroke();
    const cola2 = cuerpo[cuerpo.length - 1];
    emoji(g, '🧍', (cola2[0] + 0.5) * cw, top + (cola2[1] + 0.4) * ch, ch * 1.1);
    const [hx, hy] = cuerpo[0];
    g.save(); g.translate((hx + 0.5) * cw, top + (hy + 0.5) * ch); if (dir[0] > 0) g.scale(-1, 1);
    emoji(g, vivo ? '🐕' : '😵', 0, 0, ch * 1.1);
    g.restore();
    if (!empezado) L.bocadillo(W / 2, top + ch * 4, 'Desliza o usa las flechas para empezar', W - 40);
    ctl.pintar(dt);
    L.efectos(dt);
  });
  cronometro(j, 60, () => terminar(false));
}

const NIVELES_S = [
  ['#######', '#     #', '# .$@ #', '#     #', '#######'],
  ['#######', '#.   .#', '# $ $ #', '#  @  #', '#######'],
  ['########', '#      #', '# $ $ $#', '#  @   #', '#. .  .#', '########'],
  ['########', '#      #', '# $##$ #', '#.    .#', '#  @   #', '########']
];

function resolverSoko(mapa, jug, metas) {
  const cajas0 = [];
  mapa.forEach((f, y) => f.forEach((c, x) => { if (c === '$') cajas0.push([x, y]); }));
  const pared = (x, y) => mapa[y][x] === '#';
  const clave = (p, cs) => p.join(',') + '|' + cs.map(c => c.join(',')).sort().join(';');
  const ini = { p: jug, cs: cajas0, ruta: [] };
  const vistos = new Set([clave(jug, cajas0)]);
  const cola2 = [ini];
  const metaS = new Set(metas.map(m => m.join(',')));
  while (cola2.length) {
    const e = cola2.shift();
    if (e.cs.every(c => metaS.has(c.join(',')))) return e.ruta;
    if (e.ruta.length > 60) continue;
    for (const [d, [dx, dy]] of Object.entries(DIRS)) {
      const nx = e.p[0] + dx, ny = e.p[1] + dy;
      if (pared(nx, ny)) continue;
      const ci = e.cs.findIndex(c => c[0] === nx && c[1] === ny);
      let cs = e.cs;
      if (ci >= 0) {
        const bx = nx + dx, by = ny + dy;
        if (pared(bx, by) || e.cs.some(c => c[0] === bx && c[1] === by)) continue;
        cs = e.cs.map((c, i) => i === ci ? [bx, by] : c);
      }
      const k = clave([nx, ny], cs);
      if (vistos.has(k)) continue;
      vistos.add(k);
      cola2.push({ p: [nx, ny], cs, ruta: [...e.ruta, d] });
    }
  }
  return [];
}

function almacen(j, s) {
  j.info('Empuja las cajas 📦 hasta las marcas verdes. Si te atascas, deshaz o reinicia');
  const L = lienzo(j);
  const { g, W, H } = L;
  const pad = 120;
  let nivel = 0, mapa, jug, metas, historial = [], movs = 0, tt = 0, plan = [], botT = 0, pausa = 0, mira = 1;
  const bDes = { x: 10, y: H - pad + 10, w: 90, h: 36, texto: '↩ Deshacer', fuente: 12 };
  const bRei = { x: W - 100, y: H - pad + 10, w: 90, h: 36, texto: '🔄 Reiniciar', fuente: 12 };
  const cargar = () => {
    mapa = NIVELES_S[nivel].map(f => f.split(''));
    metas = [];
    historial = [];
    mapa.forEach((f, y) => f.forEach((ch, x) => { if (ch === '@') { jug = [x, y]; f[x] = ' '; } if (NIVELES_S[nivel][y][x] === '.') { metas.push([x, y]); f[x] = ' '; } }));
    plan = [];
    marcar();
  };
  const marcar = () => marcador(j, `📦 Almacén ${Math.min(nivel + 1, NIVELES_S.length)} de ${NIVELES_S.length} · ${movs} movimientos`);
  const esMeta = (x, y) => metas.some(m => m[0] === x && m[1] === y);
  const resuelto = () => mapa.every((f, y) => f.every((ch, x) => ch !== '$' || esMeta(x, y)));
  const mover = d => {
    if (pausa > 0 || j._fin) return;
    const [dx, dy] = DIRS[d];
    if (dx) mira = dx;
    const [x, y] = jug, nx = x + dx, ny = y + dy;
    if (mapa[ny][nx] === '#') return;
    if (mapa[ny][nx] === '$') {
      if (mapa[ny + dy][nx + dx] === '#' || mapa[ny + dy][nx + dx] === '$') { s.sonido.error(); return; }
      historial.push({ jug: [...jug], mapa: mapa.map(f => [...f]) });
      mapa[ny][nx] = ' '; mapa[ny + dy][nx + dx] = '$';
      s.sonido.chasquido && s.sonido.chasquido();
      if (esMeta(nx + dx, ny + dy)) s.sonido.tono && s.sonido.tono(880, 0, 0.1, { tipo: 'triangle', volumen: 0.06 });
    } else historial.push({ jug: [...jug], mapa: mapa.map(f => [...f]) });
    jug = [nx, ny];
    movs++;
    marcar();
    if (resuelto()) { s.sonido.arreglo(); L.chispa(W / 2, H * 0.35, '✨', 8); nivel++; pausa = 0.7; }
  };
  const ctl = controles(L, pad - 50, mover);
  L.abajo = p => {
    if (L.dentro(p, bDes)) { const h = historial.pop(); if (h) { jug = h.jug; mapa = h.mapa; movs++; marcar(); } return; }
    if (L.dentro(p, bRei)) { cargar(); return; }
    ctl.abajo(p);
  };
  L.arriba = p => ctl.arriba(p);
  j.bot = dt => { botT += dt; if (botT < 0.22 || pausa > 0) return; botT = 0; if (!plan.length) plan = resolverSoko(mapa, jug, metas); const d = plan.shift(); if (d) mover(d); };
  cargar();
  const terminar = () => fin(j, parar, nivel >= NIVELES_S.length ? `¡Almacén ordenado en ${movs} movimientos!` : `Ordenados ${nivel} de ${NIVELES_S.length} almacenes`, nivel / NIVELES_S.length);
  const parar = bucle(j, dt => {
    tt += dt;
    if (pausa > 0) { pausa -= dt; if (pausa <= 0) { if (nivel >= NIVELES_S.length) return terminar(); cargar(); } }
    g.fillStyle = '#5a4a3a';
    g.fillRect(0, 0, W, H);
    const filas = mapa.length, cols = mapa[0].length;
    const c = Math.min((W - 20) / cols, (H - pad - 60) / filas);
    const ox = (W - c * cols) / 2, oy = 40 + (H - pad - 50 - c * filas) / 2;
    mapa.forEach((f, y) => f.forEach((ch, x) => {
      const X = ox + x * c, Y = oy + y * c;
      if (ch === '#') { caja(g, X, Y, c, c, 0, '#8a5a3a'); g.fillStyle = '#7a4a2a'; g.fillRect(X, Y + c / 2 - 1, c, 2); g.fillRect(X + c / 2 - 1, Y, 2, c / 2); g.fillRect(X + c / 4, Y + c / 2, 2, c / 2); return; }
      caja(g, X, Y, c, c, 0, (x + y) % 2 ? '#d8c8a8' : '#cfbf9e');
      if (esMeta(x, y)) { g.strokeStyle = '#3a8f5a'; g.lineWidth = 3; g.setLineDash([5, 4]); g.strokeRect(X + 6, Y + 6, c - 12, c - 12); g.setLineDash([]); }
      if (ch === '$') {
        const ok = esMeta(x, y);
        caja(g, X + 4, Y + 4, c - 8, c - 8, 4, ok ? '#7cc860' : '#c9965a');
        g.strokeStyle = ok ? '#4e9d3b' : '#8a5a2c';
        g.lineWidth = 3;
        g.strokeRect(X + 8, Y + 8, c - 16, c - 16);
        g.beginPath(); g.moveTo(X + 8, Y + 8); g.lineTo(X + c - 8, Y + c - 8); g.moveTo(X + c - 8, Y + 8); g.lineTo(X + 8, Y + c - 8); g.stroke();
      }
    }));
    g.save(); g.translate(ox + (jug[0] + 0.5) * c, oy + (jug[1] + 0.5) * c); if (mira > 0) g.scale(-1, 1);
    emoji(g, '🧑‍🔧', 0, 0, c * 0.8);
    g.restore();
    ctl.pintar(dt);
    L.boton(bDes);
    L.boton(bRei);
    L.efectos(dt);
  });
  cronometro(j, 110, terminar);
}

function cometa(j, s) {
  j.info('Toca para que la cometa suba. Pásala por los huecos entre los árboles y los cables');
  const L = lienzo(j);
  const { g, W, H } = L;
  const x = W * 0.28, suelo = H - 30;
  let y = H / 2, vy = 0, vidas = 3, puntos = 0, inmune = 1, tubos = [], sig = 0.8, t = 0, empezado = false, cola2 = [];
  const marcar = () => marcador(j, `🪁 ${puntos} huecos · ${'❤️'.repeat(Math.max(0, vidas))}`);
  marcar();
  const subir = () => { empezado = true; vy = -330; s.sonido.tono && s.sonido.tono(700, 0, 0.06, { hasta: 900, volumen: 0.03 }); };
  L.abajo = subir;
  j.bot = () => { if (!empezado) return subir(); const tb = tubos.find(q => q.x > x - 30); const meta = tb ? tb.centro + 12 : H / 2; if (y > meta && vy > -60) subir(); };
  const terminar = () => fin(j, parar, vidas > 0 ? `¡${puntos} huecos! La cometa sigue volando` : `Se enredó en un árbol… ${puntos} huecos`, Math.min(1, puntos / 16) * (vidas > 0 ? 1 : 0.8));
  const perder = () => { if (vidas <= 0) return; vidas--; inmune = 1.4; s.sonido.error(); marcar(); if (vidas <= 0) terminar(); };
  const parar = bucle(j, dt => {
    if (!empezado) dt = 0;
    t += dt;
    vy += 900 * dt;
    y += vy * dt;
    inmune = Math.max(0, inmune - dt);
    sig -= dt;
    const hueco = Math.max(120, 190 - t * 2.2);
    if (sig <= 0) { sig = Math.max(1.05, 1.6 - t * 0.012); tubos.push({ x: W + 30, centro: 70 + hueco / 2 + Math.random() * (H - 140 - hueco), hueco, contado: false, pajaro: Math.random() < 0.5 }); }
    const v = 150 + t * 2;
    for (const tb of [...tubos]) {
      tb.x -= v * dt;
      if (!tb.contado && tb.x < x - 24) { tb.contado = true; puntos++; s.sonido.pop && s.sonido.pop(); marcar(); }
      if (tb.x < -60) tubos.splice(tubos.indexOf(tb), 1);
      if (inmune <= 0 && Math.abs(tb.x - x) < 34 && (y < tb.centro - tb.hueco / 2 + 12 || y > tb.centro + tb.hueco / 2 - 12)) { perder(); if (j._fin) return; }
    }
    if (y > suelo - 10 || y < 10) { if (inmune <= 0) { perder(); if (j._fin) return; } y = lim(y, 10, suelo - 10); vy = -150; }
    cola2.unshift([x, y]); if (cola2.length > 14) cola2.pop();
    const cielo = g.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, '#8fd0f0'); cielo.addColorStop(1, '#e8f6ff');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.8)';
    for (let i = 0; i < 3; i++) { const cx = ((i * 160 - t * 20) % (W + 160) + W + 160) % (W + 160) - 80, cy = 60 + i * 50; g.beginPath(); g.arc(cx, cy, 16, 0, Math.PI * 2); g.arc(cx + 20, cy - 8, 20, 0, Math.PI * 2); g.arc(cx + 40, cy, 15, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#9fd07a';
    g.beginPath(); g.moveTo(0, suelo); for (let k = 0; k <= W; k += 20) g.lineTo(k, suelo - 20 - Math.sin((k + t * 30) * 0.02) * 12); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    for (const tb of tubos) {
      const arriba = tb.centro - tb.hueco / 2, abajo = tb.centro + tb.hueco / 2;
      g.strokeStyle = '#3a3a3a'; g.lineWidth = 2;
      for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(tb.x - 30, arriba - 8 - k * 14); g.quadraticCurveTo(tb.x, arriba - k * 14, tb.x + 30, arriba - 8 - k * 14); g.stroke(); }
      caja(g, tb.x - 4, 0, 8, arriba - 6, 2, '#6b4a2a');
      caja(g, tb.x - 20, arriba - 10, 40, 8, 3, '#8a6440');
      if (tb.pajaro) emoji(g, '🐦', tb.x + 12, arriba - 18, 20);
      caja(g, tb.x - 8, abajo + 30, 16, suelo - abajo - 20, 3, '#7a5028');
      g.fillStyle = '#4e9d3b';
      g.beginPath(); g.arc(tb.x, abajo + 26, 30, 0, Math.PI * 2); g.arc(tb.x - 20, abajo + 46, 22, 0, Math.PI * 2); g.arc(tb.x + 20, abajo + 46, 22, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = '#fff'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 50, y + 80, 20, suelo); g.stroke();
    g.strokeStyle = '#e0533f'; g.lineWidth = 3;
    g.beginPath(); cola2.forEach(([cx, cy], i) => { const X = cx - i * 7, Y = cy + 20 + Math.sin(t * 10 + i) * 4; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.stroke();
    if (!(inmune > 0 && Math.floor(inmune * 10) % 2)) emoji(g, '🪁', x, y, 40, vy * 0.0006);
    if (!empezado) L.bocadillo(W / 2, H / 2, 'Toca para empezar', 200);
    L.efectos(dt);
  });
  cronometro(j, 45, terminar);
}

const DIF_PARES = [['🛋️', '🪑'], ['🪴', '🌵'], ['🖼️', '🪞'], ['🕰️', '⏰'], ['📚', '📕'], ['🧸', '🐻'], ['☕', '🍵'], ['🕯️', '💡'], ['🧶', '🧵'], ['🎀', '👑'], ['📻', '📺'], ['🍎', '🍐'], ['🐱', '🐶'], ['🌷', '🌹'], ['⚽', '🏀'], ['🎸', '🎻'], ['🍩', '🍪'], ['🦆', '🐤']];

function diferencias(j, s) {
  j.info('Toca en el dibujo de abajo las 5 cosas que han cambiado');
  const L = lienzo(j);
  const { g, W, H } = L;
  const mh = (H - 50) / 2 - 6;
  const A = { x: 8, y: 36, w: W - 16, h: mh }, B = { x: 8, y: 36 + mh + 12, w: W - 16, h: mh };
  let ronda = 0, cosas = [], vistas = new Set(), fallos = 0, encontradas = 0, marcas = [], tt = 0, pausa = 0, botT = 0;
  const nueva = () => {
    vistas = new Set(); marcas = [];
    const pares = [...DIF_PARES].sort(() => Math.random() - 0.5).slice(0, 13);
    const difs = new Set(); while (difs.size < 5) difs.add(azar(pares.length));
    cosas = pares.map((p, i) => {
      const fila = i % 3;
      return { a: p[0], b: difs.has(i) ? (Math.random() < 0.2 ? '' : p[1]) : p[0], dif: difs.has(i), x: 0.08 + Math.random() * 0.84, y: [0.3, 0.6, 0.88][fila], t: 0.11 + Math.random() * 0.04 };
    });
    marcador(j, `🔎 Lámina ${ronda + 1} de 2 · 0/5`);
  };
  nueva();
  const pinta = (R, abajo) => {
    caja(g, R.x, R.y, R.w, R.h, 10, '#f6ead6');
    g.save(); g.beginPath(); g.roundRect(R.x, R.y, R.w, R.h, 10); g.clip();
    g.fillStyle = '#e8d4b4'; g.fillRect(R.x, R.y, R.w, R.h * 0.65);
    g.fillStyle = '#c9965a'; g.fillRect(R.x, R.y + R.h * 0.65, R.w, R.h * 0.35);
    caja(g, R.x + R.w * 0.62, R.y + R.h * 0.08, R.w * 0.3, R.h * 0.3, 4, '#bfe2f2');
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(R.x + R.w * 0.62, R.y + R.h * 0.08, R.w * 0.3, R.h * 0.3);
    for (const f of [0.38, 0.68]) caja(g, R.x + 6, R.y + R.h * f, R.w * 0.55, 6, 2, '#8a5a2c');
    for (const c of cosas) { const e = abajo ? c.b : c.a; if (e) emoji(g, e, R.x + c.x * R.w, R.y + c.y * R.h - 10, R.h * c.t + 8); }
    g.restore();
    g.strokeStyle = '#8a6a4a'; g.lineWidth = 2; g.beginPath(); g.roundRect(R.x, R.y, R.w, R.h, 10); g.stroke();
  };
  const tocar = p => {
    if (pausa > 0 || j._fin || !L.dentro(p, B)) return;
    let mejor = null, d = 30;
    cosas.forEach((c, i) => { const dd = Math.hypot(B.x + c.x * B.w - p.x, B.y + c.y * B.h - 10 - p.y); if (dd < d) { d = dd; mejor = i; } });
    if (mejor !== null && cosas[mejor].dif && !vistas.has(mejor)) {
      vistas.add(mejor); encontradas++;
      s.sonido.arreglo();
      marcador(j, `🔎 Lámina ${ronda + 1} de 2 · ${vistas.size}/5`);
      if (vistas.size === 5) { ronda++; pausa = 0.9; }
    } else { fallos++; s.sonido.error(); marcas.push({ x: p.x, y: p.y, t: 0.6 }); }
  };
  L.abajo = tocar;
  j.bot = dt => { botT += dt; if (botT < 0.9) return; botT = 0; const i = cosas.findIndex((c, k) => c.dif && !vistas.has(k)); if (i >= 0) tocar({ x: B.x + cosas[i].x * B.w, y: B.y + cosas[i].y * B.h - 10 }); };
  const terminar = () => fin(j, parar, ronda >= 2 ? (fallos ? `¡Todas encontradas! (${fallos} fallos)` : '¡Ojo de lince!') : `${encontradas} diferencias encontradas`, encontradas / 10 - fallos * 0.04);
  const parar = bucle(j, dt => {
    tt += dt;
    if (pausa > 0) { pausa -= dt; if (pausa <= 0) { if (ronda >= 2) return terminar(); nueva(); } }
    g.fillStyle = '#5a4030';
    g.fillRect(0, 0, W, H);
    pinta(A, false);
    pinta(B, true);
    for (const i of vistas) { const c = cosas[i]; for (const R of [A, B]) { g.strokeStyle = '#3a8f5a'; g.lineWidth = 3; g.beginPath(); g.arc(R.x + c.x * R.w, R.y + c.y * R.h - 10, 22, 0, Math.PI * 2); g.stroke(); } }
    for (const m of [...marcas]) { m.t -= dt; g.strokeStyle = `rgba(217,58,47,${m.t * 1.6})`; g.lineWidth = 4; g.beginPath(); g.moveTo(m.x - 10, m.y - 10); g.lineTo(m.x + 10, m.y + 10); g.moveTo(m.x + 10, m.y - 10); g.lineTo(m.x - 10, m.y + 10); g.stroke(); if (m.t <= 0) marcas.splice(marcas.indexOf(m), 1); }
    texto(g, 'Original', A.x + 40, A.y + 12, 10, '#7a6a5a');
    texto(g, '¿Qué ha cambiado?', B.x + 64, B.y + 12, 10, '#d93a2f');
    L.efectos(dt);
  });
  cronometro(j, 60, terminar);
}


const PALOS_C = ['♠', '♥', '♦', '♣'];
const VALORES_C = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function cartaDibujo(g, x, y, w, h, c, dorso = false, k = 1) {
  g.save();
  g.translate(x, y);
  g.scale(k, 1);
  caja(g, -w / 2 + 3, -h / 2 + 4, w, h, 10, 'rgba(0,0,0,.3)');
  if (dorso) {
    caja(g, -w / 2, -h / 2, w, h, 10, '#c94a3a');
    caja(g, -w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 7, '#e0533f');
    g.save(); g.beginPath(); g.roundRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 7); g.clip();
    g.strokeStyle = 'rgba(255,255,255,.35)';
    g.lineWidth = 2;
    for (let i = -12; i < 8; i++) { g.beginPath(); g.moveTo(-w / 2 + 6 + i * 12, -h / 2 + 6); g.lineTo(-w / 2 + 6 + i * 12 + h, h / 2 - 6); g.stroke(); }
    g.restore();
  } else {
    caja(g, -w / 2, -h / 2, w, h, 10, '#fffdf6');
    const roja = c.p === '♥' || c.p === '♦';
    const col = roja ? '#d33b3b' : '#1c1c1c';
    texto(g, c.v, -w / 2 + 14, -h / 2 + 18, 18, col, 900);
    texto(g, c.p, -w / 2 + 14, -h / 2 + 36, 16, col, 900);
    texto(g, c.p, 0, 4, h * 0.42, col, 900);
    g.save(); g.rotate(Math.PI); texto(g, c.v, -w / 2 + 14, -h / 2 + 18, 18, col, 900); g.restore();
  }
  g.restore();
}

function cartas(j, s) {
  j.info('¿La siguiente carta será mayor o menor? Si sale igual, cuenta como acierto. ¡Don Ramón se pica!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const BIEN = ['¡Eso es!', '¡Tenéis buen ojo!', '¡Ja! Me vais a dejar sin pensión', '¡Olé!'];
  const MAL = ['¡Ja, ja! Os pillé', 'La suerte es así…', 'Eso os pasa por jóvenes'];
  const nuevaBaraja = () => PALOS_C.flatMap(p => VALORES_C.map((v, i) => ({ p, v, n: i + 1 }))).sort(() => Math.random() - 0.5);
  let baraja = nuevaBaraja(), actual = baraja.pop(), sig = null, giro = 0, aciertos = 0, racha = 0, mejor = 0, ronda = 0, dice = 'Vamos a ver qué sabéis hacer…', fondoC = 0, tt = 0, botT = 0;
  const RONDAS = 12;
  const marcar = () => marcador(j, `🃏 ${ronda}/${RONDAS} · ✅ ${aciertos} · 🔥 ${racha}`);
  marcar();
  const bMa = { x: 16, y: H - 76, w: W / 2 - 22, h: 60, texto: '⬆️ Mayor', fuente: 18, color: '#cfe8c4' };
  const bMe = { x: W / 2 + 6, y: H - 76, w: W / 2 - 22, h: 60, texto: '⬇️ Menor', fuente: 18, color: '#f8d0d8' };
  const apostar = a => {
    if (sig || j._fin) return;
    sig = baraja.pop();
    giro = 0.01;
    const ok = sig.n === actual.n || (a === 'mayor' ? sig.n > actual.n : sig.n < actual.n);
    sig.ok = ok;
    ronda++;
    s.sonido.chasquido && s.sonido.chasquido();
  };
  L.abajo = p => { if (L.dentro(p, bMa)) apostar('mayor'); else if (L.dentro(p, bMe)) apostar('menor'); };
  j.bot = dt => { botT += dt; if (botT > 1 && !sig) { botT = 0; apostar(actual.n <= 7 ? 'mayor' : 'menor'); } };
  const cy = H * 0.5, cw = Math.min(110, W * 0.3), chh = cw * 1.45;
  const parar = bucle(j, dt => {
    tt += dt;
    fondoC = Math.max(0, fondoC - dt);
    if (sig) {
      giro += dt * 2.4;
      if (giro > 1 && !sig.hecho) {
        sig.hecho = true;
        if (sig.ok) { aciertos++; racha++; mejor = Math.max(mejor, racha); dice = elegir(BIEN); s.sonido.tono && s.sonido.tono(600 + racha * 70, 0, 0.1, { tipo: 'triangle', volumen: 0.06 }); L.chispa(W / 2 + cw * 0.7, cy, '✨', 5); fondoC = 0.4; }
        else { racha = 0; dice = elegir(MAL); s.sonido.error(); fondoC = -0.4; }
        marcar();
      }
      if (giro > 1.8) {
        actual = sig; sig = null;
        if (baraja.length < 2) baraja = nuevaBaraja();
        if (ronda >= RONDAS) return fin(j, parar, aciertos >= 10 ? `¡${aciertos} de ${RONDAS}! Don Ramón pide la revancha` : aciertos >= 8 ? `${aciertos} de ${RONDAS}. «No está mal, chavales»` : `${aciertos} de ${RONDAS}. Don Ramón se ríe por lo bajo`, (aciertos - 6) / 5 + mejor * 0.03);
      }
    }
    const fe = g.createRadialGradient(W / 2, cy, 20, W / 2, cy, W);
    fe.addColorStop(0, '#2fa05a'); fe.addColorStop(1, '#1a5e34');
    g.fillStyle = fe;
    g.fillRect(0, 0, W, H);
    if (fondoC) { g.fillStyle = fondoC > 0 ? `rgba(108,192,138,${fondoC})` : `rgba(224,83,63,${-fondoC})`; g.fillRect(0, 0, W, H); }
    emoji(g, '👴', 40, 82, 46);
    caja(g, 74, 56, W - 88, 50, 14, '#fffaf0');
    g.beginPath(); g.moveTo(74, 76); g.lineTo(64, 84); g.lineTo(74, 90); g.fill();
    texto(g, dice, 86, 81, 13, '#4b3426', 800, 'left');
    for (let i = 0; i < 3; i++) cartaDibujo(g, W / 2 - cw * 0.75 - i * 2, cy - i * 2, cw * 0.9, chh * 0.9, null, true);
    cartaDibujo(g, W / 2 + cw * 0.55 - (sig ? Math.min(1, giro) * cw * 0.1 : 0), cy, cw, chh, actual);
    if (sig) {
      const k = Math.min(1, giro);
      const x = W / 2 - cw * 0.75 + (cw * 1.5) * Math.min(1, giro * 1.4);
      const fl = Math.abs(Math.cos(k * Math.PI));
      cartaDibujo(g, x, cy - 10, cw, chh, sig, k < 0.5, Math.max(0.05, fl));
      if (sig.hecho) texto(g, sig.ok ? '✔' : '✘', x, cy - chh * 0.65, 30, sig.ok ? '#cfe8c4' : '#ffb0b0', 900);
    }
    for (let i = 0; i < RONDAS; i++) { g.fillStyle = i < ronda ? '#f2c15b' : 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(W / 2 + (i - (RONDAS - 1) / 2) * 16, cy + chh * 0.72, 5, 0, Math.PI * 2); g.fill(); }
    L.boton(bMa);
    L.boton(bMe);
    L.efectos(dt);
  });
}

const NOTAS_K = [{ e: '🎸', c: '#e0533f', f: 330 }, { e: '🥁', c: '#f2c15b', f: 392 }, { e: '🎹', c: '#6cc08a', f: 440 }, { e: '🎺', c: '#3c7fd0', f: 523 }];

function karaoke(j, s) {
  j.info('Escuchad la canción y repetidla tocando los instrumentos en el mismo orden. ¡Cada vez es más larga!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const META = 9;
  let serie = [], paso = 0, fase = 'escucha', fallos = 0, mejor = 0, tt = 0, luz = [0, 0, 0, 0], esperas = [], publico = 0, cartel = '🎧 Escuchad…', botT = 0;
  const pad = Math.min((W - 48) / 2, (H * 0.42 - 20) / 2);
  const teclas = NOTAS_K.map((n, i) => ({ ...n, x: W / 2 - pad - 8 + (i % 2) * (pad + 16), y: H - 2 * pad - 30 + Math.floor(i / 2) * (pad + 10), w: pad, h: pad }));
  const marcar = () => marcador(j, `🎵 ${serie.length}/${META} notas · ❌ ${fallos}/3`);
  const luego = (fn, ms) => esperas.push(setTimeout(() => { if (!j._fin) fn(); }, ms));
  const encender = (i, ms = 320) => { luz[i] = ms / 1000; s.sonido.tono && s.sonido.tono(NOTAS_K[i].f, 0, ms / 1000, { tipo: 'triangle', volumen: 0.08 }); };
  const reproducir = () => {
    fase = 'escucha'; cartel = '🎧 Escuchad…';
    const ms = Math.max(280, 520 - serie.length * 25);
    serie.forEach((n, k) => luego(() => encender(n, ms * 0.8), 500 + k * ms));
    luego(() => { fase = 'toca'; paso = 0; cartel = '🎤 ¡Vuestro turno!'; }, 500 + serie.length * ms + 100);
  };
  const ronda = () => { serie.push(azar(4)); marcar(); reproducir(); };
  luego(ronda, 400);
  const pulsar = i => {
    if (fase !== 'toca' || j._fin) return;
    encender(i, 250);
    if (i === serie[paso]) {
      paso++;
      if (paso >= serie.length) {
        mejor = serie.length; publico = Math.min(8, publico + 1); fase = 'espera';
        L.chispa(W / 2, H * 0.3, '👏', 4);
        if (serie.length >= META) { luego(() => fin(j, parar, '¡Ovación del público! 🎤✨', 1), 500); return; }
        cartel = '¡Bien! 👏'; luego(ronda, 700);
      }
    } else {
      fallos++; marcar(); s.sonido.error(); fase = 'espera';
      if (fallos >= 3) { luego(() => fin(j, parar, `Llegasteis a ${mejor} notas seguidas`, mejor / META), 500); return; }
      cartel = '¡Desafinado! Otra vez'; luego(reproducir, 900);
    }
  };
  L.abajo = p => { const k = teclas.findIndex(q => L.dentro(p, q)); if (k >= 0) pulsar(k); };
  j.bot = dt => { if (fase !== 'toca') return; botT += dt; if (botT > 0.35) { botT = 0; pulsar(serie[paso]); } };
  const prev = j.alTerminar;
  j.alTerminar = () => { esperas.forEach(clearTimeout); if (prev) prev(); };
  const parar = bucle(j, dt => {
    tt += dt;
    luz = luz.map(v => Math.max(0, v - dt));
    const esc = H - 2 * pad - 50;
    const fondo = g.createLinearGradient(0, 0, 0, esc);
    fondo.addColorStop(0, '#2a1a3a'); fondo.addColorStop(1, '#4a2a5a');
    g.fillStyle = fondo;
    g.fillRect(0, 0, W, H);
    const activa = luz.findIndex(v => v > 0);
    for (let i = 0; i < 3; i++) {
      const col = activa >= 0 ? NOTAS_K[activa].c : 'rgba(255,255,255,.25)';
      g.globalAlpha = activa >= 0 ? 0.35 : 0.12;
      g.fillStyle = col;
      g.beginPath(); g.moveTo(W * (0.2 + i * 0.3), 30); g.lineTo(W * (0.2 + i * 0.3) - 60 + Math.sin(tt + i) * 30, esc); g.lineTo(W * (0.2 + i * 0.3) + 60 + Math.sin(tt + i) * 30, esc); g.fill();
      g.globalAlpha = 1;
    }
    caja(g, 0, esc - 20, W, 30, 0, '#6b3a2a');
    caja(g, 0, esc - 20, W, 6, 0, '#8a5530');
    emoji(g, '🧑‍🎤', W / 2, esc - 60, 64);
    emoji(g, '🎤', W / 2 + 28, esc - 70, 24);
    for (let i = 0; i < publico; i++) emoji(g, ['🙋', '👏', '🧑', '👩', '🕺', '💃', '👨', '👵'][i], 24 + i * (W - 48) / 7, esc + 4 - Math.abs(Math.sin(tt * 5 + i)) * 6, 22);
    caja(g, W / 2 - 110, 40, 220, 34, 17, 'rgba(255,255,255,.92)');
    texto(g, cartel, W / 2, 57, 15, '#4b3426', 900);
    for (let i = 0; i < serie.length; i++) { g.fillStyle = fase === 'toca' && i < paso ? '#6cc08a' : 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(W / 2 + (i - (serie.length - 1) / 2) * 14, 88, 4.5, 0, Math.PI * 2); g.fill(); }
    caja(g, 0, esc + 10, W, H - esc - 10, 0, '#2a1a2a');
    teclas.forEach((t2, i) => {
      const on = luz[i] > 0;
      caja(g, t2.x, t2.y + 4, t2.w, t2.h, 18, 'rgba(0,0,0,.4)');
      caja(g, t2.x, t2.y + (on ? 3 : 0), t2.w, t2.h, 18, on ? '#fff' : t2.c);
      if (on) { g.shadowColor = t2.c; g.shadowBlur = 24; caja(g, t2.x + 6, t2.y + 9, t2.w - 12, t2.h - 12, 14, t2.c); g.shadowBlur = 0; }
      emoji(g, t2.e, t2.x + t2.w / 2, t2.y + t2.h / 2 + (on ? 3 : 0), t2.h * 0.45);
    });
    L.efectos(dt);
  });
}

const COLORES_CA = ['#e57373', '#5a9fd6', '#6cc08a', '#f2c15b', '#a070d8', '#f08c2a', '#ec8fb5', '#7a8a99'];
const DIBUJOS_CA = ['liso', 'rayas', 'lunares', 'rombos'];

function calcetin(g, x, y, k, c, d, sel, rot) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(k, k);
  const forma = () => { g.beginPath(); g.moveTo(-10, -26); g.lineTo(10, -26); g.lineTo(10, 8); g.quadraticCurveTo(10, 22, 24, 22); g.quadraticCurveTo(32, 22, 32, 30); g.quadraticCurveTo(32, 38, 20, 38); g.lineTo(0, 38); g.quadraticCurveTo(-10, 38, -10, 26); g.closePath(); };
  if (sel) { g.shadowColor = '#f2c15b'; g.shadowBlur = 18; }
  forma(); g.fillStyle = c; g.fill();
  g.shadowBlur = 0;
  g.save(); forma(); g.clip();
  g.fillStyle = 'rgba(255,255,255,.75)';
  if (d === 'rayas') for (let yy = -20; yy < 40; yy += 9) g.fillRect(-12, yy, 46, 4);
  if (d === 'lunares') for (let yy = -18; yy < 40; yy += 10) for (let xx = -6; xx < 34; xx += 10) { g.beginPath(); g.arc(xx + (yy % 20 ? 5 : 0), yy, 2.4, 0, Math.PI * 2); g.fill(); }
  if (d === 'rombos') for (let yy = -18; yy < 40; yy += 12) for (let xx = -6; xx < 34; xx += 12) { g.beginPath(); g.moveTo(xx, yy - 4); g.lineTo(xx + 4, yy); g.lineTo(xx, yy + 4); g.lineTo(xx - 4, yy); g.fill(); }
  g.restore();
  g.fillStyle = 'rgba(0,0,0,.15)';
  g.fillRect(-10, -26, 20, 6);
  g.restore();
}

function calcetines(j, s) {
  j.info('Toca un calcetín y luego su pareja (mismo color y mismo dibujo). ¡Ojo, que hay muy parecidos!');
  const L = lienzo(j);
  const { g, W, H } = L;
  const top = 60, C = 4, F = 4;
  const cw = (W - 20) / C, chh = (H - top - 70) / F;
  let socks = [], sel = null, parejas = 0, fallos = 0, tt = 0, doblados = [], botT = 0;
  const llenar = () => {
    const tipos = [];
    for (let i = 0; i < (C * F) / 2; i++) tipos.push([elegir(COLORES_CA), elegir(DIBUJOS_CA)]);
    const lista = [...tipos, ...tipos].sort(() => Math.random() - 0.5);
    socks = lista.map((tp, i) => ({ c: tp[0], d: tp[1], x: 10 + (i % C + 0.5) * cw, y: top + (Math.floor(i / C) + 0.5) * chh, rot: (Math.random() - 0.5) * 0.6, vivo: true, mal: 0 }));
  };
  llenar();
  const marcar = () => marcador(j, `🧦 ${parejas} parejas${fallos ? ` · ❌ ${fallos}` : ''}`);
  marcar();
  const tocar = p => {
    if (j._fin) return;
    const q = socks.find(k => k.vivo && Math.abs(k.x - p.x) < cw / 2 && Math.abs(k.y - p.y) < chh / 2);
    if (!q) return;
    if (!sel) { sel = q; s.sonido.tic && s.sonido.tic(); return; }
    if (sel === q) { sel = null; return; }
    if (sel.c === q.c && sel.d === q.d) {
      sel.vivo = q.vivo = false; parejas++;
      doblados.push({ c: q.c, d: q.d });
      s.sonido.arreglo(); L.chispa(q.x, q.y, '✨', 5); marcar();
      if (socks.every(k => !k.vivo)) setTimeout(llenar, 300);
    } else { fallos++; sel.mal = q.mal = 0.4; s.sonido.error(); marcar(); }
    sel = null;
  };
  L.abajo = tocar;
  j.bot = dt => {
    botT += dt; if (botT < 0.45) return; botT = 0;
    const vivos = socks.filter(k => k.vivo);
    if (sel) { const q = vivos.find(k => k !== sel && k.c === sel.c && k.d === sel.d); if (q) tocar(q); return; }
    for (const a of vivos) { const b2 = vivos.find(k => k !== a && k.c === a.c && k.d === a.d); if (b2) { tocar(a); return; } }
  };
  const parar = bucle(j, dt => {
    tt += dt;
    sueloMadera(g, W, H, 1);
    caja(g, 6, top - 10, W - 12, H - top - 60, 20, '#f3e6d6');
    g.strokeStyle = '#e0cfae'; g.lineWidth = 2;
    for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(6, top + k * (H - top - 60) / 8); g.lineTo(W - 6, top + k * (H - top - 60) / 8); g.stroke(); }
    for (const q of socks) { if (!q.vivo) continue; q.mal = Math.max(0, q.mal - dt); calcetin(g, q.x - 10 + (q.mal ? Math.sin(tt * 60) * 3 : 0), q.y - 8, Math.min(cw, chh) / 72, q.c, q.d, q === sel, q.rot); }
    caja(g, 0, H - 56, W, 56, 0, 'rgba(255,255,255,.75)');
    doblados.slice(-8).forEach((d, i) => calcetin(g, 20 + i * 30, H - 38, 0.4, d.c, d.d, false, 0));
    texto(g, 'Doblados', W - 46, H - 28, 11, '#7a6a5a');
    L.efectos(dt);
  });
  cronometro(j, 45, () => fin(j, parar, `¡${parejas} parejas dobladas!${fallos ? ` (${fallos} despistes)` : ''}`, (parejas - fallos * 0.7) / 17));
}

const SITIOS_T = ['🛋️', '🪴', '🛏️', '📦', '🧺', '🚪', '🪑', '🗄️', '🧸'];

function toby(j, s) {
  j.info('¡Toby se esconde por la casa! Tócale cuando asome la cabeza 🐶. Ojo con el gato 🐱, que no es él');
  const L = lienzo(j);
  const { g, W, H } = L;
  const META = 6, top = 60;
  const cw = (W - 20) / 3, chh = (H - top - 70) / 3;
  const sitios = SITIOS_T.map((e, i) => ({ e, x: 10 + (i % 3 + 0.5) * cw, y: top + (Math.floor(i / 3) + 0.62) * chh, asoma: 0, quien: null, mal: 0 }));
  let pillado = 0, fallos = 0, tt = 0, prox = 0.8, dura = 1.1, botT = 0, mensaje = null;
  const marcar = () => marcador(j, `🐶 ${pillado}/${META} · ❌ ${fallos}`);
  marcar();
  const tocar = p => {
    if (j._fin) return;
    const q = sitios.find(k => Math.abs(k.x - p.x) < cw / 2 && Math.abs(k.y - p.y) < chh / 2);
    if (!q) return;
    if (q.quien === 'toby' && q.asoma > 0) { pillado++; q.quien = null; q.asoma = 0; s.sonido.arreglo(); L.chispa(q.x, q.y - 30, '💛', 6); L.flotar(q.x, q.y - 50, '¡Te pillé!', '#3a8f5a'); dura = Math.max(0.6, dura - 0.08); marcar(); if (pillado >= META) fin(j, parar, `¡Toby atrapado! ${fallos ? `(${fallos} sustos)` : 'A la primera'}`, 1 - fallos * 0.08 - Math.max(0, tt - 18) * 0.02); }
    else { fallos++; q.mal = 0.4; s.sonido.error(); if (q.quien === 'gato' && q.asoma > 0) mensaje = { t: 1.3, txt: '¡Ese es el gato de Don Ramón! 🐱' }; marcar(); }
  };
  L.abajo = tocar;
  j.bot = dt => { botT += dt; const q = sitios.find(k => k.quien === 'toby' && k.asoma > 0.35); if (q && botT > 0.3) { botT = 0; tocar(q); } };
  const parar = bucle(j, dt => {
    tt += dt;
    prox -= dt;
    if (prox <= 0) {
      prox = 0.7 + Math.random() * 0.6;
      const libres = sitios.filter(k => !k.quien);
      if (libres.length) { const q = elegir(libres); q.quien = Math.random() < 0.25 ? 'gato' : 'toby'; q.asoma = dura; }
    }
    for (const q of sitios) { if (q.quien) { q.asoma -= dt; if (q.asoma <= 0) q.quien = null; } q.mal = Math.max(0, q.mal - dt); }
    paredBonita(g, W, H, 2);
    g.save(); g.beginPath(); g.rect(0, H * 0.55, W, H); g.clip(); sueloMadera(g, W, H, 0); g.restore();
    for (const q of sitios) {
      if (q.quien) {
        const k = Math.min(1, (dura - q.asoma) * 6, q.asoma * 6);
        emoji(g, q.quien === 'toby' ? '🐶' : '🐱', q.x + 22, q.y - 20 - k * 22, 34);
      }
      emoji(g, q.e, q.x + (q.mal ? Math.sin(tt * 60) * 4 : 0), q.y, Math.min(cw, chh) * 0.62);
    }
    if (mensaje) { mensaje.t -= dt; L.bocadillo(W / 2, H - 40, mensaje.txt, W - 30); if (mensaje.t <= 0) mensaje = null; }
    L.efectos(dt);
  });
  cronometro(j, 30, () => fin(j, parar, `Toby se ha escapado… pillado ${pillado} de ${META} veces`, pillado / META - fallos * 0.05));
}

const PRODUCTOS_L = ['🍎', '🥛', '🍞', '🧀', '🥚', '🍌', '🐟', '🥕', '🍅'];

function lista(j, s) {
  j.info('Mamá dice la lista una vez. Luego toca los productos en el mismo orden');
  const L = lienzo(j);
  const { g, W, H } = L;
  const RONDAS = 7;
  const FRASES = ['¡Qué memoria tenéis!', '¡Eso es, cariño!', '¡Igualitos que vuestro padre!', '¡Perfecto!'];
  let ronda = 0, vidas = 2, seq = [], paso = 0, fase = 'mira', completas = 0, muestra = -1, tt = 0, frase = '', esperas = [], botT = 0, carro = [];
  const top = H * 0.36, cs = (W - 30) / 3, chh = Math.min(80, (H - top - 60) / 3);
  let orden = PRODUCTOS_L.slice();
  const marcar = () => marcador(j, `📝 Lista ${Math.min(ronda + 1, RONDAS)} de ${RONDAS} · ${'❤️'.repeat(Math.max(0, vidas))}${'🤍'.repeat(2 - vidas)}`);
  const luego = (fn, ms) => esperas.push(setTimeout(() => { if (!j._fin) fn(); }, ms));
  const prev = j.alTerminar;
  j.alTerminar = () => { esperas.forEach(clearTimeout); if (prev) prev(); };
  const empezar = () => {
    fase = 'mira'; paso = 0; carro = [];
    const n = 3 + Math.floor(ronda * 0.7);
    seq = Array.from({ length: n }, () => elegir(PRODUCTOS_L));
    orden = PRODUCTOS_L.slice().sort(() => Math.random() - 0.5);
    frase = 'Apuntad bien…';
    marcar();
    seq.forEach((_, k) => luego(() => { muestra = k; s.sonido.tic && s.sonido.tic(); }, 600 + k * 850));
    luego(() => { muestra = -1; fase = 'toca'; frase = '¡Ahora vosotros!'; }, 600 + seq.length * 850);
  };
  luego(empezar, 300);
  const elegirP = e => {
    if (fase !== 'toca' || j._fin) return;
    if (e === seq[paso]) {
      paso++; carro.push(e); s.sonido.pop && s.sonido.pop();
      if (paso >= seq.length) { completas++; ronda++; fase = 'espera'; frase = elegir(FRASES); s.sonido.arreglo(); if (ronda >= RONDAS) luego(acabar, 900); else luego(empezar, 1100); }
    } else {
      vidas--; fase = 'espera'; frase = `¡Era ${seq[paso]}!`; s.sonido.error(); marcar();
      if (vidas <= 0) luego(acabar, 1100); else { ronda++; if (ronda >= RONDAS) luego(acabar, 1100); else luego(empezar, 1300); }
    }
  };
  const acabar = () => fin(j, parar, completas >= RONDAS ? '¡La lista entera sin fallar! Mamá está orgullosa' : `¡${completas} listas completas!`, completas / (RONDAS - 1));
  const botones = () => orden.map((e, i) => ({ e, x: 15 + (i % 3) * cs + 4, y: top + 30 + Math.floor(i / 3) * (chh + 6), w: cs - 8, h: chh }));
  L.abajo = p => { const b = botones().find(q => L.dentro(p, q)); if (b) elegirP(b.e); };
  j.bot = dt => { if (fase !== 'toca') return; botT += dt; if (botT > 0.45) { botT = 0; elegirP(seq[paso]); } };
  const parar = bucle(j, dt => {
    tt += dt;
    paredBonita(g, W, H, 1);
    emoji(g, '👩‍🦳', 44, 90, 52);
    caja(g, 84, 52, W - 98, 84, 16, '#fffaf0');
    g.beginPath(); g.moveTo(84, 86); g.lineTo(72, 94); g.lineTo(84, 102); g.fill();
    if (fase === 'mira' && muestra >= 0) { emoji(g, seq[muestra], 84 + (W - 98) / 2, 94, 50); texto(g, `${muestra + 1}/${seq.length}`, W - 30, 64, 11, '#9a8a7a'); }
    else texto(g, frase, 84 + (W - 98) / 2, 94, 14, '#4b3426', 900);
    caja(g, 10, top + 18, W - 20, H - top - 24, 14, '#c99a62');
    for (const b of botones()) { caja(g, b.x, b.y + 3, b.w, b.h, 12, '#8a5a2c'); caja(g, b.x, b.y, b.w, b.h, 12, fase === 'toca' ? '#fbf6ea' : '#e6dccb'); emoji(g, b.e, b.x + b.w / 2, b.y + b.h / 2, b.h * 0.55); }
    emoji(g, '🛒', 30, top - 4, 30);
    carro.forEach((e, i) => emoji(g, e, 60 + i * 26, top - 4, 22));
    L.efectos(dt);
  });
}

const BICHOS_T = [{ e: '🐹', tipo: 'topo', p: 0.62, pts: 1 }, { e: '🐹', tipo: 'oro', p: 0.1, pts: 3 }, { e: '🌷', tipo: 'flor', p: 0.15, pts: -2 }, { e: '🐱', tipo: 'gato', p: 0.13, pts: -2 }];

function topos(j, s) {
  j.info('¡Dales a los topos! Ni a las flores de Don Ramón ni a su gato');
  const L = lienzo(j);
  const { g, W, H } = L;
  const top = 110;
  const cw = (W - 20) / 3, chh = (H - top - 20) / 3;
  const ag = Array.from({ length: 9 }, (_, i) => ({ x: 10 + (i % 3 + 0.5) * cw, y: top + (Math.floor(i / 3) + 0.65) * chh, b: null, t: 0, dur: 0, golpe: 0 }));
  let puntos = 0, golpes = 0, escapados = 0, errores = 0, t = 0, prox = 0.5, queja = '¡Que me destrozan el huerto!', mazo = null, botT = 0;
  const marcar = () => marcador(j, `🔨 ${golpes} topos · 💨 ${escapados} escapados`);
  marcar();
  const elegirB = () => { let r = Math.random(); for (const b of BICHOS_T) { r -= b.p; if (r <= 0) return b; } return BICHOS_T[0]; };
  const golpear = p => {
    mazo = { x: p.x, y: p.y, t: 0.18 };
    const a = ag.find(q => Math.abs(q.x - p.x) < cw / 2 && Math.abs(q.y - p.y) < chh / 2);
    if (!a || !a.b || a.golpe) return;
    puntos += a.b.pts;
    if (a.b.pts > 0) { golpes++; s.sonido.pop && s.sonido.pop(); L.flotar(a.x, a.y - 50, a.b.tipo === 'oro' ? '¡Topo de oro! +3' : '¡Toma!', '#3a8f5a'); if (a.b.tipo === 'oro') L.chispa(a.x, a.y - 20, '✨', 6); }
    else { errores++; s.sonido.error(); queja = a.b.tipo === 'flor' ? '¡Mis tulipanes no! 😱' : '¡Al gato no, criaturas! 🐱'; }
    a.golpe = 0.3;
    marcar();
  };
  L.abajo = golpear;
  j.bot = dt => { botT += dt; if (botT < 0.25) return; const a = ag.find(q => q.b && q.b.pts > 0 && !q.golpe && q.t > 0.15); if (a) { botT = 0; golpear({ x: a.x, y: a.y - 10 }); } };
  const parar = bucle(j, dt => {
    t += dt;
    prox -= dt;
    if (prox <= 0) { prox = Math.max(0.35, 0.85 - t * 0.012); const libres = ag.filter(q => !q.b); if (libres.length) { const a = elegir(libres); a.b = elegirB(); a.t = 0; a.dur = Math.max(0.7, 1.3 - t * 0.012); a.golpe = 0; } }
    for (const a of ag) { if (!a.b) continue; a.t += dt; if (a.golpe) { a.golpe -= dt; if (a.golpe <= 0) { a.b = null; a.golpe = 0; } } else if (a.t > a.dur) { if (a.b.pts > 0) { escapados++; marcar(); } a.b = null; } }
    const cielo = g.createLinearGradient(0, 0, 0, top);
    cielo.addColorStop(0, '#9fdcf5'); cielo.addColorStop(1, '#e8f6ff');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, top);
    g.fillStyle = '#7cbf5a';
    g.fillRect(0, top - 20, W, H);
    g.fillStyle = '#6aae4a';
    for (let k = 0; k < 6; k++) g.fillRect(0, top + k * (H - top) / 6, W, 3);
    emoji(g, '👴', 36, 64, 44);
    caja(g, 70, 44, W - 84, 40, 14, '#fffaf0');
    texto(g, queja, 82, 64, 13, '#4b3426', 800, 'left');
    for (const a of ag) {
      g.fillStyle = '#5a3a24';
      g.beginPath(); g.ellipse(a.x, a.y + 6, cw * 0.32, chh * 0.13, 0, 0, Math.PI * 2); g.fill();
      if (a.b) {
        const sube = a.golpe ? 0.4 : Math.min(1, a.t * 6, (a.dur - a.t) * 6);
        g.save(); g.beginPath(); g.rect(a.x - cw / 2, a.y - chh, cw, chh + 6); g.clip();
        if (a.b.tipo === 'oro') { g.filter = 'sepia(1) saturate(4) brightness(1.15)'; }
        emoji(g, a.golpe && a.b.pts > 0 ? '😵' : a.b.e, a.x, a.y + 10 - sube * chh * 0.45, Math.min(cw, chh) * 0.55);
        g.filter = 'none';
        g.restore();
      }
      g.fillStyle = '#7a5030';
      g.beginPath(); g.ellipse(a.x, a.y + 10, cw * 0.34, chh * 0.07, 0, 0, Math.PI); g.fill();
    }
    if (mazo) { mazo.t -= dt; emoji(g, '🔨', mazo.x + 16, mazo.y - 20, 40, mazo.t > 0.09 ? -0.9 : 0); if (mazo.t <= 0) mazo = null; }
    L.efectos(dt);
  });
  cronometro(j, 36, () => fin(j, parar, golpes ? `¡${golpes} topos a raya!${errores ? ` (${errores} sustos)` : ''}` : 'Los topos se han quedado con el huerto…', puntos / 30));
}

export const FAVORES5 = { tartaletas, cesped, gotas, buscar, escalera, regar, cuadros, parrilla, globos, hoguera, cola, bici, bandeja, conducir, cruzar, pasear, almacen, cometa, diferencias, cartas, karaoke, calcetines, toby, lista, topos };
