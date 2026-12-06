import { cronometro, bucle, marcador } from './trabajos2.js';
import { sueloMadera, paredBonita, rodapie } from './mjdibujo.js';

const azar = n => Math.floor(Math.random() * n);
const barajar = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
};

export function lienzo(j) {
  j.cuerpo.innerHTML = '<div class="tb-lienzo"><div class="tb-marcador"></div><canvas></canvas></div>';
  const caja = j.cuerpo.querySelector('.tb-lienzo');
  const cv = caja.querySelector('canvas');
  const r = caja.getBoundingClientRect();
  const W = Math.max(280, r.width);
  const H = Math.max(360, r.height);
  const dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  const g = cv.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const L = { cv, g, W, H, caja, particulas: [], textos: [], puntero: null, pulsado: false };
  const pos = e => {
    const b = cv.getBoundingClientRect();
    return { x: (e.clientX - b.left) / b.width * W, y: (e.clientY - b.top) / b.height * H };
  };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); L.pulsado = true; L.puntero = pos(e); L.abajo && L.abajo(L.puntero); });
  cv.addEventListener('pointermove', e => { L.puntero = pos(e); L.mover && L.mover(L.puntero); });
  const arriba = e => { L.pulsado = false; L.puntero = pos(e); L.arriba && L.arriba(L.puntero); };
  cv.addEventListener('pointerup', arriba);
  cv.addEventListener('pointercancel', arriba);
  L.flotar = (x, y, texto, color = '#3a8f5a') => L.textos.push({ x, y, texto, color, t: 0 });
  L.chispa = (x, y, emoji = '✨', n = 6, v = 160) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      L.particulas.push({ x, y, vx: Math.cos(a) * v * (0.4 + Math.random() * 0.6), vy: Math.sin(a) * v * (0.4 + Math.random() * 0.6) - 60, vida: 1, emoji });
    }
  };
  L.efectos = dt => {
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const p of L.particulas) {
      p.vida -= dt * 1.5;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 300 * dt;
      g.globalAlpha = Math.max(0, p.vida);
      if (p.emoji) {
        g.font = '20px serif';
        g.fillStyle = '#000';
        g.fillText(p.emoji, p.x, p.y);
      } else {
        g.fillStyle = p.color;
        g.beginPath();
        g.arc(p.x, p.y, p.r || 3, 0, Math.PI * 2);
        g.fill();
      }
    }
    L.particulas = L.particulas.filter(p => p.vida > 0);
    for (const t of L.textos) {
      t.t += dt;
      g.globalAlpha = Math.max(0, 1 - t.t);
      g.font = '900 20px system-ui, sans-serif';
      g.lineWidth = 5;
      g.strokeStyle = '#fff';
      g.lineJoin = 'round';
      g.strokeText(t.texto, t.x, t.y - t.t * 50);
      g.fillStyle = t.color;
      g.fillText(t.texto, t.x, t.y - t.t * 50);
    }
    L.textos = L.textos.filter(t => t.t < 1);
    g.globalAlpha = 1;
  };
  L.boton = (b, pulsado = false) => {
    g.save();
    g.fillStyle = 'rgba(0,0,0,.18)';
    g.beginPath();
    g.roundRect(b.x, b.y + 4, b.w, b.h, 14);
    g.fill();
    g.fillStyle = b.color || '#fff';
    g.beginPath();
    g.roundRect(b.x, b.y + (pulsado ? 3 : 0), b.w, b.h, 14);
    g.fill();
    g.fillStyle = b.texto2 || '#4b3426';
    g.font = `900 ${b.fuente || 16}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(b.texto, b.x + b.w / 2, b.y + b.h / 2 + (pulsado ? 3 : 0));
    g.restore();
  };
  L.dentro = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  L.bocadillo = (x, y, texto, ancho = 200) => {
    g.save();
    g.font = '800 14px system-ui, sans-serif';
    const w = Math.min(ancho, g.measureText(texto).width + 24);
    g.fillStyle = '#fff';
    g.beginPath();
    g.roundRect(x - w / 2, y - 18, w, 36, 14);
    g.fill();
    g.beginPath();
    g.moveTo(x - 8, y + 16);
    g.lineTo(x, y + 28);
    g.lineTo(x + 8, y + 16);
    g.fill();
    g.fillStyle = '#4b3426';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(texto, x, y, w - 14);
    g.restore();
  };
  return L;
}

function emoji(g, e, x, y, tam) {
  g.font = `${tam}px serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#000';
  g.fillText(e, x, y);
}

function cielo(g, W, H) {
  const c = g.createLinearGradient(0, 0, 0, H);
  c.addColorStop(0, '#8fd0f5');
  c.addColorStop(1, '#e2f4fc');
  g.fillStyle = c;
  g.fillRect(0, 0, W, H);
}

const TONOS_CASA = ['#f2b8a0', '#f5d68a', '#a9d4c4', '#b9c9ea', '#e8b4cc', '#d9c3a5', '#c7dfa0', '#f0c9a0'];

export function jugarPizza(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let bien = 0, mal = 0, propinas = 0;
  let casas = [], pedido = [], calor = 1;
  const moto = { x: W * 0.12, y: H * 0.2, ox: W * 0.12, oy: H * 0.2, tx: null, ty: null, t: 1 };
  j.info('Mira el número del pedido y toca ese portal. ¡Rápido, que se enfría!');
  const cols = 4, filas = 3;
  const zona = { x: 8, y: H * 0.27, w: W - 16, h: H * 0.7 };
  const cw = zona.w / cols, ch = zona.h / filas;
  const ronda = () => {
    const nums = barajar(Array.from({ length: 60 }, (_, i) => i + 1)).slice(0, cols * filas);
    casas = nums.map((n, i) => ({
      n, i, x: zona.x + (i % cols) * cw, y: zona.y + Math.floor(i / cols) * ch, tono: TONOS_CASA[azar(TONOS_CASA.length)],
      techo: azar(3), mal: 0, feliz: 0
    }));
    const doble = bien >= 5 && Math.random() < 0.35;
    pedido = barajar([...nums]).slice(0, doble ? 2 : 1);
    calor = 1;
  };
  j.estadoBot = () => { const c = casas.find(c => c.n === pedido[0]); return { libre: moto.t >= 1, x: c ? c.x + cw / 2 : null, y: c ? c.y + ch / 2 : null }; };
  const marcar = () => marcador(j, `🍕 ${bien} entregadas · ❌ ${mal}${propinas ? ` · 💰 ${propinas} propinas` : ''}`);
  ronda();
  marcar();
  L.abajo = p => {
    if (moto.t < 1) return;
    const c = casas.find(c => p.x >= c.x && p.x <= c.x + cw && p.y >= c.y && p.y <= c.y + ch);
    if (!c) return;
    if (c.n === pedido[0]) {
      s.sonido.arreglo();
      moto.ox = moto.x; moto.oy = moto.y;
      moto.tx = c.x + cw / 2; moto.ty = c.y + ch * 0.82;
      moto.t = 0;
      moto.casa = c;
    } else {
      mal++;
      c.mal = 0.6;
      s.sonido.error();
      L.flotar(c.x + cw / 2, c.y + 10, '¡Aquí no es!', '#d9534f');
      marcar();
    }
  };
  const dibujarCasa = c => {
    const { x, y } = c;
    const sac = c.mal > 0 ? Math.sin(c.mal * 50) * 4 : 0;
    g.save();
    g.translate(x + sac, y);
    const m = 5;
    const techoH = ch * 0.22;
    g.fillStyle = 'rgba(0,0,0,.12)';
    g.fillRect(m + 3, techoH + 3, cw - m * 2, ch - techoH - 6);
    g.fillStyle = c.tono;
    g.fillRect(m, techoH, cw - m * 2, ch - techoH - 8);
    g.fillStyle = c.techo === 0 ? '#c0573e' : c.techo === 1 ? '#7d6a5a' : '#5a7896';
    g.beginPath();
    if (c.techo === 2) g.rect(m - 3, techoH - 8, cw - m * 2 + 6, 10);
    else { g.moveTo(m - 4, techoH + 2); g.lineTo(cw / 2, 4); g.lineTo(cw - m + 4, techoH + 2); }
    g.fill();
    g.fillStyle = '#cfe7f5';
    const vw = (cw - m * 2) * 0.26;
    for (const vx of [m + 7, cw - m - 7 - vw]) {
      g.fillRect(vx, techoH + 8, vw, vw * 0.9);
      g.strokeStyle = '#fff';
      g.lineWidth = 2;
      g.strokeRect(vx, techoH + 8, vw, vw * 0.9);
    }
    if (c.feliz > 0) emoji(g, '😋', m + 7 + vw / 2, techoH + 8 + vw * 0.45, vw * 0.8);
    if (c.mal > 0) emoji(g, '😠', cw - m - 7 - vw / 2, techoH + 8 + vw * 0.45, vw * 0.8);
    const pw = cw * 0.26, ph = ch * 0.34;
    g.fillStyle = '#7a5235';
    g.beginPath();
    g.roundRect(cw / 2 - pw / 2, ch - 8 - ph, pw, ph, [8, 8, 0, 0]);
    g.fill();
    g.fillStyle = '#e8c070';
    g.beginPath();
    g.arc(cw / 2 + pw * 0.28, ch - 8 - ph * 0.45, 2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.beginPath();
    g.roundRect(cw / 2 - 17, techoH + vw * 0.9 + 14, 34, 20, 6);
    g.fill();
    g.strokeStyle = '#3c6fa8';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = '#2c4f7c';
    g.font = '900 15px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(c.n, cw / 2, techoH + vw * 0.9 + 25);
    g.restore();
  };
  const parar = bucle(j, dt => {
    cielo(g, W, H * 0.3);
    g.fillStyle = '#8b9096';
    g.fillRect(0, H * 0.25, W, H * 0.75);
    g.fillStyle = '#c9c1b2';
    for (let f = 0; f <= filas; f++) g.fillRect(0, zona.y + f * ch - 8, W, 8);
    g.strokeStyle = 'rgba(255,255,255,.6)';
    g.setLineDash([14, 12]);
    g.lineWidth = 3;
    for (let f = 1; f <= filas; f++) { g.beginPath(); g.moveTo(0, zona.y + f * ch - 4); g.lineTo(W, zona.y + f * ch - 4); g.stroke(); }
    g.setLineDash([]);
    for (const c of casas) {
      c.mal = Math.max(0, c.mal - dt);
      c.feliz = Math.max(0, c.feliz - dt);
      dibujarCasa(c);
    }
    if (moto.t < 1) {
      moto.t = Math.min(1, moto.t + dt * 2.6);
      const k = moto.t * moto.t * (3 - 2 * moto.t);
      moto.x = moto.ox + (moto.tx - moto.ox) * k;
      moto.y = moto.oy + (moto.ty - moto.oy) * k - Math.sin(k * Math.PI) * 30;
      if (moto.t >= 1) {
        const c = moto.casa;
        c.feliz = 1.2;
        pedido.shift();
        L.chispa(moto.x, moto.y - 20, '🍕', 3, 120);
        if (calor > 0.55) {
          propinas++;
          L.flotar(moto.x, moto.y - 40, '¡Calentita! +💰', '#d69a00');
          L.chispa(moto.x, moto.y - 20, '🪙', 5, 140);
        } else L.flotar(moto.x, moto.y - 40, '¡Gracias!', '#3a8f5a');
        if (!pedido.length) {
          bien++;
          setTimeout(() => ronda(), 350);
        }
        marcar();
      }
    }
    calor = Math.max(0, calor - dt / 7);
    const by = H * 0.02;
    g.fillStyle = 'rgba(255,255,255,.94)';
    g.beginPath();
    g.roundRect(W * 0.18, by + 22, W * 0.8, 52, 16);
    g.fill();
    g.fillStyle = '#4b3426';
    g.font = '800 14px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const texto = pedido.length > 1 ? `Calle Mayor, nº ${pedido[0]} y luego nº ${pedido[1]}` : `Calle Mayor, nº ${pedido[0] ?? '…'}`;
    g.fillText(texto, W * 0.22, by + 40);
    g.fillStyle = '#e8eef2';
    g.beginPath();
    g.roundRect(W * 0.22, by + 54, W * 0.7, 10, 5);
    g.fill();
    g.fillStyle = calor > 0.55 ? '#e8623a' : calor > 0.25 ? '#f2a03c' : '#7fa8c8';
    g.beginPath();
    g.roundRect(W * 0.22, by + 54, W * 0.7 * calor, 10, 5);
    g.fill();
    emoji(g, calor > 0.25 ? '🔥' : '🧊', W * 0.94, by + 59, 14);
    g.save();
    g.translate(moto.x, moto.y);
    if (moto.t < 1 && moto.tx < moto.ox) g.scale(-1, 1);
    emoji(g, '🛵', 0, 0, 40);
    emoji(g, '🍕', -8, -18, 18);
    g.restore();
    if (calor > 0.3 && pedido.length) {
      g.strokeStyle = 'rgba(255,255,255,.7)';
      g.lineWidth = 2;
      for (let k = 0; k < 2; k++) {
        g.beginPath();
        for (let i = 0; i < 8; i++) g.lineTo(moto.x - 12 + k * 8 + Math.sin(i + j.t || i + performance.now() / 200) * 3, moto.y - 30 - i * 3);
        g.stroke();
      }
    }
    L.efectos(dt);
  });
  cronometro(j, 40, () => { parar(); j.final(`¡${bien} pizzas entregadas${propinas ? ` y ${propinas} propinas` : ''}!`, Math.max(0, Math.min(1, (bien + propinas * 0.25 - mal * 0.5) / 14))); });
}

const ING = {
  cafe: { e: '☕', n: 'Café', c: '#5b3a29' },
  leche: { e: '🥛', n: 'Leche', c: '#f2ece0' },
  espuma: { e: '☁️', n: 'Espuma', c: '#fffaf2' },
  cacao: { e: '🍫', n: 'Cacao', c: '#7a4a2e' },
  hielo: { e: '🧊', n: 'Hielo', c: '#cfe9f5' },
  caramelo: { e: '🍯', n: 'Caramelo', c: '#e0a83a' }
};
const CARTA = [
  ['Cortado', ['cafe', 'leche']], ['Capuchino', ['cafe', 'leche', 'espuma']], ['Moca', ['cafe', 'cacao', 'leche', 'espuma']],
  ['Café con hielo', ['cafe', 'hielo']], ['Latte de caramelo', ['cafe', 'leche', 'caramelo']], ['Chocolate', ['cacao', 'leche', 'espuma']], ['Frappé', ['cafe', 'hielo', 'leche', 'espuma']]
];
const CLIENTES = ['👩', '👨', '👵', '🧑‍🦱', '👩‍🦰', '🧔', '👱‍♀️', '🧑‍💼', '👴', '🧑‍🎨'];

export function jugarBarista(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let bien = 0, fallos = 0;
  let pedido, vaso = [], cliente, paciencia = 1, enfado = 0, llegada = 0;
  j.info('Lee la carta y echa los ingredientes en orden. Si te equivocas, tira el vaso 🗑️');
  const claves = Object.keys(ING);
  const bw = (W - 32) / 3, bh = 54;
  const botones = claves.map((k, i) => ({ k, x: 10 + (i % 3) * (bw + 6), y: H - 196 + Math.floor(i / 3) * (bh + 8), w: bw, h: bh }));
  const tirar = { x: 10, y: H - 68, w: W * 0.36, h: 52, texto: '🗑️ Tirar' };
  const servir = { x: W * 0.36 + 18, y: H - 68, w: W - W * 0.36 - 28, h: 52, texto: 'Servir ☕', color: '#6cc08a', texto2: '#fff' };
  const nuevo = () => {
    pedido = CARTA[azar(CARTA.length)];
    vaso = [];
    cliente = CLIENTES[azar(CLIENTES.length)];
    paciencia = 1;
    enfado = 0;
    llegada = 0;
  };
  j.estadoBot = () => ({ receta: pedido[1].map(k => { const b = botones.find(b => b.k === k); return [b.x + b.w / 2, b.y + b.h / 2]; }), servir: [servir.x + servir.w / 2, servir.y + servir.h / 2], vaso: vaso.length });
  const marcar = () => marcador(j, `☕ ${bien} cafés servidos${fallos ? ` · 😤 ${fallos}` : ''}`);
  nuevo();
  marcar();
  let pulsadoB = null;
  L.abajo = p => {
    const b = botones.find(b => L.dentro(p, b));
    if (b) {
      pulsadoB = b;
      if (vaso.length >= 5) return;
      vaso.push(b.k);
      s.sonido.pop();
      L.chispa(W / 2, H * 0.47, ING[b.k].e, 2, 80);
      return;
    }
    if (L.dentro(p, tirar)) { pulsadoB = tirar; vaso = []; s.sonido.pop(); return; }
    if (L.dentro(p, servir)) {
      pulsadoB = servir;
      if (vaso.join() === pedido[1].join()) {
        bien++;
        s.sonido.arreglo();
        L.flotar(W * 0.74, H * 0.2, paciencia > 0.6 ? '¡Perfecto! +💰' : '¡Gracias!', '#3a8f5a');
        L.chispa(W * 0.74, H * 0.22, paciencia > 0.6 ? '🪙' : '✨', 6);
        marcar();
        nuevo();
      } else {
        s.sonido.error();
        enfado = 1.2;
        vaso = [];
      }
    }
  };
  L.arriba = () => { pulsadoB = null; };
  const dibujarVaso = (cx, base) => {
    const vw = 86, vh = 120;
    const top = base - vh;
    g.save();
    g.beginPath();
    g.moveTo(cx - vw / 2, top);
    g.lineTo(cx + vw / 2, top);
    g.lineTo(cx + vw * 0.38, base);
    g.lineTo(cx - vw * 0.38, base);
    g.closePath();
    g.save();
    g.clip();
    const capa = vh / 5;
    let y = base;
    vaso.forEach((k, i) => {
      const c = ING[k];
      if (k === 'hielo') {
        g.fillStyle = 'rgba(207,233,245,.6)';
        g.fillRect(cx - vw / 2, y - capa, vw, capa);
        g.fillStyle = 'rgba(255,255,255,.85)';
        for (let q = 0; q < 3; q++) { g.save(); g.translate(cx - 24 + q * 24, y - capa / 2); g.rotate(0.3 * q); g.fillRect(-9, -9, 18, 18); g.restore(); }
      } else if (k === 'espuma') {
        g.fillStyle = c.c;
        g.fillRect(cx - vw / 2, y - capa, vw, capa);
        g.fillStyle = '#fff';
        for (let q = 0; q < 7; q++) { g.beginPath(); g.arc(cx - vw / 2 + 8 + q * 12, y - capa, 8, 0, Math.PI * 2); g.fill(); }
      } else {
        g.fillStyle = c.c;
        g.fillRect(cx - vw / 2, y - capa, vw, capa);
        if (k === 'caramelo') {
          g.strokeStyle = '#b8791c';
          g.lineWidth = 3;
          g.beginPath();
          for (let q = 0; q <= 10; q++) g.lineTo(cx - vw / 2 + q * vw / 10, y - capa / 2 + Math.sin(q * 1.6) * 5);
          g.stroke();
        }
        if (i > 0 && vaso[i - 1] !== k) {
          g.fillStyle = 'rgba(255,255,255,.15)';
          g.fillRect(cx - vw / 2, y - 2, vw, 3);
        }
      }
      y -= capa;
    });
    g.restore();
    g.fillStyle = 'rgba(220,240,250,.22)';
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,.9)';
    g.lineWidth = 3;
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)';
    g.fillRect(cx - vw * 0.34, top + 10, 6, vh - 24);
    g.restore();
  };
  const parar = bucle(j, dt => {
    llegada = Math.min(1, llegada + dt * 3);
    paciencia = Math.max(0, paciencia - dt / 16);
    enfado = Math.max(0, enfado - dt);
    if (paciencia <= 0) {
      fallos++;
      s.sonido.error();
      L.flotar(W * 0.74, H * 0.2, '¡Me voy! 😤', '#d9534f');
      marcar();
      nuevo();
    }
    paredBonita(g, W, H, 0);
    g.fillStyle = '#3b2a20';
    g.beginPath();
    g.roundRect(8, 30, W - 16, H * 0.2, 10);
    g.fill();
    g.strokeStyle = '#8a6a4a';
    g.lineWidth = 6;
    g.stroke();
    g.fillStyle = '#f5efe2';
    g.font = '800 12px system-ui, sans-serif';
    g.textBaseline = 'middle';
    CARTA.forEach(([n, r], i) => {
      const x = 20 + (i % 2) * (W - 36) / 2, y = 46 + Math.floor(i / 2) * ((H * 0.2 - 24) / 4);
      g.textAlign = 'left';
      g.fillText(n, x, y, (W - 36) / 2 - 62);
      g.font = '12px serif';
      g.textAlign = 'right';
      g.fillText(r.map(k => ING[k].e).join(''), x + (W - 36) / 2 - 12, y);
      g.font = '800 12px system-ui, sans-serif';
    });
    const mostrador = H * 0.6;
    const cx = W * 0.74 + (1 - llegada) * 120;
    emoji(g, cliente, cx, mostrador - 64, 66);
    L.bocadillo(cx - 40, H * 0.3, enfado > 0 ? '¡Esto no es lo que he pedido! 😤' : `«Un ${pedido[0].toLowerCase()}, porfa»`, W * 0.62);
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath();
    g.roundRect(cx - 34, mostrador - 18, 68, 8, 4);
    g.fill();
    g.fillStyle = paciencia > 0.5 ? '#6cc08a' : paciencia > 0.25 ? '#f2a03c' : '#e0533f';
    g.beginPath();
    g.roundRect(cx - 34, mostrador - 18, 68 * paciencia, 8, 4);
    g.fill();
    g.fillStyle = '#a5754c';
    g.fillRect(0, mostrador, W, H - mostrador);
    g.fillStyle = '#c99868';
    g.fillRect(0, mostrador, W, 12);
    g.fillStyle = '#c9ced3';
    g.beginPath();
    g.roundRect(14, mostrador - 120, 92, 120, 10);
    g.fill();
    g.fillStyle = '#7d848b';
    g.fillRect(24, mostrador - 104, 72, 30);
    g.fillStyle = '#2b2b30';
    g.fillRect(52, mostrador - 70, 16, 20);
    g.fillStyle = '#e04a4a';
    g.beginPath();
    g.arc(36, mostrador - 89, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#6cc08a';
    g.beginPath();
    g.arc(84, mostrador - 89, 5, 0, Math.PI * 2);
    g.fill();
    dibujarVaso(W * 0.42, mostrador + 6);
    for (const b of botones) {
      L.boton({ ...b, texto: '' }, pulsadoB === b);
      emoji(g, ING[b.k].e, b.x + b.w / 2, b.y + 20 + (pulsadoB === b ? 3 : 0), 24);
      g.fillStyle = '#7a6a5a';
      g.font = '800 11px system-ui, sans-serif';
      g.fillText(ING[b.k].n, b.x + b.w / 2, b.y + 42 + (pulsadoB === b ? 3 : 0));
    }
    L.boton(tirar, pulsadoB === tirar);
    L.boton(servir, pulsadoB === servir);
    L.efectos(dt);
  });
  cronometro(j, 50, () => { parar(); j.final(`¡${bien} cafés servidos!`, Math.max(0, Math.min(1, (bien - fallos * 0.5) / 9))); });
}

const FLORES = [
  { e: '🌹', c: '#d4183a' }, { e: '🌷', c: '#f08aa8' }, { e: '🌻', c: '#f5c030' },
  { e: '🌼', c: '#f7e07a' }, { e: '🪻', c: '#8a6ad0' }, { e: '🌸', c: '#f5b8cc' }
];

