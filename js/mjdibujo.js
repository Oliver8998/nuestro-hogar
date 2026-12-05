const cache = new Map();
let fondo = null;

export function ponerFondo(f) {
  fondo = f || null;
}

function firma(x) {
  return x ? `${x.id || ''}:${(x.colores || [x.color]).join(',')}` : 'no';
}

function hexCss(h) {
  return `#${(h >>> 0).toString(16).padStart(6, '0').slice(-6)}`;
}

function patron(x, img, tam) {
  const p = x.createPattern(img, 'repeat');
  if (p && p.setTransform) p.setTransform(new DOMMatrix().scale(tam / img.width, tam / img.height));
  return p;
}

function rellenarPared(x, w, h) {
  const P = fondo.pared;
  x.fillStyle = hexCss(P.color);
  x.fillRect(0, 0, w, h);
  if (P.img) {
    const pt = patron(x, P.img, 190);
    if (pt) {
      x.fillStyle = pt;
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'multiply';
      x.fillStyle = hexCss(P.color);
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'source-over';
    }
  }
}

function sueloCasa(ctx, w, h, tono) {
  const S = fondo.suelo;
  const c = guardado(`casa:${firma(S)}:${tono}`, w, h, (x) => {
    const R = azar(5);
    const ancho = Math.max(54, Math.round(w / 6.5));
    const cols = S.colores && S.colores.length ? S.colores : [0x8a6a4a];
    for (let i = 0; i * ancho < w + ancho; i++) {
      const x0 = i * ancho;
      const col = hexCss(cols[i % cols.length]);
      x.fillStyle = col;
      x.fillRect(x0, 0, ancho, h);
      if (S.img) {
        const pt = patron(x, S.img, ancho * 2);
        if (pt) {
          x.save();
          x.translate(x0 - (i % 2) * ancho, 0);
          x.fillStyle = pt;
          x.fillRect((i % 2) * ancho, 0, ancho, h);
          x.restore();
          x.globalCompositeOperation = 'multiply';
          x.fillStyle = col;
          x.fillRect(x0, 0, ancho, h);
          x.globalCompositeOperation = 'source-over';
        }
      } else {
        x.strokeStyle = 'rgba(40,25,10,.22)';
        x.lineWidth = 1;
        for (let k = 0; k < 6; k++) {
          const xx = x0 + 6 + R() * (ancho - 14), amp = 2 + R() * 5, fase = R() * 6;
          x.beginPath();
          for (let yy = 0; yy <= h; yy += 14) {
            const px = xx + Math.sin(yy * 0.018 + fase) * amp;
            if (yy) x.lineTo(px, yy); else x.moveTo(px, yy);
          }
          x.stroke();
        }
      }
      const gr = x.createLinearGradient(x0, 0, x0 + ancho, 0);
      gr.addColorStop(0, 'rgba(0,0,0,.08)');
      gr.addColorStop(0.5, 'rgba(255,255,255,.06)');
      gr.addColorStop(1, 'rgba(0,0,0,.1)');
      x.fillStyle = gr;
      x.fillRect(x0, 0, ancho, h);
      x.fillStyle = 'rgba(30,20,10,.45)';
      x.fillRect(x0 + ancho - 2, 0, 2, h);
    }
    if (tono === 1) {
      x.fillStyle = 'rgba(15,8,0,.3)';
      x.fillRect(0, 0, w, h);
    }
    const v = x.createRadialGradient(w / 2, h * 0.5, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(20,10,0,.32)');
    x.fillStyle = v;
    x.fillRect(0, 0, w, h);
  });
  ctx.globalAlpha = 1;
  ctx.drawImage(c, 0, 0, w, h);
}

function lienzo(w, h) {
  const c = document.createElement('canvas');
  const r = window.devicePixelRatio || 1;
  c.width = Math.ceil(w * r);
  c.height = Math.ceil(h * r);
  const x = c.getContext('2d');
  x.setTransform(r, 0, 0, r, 0, 0);
  return [c, x];
}

function azar(semilla) {
  let s = semilla >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function guardado(clave, w, h, pintar) {
  const k = `${clave}:${w}x${h}`;
  if (!cache.has(k)) {
    const [c, x] = lienzo(w, h);
    pintar(x, w, h);
    cache.set(k, c);
  }
  return cache.get(k);
}

export function sueloMadera(ctx, w, h, tono = 0) {
  if (fondo && fondo.suelo) return sueloCasa(ctx, w, h, tono);
  const c = guardado(`madera${tono}`, w, h, (x) => {
    const R = azar(7 + tono * 31);
    const bases = tono === 1
      ? [[92, 62, 40], [84, 56, 36], [99, 67, 44], [80, 53, 34]]
      : [[146, 108, 72], [136, 99, 65], [154, 116, 79], [128, 93, 61]];
    const ancho = Math.max(54, Math.round(w / 6.5));
    for (let i = 0; i * ancho < w + ancho; i++) {
      const [r, g, b] = bases[i % bases.length];
      const x0 = i * ancho;
      let y = -R() * 400;
      while (y < h) {
        const largo = 260 + R() * 260;
        const v = (R() - 0.5) * 14;
        const gr = x.createLinearGradient(x0, 0, x0 + ancho, 0);
        gr.addColorStop(0, `rgb(${r + v - 8},${g + v - 7},${b + v - 5})`);
        gr.addColorStop(0.5, `rgb(${r + v + 6},${g + v + 5},${b + v + 3})`);
        gr.addColorStop(1, `rgb(${r + v - 10},${g + v - 9},${b + v - 6})`);
        x.fillStyle = gr;
        x.fillRect(x0, y, ancho - 2, largo - 2);
        x.save();
        x.beginPath();
        x.rect(x0, y, ancho - 2, largo - 2);
        x.clip();
        x.strokeStyle = `rgba(${r - 45},${g - 38},${b - 28},.32)`;
        x.lineWidth = 1;
        for (let k = 0; k < 6; k++) {
          const xx = x0 + 6 + R() * (ancho - 14);
          const amp = 2 + R() * 5;
          const fase = R() * 6;
          x.beginPath();
          for (let yy = y; yy <= y + largo; yy += 14) {
            const px = xx + Math.sin(yy * 0.018 + fase) * amp;
            if (yy === y) x.moveTo(px, yy); else x.lineTo(px, yy);
          }
          x.stroke();
        }
        if (R() < 0.35) {
          const kx = x0 + 10 + R() * (ancho - 22), ky = y + 30 + R() * (largo - 60);
          x.fillStyle = `rgba(${r - 50},${g - 42},${b - 30},.55)`;
          x.beginPath();
          x.ellipse(kx, ky, 3.5, 7, 0, 0, Math.PI * 2);
          x.fill();
          x.strokeStyle = `rgba(${r - 50},${g - 42},${b - 30},.3)`;
          x.beginPath();
          x.ellipse(kx, ky, 7, 14, 0, 0, Math.PI * 2);
          x.stroke();
        }
        x.restore();
        x.fillStyle = 'rgba(40,25,15,.45)';
        x.fillRect(x0, y + largo - 2, ancho - 2, 2);
        y += largo;
      }
      x.fillStyle = 'rgba(40,25,15,.55)';
      x.fillRect(x0 + ancho - 2, 0, 2, h);
      x.fillStyle = 'rgba(255,240,220,.08)';
      x.fillRect(x0, 0, 1, h);
    }
    const v = x.createRadialGradient(w / 2, h * 0.5, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(20,10,0,.35)');
    x.fillStyle = v;
    x.fillRect(0, 0, w, h);
  });
  ctx.globalAlpha = 1;
  ctx.drawImage(c, 0, 0, w, h);
}

export function rincon(ctx, w, h) {
  const c = guardado(`rincon:${firma(fondo && fondo.pared)}`, w, h, (x) => {
    const techo = h * 0.2;
    const esquina = w * 0.5;
    const casa = fondo && fondo.pared;
    if (casa) rellenarPared(x, w, h);
    const gi = x.createLinearGradient(0, 0, esquina, 0);
    gi.addColorStop(0, casa ? 'rgba(255,255,255,.12)' : '#e2d6bd');
    gi.addColorStop(1, casa ? 'rgba(0,0,0,.06)' : '#c9bb9d');
    x.fillStyle = gi;
    x.fillRect(0, techo, esquina, h);
    const gd = x.createLinearGradient(esquina, 0, w, 0);
    gd.addColorStop(0, casa ? 'rgba(0,0,0,.2)' : '#bfb092');
    gd.addColorStop(1, casa ? 'rgba(0,0,0,.05)' : '#d8ccb2');
    x.fillStyle = gd;
    x.fillRect(esquina, techo, w - esquina, h);
    const gt = x.createLinearGradient(0, 0, 0, techo);
    gt.addColorStop(0, '#f2ece0');
    gt.addColorStop(1, '#ddd3c1');
    x.fillStyle = gt;
    x.beginPath();
    x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, techo); x.lineTo(esquina, techo + 18); x.lineTo(0, techo);
    x.fill();
    x.fillStyle = '#f7f2e8';
    x.beginPath();
    x.moveTo(0, techo - 6); x.lineTo(esquina, techo + 12); x.lineTo(w, techo - 6);
    x.lineTo(w, techo + 8); x.lineTo(esquina, techo + 28); x.lineTo(0, techo + 8);
    x.fill();
    x.strokeStyle = 'rgba(120,105,80,.35)';
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(0, techo + 8); x.lineTo(esquina, techo + 28); x.lineTo(w, techo + 8);
    x.moveTo(esquina, techo + 28); x.lineTo(esquina, h);
    x.stroke();
    const sombra = x.createLinearGradient(esquina - 30, 0, esquina + 30, 0);
    sombra.addColorStop(0, 'rgba(60,45,25,0)');
    sombra.addColorStop(0.5, 'rgba(60,45,25,.18)');
    sombra.addColorStop(1, 'rgba(60,45,25,0)');
    x.fillStyle = sombra;
    x.fillRect(esquina - 30, techo + 20, 60, h);
    const R = azar(3);
    for (let i = 0; i < 260; i++) {
      x.fillStyle = `rgba(110,95,70,${0.03 + R() * 0.05})`;
      x.fillRect(R() * w, techo + 20 + R() * h, 2, 2);
    }
  });
  ctx.globalAlpha = 1;
  ctx.drawImage(c, 0, 0, w, h);
}

export function hormiga(ctx, x, y, ang, t, k = 1, muerta = 0, carga = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.scale(k, k);
  if (muerta) ctx.scale(1, -1);
  ctx.strokeStyle = '#1c120c';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  const paso = muerta ? Math.sin(t * 30) * 0.15 * (1 - Math.min(1, muerta)) : Math.sin(t * 22);
  for (let i = 0; i < 3; i++) {
    for (const s of [-1, 1]) {
      const fase = (i % 2 ? 1 : -1) * s;
      const bx = -2 + i * 4;
      const ex = bx + (i - 1) * 6 + paso * 3 * fase;
      const ey = s * (muerta ? 7 : 11);
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + (ex - bx) * 0.5, ey * 0.75);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#21140c';
  ctx.beginPath();
  ctx.ellipse(-10, 0, 7, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 0, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(8, 0, 4.4, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.28)';
  ctx.beginPath();
  ctx.ellipse(-11, -2, 3, 1.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#21140c';
  ctx.lineWidth = 1.2;
  const an = Math.sin(t * 9) * 0.25;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(10, s * 2);
    ctx.quadraticCurveTo(15, s * (5 + an * 4), 18, s * (3 + an * 6));
    ctx.stroke();
  }
  if (carga) {
    ctx.fillStyle = '#fffaf0';
    ctx.strokeStyle = 'rgba(150,130,100,.6)';
    ctx.lineWidth = 0.8;
    ctx.fillRect(12, -3.5, 7, 7);
    ctx.strokeRect(12, -3.5, 7, 7);
  }
  ctx.restore();
}

export function cucaracha(ctx, x, y, ang, t, mueve, muerta = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#3a1e0c';
  ctx.lineWidth = 2;
  const p = muerta ? Math.sin(t * 40) * Math.max(0, 1 - muerta * 1.5) : mueve ? Math.sin(t * 34) : 0;
  for (let i = 0; i < 3; i++) {
    for (const s of [-1, 1]) {
      const f = (i % 2 ? 1 : -1) * s;
      const bx = -6 + i * 7;
      const largo = muerta ? 9 : 16 + i * 2;
      const ex = bx + (i - 1) * 9 + p * 4 * f;
      ctx.beginPath();
      ctx.moveTo(bx, s * 5);
      ctx.lineTo(bx + (ex - bx) * 0.4, s * largo * 0.6);
      ctx.lineTo(ex, s * largo);
      ctx.stroke();
    }
  }
  const g = ctx.createLinearGradient(0, -10, 0, 10);
  g.addColorStop(0, '#8a4a1e');
  g.addColorStop(0.5, '#6a3412');
  g.addColorStop(1, '#4e240a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(-3, 0, 17, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,12,2,.6)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-19, 0);
  ctx.lineTo(8, 0);
  ctx.stroke();
  ctx.fillStyle = '#4a2410';
  ctx.beginPath();
  ctx.ellipse(13, 0, 5.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,220,180,.35)';
  ctx.beginPath();
  ctx.ellipse(-6, -4, 8, 2.2, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a1e0c';
  ctx.lineWidth = 1;
  const an = Math.sin(t * 7) * 0.3;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(17, s * 3);
    ctx.quadraticCurveTo(30, s * (8 + an * 6), 40, s * (4 + an * 14));
    ctx.stroke();
  }
  ctx.restore();
}

export function arana(ctx, x, y, t, k = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.strokeStyle = '#2a2320';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < 4; i++) {
    for (const s of [-1, 1]) {
      const a = (-0.95 + i * 0.6) + Math.sin(t * 5 + i) * 0.06;
      const r1 = 15, r2 = 28;
      const kx = Math.cos(a) * r1 * s, ky = Math.sin(a) * r1 - 9;
      const ex = Math.cos(a + 0.35) * r2 * s, ey = Math.sin(a + 0.6) * r2 + 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(kx, ky);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  }
  const g = ctx.createRadialGradient(-3, -4, 1, 0, 0, 13);
  g.addColorStop(0, '#6a5a52');
  g.addColorStop(1, '#231c19');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -5, 12, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a2320';
  ctx.beginPath();
  ctx.ellipse(0, 8, 7.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(s * 3, 10, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#111';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(s * 3, 10.6, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(220,160,60,.55)';
  ctx.beginPath();
  ctx.ellipse(0, -8, 3, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function mosca(ctx, x, y, t, k = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  const ala = Math.sin(t * 60) * 0.5;
  ctx.fillStyle = 'rgba(220,235,245,.7)';
  ctx.strokeStyle = 'rgba(120,140,150,.6)';
  ctx.lineWidth = 0.8;
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.rotate(s * (0.5 + ala));
    ctx.beginPath();
    ctx.ellipse(s * 2, -9, 4.5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#2b2b30';
  ctx.beginPath();
  ctx.ellipse(0, 3, 4.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a1f1f';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(s * 2.6, -4, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function rociada(lista, x, y, color = '214,240,236') {
  lista.push({ x, y, t: 0, color, gotas: Array.from({ length: 26 }, () => {
    const a = Math.random() * Math.PI * 2;
    const d = Math.pow(Math.random(), 0.6);
    return { a, d, r: 1 + Math.random() * 2.2 };
  }) });
}

export function dibujarRociadas(ctx, lista, dt, radio = 60) {
  for (const n of lista) {
    n.t += dt;
    const k = Math.min(1, n.t / 0.18);
    const vida = Math.max(0, 1 - n.t / 0.8);
    const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radio * (0.6 + k * 0.5));
    g.addColorStop(0, `rgba(${n.color},${0.42 * vida})`);
    g.addColorStop(0.7, `rgba(${n.color},${0.18 * vida})`);
    g.addColorStop(1, `rgba(${n.color},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(n.x, n.y, radio * (0.6 + k * 0.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${0.85 * vida})`;
    for (const d of n.gotas) {
      const rr = d.d * radio * (0.3 + k * 0.75);
      ctx.beginPath();
      ctx.arc(n.x + Math.cos(d.a) * rr, n.y + Math.sin(d.a) * rr + n.t * 14, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (let i = lista.length - 1; i >= 0; i--) if (lista[i].t > 0.8) lista.splice(i, 1);
}

export function burbujas(ctx, x, y, r, t, alfa, semilla = 0) {
  if (alfa <= 0) return;
  ctx.save();
  ctx.globalAlpha = alfa;
  const R = azar(semilla * 977 + 13);
  const n = Math.round(6 + r / 9);
  for (let i = 0; i < n; i++) {
    const a = R() * Math.PI * 2;
    const d = Math.sqrt(R()) * r * 0.85;
    const br = r * (0.12 + R() * 0.2) * (1 + Math.sin(t * 3 + i) * 0.04);
    const bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d;
    ctx.fillStyle = 'rgba(255,255,255,.88)';
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,200,225,.75)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,1)';
    ctx.beginPath();
    ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function huellaGato(ctx, k = 1) {
  ctx.save();
  ctx.scale(k, k);
  ctx.beginPath();
  ctx.ellipse(0, 6, 11, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const [x, y, r] of [[-12, -6, 4.6], [-4.5, -13, 5], [4.5, -13, 5], [12, -6, 4.6]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 1.2, x * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function huellaZapato(ctx, k = 1, izq = false) {
  ctx.save();
  ctx.scale(izq ? -k : k, k);
  ctx.beginPath();
  ctx.ellipse(2, -14, 13, 19, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-1, 19, 10, 12, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function salpicon(ctx, R, r) {
  ctx.beginPath();
  const n = 9;
  for (let i = 0; i <= n * 4; i++) {
    const a = (i / (n * 4)) * Math.PI * 2;
    const ondas = 0.75 + 0.22 * Math.sin(a * 3 + R[0] * 6) + 0.12 * Math.sin(a * 7 + R[1] * 6);
    const x = Math.cos(a) * r * ondas, y = Math.sin(a) * r * ondas * 0.85;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    const a = R[i % R.length] * Math.PI * 2 + i;
    const d = r * (1.15 + R[(i + 3) % R.length] * 0.6);
    ctx.beginPath();
    ctx.arc(Math.cos(a) * d, Math.sin(a) * d * 0.85, r * (0.06 + R[(i + 1) % R.length] * 0.1), 0, Math.PI * 2);
    ctx.fill();
  }
}

export { azar, lienzo };

export function paredBonita(ctx, w, h, tono = 0) {
  const casa = fondo && fondo.pared;
  const c = guardado(casa ? `paredCasa:${firma(casa)}` : `pared${tono}`, w, h, (x) => {
    if (casa) {
      rellenarPared(x, w, h);
      const R = azar(13);
      for (let i = 0; i < 400; i++) {
        x.fillStyle = `rgba(90,75,55,${0.02 + R() * 0.04})`;
        x.fillRect(R() * w, R() * h, 2, 2);
      }
      const v = x.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.8);
      v.addColorStop(0, 'rgba(0,0,0,0)');
      v.addColorStop(1, 'rgba(40,25,10,.22)');
      x.fillStyle = v;
      x.fillRect(0, 0, w, h);
      return;
    }
    const base = tono === 1 ? ['#e8f0f2', '#dfe9ec'] : ['#e7dcc6', '#dccfb5'];
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, base[0]);
    g.addColorStop(1, base[1]);
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    if (tono === 1) {
      const t = 46;
      x.strokeStyle = 'rgba(150,170,180,.45)';
      x.lineWidth = 1.5;
      for (let y = 0; y < h; y += t) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
      for (let xx = 0; xx < w; xx += t) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); }
      x.fillStyle = 'rgba(255,255,255,.35)';
      for (let y = 0; y < h; y += t) for (let xx = 0; xx < w; xx += t) x.fillRect(xx + 4, y + 4, t * 0.35, 3);
    } else {
      for (let xx = 0; xx < w; xx += 40) {
        x.fillStyle = 'rgba(255,255,255,.13)';
        x.fillRect(xx, 0, 14, h);
        x.fillStyle = 'rgba(150,125,90,.07)';
        x.fillRect(xx + 14, 0, 2, h);
      }
      x.fillStyle = 'rgba(170,140,100,.16)';
      for (let y = 20; y < h; y += 54) for (let xx = 27; xx < w; xx += 40) {
        const yy = y + ((xx / 40) % 2) * 27;
        x.beginPath();
        x.moveTo(xx, yy - 5); x.lineTo(xx + 4, yy); x.lineTo(xx, yy + 5); x.lineTo(xx - 4, yy);
        x.fill();
      }
    }
    const R = azar(11 + tono);
    for (let i = 0; i < 500; i++) {
      x.fillStyle = `rgba(110,95,70,${0.02 + R() * 0.04})`;
      x.fillRect(R() * w, R() * h, 2, 2);
    }
    const v = x.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.8);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(40,25,10,.22)');
    x.fillStyle = v;
    x.fillRect(0, 0, w, h);
  });
  ctx.globalAlpha = 1;
  ctx.drawImage(c, 0, 0, w, h);
}

export function rodapie(ctx, w, y) {
  ctx.fillStyle = 'rgba(0,0,0,.15)';
  ctx.fillRect(0, y - 4, w, 4);
  ctx.fillStyle = '#f6f1e8';
  ctx.fillRect(0, y, w, 30);
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  ctx.fillRect(0, y, w, 3);
  ctx.fillStyle = 'rgba(120,100,70,.25)';
  ctx.fillRect(0, y + 26, w, 4);
}

export function martillo(ctx, x, y, ang) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  const g = ctx.createLinearGradient(-6, 0, 6, 0);
  g.addColorStop(0, '#9a6a3c');
  g.addColorStop(0.5, '#c8925a');
  g.addColorStop(1, '#8a5c32');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(-5.5, -6, 11, 74, 5);
  ctx.fill();
  ctx.fillStyle = '#2f2f35';
  ctx.beginPath();
  ctx.roundRect(-6.5, 40, 13, 28, 4);
  ctx.fill();
  const m = ctx.createLinearGradient(0, -20, 0, 0);
  m.addColorStop(0, '#d5d9de');
  m.addColorStop(1, '#7c848c');
  ctx.fillStyle = m;
  ctx.beginPath();
  ctx.moveTo(-30, -18);
  ctx.lineTo(10, -18);
  ctx.quadraticCurveTo(26, -16, 34, -26);
  ctx.lineTo(30, -6);
  ctx.quadraticCurveTo(20, -2, 10, -2);
  ctx.lineTo(-30, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5c636b';
  ctx.fillRect(-34, -20, 8, 20);
  ctx.restore();
}

export function llaveInglesa(ctx, x, y, ang, largo = 120) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, -9, 0, 9);
  g.addColorStop(0, '#dfe3e7');
  g.addColorStop(0.5, '#a9b1b9');
  g.addColorStop(1, '#6f7881');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(18, -8, largo, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#d24b3c';
  ctx.beginPath();
  ctx.roundRect(largo * 0.55, -9.5, largo * 0.45 + 18, 19, 9);
  ctx.fill();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0.55, Math.PI * 2 - 0.55);
  ctx.arc(0, 0, 15, Math.PI * 2 - 0.75, 0.75, true);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function tuerca(ctx, x, y, r, giro, color = '#b6bcc2') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(giro);
  const g = ctx.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, '#eef1f3');
  g.addColorStop(0.5, color);
  g.addColorStop(1, '#6d747b');
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    if (i) ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,65,70,.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#5a6168';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
