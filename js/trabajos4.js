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