export function jugarFlorista(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let bien = 0, fallos = 0;
  let pedido = {}, ramo = [], cliente, paciencia = 1, enfado = 0;
  j.info('Pon justo las flores que pide el encargo (ni una más) y entrégalo');
  const cubos = FLORES.map((f, i) => ({ i, x: 8 + (i % 3) * ((W - 16) / 3), y: H - 200 + Math.floor(i / 3) * 70, w: (W - 16) / 3 - 6, h: 64 }));
  const quitar = { x: 10, y: H - 62, w: W * 0.36, h: 50, texto: '↩️ Quitar' };
  const entregar = { x: W * 0.36 + 18, y: H - 62, w: W - W * 0.36 - 28, h: 50, texto: 'Entregar 💐', color: '#6cc08a', texto2: '#fff' };
  const nuevo = () => {
    const tipos = barajar([...FLORES.keys()]).slice(0, 2 + azar(2));
    pedido = {};
    for (const t of tipos) pedido[t] = 1 + azar(3);
    ramo = [];
    cliente = CLIENTES[azar(CLIENTES.length)];
    paciencia = 1;
  };
  j.estadoBot = () => ({ pedido: Object.entries(pedido).flatMap(([f, n]) => Array(n).fill(f).map(f => { const c = cubos[f]; return [c.x + c.w / 2, c.y + c.h / 2]; })), entregar: [entregar.x + entregar.w / 2, entregar.y + entregar.h / 2], ramo: ramo.length });
  const marcar = () => marcador(j, `💐 ${bien} ramos${fallos ? ` · 😤 ${fallos}` : ''}`);
  nuevo();
  marcar();
  let pul = null;
  L.abajo = p => {
    const c = cubos.find(c => L.dentro(p, c));
    if (c) {
      pul = c;
      if (ramo.length >= 10) return;
      ramo.push(c.i);
      s.sonido.pop();
      return;
    }
    if (L.dentro(p, quitar)) { pul = quitar; ramo.pop(); s.sonido.pop(); return; }
    if (L.dentro(p, entregar)) {
      pul = entregar;
      const a = {};
      for (const f of ramo) a[f] = (a[f] || 0) + 1;
      const ok = Object.keys(a).length === Object.keys(pedido).length && Object.entries(pedido).every(([f, n]) => a[f] === n);
      if (ok) {
        bien++;
        s.sonido.arreglo();
        L.flotar(W * 0.75, H * 0.16, paciencia > 0.6 ? '¡Precioso! +💰' : '¡Gracias!', '#3a8f5a');
        L.chispa(W / 2, H * 0.4, paciencia > 0.6 ? '🪙' : '🌸', 6);
        marcar();
        nuevo();
      } else {
        s.sonido.error();
        enfado = 1.2;
      }
    }
  };
  L.arriba = () => { pul = null; };
  const parar = bucle(j, dt => {
    paciencia = Math.max(0, paciencia - dt / 18);
    enfado = Math.max(0, enfado - dt);
    if (paciencia <= 0) {
      fallos++;
      s.sonido.error();
      L.flotar(W * 0.75, H * 0.16, '¡Me voy! 😤', '#d9534f');
      marcar();
      nuevo();
    }
    paredBonita(g, W, H, 0);
    const mostrador = H * 0.58;
    emoji(g, cliente, W * 0.82, H * 0.3, 60);
    L.bocadillo(W * 0.68, H * 0.12, enfado > 0 ? '¡Ese no es mi ramo! 😤' : '¿Me lo prepara?', W * 0.5);
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath();
    g.roundRect(W * 0.82 - 32, H * 0.3 + 36, 64, 8, 4);
    g.fill();
    g.fillStyle = paciencia > 0.5 ? '#6cc08a' : paciencia > 0.25 ? '#f2a03c' : '#e0533f';
    g.beginPath();
    g.roundRect(W * 0.82 - 32, H * 0.3 + 36, 64 * paciencia, 8, 4);
    g.fill();
    g.save();
    g.translate(18, H * 0.06);
    g.rotate(-0.04);
    g.fillStyle = '#fffdf3';
    g.shadowColor = 'rgba(0,0,0,.2)';
    g.shadowBlur = 6;
    g.fillRect(0, 0, W * 0.44, 54 + Object.keys(pedido).length * 26);
    g.shadowBlur = 0;
    g.fillStyle = '#e0533f';
    g.beginPath();
    g.arc(W * 0.22, 4, 6, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#5a4a3a';
    g.font = '900 15px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('Encargo:', 12, 26);
    Object.entries(pedido).forEach(([f, n], i) => {
      const tengo = ramo.filter(x => x === Number(f)).length;
      g.font = '22px serif';
      g.fillText(FLORES[f].e, 14, 54 + i * 26);
      g.font = '900 17px system-ui, sans-serif';
      g.fillStyle = tengo === n ? '#3a8f5a' : tengo > n ? '#d9534f' : '#5a4a3a';
      g.fillText(`× ${n}${tengo ? `  (${tengo})` : ''}`, 44, 56 + i * 26);
      g.fillStyle = '#5a4a3a';
    });
    g.restore();
    g.fillStyle = '#7fb08a';
    g.fillRect(0, mostrador, W, H - mostrador);
    g.fillStyle = '#9fcaa8';
    g.fillRect(0, mostrador, W, 10);
    const rx = W * 0.47, ry = mostrador - 8;
    ramo.forEach((f, i) => {
      const n = ramo.length;
      const a = (i - (n - 1) / 2) * 0.16;
      const L2 = 92 + (i % 3) * 10;
      const ex = rx + Math.sin(a) * L2, ey = ry - 40 - Math.cos(a) * L2;
      g.strokeStyle = '#4f8a3a';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(rx, ry);
      g.lineTo(ex, ey + 10);
      g.stroke();
      emoji(g, FLORES[f].e, ex, ey, 30);
    });
    g.fillStyle = '#d9b48a';
    g.beginPath();
    g.moveTo(rx - 50, ry - 70);
    g.lineTo(rx + 50, ry - 70);
    g.lineTo(rx + 12, ry + 12);
    g.lineTo(rx - 12, ry + 12);
    g.closePath();
    g.fill();
    g.fillStyle = '#c69c6c';
    g.beginPath();
    g.moveTo(rx - 50, ry - 70);
    g.lineTo(rx, ry - 50);
    g.lineTo(rx - 12, ry + 12);
    g.fill();
    g.fillStyle = '#e0533f';
    g.fillRect(rx - 22, ry - 22, 44, 8);
    if (!ramo.length) {
      g.fillStyle = 'rgba(90,74,58,.5)';
      g.font = '800 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText('Ramo vacío', rx, ry - 90);
    }
    for (const c of cubos) {
      const f = FLORES[c.i];
      const dy = pul === c ? 3 : 0;
      g.fillStyle = 'rgba(0,0,0,.15)';
      g.beginPath();
      g.roundRect(c.x + 6, c.y + 26, c.w - 12, c.h - 22, 8);
      g.fill();
      for (let q = 0; q < 4; q++) emoji(g, f.e, c.x + c.w * (0.25 + q * 0.17), c.y + 12 + (q % 2) * 6 + dy, 24);
      const gc = g.createLinearGradient(c.x, 0, c.x + c.w, 0);
      gc.addColorStop(0, '#8d959c');
      gc.addColorStop(0.5, '#dfe3e6');
      gc.addColorStop(1, '#8d959c');
      g.fillStyle = gc;
      g.beginPath();
      g.moveTo(c.x + 8, c.y + 24 + dy);
      g.lineTo(c.x + c.w - 8, c.y + 24 + dy);
      g.lineTo(c.x + c.w - 16, c.y + c.h + dy);
      g.lineTo(c.x + 16, c.y + c.h + dy);
      g.closePath();
      g.fill();
      g.fillStyle = f.c;
      g.fillRect(c.x + 14, c.y + 36 + dy, c.w - 28, 6);
    }
    L.boton(quitar, pul === quitar);
    L.boton(entregar, pul === entregar);
    L.efectos(dt);
  });
  cronometro(j, 45, () => { parar(); j.final(`¡${bien} ramos preciosos!`, Math.max(0, Math.min(1, (bien - fallos * 0.5) / 8))); });
}

const DESTINOS = [{ c: '#e0533f', n: 'Madrid' }, { c: '#3c7fd0', n: 'Barcelona' }, { c: '#4fae5a', n: 'Sevilla' }];

export function jugarAlmacen(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let bien = 0, mal = 0;
  j.info('Mete cada paquete en su camión antes de que se caiga de la cinta');
  const cintaY = H * 0.3;
  const camionW = (W - 24) / 3;
  const camiones = DESTINOS.map((d, i) => ({ i, x: 8 + i * (camionW + 4), y: H * 0.56, w: camionW, h: H * 0.3, carga: 0, sale: 0 }));
  let paquetes = [];
  let vuelos = [];
  let desp = 0;
  const nuevo = () => paquetes.push({ d: azar(3), x: -60, tam: 0.85 + Math.random() * 0.35, giro: (Math.random() - 0.5) * 0.15, cae: 0 });
  j.estadoBot = () => { const pq = paquetes.filter(q => !q.cae).sort((a, b) => b.x - a.x)[0]; const c = pq && camiones[pq.d]; return { x: pq ? pq.x : -1, cam: c ? [c.x + c.w / 2, c.y + c.h / 2] : null }; };
  const marcar = () => marcador(j, `📦 ✅ ${bien} · ❌ ${mal}`);
  marcar();
  nuevo();
  let tNuevo = 1.6;
  L.abajo = p => {
    const c = camiones.find(c => L.dentro(p, c));
    const pq = paquetes.filter(q => !q.cae).sort((a, b) => b.x - a.x)[0];
    if (!c || !pq || c.sale > 0) return;
    paquetes = paquetes.filter(q => q !== pq);
    vuelos.push({ ...pq, t: 0, x0: pq.x, y0: cintaY - 26, x1: c.x + c.w / 2, y1: c.y + c.h * 0.45, ok: c.i === pq.d, c });
    s.sonido.pop();
  };
  const caja = (x, y, d, tam, giro, alfa = 1) => {
    g.save();
    g.globalAlpha = alfa;
    g.translate(x, y);
    g.rotate(giro);
    g.scale(tam, tam);
    g.fillStyle = 'rgba(0,0,0,.2)';
    g.fillRect(-24, 22, 52, 6);
    g.fillStyle = '#c99a62';
    g.fillRect(-26, -24, 52, 48);
    g.fillStyle = '#b38652';
    g.fillRect(-26, -24, 52, 10);
    g.fillStyle = 'rgba(255,240,200,.55)';
    g.fillRect(-5, -24, 10, 48);
    g.fillStyle = '#fff';
    g.fillRect(-20, 2, 26, 16);
    g.fillStyle = DESTINOS[d].c;
    g.beginPath();
    g.arc(14, 10, 8, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#555';
    g.fillRect(-17, 6, 18, 2);
    g.fillRect(-17, 11, 14, 2);
    g.restore();
  };
  const parar = bucle(j, dt => {
    const v = 60 + (bien + mal) * 3;
    desp = (desp + v * dt) % 24;
    tNuevo -= dt;
    if (tNuevo <= 0 && paquetes.length < 4) {
      nuevo();
      tNuevo = Math.max(0.9, 1.9 - (bien + mal) * 0.03);
    }
    const suelo = g.createLinearGradient(0, 0, 0, H);
    suelo.addColorStop(0, '#9a9a96');
    suelo.addColorStop(1, '#7a7a76');
    g.fillStyle = suelo;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(240,200,60,.8)';
    for (let x = -20; x < W; x += 40) { g.beginPath(); g.moveTo(x, H * 0.5); g.lineTo(x + 20, H * 0.5); g.lineTo(x + 30, H * 0.53); g.lineTo(x + 10, H * 0.53); g.fill(); }
    g.fillStyle = '#d8d2c6';
    g.fillRect(0, 0, W, H * 0.18);
    g.fillStyle = '#c2b9a8';
    for (let x = 0; x < W; x += 60) g.fillRect(x, 0, 4, H * 0.18);
    g.fillStyle = '#4a4f55';
    g.fillRect(0, cintaY, W, 26);
    g.fillStyle = '#2f3338';
    for (let x = -24 + desp; x < W; x += 24) g.fillRect(x, cintaY + 2, 12, 22);
    g.fillStyle = '#7d848b';
    g.fillRect(0, cintaY + 26, W, 8);
    for (let x = 30; x < W; x += 90) { g.fillStyle = '#5c636a'; g.fillRect(x, cintaY + 34, 10, 40); }
    g.fillStyle = 'rgba(224,83,63,.85)';
    g.beginPath();
    g.moveTo(W - 6, cintaY - 50);
    g.lineTo(W - 22, cintaY - 40);
    g.lineTo(W - 6, cintaY - 30);
    g.fill();
    for (const q of paquetes) {
      if (q.cae) {
        q.cae += dt;
        caja(q.x, cintaY - 26 + q.cae * q.cae * 900, q.d, q.tam, q.giro + q.cae * 4, Math.max(0, 1 - q.cae * 1.5));
        continue;
      }
      q.x += v * dt;
      if (q.x > W - 10) {
        q.cae = 0.001;
        mal++;
        s.sonido.error();
        L.flotar(W - 50, cintaY - 50, '¡Al suelo!', '#d9534f');
        marcar();
      }
    }
    paquetes = paquetes.filter(q => !q.cae || q.cae < 0.7);
    const primero = paquetes.filter(q => !q.cae).sort((a, b) => b.x - a.x)[0];
    for (const q of paquetes) if (!q.cae) caja(q.x, cintaY - 26, q.d, q.tam, q.giro);
    if (primero) {
      g.strokeStyle = `rgba(255,213,79,${0.6 + Math.sin(performance.now() / 120) * 0.3})`;
      g.lineWidth = 4;
      g.strokeRect(primero.x - 32 * primero.tam, cintaY - 56 * primero.tam - 4, 64 * primero.tam, 60 * primero.tam);
    }
    for (const c of camiones) {
      if (c.sale > 0) {
        c.sale += dt;
        if (c.sale > 1.6) { c.sale = 0; c.carga = 0; }
      }
      const dx = c.sale > 0 ? (c.sale < 0.8 ? c.sale * c.sale * 500 : (1.6 - c.sale) * (1.6 - c.sale) * -500) : 0;
      if (c.sale > 0.8) {
        g.save();
        g.translate(0, 0);
      }
      g.save();
      g.translate(dx, 0);
      const d = DESTINOS[c.i];
      g.fillStyle = 'rgba(0,0,0,.2)';
      g.fillRect(c.x + 6, c.y + c.h - 6, c.w - 8, 10);
      g.fillStyle = '#eef0f2';
      g.beginPath();
      g.roundRect(c.x + 4, c.y, c.w - 8, c.h * 0.72, 8);
      g.fill();
      g.fillStyle = '#3a3f45';
      g.fillRect(c.x + 12, c.y + 10, c.w - 24, c.h * 0.55);
      for (let k = 0; k < c.carga; k++) {
        g.fillStyle = k % 2 ? '#c99a62' : '#b38652';
        g.fillRect(c.x + 16 + (k % 3) * ((c.w - 32) / 3), c.y + c.h * 0.48 - Math.floor(k / 3) * 22, (c.w - 36) / 3, 20);
      }
      g.fillStyle = d.c;
      g.fillRect(c.x + 4, c.y + c.h * 0.62, c.w - 8, c.h * 0.1);
      g.fillStyle = '#fff';
      g.font = '900 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(d.n, c.x + c.w / 2, c.y + c.h * 0.67);
      g.fillStyle = '#2b2b30';
      for (const rx of [c.x + c.w * 0.25, c.x + c.w * 0.75]) { g.beginPath(); g.arc(rx, c.y + c.h * 0.78, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9aa0a6'; g.beginPath(); g.arc(rx, c.y + c.h * 0.78, 4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#2b2b30'; }
      g.fillStyle = d.c;
      g.beginPath();
      g.arc(c.x + c.w / 2, c.y - 14, 12, 0, Math.PI * 2);
      g.fill();
      g.restore();
      if (c.sale > 0.8) g.restore();
    }
    for (const f of vuelos) {
      f.t += dt * 2.6;
      const k = Math.min(1, f.t);
      const x = f.x0 + (f.x1 - f.x0) * k, y = f.y0 + (f.y1 - f.y0) * k - Math.sin(k * Math.PI) * 80;
      caja(x, y, f.d, f.tam * (1 - k * 0.4), f.giro + k * 3);
      if (f.t >= 1 && !f.hecho) {
        f.hecho = true;
        if (f.ok) {
          bien++;
          f.c.carga++;
          L.chispa(f.x1, f.y1, '✨', 4, 120);
          if (f.c.carga >= 6) { f.c.sale = 0.001; L.flotar(f.x1, f.y1 - 60, '¡Camión lleno! 🚚', '#3a8f5a'); }
        } else {
          mal++;
          s.sonido.error();
          L.flotar(f.x1, f.y1 - 40, '¡Ese no va ahí!', '#d9534f');
        }
        marcar();
      }
    }
    vuelos = vuelos.filter(f => !f.hecho);
    L.efectos(dt);
  });
  cronometro(j, 40, () => { parar(); j.final(`${bien} paquetes bien enviados`, Math.max(0, Math.min(1, (bien - mal * 0.5) / 26))); });
}

export function jugarFachada(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const colores = ['#f4b3be', '#9cc8b8', '#f2d06b', '#9cb8d9', '#c9a7d9', '#f2b48a'];
  const color = colores[azar(colores.length)];
  j.info('Arrastra el dedo para pintar. ¡Las ventanas no se pintan!');
  const fx = 14, fy = H * 0.12, fw = W - 28, fh = H * 0.8;
  const plantas = 3;
  const filaH = fh / plantas;
  const ventanas = [];
  const cols = 3;
  for (let f = 0; f < plantas; f++) for (let c = 0; c < cols; c++) {
    if (f === plantas - 1 && c === 1) continue;
    const vw = fw / cols * 0.46, vh = filaH * 0.52;
    ventanas.push({ x: fx + fw / cols * (c + 0.5) - vw / 2, y: fy + filaH * f + filaH * 0.2, w: vw, h: vh, cortina: TONOS_CASA[azar(TONOS_CASA.length)], flores: Math.random() < 0.5, mancha: 0 });
  }
  const puerta = { x: fx + fw / 2 - fw * 0.12, y: fy + fh - filaH * 0.7, w: fw * 0.24, h: filaH * 0.7 };
  const huecos = [...ventanas, puerta];
  const pintura = document.createElement('canvas');
  pintura.width = Math.round(W);
  pintura.height = Math.round(H);
  const pg = pintura.getContext('2d');
  const N = 26, M = 30;
  const celdas = new Uint8Array(N * M);
  const esHueco = (x, y) => huecos.some(v => x >= v.x - 3 && x <= v.x + v.w + 3 && y >= v.y - 3 && y <= v.y + v.h + 3);
  const celdaXY = (i, k) => [fx + (i + 0.5) * fw / N, fy + (k + 0.5) * fh / M];
  let total = 0;
  for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) if (!esHueco(...celdaXY(i, k))) total++;
  let manchas = 0, ultimo = null, fin = false, gotas = [];
  const pintarEn = (x, y) => {
    pg.strokeStyle = color;
    pg.lineWidth = 40;
    pg.lineCap = 'round';
    pg.beginPath();
    pg.moveTo(ultimo ? ultimo.x : x, ultimo ? ultimo.y : y);
    pg.lineTo(x, y);
    pg.stroke();
    if (Math.random() < 0.08) gotas.push({ x: x + (Math.random() - 0.5) * 30, y: y + 18, l: 0 });
    ultimo = { x, y };
    for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) {
      if (celdas[i * M + k]) continue;
      const [cx, cy] = celdaXY(i, k);
      if (Math.hypot(cx - x, cy - y) < 20) {
        celdas[i * M + k] = 1;
        if (esHueco(cx, cy)) {
          manchas++;
          const v = huecos.find(v => cx >= v.x - 3 && cx <= v.x + v.w + 3 && cy >= v.y - 3 && cy <= v.y + v.h + 3);
          if (v) v.mancha = 0.5;
          if (manchas % 4 === 1) { s.sonido.error(); L.flotar(x, y - 30, '¡La ventana no!', '#d9534f'); }
        }
      }
    }
  };
  const progreso = () => {
    let hechas = 0;
    for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) if (celdas[i * M + k] && !esHueco(...celdaXY(i, k))) hechas++;
    return hechas / total;
  };
  L.abajo = p => { ultimo = null; pintarEn(p.x, p.y); };
  L.mover = p => { if (L.pulsado && !fin) pintarEn(p.x, p.y); };
  L.arriba = () => {
    const p = progreso();
    marcador(j, `🎨 ${Math.round(p * 100)}% pintado ${manchas ? `· 🪟 ${manchas} manchas` : ''}`);
    if (p >= 0.97 && !fin) acabar();
  };
  j.estadoBot = () => ({ fx, fy, fw, fh, huecos: huecos.map(v => [v.x, v.y, v.w, v.h]) });
  marcador(j, '🎨 0% pintado');
  const parar = bucle(j, dt => {
    cielo(g, W, H);
    g.fillStyle = 'rgba(255,255,255,.85)';
    for (const [x, y, r] of [[0.15, 0.06, 18], [0.24, 0.05, 14], [0.8, 0.08, 16]]) { g.beginPath(); g.arc(W * x, H * y, r, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#a9a092';
    g.fillRect(fx, fy, fw, fh);
    g.fillStyle = 'rgba(80,65,50,.18)';
    for (let k = 0; k < 70; k++) g.fillRect(fx + (k * 97) % fw, fy + (k * 53) % fh, 14, 6);
    g.strokeStyle = 'rgba(60,50,40,.35)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(fx + fw * 0.7, fy + 20); g.lineTo(fx + fw * 0.74, fy + 60); g.lineTo(fx + fw * 0.71, fy + 90);
    g.moveTo(fx + fw * 0.1, fy + fh * 0.5); g.lineTo(fx + fw * 0.16, fy + fh * 0.55);
    g.stroke();
    g.drawImage(pintura, 0, 0, W, H);
    g.fillStyle = '#8a7f72';
    g.fillRect(fx - 6, fy - 12, fw + 12, 14);
    for (let f = 1; f < plantas; f++) { g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(fx, fy + filaH * f - 3, fw, 4); }
    for (const v of huecos) {
      const esPuerta = v === puerta;
      g.fillStyle = esPuerta ? '#6e4a2c' : '#bfe1f2';
      g.fillRect(v.x, v.y, v.w, v.h);
      if (!esPuerta) {
        g.fillStyle = v.cortina;
        g.beginPath();
        g.moveTo(v.x, v.y); g.lineTo(v.x + v.w * 0.3, v.y); g.quadraticCurveTo(v.x + v.w * 0.1, v.y + v.h * 0.5, v.x + v.w * 0.18, v.y + v.h); g.lineTo(v.x, v.y + v.h);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,.5)';
        g.fillRect(v.x + v.w * 0.6, v.y + 6, 5, v.h - 12);
        g.strokeStyle = '#fffaf2';
        g.lineWidth = 5;
        g.strokeRect(v.x, v.y, v.w, v.h);
        g.beginPath();
        g.moveTo(v.x + v.w / 2, v.y);
        g.lineTo(v.x + v.w / 2, v.y + v.h);
        g.stroke();
        if (v.flores) {
          g.fillStyle = '#8a5a3a';
          g.fillRect(v.x - 4, v.y + v.h, v.w + 8, 10);
          for (let q = 0; q < 4; q++) emoji(g, ['🌺', '🌼', '🌸', '🌷'][q], v.x + v.w * (0.12 + q * 0.25), v.y + v.h - 2, 13);
        } else {
          g.fillStyle = '#e7e0d4';
          g.fillRect(v.x - 6, v.y + v.h, v.w + 12, 6);
        }
      } else {
        g.fillStyle = '#e8c070';
        g.beginPath();
        g.arc(v.x + v.w * 0.8, v.y + v.h * 0.55, 3, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#4e3420';
        g.lineWidth = 2;
        g.strokeRect(v.x + 6, v.y + 8, v.w - 12, v.h * 0.4);
      }
      if (v.mancha > 0) {
        v.mancha = Math.max(0, v.mancha - dt);
        g.strokeStyle = `rgba(224,83,63,${v.mancha * 2})`;
        g.lineWidth = 4;
        g.strokeRect(v.x - 2, v.y - 2, v.w + 4, v.h + 4);
      }
    }
    g.fillStyle = color;
    for (const d of gotas) {
      d.l = Math.min(24, d.l + dt * 20);
      g.fillRect(d.x - 2, d.y, 4, d.l);
      g.beginPath();
      g.arc(d.x, d.y + d.l, 3, 0, Math.PI * 2);
      g.fill();
    }
    if (L.puntero && !fin) {
      const { x, y } = L.puntero;
      g.save();
      g.translate(x, y);
      g.fillStyle = color;
      g.beginPath();
      g.roundRect(-24, -10, 48, 20, 8);
      g.fill();
      g.strokeStyle = 'rgba(0,0,0,.25)';
      g.lineWidth = 2;
      g.stroke();
      g.strokeStyle = '#9aa0a6';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(24, 0);
      g.lineTo(32, 0);
      g.lineTo(32, 26);
      g.lineTo(0, 30);
      g.lineTo(0, 60);
      g.stroke();
      g.fillStyle = '#e0a33c';
      g.beginPath();
      g.roundRect(-5, 56, 10, 40, 4);
      g.fill();
      g.restore();
    }
    L.efectos(dt);
  });
  const acabar = () => {
    fin = true;
    parar();
    const p = progreso();
    j.final(`Pared pintada al ${Math.round(p * 100)}%${manchas ? ` (con ${manchas} manchas en las ventanas)` : ''}`, Math.max(0, Math.min(1, p * 1.05 - manchas * 0.02)));
  };
  cronometro(j, 25, acabar);
}

const euros = c => `${(c / 100).toFixed(2).replace('.', ',')} €`;
const PRODUCTOS = ['🍎', '🥖', '🧀', '🥛', '🍫', '🥚', '🍌', '🧃', '🥫', '🍪', '🧻', '🍝', '🥦', '🍅', '🧈'];

function dinero(g, v, x, y, k = 1) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  if (v >= 500) {
    const col = { 500: ['#b9b9b3', '#8d8d86'], 1000: ['#e8a0a0', '#c06060'], 2000: ['#8fb4e0', '#4f7fb8'], 5000: ['#f2b870', '#d0802c'] }[v];
    g.fillStyle = 'rgba(0,0,0,.2)';
    g.fillRect(-27, -14, 58, 32);
    g.fillStyle = col[0];
    g.fillRect(-29, -16, 58, 32);
    g.strokeStyle = col[1];
    g.lineWidth = 2;
    g.strokeRect(-26, -13, 52, 26);
    g.fillStyle = col[1];
    g.beginPath();
    g.arc(-12, 0, 8, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.font = '900 12px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${v / 100}€`, 10, 0);
  } else {
    const r = { 200: 16, 100: 15, 50: 15, 20: 13, 10: 12, 5: 11 }[v];
    const bi = v >= 100;
    const ext = v === 200 ? '#d9d9d2' : bi ? '#e3bf4a' : v >= 10 ? '#e0b84a' : '#c87a3a';
    const int = v === 200 ? '#e3bf4a' : v === 100 ? '#d9d9d2' : ext;
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.beginPath();
    g.arc(2, 2, r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = ext;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = int;
    g.beginPath();
    g.arc(0, 0, r * (bi ? 0.68 : 0.86), 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)';
    g.beginPath();
    g.arc(-r * 0.35, -r * 0.35, r * 0.3, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(60,40,10,.8)';
    g.font = `900 ${bi ? 11 : 10}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(bi ? `${v / 100}€` : `${v}c`, 0, 1);
  }
  g.restore();
}

export function jugarCajero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const VALORES = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5];
  let bien = 0, fallos = 0;
  let precio, paga, cambio, dado = [], productos = [], escaneo = 0, cliente, paciencia = 1, aviso = 0, avisoTxt = '';
  j.info('Toca monedas y billetes hasta dar el cambio exacto');
  const cw = (W - 20) / 5;
  const cajon = VALORES.map((v, i) => ({ v, x: 10 + (i % 5) * cw, y: H - 196 + Math.floor(i / 5) * 66, w: cw - 4, h: 60 }));
  const quitar = { x: 10, y: H - 62, w: W * 0.36, h: 50, texto: '↩️ Quitar' };
  const dar = { x: W * 0.36 + 18, y: H - 62, w: W - W * 0.36 - 28, h: 50, texto: 'Dar cambio', color: '#6cc08a', texto2: '#fff' };
  const nuevo = () => {
    precio = (50 + azar(1900)) * 5;
    const pagos = [500, 1000, 2000, 5000, 10000].filter(p => p > precio);
    paga = pagos[azar(Math.min(2, pagos.length))];
    cambio = paga - precio;
    dado = [];
    productos = Array.from({ length: 2 + azar(4) }, (_, i) => ({ e: PRODUCTOS[azar(PRODUCTOS.length)], x: -40 - i * 50 }));
    escaneo = 0;
    cliente = CLIENTES[azar(CLIENTES.length)];
    paciencia = 1;
  };
  const marcar = () => marcador(j, `🛒 ${bien} clientes${fallos ? ` · 😤 ${fallos}` : ''}`);
  j.estadoBot = () => {
    const out = [];
    let r = cambio;
    for (const c of cajon) while (r >= c.v) { out.push([c.x + c.w / 2, c.y + c.h / 2]); r -= c.v; }
    return { listo: escaneo >= 1, toques: out, dar: [dar.x + dar.w / 2, dar.y + dar.h / 2], dado: dado.length };
  };
  nuevo();
  marcar();
  let pul = null;
  L.abajo = p => {
    const c = cajon.find(c => L.dentro(p, c));
    if (c) {
      pul = c;
      if (escaneo < 1 || dado.length >= 14) return;
      dado.push(c.v);
      s.sonido.tic();
      return;
    }
    if (L.dentro(p, quitar)) { pul = quitar; dado.pop(); s.sonido.pop(); return; }
    if (L.dentro(p, dar)) {
      pul = dar;
      if (escaneo < 1) return;
      const suma = dado.reduce((a, b) => a + b, 0);
      if (suma === cambio) {
        bien++;
        s.sonido.comprar();
        L.flotar(W * 0.78, H * 0.18, paciencia > 0.6 ? '¡Qué rápido! 😊' : '¡Gracias!', '#3a8f5a');
        marcar();
        nuevo();
      } else {
        s.sonido.error();
        aviso = 1.4;
        avisoTxt = suma > cambio ? '¡Me das de más!' : '¡Me falta dinero!';
      }
    }
  };
  L.arriba = () => { pul = null; };
  const parar = bucle(j, dt => {
    aviso = Math.max(0, aviso - dt);
    if (escaneo >= 1) paciencia = Math.max(0, paciencia - dt / 22);
    if (paciencia <= 0) {
      fallos++;
      s.sonido.error();
      L.flotar(W * 0.78, H * 0.18, '¡Me voy! 😤', '#d9534f');
      marcar();
      nuevo();
    }
    paredBonita(g, W, H, 1);
    const cinta = H * 0.34;
    g.fillStyle = '#4a4f55';
    g.fillRect(0, cinta, W, 34);
    g.fillStyle = '#383c41';
    for (let x = (performance.now() / 20) % 20 - 20; x < W; x += 20) if (escaneo < 1) g.fillRect(x, cinta + 2, 10, 30);
    g.fillStyle = '#8d959c';
    g.fillRect(0, cinta + 34, W, 10);
    const lector = W * 0.6;
    g.fillStyle = 'rgba(224,60,60,.5)';
    g.fillRect(lector - 2, cinta - 30, 4, 64);
    g.fillStyle = '#2b2b30';
    g.fillRect(lector - 20, cinta + 30, 40, 8);
    let quedan = false;
    for (const p of productos) {
      if (p.x < lector) {
        p.x += dt * 260;
        quedan = true;
        if (p.x >= lector) { s.sonido.tono && s.sonido.tono(1760, 0, 0.06, { tipo: 'square', volumen: 0.04 }); p.paso = true; }
      } else p.x += dt * 90;
      if (p.x < W + 30) emoji(g, p.e, p.x, cinta + 4, 30);
    }
    if (!quedan && escaneo < 1) escaneo = Math.min(1, escaneo + dt * 3);
    emoji(g, cliente, W * 0.83, H * 0.2, 56);
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath();
    g.roundRect(W * 0.83 - 30, H * 0.2 + 34, 60, 8, 4);
    g.fill();
    g.fillStyle = paciencia > 0.5 ? '#6cc08a' : paciencia > 0.25 ? '#f2a03c' : '#e0533f';
    g.beginPath();
    g.roundRect(W * 0.83 - 30, H * 0.2 + 34, 60 * paciencia, 8, 4);
    g.fill();
    if (aviso > 0) L.bocadillo(W * 0.6, H * 0.08, avisoTxt, W * 0.6);
    g.fillStyle = '#20262b';
    g.beginPath();
    g.roundRect(10, 30, W * 0.6, 92, 10);
    g.fill();
    g.fillStyle = '#9fe0a8';
    g.font = '800 14px ui-monospace, monospace';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    if (escaneo >= 1) {
      g.fillText(`TOTAL   ${euros(precio)}`, 22, 52);
      g.fillText(`PAGA    ${euros(paga)}`, 22, 74);
      g.fillStyle = '#f2d06b';
      g.fillText('CAMBIO  ?', 22, 98);
    } else g.fillText('Pasando productos…', 22, 74);
    const bandeja = { x: 10, y: H * 0.47, w: W - 20, h: H * 0.13 };
    g.fillStyle = '#d9dde0';
    g.beginPath();
    g.roundRect(bandeja.x, bandeja.y, bandeja.w, bandeja.h, 14);
    g.fill();
    g.fillStyle = '#c3c9ce';
    g.beginPath();
    g.roundRect(bandeja.x + 6, bandeja.y + 6, bandeja.w - 12, bandeja.h - 12, 10);
    g.fill();
    if (!dado.length) {
      g.fillStyle = 'rgba(60,60,60,.5)';
      g.font = '800 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(escaneo >= 1 ? 'Toca el dinero para dar el cambio' : 'Espera al total…', W / 2, bandeja.y + bandeja.h / 2);
    }
    dado.forEach((v, i) => dinero(g, v, bandeja.x + 34 + (i % 9) * ((bandeja.w - 60) / 8), bandeja.y + bandeja.h / 2 + (i >= 9 ? 12 : -4) + ((i * 7) % 5) - 2, 0.9));
    const suma = dado.reduce((a, b) => a + b, 0);
    g.fillStyle = '#4b3426';
    g.font = '900 15px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(`Llevas: ${euros(suma)}`, W / 2, bandeja.y + bandeja.h + 16);
    g.fillStyle = '#3a3f45';
    g.beginPath();
    g.roundRect(4, H - 206, W - 8, 146, 12);
    g.fill();
    for (const c of cajon) {
      g.fillStyle = pul === c ? '#5a6168' : '#4b5259';
      g.beginPath();
      g.roundRect(c.x, c.y, c.w, c.h, 8);
      g.fill();
      dinero(g, c.v, c.x + c.w / 2, c.y + c.h / 2 + (pul === c ? 2 : 0), c.v >= 500 ? 0.95 : 1.1);
    }
    L.boton(quitar, pul === quitar);
    L.boton(dar, pul === dar);
    L.efectos(dt);
  });
  cronometro(j, 60, () => { parar(); j.final(`¡${bien} clientes contentos!`, Math.max(0, Math.min(1, (bien - fallos * 0.5) / 6))); });
}

const CAPAS_B = {
  'pan-abajo': { alto: 28, ancho: 1 },
  carne: { alto: 24, ancho: 1.04 },
  queso: { alto: 10, ancho: 1.1 },
  lechuga: { alto: 13, ancho: 1.12 },
  tomate: { alto: 13, ancho: 0.95 },
  cebolla: { alto: 9, ancho: 0.9 },
  'pan-arriba': { alto: 40, ancho: 1 }
};

function capaBurger(g, tipo, x, y, an) {
  const c = CAPAS_B[tipo];
  const w = an * c.ancho;
  g.save();
  g.translate(x, y);
  if (tipo === 'pan-abajo') {
    g.fillStyle = '#d99a52';
    g.beginPath();
    g.roundRect(-w / 2, -c.alto, w, c.alto, [6, 6, 16, 16]);
    g.fill();
    g.fillStyle = '#f2d6a0';
    g.fillRect(-w / 2 + 4, -c.alto, w - 8, 5);
  } else if (tipo === 'pan-arriba') {
    const gr = g.createLinearGradient(0, -c.alto, 0, 0);
    gr.addColorStop(0, '#e8a85a');
    gr.addColorStop(1, '#c9843e');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(-w / 2, 0);
    g.quadraticCurveTo(-w / 2, -c.alto * 1.2, 0, -c.alto * 1.2);
    g.quadraticCurveTo(w / 2, -c.alto * 1.2, w / 2, 0);
    g.closePath();
    g.fill();
    g.fillStyle = '#fff4d8';
    for (let i = 0; i < 9; i++) {
      g.save();
      g.translate(-w * 0.35 + (i % 5) * w * 0.17 + (i > 4 ? w * 0.08 : 0), -c.alto * (i > 4 ? 0.95 : 0.6));
      g.rotate(i);
      g.beginPath();
      g.ellipse(0, 0, 3.5, 1.8, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.fillStyle = 'rgba(255,255,255,.25)';
    g.beginPath();
    g.ellipse(-w * 0.2, -c.alto * 0.9, w * 0.15, 4, -0.2, 0, Math.PI * 2);
    g.fill();
  } else if (tipo === 'carne') {
    g.fillStyle = '#5e3520';
    g.beginPath();
    g.roundRect(-w / 2, -c.alto, w, c.alto, 8);
    g.fill();
    g.strokeStyle = '#3a1f10';
    g.lineWidth = 3;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-w * 0.35 + i * w * 0.2, -c.alto + 3); g.lineTo(-w * 0.3 + i * w * 0.2, -3); g.stroke(); }
  } else if (tipo === 'queso') {
    g.fillStyle = '#f5c43a';
    g.beginPath();
    g.moveTo(-w / 2, -c.alto);
    g.lineTo(w / 2, -c.alto);
    g.lineTo(w / 2, 0);
    g.lineTo(w * 0.3, 0);
    g.lineTo(w * 0.22, 10);
    g.lineTo(w * 0.12, 0);
    g.lineTo(-w * 0.25, 0);
    g.lineTo(-w * 0.32, 9);
    g.lineTo(-w * 0.4, 0);
    g.lineTo(-w / 2, 0);
    g.fill();
  } else if (tipo === 'lechuga') {
    g.fillStyle = '#7cc24e';
    g.beginPath();
    g.moveTo(-w / 2, -c.alto / 2);
    for (let i = 0; i <= 12; i++) g.lineTo(-w / 2 + i * w / 12, -c.alto / 2 + (i % 2 ? 6 : -4));
    for (let i = 12; i >= 0; i--) g.lineTo(-w / 2 + i * w / 12, c.alto / 2 - 4 + (i % 2 ? 4 : -2));
    g.fill();
  } else if (tipo === 'tomate') {
    for (const dx of [-w * 0.26, w * 0.26]) {
      g.fillStyle = '#d83a2e';
      g.beginPath();
      g.roundRect(dx - w * 0.24, -c.alto, w * 0.48, c.alto, 5);
      g.fill();
      g.fillStyle = '#f5a090';
      g.fillRect(dx - w * 0.16, -c.alto + 3, w * 0.32, 3);
    }
  } else if (tipo === 'cebolla') {
    g.strokeStyle = '#e8d0f0';
    g.lineWidth = 4;
    for (const dx of [-w * 0.25, 0, w * 0.25]) { g.beginPath(); g.ellipse(dx, -3, w * 0.13, 4, 0, 0, Math.PI * 2); g.stroke(); }
  }
  g.restore();
}

export function jugarBurger(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let hechas = 0, caidas = 0;
  let receta, capa = 0, x = 0, dir = 1, pila = [], cayendo = null, celebrando = 0, resbala = null;
  const AN = Math.min(150, W * 0.42);
  const platoY = H * 0.82;
  j.info('El ingrediente se mueve: toca para soltarlo encima. ¡Que no se caiga!');
  const nueva = () => {
    const extras = barajar(['queso', 'lechuga', 'tomate', 'cebolla']).slice(0, 2 + azar(2));
    receta = ['pan-abajo', 'carne', ...(Math.random() < 0.3 ? ['queso', 'carne'] : []), ...extras, 'pan-arriba'];
    capa = 0;
    pila = [];
  };
  nueva();
  const marcar = () => marcador(j, `🍔 ${hechas} hamburguesas${caidas ? ` · 💥 ${caidas}` : ''}`);
  marcar();
  j.estadoBot = () => ({ x, base: pila.length ? pila[pila.length - 1].x : 0, libre: !cayendo && !celebrando && !resbala });
  const altura = () => pila.reduce((a, p) => a + CAPAS_B[p.t].alto, 0);
  L.abajo = () => {
    if (cayendo || celebrando || resbala) return;
    cayendo = { t: receta[capa], x, y: H * 0.24, vy: 0 };
  };
  const parar = bucle(j, dt => {
    const vel = 1.25 + hechas * 0.22;
    if (!cayendo && !celebrando && !resbala) {
      x += dir * dt * vel;
      if (x > 1) { x = 1; dir = -1; }
      if (x < -1) { x = -1; dir = 1; }
    }
    paredBonita(g, W, H, 1);
    g.fillStyle = '#2b2b30';
    g.fillRect(0, H * 0.9, W, H * 0.1);
    g.fillStyle = '#c9ced3';
    g.fillRect(0, H * 0.86, W, H * 0.05);
    g.fillStyle = '#fffdf6';
    g.beginPath();
    g.roundRect(W - 128, 28, 118, 26 + receta.length * 19, 6);
    g.fill();
    g.fillStyle = '#5a4a3a';
    g.font = '900 13px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('Pedido:', W - 120, 42);
    const NOMBRES = { 'pan-abajo': 'Pan', carne: 'Carne', queso: 'Queso', lechuga: 'Lechuga', tomate: 'Tomate', cebolla: 'Cebolla', 'pan-arriba': 'Pan' };
    [...receta].reverse().forEach((t, i) => {
      const k = receta.length - 1 - i;
      g.fillStyle = k < capa ? '#6cc08a' : k === capa ? '#e0533f' : '#7a6a5a';
      g.font = `${k === capa ? 900 : 700} 12px system-ui, sans-serif`;
      g.fillText(`${k < capa ? '✓' : k === capa ? '▸' : '·'} ${NOMBRES[t]}`, W - 120, 62 + i * 19);
    });
    const cx = W / 2;
    g.fillStyle = 'rgba(0,0,0,.18)';
    g.beginPath();
    g.ellipse(cx + 6, platoY + 8, AN * 0.75, 12, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#f4f4f0';
    g.beginPath();
    g.ellipse(cx, platoY, AN * 0.75, 14, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#d9d9d2';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(cx, platoY - 1, AN * 0.55, 9, 0, 0, Math.PI * 2);
    g.stroke();
    let y = platoY - 4;
    for (const p of pila) {
      capaBurger(g, p.t, cx + p.x * AN * 0.6, y, AN);
      y -= CAPAS_B[p.t].alto;
    }
    if (resbala) {
      resbala.t += dt;
      resbala.x += resbala.vx * dt;
      resbala.y += resbala.t * 500 * dt;
      g.save();
      g.translate(resbala.x, resbala.y);
      g.rotate(resbala.t * 3 * Math.sign(resbala.vx));
      capaBurger(g, resbala.tipo, 0, 0, AN);
      g.restore();
      if (resbala.t > 0.8) { resbala = null; nueva(); }
    }
    if (celebrando) {
      celebrando -= dt;
      if (celebrando <= 0) { celebrando = 0; nueva(); }
    }
    const tope = platoY - 4 - altura();
    if (!cayendo && !celebrando && !resbala) {
      const gy = H * 0.24;
      g.strokeStyle = '#9aa0a6';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(cx + x * AN * 0.6, 0);
      g.lineTo(cx + x * AN * 0.6, gy - 24);
      g.stroke();
      g.strokeStyle = 'rgba(0,0,0,.12)';
      g.setLineDash([6, 6]);
      g.beginPath();
      g.moveTo(cx + x * AN * 0.6, gy + 6);
      g.lineTo(cx + x * AN * 0.6, tope);
      g.stroke();
      g.setLineDash([]);
      capaBurger(g, receta[capa], cx + x * AN * 0.6, gy, AN);
    }
    if (cayendo) {
      cayendo.vy += 1400 * dt;
      cayendo.y += cayendo.vy * dt;
      if (cayendo.y >= tope) {
        const base = pila.length ? pila[pila.length - 1].x : 0;
        const desv = cayendo.x - base;
        if (Math.abs(desv) > 0.55) {
          caidas++;
          s.sonido.error();
          L.flotar(cx, tope - 40, '¡Se ha caído!', '#d9534f');
          resbala = { tipo: cayendo.t, x: cx + cayendo.x * AN * 0.6, y: tope, vx: Math.sign(desv) * 240, t: 0 };
          marcar();
        } else {
          pila.push({ t: cayendo.t, x: cayendo.x });
          s.sonido.pop();
          if (Math.abs(desv) < 0.12) L.flotar(cx, tope - 30, '¡Perfecto!', '#d69a00');
          capa++;
          if (capa >= receta.length) {
            hechas++;
            s.sonido.arreglo();
            L.chispa(cx, tope - 40, '✨', 8);
            L.flotar(cx, tope - 60, '¡Hamburguesa lista!', '#3a8f5a');
            celebrando = 0.8;
            marcar();
          }
        }
        cayendo = null;
      } else capaBurger(g, cayendo.t, cx + cayendo.x * AN * 0.6, cayendo.y, AN);
    }
    L.efectos(dt);
  });
  cronometro(j, 45, () => { parar(); j.final(`¡${hechas} hamburguesas montadas!`, Math.min(1, (hechas + capa / receta.length) / 4.5)); });
}

export function jugarDJ(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Toca cada carril cuando la nota llegue a la línea');
  const COLS = ['#ff5a6e', '#ffd34a', '#4ab0ff'];
  const tonos = [[523.3, 659.3, 784], [587.3, 740, 880], [659.3, 830.6, 987.8]];
  const notas = [];
  const invitados = Array.from({ length: 9 }, (_, i) => ({ e: ['💃', '🕺', '👰', '🤵', '👵', '👴', '👯', '🧑‍🦱', '👩‍🦰'][i], x: W * (0.08 + (i % 5) * 0.21) + (i > 4 ? W * 0.1 : 0), y: H * (i > 4 ? 0.3 : 0.22), fase: Math.random() * 6 }));
  let t = 0, siguiente = 1, aciertos = 0, total = 0, racha = 0, fallos = 0, animo = 0.5, latido = 0;
  const pista = { x: W * 0.06, w: W * 0.88 };
  const carrilW = pista.w / 3;
  const LINEA = H - 118;
  const vel = Math.max(170, H * 0.33);
  const pads = [0, 1, 2].map(l => ({ l, x: pista.x + l * carrilW + 4, y: H - 90, w: carrilW - 8, h: 80, pulsado: 0 }));
  const golpe = l => {
    pads[l].pulsado = 0.12;
    const n = notas.find(o => o.l === l && !o.hecha && Math.abs(o.y - LINEA) < 38);
    if (n) {
      n.hecha = true;
      aciertos++;
      racha++;
      animo = Math.min(1, animo + 0.06);
      L.chispa(pista.x + (l + 0.5) * carrilW, LINEA, ['🎵', '🎶', '✨'][racha % 3], 4, 140);
      s.sonido.tono(tonos[l][racha % 3], 0, 0.25, { tipo: 'triangle', volumen: 0.06 });
      if (racha && racha % 10 === 0) L.flotar(W / 2, H * 0.4, `¡Racha de ${racha}! 🔥`, '#ff8a3a');
    } else {
      racha = 0;
      fallos++;
      animo = Math.max(0, animo - 0.05);
      s.sonido.tono(150, 0, 0.12, { tipo: 'square', volumen: 0.03 });
    }
  };
  j.estadoBot = () => ({ notas: notas.filter(n => !n.hecha && Math.abs(n.y - LINEA) < 18).map(n => n.l), pads: pads.map(p => [p.x + p.w / 2, p.y + p.h / 2]) });
  L.abajo = p => {
    const pd = pads.find(b => L.dentro(p, b)) || (p.y > H * 0.45 ? pads[Math.max(0, Math.min(2, Math.floor((p.x - pista.x) / carrilW)))] : null);
    if (pd) golpe(pd.l);
  };
  bucle(j, dt => {
    t += dt;
    latido = (t * 2) % 1;
    if (t >= siguiente && t < 28) {
      const l = azar(3);
      notas.push({ l, y: H * 0.36 });
      total++;
      if (Math.random() < 0.18 && t > 6) {
        notas.push({ l: (l + 1 + azar(2)) % 3, y: H * 0.36 });
        total++;
      }
      siguiente = t + Math.max(0.32, 0.75 - t * 0.014);
    }
    const fondo = g.createLinearGradient(0, 0, 0, H);
    fondo.addColorStop(0, '#2a1f45');
    fondo.addColorStop(1, '#15112a');
    g.fillStyle = fondo;
    g.fillRect(0, 0, W, H);
    for (let k = 0; k < 4; k++) {
      const a = t * 0.8 + k * 1.6;
      g.fillStyle = `hsla(${(t * 50 + k * 90) % 360},80%,60%,.12)`;
      g.beginPath();
      g.moveTo(W / 2, 20);
      g.lineTo(W / 2 + Math.cos(a) * W, 20 + Math.abs(Math.sin(a)) * H * 0.5 + H * 0.2);
      g.lineTo(W / 2 + Math.cos(a + 0.25) * W, 20 + Math.abs(Math.sin(a + 0.25)) * H * 0.5 + H * 0.2);
      g.fill();
    }
    g.strokeStyle = '#aaa';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(W / 2, 0);
    g.lineTo(W / 2, 10);
    g.stroke();
    const bola = g.createRadialGradient(W / 2 - 5, 16, 2, W / 2, 22, 16);
    bola.addColorStop(0, '#fff');
    bola.addColorStop(1, '#8a8aa0');
    g.fillStyle = bola;
    g.beginPath();
    g.arc(W / 2, 24, 15, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.7)';
    for (let k = 0; k < 6; k++) { const a = t * 2 + k; g.fillRect(W / 2 + Math.cos(a) * 9 - 1.5, 24 + Math.sin(a * 1.3) * 9 - 1.5, 3, 3); }
    g.fillStyle = '#3a2f5c';
    g.fillRect(0, H * 0.34, W, 4);
    for (const p of invitados) {
      const bote = Math.abs(Math.sin(t * Math.PI * 2 + p.fase)) * (4 + animo * 14);
      const giro = Math.sin(t * Math.PI + p.fase) * animo * 0.3;
      g.save();
      g.translate(p.x, p.y - bote);
      g.rotate(giro);
      emoji(g, p.e, 0, 0, 30 + (p.y > H * 0.25 ? 4 : 0));
      g.restore();
    }
    g.fillStyle = 'rgba(255,255,255,.04)';
    g.fillRect(pista.x, H * 0.36, pista.w, LINEA - H * 0.36 + 40);
    for (let k = 0; k < 3; k++) {
      g.fillStyle = `${COLS[k]}22`;
      g.fillRect(pista.x + k * carrilW + carrilW / 2 - 2, H * 0.36, 4, LINEA - H * 0.36);
      g.strokeStyle = `${COLS[k]}aa`;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(pista.x + (k + 0.5) * carrilW, LINEA, 24 + (1 - latido) * 3, 0, Math.PI * 2);
      g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,.7)';
    g.fillRect(pista.x, LINEA - 1, pista.w, 2);
    for (const n of notas) {
      n.y += vel * dt;
      if (n.hecha) continue;
      const nx = pista.x + (n.l + 0.5) * carrilW;
      g.shadowColor = COLS[n.l];
      g.shadowBlur = 16;
      g.fillStyle = '#18141f';
      g.beginPath();
      g.arc(nx, n.y, 21, 0, Math.PI * 2);
      g.fill();
      g.shadowBlur = 0;
      g.strokeStyle = 'rgba(255,255,255,.18)';
      g.lineWidth = 1;
      for (const r of [16, 12]) { g.beginPath(); g.arc(nx, n.y, r, 0, Math.PI * 2); g.stroke(); }
      g.fillStyle = COLS[n.l];
      g.beginPath();
      g.arc(nx, n.y, 8, 0, Math.PI * 2);
      g.fill();
      if (n.y > LINEA + 40 && !n.perdida) {
        n.perdida = true;
        racha = 0;
        animo = Math.max(0, animo - 0.04);
      }
    }
    for (const p of pads) {
      p.pulsado = Math.max(0, p.pulsado - dt);
      const on = p.pulsado > 0;
      g.fillStyle = '#0d0b14';
      g.beginPath();
      g.roundRect(p.x, p.y + 4, p.w, p.h, 14);
      g.fill();
      const gp = g.createLinearGradient(0, p.y, 0, p.y + p.h);
      gp.addColorStop(0, on ? '#fff' : COLS[p.l]);
      gp.addColorStop(1, `${COLS[p.l]}99`);
      g.fillStyle = gp;
      g.shadowColor = COLS[p.l];
      g.shadowBlur = on ? 24 : 6;
      g.beginPath();
      g.roundRect(p.x, p.y + (on ? 3 : 0), p.w, p.h, 14);
      g.fill();
      g.shadowBlur = 0;
    }
    g.fillStyle = 'rgba(255,255,255,.12)';
    g.beginPath();
    g.roundRect(W * 0.2, H * 0.36 - 18, W * 0.6, 8, 4);
    g.fill();
    g.fillStyle = animo > 0.6 ? '#6cf08a' : animo > 0.3 ? '#ffd34a' : '#ff5a6e';
    g.beginPath();
    g.roundRect(W * 0.2, H * 0.36 - 18, W * 0.6 * animo, 8, 4);
    g.fill();
    L.efectos(dt);
    marcador(j, `🎵 ${aciertos}/${total} · racha ${racha}${racha >= 5 ? ' 🔥' : ''} · ❌ ${fallos}`);
    if (t > 31) {
      j.final(`¡La pista no se ha vaciado! ${aciertos} de ${total} notas · ${fallos} fallos`, total ? Math.max(0, (aciertos - fallos * 0.5) / total) : 0);
      return false;
    }
    j.tiempo(Math.max(0, 1 - t / 31));
  });
}

function hierba(g, x, y, k, t) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.fillStyle = '#5c8a2e';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.32 + Math.sin(t * 3 + i) * 0.05;
    const L = 26 + (i % 3) * 8;
    g.beginPath();
    g.moveTo(-3, 0);
    g.quadraticCurveTo(Math.cos(a - 0.3) * L * 0.5, Math.sin(a - 0.3) * L * 0.5, Math.cos(a) * L, Math.sin(a) * L);
    g.quadraticCurveTo(Math.cos(a + 0.3) * L * 0.5, Math.sin(a + 0.3) * L * 0.5, 3, 0);
    g.fill();
  }
  g.fillStyle = '#d9d050';
  g.beginPath();
  g.arc(-10, -30, 3, 0, Math.PI * 2);
  g.arc(12, -26, 2.5, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function caracol(g, x, y, k, t) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.fillStyle = '#c9b89a';
  g.beginPath();
  g.moveTo(-22, 0);
  g.quadraticCurveTo(-4, -6, 20, -4);
  g.quadraticCurveTo(26, -12, 24, -18);
  g.lineTo(22, -18);
  g.quadraticCurveTo(22, -8, 14, -6);
  g.lineTo(-22, 4);
  g.fill();
  g.strokeStyle = '#a8977a';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(22, -16); g.lineTo(26 + Math.sin(t * 4) * 2, -28);
  g.moveTo(24, -16); g.lineTo(32, -26 + Math.cos(t * 4) * 2);
  g.stroke();
  const gc = g.createRadialGradient(-6, -18, 2, -4, -14, 16);
  gc.addColorStop(0, '#e0a060');
  gc.addColorStop(1, '#8a5428');
  g.fillStyle = gc;
  g.beginPath();
  g.arc(-4, -14, 14, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#6a3e1a';
  g.lineWidth = 2;
  g.beginPath();
  for (let a = 0; a < Math.PI * 5; a += 0.2) { const r = 12 - a * 0.7; g.lineTo(-4 + Math.cos(a) * r, -14 + Math.sin(a) * r); }
  g.stroke();
  g.restore();
}

function tulipan(g, x, y, k, color) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.strokeStyle = '#4f8a3a';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(0, -30);
  g.stroke();
  g.fillStyle = '#5c9a40';
  g.beginPath();
  g.ellipse(-7, -10, 4, 11, -0.5, 0, Math.PI * 2);
  g.ellipse(7, -12, 4, 11, 0.5, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(-10, -32);
  g.quadraticCurveTo(-11, -18, 0, -18);
  g.quadraticCurveTo(11, -18, 10, -32);
  g.lineTo(5, -42);
  g.lineTo(1, -32);
  g.lineTo(-3, -43);
  g.lineTo(-6, -32);
  g.closePath();
  g.fill();
  g.restore();
}

export function jugarJardinero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let puntos = 0, t = 0, sig = 0;
  j.info('Toca las malas hierbas 🌿 y los caracoles 🐌. ¡Las flores 🌷 no!');
  const hoyos = [];
  for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) hoyos.push({ x: W * (0.2 + c * 0.3) + (f % 2 ? 14 : -14), y: H * (0.3 + f * 0.17), cosa: null, sale: 0, quita: null });
  const mariposas = Array.from({ length: 2 }, () => ({ x: Math.random() * W, y: H * 0.2, fase: Math.random() * 6 }));
  const COLS_T = ['#e8323a', '#f5c030', '#8a4ad0', '#ff8a3a', '#f08aa8'];
  j.estadoBot = () => ({ objetivos: hoyos.filter(h => h.cosa && h.cosa.tipo !== 'flor' && h.sale > 0.6 && !h.quita).map(h => [h.x, h.y - 14]) });
  L.abajo = p => {
    const h = hoyos.find(h => h.cosa && !h.quita && Math.hypot(p.x - h.x, p.y - (h.y - 18)) < 42);
    if (!h) return;
    const c = h.cosa;
    if (c.tipo === 'flor') {
      puntos = Math.max(0, puntos - 2);
      s.sonido.error();
      L.flotar(h.x, h.y - 50, '¡La flor no! -2', '#d9534f');
      L.chispa(h.x, h.y - 30, '🥀', 3, 80);
    } else {
      const n = c.tipo === 'caracol' ? 2 : 1;
      puntos += n;
      s.sonido.pop();
      L.flotar(h.x, h.y - 50, `+${n}`, '#3a8f5a');
      if (c.tipo === 'hierba') for (let k = 0; k < 6; k++) L.particulas.push({ x: h.x + (Math.random() - 0.5) * 20, y: h.y, vx: (Math.random() - 0.5) * 120, vy: -100 - Math.random() * 100, vida: 0.8, r: 3, color: '#7a5a3a' });
    }
    h.quita = { t: 0, tipo: c.tipo, color: c.color };
    h.cosa = null;
    marcador(j, `🌿 ${puntos} puntos`);
  };
  marcador(j, '🌿 0 puntos');
  const parar = bucle(j, dt => {
    t += dt;
    for (const h of hoyos) {
      if (h.cosa) {
        h.sale = Math.min(1, h.sale + dt * 6);
        if (t > h.cosa.hasta) { h.cosa = null; h.sale = 0; }
      }
    }
    if (t > sig) {
      sig = t + Math.max(0.3, 0.8 - t * 0.015);
      const libres = hoyos.filter(h => !h.cosa && !h.quita);
      if (libres.length) {
        const h = libres[azar(libres.length)];
        const r = Math.random();
        const tipo = r < 0.6 ? 'hierba' : r < 0.78 ? 'caracol' : 'flor';
        h.cosa = { tipo, hasta: t + (tipo === 'caracol' ? 0.9 : 1.4), color: COLS_T[azar(COLS_T.length)] };
        h.sale = 0;
      }
    }
    const cesped = g.createLinearGradient(0, 0, 0, H);
    cesped.addColorStop(0, '#9fd46a');
    cesped.addColorStop(1, '#6fae45');
    g.fillStyle = cesped;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(60,110,30,.25)';
    for (let i = 0; i < 160; i++) g.fillRect((i * 67) % W, (i * 41) % H, 2, 6);
    g.fillStyle = '#e9dcc0';
    g.fillRect(0, 0, W, H * 0.13);
    g.fillStyle = '#c9b48e';
    for (let x = 0; x < W; x += 22) g.fillRect(x, H * 0.04, 10, H * 0.09);
    g.fillStyle = '#b89c70';
    g.fillRect(0, H * 0.07, W, 5);
    for (const m of mariposas) {
      m.x = (m.x + dt * 30) % (W + 40);
      const my = m.y + Math.sin(t * 2 + m.fase) * 20;
      const ala = Math.abs(Math.sin(t * 12 + m.fase));
      g.fillStyle = '#f5a0c8';
      g.beginPath();
      g.ellipse(m.x - 4, my, 6 * ala + 1, 7, 0, 0, Math.PI * 2);
      g.ellipse(m.x + 4, my, 6 * ala + 1, 7, 0, 0, Math.PI * 2);
      g.fill();
    }
    for (const h of hoyos) {
      g.fillStyle = '#6e4a2c';
      g.beginPath();
      g.ellipse(h.x, h.y, 38, 15, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#4e3420';
      g.beginPath();
      g.ellipse(h.x, h.y + 2, 30, 10, 0, 0, Math.PI * 2);
      g.fill();
      g.save();
      g.beginPath();
      g.rect(h.x - 60, h.y - 90, 120, 92);
      g.clip();
      const k = 1.15;
      const dy = (1 - h.sale) * 50;
      if (h.cosa) {
        if (h.cosa.tipo === 'hierba') hierba(g, h.x, h.y + dy, k, t);
        else if (h.cosa.tipo === 'caracol') caracol(g, h.x, h.y - 2 + dy, k, t);
        else tulipan(g, h.x, h.y + dy, k * 1.1, h.cosa.color);
      }
      g.restore();
      if (h.quita) {
        h.quita.t += dt;
        const q = h.quita;
        g.globalAlpha = Math.max(0, 1 - q.t * 2);
        if (q.tipo === 'hierba') {
          hierba(g, h.x, h.y - q.t * 160, 1.15, t);
          g.strokeStyle = '#a08060';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(h.x, h.y - q.t * 160);
          g.lineTo(h.x - 4, h.y - q.t * 160 + 14);
          g.moveTo(h.x, h.y - q.t * 160);
          g.lineTo(h.x + 5, h.y - q.t * 160 + 12);
          g.stroke();
        } else if (q.tipo === 'caracol') caracol(g, h.x + q.t * 260, h.y - q.t * 200, 1.15, t);
        else tulipan(g, h.x, h.y + q.t * 20, 1.2, '#8a6a5a');
        g.globalAlpha = 1;
        if (q.t > 0.5) h.quita = null;
      }
    }
    L.efectos(dt);
  });
  cronometro(j, 30, () => { parar(); j.final(`¡Jardín impecable! ${puntos} puntos`, Math.min(1, puntos / 30)); });
}

function coche(g, x, y, color, tipo) {
  g.save();
  g.translate(x, y);
  const w = tipo === 'bus' ? 44 : 38, h = tipo === 'bus' ? 96 : 64;
  g.fillStyle = 'rgba(0,0,0,.3)';
  g.beginPath();
  g.roundRect(-w / 2 + 3, -h / 2 + 4, w, h, 10);
  g.fill();
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(-w / 2, -h / 2, w, h, 10);
  g.fill();
  g.fillStyle = 'rgba(30,40,55,.85)';
  if (tipo === 'bus') {
    for (let i = 0; i < 4; i++) g.fillRect(-w / 2 + 5, -h / 2 + 12 + i * 20, w - 10, 12);
  } else {
    g.beginPath();
    g.roundRect(-w / 2 + 5, h / 2 - 22, w - 10, 13, 4);
    g.fill();
    g.beginPath();
    g.roundRect(-w / 2 + 6, -h / 2 + 10, w - 12, 10, 4);
    g.fill();
  }
  g.fillStyle = '#fff6c8';
  g.fillRect(-w / 2 + 4, h / 2 - 4, 8, 3);
  g.fillRect(w / 2 - 12, h / 2 - 4, 8, 3);
  g.fillStyle = '#e0533f';
  g.fillRect(-w / 2 + 4, -h / 2 + 1, 8, 3);
  g.fillRect(w / 2 - 12, -h / 2 + 1, 8, 3);
  g.restore();
}

export function jugarTaxi(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Cambia de carril tocando a los lados o deslizando. Recoge a la gente 🙋 y esquiva el tráfico');
  let carril = 1, xTaxi = 1, t = 0, sig = 0.5, recogidos = 0, choques = 0, golpe = 0, recorrido = 0, muros = 0, atraviesa = 0;
  const cosas = [];
  const via = { x: W * 0.14, w: W * 0.72 };
  const cl = via.w / 3;
  const yTaxi = H - 110;
  const xCarril = c => via.x + (c + 0.5) * cl;
  const mover = d => {
    carril = Math.max(0, Math.min(2, carril + d));
    s.sonido.tic();
  };
  const flechaI = { x: 8, y: H - 64, w: W / 2 - 12, h: 54, texto: '⬅️' , fuente: 24 };
  const flechaD = { x: W / 2 + 4, y: H - 64, w: W / 2 - 12, h: 54, texto: '➡️', fuente: 24 };
  let xIni = null;
  L.abajo = p => {
    if (L.dentro(p, flechaI)) { mover(-1); return; }
    if (L.dentro(p, flechaD)) { mover(1); return; }
    xIni = p.x;
  };
  L.arriba = p => {
    if (xIni === null) return;
    const dx = p.x - xIni;
    if (Math.abs(dx) > 20) mover(Math.sign(dx));
    else mover(p.x < W / 2 ? -1 : 1);
    xIni = null;
  };
  j.estadoBot = () => ({ muros, atraviesa, recogidos, choques, carril, cosas: cosas.map(c => ({ l: c.l, y: c.y, bueno: c.tipo === 'persona' })), yTaxi, izq: [flechaI.x + flechaI.w / 2, flechaI.y + 20], der: [flechaD.x + flechaD.w / 2, flechaD.y + 20] });
  const COLORES = ['#e0533f', '#3c7fd0', '#4fae5a', '#8a4ad0', '#f2f2f2', '#2b2b30'];
  const velDe = (tipo, vel) => (tipo === 'obra' ? vel : vel * 0.55);
  const largo = tipo => (tipo === 'bus' ? 70 : 50);
  const cierra = (lane, tipo, vel) => {
    const obs = cosas.filter(o => o.tipo !== 'persona').map(o => ({ l: o.l, y: o.y, v: velDe(o.tipo, vel), m: largo(o.tipo) }));
    obs.push({ l: lane, y: -60, v: velDe(tipo, vel), m: largo(tipo) });
    for (let k = 0; k <= 90; k++) {
      const dtk = k * 0.04;
      const ocupados = new Set();
      for (const o of obs) {
        const y = o.y + o.v * dtk;
        if (y > yTaxi - 230 - o.m && y < yTaxi + o.m + 20) ocupados.add(o.l);
      }
      if (ocupados.size >= 3) return true;
    }
    for (let k = 0; k <= 90; k++) {
      const dtk = k * 0.04;
      const filas = obs.map(o => ({ l: o.l, y: o.y + o.v * dtk, m: o.m })).filter(o => o.y > yTaxi - 380 && o.y < yTaxi + 60);
      const libre = [0, 1, 2].filter(c => !filas.some(o => o.l === c));
      if (libre.length === 1) {
        const c = libre[0];
        const antes = obs.map(o => ({ l: o.l, y: o.y + o.v * Math.max(0, dtk - 0.5), m: o.m })).filter(o => o.y > yTaxi - 380 && o.y < yTaxi + 60);
        const libreAntes = [0, 1, 2].filter(x => !antes.some(o => o.l === x));
        if (libreAntes.length === 1 && Math.abs(libreAntes[0] - c) === 2) return true;
      }
    }
    return false;
  };
  const personaLibre = (lane, vel) => {
    for (const o of cosas) {
      if (o.l !== lane) continue;
      const vo = o.tipo === 'persona' ? vel : velDe(o.tipo, vel);
      const m = o.tipo === 'persona' ? 70 : largo(o.tipo) + 45;
      for (let k = 0; k <= 100; k++) {
        const dtk = k * 0.04;
        const yp = -60 + vel * dtk;
        if (yp > yTaxi + 70) break;
        if (Math.abs(yp - (o.y + vo * dtk)) < m) return false;
      }
    }
    return true;
  };
  const parar = bucle(j, dt => {
    t += dt;
    const vel = 200 + t * 6;
    recorrido += vel * dt;
    xTaxi += (carril - xTaxi) * Math.min(1, dt * 14);
    golpe = Math.max(0, golpe - dt);
    if (t > sig) {
      sig = t + Math.max(0.42, 0.9 - t * 0.012);
      const r = Math.random();
      let tipo = r < 0.33 ? 'persona' : r < 0.45 ? 'obra' : r < 0.58 ? 'bus' : 'coche';
      let l = azar(3);
      if (tipo !== 'persona') {
        const opciones = barajar([0, 1, 2]).filter(c => !cierra(c, tipo, vel));
        if (opciones.length) l = opciones[0];
        else tipo = null;
      }
      if (tipo === 'persona') {
        const libres = barajar([0, 1, 2]).filter(c => personaLibre(c, vel));
        if (libres.length) l = libres[0];
        else tipo = null;
      }
      if (tipo) cosas.push({ l, y: -60, tipo, color: COLORES[azar(COLORES.length)], e: ['🙋', '🙋‍♂️', '🧑‍💼', '👵'][azar(4)] });
      else sig = t + 0.15;
    }
    const enFila = new Set(cosas.filter(o => o.tipo !== 'persona' && Math.abs(o.y - yTaxi) < largo(o.tipo) + 10).map(o => o.l));
    if (enFila.size >= 3) muros++;
    for (const p2 of cosas) if (p2.tipo === 'persona' && cosas.some(o => o.tipo !== 'persona' && o.l === p2.l && Math.abs(o.y - p2.y) < largo(o.tipo) + 20)) atraviesa++;
    g.fillStyle = '#d9cfbf';
    g.fillRect(0, 0, W, H);
    for (const lado of [0, 1]) {
      const x0 = lado ? via.x + via.w : 0;
      const ancho = lado ? W - x0 : via.x;
      for (let k = -1; k < H / 110 + 2; k++) {
        const y = k * 110 + (recorrido % 110);
        g.fillStyle = ['#c97b5a', '#e0b070', '#8fb4c8', '#b89acb'][(k + 40 + lado + Math.floor(recorrido / 110)) % 4];
        g.fillRect(lado ? x0 + 10 : 0, y + 6, ancho - 10, 96);
        g.fillStyle = 'rgba(255,255,255,.35)';
        g.fillRect(lado ? x0 + 16 : 6, y + 14, ancho - 22, 10);
      }
      g.fillStyle = '#bfb6a6';
      g.fillRect(lado ? x0 : x0 + ancho - 10, 0, 10, H);
    }
    g.fillStyle = '#55575d';
    g.fillRect(via.x, 0, via.w, H);
    g.fillStyle = '#f2efe9';
    for (let k = -1; k < H / 60 + 1; k++) {
      const y = k * 60 + (recorrido % 60);
      g.fillRect(via.x + cl - 3, y, 6, 30);
      g.fillRect(via.x + cl * 2 - 3, y, 6, 30);
    }
    for (const c of [...cosas]) {
      c.y += (c.tipo === 'persona' ? vel : velDe(c.tipo, vel)) * dt;
      if (c.y > H + 60) { cosas.splice(cosas.indexOf(c), 1); continue; }
      const x = xCarril(c.l);
      if (Math.abs(c.y - yTaxi) < (c.tipo === 'bus' ? 70 : 50) && Math.abs(c.l - xTaxi) < 0.5) {
        cosas.splice(cosas.indexOf(c), 1);
        if (c.tipo === 'persona') {
          recogidos++;
          s.sonido.comprar();
          L.flotar(x, yTaxi - 60, '¡Carrera! +🪙', '#3a8f5a');
          L.chispa(x, yTaxi - 30, '🪙', 4);
        } else if (!golpe) {
          choques++;
          golpe = 1;
          s.sonido.claxon();
          L.flotar(x, yTaxi - 60, '¡Pi pi! 💥', '#d9534f');
        }
        continue;
      }
      if (c.tipo === 'persona') {
        g.fillStyle = 'rgba(255,213,79,.35)';
        g.beginPath();
        g.ellipse(x, c.y + 18, 24, 8, 0, 0, Math.PI * 2);
        g.fill();
        emoji(g, c.e, x, c.y, 34);
        g.fillStyle = '#fff';
        g.font = '900 10px system-ui, sans-serif';
        g.fillText('TAXI!', x, c.y - 26);
      } else if (c.tipo === 'obra') {
        g.fillStyle = '#f28c28';
        g.beginPath();
        g.moveTo(x, c.y - 22); g.lineTo(x + 16, c.y + 18); g.lineTo(x - 16, c.y + 18);
        g.fill();
        g.fillStyle = '#fff';
        g.fillRect(x - 10, c.y, 20, 5);
        g.fillStyle = '#f2c230';
        g.fillRect(x - 30, c.y + 16, 60, 8);
      } else coche(g, x, c.y, c.color, c.tipo);
    }
    g.globalAlpha = golpe && Math.floor(golpe * 10) % 2 ? 0.4 : 1;
    const tx = via.x + (xTaxi + 0.5) * cl;
    coche(g, tx, yTaxi, '#f5c518', 'taxi');
    g.fillStyle = '#2b2b30';
    g.fillRect(tx - 9, yTaxi - 4, 18, 8);
    g.fillStyle = '#f5c518';
    g.font = '900 7px system-ui, sans-serif';
    g.fillText('TAXI', tx, yTaxi);
    g.fillStyle = 'rgba(0,0,0,.6)';
    for (let i = 0; i < 4; i++) g.fillRect(tx - 19 + (i % 2) * 6, yTaxi + 22 + Math.floor(i / 2) * 4, 3, 3);
    g.globalAlpha = 1;
    L.boton(flechaI);
    L.boton(flechaD);
    L.efectos(dt);
    marcador(j, `🙋 ${recogidos} pasajeros · 💥 ${choques}`);
  });
  cronometro(j, 35, () => { parar(); j.final(`${recogidos} carreras hechas${choques ? ` y ${choques} sustos` : ' sin un rasguño'}`, Math.max(0, Math.min(1, recogidos / 12 - choques * 0.08))); });
}

const ANIMALES_F = [
  { e: '🐦', modo: 'vuela', vel: 0.46, amp: 0.1, alto: 0.52 },
  { e: '🦋', modo: 'revolotea', vel: 0.32, amp: 0.07, alto: 0.54 },
  { e: '🐿️', modo: 'salta', vel: 0.43, amp: 0.08, alto: 0.6 },
  { e: '🦊', modo: 'anda', vel: 0.38, amp: 0.01, alto: 0.58 },
  { e: '🦔', modo: 'anda', vel: 0.26, amp: 0.01, alto: 0.6 },
  { e: '🐝', modo: 'revolotea', vel: 0.49, amp: 0.09, alto: 0.52 },
  { e: '🦉', modo: 'vuela', vel: 0.38, amp: 0.07, alto: 0.5 },
  { e: '🐇', modo: 'salta', vel: 0.49, amp: 0.09, alto: 0.6 },
  { e: '🦌', modo: 'anda', vel: 0.32, amp: 0.01, alto: 0.56, raro: true }
];

function arbol(g, x, y, k, tono) {
  g.fillStyle = '#6b4a2c';
  g.fillRect(x - 5 * k, y - 40 * k, 10 * k, 40 * k);
  g.fillStyle = tono;
  for (const [dx, dy, r] of [[0, -70, 30], [-20, -52, 24], [20, -52, 24], [0, -95, 22]]) {
    g.beginPath();
    g.arc(x + dx * k, y + dy * k, r * k, 0, Math.PI * 2);
    g.fill();
  }
}

function pino(g, x, y, k, tono) {
  g.fillStyle = '#5a3e26';
  g.fillRect(x - 4 * k, y - 16 * k, 8 * k, 16 * k);
  g.fillStyle = tono;
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.moveTo(x - (34 - i * 8) * k, y - (14 + i * 26) * k);
    g.lineTo(x + (34 - i * 8) * k, y - (14 + i * 26) * k);
    g.lineTo(x, y - (60 + i * 26) * k);
    g.fill();
  }
}

export function jugarFotografo(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let fotos = 0, calidad = 0, animal, flash = 0, carrete = [];
  j.info('Cuando el animal pase por el centro del visor, ¡dispara! Tienes 10 fotos');
  const esc = { x: 0, y: 30, w: W, h: H * 0.62 };
  const visor = { x: W / 2, y: esc.y + esc.h * 0.56, r: Math.min(W, esc.h) * 0.2 };
  const boton = { x: W / 2 - 90, y: H - 70, w: 180, h: 58, texto: '📸 Disparar', color: '#6cc08a', texto2: '#fff', fuente: 20 };
  const nuevo = () => {
    const raro = fotos >= 3 && Math.random() < 0.12;
    const tipo = raro ? ANIMALES_F[8] : ANIMALES_F[azar(8)];
    const dir = Math.random() < 0.5 ? 1 : -1;
    animal = { ...tipo, t: 0, dir, x: dir > 0 ? -0.06 : 1.06, fase: Math.random() * 6, y: tipo.alto };
  };
  nuevo();
  const posAnimal = () => ({ x: esc.x + animal.x * esc.w, y: esc.y + animal.y * esc.h });
  const decorado = Array.from({ length: 9 }, (_, i) => ({ x: (i / 8) * W + (Math.random() - 0.5) * 30, k: 0.7 + Math.random() * 0.5, pino: Math.random() < 0.5, tono: ['#3f8a4a', '#4e9a55', '#2f7a42'][azar(3)] }));
  j.estadoBot = () => { const p = posAnimal(); return { dx: p.x - visor.x, dy: p.y - visor.y, vx: animal.dir * animal.vel * esc.w, boton: [boton.x + boton.w / 2, boton.y + boton.h / 2] }; };
  marcador(j, '📷 0/10 fotos');
  let pul = false;
  L.abajo = p => {
    if (!L.dentro(p, boton) || fotos >= 10) return;
    pul = true;
    const a = posAnimal();
    const d = Math.hypot(a.x - visor.x, a.y - visor.y) / visor.r;
    const q = Math.max(0, Math.min(1, 1.15 - d));
    const bonus = animal.raro && q > 0.3 ? 1 : 0;
    calidad += Math.min(1, q + bonus * 0.5);
    fotos++;
    flash = 1;
    s.sonido.tono(1800, 0, 0.05, { tipo: 'square', volumen: 0.04 });
    carrete.push({ e: q > 0.3 ? animal.e : '🌫️', q, raro: bonus });
    L.flotar(visor.x, visor.y - visor.r - 16, q > 0.8 ? (bonus ? '¡Foto del año! 🦌' : '¡Fotaza!') : q > 0.3 ? '¡Buena!' : 'Movida…', q > 0.3 ? '#3a8f5a' : '#d9534f');
    marcador(j, `📷 ${fotos}/10 fotos`);
    if (q > 0.3) nuevo();
    if (fotos >= 10) {
      parar();
      pararReloj();
      setTimeout(() => j.final(`Reportaje terminado: ${Math.round(Math.min(1, calidad / 10) * 100)}% de calidad`, Math.min(1, calidad / 10)), 600);
    }
  };
  L.arriba = () => { pul = false; };
  const parar = bucle(j, dt => {
    animal.t += dt;
    animal.x += animal.dir * animal.vel * dt * (1 + fotos * 0.06);
    const T = animal.t * 3 + animal.fase;
    if (animal.modo === 'salta') animal.y = animal.alto - Math.abs(Math.sin(T * 1.3)) * animal.amp;
    else if (animal.modo === 'revolotea') animal.y = animal.alto + Math.sin(T * 2.2) * animal.amp + Math.sin(T * 0.7) * animal.amp * 0.5;
    else animal.y = animal.alto + Math.sin(T) * animal.amp;
    if (animal.x < -0.15 || animal.x > 1.15) nuevo();
    const cielo2 = g.createLinearGradient(0, esc.y, 0, esc.y + esc.h);
    cielo2.addColorStop(0, '#9fd4f0');
    cielo2.addColorStop(1, '#e8f5e0');
    g.fillStyle = cielo2;
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#b9d9a0';
    g.beginPath();
    g.moveTo(0, esc.y + esc.h * 0.55);
    for (let x = 0; x <= W; x += 20) g.lineTo(x, esc.y + esc.h * 0.5 + Math.sin(x * 0.012) * 18);
    g.lineTo(W, esc.y + esc.h);
    g.lineTo(0, esc.y + esc.h);
    g.fill();
    for (const d of decorado.slice(0, 5)) d.pino ? pino(g, d.x, esc.y + esc.h * 0.62, d.k * 0.8, '#6aa86a') : arbol(g, d.x, esc.y + esc.h * 0.62, d.k * 0.8, '#7ab872');
    g.fillStyle = '#7fbf5a';
    g.fillRect(0, esc.y + esc.h * 0.62, W, esc.h * 0.38);
    for (const d of decorado.slice(5)) d.pino ? pino(g, d.x, esc.y + esc.h * 0.8, d.k, d.tono) : arbol(g, d.x, esc.y + esc.h * 0.8, d.k, d.tono);
    const a = posAnimal();
    g.save();
    g.translate(a.x, a.y);
    if (animal.dir > 0) g.scale(-1, 1);
    if (animal.raro) { g.shadowColor = '#ffd54f'; g.shadowBlur = 18; }
    emoji(g, animal.e, 0, 0, animal.modo === 'revolotea' ? 30 : 40);
    g.restore();
    g.fillStyle = '#4e9a3a';
    for (let i = 0; i < 7; i++) { g.beginPath(); g.arc((i * 61 + 20) % W, esc.y + esc.h * 0.95, 26, Math.PI, 0); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.28)';
    g.beginPath();
    g.rect(0, esc.y, W, esc.h);
    g.arc(visor.x, visor.y, visor.r * 1.35, 0, Math.PI * 2, true);
    g.fill();
    const d = Math.hypot(a.x - visor.x, a.y - visor.y) / visor.r;
    const enfoque = d < 0.45 ? '#6cf08a' : d < 1 ? '#ffd34a' : '#ffffff';
    g.strokeStyle = enfoque;
    g.lineWidth = 3;
    const r = visor.r;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      g.beginPath();
      g.moveTo(visor.x + sx * r, visor.y + sy * r * 0.6);
      g.lineTo(visor.x + sx * r, visor.y + sy * r);
      g.lineTo(visor.x + sx * r * 0.6, visor.y + sy * r);
      g.stroke();
    }
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(visor.x - 10, visor.y); g.lineTo(visor.x + 10, visor.y);
    g.moveTo(visor.x, visor.y - 10); g.lineTo(visor.x, visor.y + 10);
    g.stroke();
    g.beginPath();
    g.arc(visor.x, visor.y, r * 0.45, 0, Math.PI * 2);
    g.stroke();
    if (flash > 0) {
      flash = Math.max(0, flash - dt * 3);
      g.fillStyle = `rgba(255,255,255,${flash})`;
      g.fillRect(0, esc.y, W, esc.h);
    }
    g.fillStyle = '#2b2b30';
    g.fillRect(0, esc.y + esc.h, W, H - esc.y - esc.h);
    const pw = (W - 20) / 10;
    carrete.forEach((c, i) => {
      const x = 10 + i * pw, y = esc.y + esc.h + 12;
      g.fillStyle = '#fff';
      g.fillRect(x + 2, y, pw - 4, pw + 8);
      g.fillStyle = c.q > 0.7 ? '#bfe6c8' : c.q > 0.3 ? '#f5e3a8' : '#d9d9d9';
      g.fillRect(x + 4, y + 2, pw - 8, pw - 6);
      emoji(g, c.e, x + pw / 2, y + pw / 2 - 2, pw * 0.55);
    });
    for (let i = carrete.length; i < 10; i++) {
      g.strokeStyle = 'rgba(255,255,255,.25)';
      g.setLineDash([3, 3]);
      g.strokeRect(10 + i * pw + 2, esc.y + esc.h + 12, pw - 4, pw + 8);
      g.setLineDash([]);
    }
    L.boton(boton, pul);
    L.efectos(dt);
  });
  const pararReloj = cronometro(j, 45, () => { parar(); if (fotos < 10) j.final(`Se acabó la luz… ${fotos} fotos hechas`, Math.min(1, calidad / 10)); });
}

const TOPS = [
  { e: '🍓', c: '#f4b3be', f: 523.3 }, { e: '🍫', c: '#c8a07a', f: 659.3 },
  { e: '🍒', c: '#f08080', f: 784 }, { e: '🥝', c: '#b8dc90', f: 392 }
];

export function jugarPastelero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const sec = [];
  let paso = 0, mostrando = true, nivel = 0, fin = false, encendido = [-1, 0], estado = 'Mira…', sacudida = 0;
  const puestos = [];
  j.info('Mira el orden en que se encienden y repítelo. Cada tarta lleva un adorno más');
  const bw = (W - 36) / 2, bh = Math.min(96, H * 0.15);
  const cuencos = TOPS.map((t, i) => ({ i, x: 12 + (i % 2) * (bw + 12), y: H - 2 * bh - 26 + Math.floor(i / 2) * (bh + 10), w: bw, h: bh }));
  const tarta = { x: W / 2, y: H * 0.42, r: Math.min(W * 0.36, 130) };
  const encender = i => {
    encendido = [i, 0.32];
    s.sonido.tono(TOPS[i].f, 0, 0.3, { tipo: 'sine', volumen: 0.08 });
  };
  const ronda = () => {
    sec.push(azar(4));
    paso = 0;
    mostrando = true;
    estado = 'Mira…';
    puestos.length = 0;
    marcador(j, `🎂 Tarta ${sec.length}`);
    const ms = Math.max(330, 600 - sec.length * 30);
    sec.forEach((i, k) => setTimeout(() => { if (!fin) encender(i); }, 600 + k * ms));
    setTimeout(() => { mostrando = false; estado = '¡Tu turno!'; }, 600 + sec.length * ms);
  };
  j.estadoBot = () => ({ mostrando, sec: sec.slice(paso), cuencos: cuencos.map(c => [c.x + c.w / 2, c.y + c.h / 2]) });
  L.abajo = p => {
    if (mostrando || fin) return;
    const c = cuencos.find(c => L.dentro(p, c));
    if (!c) return;
    encender(c.i);
    if (sec[paso] !== c.i) {
      fin = true;
      s.sonido.error();
      sacudida = 0.6;
      estado = '¡Oh, no!';
      L.chispa(tarta.x, tarta.y, '💥', 6);
      setTimeout(() => j.final(`¡Has decorado ${nivel} tartas seguidas!`, Math.min(1, nivel / 9)), 900);
      return;
    }
    const a = (paso / Math.max(1, sec.length)) * Math.PI * 2 - Math.PI / 2;
    puestos.push({ i: c.i, a, t: 0 });
    paso++;
    if (paso >= sec.length) {
      nivel++;
      s.sonido.arreglo();
      mostrando = true;
      estado = '¡Perfecta!';
      L.chispa(tarta.x, tarta.y - 40, '✨', 8);
      if (nivel >= 12) {
        fin = true;
        setTimeout(() => j.final('¡Pastelero estrella! 12 tartas perfectas', 1), 700);
        return;
      }
      setTimeout(ronda, 900);
    }
  };
  bucle(j, dt => {
    if (encendido[1] > 0) encendido[1] -= dt;
    sacudida = Math.max(0, sacudida - dt);
    paredBonita(g, W, H, 0);
    g.fillStyle = '#f2e6d8';
    g.fillRect(0, H * 0.55, W, H);
    g.fillStyle = 'rgba(0,0,0,.08)';
    g.fillRect(0, H * 0.55, W, 4);
    const tx = tarta.x + Math.sin(sacudida * 60) * 6 * sacudida, ty = tarta.y, r = tarta.r;
    g.fillStyle = '#d9dde0';
    g.beginPath();
    g.ellipse(tx, ty + r * 0.75, r * 1.15, r * 0.22, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#c3c9ce';
    g.fillRect(tx - 8, ty + r * 0.78, 16, r * 0.45);
    g.beginPath();
    g.ellipse(tx, ty + r * 1.22, r * 0.5, r * 0.1, 0, 0, Math.PI * 2);
    g.fill();
    const gt = g.createLinearGradient(tx - r, 0, tx + r, 0);
    gt.addColorStop(0, '#e8b48a');
    gt.addColorStop(0.5, '#f5cfa8');
    gt.addColorStop(1, '#d9a070');
    g.fillStyle = gt;
    g.fillRect(tx - r, ty, r * 2, r * 0.7);
    g.beginPath();
    g.ellipse(tx, ty + r * 0.7, r, r * 0.25, 0, 0, Math.PI);
    g.fill();
    g.fillStyle = '#f7c8d4';
    g.fillRect(tx - r, ty + r * 0.3, r * 2, r * 0.1);
    g.fillStyle = '#fff4f6';
    g.beginPath();
    g.ellipse(tx, ty, r, r * 0.25, 0, 0, Math.PI * 2);
    g.fill();
    for (let k = 0; k < 10; k++) {
      const xx = tx - r + (k + 0.5) * (r * 2 / 10);
      g.beginPath();
      g.ellipse(xx, ty + 4, r * 0.1, 7 + (k % 3) * 3, 0, 0, Math.PI);
      g.fill();
    }
    for (const p of puestos) {
      p.t = Math.min(1, p.t + dt * 5);
      const px = tx + Math.cos(p.a) * r * 0.62, py = ty + Math.sin(p.a) * r * 0.16 - (1 - p.t) * 40;
      emoji(g, TOPS[p.i].e, px, py - 6, 26);
    }
    if (mostrando && encendido[1] > 0 && encendido[0] >= 0) emoji(g, TOPS[encendido[0]].e, tx, ty - 30 - encendido[1] * 60, 36);
    g.fillStyle = 'rgba(255,255,255,.92)';
    g.beginPath();
    g.roundRect(W / 2 - 70, 34, 140, 34, 17);
    g.fill();
    g.fillStyle = estado === '¡Tu turno!' ? '#3a8f5a' : estado === '¡Oh, no!' ? '#d9534f' : '#5a4a3a';
    g.font = '900 17px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(estado, W / 2, 51);
    for (const c of cuencos) {
      const on = encendido[0] === c.i && encendido[1] > 0;
      const t = TOPS[c.i];
      g.fillStyle = 'rgba(0,0,0,.15)';
      g.beginPath();
      g.roundRect(c.x, c.y + 5, c.w, c.h, 22);
      g.fill();
      g.fillStyle = on ? '#fff' : t.c;
      if (on) { g.shadowColor = t.c; g.shadowBlur = 24; }
      g.beginPath();
      g.roundRect(c.x, c.y + (on ? 3 : 0), c.w, c.h, 22);
      g.fill();
      g.shadowBlur = 0;
      g.fillStyle = 'rgba(255,255,255,.6)';
      g.beginPath();
      g.ellipse(c.x + c.w / 2, c.y + c.h * 0.62 + (on ? 3 : 0), c.w * 0.36, c.h * 0.22, 0, 0, Math.PI * 2);
      g.fill();
      for (let q = 0; q < 3; q++) emoji(g, t.e, c.x + c.w / 2 + (q - 1) * 22, c.y + c.h * 0.45 + (q === 1 ? -6 : 0) + (on ? 3 : 0), on ? 34 : 30);
    }
    L.efectos(dt);
  });
  ronda();
}

const COLORES_LIBRO = [['#e58f9e', '#c9707f'], ['#5a9fd6', '#3f7fb5'], ['#6cc08a', '#4e9d6b'], ['#f2c15b', '#d29f3a'], ['#a070d8', '#7d52b5'], ['#f08c2a', '#c96d18'], ['#9c6b45', '#7a5034'], ['#5ac8d8', '#3ea5b4'], ['#e06b5a', '#b94e40']];
const hashS = t => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

function libro(g, b, x, y, alzado = false) {
  const [fondo, lomo] = COLORES_LIBRO[hashS(b.c) % COLORES_LIBRO.length];
  g.save();
  g.translate(x, y);
  if (alzado) { g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 12; g.shadowOffsetY = 6; }
  g.fillStyle = fondo;
  g.beginPath();
  g.roundRect(-b.w / 2, -b.h, b.w, b.h, 3);
  g.fill();
  g.shadowBlur = 0;
  g.shadowOffsetY = 0;
  g.fillStyle = lomo;
  g.fillRect(-b.w / 2, -b.h + 8, b.w, 4);
  g.fillRect(-b.w / 2, -10, b.w, 4);
  g.fillStyle = 'rgba(255,255,255,.25)';
  g.fillRect(-b.w / 2 + 3, -b.h + 2, 3, b.h - 4);
  g.fillStyle = '#fffaf0';
  g.beginPath();
  g.roundRect(-b.w / 2 + 3, -b.h / 2 - 9, b.w - 6, 18, 3);
  g.fill();
  g.fillStyle = '#2b2b30';
  g.font = `900 ${b.c.length > 2 ? 10 : 12}px system-ui, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(b.c, 0, -b.h / 2);
  g.restore();
}

export function jugarBiblioteca(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  let colocados = 0, fallos = 0, estanterias = 0, pendientes = [], modoLetras = false, carro = [], puestos = [], cogido = null, completa = 0, aviso = 0, avisoTxt = '';
  j.info('Arrastra los libros del carrito a la estantería en orden, de menor a mayor. ¡Si te equivocas pierdes puntos!');
  const valor = c => (modoLetras ? c.charCodeAt(0) * 1000 + Number(c.slice(1)) : Number(c));
  const carroY = H * 0.43, estY = H * 0.8;
  const marcar = () => marcador(j, `📚 ${estanterias} estanterías · ✅ ${colocados} · ❌ ${fallos}`);
  const colocar = () => {
    const n = carro.length;
    const total = carro.reduce((a, b) => a + b.w + 6, 0);
    let x = W / 2 - total / 2;
    for (const b of carro) { b.hx = x + b.w / 2; b.hy = carroY; x += b.w + 6; if (b.x === undefined) { b.x = b.hx; b.y = b.hy; } }
    void n;
  };
  const nueva = () => {
    modoLetras = estanterias >= 2;
    const n = 6 + Math.min(3, estanterias);
    const set = new Set();
    while (set.size < n) {
      if (modoLetras) set.add(`${'ABCD'[azar(estanterias >= 4 ? 4 : 3)]}${1 + azar(30)}`);
      else set.add(String(1 + azar(estanterias ? 99 : 40)));
    }
    pendientes = [...set].sort((a, b) => valor(a) - valor(b));
    carro = barajar([...set]).map(c => ({ c, w: Math.min(34 + hashS(c + 'w') % 10, (W - 60) / n - 6), h: 78 + hashS(c + 'h') % 34 }));
    puestos = [];
    colocar();
    marcar();
  };
  j.estadoBot = () => { const b = carro.find(x => x.c === pendientes[0]); return b && !cogido ? { desde: [b.hx, b.hy - b.h / 2], hasta: [W / 2, estY - 40] } : null; };
  L.abajo = p => {
    if (completa > 0) return;
    const b = [...carro].reverse().find(b => Math.abs(p.x - b.x) < b.w / 2 + 4 && p.y < b.y + 6 && p.y > b.y - b.h - 6);
    if (!b) return;
    cogido = { b, dx: p.x - b.x, dy: p.y - b.y };
    s.sonido.tic();
  };
  L.mover = p => {
    if (!cogido) return;
    cogido.b.x = p.x - cogido.dx;
    cogido.b.y = p.y - cogido.dy;
  };
  L.arriba = p => {
    if (!cogido) return;
    const b = cogido.b;
    cogido = null;
    if (p.y < estY - 140 || p.y > estY + 40) return;
    if (b.c === pendientes[0]) {
      pendientes.shift();
      colocados++;
      carro = carro.filter(x => x !== b);
      puestos.push(b);
      s.sonido.tono(520 + colocados % 8 * 60, 0, 0.12, { tipo: 'triangle', volumen: 0.06 });
      colocar();
      if (!pendientes.length) {
        estanterias++;
        s.sonido.arreglo();
        completa = 0.8;
        L.flotar(W / 2, estY - 150, '¡Estantería ordenada!', '#3a8f5a');
      }
    } else {
      fallos++;
      s.sonido.error();
      aviso = 1.6;
      avisoTxt = modoLetras ? 'Primero la letra más baja, luego el número' : '¡Ese no toca! Busca el más pequeño';
    }
    marcar();
  };
  nueva();
  const parar = bucle(j, dt => {
    aviso = Math.max(0, aviso - dt);
    if (completa > 0) { completa -= dt; if (completa <= 0) nueva(); }
    g.fillStyle = '#e9dcc6';
    g.fillRect(0, 0, W, H);
    for (let f = 0; f < 3; f++) {
      const y = 70 + f * 52;
      g.fillStyle = '#8a6040';
      g.fillRect(0, y, W, 8);
      for (let x = 4, k = 0; x < W - 10; k++) {
        const w = 10 + (k * 7) % 9, h = 30 + (k * 13) % 14;
        g.fillStyle = ['#b8737f', '#6f8fb0', '#7aa884', '#c9a85a', '#8f76b0', '#b07a52'][(k + f) % 6];
        g.globalAlpha = 0.55;
        g.fillRect(x, y - h, w, h);
        g.globalAlpha = 1;
        x += w + 2;
      }
    }
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.beginPath();
    g.roundRect(14, 28, W - 28, 28, 14);
    g.fill();
    g.fillStyle = '#5a4a3a';
    g.font = '800 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(modoLetras ? '🔤 Primero por letra (A, B, C…) y luego por número' : '🔢 Del número más pequeño al más grande', W / 2, 42, W - 40);
    g.fillStyle = '#9c6b45';
    g.beginPath();
    g.roundRect(18, carroY, W - 36, 22, 6);
    g.fill();
    g.fillStyle = '#7a5034';
    g.fillRect(30, carroY + 22, 8, 26);
    g.fillRect(W - 38, carroY + 22, 8, 26);
    for (const x of [40, W - 40]) { g.fillStyle = '#2b2b30'; g.beginPath(); g.arc(x, carroY + 52, 10, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#6e4a2c';
    g.fillRect(8, estY - 130, W - 16, 136);
    g.fillStyle = '#4e3420';
    g.fillRect(16, estY - 124, W - 32, 122);
    g.fillStyle = '#9c6b45';
    g.fillRect(8, estY, W - 16, 14);
    let x = 24;
    for (const b of puestos) { libro(g, b, x + b.w / 2, estY - 2); x += b.w + 3; }
    if (pendientes.length && completa <= 0) {
      g.strokeStyle = `rgba(255,213,79,${0.5 + Math.sin(performance.now() / 160) * 0.35})`;
      g.setLineDash([6, 5]);
      g.lineWidth = 3;
      g.strokeRect(x + 2, estY - 116, 40, 112);
      g.setLineDash([]);
    }
    for (const b of carro) {
      if (cogido && cogido.b === b) continue;
      b.x += (b.hx - b.x) * Math.min(1, dt * 12);
      b.y += (b.hy - b.y) * Math.min(1, dt * 12);
      libro(g, b, b.x, b.y);
    }
    if (cogido) libro(g, cogido.b, cogido.b.x, cogido.b.y, true);
    if (aviso > 0) L.bocadillo(W / 2, estY - 170, avisoTxt, W - 30);
    L.efectos(dt);
  });
  cronometro(j, 55, () => { parar(); j.final(`${estanterias} estanterías ordenadas · ${colocados} libros · ${fallos} fallos`, Math.max(0, Math.min(1, (colocados - fallos * 2) / 26))); });
}

export function jugarFontanero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const C = 6, F = 8;
  const D = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]];
  const opuesto = b => ({ 1: 4, 2: 8, 4: 1, 8: 2 }[b]);
  const rot = m => ((m << 1) | (m >> 3)) & 15;
  let hechos = 0, fugas = 0, celdas, giro, llenas, entrada, salida, flujo, espera, ritmo, acabado = false, estadoFin = null, tFin = 0;
  j.info('Gira las piezas para unir la entrada 💧 con el grifo 🚰. ¡El agua empieza a salir sola!');
  const T = Math.floor(Math.min((W - 70) / C, (H - 130) / F));
  const ox = Math.round((W - T * C) / 2), oy = 34;
  const abrir = { x: W / 2 - 110, y: oy + T * F + 14, w: 220, h: 46, texto: '💨 ¡Abrir el agua ya!', color: '#dbeefc', texto2: '#2f6fa8' };
  const generar = () => {
    for (let intento = 0; intento < 400; intento++) {
      entrada = azar(F);
      salida = azar(F);
      const camino = [[0, entrada]];
      const visto = new Set([`0,${entrada}`]);
      const dfs = () => {
        const [x, y] = camino[camino.length - 1];
        if (x === C - 1 && y === salida) return camino.length >= C + 6;
        for (const [dx, dy] of barajar([[1, 0], [0, 1], [0, -1], [1, 0], [0, 1], [0, -1], [-1, 0]])) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= C || ny >= F || visto.has(`${nx},${ny}`)) continue;
          visto.add(`${nx},${ny}`);
          camino.push([nx, ny]);
          if (dfs()) return true;
          camino.pop();
          if (camino.length > 40) return false;
        }
        return false;
      };
      if (!dfs()) continue;
      celdas = Array.from({ length: C * F }, () => [5, 3, 3, 7, 15, 5][azar(6)]);
      camino.forEach(([x, y], k) => {
        let m = 0;
        const prev = k === 0 ? [-1, entrada] : camino[k - 1];
        const sig = k === camino.length - 1 ? [C, salida] : camino[k + 1];
        for (const [px, py] of [prev, sig]) m |= D.find(([dx, dy]) => dx === px - x && dy === py - y)[2];
        celdas[y * C + x] = m;
      });
      j.solucion = camino.map(([x, y]) => y * C + x);
      j.objetivo = j.solucion.map(i => celdas[i]);
      celdas = celdas.map(m => { let r = m; for (let k = 1 + azar(3); k > 0; k--) r = rot(r); return r; });
      giro = celdas.map(() => 0);
      llenas = new Set();
      flujo = { x: 0, y: entrada, desde: 8, activo: false, k: 0 };
      espera = Math.max(7, 15 - hechos * 2) * 0.8;
      ritmo = 0;
      return;
    }
  };
  const textoEstado = () => marcador(j, `🚰 ${hechos} arregladas${fugas ? ` · 💦 ${fugas} fugas` : ''} · ${flujo.activo ? '💧 ¡Sale el agua!' : espera > 90 ? '' : `💧 en ${Math.ceil(espera)} s`}`);
  const siguiente = ok => {
    if (ok) { hechos++; s.sonido.arreglo(); L.flotar(W / 2, oy + T * F / 2, '¡Agua en el grifo!', '#2f7fd0'); L.chispa(ox + T * C + 18, oy + (salida + 0.5) * T, '💧', 6); } else { fugas++; s.sonido.error(); L.flotar(W / 2, oy + T * F / 2, '¡Fuga! 💦', '#d9534f'); }
    estadoFin = ok ? 'ok' : 'fuga';
    tFin = 0;
    flujo.activo = false;
    espera = 99;
    setTimeout(() => { if (acabado) return; estadoFin = null; generar(); }, 1000);
  };
  const avanzar = () => {
    const { x, y, desde } = flujo;
    if (x === C && y === salida && desde === 8) return siguiente(true);
    if (x < 0 || y < 0 || x >= C || y >= F) return siguiente(false);
    const i = y * C + x;
    const m = celdas[i];
    if (!(m & desde) || llenas.has(i)) return siguiente(false);
    llenas.add(i);
    s.sonido.tono(300 + llenas.size * 20, 0, 0.08, { hasta: 420 + llenas.size * 20, volumen: 0.04 });
    const recto = opuesto(desde);
    const sale = m & recto ? D.find(d => d[2] === recto) : D.find(d => d[2] !== desde && (m & d[2]));
    if (!sale) return siguiente(false);
    flujo = { x: x + sale[0], y: y + sale[1], desde: opuesto(sale[2]), activo: true };
  };
  j.estadoBot = () => {
    if (!celdas || estadoFin) return null;
    for (let k = 0; k < j.solucion.length; k++) {
      const i = j.solucion[k];
      if (!llenas.has(i) && celdas[i] !== j.objetivo[k] && !(j.objetivo[k] === 5 && celdas[i] === 10) && !(j.objetivo[k] === 10 && celdas[i] === 5)) return { toca: [ox + (i % C + 0.5) * T, oy + (Math.floor(i / C) + 0.5) * T] };
    }
    return { abrir: !flujo.activo && espera < 90 ? [abrir.x + abrir.w / 2, abrir.y + abrir.h / 2] : null };
  };
  let pul = false;
  L.abajo = p => {
    if (acabado) return;
    if (L.dentro(p, abrir)) { pul = true; if (!flujo.activo && espera < 90) espera = 0; return; }
    const cx = Math.floor((p.x - ox) / T), cy = Math.floor((p.y - oy) / T);
    if (cx < 0 || cy < 0 || cx >= C || cy >= F || estadoFin) return;
    const i = cy * C + cx;
    if (llenas.has(i)) return;
    celdas[i] = rot(celdas[i]);
    giro[i] = -Math.PI / 2;
    s.sonido.tic();
  };
  L.arriba = () => { pul = false; };
  const tubo = (m, lleno, onda) => {
    for (const [dx, dy, b] of D) {
      if (!(m & b)) continue;
      g.strokeStyle = '#5d646b';
      g.lineWidth = T * 0.36;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(dx * T / 2, dy * T / 2);
      g.stroke();
      g.strokeStyle = lleno ? '#4aa3f0' : '#b9c0c6';
      g.lineWidth = T * 0.26;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(dx * T / 2, dy * T / 2);
      g.stroke();
      g.strokeStyle = lleno ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.5)';
      g.lineWidth = T * 0.06;
      if (lleno) g.setLineDash([T * 0.12, T * 0.12]);
      g.lineDashOffset = -onda;
      g.beginPath();
      g.moveTo(-dy * T * 0.06, -dx * T * 0.06);
      g.lineTo(dx * T / 2 - dy * T * 0.06, dy * T / 2 - dx * T * 0.06);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = '#8d959c';
      g.fillRect(dx * T * 0.44 - (dy ? T * 0.2 : T * 0.04), dy * T * 0.44 - (dx ? T * 0.2 : T * 0.04), dy ? T * 0.4 : T * 0.08, dx ? T * 0.4 : T * 0.08);
    }
    g.fillStyle = lleno ? '#4aa3f0' : '#b9c0c6';
    g.beginPath();
    g.arc(0, 0, T * 0.17, 0, Math.PI * 2);
    g.fill();
  };
  generar();
  const parar = bucle(j, dt => {
    if (acabado) return false;
    if (!estadoFin) {
      if (!flujo.activo) {
        espera -= dt;
        if (espera <= 0 && espera > -1) { flujo.activo = true; ritmo = 0; }
      } else {
        ritmo += dt;
        const paso = Math.max(0.35, 0.85 - hechos * 0.1);
        if (ritmo >= paso) { ritmo = 0; avanzar(); }
      }
    }
    tFin += dt;
    textoEstado();
    paredBonita(g, W, H, 1);
    g.fillStyle = 'rgba(0,0,0,.18)';
    g.beginPath();
    g.roundRect(ox - 8, oy - 8, T * C + 16, T * F + 16, 12);
    g.fill();
    g.fillStyle = '#efe9de';
    g.beginPath();
    g.roundRect(ox - 6, oy - 6, T * C + 12, T * F + 12, 10);
    g.fill();
    const onda = performance.now() / 30;
    for (let i = 0; i < C * F; i++) {
      const x = ox + (i % C) * T, y = oy + Math.floor(i / C) * T;
      g.fillStyle = (i + Math.floor(i / C)) % 2 ? '#f7f3ec' : '#ece5d8';
      g.fillRect(x, y, T, T);
      giro[i] += (0 - giro[i]) * Math.min(1, dt * 16);
      g.save();
      g.translate(x + T / 2, y + T / 2);
      g.rotate(giro[i]);
      tubo(celdas[i], llenas.has(i), onda);
      g.restore();
    }
    const ey = oy + (entrada + 0.5) * T, sy = oy + (salida + 0.5) * T;
    g.fillStyle = '#5d646b';
    g.fillRect(0, ey - T * 0.18, ox, T * 0.36);
    g.fillStyle = flujo.activo || llenas.size ? '#4aa3f0' : '#b9c0c6';
    g.fillRect(0, ey - T * 0.13, ox, T * 0.26);
    g.fillStyle = '#d24b3c';
    g.beginPath();
    g.arc(ox / 2, ey - T * 0.3, 9, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#5d646b';
    g.fillRect(ox + T * C, sy - T * 0.18, W - ox - T * C - 14, T * 0.36);
    g.fillStyle = estadoFin === 'ok' ? '#4aa3f0' : '#b9c0c6';
    g.fillRect(ox + T * C, sy - T * 0.13, W - ox - T * C - 14, T * 0.26);
    emoji(g, '🚰', W - 14, sy, 26);
    if (estadoFin === 'ok') {
      g.fillStyle = 'rgba(90,170,240,.85)';
      g.fillRect(W - 18, sy + 10, 6, 40);
    }
    if (estadoFin === 'fuga') {
      for (let k = 0; k < 6; k++) emoji(g, '💦', ox + flujo.x * T + T / 2 + Math.sin(tFin * 10 + k) * 14, oy + flujo.y * T + T / 2 - tFin * 30 + k * 4, 18);
    }
    if (!flujo.activo && espera < 90 && !estadoFin) {
      g.fillStyle = '#2f7fd0';
      g.font = '900 13px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(`💧 ${Math.ceil(espera)}`, ox / 2, ey + T * 0.55);
    }
    L.boton(abrir, pul);
    L.efectos(dt);
  });
  cronometro(j, 90, () => { acabado = true; parar(); j.final(`¡${hechos} averías arregladas!${fugas ? ` (${fugas} fugas)` : ''}`, Math.max(0, Math.min(1, hechos / 3) - fugas * 0.1)); });
}

export function jugarPescador(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const PECES = [
    { e: '🐟', n: 'Carpa', vel: 1.4, salto: 0.35, prob: 0.45 },
    { e: '🐠', n: 'Pez payaso', vel: 2.2, salto: 0.55, prob: 0.3 },
    { e: '🐡', n: 'Pez globo', vel: 3.0, salto: 0.7, prob: 0.18 },
    { e: '🦈', n: '¡Un tiburón!', vel: 4.0, salto: 0.9, prob: 0.07 }
  ];
  j.info('Cuando pique, mantén pulsado para subir la red y suelta para bajarla. ¡Que el pez no se salga!');
  const ALTO_RED = 0.26;
  let fase = 'espera', espera = 1 + Math.random() * 1.5, z = 0.2, v = 0, f = 0.5, objetivo = 0.5, cambio = 0, p = 0.3, pez = null, pescados = [], escapados = 0, puntos = 0, dentro = false, salto = 0, tt = 0;
  const pista = { x: W - 78, y: 50, w: 40, h: H * 0.62 };
  const barra = { x: W - 30, y: 50, w: 12, h: H * 0.62 };
  const agua = H * 0.45;
  const boya = { x: W * 0.4, y: agua + 6 };
  const marcar = () => marcador(j, `🪣 ${pescados.length} peces · 💨 ${escapados} escapados`);
  marcar();
  const elegirPez = () => { let r = Math.random(); for (const x of PECES) { r -= x.prob; if (r <= 0) return x; } return PECES[0]; };
  j.estadoBot = () => ({ fase, f, z, alto: ALTO_RED });
  const parar = bucle(j, dt => {
    tt += dt;
    if (fase === 'espera') {
      espera -= dt;
      if (espera <= 0) {
        fase = 'pica';
        pez = elegirPez();
        p = 0.3; f = 0.5; objetivo = 0.5;
        s.sonido.chasquido && s.sonido.chasquido();
        L.flotar(boya.x, agua - 40, '¡Ha picado!', '#2f7fd0');
      }
    } else if (fase === 'pica') {
      v += (L.pulsado ? 2.6 : -2.3) * dt;
      v = Math.max(-1.6, Math.min(1.6, v));
      z += v * dt;
      if (z < 0) { z = 0; v = Math.max(0, v) * 0.3; }
      if (z > 1 - ALTO_RED) { z = 1 - ALTO_RED; v = Math.min(0, v) * 0.3; }
      cambio -= dt;
      if (cambio <= 0) {
        cambio = 0.35 + Math.random() * (1.4 - pez.salto);
        objetivo = Math.max(0.05, Math.min(0.95, f + (Math.random() - 0.5) * 2 * pez.salto));
      }
      f += (objetivo - f) * Math.min(1, dt * pez.vel);
      dentro = Math.abs(f - (z + ALTO_RED / 2)) < ALTO_RED / 2;
      p += (dentro ? 0.32 : -0.22) * dt;
      if (p >= 1) {
        pescados.push(pez.e);
        puntos += pez === PECES[3] ? 2 : pez === PECES[2] ? 1.5 : 1;
        s.sonido.arreglo();
        L.flotar(W * 0.4, agua - 70, `¡${pez.n}! ${pez.e}`, '#3a8f5a');
        salto = { e: pez.e, t: 0 };
        fase = 'espera';
        espera = 0.8 + Math.random() * 1.6;
        marcar();
      } else if (p <= 0) {
        escapados++;
        s.sonido.error();
        L.flotar(W * 0.4, agua - 70, `Se ha escapado ${pez.e}`, '#d9534f');
        fase = 'espera';
        espera = 1 + Math.random() * 1.5;
        marcar();
      }
    }
    const c2 = g.createLinearGradient(0, 0, 0, agua);
    c2.addColorStop(0, '#f7c58a');
    c2.addColorStop(1, '#fbe3c0');
    g.fillStyle = c2;
    g.fillRect(0, 0, W, agua);
    g.fillStyle = '#ffe9a0';
    g.beginPath();
    g.arc(W * 0.22, agua - 30, 34, Math.PI, 0);
    g.fill();
    g.fillStyle = '#7aa070';
    g.beginPath();
    g.moveTo(0, agua);
    for (let x = 0; x <= W; x += 30) g.lineTo(x, agua - 30 - Math.sin(x * 0.02) * 14);
    g.lineTo(W, agua);
    g.fill();
    const ga = g.createLinearGradient(0, agua, 0, H);
    ga.addColorStop(0, '#5f9e96');
    ga.addColorStop(1, '#2e5e60');
    g.fillStyle = ga;
    g.fillRect(0, agua, W, H - agua);
    g.strokeStyle = 'rgba(255,255,255,.25)';
    g.lineWidth = 2;
    for (let k = 0; k < 5; k++) { g.beginPath(); for (let x = 0; x < W; x += 10) g.lineTo(x, agua + 20 + k * 40 + Math.sin(x * 0.04 + tt * 1.5 + k) * 3); g.stroke(); }
    g.strokeStyle = '#6b8a3a';
    g.lineWidth = 3;
    for (let k = 0; k < 9; k++) { const x = 8 + k * 10; g.beginPath(); g.moveTo(x, agua + 30); g.quadraticCurveTo(x + Math.sin(tt + k) * 6, agua - 30, x + 4, agua - 60 - (k % 3) * 12); g.stroke(); }
    g.fillStyle = '#8a6a3a';
    for (let k = 0; k < 9; k += 2) { g.beginPath(); g.ellipse(12 + k * 10, agua - 62 - (k % 3) * 12, 3, 9, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#8a5e3a';
    g.fillRect(W * 0.04, agua + 40, W * 0.3, 14);
    g.fillRect(W * 0.06, agua + 54, 8, 60);
    g.fillRect(W * 0.3, agua + 54, 8, 60);
    emoji(g, '🧑‍🦰', W * 0.18, agua + 14, 40);
    const by = boya.y + (fase === 'pica' ? 6 + Math.sin(tt * 14) * 5 : Math.sin(tt * 3) * 3);
    g.strokeStyle = '#5a3e26';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(W * 0.2, agua + 2);
    g.quadraticCurveTo(W * 0.28, agua - 80, W * 0.36, agua - 90);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.8)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(W * 0.36, agua - 90);
    g.quadraticCurveTo(boya.x - 10, agua - 40, boya.x, by - 8);
    g.stroke();
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(boya.x, by, 7, 0, Math.PI);
    g.fill();
    g.fillStyle = '#e0533f';
    g.beginPath();
    g.arc(boya.x, by, 7, Math.PI, 0);
    g.fill();
    if (fase === 'pica') {
      g.strokeStyle = 'rgba(255,255,255,.6)';
      g.lineWidth = 2;
      for (let k = 0; k < 2; k++) { const r = ((tt * 40 + k * 20) % 40) + 8; g.beginPath(); g.ellipse(boya.x, agua + 8, r, r * 0.3, 0, 0, Math.PI * 2); g.stroke(); }
    }
    if (salto) {
      salto.t += dt;
      const k = salto.t;
      emoji(g, salto.e, boya.x - k * 120, agua - Math.sin(Math.min(1, k) * Math.PI) * 90, 34);
      if (k > 1) salto = null;
    }
    const cubo = { x: W * 0.06, y: H - 64 };
    g.fillStyle = '#8d959c';
    g.beginPath();
    g.moveTo(cubo.x, cubo.y);
    g.lineTo(cubo.x + 70, cubo.y);
    g.lineTo(cubo.x + 62, cubo.y + 52);
    g.lineTo(cubo.x + 8, cubo.y + 52);
    g.fill();
    pescados.slice(-4).forEach((e, i) => emoji(g, e, cubo.x + 14 + (i % 2) * 22 + Math.floor(i / 2) * 10, cubo.y - 4 - Math.floor(i / 2) * 12, 22));
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath();
    g.roundRect(pista.x - 6, pista.y - 6, pista.w + 12 + 44, pista.h + 12, 12);
    g.fill();
    const gp = g.createLinearGradient(0, pista.y, 0, pista.y + pista.h);
    gp.addColorStop(0, '#9fd0e0');
    gp.addColorStop(1, '#3a7a8a');
    g.fillStyle = gp;
    g.beginPath();
    g.roundRect(pista.x, pista.y, pista.w, pista.h, 8);
    g.fill();
    if (fase === 'pica') {
      const ry = pista.y + pista.h * (1 - z - ALTO_RED);
      g.fillStyle = dentro ? 'rgba(108,240,138,.75)' : 'rgba(108,192,138,.5)';
      g.beginPath();
      g.roundRect(pista.x + 2, ry, pista.w - 4, pista.h * ALTO_RED, 6);
      g.fill();
      g.strokeStyle = '#fff';
      g.lineWidth = 2;
      g.stroke();
      const fy = pista.y + pista.h * (1 - f);
      g.save();
      g.translate(pista.x + pista.w / 2 + (dentro ? 0 : Math.sin(tt * 40) * 3), fy);
      emoji(g, pez.e, 0, 0, 26);
      g.restore();
    } else {
      g.fillStyle = 'rgba(255,255,255,.85)';
      g.font = '900 11px system-ui, sans-serif';
      g.textAlign = 'center';
      g.save();
      g.translate(pista.x + pista.w / 2, pista.y + pista.h / 2);
      g.rotate(-Math.PI / 2);
      g.fillText('Esperando a que pique…', 0, 0);
      g.restore();
    }
    g.fillStyle = 'rgba(0,0,0,.15)';
    g.beginPath();
    g.roundRect(barra.x, barra.y, barra.w, barra.h, 6);
    g.fill();
    const pp = fase === 'pica' ? Math.max(0, Math.min(1, p)) : 0;
    g.fillStyle = pp > 0.66 ? '#6cc08a' : pp > 0.33 ? '#f2c15b' : '#e57373';
    g.beginPath();
    g.roundRect(barra.x, barra.y + barra.h * (1 - pp), barra.w, barra.h * pp, 6);
    g.fill();
    if (L.pulsado && fase === 'pica') { g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 0, W, H); }
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.font = '900 13px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(fase === 'pica' ? (L.pulsado ? '⬆️ Subiendo la red' : 'Mantén pulsado para subir') : '', W * 0.4, H - 30);
    L.efectos(dt);
  });
  cronometro(j, 60, () => { parar(); j.final(pescados.length ? `¡${pescados.length} peces! ${pescados.join('')}` : 'Hoy no picaba nada…', Math.max(0, Math.min(1, (puntos - escapados * 0.3) / 6))); });
}

const PISOS_C = ['1ºA', '1ºB', '2ºA', '2ºB', '3ºA', '3ºB', '4ºA', '4ºB'];
const VECINOS_C = ['Sra. Gómez', 'Familia Ruiz', 'D. Pedro Sanz', 'Lucía Martín', 'Hnos. Vega', 'Sr. Ortega', 'Ana y Luis', 'Dña. Carmen'];
const PUBLIS = [['¡OFERTA!', '🍕', '-50%'], ['SUPER', '🛒', '2x1'], ['GIMNASIO', '💪', 'GRATIS'], ['PIZZERÍA', '🍕', '3x2'], ['MUEBLES', '🛋️', 'REBAJAS']];

function sobre(g, c, x, y, k = 1) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.rotate(c.rot || 0);
  const w = 150, h = 94;
  g.fillStyle = 'rgba(0,0,0,.2)';
  g.beginPath();
  g.roundRect(-w / 2 + 3, -h / 2 + 5, w, h, 6);
  g.fill();
  if (c.tipo === 'publi') {
    const pb = PUBLIS[c.pub];
    g.fillStyle = '#ffe066';
    g.beginPath();
    g.roundRect(-w / 2, -h / 2, w, h, 6);
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = '#ffcf33';
    for (let i = -6; i < 8; i++) { g.beginPath(); g.moveTo(i * 24, -h); g.lineTo(i * 24 + 12, -h); g.lineTo(i * 24 - 40, h); g.lineTo(i * 24 - 52, h); g.fill(); }
    g.restore();
    g.fillStyle = '#d93a2f';
    g.font = '900 20px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(pb[0], -12, -22);
    emoji(g, pb[1], -40, 18, 30);
    g.fillStyle = '#d93a2f';
    g.beginPath();
    g.arc(36, 14, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.font = '900 15px system-ui, sans-serif';
    g.fillText(pb[2], 36, 15);
  } else {
    g.fillStyle = c.color;
    g.beginPath();
    g.roundRect(-w / 2, -h / 2, w, h, 6);
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,.1)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(-w / 2, -h / 2);
    g.lineTo(0, 2);
    g.lineTo(w / 2, -h / 2);
    g.stroke();
    if (c.tipo === 'urgente') {
      g.fillStyle = '#e0533f';
      g.fillRect(-w / 2, h / 2 - 12, w, 12);
      g.fillStyle = '#fff';
      g.font = '900 9px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('URGENTE · URGENTE · URGENTE', 0, h / 2 - 6);
    }
    g.fillStyle = c.tipo === 'urgente' ? '#e0533f' : '#3c7fd0';
    g.fillRect(w / 2 - 34, -h / 2 + 8, 26, 30);
    g.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) {
      g.beginPath(); g.arc(w / 2 - 34 + 3 + i * 6.7, -h / 2 + 8, 1.6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w / 2 - 34 + 3 + i * 6.7, -h / 2 + 38, 1.6, 0, Math.PI * 2); g.fill();
    }
    emoji(g, c.tipo === 'urgente' ? '⚡' : '✉️', w / 2 - 21, -h / 2 + 23, 15);
    g.fillStyle = '#4b3426';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '700 12px system-ui, sans-serif';
    g.fillText(c.nombre, -w / 2 + 12, -4);
    g.font = '11px system-ui, sans-serif';
    g.fillStyle = '#7a6a5a';
    g.fillText('C/ Mayor, 12', -w / 2 + 12, 12);
    g.font = '900 22px system-ui, sans-serif';
    g.fillStyle = '#2f5f9e';
    g.fillText(c.p, -w / 2 + 12, 32);
  }
  g.restore();
}

