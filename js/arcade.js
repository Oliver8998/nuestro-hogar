const LEJOS = 60;
const CARRILES = [-1, 0, 1];

function escapar(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export class Arcade {
  constructor(ctx) {
    this.ctx = ctx;
    this.el = null;
    this.bucle = null;
  }

  datos() {
    const e = this.ctx.estado;
    if (!e.arcade) e.arcade = { top: [], mejor: {} };
    if (!Array.isArray(e.arcade.top)) e.arcade.top = [];
    if (!e.arcade.mejor) e.arcade.mejor = {};
    return e.arcade;
  }

  yo() {
    const s = this.ctx.sync;
    return s && s.activo ? s.yo : 0;
  }

  nombre(i) {
    const n = this.ctx.estado.pareja && this.ctx.estado.pareja.nombres;
    return (n && n[i]) || (i === this.yo() ? 'Tú' : 'Tu pareja');
  }

  record() {
    return this.datos().top[0] || null;
  }

  abierto() {
    return !!this.el;
  }

  abrir(reto = null) {
    if (this.el) return;
    this.reto = reto;
    const el = document.createElement('div');
    el.id = 'arcade';
    el.innerHTML = `
      <button class="arc-salir" aria-label="Salir">✕</button>
      <div class="arc-cab">
        <div class="arc-marquesina"><b>NEON RUN</b></div>
        <div class="arc-pantalla">
          <canvas></canvas>
          <div class="arc-crt"></div>
          <div class="arc-fin oculto"></div>
        </div>
        <div class="arc-panel">
          <button class="arc-boton izq" data-d="-1">◀</button>
          <div class="arc-palanca"><i></i></div>
          <button class="arc-boton der" data-d="1">▶</button>
        </div>
      </div>`;
    document.body.appendChild(el);
    this.el = el;
    this.canvas = el.querySelector('canvas');
    this.g = this.canvas.getContext('2d');
    this.palanca = el.querySelector('.arc-palanca');
    this.fin = el.querySelector('.arc-fin');
    requestAnimationFrame(() => el.classList.add('abierto'));
    el.querySelector('.arc-salir').addEventListener('click', () => this.cerrar());
    el.querySelectorAll('.arc-boton').forEach(b => b.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      this.mover(Number(b.dataset.d));
    }));
    this.canvas.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      if (this.fase === 'espera') return this.empezar();
      if (this.fase !== 'juego') return;
      const r = this.canvas.getBoundingClientRect();
      this.mover(ev.clientX - r.left < r.width / 2 ? -1 : 1);
    });
    this.teclas = ev => {
      if (ev.key === 'ArrowLeft' || ev.key === 'a') this.mover(-1);
      else if (ev.key === 'ArrowRight' || ev.key === 'd') this.mover(1);
      else if ((ev.key === ' ' || ev.key === 'Enter') && this.fase === 'espera') this.empezar();
      else if (ev.key === 'Escape') this.cerrar();
    };
    window.addEventListener('keydown', this.teclas);
    this.medir = () => {
      const r = this.canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.canvas.width = Math.max(1, Math.round(r.width * dpr));
      this.canvas.height = Math.max(1, Math.round(r.height * dpr));
    };
    window.addEventListener('resize', this.medir);
    setTimeout(this.medir, 30);
    this.preparar();
    this.fase = 'espera';
    let antes = performance.now();
    const paso = ahora => {
      if (!this.el) return;
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      this.actualizar(dt);
      this.pintar();
      this.bucle = requestAnimationFrame(paso);
    };
    this.bucle = requestAnimationFrame(paso);
    [392, 523, 659, 784].forEach((f, i) => this.ctx.sonido.tono(f, i * 0.07, 0.06, { tipo: 'square', volumen: 0.04 }));
  }

  cerrar() {
    if (!this.el) return;
    if (this.reto && this.reto.duelo && !this.reto.hecho && this.fase === 'juego') {
      this.reto.hecho = true;
      this.reto.alTerminar(this.puntos());
    }
    cancelAnimationFrame(this.bucle);
    window.removeEventListener('keydown', this.teclas);
    window.removeEventListener('resize', this.medir);
    const el = this.el;
    this.el = null;
    el.classList.remove('abierto');
    setTimeout(() => el.remove(), 250);
    this.ctx.alCerrar && this.ctx.alCerrar();
  }

  preparar() {
    this.dist = 0;
    this.v = 18;
    this.bonus = 0;
    this.carril = 0;
    this.x = 0;
    this.inclina = 0;
    this.objs = [];
    this.siguiente = 30;
    this.t = 0;
    this.temblor = 0;
    this.destello = 0;
    this.textos = [];
    this.seguros = [-1, 0, 1];
    this.distSeguro = 0;
    this.escudo = false;
    this.iman = 0;
    this.roces = 0;
  }

  empezar() {
    this.preparar();
    this.fase = 'juego';
    this.fin.classList.add('oculto');
    const s = this.ctx.sonido;
    [523, 659, 784].forEach((f, i) => s.tono(f, i * 0.09, 0.08, { tipo: 'square', volumen: 0.05 }));
  }

  mover(d) {
    if (this.fase === 'espera') return this.empezar();
    if (this.fase !== 'juego') return;
    const n = Math.max(-1, Math.min(1, this.carril + d));
    if (n === this.carril) return;
    this.carril = n;
    this.ctx.sonido.tono(d < 0 ? 330 : 392, 0, 0.05, { tipo: 'square', volumen: 0.035 });
    this.palanca.classList.remove('izq', 'der');
    void this.palanca.offsetWidth;
    this.palanca.classList.add(d < 0 ? 'izq' : 'der');
    clearTimeout(this.tPalanca);
    this.tPalanca = setTimeout(() => this.palanca.classList.remove('izq', 'der'), 180);
  }

  puntos() {
    return Math.floor(this.dist * 1.5) + this.bonus;
  }

  generar() {
    const z = LEJOS;
    const nivel = Math.min(1, this.dist / 2000);
    const r = Math.random();
    const poco = (this.dist - this.distSeguro) / Math.max(1, this.v) < 0.8;
    const cerca = l => !poco || this.seguros.some(s => Math.abs(s - l) <= 1);
    const premio = libre => {
      const q = Math.random();
      if (q < 0.07 && !this.escudo) this.objs.push({ tipo: 'escudo', carril: libre, z });
      else if (q < 0.13 && !this.iman) this.objs.push({ tipo: 'iman', carril: libre, z });
      else if (q < 0.55) this.objs.push({ tipo: 'estrella', carril: libre, z });
    };
    let seguros;
    if (nivel > 0.25 && r < 0.12) {
      const c = CARRILES[Math.floor(Math.random() * 3)];
      const hacia = c === 0 ? (Math.random() < 0.5 ? -1 : 1) : 0;
      this.objs.push({ tipo: 'muro', carril: c, z, cambia: true, desde: c, hacia });
      seguros = CARRILES.filter(x => x !== c && x !== hacia);
    } else if (r < 0.4 + nivel * 0.3) {
      const opciones = CARRILES.filter(cerca);
      const libre = opciones[Math.floor(Math.random() * opciones.length)];
      for (const c of CARRILES) if (c !== libre) this.objs.push({ tipo: 'muro', carril: c, z });
      premio(libre);
      seguros = [libre];
    } else if (r < 0.52 + nivel * 0.3) {
      const c = CARRILES[Math.floor(Math.random() * 3)];
      for (let i = 0; i < 5; i++) this.objs.push({ tipo: 'estrella', carril: c, z: z + i * 2.6 });
      seguros = CARRILES;
    } else {
      const c = CARRILES[Math.floor(Math.random() * 3)];
      this.objs.push({ tipo: 'muro', carril: c, z });
      const otros = CARRILES.filter(x => x !== c);
      premio(otros[Math.floor(Math.random() * 2)]);
      seguros = otros;
    }
    this.seguros = seguros;
    this.distSeguro = this.dist;
    this.siguiente = this.dist + Math.max(7, 18 - nivel * 10, this.v * 0.42) + Math.random() * 5;
  }

  actualizar(dt) {
    this.t += dt;
    const objetivo = this.carril;
    const k = 1 - Math.exp(-dt * 11);
    this.x += (objetivo - this.x) * k;
    const meta = (objetivo - this.x) * 0.9;
    this.inclina += (meta - this.inclina) * (1 - Math.exp(-dt * 8));
    this.temblor = Math.max(0, this.temblor - dt * 2.5);
    this.destello = Math.max(0, this.destello - dt * 2);
    for (const t of this.textos) t.vida -= dt;
    this.textos = this.textos.filter(t => t.vida > 0);
    if (this.fase !== 'juego') return;
    this.v = Math.min(62, this.v + dt * 0.75);
    const avance = this.v * dt;
    this.dist += avance;
    if (this.dist >= this.siguiente) this.generar();
    for (const o of this.objs) {
      o.z -= avance;
      if (o.cambia && o.z < 26) {
        const u = Math.min(1, (26 - o.z) / 10);
        o.carril = o.desde + (o.hacia - o.desde) * (u * u * (3 - 2 * u));
      }
    }
    this.iman = Math.max(0, this.iman - dt);
    const s = this.ctx.sonido;
    for (const o of this.objs) {
      if (o.hecho) continue;
      if (o.tipo === 'estrella' && this.iman && o.z < 9) o.carril += (this.x - o.carril) * Math.min(1, dt * 9);
      if (o.tipo === 'muro' && !o.rozado && o.z < 0.9 && Math.abs(o.carril - this.x) > 0.45 && Math.abs(o.carril - this.x) < 0.95) {
        o.rozado = true;
        this.bonus += 10;
        this.roces++;
        this.textos.push({ txt: '¡POR POCO! +10', vida: 0.7 });
      }
      if (o.z > 1.7 || o.z < 0.5) continue;
      if (Math.abs(o.carril - this.x) > 0.45) continue;
      o.hecho = true;
      if (o.tipo === 'estrella') {
        this.bonus += 50;
        this.textos.push({ txt: '+50', vida: 0.8 });
        s.tono(988, 0, 0.06, { tipo: 'square', volumen: 0.04 });
        s.tono(1319, 0.06, 0.08, { tipo: 'square', volumen: 0.04 });
      } else if (o.tipo === 'escudo') {
        this.escudo = true;
        this.textos.push({ txt: 'ESCUDO', vida: 1 });
        [523, 784, 1047].forEach((f, i) => s.tono(f, i * 0.06, 0.08, { tipo: 'square', volumen: 0.05 }));
      } else if (o.tipo === 'iman') {
        this.iman = 7;
        this.textos.push({ txt: 'IMÁN', vida: 1 });
        [440, 660, 880].forEach((f, i) => s.tono(f, i * 0.06, 0.08, { tipo: 'square', volumen: 0.05 }));
      } else if (this.escudo) {
        this.escudo = false;
        o.roto = 0.01;
        this.temblor = 0.5;
        this.destello = 0.4;
        this.textos.push({ txt: '¡ESCUDO ROTO!', vida: 1 });
        s.tono(196, 0, 0.2, { tipo: 'sawtooth', volumen: 0.06 });
      } else {
        this.chocar();
        return;
      }
    }
    this.objs = this.objs.filter(o => o.z > 0.3 && !(o.hecho && o.tipo !== 'muro'));
  }

  chocar() {
    this.fase = 'fin';
    this.temblor = 1;
    this.destello = 1;
    const s = this.ctx.sonido;
    [220, 165, 110, 82].forEach((f, i) => s.tono(f, i * 0.12, 0.14, { tipo: 'sawtooth', volumen: 0.06 }));
    if (navigator.vibrate) try { navigator.vibrate(120); } catch (e) {}
    setTimeout(() => this.terminar(), 650);
  }

  terminar() {
    if (!this.el) return;
    const p = this.puntos();
    if (this.reto && this.reto.duelo) {
      const r = this.reto;
      if (!r.hecho) {
        r.hecho = true;
        r.alTerminar(p);
      }
      const hayRival = typeof r.record === 'number';
      const gana = hayRival && p > r.record;
      const empate = hayRival && p === r.record;
      this.fin.innerHTML = `
        <b class="arc-go">${!hayRival ? '¡RETO ENVIADO!' : gana ? '¡HAS GANADO!' : empate ? '¡EMPATE!' : 'HAS PERDIDO'}</b>
        <div class="arc-pts"><small>TU PUNTUACIÓN</small><strong>${p}</strong>${hayRival ? `<em>${escapar(r.nombre)}: ${r.record}</em>` : `<em>Ahora le toca a ${escapar(r.nombre)}</em>`}</div>
        <div class="arc-botones"><button class="arc-fuera">Salir</button></div>`;
      this.fin.classList.remove('oculto');
      this.fin.querySelector('.arc-fuera').addEventListener('click', () => this.cerrar());
      const s = this.ctx.sonido;
      if (gana || !hayRival) [523, 659, 784, 1047].forEach((f, i) => s.tono(f, 0.1 + i * 0.12, 0.12, { tipo: 'square', volumen: 0.05 }));
      return;
    }
    if (this.reto) {
      const r = this.reto;
      const gana = p > (r.record || 0);
      if (gana && !r.superado) { r.superado = true; if (r.alSuperar) r.alSuperar(p); }
      this.fin.innerHTML = `
        <b class="arc-go">${gana ? '¡RÉCORD BATIDO!' : 'GAME OVER'}</b>
        <div class="arc-pts"><small>PUNTUACIÓN</small><strong>${p}</strong>${gana ? `<em>🏆 ¡Has superado a ${escapar(r.nombre)}!</em>` : `<em>Te faltan ${(r.record || 0) - p + 1} para ganar</em>`}</div>
        <div class="arc-rec">🎯 Récord de ${escapar(r.nombre)}: <b>${r.record || 0}</b></div>
        <div class="arc-botones"><button class="arc-otra">↻ Otra vez</button><button class="arc-fuera">Salir</button></div>`;
      this.fin.classList.remove('oculto');
      this.fin.querySelector('.arc-otra').addEventListener('click', () => this.empezar());
      this.fin.querySelector('.arc-fuera').addEventListener('click', () => this.cerrar());
      const s = this.ctx.sonido;
      if (gana) [523, 659, 784, 1047].forEach((f, i) => s.tono(f, 0.1 + i * 0.12, 0.12, { tipo: 'square', volumen: 0.05 }));
      return;
    }
    const d = this.datos();
    const yo = this.yo();
    const previo = this.record();
    const miMejor = d.mejor[yo] || 0;
    if (p > miMejor) d.mejor[yo] = p;
    if (p > 0) {
      d.top.push({ n: this.nombre(yo), yo, p, t: Date.now() });
      d.top.sort((a, b) => b.p - a.p);
      d.top = d.top.slice(0, 8);
    }
    const nuevoRecord = p > 0 && (!previo || p > previo.p);
    this.ctx.guardar();
    if (nuevoRecord && previo && previo.yo !== yo && window.avisarPareja) window.avisarPareja('arcade', `🕹️ ¡Te ha quitado el récord de la arcade con ${p} puntos!`);
    const rec = this.record();
    const otro = 1 - yo;
    const sync = this.ctx.sync && this.ctx.sync.activo;
    this.fin.innerHTML = `
      <b class="arc-go">GAME OVER</b>
      <div class="arc-pts"><small>PUNTUACIÓN</small><strong>${p}</strong>${nuevoRecord ? '<em>🏆 ¡NUEVO RÉCORD!</em>' : p > miMejor ? '<em>⭐ ¡Tu mejor marca!</em>' : ''}</div>
      <div class="arc-rec">🏆 Récord: <b>${rec ? rec.p : 0}</b> · ${rec ? escapar(rec.n) : '—'}</div>
      ${sync ? `<div class="arc-duelo"><span>${escapar(this.nombre(yo))} <b>${d.mejor[yo] || 0}</b></span><span>${escapar(this.nombre(otro))} <b>${d.mejor[otro] || 0}</b></span></div>` : ''}
      <ol class="arc-top">${d.top.slice(0, 5).map((x, i) => `<li class="${x.t && Math.abs(x.t - Date.now()) < 2000 ? 'nuevo' : ''}"><i>${i + 1}</i><span>${escapar(x.n)}</span><b>${x.p}</b></li>`).join('')}</ol>
      <div class="arc-botones"><button class="arc-otra">↻ Otra vez</button><button class="arc-fuera">Salir</button></div>`;
    this.fin.classList.remove('oculto');
    this.fin.querySelector('.arc-otra').addEventListener('click', () => this.empezar());
    this.fin.querySelector('.arc-fuera').addEventListener('click', () => this.cerrar());
    if (nuevoRecord) {
      const s = this.ctx.sonido;
      [523, 659, 784, 1047].forEach((f, i) => s.tono(f, 0.1 + i * 0.12, 0.12, { tipo: 'square', volumen: 0.05 }));
    }
  }

  pintar() {
    const c = this.canvas;
    const g = this.g;
    const W = c.width;
    const H = c.height;
    if (W < 4) return;
    const hy = H * 0.4;
    const camX = this.x * 0.85;
    const bob = 0;
    const P = (x, z, y = 0) => ({ x: W / 2 + ((x - camX) * W * 0.62) / z, y: hy + bob + ((1 - y) * H * 0.55) / z });
    g.save();
    g.clearRect(0, 0, W, H);
    if (this.temblor) g.translate((Math.random() - 0.5) * W * 0.03 * this.temblor, (Math.random() - 0.5) * H * 0.03 * this.temblor);
    g.translate(W / 2, H * 0.6);
    g.rotate(-this.inclina * 0.08);
    g.translate(-W / 2, -H * 0.6);

    const cielo = g.createLinearGradient(0, 0, 0, hy);
    cielo.addColorStop(0, '#0b0420');
    cielo.addColorStop(0.6, '#3a0b55');
    cielo.addColorStop(1, '#8a1d6e');
    g.fillStyle = cielo;
    g.fillRect(-W * 0.2, -H * 0.2, W * 1.4, hy + H * 0.2 + 1);
    g.fillStyle = 'rgba(255,255,255,.7)';
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 137.5) % 100) / 100 * W;
      const sy = ((i * 61.3) % 100) / 100 * hy * 0.7;
      g.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(this.t * 1.5 + i));
      g.fillRect(sx, sy, W * 0.004, W * 0.004);
    }
    g.globalAlpha = 1;
    const sol = g.createLinearGradient(0, hy - W * 0.22, 0, hy);
    sol.addColorStop(0, '#ffe36b');
    sol.addColorStop(1, '#ff3d7f');
    g.fillStyle = sol;
    g.beginPath();
    g.arc(W / 2 - camX * W * 0.02, hy, W * 0.2, Math.PI, 0);
    g.fill();
    g.fillStyle = '#3a0b55';
    for (let i = 0; i < 5; i++) g.fillRect(0, hy - W * 0.03 - i * W * 0.035, W, W * (0.004 + i * 0.002));
    g.fillStyle = '#1a0630';
    g.beginPath();
    g.moveTo(-W * 0.2, hy);
    const montes = [0.05, 0.12, 0.08, 0.16, 0.06, 0.11, 0.04, 0.14, 0.07];
    montes.forEach((m, i) => g.lineTo(-W * 0.2 + (i + 0.5) * W * 1.4 / montes.length - camX * W * 0.04, hy - m * H));
    g.lineTo(W * 1.2, hy);
    g.fill();

    const suelo = g.createLinearGradient(0, hy, 0, H);
    suelo.addColorStop(0, '#1d0838');
    suelo.addColorStop(1, '#07020f');
    g.fillStyle = suelo;
    g.fillRect(-W * 0.2, hy, W * 1.4, H - hy + H * 0.2);

    const a = P(-1.6, LEJOS);
    const b = P(1.6, LEJOS);
    const cc = P(1.6, 0.9);
    const d = P(-1.6, 0.9);
    g.fillStyle = '#12052a';
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.lineTo(cc.x, cc.y);
    g.lineTo(d.x, d.y);
    g.fill();
    g.strokeStyle = '#ff4fd8';
    g.lineWidth = W * 0.006;
    g.shadowColor = '#ff4fd8';
    g.shadowBlur = W * 0.02;
    for (const lx of [-1.6, 1.6]) {
      const p1 = P(lx, LEJOS);
      const p2 = P(lx, 0.9);
      g.beginPath();
      g.moveTo(p1.x, p1.y);
      g.lineTo(p2.x, p2.y);
      g.stroke();
    }
    g.strokeStyle = 'rgba(80,220,255,.55)';
    g.shadowColor = '#4fd8ff';
    g.lineWidth = W * 0.003;
    for (const lx of [-0.5, 0.5]) {
      for (let k = 0; k < 14; k++) {
        const z1 = 1 + ((k * 4 - this.dist) % 56 + 56) % 56;
        const z2 = z1 + 1.6;
        const p1 = P(lx, z1);
        const p2 = P(lx, z2);
        g.beginPath();
        g.moveTo(p1.x, p1.y);
        g.lineTo(p2.x, p2.y);
        g.stroke();
      }
    }
    g.strokeStyle = 'rgba(180,60,255,.35)';
    g.shadowBlur = 0;
    g.lineWidth = Math.max(1, W * 0.002);
    for (let k = 0; k < 16; k++) {
      const z = 1 + ((k * 3.5 - this.dist * 0.999) % 56 + 56) % 56;
      const p1 = P(-6, z);
      const p2 = P(6, z);
      g.beginPath();
      g.moveTo(p1.x, p1.y);
      g.lineTo(p2.x, p2.y);
      g.stroke();
    }
    for (const lx of [-5, -3.5, 3.5, 5]) {
      const p1 = P(lx, LEJOS);
      const p2 = P(lx, 0.9);
      g.beginPath();
      g.moveTo(p1.x, p1.y);
      g.lineTo(p2.x, p2.y);
      g.stroke();
    }

    const orden = [...this.objs].sort((x, y) => y.z - x.z);
    for (const o of orden) {
      if (o.z < 0.6) continue;
      const base = P(o.carril, o.z);
      const esc = (W * 0.62) / o.z;
      g.globalAlpha = Math.min(1, (LEJOS - o.z) / 10);
      if (o.tipo === 'escudo' || o.tipo === 'iman') {
        const r = esc * 0.2;
        const cy = base.y - esc * 0.32 + Math.sin(this.t * 5 + o.z) * esc * 0.04;
        const col = o.tipo === 'escudo' ? '#4fd8ff' : '#ff4fd8';
        g.shadowColor = col;
        g.shadowBlur = W * 0.04;
        g.strokeStyle = col;
        g.lineWidth = Math.max(2, esc * 0.035);
        g.beginPath();
        for (let i = 0; i < 6; i++) { const ang = Math.PI / 6 + i * Math.PI / 3 + this.t; g.lineTo(base.x + Math.cos(ang) * r, cy + Math.sin(ang) * r); }
        g.closePath();
        g.stroke();
        g.fillStyle = col;
        g.font = `900 ${Math.max(8, r)}px "Courier New", monospace`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(o.tipo === 'escudo' ? 'S' : 'M', base.x, cy + r * 0.05);
      } else if (o.tipo === 'muro' && o.roto) {
        o.roto += 0.03;
        const w = esc * 0.84, h = esc * 0.55;
        g.fillStyle = '#ff4d6d';
        g.shadowColor = '#ff3355';
        g.shadowBlur = W * 0.02;
        for (let i = 0; i < 8; i++) {
          const fx = base.x + ((i % 4) - 1.5) * w * 0.25 * (1 + o.roto * 4);
          const fy = base.y - h * (0.25 + Math.floor(i / 4) * 0.5) - o.roto * esc * (i % 3);
          g.fillRect(fx - w * 0.06, fy - h * 0.1, w * 0.12, h * 0.2);
        }
      } else if (o.tipo === 'muro') {
        const w = esc * 0.84;
        const h = esc * 0.55;
        g.shadowColor = '#ff3355';
        g.shadowBlur = W * 0.03;
        g.fillStyle = 'rgba(255,40,90,.28)';
        g.fillRect(base.x - w / 2, base.y - h, w, h);
        g.lineWidth = Math.max(1.5, esc * 0.035);
        g.strokeStyle = '#ff4d6d';
        g.strokeRect(base.x - w / 2, base.y - h, w, h);
        g.beginPath();
        g.moveTo(base.x - w / 2, base.y - h);
        g.lineTo(base.x + w / 2, base.y);
        g.moveTo(base.x + w / 2, base.y - h);
        g.lineTo(base.x - w / 2, base.y);
        g.stroke();
      } else {
        const r = esc * 0.16;
        const cy = base.y - esc * 0.32 + Math.sin(this.t * 5 + o.z) * esc * 0.04;
        g.shadowColor = '#ffe14d';
        g.shadowBlur = W * 0.03;
        g.fillStyle = '#ffe14d';
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5 + this.t * 2;
          const rr = i % 2 ? r * 0.45 : r;
          g.lineTo(base.x + Math.cos(ang) * rr, cy + Math.sin(ang) * rr);
        }
        g.closePath();
        g.fill();
      }
      g.globalAlpha = 1;
    }
    g.shadowBlur = 0;
    g.restore();

    g.save();
    const capo = g.createLinearGradient(0, H * 0.82, 0, H);
    capo.addColorStop(0, '#2a1450');
    capo.addColorStop(1, '#0c0418');
    g.fillStyle = capo;
    g.beginPath();
    g.moveTo(W * 0.08, H);
    g.quadraticCurveTo(W * 0.18, H * 0.84, W * 0.5, H * 0.83);
    g.quadraticCurveTo(W * 0.82, H * 0.84, W * 0.92, H);
    g.fill();
    g.strokeStyle = '#4fd8ff';
    g.shadowColor = '#4fd8ff';
    g.shadowBlur = W * 0.02;
    g.lineWidth = W * 0.005;
    g.stroke();
    g.shadowBlur = 0;
    g.fillStyle = 'rgba(79,216,255,.25)';
    g.fillRect(W * 0.49, H * 0.835, W * 0.02, H * 0.165);
    if (this.escudo) {
      g.strokeStyle = `rgba(79,216,255,${0.5 + 0.3 * Math.sin(this.t * 6)})`;
      g.shadowColor = '#4fd8ff';
      g.shadowBlur = W * 0.04;
      g.lineWidth = W * 0.012;
      g.beginPath();
      g.ellipse(W / 2, H * 0.98, W * 0.48, H * 0.22, 0, Math.PI, 0);
      g.stroke();
      g.shadowBlur = 0;
    }
    g.restore();

    if (this.destello) {
      g.fillStyle = `rgba(255,60,90,${this.destello * 0.45})`;
      g.fillRect(0, 0, W, H);
    }

    const fs = Math.round(W * 0.055);
    g.font = `900 ${fs}px "Courier New", monospace`;
    g.textBaseline = 'top';
    g.shadowColor = '#4fd8ff';
    g.shadowBlur = W * 0.015;
    g.fillStyle = '#bff4ff';
    g.textAlign = 'left';
    g.fillText(`${this.puntos()}`, W * 0.04, H * 0.03);
    const rec = this.record();
    g.textAlign = 'right';
    g.fillStyle = '#ffe14d';
    g.shadowColor = '#ffe14d';
    g.font = `900 ${Math.round(fs * 0.62)}px "Courier New", monospace`;
    g.fillText(this.reto ? `META ${this.reto.record || 0}` : `REC ${rec ? rec.p : 0}`, W * 0.96, H * 0.035);
    const iconos = [this.escudo ? ['ESCUDO', '#4fd8ff'] : null, this.iman ? [`IMÁN ${Math.ceil(this.iman)}`, '#ff4fd8'] : null].filter(Boolean);
    iconos.forEach(([txt, col], i) => {
      g.textAlign = 'left';
      g.fillStyle = col;
      g.shadowColor = col;
      g.font = `900 ${Math.round(fs * 0.55)}px "Courier New", monospace`;
      g.fillText(txt, W * 0.04, H * 0.1 + i * fs * 0.7);
    });
    if (this.fase === 'juego') {
      g.textAlign = 'center';
      g.fillStyle = '#ff9ff0';
      g.shadowColor = '#ff4fd8';
      g.fillText(`${Math.round(this.v * 6)} km/h`, W / 2, H * 0.9);
    }
    for (const t of this.textos) {
      g.textAlign = 'center';
      g.fillStyle = `rgba(255,225,77,${Math.min(1, t.vida * 2)})`;
      g.font = `900 ${fs}px "Courier New", monospace`;
      g.fillText(t.txt, W / 2, H * 0.5 - (0.8 - t.vida) * H * 0.15);
    }
    if (this.fase === 'espera') {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = 'rgba(7,2,15,.55)';
      g.fillRect(0, H * 0.42, W, H * 0.3);
      g.shadowColor = '#ff4fd8';
      g.fillStyle = '#ffffff';
      g.font = `900 ${Math.round(fs * 1.2)}px "Courier New", monospace`;
      g.fillText('NEON RUN', W / 2, H * 0.5);
      if (Math.floor(this.t * 2) % 2 === 0) {
        g.font = `900 ${Math.round(fs * 0.6)}px "Courier New", monospace`;
        g.fillStyle = '#ffe14d';
        g.fillText('TOCA PARA EMPEZAR', W / 2, H * 0.59);
      }
      g.font = `700 ${Math.round(fs * 0.45)}px "Courier New", monospace`;
      g.fillStyle = '#bff4ff';
      g.fillText('◀ ▶  esquiva los muros · coge estrellas', W / 2, H * 0.67);
      g.fillStyle = '#ff9ff0';
      g.fillText('S = escudo · M = imán de estrellas', W / 2, H * 0.705);
      const enviando = !!(this.reto && this.reto.duelo && this.reto.record === undefined);
      const top = enviando ? [] : this.reto ? [{ n: this.reto.nombre, p: this.reto.record || 0 }] : this.datos().top.slice(0, 3);
      g.fillStyle = 'rgba(7,2,15,.6)';
      g.fillRect(W * 0.12, H * 0.1, W * 0.76, H * 0.29);
      g.strokeStyle = 'rgba(255,79,216,.7)';
      g.lineWidth = Math.max(1, W * 0.004);
      g.strokeRect(W * 0.12, H * 0.1, W * 0.76, H * 0.29);
      g.font = `900 ${Math.round(fs * 0.7)}px "Courier New", monospace`;
      g.fillStyle = '#ffe14d';
      g.shadowColor = '#ffe14d';
      g.fillText(enviando ? '- RETO -' : this.reto ? '- RÉCORD A BATIR -' : '- RÉCORDS -', W / 2, H * 0.145);
      g.font = `900 ${Math.round(fs * 0.62)}px "Courier New", monospace`;
      const colores = ['#ffe14d', '#d9e6ff', '#ffb36b'];
      if (!top.length) {
        g.fillStyle = '#bff4ff';
        if (enviando) {
          g.fillText('HAZ TU MEJOR MARCA', W / 2, H * 0.24);
          g.font = `900 ${Math.round(fs * 0.45)}px "Courier New", monospace`;
          g.fillText(`Y QUE ${String(this.reto.nombre || '').toUpperCase().slice(0, 12)} LA SUPERE`, W / 2, H * 0.31);
        } else g.fillText('¡SÉ EL PRIMERO!', W / 2, H * 0.26);
      }
      top.forEach((x, i) => {
        const y = H * (0.205 + i * 0.065);
        g.fillStyle = colores[i];
        g.shadowColor = colores[i];
        g.textAlign = 'left';
        g.fillText(`${i + 1}. ${String(x.n || '???').toUpperCase().slice(0, 10)}`, W * 0.16, y);
        g.textAlign = 'right';
        g.fillText(`${x.p}`, W * 0.84, y);
      });
      g.textAlign = 'center';
    }
    g.shadowBlur = 0;
  }
}