function buzon(g, b, abre, resalta) {
  g.fillStyle = 'rgba(0,0,0,.2)';
  g.beginPath();
  g.roundRect(b.x + 2, b.y + 4, b.w, b.h, 6);
  g.fill();
  const gr = g.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h);
  gr.addColorStop(0, resalta ? '#ffe9a0' : '#e2c27a');
  gr.addColorStop(1, resalta ? '#f5cf60' : '#b8913f');
  g.fillStyle = gr;
  g.beginPath();
  g.roundRect(b.x, b.y, b.w, b.h, 6);
  g.fill();
  g.strokeStyle = '#8a6a2a';
  g.lineWidth = 2;
  g.stroke();
  const sw = b.w * 0.66, sx = b.x + (b.w - sw) / 2, sy = b.y + b.h * 0.2;
  g.fillStyle = '#3a2a14';
  g.beginPath();
  g.roundRect(sx, sy, sw, 9, 3);
  g.fill();
  g.save();
  g.translate(sx, sy);
  g.scale(1, 1 - abre * 1.6);
  g.fillStyle = '#d4b060';
  g.beginPath();
  g.roundRect(0, -6, sw, 8, 3);
  g.fill();
  g.restore();
  g.fillStyle = '#fffdf6';
  g.beginPath();
  g.roundRect(b.x + b.w * 0.18, b.y + b.h * 0.48, b.w * 0.64, 24, 4);
  g.fill();
  g.strokeStyle = '#8a6a2a';
  g.lineWidth = 1;
  g.stroke();
  g.fillStyle = '#4b3426';
  g.font = '900 16px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(b.p, b.x + b.w / 2, b.y + b.h * 0.48 + 12);
  g.fillStyle = '#6a4a1a';
  g.beginPath();
  g.arc(b.x + b.w - 12, b.y + b.h - 12, 3.5, 0, Math.PI * 2);
  g.fill();
}

export function jugarCartero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Arrastra cada carta al buzón de su piso. La publicidad, a la papelera azul. ¡Las urgentes, rápido!');
  let n = 6, orden = PISOS_C.slice(0, 6), bien = 0, mal = 0, urgentes = 0, entregadas = 0, tt = 0, carta = null, coge = null, vuela = null, aviso = null, sacudir = 0, espera = 0;
  const abre = {};
  const origen = { x: W * 0.6, y: H - 78 };
  const papelera = { x: 12, y: H - 128, w: 74, h: 110 };
  const huecos = () => {
    const cols = n === 6 ? 3 : 4;
    const y0 = 54, alto = Math.min(H * 0.46, 260), bh = alto / 2, bw = (W - 24) / cols;
    return orden.map((p, i) => ({ p, x: 12 + (i % cols) * bw + 5, y: y0 + Math.floor(i / cols) * bh + 5, w: bw - 10, h: bh - 10 }));
  };
  const nueva = () => {
    const r = Math.random();
    const tipo = r < 0.18 ? 'publi' : r < 0.4 ? 'urgente' : 'normal';
    const p = orden[azar(n)];
    carta = { tipo, p, nombre: VECINOS_C[PISOS_C.indexOf(p)], pub: azar(PUBLIS.length), x: W + 100, y: origen.y, t: 0, rot: (Math.random() - 0.5) * 0.08, color: ['#fff8e8', '#e8f1ff', '#fdeaf0', '#eef8e6'][azar(4)] };
  };
  const marcar = () => marcador(j, `📬 ${bien} bien · ⚡ ${urgentes} urgentes · ❌ ${mal}`);
  marcar();
  nueva();
  const enCaja = (p, b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
  L.abajo = p => {
    if (!carta || vuela || Math.abs(p.x - carta.x) > 80 || Math.abs(p.y - carta.y) > 52) return;
    coge = { dx: p.x - carta.x, dy: p.y - carta.y };
    s.sonido.tic && s.sonido.tic();
  };
  L.mover = p => { if (coge && carta) { carta.x = p.x - coge.dx; carta.y = p.y - coge.dy; } };
  L.arriba = p => {
    if (!coge || !carta) return;
    coge = null;
    const b = huecos().find(q => enCaja(p, q));
    const papel = enCaja(p, papelera);
    if (!b && !papel) return;
    let ok;
    if (papel) ok = carta.tipo === 'publi';
    else ok = carta.tipo !== 'publi' && b.p === carta.p;
    if (ok) {
      bien++;
      entregadas++;
      if (carta.tipo === 'urgente' && carta.t < 4) { urgentes++; L.flotar(p.x, p.y - 20, '⚡ ¡A tiempo!', '#e0533f'); }
      else L.flotar(p.x, p.y - 20, papel ? '🗑️ Al reciclaje' : '✔ Entregada', '#3a8f5a');
      s.sonido.tono ? s.sonido.tono(880, 0, 0.08, { tipo: 'triangle', volumen: 0.06 }) : 0;
      vuela = { c: carta, x0: carta.x, y0: carta.y, x1: papel ? papelera.x + papelera.w / 2 : b.x + b.w / 2, y1: papel ? papelera.y + 10 : b.y + b.h * 0.22, t: 0, p: papel ? null : b.p };
      if (!papel) abre[b.p] = 1;
      carta = null;
      if (entregadas === 8 && n === 6) { n = 8; orden = PISOS_C.slice(); aviso = { t: 0, txt: '¡Han llegado vecinos nuevos al 4º!' }; }
      else if (entregadas === 14) { barajar(orden); aviso = { t: 0, txt: '¡El portero ha cambiado los buzones de sitio!' }; }
    } else {
      mal++;
      sacudir = 0.4;
      s.sonido.error();
      L.flotar(p.x, p.y - 20, papel ? '¡Eso no es publicidad!' : carta.tipo === 'publi' ? 'La publi, a la papelera' : `No, es del ${carta.p}`, '#d9534f');
    }
    marcar();
  };
  j.estadoBot = () => {
    if (!carta || vuela || coge || carta.x > W) return { nada: 1 };
    const b = huecos().find(q => q.p === carta.p);
    const hasta = carta.tipo === 'publi' ? [papelera.x + papelera.w / 2, papelera.y + 40] : [b.x + b.w / 2, b.y + b.h / 2];
    return { desde: [carta.x, carta.y], hasta };
  };
  const parar = bucle(j, dt => {
    tt += dt;
    sacudir = Math.max(0, sacudir - dt);
    for (const k in abre) abre[k] = Math.max(0, abre[k] - dt * 2.5);
    paredBonita(g, W, H, 1);
    g.fillStyle = '#8a6a4a';
    g.fillRect(0, H - 150, W, 150);
    g.fillStyle = '#9f7d5a';
    for (let x = 0; x < W; x += 60) g.fillRect(x + 1, H - 150, 58, 150);
    g.fillStyle = 'rgba(0,0,0,.18)';
    g.fillRect(0, H - 150, W, 6);
    const hs = huecos();
    const fondoB = { x: 6, y: 48, w: W - 12, h: hs[hs.length - 1].y + hs[hs.length - 1].h + 8 - 48 };
    g.fillStyle = '#6b4a2a';
    g.beginPath();
    g.roundRect(fondoB.x, fondoB.y, fondoB.w, fondoB.h, 8);
    g.fill();
    for (const b of hs) buzon(g, b, abre[b.p] || 0, coge && carta && L.puntero && enCaja(L.puntero, b));
    const pa = papelera;
    const sobreP = coge && L.puntero && enCaja(L.puntero, pa);
    g.fillStyle = sobreP ? '#5aa8f0' : '#2f7fd0';
    g.beginPath();
    g.moveTo(pa.x, pa.y + 14);
    g.lineTo(pa.x + pa.w, pa.y + 14);
    g.lineTo(pa.x + pa.w - 8, pa.y + pa.h);
    g.lineTo(pa.x + 8, pa.y + pa.h);
    g.fill();
    g.fillStyle = '#1f5fa8';
    g.beginPath();
    g.roundRect(pa.x - 4, pa.y, pa.w + 8, 16, 5);
    g.fill();
    g.fillStyle = '#fff';
    g.font = '900 10px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('PAPEL', pa.x + pa.w / 2, pa.y + 50);
    emoji(g, '♻️', pa.x + pa.w / 2, pa.y + 76, 22);
    g.fillStyle = '#c8a26a';
    g.beginPath();
    g.ellipse(W * 0.6, H - 24, 92, 14, 0, 0, Math.PI * 2);
    g.fill();
    if (carta) {
      carta.t += dt;
      if (!coge && (Math.abs(carta.x - origen.x) > 1 || Math.abs(carta.y - origen.y) > 1)) {
        carta.x += (origen.x - carta.x) * Math.min(1, dt * 9);
        carta.y += (origen.y - carta.y) * Math.min(1, dt * 9);
      }
      const sx = sacudir > 0 ? Math.sin(tt * 60) * 6 * sacudir : 0;
      sobre(g, carta, carta.x + sx, carta.y, coge ? 0.8 : 1);
      if (carta.tipo === 'urgente' && carta.t < 4) {
        g.strokeStyle = '#e0533f';
        g.lineWidth = 4;
        g.beginPath();
        g.arc(carta.x + 68, carta.y - 50, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - carta.t / 4));
        g.stroke();
        emoji(g, '⏱️', carta.x + 68, carta.y - 50, 13);
      }
    } else if (!vuela) {
      espera += dt;
      if (espera > 0.12) { espera = 0; nueva(); }
    }
    if (vuela) {
      vuela.t += dt * 3.2;
      const k = Math.min(1, vuela.t);
      sobre(g, vuela.c, vuela.x0 + (vuela.x1 - vuela.x0) * k, vuela.y0 + (vuela.y1 - vuela.y0) * k - Math.sin(k * Math.PI) * 40, 0.8 - k * 0.6);
      if (k >= 1) vuela = null;
    }
    if (aviso) {
      aviso.t += dt;
      if (aviso.t > 2.4) aviso = null;
      else L.bocadillo(W / 2, H * 0.5 + 10, aviso.txt, W - 30);
    }
    L.efectos(dt);
  });
  cronometro(j, 50, () => {
    parar();
    j.final(`¡${bien} cartas repartidas!${urgentes ? ` ${urgentes} urgentes a tiempo` : ''}${mal ? ` (${mal} fallos)` : ''}`, Math.max(0, Math.min(1, (bien + urgentes * 0.5 - mal * 1.5) / 20)));
  });
}

const GORROS_S = ['#e0533f', '#3c7fd0', '#f2c15b', '#6cc08a', '#a070d8', '#f08c2a', '#e58f9e'];
const PIEL_S = ['#f5d0b0', '#e8b48a', '#c68c5e', '#8d5a3b', '#f2c9a5', '#dba37a', '#f0c6a0'];

function nadador(g, n, tt) {
  const { x, y } = n;
  const piel = n.piel, gorro = n.gorro;
  const dir = n.vx > 0 ? 1 : -1;
  g.save();
  g.translate(x, y);
  if (n.estado === 'hunde') {
    const b = Math.sin(tt * 9 + n.fase) * 3 + 3;
    g.fillStyle = 'rgba(255,255,255,.45)';
    for (let i = 0; i < 4; i++) { const r = ((tt * 20 + i * 7) % 24) + 10; g.globalAlpha = 1 - r / 34; g.beginPath(); g.ellipse(0, 4, r, r * 0.4, 0, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1;
    g.strokeStyle = piel;
    g.lineWidth = 5;
    g.lineCap = 'round';
    for (const sgn of [-1, 1]) {
      const a = Math.sin(tt * 14 + sgn) * 0.5;
      g.beginPath();
      g.moveTo(sgn * 8, b);
      g.lineTo(sgn * (14 + Math.sin(a) * 6), b - 18 - Math.cos(tt * 14 + sgn) * 5);
      g.stroke();
    }
    g.fillStyle = piel;
    g.beginPath(); g.arc(0, b, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = gorro;
    g.beginPath(); g.arc(0, b - 2, 11.5, Math.PI, 0); g.fill();
    g.fillStyle = '#2a1a10';
    g.beginPath(); g.arc(-4, b + 1, 1.8, 0, Math.PI * 2); g.arc(4, b + 1, 1.8, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(0, b + 6, 2.5, 3.2, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(70,140,200,.55)';
    g.fillRect(-16, b + 6, 32, 10);
    for (let i = 0; i < 3; i++) { const by = -((tt * 40 + i * 13) % 40); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.5; g.beginPath(); g.arc(-6 + i * 6, by - 8, 2.5, 0, Math.PI * 2); g.stroke(); }
    const k = Math.max(0, n.timer / n.lim);
    g.strokeStyle = k > 0.4 ? '#f2c15b' : '#e0533f';
    g.lineWidth = 4;
    g.beginPath(); g.arc(0, b, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke();
  } else {
    if (n.estado === 'nada') {
      g.fillStyle = 'rgba(255,255,255,.5)';
      for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(-dir * (22 + i * 6), Math.sin(tt * 10 + i) * 3, 3 - i * 0.5, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = piel;
      g.globalAlpha = 0.6;
      g.beginPath(); g.ellipse(-dir * 14, 0, 16, 7, 0, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
      g.strokeStyle = piel;
      g.lineWidth = 4.5;
      g.lineCap = 'round';
      const a = tt * 7 + n.fase;
      g.beginPath(); g.moveTo(-dir * 4, -6); g.lineTo(-dir * 4 + dir * Math.cos(a) * 16, -6 - Math.abs(Math.sin(a)) * 8 - 4); g.stroke();
      g.beginPath(); g.moveTo(-dir * 4, 6); g.lineTo(-dir * 4 + dir * Math.cos(a + Math.PI) * 16, 6 + Math.abs(Math.sin(a + Math.PI)) * 8 + 4); g.stroke();
    } else {
      g.fillStyle = 'rgba(255,255,255,.35)';
      g.beginPath(); g.ellipse(0, 6, 18, 6, 0, 0, Math.PI * 2); g.fill();
      if (n.estado === 'saluda') {
        g.strokeStyle = piel;
        g.lineWidth = 5;
        g.lineCap = 'round';
        const a = Math.sin(tt * 12) * 0.4;
        g.beginPath(); g.moveTo(9, 0); g.lineTo(14 + Math.sin(a) * 8, -20); g.stroke();
        g.fillStyle = piel;
        g.beginPath(); g.arc(14 + Math.sin(a) * 8, -22, 4, 0, Math.PI * 2); g.fill();
      }
    }
    g.fillStyle = piel;
    g.beginPath(); g.arc(0, 0, 10, 0, Math.PI * 2); g.fill();
    g.fillStyle = gorro;
    g.beginPath(); g.arc(0, -1, 10.5, Math.PI, 0); g.fill();
    if (n.estado === 'nada') {
      g.fillStyle = '#2a1a10';
      g.fillRect(dir * 2 - 5, -1, 10, 3);
    } else {
      g.fillStyle = '#2a1a10';
      g.beginPath(); g.arc(-3.5, 1, 1.6, 0, Math.PI * 2); g.arc(3.5, 1, 1.6, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2a1a10';
      g.lineWidth = 1.5;
      g.beginPath();
      if (n.estado === 'molesto') { g.moveTo(-3, 7); g.lineTo(3, 6); } else g.arc(0, 4, 3.5, 0.2, Math.PI - 0.2);
      g.stroke();
    }
    if (n.estado === 'salvado') {
      g.lineWidth = 7;
      for (let i = 0; i < 8; i++) { g.strokeStyle = i % 2 ? '#fff' : '#e0533f'; g.beginPath(); g.arc(0, 4, 15, i * Math.PI / 4, (i + 1) * Math.PI / 4); g.stroke(); }
    }
  }
  g.restore();
}

export function jugarSocorrista(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Toca a quien se esté hundiendo para lanzarle el flotador. ¡Al que saluda o nada tranquilo, déjalo en paz!');
  const P = { x: 16, y: 56, w: W - 32, h: H - 56 - 96 };
  let salvados = 0, fallos = 0, perdidos = 0, tt = 0;
  const vuelos = [];
  const silla = { x: W - 50, y: H - 34 };
  const filas = 7;
  const nad = Array.from({ length: filas }, (_, i) => ({
    x: P.x + 30 + Math.random() * (P.w - 60), y: P.y + 26 + i * (P.h - 52) / (filas - 1),
    vx: (Math.random() < 0.5 ? -1 : 1) * (28 + Math.random() * 26), estado: 'nada', ev: 1 + Math.random() * 4, timer: 0, lim: 1, fase: Math.random() * 6,
    piel: PIEL_S[i], gorro: GORROS_S[(i * 3) % 7]
  }));
  const patos = [{ x: P.x + P.w * 0.3, y: P.y + 40, vx: 8 }, { x: P.x + P.w * 0.7, y: P.y + P.h - 40, vx: -6 }];
  const marcar = () => marcador(j, `🛟 ${salvados} salvados · ❌ ${fallos} · 😵 ${perdidos}`);
  marcar();
  L.abajo = p => {
    let mejor = null, d = 34;
    for (const n of nad) { const dd = Math.hypot(n.x - p.x, n.y - p.y); if (dd < d) { d = dd; mejor = n; } }
    if (!mejor) return;
    if (mejor.estado === 'hunde') {
      salvados++;
      mejor.estado = 'salvado';
      mejor.timer = 1.6;
      vuelos.push({ x0: silla.x, y0: silla.y - 40, x1: mejor.x, y1: mejor.y, t: 0 });
      s.sonido.arreglo();
      L.flotar(mejor.x, mejor.y - 24, '¡Salvado!', '#3a8f5a');
    } else if (mejor.estado === 'nada' || mejor.estado === 'saluda') {
      fallos++;
      s.sonido.error();
      L.flotar(mejor.x, mejor.y - 24, mejor.estado === 'saluda' ? '¡Solo saludaba!' : '¡Que estoy bien!', '#d9534f');
      mejor.estado = 'molesto';
      mejor.timer = 0.9;
    }
    marcar();
  };
  j.estadoBot = () => ({ hunde: nad.filter(n => n.estado === 'hunde' && n.timer < n.lim - 0.35).map(n => [n.x, n.y]) });
  const parar = bucle(j, dt => {
    tt += dt;
    for (const n of nad) {
      if (n.estado === 'nada' || n.estado === 'salvado') {
        n.x += n.vx * dt * (n.estado === 'salvado' ? 0.4 : 1);
        if (n.x < P.x + 24) { n.x = P.x + 24; n.vx = Math.abs(n.vx); }
        if (n.x > P.x + P.w - 24) { n.x = P.x + P.w - 24; n.vx = -Math.abs(n.vx); }
      }
      if (n.estado === 'nada') {
        n.ev -= dt;
        if (n.ev <= 0) {
          n.ev = 2.5 + Math.random() * Math.max(2, 6 - tt * 0.06);
          if (Math.random() < 0.62) { n.estado = 'hunde'; n.lim = n.timer = Math.max(1.9, 3.2 - tt * 0.025); }
          else { n.estado = 'saluda'; n.lim = n.timer = 1.6; }
        }
      } else {
        n.timer -= dt;
        if (n.timer <= 0) {
          if (n.estado === 'hunde') {
            perdidos++;
            s.sonido.error();
            L.flotar(n.x, n.y - 24, 'Lo ha sacado otro…', '#d9534f');
            marcar();
          }
          n.estado = 'nada';
        }
      }
    }
    g.fillStyle = '#efe2c8';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(160,130,90,.3)';
    g.lineWidth = 1;
    for (let x = 0; x < W; x += 28) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y < H; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = '#fff';
    g.beginPath();
    g.roundRect(P.x - 8, P.y - 8, P.w + 16, P.h + 16, 14);
    g.fill();
    const ga = g.createLinearGradient(0, P.y, 0, P.y + P.h);
    ga.addColorStop(0, '#5fd0e8');
    ga.addColorStop(1, '#2a9ec4');
    g.fillStyle = ga;
    g.beginPath();
    g.roundRect(P.x, P.y, P.w, P.h, 8);
    g.fill();
    g.save();
    g.beginPath();
    g.roundRect(P.x, P.y, P.w, P.h, 8);
    g.clip();
    g.strokeStyle = 'rgba(255,255,255,.22)';
    g.lineWidth = 2;
    for (let k = 0; k < 14; k++) {
      g.beginPath();
      for (let x = P.x; x <= P.x + P.w; x += 12) g.lineTo(x, P.y + k * 24 + Math.sin(x * 0.05 + tt * 1.6 + k) * 5);
      g.stroke();
    }
    g.fillStyle = 'rgba(20,70,120,.25)';
    for (let k = 1; k < 4; k++) g.fillRect(P.x, P.y + P.h * k / 4 - 2, P.w, 4);
    for (let k = 1; k < 4; k++) {
      const y = P.y + P.h * k / 4 - (P.h / 8);
      for (let x = P.x + 6; x < P.x + P.w; x += 12) { g.fillStyle = (Math.floor(x / 12) % 2) ? '#e0533f' : '#fff'; g.beginPath(); g.arc(x, y + P.h / 8, 3.5, 0, Math.PI * 2); g.fill(); }
    }
    for (const pt of patos) {
      pt.x += pt.vx * dt;
      if (pt.x < P.x + 20 || pt.x > P.x + P.w - 20) pt.vx *= -1;
      emoji(g, '🦆', pt.x, pt.y + Math.sin(tt * 2 + pt.x) * 2, 22);
    }
    g.restore();
    g.strokeStyle = '#b9c2c9';
    g.lineWidth = 4;
    for (const dx of [0, 16]) { g.beginPath(); g.moveTo(P.x + 20 + dx, P.y - 10); g.lineTo(P.x + 20 + dx, P.y + 30); g.stroke(); }
    for (const n of nad) nadador(g, n, tt);
    for (const n of nad) if (n.estado === 'saluda') L.bocadillo(n.x, n.y - 44, '👋 ¡Hola!', 90);
    g.fillStyle = '#f2c15b';
    g.beginPath();
    g.moveTo(16, H - 20);
    g.lineTo(150, H - 20);
    g.lineTo(150, H - 74);
    g.lineTo(16, H - 74);
    g.fill();
    g.fillStyle = '#e0533f';
    for (let x = 16; x < 150; x += 24) g.fillRect(x, H - 74, 12, 54);
    emoji(g, '🧴', 172, H - 40, 24);
    emoji(g, '⛱️', 210, H - 58, 40);
    g.fillStyle = '#fff';
    g.fillRect(silla.x - 22, silla.y - 30, 6, 58);
    g.fillRect(silla.x + 16, silla.y - 30, 6, 58);
    g.fillRect(silla.x - 22, silla.y - 6, 44, 6);
    g.fillStyle = '#e0533f';
    g.fillRect(silla.x - 22, silla.y - 34, 44, 8);
    emoji(g, '🧑‍🚒', silla.x, silla.y - 46, 28);
    for (const v of [...vuelos]) {
      v.t += dt * 2.6;
      const k = Math.min(1, v.t);
      const x = v.x0 + (v.x1 - v.x0) * k, y = v.y0 + (v.y1 - v.y0) * k - Math.sin(k * Math.PI) * 60;
      g.save();
      g.translate(x, y);
      g.rotate(k * 8);
      g.lineWidth = 6;
      for (let i = 0; i < 8; i++) { g.strokeStyle = i % 2 ? '#fff' : '#e0533f'; g.beginPath(); g.arc(0, 0, 12, i * Math.PI / 4, (i + 1) * Math.PI / 4); g.stroke(); }
      g.restore();
      if (k >= 1) vuelos.splice(vuelos.indexOf(v), 1);
    }
    L.efectos(dt);
  });
  cronometro(j, 45, () => {
    parar();
    const total = salvados + perdidos;
    j.final(`¡${salvados} bañistas salvados!${perdidos ? ` (${perdidos} se te escaparon)` : ''}`, Math.max(0, Math.min(1, (salvados - fallos * 0.5 - perdidos * 0.6) / Math.max(10, total))));
  });
}

const CERRADURAS = [
  { e: '🚪', n: 'La puerta del 2ºB', c: '¡Me he dejado las llaves dentro!', q: '👩' },
  { e: '🏠', n: 'El chalet de los Ruiz', c: 'Volvemos de vacaciones y no entramos…', q: '👨‍👩‍👧' },
  { e: '🚗', n: 'Un coche', c: '¡Las llaves están puestas dentro!', q: '🧔' },
  { e: '🧳', n: 'Una maleta', c: 'No recuerdo la combinación…', q: '👵' },
  { e: '🗄️', n: 'Un archivador', c: 'Ahí están los contratos, ¡urgente!', q: '🧑‍💼' },
  { e: '🏦', n: '¡La caja fuerte!', c: 'Solo usted puede abrirla', q: '🕵️' }
];

export function jugarCerrajero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Toca cuando la aguja esté en la zona verde para subir cada pistón. Si fallas, se cae uno.');
  let abiertas = 0, fijados = 0, fallos = 0, tt = 0, ph = Math.random() * 6, pos = 0.5, zc = 0.5, bloqueo = 0, abriendo = 0, temblor = 0, salto = [];
  let pins = 3, vel = 0.85, cerr = CERRADURAS[0];
  const ancho = () => Math.max(0.09, 0.22 - abiertas * 0.025 - fijados * 0.01);
  const nuevaZona = () => { const w = ancho(); zc = w / 2 + 0.05 + Math.random() * (0.9 - w); };
  const nuevaCerradura = () => {
    pins = Math.min(6, 3 + abiertas);
    vel = 0.85 + abiertas * 0.18;
    fijados = 0;
    cerr = CERRADURAS[Math.min(CERRADURAS.length - 1, abiertas)];
    salto = Array.from({ length: pins }, () => Math.random() * 6);
    nuevaZona();
  };
  nuevaCerradura();
  const marcar = () => marcador(j, `🔓 ${abiertas} abiertas · 📌 ${fijados}/${pins} · ❌ ${fallos}`);
  marcar();
  const medidor = { x: 26, y: H - 96, w: W - 52, h: 30 };
  L.abajo = () => {
    if (bloqueo > 0 || abriendo > 0) return;
    const w = ancho();
    if (Math.abs(pos - zc) <= w / 2) {
      fijados++;
      s.sonido.tono ? s.sonido.tono(500 + fijados * 90, 0, 0.07, { tipo: 'square', volumen: 0.05 }) : s.sonido.tic && s.sonido.tic();
      L.flotar(W / 2, H * 0.42, '¡Clic!', '#3a8f5a');
      if (fijados >= pins) {
        abiertas++;
        abriendo = 1.3;
        s.sonido.arreglo();
        L.chispa(W / 2, H * 0.4, '✨', 10);
      } else nuevaZona();
    } else {
      fallos++;
      bloqueo = 0.35;
      temblor = 0.35;
      s.sonido.error();
      if (fijados > 0) { fijados--; L.flotar(W / 2, H * 0.42, '¡Se ha caído un pistón!', '#d9534f'); }
      nuevaZona();
    }
    marcar();
  };
  j.botPulsar = () => L.abajo();
  j.estadoBot = () => ({ pos, a: zc - ancho() / 2, b: zc + ancho() / 2, listo: bloqueo <= 0 && abriendo <= 0, toca: [W / 2, H * 0.5], dpos: Math.cos(ph) * vel * 2.6 * 0.5 });
  const parar = bucle(j, dt => {
    tt += dt;
    bloqueo -= dt;
    temblor = Math.max(0, temblor - dt);
    if (abriendo > 0) {
      abriendo -= dt;
      if (abriendo <= 0) { nuevaCerradura(); marcar(); }
    } else {
      ph += dt * vel * 2.6;
      pos = 0.5 + 0.5 * Math.sin(ph);
    }
    paredBonita(g, W, H, 0);
    const cx = W / 2, cy = H * 0.42;
    g.globalAlpha = 0.16;
    emoji(g, cerr.e, cx, cy, Math.min(W, H) * 0.6);
    g.globalAlpha = 1;
    emoji(g, cerr.q, 34, 76, 32);
    L.bocadillo(W / 2 + 18, 70, cerr.c, W - 90);
    g.fillStyle = '#4b3426';
    g.font = '900 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(cerr.n, W / 2, 114);
    const ox = (temblor ? Math.sin(tt * 70) * 5 * temblor / 0.35 : 0);
    const lw = Math.min(W - 40, 300), lh = 170, lx = cx - lw / 2 + ox, ly = cy - lh / 2 + 10;
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.beginPath(); g.roundRect(lx + 4, ly + 6, lw, lh, 18); g.fill();
    const gb = g.createLinearGradient(lx, ly, lx, ly + lh);
    gb.addColorStop(0, '#f3d27a');
    gb.addColorStop(1, '#c9973a');
    g.fillStyle = gb;
    g.beginPath(); g.roundRect(lx, ly, lw, lh, 18); g.fill();
    const tapon = { x: lx + 18, y: ly + 96, w: lw - 36, h: 52 };
    g.save();
    g.translate(tapon.x + tapon.w / 2, tapon.y + tapon.h / 2);
    if (abriendo > 0) g.rotate(Math.min(1, (1.3 - abriendo) * 2) * 0.2);
    g.fillStyle = '#e7c063';
    g.beginPath(); g.roundRect(-tapon.w / 2, -tapon.h / 2, tapon.w, tapon.h, 10); g.fill();
    g.strokeStyle = '#9a7228'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#3a2a14';
    g.beginPath(); g.roundRect(-tapon.w / 2 + 6, -4, tapon.w - 30, 10, 4); g.fill();
    g.restore();
    const linea = tapon.y;
    g.strokeStyle = 'rgba(80,50,10,.5)';
    g.setLineDash([5, 4]);
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(lx + 10, linea); g.lineTo(lx + lw - 10, linea); g.stroke();
    g.setLineDash([]);
    const paso = (lw - 60) / pins;
    for (let i = 0; i < pins; i++) {
      const px = lx + 40 + paso * (i + 0.5);
      const puesto = i < fijados || abriendo > 0;
      const actual = i === fijados && abriendo <= 0;
      const sube = puesto ? 0 : 10 + (actual ? Math.sin(tt * 18 + salto[i]) * 2 : 0);
      g.fillStyle = '#6e4f1a';
      g.beginPath(); g.roundRect(px - 10, ly + 12, 20, linea - ly - 12 + 2, 6); g.fill();
      g.strokeStyle = '#7d8a95';
      g.lineWidth = 2;
      g.beginPath();
      const top = ly + 16, muelle = linea - 40 + sube - top;
      for (let k = 0; k <= 8; k++) g.lineTo(px + (k % 2 ? 6 : -6), top + muelle * k / 8);
      g.stroke();
      g.fillStyle = puesto ? '#6cc08a' : '#b9c2c9';
      g.beginPath(); g.roundRect(px - 7, linea - 40 + sube, 14, 38, 4); g.fill();
      g.fillStyle = puesto ? '#4e9d6b' : actual ? '#ffd84a' : '#f0c040';
      g.strokeStyle = '#7a5a20';
      g.lineWidth = 1.5;
      g.beginPath(); g.roundRect(px - 7, linea + sube + 1, 14, 24, { upperLeft: 2, upperRight: 2, lowerLeft: 7, lowerRight: 7 }); g.fill(); g.stroke();
      if (actual) {
        g.strokeStyle = '#4b5560';
        g.lineWidth = 4;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(lx - 30, linea + 40);
        g.lineTo(px - 10, linea + 40);
        g.lineTo(px, linea + 28 + sube);
        g.stroke();
      }
    }
    const m = medidor;
    g.fillStyle = 'rgba(255,255,255,.92)';
    g.beginPath(); g.roundRect(m.x - 10, m.y - 30, m.w + 20, m.h + 58, 16); g.fill();
    g.fillStyle = '#4b3426';
    g.font = '800 12px system-ui, sans-serif';
    g.fillText(abriendo > 0 ? '¡Abierta! 🔓' : bloqueo > 0 ? '¡Uy! Espera…' : 'Toca en la zona verde', W / 2, m.y - 14);
    g.fillStyle = '#e8d8c0';
    g.beginPath(); g.roundRect(m.x, m.y, m.w, m.h, 10); g.fill();
    const w = ancho();
    g.fillStyle = bloqueo > 0 ? '#e5a0a0' : '#6cc08a';
    g.beginPath(); g.roundRect(m.x + m.w * (zc - w / 2), m.y + 2, m.w * w, m.h - 4, 8); g.fill();
    const nx = m.x + m.w * pos;
    g.fillStyle = '#d93a2f';
    g.beginPath(); g.moveTo(nx, m.y - 4); g.lineTo(nx - 7, m.y - 14); g.lineTo(nx + 7, m.y - 14); g.fill();
    g.fillRect(nx - 2, m.y - 4, 4, m.h + 8);
    for (let i = 0; i < pins; i++) {
      g.fillStyle = i < fijados ? '#6cc08a' : '#d8c8b0';
      g.beginPath(); g.arc(W / 2 + (i - (pins - 1) / 2) * 18, m.y + m.h + 16, 6, 0, Math.PI * 2); g.fill();
    }
    L.efectos(dt);
  });
  cronometro(j, 50, () => {
    parar();
    j.final(`¡${abiertas} cerraduras abiertas!${fallos ? ` (${fallos} fallos)` : ''}`, Math.max(0, Math.min(1, (abiertas + fijados / pins - fallos * 0.12) / 5)));
  });
}

const PLATOS_S = ['🍣', '🍙', '🍤', '🥟', '🍜', '🍡'];
const COLOR_PLATO = { '🍣': '#e0533f', '🍙': '#3c7fd0', '🍤': '#f2c15b', '🥟': '#6cc08a', '🍜': '#a070d8', '🍡': '#e58f9e' };
const CLIENTES_S = ['👩', '👨‍🦰', '👵', '🧑', '👱‍♀️', '🧔', '👧', '🧑‍🦳', '👨‍💼', '👩‍🎤'];

export function jugarSushi(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Arrastra cada plato de la cinta hasta el cliente que lo ha pedido. ¡Que no se cansen de esperar!');
  let servidos = 0, fallos = 0, enfadados = 0, tt = 0, saleEn = 0.3, desplaz = 0, coge = null;
  const cintaY = H * 0.6, cintaH = 74;
  const platos = [];
  const anchoA = (W - 24) / 3;
  const asientos = [0, 1, 2].map(i => ({ i, x: 12 + i * anchoA, y: 58, w: anchoA, h: cintaY - cintaH / 2 - 70, pide: [], paciencia: 0, max: 1, cliente: null, vacio: 0.4 + i * 0.6, cara: null, caraT: 0 }));
  const marcar = () => marcador(j, `🍱 ${servidos} servidos · ❌ ${fallos} · 😤 ${enfadados}`);
  marcar();
  const sentar = a => {
    a.cliente = CLIENTES_S[azar(CLIENTES_S.length)];
    const n = 1 + (Math.random() < Math.min(0.7, 0.2 + tt * 0.012) ? 1 : 0);
    a.pide = Array.from({ length: n }, () => PLATOS_S[azar(PLATOS_S.length)]);
    a.max = a.paciencia = 13 + n * 5 - Math.min(5, tt * 0.08);
    a.cara = null;
  };
  const vaciar = (a, feliz) => {
    a.cara = feliz ? '😋' : '😤';
    a.caraT = 0.8;
    a.cliente = null;
    a.pide = [];
    a.vacio = 1.2 + Math.random();
  };
  const sacar = () => {
    const vivos = asientos.flatMap(a => a.pide);
    const tipo = vivos.length && Math.random() < 0.6 ? vivos[azar(vivos.length)] : PLATOS_S[azar(PLATOS_S.length)];
    platos.push({ tipo, x: W + 40, y: cintaY, fuera: false });
  };
  const enA = (p, a) => p.x > a.x && p.x < a.x + a.w && p.y > a.y - 20 && p.y < a.y + a.h + 40;
  L.abajo = p => {
    const pl = platos.find(q => !q.fuera && Math.hypot(q.x - p.x, q.y - p.y) < 34);
    if (pl) { coge = pl; pl.cogido = true; s.sonido.tic && s.sonido.tic(); }
  };
  L.mover = p => { if (coge) { coge.x = p.x; coge.y = p.y; } };
  L.arriba = p => {
    if (!coge) return;
    const pl = coge;
    coge = null;
    pl.cogido = false;
    const a = asientos.find(q => enA(p, q));
    if (!a) return;
    const k = a.cliente ? a.pide.indexOf(pl.tipo) : -1;
    if (k >= 0) {
      a.pide.splice(k, 1);
      pl.fuera = true;
      s.sonido.tono ? s.sonido.tono(880, 0, 0.08, { tipo: 'triangle', volumen: 0.06 }) : 0;
      L.flotar(a.x + a.w / 2, a.y + 40, '¡Ñam!', '#3a8f5a');
      if (!a.pide.length) {
        servidos++;
        s.sonido.arreglo();
        L.chispa(a.x + a.w / 2, a.y + 50, '⭐', 5);
        vaciar(a, true);
      }
    } else {
      fallos++;
      s.sonido.error();
      L.flotar(a.x + a.w / 2, a.y + 40, a.cliente ? `No ha pedido ${pl.tipo}` : 'Ese sitio está vacío', '#d9534f');
    }
    marcar();
  };
  j.estadoBot = () => {
    if (coge) return { nada: 1 };
    for (const pl of platos) {
      if (pl.fuera || pl.x > W - 30 || pl.x < 40) continue;
      const a = asientos.find(q => q.cliente && q.pide.includes(pl.tipo));
      if (a) return { desde: [pl.x, pl.y], hasta: [a.x + a.w / 2, a.y + a.h * 0.6] };
    }
    return { nada: 1 };
  };
  const parar = bucle(j, dt => {
    tt += dt;
    const vel = (0.11 + Math.min(0.06, tt * 0.0015)) * W;
    desplaz = (desplaz + vel * dt) % 36;
    saleEn -= dt;
    if (saleEn <= 0) { saleEn = 1.25 + Math.random() * 0.6; sacar(); }
    for (const pl of [...platos]) {
      if (pl.fuera) { platos.splice(platos.indexOf(pl), 1); continue; }
      if (!pl.cogido) {
        pl.x -= vel * dt;
        pl.y += (cintaY - pl.y) * Math.min(1, dt * 10);
      }
      if (pl.x < -50) platos.splice(platos.indexOf(pl), 1);
    }
    for (const a of asientos) {
      if (a.caraT > 0) a.caraT -= dt;
      if (!a.cliente) { a.vacio -= dt; if (a.vacio <= 0) sentar(a); continue; }
      a.paciencia -= dt;
      if (a.paciencia <= 0) { enfadados++; s.sonido.error(); vaciar(a, false); marcar(); }
    }
    const gp = g.createLinearGradient(0, 0, 0, H);
    gp.addColorStop(0, '#f3e6cc');
    gp.addColorStop(1, '#e6d2ac');
    g.fillStyle = gp;
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(120,80,40,.25)';
    g.lineWidth = 2;
    for (let x = 0; x < W; x += 46) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, cintaY - 80); g.stroke(); }
    if (H > 560) for (const fx of [W * 0.2, W * 0.8]) {
      g.fillStyle = '#6b4a2a';
      g.fillRect(fx - 34, 62, 68, 52);
      g.fillStyle = '#e8f2f8';
      g.fillRect(fx - 29, 67, 58, 42);
      emoji(g, fx < W / 2 ? '🗻' : '🌸', fx, 88, 30);
    }
    if (H > 560) {
      g.fillStyle = '#2f3e6e';
      g.beginPath(); g.roundRect(W / 2 - 44, 58, 88, 60, 6); g.fill();
      g.fillStyle = '#fff';
      g.font = '900 15px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('SUSHI', W / 2, 78);
      g.fillText('BAR', W / 2, 98);
    }
    for (let i = 0; i < 4; i++) {
      const x = 30 + i * (W - 60) / 3;
      g.fillStyle = '#d24a3a';
      g.beginPath(); g.ellipse(x, 18, 13, 16, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2a1a10'; g.fillRect(x - 13, 4, 26, 3); g.fillRect(x - 13, 29, 26, 3);
    }
    for (const a of asientos) {
      const cx = a.x + a.w / 2, base = cintaY - cintaH / 2 - 26;
      g.fillStyle = '#8a5e3a';
      g.fillRect(cx - 4, base - 20, 8, 22);
      g.fillStyle = '#b5764a';
      g.beginPath(); g.ellipse(cx, base - 22, 26, 7, 0, 0, Math.PI * 2); g.fill();
      if (a.cliente) {
        emoji(g, a.cliente, cx, base - 52, 44);
        if (coge && L.puntero && enA(L.puntero, a)) { g.strokeStyle = '#f2c15b'; g.lineWidth = 4; g.beginPath(); g.roundRect(a.x + 4, a.y, a.w - 8, a.h + 30, 14); g.stroke(); }
        const bw = Math.max(54, a.pide.length * 32 + 16);
        const by = base - 132;
        g.fillStyle = '#fff';
        g.beginPath(); g.roundRect(cx - bw / 2, by, bw, 40, 12); g.fill();
        g.beginPath(); g.moveTo(cx - 6, by + 38); g.lineTo(cx, by + 48); g.lineTo(cx + 6, by + 38); g.fill();
        a.pide.forEach((p, i) => emoji(g, p, cx + (i - (a.pide.length - 1) / 2) * 32, by + 20, 24));
        const k = Math.max(0, a.paciencia / a.max);
        g.fillStyle = 'rgba(0,0,0,.15)';
        g.beginPath(); g.roundRect(cx - 34, base - 12, 68, 7, 4); g.fill();
        g.fillStyle = k > 0.5 ? '#6cc08a' : k > 0.25 ? '#f2c15b' : '#e57373';
        g.beginPath(); g.roundRect(cx - 34, base - 12, 68 * k, 7, 4); g.fill();
      } else if (a.caraT > 0) {
        g.globalAlpha = Math.min(1, a.caraT * 2);
        emoji(g, a.cara, cx, base - 52 - (0.8 - a.caraT) * 30, 44);
        g.globalAlpha = 1;
      }
    }
    g.fillStyle = '#c99a62';
    g.fillRect(0, cintaY - cintaH / 2 - 22, W, 22);
    g.fillStyle = '#a87a48';
    g.fillRect(0, cintaY - cintaH / 2 - 4, W, 4);
    g.fillStyle = '#5a6168';
    g.fillRect(0, cintaY - cintaH / 2, W, cintaH);
    g.fillStyle = '#6f777f';
    for (let x = -desplaz; x < W + 36; x += 36) { g.beginPath(); g.roundRect(x + 2, cintaY - cintaH / 2 + 6, 32, cintaH - 12, 6); g.fill(); }
    g.fillStyle = '#c8ccd0';
    g.fillRect(0, cintaY - cintaH / 2, W, 4);
    g.fillRect(0, cintaY + cintaH / 2 - 4, W, 4);
    const pinta = pl => {
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.beginPath(); g.ellipse(pl.x + 2, pl.y + 5, 28, 12, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff';
      g.beginPath(); g.ellipse(pl.x, pl.y, 28, 13, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = COLOR_PLATO[pl.tipo];
      g.lineWidth = 4;
      g.stroke();
      emoji(g, pl.tipo, pl.x, pl.y - 8, 30);
    };
    platos.filter(p => !p.cogido).forEach(pinta);
    g.fillStyle = '#e9dcc4';
    g.fillRect(0, cintaY + cintaH / 2, W, H - cintaY - cintaH / 2);
    g.strokeStyle = 'rgba(120,90,50,.18)';
    g.lineWidth = 1;
    for (let y = cintaY + cintaH / 2 + 30; y < H; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = '#b5864e';
    g.fillRect(0, H - 70, W, 70);
    g.fillStyle = '#9a6e3c';
    g.fillRect(0, H - 70, W, 6);
    g.fillStyle = '#f2ece0';
    g.beginPath(); g.roundRect(W * 0.5, H - 92, W * 0.42, 26, 6); g.fill();
    g.fillStyle = '#e8e0d0';
    g.fillRect(W - 70, cintaY - cintaH / 2 - 2, 70, cintaH + 4);
    g.fillStyle = '#d24a3a';
    g.fillRect(W - 70, cintaY - cintaH / 2 - 2, 70, 12);
    emoji(g, '👨‍🍳', W * 0.24, H - 104, 64);
    emoji(g, '🔪', W * 0.56, H - 82, 22);
    emoji(g, '🐟', W * 0.7, H - 84, 30);
    emoji(g, '🍚', W * 0.84, H - 86, 30);
    emoji(g, '🍵', W * 0.12, H - 36, 26);
    emoji(g, '🥢', W * 0.5, H - 36, 26);
    emoji(g, '🍶', W * 0.86, H - 36, 26);
    if (coge) pinta(coge);
    L.efectos(dt);
  });
  cronometro(j, 60, () => {
    parar();
    j.final(`¡${servidos} clientes servidos!${enfadados ? ` (${enfadados} se fueron enfadados)` : ''}`, Math.max(0, Math.min(1, (servidos - fallos * 0.5 - enfadados * 0.7) / 11)));
  });
}

const SABORES_H = { fresa: ['#f4a6b8', 'fresa', '#e07c94'], choco: ['#8a5a3c', 'chocolate', '#6a3f26'], vainilla: ['#fff1c9', 'vainilla', '#e8d39a'], menta: ['#a8e6cf', 'menta', '#78c8aa'], limon: ['#fff176', 'limón', '#e6d040'], mora: ['#9b7ede', 'mora', '#7a5cc0'] };
const CLAVES_H = Object.keys(SABORES_H);

function bola(g, k, x, y, r, t = 0) {
  const [c, , o] = SABORES_H[k];
  g.fillStyle = o;
  g.beginPath();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; g.lineTo(x - Math.cos(a) * r * 1.05, y + r * 0.35 + Math.sin(a) * 4 * (i % 2)); }
  g.lineTo(x - r, y);
  g.fill();
  g.fillStyle = c;
  g.beginPath(); g.arc(x, y, r, Math.PI * 0.95, Math.PI * 2.05); g.fill();
  g.beginPath(); g.ellipse(x, y + r * 0.1, r, r * 0.4, 0, 0, Math.PI); g.fill();
  g.fillStyle = 'rgba(255,255,255,.45)';
  g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.4, r * 0.28, r * 0.16, -0.6, 0, Math.PI * 2); g.fill();
  if (k === 'choco' || k === 'vainilla') {
    const cs = ['#e0533f', '#6cc08a', '#3c7fd0', '#f2c15b'];
    for (let i = 0; i < 5; i++) { g.fillStyle = cs[i % 4]; g.save(); g.translate(x + Math.cos(i * 2.1 + t) * r * 0.5, y - r * 0.3 + Math.sin(i * 1.7) * r * 0.3); g.rotate(i); g.fillRect(-3, -1, 6, 2); g.restore(); }
  }
  if (k === 'menta' || k === 'mora') {
    g.fillStyle = k === 'menta' ? '#4a2e1e' : '#5a3a9a';
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x + Math.cos(i * 2.4) * r * 0.5, y - r * 0.2 + Math.sin(i * 1.3) * r * 0.35, 2, 0, Math.PI * 2); g.fill(); }
  }
}

function cucurucho(g, x, y, k = 1) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.fillStyle = '#e0a85a';
  g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.lineTo(0, 62); g.fill();
  g.strokeStyle = '#b87a34';
  g.lineWidth = 1.5;
  g.save();
  g.clip();
  for (let i = -6; i < 7; i++) { g.beginPath(); g.moveTo(i * 9, 0); g.lineTo(i * 9 + 40, 62); g.stroke(); g.beginPath(); g.moveTo(i * 9, 0); g.lineTo(i * 9 - 40, 62); g.stroke(); }
  g.restore();
  g.fillStyle = '#c98a40';
  g.beginPath(); g.roundRect(-24, -4, 48, 9, 4); g.fill();
  g.restore();
}

export function jugarHeladeria(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Mueve el cucurucho. Coge las bolas en el orden del pedido, de abajo a arriba. ¡Una equivocada estropea el helado!');
  let x = W / 2, meta = W / 2, pedido = [], llevo = 0, helados = 0, estropeados = 0, guindas = 0, tt = 0, prox = 0.5, cambiando = 0, cliente = '🧒', plof = [], sale = null;
  const caen = [];
  const R = 22, conoY = H - 92;
  const marcar = () => marcador(j, `🍦 ${helados} helados · 🍒 ${guindas} · 💔 ${estropeados}`);
  const nuevoPedido = () => {
    const n = Math.min(5, 2 + Math.floor(helados / 2));
    pedido = Array.from({ length: n }, () => CLAVES_H[azar(CLAVES_H.length)]);
    llevo = 0;
    cliente = ['🧒', '👧', '👦', '👩', '👴', '🧑', '👵', '👨'][azar(8)];
  };
  nuevoPedido();
  marcar();
  L.abajo = p => { meta = p.x; };
  L.mover = p => { meta = p.x; };
  const pilaY = () => conoY - 4 - llevo * R * 0.95;
  j.estadoBot = () => {
    const quiero = pedido[llevo];
    const buenas = caen.filter(b => b.k === quiero && b.y < pilaY() && b.y > 40).sort((a, b) => b.y - a.y);
    const malas = caen.filter(b => b.k !== quiero && b.y < pilaY() && b.y > pilaY() - 120);
    let objetivo = buenas.length ? buenas[0].x : x;
    if (!buenas.length) for (const m of malas) if (Math.abs(m.x - objetivo) < 50) objetivo = m.x < W / 2 ? m.x + 90 : m.x - 90;
    return { x, meta: Math.max(30, Math.min(W - 30, objetivo)), y: conoY };
  };
  const parar = bucle(j, dt => {
    tt += dt;
    meta = Math.max(30, Math.min(W - 30, meta));
    x += (meta - x) * Math.min(1, dt * 14);
    cambiando = Math.max(0, cambiando - dt);
    prox -= dt;
    if (prox <= 0) {
      prox = Math.max(0.42, 0.9 - tt * 0.008);
      if (Math.random() < 0.07) caen.push({ k: 'guinda', x: 30 + Math.random() * (W - 60), y: 70, v: H * 0.32 });
      else {
        const toca = pedido[llevo] || CLAVES_H[azar(CLAVES_H.length)];
        const k = Math.random() < 0.42 ? toca : CLAVES_H[azar(CLAVES_H.length)];
        caen.push({ k, x: 30 + Math.random() * (W - 60), y: 70, v: H * (0.28 + Math.random() * 0.12 + Math.min(0.2, tt * 0.004)) });
      }
    }
    const py = pilaY();
    for (const b of [...caen]) {
      b.y += b.v * dt;
      if (b.y > py - R && b.y < py + 6 && Math.abs(b.x - x) < W * 0.085 + 6) {
        caen.splice(caen.indexOf(b), 1);
        if (b.k === 'guinda') {
          guindas++;
          s.sonido.pop && s.sonido.pop();
          L.flotar(x, py - 40, '🍒 ¡Guinda!', '#d93a2f');
          marcar();
          continue;
        }
        if (cambiando > 0 || llevo >= pedido.length) continue;
        if (b.k === pedido[llevo]) {
          llevo++;
          s.sonido.pop && s.sonido.pop();
          if (llevo >= pedido.length) {
            helados++;
            s.sonido.arreglo();
            L.chispa(x, py - 30, '💖', 6);
            L.flotar(x, py - 50, '¡Helado listo!', '#3a8f5a');
            sale = { pedido: pedido.slice(), x, t: 0 };
            cambiando = 0.3;
            nuevoPedido();
            marcar();
          }
        } else {
          estropeados++;
          s.sonido.error();
          L.flotar(x, py - 40, `¡Era de ${SABORES_H[b.k][1]}!`, '#d9534f');
          plof.push({ bolas: pedido.slice(0, llevo).concat(b.k), x, t: 0 });
          cambiando = 0.3;
          nuevoPedido();
          marcar();
        }
        continue;
      }
      if (b.y > H + 30) caen.splice(caen.indexOf(b), 1);
    }
    const gc = g.createLinearGradient(0, 0, 0, H);
    gc.addColorStop(0, '#9fdcf5');
    gc.addColorStop(1, '#fff3e0');
    g.fillStyle = gc;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.8)';
    for (const [cx, cy] of [[W * 0.2, 120], [W * 0.75, 170]]) { g.beginPath(); g.arc(cx + Math.sin(tt * 0.2) * 10, cy, 18, 0, Math.PI * 2); g.arc(cx + 20 + Math.sin(tt * 0.2) * 10, cy - 8, 22, 0, Math.PI * 2); g.arc(cx + 42 + Math.sin(tt * 0.2) * 10, cy, 16, 0, Math.PI * 2); g.fill(); }
    const tw = W / 9;
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#fff' : '#f07c9a'; g.fillRect(i * tw, 0, tw, 46); g.beginPath(); g.arc(i * tw + tw / 2, 46, tw / 2, 0, Math.PI); g.fill(); }
    g.fillStyle = '#e8d6bc';
    g.fillRect(0, H - 40, W, 40);
    g.fillStyle = '#f07c9a';
    g.fillRect(0, H - 40, W, 6);
    for (const b of caen) {
      if (b.k === 'guinda') emoji(g, '🍒', b.x, b.y, 28);
      else bola(g, b.k, b.x, b.y, R * 0.9, b.x);
    }
    for (const p of [...plof]) {
      p.t += dt;
      g.globalAlpha = Math.max(0, 1 - p.t);
      p.bolas.forEach((k, i) => bola(g, k, p.x + (i - p.bolas.length / 2) * 14 * p.t * 3, H - 46 + Math.min(0, -60 + p.t * 200) * 0, R * 0.8));
      g.globalAlpha = 1;
      if (p.t > 1) plof.splice(plof.indexOf(p), 1);
    }
    if (sale) {
      sale.t += dt * 1.6;
      const sx = sale.x + (40 - sale.x) * Math.min(1, sale.t), sy = conoY - Math.min(1, sale.t) * (conoY - 140);
      g.globalAlpha = Math.max(0, 1 - Math.max(0, sale.t - 0.7) * 3);
      cucurucho(g, sx, sy, 0.6);
      sale.pedido.forEach((k, i) => bola(g, k, sx, sy - 4 - i * R * 0.57, R * 0.55));
      g.globalAlpha = 1;
      if (sale.t > 1.1) sale = null;
    }
    cucurucho(g, x, conoY);
    for (let i = 0; i < llevo; i++) bola(g, pedido[i], x, conoY - 4 - i * R * 0.95, R);
    if (llevo < pedido.length) {
      g.strokeStyle = SABORES_H[pedido[llevo]][2];
      g.setLineDash([4, 4]);
      g.lineWidth = 2;
      g.beginPath(); g.arc(x, py, R, Math.PI, 0); g.stroke();
      g.setLineDash([]);
    }
    const tk = { x: 10, y: 58, w: 142, h: 40 + pedido.length * 26 };
    g.fillStyle = 'rgba(255,255,255,.94)';
    g.beginPath(); g.roundRect(tk.x, tk.y, tk.w, tk.h, 12); g.fill();
    emoji(g, cliente, tk.x + 26, tk.y + 22, 28);
    g.fillStyle = '#4b3426';
    g.font = '900 11px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText('Pide:', tk.x + 46, tk.y + 22);
    for (let i = 0; i < pedido.length; i++) {
      const yy = tk.y + tk.h - 18 - i * 26;
      bola(g, pedido[i], tk.x + 40, yy, 11);
      g.fillStyle = i < llevo ? '#3a8f5a' : i === llevo ? '#d93a2f' : '#9a8a7a';
      g.font = `${i === llevo ? 900 : 700} 11px system-ui, sans-serif`;
      g.textAlign = 'left';
      g.fillText(i < llevo ? '✔' : i === llevo ? '◀' : '', tk.x + 60, yy + 2);
      g.fillText(SABORES_H[pedido[i]][1], tk.x + 72, yy + 2);
    }
    L.efectos(dt);
  });
  cronometro(j, 55, () => {
    parar();
    j.final(`¡${helados} helados servidos!${estropeados ? ` (${estropeados} al suelo)` : ''}`, Math.max(0, Math.min(1, (helados + guindas * 0.2 - estropeados * 0.4) / 7)));
  });
}

const PANES_P = [
  { e: '🥖', n: 'Barra', t: 4.4 },
  { e: '🥐', n: 'Cruasán', t: 3.3 },
  { e: '🍞', n: 'Pan de molde', t: 5.4 },
  { e: '🥯', n: 'Rosca', t: 3.8 },
  { e: '🥨', n: 'Lazo', t: 2.9 }
];

export function jugarPanadero(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const DORADO = [0.7, 0.92], PERFECTO = [0.77, 0.85], QUEMA = 1.18;
  j.info('Toca cada pan cuando la barra llegue a la zona dorada. ¡Si te pasas, se quema!');
  let buenos = 0, perfectos = 0, quemados = 0, crudos = 0, racha = 0, tt = 0;
  const cesta = [];
  const humo = [];
  const oh = Math.min(H * 0.56, 300), ox = 14, oy = 54, ow = W - 28;
  const vx = ox + 18, vy = oy + 44, vw = ow - 36, vh = oh - 62;
  const huecos = Array.from({ length: 6 }, (_, i) => ({ i, x: vx + vw * ((i % 3) + 0.5) / 3, y: vy + vh * (Math.floor(i / 3) + 0.42) / 2, pan: null, k: 0, espera: 0.4 + i * 0.55, quemado: 0, sale: 0 }));
  const marcar = () => marcador(j, `🧺 ${buenos} panes · 🔥 ${quemados} quemados${racha >= 3 ? ` · racha ×${racha}` : ''}`);
  marcar();
  const vaciar = (h, espera) => { h.pan = null; h.k = 0; h.quemado = 0; h.espera = espera; };
  L.abajo = p => {
    const h = huecos.find(q => Math.abs(q.x - p.x) < vw / 6 && Math.abs(q.y + 10 - p.y) < vh / 4);
    if (!h || !h.pan || h.quemado) return;
    if (h.k < DORADO[0]) {
      crudos++;
      racha = 0;
      s.sonido.error();
      L.flotar(h.x, h.y - 30, '¡Crudo!', '#d9534f');
    } else {
      const perfecto = h.k >= PERFECTO[0] && h.k <= PERFECTO[1];
      buenos++;
      racha++;
      if (perfecto) perfectos++;
      s.sonido.tono ? s.sonido.tono(perfecto ? 880 : 660, 0, 0.12, { tipo: 'triangle', volumen: 0.1 }) : 0;
      if (racha % 5 === 0) s.sonido.arreglo();
      L.flotar(h.x, h.y - 30, perfecto ? '¡Perfecto!' : '¡Rico!', perfecto ? '#d29f3a' : '#3a8f5a');
      L.chispa(h.x, h.y, perfecto ? '✨' : '🌾', perfecto ? 7 : 4);
      cesta.push(h.pan.e);
      if (cesta.length > 10) cesta.shift();
    }
    vaciar(h, 0.5 + Math.random() * 0.8);
    marcar();
  };
  j.estadoBot = () => ({ listos: huecos.filter(h => h.pan && !h.quemado && h.k >= PERFECTO[0] && h.k <= PERFECTO[1]).map(h => [h.x, h.y + 10]) });
  const parar = bucle(j, dt => {
    tt += dt;
    const ritmo = 1 + tt / 55;
    for (const h of huecos) {
      if (h.quemado) { h.quemado -= dt; if (h.quemado <= 0) vaciar(h, 0.6); continue; }
      if (!h.pan) {
        h.espera -= dt;
        if (h.espera <= 0) { h.pan = PANES_P[azar(PANES_P.length)]; h.k = 0; }
        continue;
      }
      h.k += dt * ritmo / h.pan.t;
      if (h.k > DORADO[1] && Math.random() < dt * 8) humo.push({ x: h.x + (Math.random() - 0.5) * 30, y: h.y - 14, t: 0 });
      if (h.k >= QUEMA) {
        quemados++;
        racha = 0;
        s.sonido.error();
        h.quemado = 0.9;
        L.flotar(h.x, h.y - 30, '¡Quemado!', '#d9534f');
        marcar();
      }
    }
    const gp = g.createLinearGradient(0, 0, 0, H);
    gp.addColorStop(0, '#d8b48a');
    gp.addColorStop(1, '#c49a6c');
    g.fillStyle = gp;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(120,70,40,.18)';
    for (let y = 0, f = 0; y < H; y += 22, f++) for (let x = (f % 2) * 22; x < W; x += 44) g.fillRect(x + 1, y + 1, 40, 19);
    g.fillStyle = '#5d6268';
    g.beginPath(); g.roundRect(ox, oy, ow, oh, 18); g.fill();
    g.fillStyle = '#767c83';
    g.beginPath(); g.roundRect(ox + 6, oy + 6, ow - 12, 30, 10); g.fill();
    for (let i = 0; i < 3; i++) {
      g.fillStyle = '#2f3438';
      g.beginPath(); g.arc(ox + 34 + i * 34, oy + 21, 9, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#f2c15b'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(ox + 34 + i * 34, oy + 21); g.lineTo(ox + 34 + i * 34 + Math.cos(tt + i) * 7, oy + 21 + Math.sin(tt + i) * 7); g.stroke();
    }
    g.fillStyle = '#ff7a3a';
    g.beginPath(); g.arc(ox + ow - 30, oy + 21, 5 + Math.sin(tt * 6) * 1, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.font = '900 11px system-ui, sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle';
    g.fillText('220 °C', ox + ow - 44, oy + 22);
    const gi = g.createRadialGradient(W / 2, vy + vh * 0.8, 10, W / 2, vy + vh / 2, vw * 0.7);
    gi.addColorStop(0, `rgba(255,${170 + Math.sin(tt * 3) * 15},70,1)`);
    gi.addColorStop(1, '#7a2e10');
    g.fillStyle = gi;
    g.beginPath(); g.roundRect(vx, vy, vw, vh, 12); g.fill();
    g.strokeStyle = 'rgba(40,20,10,.7)';
    g.lineWidth = 3;
    for (let r = 0; r < 2; r++) { const y = vy + vh * (r + 0.72) / 2; g.beginPath(); g.moveTo(vx + 6, y); g.lineTo(vx + vw - 6, y); g.stroke(); }
    for (const h of huecos) {
      if (h.quemado) {
        emoji(g, '🔥', h.x, h.y, 40);
        continue;
      }
      if (!h.pan) continue;
      const k = h.k;
      const brillo = k < 0.8 ? 1.65 - 0.8 * k : Math.max(0.25, 1.01 - (k - 0.8) * 2);
      const sat = k < 0.8 ? 0.25 + k * 0.95 : 1;
      g.filter = `brightness(${brillo.toFixed(2)}) saturate(${sat.toFixed(2)})`;
      const sube = Math.min(1, k * 1.2);
      emoji(g, h.pan.e, h.x, h.y + 4 - sube * 2, 36 + sube * 8);
      g.filter = 'none';
      const bw = vw / 3 - 22, bx = h.x - bw / 2, by = h.y + 28;
      g.fillStyle = 'rgba(0,0,0,.45)';
      g.beginPath(); g.roundRect(bx, by, bw, 8, 4); g.fill();
      g.fillStyle = 'rgba(242,193,91,.85)';
      g.fillRect(bx + bw * DORADO[0] / QUEMA, by, bw * (DORADO[1] - DORADO[0]) / QUEMA, 8);
      g.fillStyle = k > DORADO[1] ? '#e0533f' : k >= DORADO[0] ? '#fff2a0' : '#fff';
      g.beginPath(); g.roundRect(bx, by + 1, Math.min(bw, bw * k / QUEMA), 6, 3); g.fill();
      if (k >= DORADO[0] && k <= DORADO[1]) { g.strokeStyle = 'rgba(255,240,160,.9)'; g.lineWidth = 3; g.beginPath(); g.arc(h.x, h.y + 4, 32 + Math.sin(tt * 10) * 2, 0, Math.PI * 2); g.stroke(); }
    }
    for (const m of [...humo]) {
      m.t += dt;
      g.fillStyle = `rgba(80,80,80,${0.5 * (1 - m.t)})`;
      g.beginPath(); g.arc(m.x + Math.sin(m.t * 5) * 6, m.y - m.t * 50, 6 + m.t * 10, 0, Math.PI * 2); g.fill();
      if (m.t > 1) humo.splice(humo.indexOf(m), 1);
    }
    g.fillStyle = 'rgba(255,255,255,.12)';
    g.beginPath(); g.moveTo(vx + 20, vy); g.lineTo(vx + 60, vy); g.lineTo(vx + 20, vy + vh); g.lineTo(vx - 20 + 20, vy + vh); g.fill();
    g.fillStyle = '#9aa0a6';
    g.beginPath(); g.roundRect(W / 2 - 60, oy + oh - 14, 120, 8, 4); g.fill();
    const cy = H - 56;
    g.fillStyle = '#8a5e3a';
    g.fillRect(0, cy + 20, W, H);
    g.fillStyle = '#c99a5a';
    g.beginPath(); g.ellipse(W / 2, cy + 8, 110, 30, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#a8763a';
    g.lineWidth = 2;
    for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(W / 2 + i * 24, cy - 16); g.lineTo(W / 2 + i * 24 + 6, cy + 36); g.stroke(); }
    cesta.forEach((e, i) => emoji(g, e, W / 2 - 80 + (i % 5) * 40, cy - 6 - Math.floor(i / 5) * 14, 30));
    L.efectos(dt);
  });
  cronometro(j, 45, () => {
    parar();
    j.final(buenos ? `¡${buenos} panes recién hechos!${perfectos ? ` (${perfectos} perfectos)` : ''}${quemados ? ` · ${quemados} quemados` : ''}` : 'Hoy se ha quemado todo…', Math.max(0, Math.min(1, (buenos + perfectos * 0.5 - quemados * 0.6 - crudos * 0.4) / 15)));
  });
}

export function jugarLavacoches(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const COCHES = ['🚗', '🚙', '🚕', '🚐', '🏎️', '🚓'];
  j.info('Frota el barro con la 🧽 hasta hacer espuma y luego cambia a la 🚿 para aclararla');
  let herr = 'esponja', coche = null, lavados = 0, n = 4, salida = 0, anterior = null, gotas = [], avisado = 0, tt = 0;
  const tam = Math.min(W * 0.62, 210), cy = Math.min(H * 0.46, 250);
  const bE = { x: 16, y: H - 74, w: W / 2 - 24, h: 56, texto: '🧽 Esponja', fuente: 17 };
  const bM = { x: W / 2 + 8, y: H - 74, w: W / 2 - 24, h: 56, texto: '🚿 Manguera', fuente: 17 };
  const nuevo = () => {
    const manchas = [];
    for (let i = 0; i < n; i++) manchas.push({ x: W / 2 + (Math.random() - 0.5) * tam * 0.85, y: cy + (Math.random() - 0.35) * tam * 0.3, r: 17 + Math.random() * 13, barro: 1, espuma: 0, forma: Array.from({ length: 5 }, () => [Math.random() - 0.5, Math.random() - 0.5, 0.5 + Math.random() * 0.5]) });
    coche = { e: COCHES[lavados % COCHES.length], manchas, x: -W, brillo: 0 };
    n = Math.min(9, n + 1);
  };
  nuevo();
  const marcar = () => marcador(j, `🚘 ${lavados} coches relucientes`);
  marcar();
  const elegirHerr = x => { if (herr !== x) { herr = x; s.sonido.tocar && s.sonido.tocar(); } };
  L.abajo = p => {
    if (L.dentro(p, bE)) { elegirHerr('esponja'); L.pulsado = false; return; }
    if (L.dentro(p, bM)) { elegirHerr('manguera'); L.pulsado = false; return; }
    anterior = p;
  };
  L.mover = p => {
    if (!L.pulsado || !anterior || !coche || coche.x !== 0 || salida) { anterior = p; return; }
    const d = Math.hypot(p.x - anterior.x, p.y - anterior.y);
    for (const m of coche.manchas) {
      if (Math.hypot(p.x - m.x, p.y - m.y) > m.r * 1.5) continue;
      if (herr === 'esponja') {
        if (m.barro > 0) {
          const q = Math.min(m.barro, d / (m.r * 7));
          m.barro -= q;
          m.espuma = Math.min(1, m.espuma + q * 1.2);
          if (Math.random() < 0.3) L.particulas.push({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 40, vida: 0.7, color: 'rgba(255,255,255,.9)', r: 3 + Math.random() * 3 });
          if (Math.random() < 0.15) s.sonido.chasquido && s.sonido.chasquido();
        }
      } else if (m.barro > 0.05) {
        if (performance.now() - avisado > 1500) { avisado = performance.now(); L.flotar(m.x, m.y - 30, '¡Primero la esponja!', '#d9534f'); }
      } else if (m.espuma > 0) {
        m.espuma = Math.max(0, m.espuma - d / (m.r * 4.5));
        if (m.espuma === 0) { m.barro = 0; s.sonido.pop && s.sonido.pop(); }
      }
    }
    anterior = p;
  };
  j.estadoBot = () => ({ listo: !!coche && coche.x === 0 && !salida, herr, manchas: coche ? coche.manchas.map(m => [m.x, m.y, m.r, m.barro, m.espuma]) : [], bE: [bE.x + bE.w / 2, bE.y + bE.h / 2], bM: [bM.x + bM.w / 2, bM.y + bM.h / 2] });
  const parar = bucle(j, dt => {
    tt += dt;
    if (coche.x < 0) coche.x = Math.min(0, coche.x + dt * W * 2.2);
    if (salida) {
      coche.x += dt * W * 2.6;
      if (coche.x > W) { salida = 0; nuevo(); }
    }
    const gp = g.createLinearGradient(0, 0, 0, H);
    gp.addColorStop(0, '#3e4a56');
    gp.addColorStop(1, '#5a6874');
    g.fillStyle = gp;
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#2c353e';
    g.fillRect(0, 0, W, 48);
    for (let x = 10; x < W; x += 52) { g.fillStyle = `rgba(255,240,180,${0.6 + 0.3 * Math.sin(tt * 3 + x)})`; g.beginPath(); g.roundRect(x, 34, 30, 8, 4); g.fill(); }
    for (const sx of [12, W - 34]) {
      g.fillStyle = sx < W / 2 ? '#3c7fd0' : '#e0533f';
      g.beginPath(); g.roundRect(sx, 60, 22, cy + tam * 0.3 - 40, 10); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.35)';
      g.lineWidth = 2;
      for (let y = 66 + ((tt * 80) % 14); y < cy + tam * 0.3 + 10; y += 14) { g.beginPath(); g.moveTo(sx + 2, y); g.lineTo(sx + 20, y - 4); g.stroke(); }
    }
    const suelo = cy + tam * 0.3;
    g.fillStyle = '#7d8a95';
    g.fillRect(0, suelo, W, H - suelo);
    g.fillStyle = '#9aa6ad';
    for (let x = -((tt * 60) % 60); x < W; x += 60) g.fillRect(x, suelo + 10, 36, 6);
    g.fillStyle = 'rgba(120,190,240,.35)';
    g.beginPath(); g.ellipse(W / 2, suelo + 30, W * 0.4, 10, 0, 0, Math.PI * 2); g.fill();
    g.save();
    g.translate(coche.x, 0);
    g.save();
    g.translate(W / 2, cy);
    g.scale(-1, 1);
    emoji(g, coche.e, 0, 0, tam);
    g.restore();
    for (const m of coche.manchas) {
      if (m.barro > 0) {
        g.globalAlpha = Math.min(1, m.barro * 1.1) * 0.92;
        g.fillStyle = '#6b4a2b';
        for (const [dx, dy, k] of m.forma) { g.beginPath(); g.arc(m.x + dx * m.r, m.y + dy * m.r, m.r * k, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#8a6440';
        g.beginPath(); g.arc(m.x - m.r * 0.2, m.y - m.r * 0.2, m.r * 0.3, 0, Math.PI * 2); g.fill();
      }
      if (m.espuma > 0) {
        g.globalAlpha = Math.min(1, m.espuma);
        for (const [dx, dy, k] of m.forma) {
          g.fillStyle = '#fff';
          g.beginPath(); g.arc(m.x + dx * m.r * 1.3, m.y + dy * m.r * 1.3, m.r * k * 0.75, 0, Math.PI * 2); g.fill();
          g.strokeStyle = 'rgba(150,200,255,.8)';
          g.lineWidth = 1.5;
          g.stroke();
        }
      }
    }
    g.globalAlpha = 1;
    if (coche.brillo > 0) {
      coche.brillo -= dt;
      for (let i = 0; i < 5; i++) emoji(g, '✨', W / 2 + Math.cos(i * 1.7 + tt * 5) * tam * 0.45, cy + Math.sin(i * 2.3) * 40, 28);
    }
    g.restore();
    const p = L.puntero;
    if (L.pulsado && p && herr === 'manguera' && p.y < bE.y - 10) for (let i = 0; i < 3; i++) gotas.push({ x: W - 10, y: 50, tx: p.x + (Math.random() - 0.5) * 24, ty: p.y + (Math.random() - 0.5) * 24, t: 0 });
    g.fillStyle = 'rgba(80,170,240,.85)';
    for (const go of gotas) {
      go.t += dt * 4;
      g.beginPath(); g.arc(go.x + (go.tx - go.x) * go.t, go.y + (go.ty - go.y) * go.t - Math.sin(go.t * Math.PI) * 30, 3, 0, Math.PI * 2); g.fill();
    }
    gotas = gotas.filter(go => go.t < 1);
    L.boton({ ...bE, color: herr === 'esponja' ? '#ffe9a0' : '#fff' }, herr === 'esponja');
    const pideM = herr === 'esponja' && coche.manchas.every(m => m.barro <= 0.05) && coche.manchas.some(m => m.espuma > 0);
    L.boton({ ...bM, color: herr === 'manguera' ? '#cfe8ff' : pideM ? `rgb(255,${220 + Math.sin(tt * 10) * 30},150)` : '#fff' }, herr === 'manguera');
    if (p && p.y < bE.y - 10) emoji(g, herr === 'esponja' ? '🧽' : '🚿', p.x + 14, p.y - 22, 36);
    if (!salida && coche.x === 0 && coche.manchas.every(m => m.barro <= 0.05 && m.espuma <= 0)) {
      lavados++;
      coche.brillo = 0.8;
      salida = 0.001;
      s.sonido.arreglo();
      L.flotar(W / 2, cy - tam * 0.4, '✨ ¡Reluciente!', '#3a8f5a');
      marcar();
      herr = 'esponja';
    }
    L.efectos(dt);
  });
  cronometro(j, 55, () => {
    parar();
    const parcial = coche ? coche.manchas.filter(m => m.barro <= 0.05 && m.espuma <= 0).length / coche.manchas.length : 0;
    j.final(lavados ? `¡${lavados} coches relucientes! 🚘✨` : 'Los coches siguen llenos de barro…', Math.max(0, Math.min(1, (lavados + parcial * 0.6) / 5)));
  });
}

export function jugarMusico(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  const ACORDES = [[262, 330, 392], [294, 349, 440], [330, 392, 494]];
  const COLORES = ['#e0533f', '#f2c15b', '#3c7fd0'];
  const INSTR = ['🎸', '🥁', '🎺'];
  const GENTE = ['🧑', '👩', '👨‍🦳', '👧', '🧔', '👵', '🧑‍🦱', '👨‍👧', '👩‍🦰', '🕺'];
  j.info('Toca el carril cuando la nota pase por la línea');
  const VIAJE = 1.7, LINEA = 0.84;
  const pista = { x: W * 0.06, y: 48, w: W * 0.88, h: H - 48 - 120 };
  let notas = [], puntos = 0, racha = 0, mejor = 0, monedas = 0, aciertos = 0, fallos = 0, tt = 0, prox = 1, acorde = 0, golpe = [0, 0, 0], caen = [];
  const marcar = () => marcador(j, `🎵 ${aciertos} notas · 🪙 ${monedas}${racha >= 4 ? ` · racha ×${racha}` : ''}`);
  marcar();
  const carrilX = c => pista.x + pista.w * (c + 0.5) / 3;
  const lineaY = pista.y + pista.h * LINEA;
  const tocar = c => {
    golpe[c] = 0.25;
    let mejorN = null, dist = Infinity;
    for (const n of notas) {
      if (n.c !== c || n.hecha) continue;
      const d = Math.abs((LINEA - n.y) * VIAJE);
      if (d < dist) { dist = d; mejorN = n; }
    }
    const x = carrilX(c);
    if (mejorN && dist < 0.19) {
      mejorN.hecha = 'bien';
      mejorN.t = 0;
      const perfecto = dist < 0.08;
      aciertos++;
      racha++;
      mejor = Math.max(mejor, racha);
      puntos += (perfecto ? 2 : 1) * (racha >= 10 ? 2 : 1);
      s.sonido.tono ? s.sonido.tono(ACORDES[acorde][c] * (perfecto ? 2 : 1), 0, 0.3, { tipo: 'triangle', volumen: 0.12 }) : 0;
      L.flotar(x, lineaY - 34, perfecto ? '¡Perfecto!' : 'Bien', perfecto ? '#d29f3a' : '#3a8f5a');
      if (perfecto) L.chispa(x, lineaY, '✨', 3);
      if (racha % 5 === 0) {
        const m = 1 + Math.floor(racha / 10);
        monedas += m;
        for (let i = 0; i < m + 1; i++) caen.push({ x: W * 0.82 + (Math.random() - 0.5) * 20, y: H - 160 - i * 20, t: 0 });
      }
    } else {
      racha = 0;
      s.sonido.error();
    }
    marcar();
  };
  L.abajo = p => { if (p.x > pista.x - 10 && p.x < pista.x + pista.w + 10) tocar(Math.max(0, Math.min(2, Math.floor((p.x - pista.x) / (pista.w / 3))))); };
  j.botTocar = c => tocar(c);
  j.estadoBot = () => ({ notas: notas.filter(n => !n.hecha).map(n => [n.c, (LINEA - n.y) * VIAJE]) });
  const parar = bucle(j, dt => {
    tt += dt;
    prox -= dt;
    if (prox <= 0 && tt < 34) {
      prox = Math.max(0.36, 0.78 - tt * 0.012) * (Math.random() < 0.25 ? 0.5 : 1);
      const c = azar(3);
      notas.push({ c, y: -0.06, hecha: false });
      if (tt > 12 && Math.random() < 0.18) notas.push({ c: (c + 1 + azar(2)) % 3, y: -0.06, hecha: false });
      if (Math.random() < 0.12) acorde = azar(ACORDES.length);
    }
    for (const n of notas) {
      if (n.hecha) { n.t += dt; continue; }
      n.y += dt / VIAJE;
      if ((n.y - LINEA) * VIAJE > 0.2) { n.hecha = 'mal'; n.t = 0; fallos++; if (racha) { racha = 0; marcar(); } }
    }
    notas = notas.filter(n => !n.hecha || n.t < 0.3);
    const gc = g.createLinearGradient(0, 0, 0, H);
    gc.addColorStop(0, '#1e2448');
    gc.addColorStop(1, '#3a3060');
    g.fillStyle = gc;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(140,70,60,.35)';
    for (let y = 0, f = 0; y < H - 110; y += 20, f++) for (let x = (f % 2) * 20; x < W; x += 40) g.fillRect(x + 1, y + 1, 38, 18);
    const fa = g.createRadialGradient(W * 0.1, 60, 4, W * 0.1, 60, 150);
    fa.addColorStop(0, 'rgba(255,230,150,.55)');
    fa.addColorStop(1, 'rgba(255,230,150,0)');
    g.fillStyle = fa;
    g.fillRect(0, 0, W, H);
    for (let c = 0; c < 3; c++) {
      const x0 = pista.x + pista.w * c / 3;
      g.fillStyle = `rgba(20,20,50,${0.45 - golpe[c] * 0.8})`;
      g.beginPath(); g.roundRect(x0 + 4, pista.y, pista.w / 3 - 8, pista.h, 12); g.fill();
      g.fillStyle = `rgba(255,255,255,${0.05 + golpe[c] * 0.6})`;
      g.beginPath(); g.roundRect(x0 + 4, pista.y, pista.w / 3 - 8, pista.h, 12); g.fill();
      golpe[c] = Math.max(0, golpe[c] - dt);
    }
    g.strokeStyle = '#fff';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(pista.x, lineaY); g.lineTo(pista.x + pista.w, lineaY); g.stroke();
    for (let c = 0; c < 3; c++) {
      g.fillStyle = COLORES[c];
      g.globalAlpha = 0.35 + golpe[c] * 2;
      g.beginPath(); g.arc(carrilX(c), lineaY, 22, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
      emoji(g, INSTR[c], carrilX(c), (lineaY + pista.y + pista.h) / 2 + 4, 24);
    }
    for (const n of notas) {
      const x = carrilX(n.c), y = pista.y + pista.h * n.y;
      const k = n.hecha ? Math.max(0, 1 - n.t / 0.3) : 1;
      g.globalAlpha = k;
      const r = n.hecha === 'bien' ? 18 + n.t * 60 : 18;
      g.fillStyle = n.hecha === 'mal' ? '#666' : COLORES[n.c];
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#fff';
      g.font = '900 20px serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(n.c === 1 ? '♫' : '♪', x, y + 1);
      g.globalAlpha = 1;
    }
    const acera = H - 76;
    g.fillStyle = '#5a5a66';
    g.fillRect(0, acera, W, H - acera);
    g.fillStyle = '#6c6c78';
    for (let x = 0; x < W; x += 46) g.fillRect(x + 2, acera + 4, 42, 30);
    emoji(g, '🧑‍🎤', W * 0.12, acera + 4, 46);
    const ngente = Math.min(GENTE.length, Math.floor(racha / 3));
    for (let i = 0; i < ngente; i++) emoji(g, GENTE[i], W * 0.26 + i * (W * 0.48 / GENTE.length), acera + 18 - Math.abs(Math.sin(tt * 6 + i)) * 6, 26);
    emoji(g, '🎩', W * 0.86, acera + 30, 40);
    g.fillStyle = '#f2c15b';
    g.font = '900 14px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText(`🪙 ${monedas}`, W * 0.86, acera + 60);
    for (const m of [...caen]) {
      m.t += dt;
      emoji(g, '🪙', m.x, m.y + m.t * m.t * 300, 18);
      if (m.y + m.t * m.t * 300 > acera + 24) caen.splice(caen.indexOf(m), 1);
    }
    L.efectos(dt);
  });
  cronometro(j, 37, () => {
    parar();
    j.final(`¡${aciertos} notas y ${monedas} 🪙 en el sombrero!${mejor >= 10 ? ` Racha máxima: ${mejor}` : ''}`, Math.max(0, Math.min(1, (puntos + monedas) / 95)));
  });
}

const VEHICULOS_M = [
  { e: '🚗', n: 'coche', ruedas: 4, zona: 0.14 },
  { e: '🚲', n: 'bici', ruedas: 2, zona: 0.09 },
  { e: '🛵', n: 'moto', ruedas: 2, zona: 0.11 },
  { e: '🚙', n: 'todoterreno', ruedas: 4, zona: 0.12 },
  { e: '🛻', n: 'furgoneta', ruedas: 4, zona: 0.1 }
];

export function jugarMecanico(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Mantén pulsado para inflar y suelta dentro de la zona verde. Si te quedas corto, sigue inflando');
  let v = null, rueda = 0, p = 0, sujeto = 0, quieto = 0, zona = [0.6, 0.74], ok = 0, perfectas = 0, reventadas = 0, idx = 0, espera = 0, tt = 0, entra = 0, pum = 0, inflando = false;
  const marcar = () => marcador(j, `🛞 ${ok} ruedas · 💥 ${reventadas} reventadas`);
  const nuevaRueda = () => {
    p = 0.08 + Math.random() * 0.15;
    const ancho = Math.max(0.065, v.zona - ok * 0.004);
    const ini = 0.5 + Math.random() * (0.88 - ancho - 0.5);
    zona = [ini, ini + ancho];
    quieto = 0;
  };
  const nuevo = () => { v = { ...VEHICULOS_M[idx++ % VEHICULOS_M.length], estado: [] }; rueda = 0; entra = 1; nuevaRueda(); };
  nuevo();
  marcar();
  const boton = { x: 24, y: H - 84, w: W - 48, h: 62, texto: '💨 Mantén para inflar', fuente: 18 };
  L.abajo = () => { if (espera <= 0) { inflando = true; sujeto = 0; } };
  L.arriba = () => { inflando = false; };
  j.botPulsar = b => { if (b && !inflando) sujeto = 0; inflando = b && espera <= 0; };
  j.estadoBot = () => ({ p, zona, inflando, espera });
  const terminarRueda = bien => {
    v.estado[rueda] = bien;
    rueda++;
    marcar();
    if (rueda >= v.ruedas) {
      espera = 0.9;
      inflando = false;
      if (v.estado.every(Boolean)) { s.sonido.arreglo(); L.flotar(W / 2, 120, `¡${v.n[0].toUpperCase() + v.n.slice(1)} listo! 👍`, '#3a8f5a'); }
    } else nuevaRueda();
  };
  const gx = W * 0.72, gy = Math.min(H * 0.5, 300), gr = Math.min(62, W * 0.17);
  const rx = W * 0.28, ry = gy;
  const ang = q => Math.PI * 0.75 + Math.min(1.05, q) * Math.PI * 1.5;
  const parar = bucle(j, dt => {
    tt += dt;
    entra = Math.max(0, entra - dt * 2.5);
    pum = Math.max(0, pum - dt);
    if (espera > 0) {
      espera -= dt;
      if (espera <= 0) nuevo();
    } else {
      if (inflando) {
        sujeto += dt;
        p += (0.1 + sujeto * 0.32) * dt;
        p += Math.sin(tt * 16) * 0.004;
        quieto = 0;
        if (Math.random() < 0.3 && s.sonido.ruido) s.sonido.ruido(0.05, { volumen: 0.03, freq: 900 + p * 1200, q: 1 });
      } else {
        p = Math.max(0, p - 0.025 * dt);
        if (p >= zona[0] && p <= zona[1]) {
          quieto += dt;
          if (quieto > 0.45) {
            const perfecta = Math.abs(p - (zona[0] + zona[1]) / 2) < (zona[1] - zona[0]) * 0.2;
            ok++;
            if (perfecta) perfectas++;
            s.sonido.tono ? s.sonido.tono(perfecta ? 990 : 740, 0, 0.15, { tipo: 'triangle', volumen: 0.1 }) : 0;
            L.flotar(rx, ry - 70, perfecta ? '¡Perfecta!' : '¡Bien!', perfecta ? '#d29f3a' : '#3a8f5a');
            L.chispa(rx, ry, '✨', 5);
            terminarRueda(true);
          }
        } else quieto = 0;
      }
      if (p > 1) {
        reventadas++;
        s.sonido.ruido ? s.sonido.ruido(0.35, { volumen: 0.25, freq: 300, q: 0.5 }) : s.sonido.error();
        pum = 0.5;
        L.chispa(rx, ry, '💥', 6, 220);
        L.flotar(rx, ry - 70, '¡PUM!', '#d9534f');
        inflando = false;
        terminarRueda(false);
        p = 0;
      }
    }
    paredBonita(g, W, H, 1);
    const suelo = gy + gr + 40;
    g.fillStyle = '#6b737a';
    g.fillRect(0, suelo, W, H - suelo);
    g.fillStyle = '#f2c15b';
    for (let x = -10; x < W; x += 40) { g.beginPath(); g.moveTo(x, suelo); g.lineTo(x + 20, suelo); g.lineTo(x + 30, suelo + 10); g.lineTo(x + 10, suelo + 10); g.fill(); }
    g.fillStyle = '#c94a3a';
    g.beginPath(); g.roundRect(W - 70, 56, 52, 30, 6); g.fill();
    emoji(g, '🔧', W - 44, 71, 18);
    emoji(g, '🧰', 34, suelo - 14, 30);
    const vxx = W / 2 - entra * W;
    g.save();
    g.translate(vxx, 108);
    g.scale(-1, 1);
    emoji(g, v.e, 0, 0, 84);
    g.restore();
    for (let i = 0; i < v.ruedas; i++) {
      const x = W / 2 + (i - (v.ruedas - 1) / 2) * 30, y = 166;
      if (i < rueda) emoji(g, v.estado[i] ? '✅' : '💥', x, y, 20);
      else { g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(x, y, 10, 0, Math.PI * 2); g.fill(); g.fillStyle = i === rueda ? '#f2c15b' : '#888'; g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill(); }
    }
    if (espera <= 0) {
      const radio = 38 + Math.min(1, p) * 26 + (pum ? 0 : 0);
      const tiembla = p > zona[1] ? Math.sin(tt * 50) * 2 * (p - zona[1]) * 10 : 0;
      g.strokeStyle = '#333';
      g.lineWidth = 5;
      g.beginPath(); g.moveTo(W * 0.5, suelo); g.bezierCurveTo(W * 0.5, ry + 60, rx + radio + 30, ry, rx + radio * 0.7, ry - radio * 0.3); g.stroke();
      g.save();
      g.translate(rx + tiembla, ry);
      g.scale(1, 0.85 + Math.min(1, p) * 0.15);
      g.fillStyle = '#26282b';
      g.beginPath(); g.arc(0, 0, radio, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#3c3f44';
      g.lineWidth = 4;
      for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; g.beginPath(); g.moveTo(Math.cos(a) * radio * 0.82, Math.sin(a) * radio * 0.82); g.lineTo(Math.cos(a) * radio * 0.98, Math.sin(a) * radio * 0.98); g.stroke(); }
      g.fillStyle = '#b9c2c9';
      g.beginPath(); g.arc(0, 0, radio * 0.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#8d959c';
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 + 0.3; g.beginPath(); g.arc(Math.cos(a) * radio * 0.28, Math.sin(a) * radio * 0.28, 3, 0, Math.PI * 2); g.fill(); }
      g.restore();
    }
    g.fillStyle = '#fff';
    g.beginPath(); g.arc(gx, gy, gr + 8, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8d959c'; g.lineWidth = 5; g.stroke();
    g.lineWidth = 10;
    g.strokeStyle = '#e8e2d8';
    g.beginPath(); g.arc(gx, gy, gr - 8, ang(0), ang(1)); g.stroke();
    g.strokeStyle = '#6cc08a';
    g.beginPath(); g.arc(gx, gy, gr - 8, ang(zona[0]), ang(zona[1])); g.stroke();
    g.strokeStyle = '#e57373';
    g.beginPath(); g.arc(gx, gy, gr - 8, ang(0.92), ang(1)); g.stroke();
    const an = ang(p);
    g.strokeStyle = '#d93a2f';
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.cos(an) * (gr - 4), gy + Math.sin(an) * (gr - 4)); g.stroke();
    g.fillStyle = '#4b3426';
    g.beginPath(); g.arc(gx, gy, 5, 0, Math.PI * 2); g.fill();
    g.font = '900 10px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('PSI', gx, gy + gr * 0.5);
    if (p >= zona[0] && p <= zona[1] && !inflando && espera <= 0) {
      g.strokeStyle = '#6cc08a';
      g.lineWidth = 4;
      g.beginPath(); g.arc(gx, gy, gr + 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, quieto / 0.45)); g.stroke();
    }
    L.boton({ ...boton, color: inflando ? '#cfe8ff' : '#fff', texto: inflando ? '💨 Inflando…' : boton.texto }, inflando);
    if (pum) { g.fillStyle = `rgba(255,255,255,${pum})`; g.fillRect(0, 0, W, H); }
    L.efectos(dt);
  });
  cronometro(j, 48, () => {
    parar();
    j.final(ok ? `¡${ok} ruedas a punto!${perfectas ? ` (${perfectas} perfectas)` : ''}${reventadas ? ` · ${reventadas} reventadas` : ''}` : 'Hoy el taller ha sido un desastre…', Math.max(0, Math.min(1, (ok + perfectas * 0.3 - reventadas * 0.8) / 14)));
  });
}

const HAB_R = [101, 102, 103, 104, 201, 202, 203, 204, 301, 302, 303, 304];
const GENTE_R = ['🧑‍💼', '👩‍🦰', '👨‍🦳', '👩‍👧', '🧔', '👵', '🧑‍🎤', '👨‍🍳', '👰', '🧑‍🚀'];

function llave(g, x, y, color, k = 1) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.strokeStyle = '#c9a24a';
  g.lineWidth = 4;
  g.beginPath(); g.arc(0, 0, 6, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(0, 6); g.lineTo(0, 24); g.moveTo(0, 18); g.lineTo(5, 18); g.moveTo(0, 23); g.lineTo(6, 23); g.stroke();
  g.fillStyle = color;
  g.beginPath(); g.roundRect(-8, 26, 16, 18, 4); g.fill();
  g.restore();
}

export function jugarRecepcion(j, s) {
  const L = lienzo(j);
  const { g, W, H } = L;
  j.info('Toca la llave que pide el primer huésped. Si viene a devolverla, toca su gancho vacío');
  const tablero = { x: 14, y: 52, w: W - 28, h: Math.min(H * 0.44, 236) };
  const cw = (tablero.w - 20) / 4, ch = (tablero.h - 20) / 3;
  const ganchos = HAB_R.map((n, i) => ({ n, x: tablero.x + 10 + (i % 4) * cw, y: tablero.y + 10 + Math.floor(i / 4) * ch, w: cw, h: ch, tiembla: 0, brillo: 0 }));
  const colgada = Object.fromEntries(HAB_R.map(n => [n, Math.random() < 0.7]));
  const COL_P = ['#e0533f', '#3c7fd0', '#6cc08a'];
  let cola = [], atendidos = 0, enfadados = 0, propinas = 0, tt = 0, prox = 0.4, salen = [], timbre = 0;
  const marcar = () => marcador(j, `😊 ${atendidos} atendidos · 😠 ${enfadados} · 🪙 ${propinas}`);
  marcar();
  const llegar = () => {
    const enUso = new Set(cola.map(q => q.n));
    const con = HAB_R.filter(n => colgada[n] && !enUso.has(n));
    const sin = HAB_R.filter(n => !colgada[n] && !enUso.has(n));
    const devuelve = sin.length && (Math.random() < 0.35 || !con.length);
    const lista = devuelve ? sin : con;
    if (!lista.length) return;
    cola.push({ n: lista[azar(lista.length)], devuelve, e: GENTE_R[azar(GENTE_R.length)], paciencia: 1, dur: Math.max(5.5, 10 - tt * 0.08), x: W + 40, tiembla: 0 });
    timbre = 0.4;
    s.sonido.tono ? s.sonido.tono(1320, 0, 0.12, { tipo: 'sine', volumen: 0.07 }) : 0;
  };
  const irse = (q, contento) => { cola = cola.filter(x => x !== q); salen.push({ ...q, contento, t: 0 }); };
  L.abajo = p => {
    const gk = ganchos.find(k => L.dentro(p, k));
    const q = cola[0];
    if (!gk || !q) return;
    const n = gk.n;
    if (q.n === n && (q.devuelve ? !colgada[n] : colgada[n])) {
      colgada[n] = q.devuelve;
      gk.brillo = 0.5;
      atendidos++;
      const tip = q.paciencia > 0.66 ? 3 : q.paciencia > 0.33 ? 2 : 1;
      propinas += tip;
      if (s.sonido.tono) { s.sonido.tono(880, 0, 0.1, { tipo: 'triangle', volumen: 0.1 }); s.sonido.tono(1175, 0.08, 0.14, { tipo: 'triangle', volumen: 0.1 }); }
      L.flotar(p.x, p.y - 20, `+${tip} 🪙`, '#d29f3a');
      irse(q, true);
      marcar();
    } else {
      q.paciencia -= 0.28;
      q.tiembla = 0.35;
      gk.tiembla = 0.35;
      s.sonido.error();
    }
  };
  j.estadoBot = () => {
    const q = cola[0];
    if (!q || q.x > W * 0.3) return { nada: 1 };
    const gk = ganchos.find(k => k.n === q.n);
    return { toca: [gk.x + gk.w / 2, gk.y + gk.h / 2] };
  };
  const parar = bucle(j, dt => {
    tt += dt;
    prox -= dt;
    timbre = Math.max(0, timbre - dt);
    if (prox <= 0 && cola.length < 3) { llegar(); prox = Math.max(1.4, 3 - tt * 0.03); }
    cola.forEach((q, i) => {
      q.paciencia -= dt / q.dur * (i === 0 ? 1 : 0.6);
      q.tiembla = Math.max(0, q.tiembla - dt);
      if (q.paciencia <= 0) { enfadados++; s.sonido.error(); irse(q, false); marcar(); }
    });
    paredBonita(g, W, H, 0);
    g.fillStyle = '#6b4a2a';
    g.beginPath(); g.roundRect(tablero.x, tablero.y, tablero.w, tablero.h, 12); g.fill();
    g.fillStyle = '#8a6440';
    g.beginPath(); g.roundRect(tablero.x + 5, tablero.y + 5, tablero.w - 10, tablero.h - 10, 9); g.fill();
    for (const k of ganchos) {
      k.tiembla = Math.max(0, k.tiembla - dt);
      k.brillo = Math.max(0, k.brillo - dt);
      const cx = k.x + k.w / 2 + (k.tiembla ? Math.sin(tt * 60) * 4 : 0);
      if (k.brillo) { g.fillStyle = `rgba(255,240,160,${k.brillo * 1.6})`; g.beginPath(); g.roundRect(k.x + 3, k.y + 3, k.w - 6, k.h - 6, 8); g.fill(); }
      g.fillStyle = '#f6efe2';
      g.beginPath(); g.roundRect(cx - 18, k.y + 6, 36, 16, 4); g.fill();
      g.fillStyle = '#4b3426';
      g.font = '900 12px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(k.n, cx, k.y + 14);
      g.fillStyle = '#c9a24a';
      g.beginPath(); g.arc(cx, k.y + 30, 3.5, 0, Math.PI * 2); g.fill();
      if (colgada[k.n]) llave(g, cx, k.y + 36, COL_P[Math.floor(k.n / 100) - 1], Math.min(1, (k.h - 40) / 44));
    }
    const mostrador = tablero.y + tablero.h + Math.max(90, (H - tablero.y - tablero.h) * 0.62);
    for (let i = cola.length - 1; i >= 0; i--) {
      const q = cola[i];
      const meta = W * 0.2 + i * W * 0.3;
      q.x += (meta - q.x) * Math.min(1, dt * 6);
      const tam = i === 0 ? 56 : 40;
      emoji(g, q.e, q.x + (q.tiembla ? Math.sin(tt * 60) * 4 : 0), mostrador - tam * 0.45, tam);
      const k = Math.max(0, q.paciencia);
      g.fillStyle = 'rgba(0,0,0,.18)';
      g.beginPath(); g.roundRect(q.x - 26, mostrador - tam - 10, 52, 6, 3); g.fill();
      g.fillStyle = k > 0.5 ? '#6cc08a' : k > 0.25 ? '#f2c15b' : '#e57373';
      g.beginPath(); g.roundRect(q.x - 26, mostrador - tam - 10, 52 * k, 6, 3); g.fill();
      if (i === 0) L.bocadillo(q.x + 30, mostrador - tam - 40, q.devuelve ? `Me voy 👋 Dejo la ${q.n}` : `¿La llave de la ${q.n}?`, W * 0.7);
      else { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.roundRect(q.x - 22, mostrador - tam - 32, 44, 18, 6); g.fill(); g.fillStyle = '#4b3426'; g.font = '800 11px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText(q.devuelve ? `↩ ${q.n}` : `🔑 ${q.n}`, q.x, mostrador - tam - 23); }
    }
    for (const q of [...salen]) {
      q.t += dt;
      g.globalAlpha = Math.max(0, 1 - q.t * 1.6);
      emoji(g, q.contento ? '😊' : '😠', q.x - q.t * 160, mostrador - 30 - q.t * 20, 50);
      g.globalAlpha = 1;
      if (q.t > 0.7) salen.splice(salen.indexOf(q), 1);
    }
    g.fillStyle = '#7a4a2a';
    g.fillRect(0, mostrador, W, H - mostrador);
    g.fillStyle = '#a8703e';
    g.fillRect(0, mostrador, W, 14);
    g.fillStyle = '#5e3a20';
    for (let x = 20; x < W; x += 70) g.fillRect(x, mostrador + 24, 50, H - mostrador - 34);
    emoji(g, '🛎️', W - 46, mostrador - 10 - (timbre ? Math.sin(tt * 40) * 3 : 0), 30);
    emoji(g, '📒', W - 90, mostrador - 6, 22);
    L.efectos(dt);
  });
  cronometro(j, 50, () => {
    parar();
    j.final(atendidos ? `¡${atendidos} huéspedes atendidos y ${propinas} 🪙 de propina!${enfadados ? ` (${enfadados} enfadados)` : ''}` : 'El hotel ha sido un caos…', Math.max(0, Math.min(1, (atendidos + propinas * 0.15 - enfadados * 0.6) / 16)));
  });
}
