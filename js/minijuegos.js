const INFO = {
  polvo: { titulo: 'Quita el polvo', instruccion: 'Frota con el dedo hasta que no quede nada', emoji: '🧽' },
  barro: { titulo: 'Friega las manchas', instruccion: 'Frota cada mancha hasta que desaparezca', emoji: '🧽' },
  telarana: { titulo: 'Fuera telarañas', instruccion: 'Desliza el dedo para romper los hilos', emoji: '🪶' },
  bichos: { titulo: '¡Hormigas!', instruccion: 'Toca para rociar insecticida. Que no se escapen', emoji: '🧴' },
  caca: { titulo: 'Recoge la caca', instruccion: 'Pon la bolsa encima y mantén', emoji: '🛍️' },
  cucas: { titulo: '¡Cucarachas!', instruccion: 'Toca para rociarlas. ¡Huyen del dedo, acorrálalas!', emoji: '🧴', arreglo: true },
  mancha: { titulo: 'La mancha reseca', instruccion: 'Toca para echar limpiador y frota encima de la espuma', emoji: '🧽', arreglo: true },
  clavos: { titulo: 'Clava la tabla', instruccion: 'Martillea cada clavo hasta el fondo. ¡Cuidado con la mano!', emoji: '🔨', arreglo: true },
  cristal: { titulo: 'Cristal nuevo', instruccion: 'Arranca la cinta, coloca el cristal y sácale brillo', emoji: '🪟', arreglo: true },
  masilla: { titulo: 'Tapa las grietas', instruccion: 'Repasa cada grieta con la espátula de masilla', emoji: '🖌️', arreglo: true },
  antihumedad: { titulo: 'Fuera humedad', instruccion: 'Mantén pulsado para rociar. ¡Si las dejas, vuelven a crecer!', emoji: '🧴', arreglo: true },
  ventanal: { titulo: 'Limpia el ventanal', instruccion: 'Toca para echar limpiacristales y arrastra la rasqueta por encima de la espuma', emoji: '🧴' },
  llenar: { titulo: 'Llena la regadera', instruccion: 'Mantén pulsado para abrir el grifo y suelta cuando el agua esté en la franja verde', emoji: '🚰', fin: '¡Llena!' },
  regar: { titulo: 'Riega la planta', instruccion: 'Mantén pulsado encima de la tierra seca para echar agua. ¡Sin encharcarla!', emoji: '🪴', fin: '¡Regada!' },
  peces: { titulo: 'Dad de comer a los peces', instruccion: 'Toca el agua para echar escamas. Que coma cada pez hasta llenarse, ¡sin desperdiciar mucha!', emoji: '🐟', fin: '¡Peces felices!' },
  canal: { titulo: 'Poned la tele a los gatos', instruccion: 'Cambiad de canal con el mando hasta dar con el que les gusta. Si zapeáis mucho o ponéis algo aburrido, se enfadan', emoji: '📺', fin: '¡Les encanta!' }
};

const CANALES = [
  { id: 'peces', emoji: '🐟', nombre: 'Mundo Acuático', fondo: '#3f8fc9', gusta: true },
  { id: 'noticias', emoji: '📰', nombre: 'Telediario', fondo: '#4f5d7c' },
  { id: 'pajaros', emoji: '🐦', nombre: 'Aves del Parque', fondo: '#7cc06a', gusta: true },
  { id: 'futbol', emoji: '⚽', nombre: 'Deportes 24h', fondo: '#3b8f4f' },
  { id: 'ratones', emoji: '🐭', nombre: 'Ratones y Quesos', fondo: '#e2bf6a', gusta: true },
  { id: 'cocina', emoji: '🍳', nombre: 'Cocina Fácil', fondo: '#e09452' },
  { id: 'ovillos', emoji: '🧶', nombre: 'Canal Ovillo', fondo: '#e690b6', gusta: true },
  { id: 'aspiradora', emoji: '🧹', nombre: 'Teletienda: aspiradoras', fondo: '#8b7cc6', odia: true }
];
const COLORES_GATO = ['#e8a25a', '#8d8d93', '#3b3434', '#f1e6d6'];

const RAPIDO = { peces: 12, canal: 9, llenar: 5, regar: 9, ventanal: 16, polvo: 9, barro: 8, telarana: 7, bichos: 13, caca: 10, cucas: 12, mancha: 11, clavos: 9, cristal: 15, masilla: 12, antihumedad: 11 };
const LARGO = 56;
const FROTAR = { polvo: 1, barro: 1, mancha: 1, cristal: 1 };

function suelo(ctx, w, h) {
  const tonos = ['#8a6a4a', '#7d5f42', '#93724f', '#75583c'];
  const ancho = Math.max(60, Math.round(w / 7));
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#5c4430';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i * ancho < w + ancho; i++) {
    ctx.fillStyle = tonos[i % tonos.length];
    ctx.fillRect(i * ancho, 0, ancho - 2, h);
    ctx.fillStyle = '#6a5038';
    ctx.fillRect(i * ancho, (i * 137) % h, ancho - 2, 2);
  }
  ctx.fillStyle = '#000';
}

function pared(ctx, w, h) {
  ctx.fillStyle = '#cfc3a8';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,.12)';
  for (let x = 0; x < w; x += 46) ctx.fillRect(x, 0, 2, h);
  ctx.fillStyle = '#000';
}

function cortan(a, b, c, d) {
  const det = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
  if (Math.abs(det) < 1e-6) return false;
  const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / det;
  const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / det;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1;
}

import { conIntro } from './intro.js';

export class Minijuegos {
  constructor(sonido) {
    this.sonido = sonido;
    const capa = document.createElement('div');
    capa.id = 'minijuego';
    capa.className = 'oculto';
    capa.innerHTML = `
      <canvas></canvas>
      <div class="mj-cabecera">
        <div><b class="mj-titulo"></b><small class="mj-instruccion"></small></div>
        <span class="jg-premio mj-premio oculto"></span>
        <button class="cerrar">✕</button>
      </div>
      <div class="mj-barra"><i></i></div>
      <div class="mj-exito oculto">✨ ¡Limpio! ✨</div>`;
    document.body.appendChild(capa);
    this.capa = capa;
    this.canvas = capa.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d');
    capa.querySelector('.cerrar').addEventListener('click', () => this.terminar(false));
    this.canvas.addEventListener('pointerdown', e => this.evento('abajo', e));
    this.canvas.addEventListener('pointermove', e => this.evento('mover', e));
    this.canvas.addEventListener('pointerup', e => this.evento('arriba', e));
    this.canvas.addEventListener('pointercancel', e => this.evento('arriba', e));
  }

  jugar(tipo, datos = null, premio = null) {
    this.datos = datos;
    const info = INFO[tipo];
    const el = this.capa.querySelector('.mj-premio');
    el.classList.toggle('oculto', !premio);
    el.textContent = premio ? `🎁 ${premio}` : '';
    let visto = [];
    try { visto = JSON.parse(localStorage.getItem('hogar-intro-limpieza')) || []; } catch (e) {}
    if (visto.includes(tipo)) return this.jugarYa(tipo);
    return conIntro({ clave: `limp:${tipo}`, icono: info.emoji, nombre: info.titulo, como: info.instruccion, premio, sonido: this.sonido }, () => {
      try { localStorage.setItem('hogar-intro-limpieza', JSON.stringify([...visto, tipo])); } catch (e) {}
      return this.jugarYa(tipo);
    }).then(r => r ?? false);
  }

  jugarYa(tipo) {
    return new Promise(resolve => {
      this.resolver = resolve;
      this.tipo = tipo;
      const info = INFO[tipo];
      this.capa.querySelector('.mj-titulo').textContent = info.titulo;
      this.capa.querySelector('.mj-instruccion').textContent = info.instruccion;
      this.capa.querySelector('.mj-exito').classList.add('oculto');
      this.emojiPuntero = null;
      this.capa.classList.remove('oculto');
      requestAnimationFrame(() => this.capa.classList.add('abierto'));
      const r = window.devicePixelRatio || 1;
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = this.w * r;
      this.canvas.height = this.h * r;
      this.ctx.setTransform(r, 0, 0, r, 0, 0);
      this.progreso = 0;
      this.puntero = null;
      this.pulsado = false;
      this.particulas = [];
      this.acabado = false;
      this.rematando = false;
      this.t = 0;
      this[`iniciar_${tipo}`]();
      this.ultimo = performance.now();
      const bucle = ahora => {
        if (!this.resolver) return;
        const dt = Math.min(0.05, (ahora - this.ultimo) / 1000);
        this.ultimo = ahora;
        this.t += dt;
        this[`paso_${this.tipo}`](dt);
        this.dibujarParticulas(dt);
        if (this.puntero && !this.acabado) {
          this.ctx.font = '44px serif';
          this.ctx.textAlign = 'center';
          this.ctx.textBaseline = 'middle';
          this.ctx.fillStyle = '#000';
          this.ctx.fillText(this.emojiPuntero ?? info.emoji, this.puntero.x + 18, this.puntero.y - 30);
        }
        this.capa.querySelector('.mj-barra i').style.width = `${Math.round(Math.min(1, this.progreso) * 100)}%`;
        if (this.progreso >= 1 && !this.acabado) this.ganar();
        requestAnimationFrame(bucle);
      };
      requestAnimationFrame(bucle);
    });
  }

  ganar() {
    this.acabado = true;
    this.sonido.arreglo();
    const seg = Math.max(1, Math.round(this.t));
    const rapido = RAPIDO[this.tipo] || 10;
    const estrellas = this.t <= rapido ? 3 : this.t <= rapido * 1.8 ? 2 : 1;
    let mejores = {};
    try { mejores = JSON.parse(localStorage.getItem('hogar-records-limpieza')) || {}; } catch (e) {}
    const previo = mejores[this.tipo];
    const record = previo !== undefined && seg < previo;
    if (previo === undefined || seg < previo) {
      mejores[this.tipo] = seg;
      try { localStorage.setItem('hogar-records-limpieza', JSON.stringify(mejores)); } catch (e) {}
    }
    const exito = this.capa.querySelector('.mj-exito');
    exito.innerHTML = `✨ ${INFO[this.tipo].fin || (INFO[this.tipo].arreglo ? '¡Arreglado!' : '¡Limpio!')} ✨<small>${'⭐'.repeat(estrellas)}${'☆'.repeat(3 - estrellas)} · ${seg} s${record ? ' · 🏆 ¡récord!' : previo !== undefined ? ` · mejor ${previo} s` : ''}</small>`;
    exito.classList.remove('oculto');
    for (let i = 0; i < 30; i++) this.chispa(this.w / 2, this.h / 2, i % 3 ? '✨' : '⭐');
    setTimeout(() => this.terminar(true), 1500);
  }

  flotar(x, y, texto, color = '#3a8f5a') {
    this.particulas.push({ x, y, vx: 0, vy: -70, vida: 1, texto, color, sinGravedad: true });
  }

  terminar(ok) {
    if (!this.resolver) return;
    const r = this.resolver;
    this.resolver = null;
    this.capa.classList.remove('abierto');
    setTimeout(() => { if (!this.resolver) this.capa.classList.add('oculto'); }, 250);
    r(ok);
  }

  evento(tipo, e) {
    if (this.acabado) return;
    const p = { x: e.clientX, y: e.clientY };
    if (tipo === 'abajo') {
      this.canvas.setPointerCapture(e.pointerId);
      this.pulsado = true;
      this.anterior = p;
      this.inicioToque = p;
    }
    if (tipo === 'arriba') this.pulsado = false;
    this.puntero = p;
    if (tipo === 'mover' && this.pulsado && FROTAR[this.tipo] && this.anterior) {
      const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
      this.frotado = (this.frotado || 0) + d;
      if (this.frotado > 90) {
        this.frotado = 0;
        this.sonido.ruido(0.05, { volumen: 0.025, freq: 1600 + Math.random() * 900, q: 0.7 });
      }
    }
    const f = this[`${tipo}_${this.tipo}`];
    if (f) f.call(this, p);
    if (tipo !== 'arriba') this.anterior = p;
  }

  chispa(x, y, emoji, v = 220) {
    const a = Math.random() * Math.PI * 2;
    const s = v * (0.4 + Math.random() * 0.6);
    this.particulas.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, vida: 1, emoji });
  }

  dibujarParticulas(dt) {
    const ctx = this.ctx;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const p of this.particulas) {
      p.vida -= dt * 1.4;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!p.sinGravedad) p.vy += 300 * dt;
      ctx.globalAlpha = Math.max(0, p.vida);
      if (p.texto) {
        ctx.font = '900 24px system-ui, sans-serif';
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#fff';
        ctx.strokeText(p.texto, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.texto, p.x, p.y);
      } else if (p.emoji) {
        ctx.fillStyle = '#000';
        ctx.font = '22px serif';
        ctx.fillText(p.emoji, p.x, p.y);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    this.particulas = this.particulas.filter(p => p.vida > 0);
  }

  iniciar_llenar() {
    this.emojiPuntero = '';
    this.lNivel = 0;
    this.lFlujo = 0;
    this.lAbierto = false;
    this.lOnda = 0;
    this.lPista = 0;
    this.lMin = 0.78;
    this.lMax = 0.92;
  }

  abajo_llenar() {
    this.lAbierto = true;
  }

  arriba_llenar() {
    if (!this.lAbierto) return;
    this.lAbierto = false;
    if (this.lNivel >= this.lMin && this.lNivel <= this.lMax) {
      this.progreso = 1;
    } else if (this.lNivel < this.lMin && this.lNivel > 0.05 && this.lPista <= 0) {
      this.lPista = 1.2;
      this.flotar(this.w / 2, this.h * 0.42, 'Falta un poco…', '#2f6fb3');
    }
  }

  paso_llenar(dt) {
    const g = this.ctx;
    const W = this.w;
    const H = this.h;
    this.lPista -= dt;
    g.fillStyle = '#dfeef2';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.7)';
    const ta = Math.max(38, W / 9);
    for (let y = 0; y < H; y += ta) for (let x = (y / ta) % 2 ? ta / 2 : 0; x < W; x += ta) g.fillRect(x + 1, y + 1, ta - 2, ta - 2);
    g.fillStyle = '#b9d3da';
    g.fillRect(0, H * 0.86, W, H * 0.14);
    const cx = W / 2;
    const grifoY = H * 0.2;
    g.fillStyle = '#9aa6ad';
    g.fillRect(cx - 14, 0, 28, grifoY - 10);
    g.fillStyle = '#c9d2d7';
    g.beginPath();
    g.roundRect(cx - 40, grifoY - 26, 80, 26, 10);
    g.fill();
    g.fillRect(cx - 10, grifoY - 4, 20, 22);
    g.fillStyle = this.lAbierto ? '#5a9fd6' : '#e05050';
    g.beginPath();
    g.arc(cx, grifoY - 38, 13, 0, Math.PI * 2);
    g.fill();
    const objetivo = this.lAbierto ? 1 : 0;
    this.lFlujo += (objetivo - this.lFlujo) * Math.min(1, dt * (this.lAbierto ? 3.2 : 9));
    const flujo = this.lFlujo * (0.85 + Math.sin(this.t * 7.3) * 0.25 + Math.sin(this.t * 2.1) * 0.15);
    const cuerpo = { x: cx - W * 0.2, y: H * 0.5, w: W * 0.4, h: H * 0.3 };
    if (flujo > 0.02) {
      g.fillStyle = 'rgba(90,170,230,.85)';
      const ancho = 5 + flujo * 9;
      const sup = cuerpo.y + cuerpo.h * (1 - Math.min(1, this.lNivel));
      g.fillRect(cx - ancho / 2, grifoY + 18, ancho, sup - grifoY - 18);
      if (Math.random() < flujo * 0.6) this.particulas.push({ x: cx + (Math.random() - 0.5) * 30, y: sup, vx: (Math.random() - 0.5) * 120, vy: -80 - Math.random() * 80, vida: 0.4, r: 3, color: 'rgba(120,190,240,.9)' });
      this.lNivel += flujo * dt * 0.3;
      if (Math.floor(this.t * 10) % 3 === 0 && Math.random() < 0.3) this.sonido.ruido(0.05, { volumen: 0.02, freq: 900 + Math.random() * 500, q: 0.6 });
    }
    if (this.lNivel > 1) {
      this.lNivel = 0.55;
      this.lAbierto = false;
      this.lFlujo = 0;
      this.sonido.error();
      this.flotar(cx, H * 0.42, '¡Que se sale!', '#c0504d');
      for (let k = 0; k < 24; k++) this.particulas.push({ x: cx + (Math.random() - 0.5) * cuerpo.w, y: cuerpo.y, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 200, vida: 0.8, r: 4, color: 'rgba(120,190,240,.9)' });
    }
    g.fillStyle = '#4f9a6a';
    g.beginPath();
    g.moveTo(cuerpo.x - 4, cuerpo.y + cuerpo.h * 0.35);
    g.lineTo(cuerpo.x - W * 0.2, cuerpo.y - H * 0.06);
    g.lineTo(cuerpo.x - W * 0.2 + 14, cuerpo.y - H * 0.06 - 8);
    g.lineTo(cuerpo.x + 6, cuerpo.y + cuerpo.h * 0.25);
    g.fill();
    g.strokeStyle = '#4f9a6a';
    g.lineWidth = 12;
    g.beginPath();
    g.arc(cuerpo.x + cuerpo.w, cuerpo.y + cuerpo.h * 0.45, cuerpo.h * 0.32, -Math.PI / 2, Math.PI / 2);
    g.stroke();
    g.fillStyle = '#6cc08a';
    g.beginPath();
    g.roundRect(cuerpo.x, cuerpo.y, cuerpo.w, cuerpo.h, 18);
    g.fill();
    const ventana = { x: cuerpo.x + cuerpo.w * 0.3, y: cuerpo.y + 10, w: cuerpo.w * 0.4, h: cuerpo.h - 20 };
    g.fillStyle = '#e8f4f8';
    g.fillRect(ventana.x, ventana.y, ventana.w, ventana.h);
    const nv = Math.min(1, this.lNivel);
    this.lOnda += dt * 6;
    g.fillStyle = '#5a9fd6';
    const yAgua = ventana.y + ventana.h * (1 - nv);
    g.beginPath();
    g.moveTo(ventana.x, ventana.y + ventana.h);
    for (let x = 0; x <= ventana.w; x += 4) g.lineTo(ventana.x + x, yAgua + Math.sin(this.lOnda + x * 0.15) * 2 * (nv > 0.01 ? 1 : 0));
    g.lineTo(ventana.x + ventana.w, ventana.y + ventana.h);
    g.fill();
    const y1 = ventana.y + ventana.h * (1 - this.lMax);
    const y2 = ventana.y + ventana.h * (1 - this.lMin);
    g.fillStyle = 'rgba(60,216,112,.35)';
    g.fillRect(ventana.x - 10, y1, ventana.w + 20, y2 - y1);
    g.strokeStyle = '#2a9a50';
    g.lineWidth = 2;
    g.strokeRect(ventana.x - 10, y1, ventana.w + 20, y2 - y1);
    this.progreso = Math.max(this.progreso >= 1 ? 1 : 0, Math.min(0.97, nv / this.lMin * 0.97));
    if (this.progreso < 1 && nv >= this.lMin && nv <= this.lMax && this.lAbierto) {
      g.font = '900 22px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillStyle = '#2a9a50';
      g.fillText('¡Suelta ya!', cx, H * 0.9);
    }
  }

  iniciar_regar() {
    this.emojiPuntero = '';
    const n = 6;
    this.rTierra = { x: this.w * 0.12, y: this.h * 0.68, w: this.w * 0.76 };
    this.rTrozos = Array.from({ length: n }, () => 0);
    this.rCharco = Array.from({ length: n }, () => false);
    this.rGotas = [];
    this.rAgua = this.datos && typeof this.datos.agua === 'number' ? this.datos.agua : 1;
    this.aguaRestante = this.rAgua;
    this.rSin = false;
    this.rLata = { x: this.w * 0.62, y: this.h * 0.36 };
    this.rAng = 0;
  }

  trozoRegar(x) {
    const t = this.rTierra;
    const i = Math.floor((x - t.x) / (t.w / this.rTrozos.length));
    return i >= 0 && i < this.rTrozos.length ? i : -1;
  }

  paso_regar(dt) {
    const g = this.ctx;
    const W = this.w;
    const H = this.h;
    const t = this.rTierra;
    g.fillStyle = '#f3e6cf';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#e8d6b6';
    g.fillRect(0, H * 0.84, W, H * 0.16);
    if (this.puntero) {
      const objX = Math.max(W * 0.3, Math.min(W + 50, this.puntero.x + 76));
      const objY = Math.max(H * 0.22, Math.min(t.y - 90, this.puntero.y - 40));
      this.rLata.x += (objX - this.rLata.x) * Math.min(1, dt * 14);
      this.rLata.y += (objY - this.rLata.y) * Math.min(1, dt * 14);
    }
    const echando = this.pulsado && this.rAgua > 0 && !this.rSin;
    this.rAng += ((echando ? -0.55 : 0) - this.rAng) * Math.min(1, dt * 10);
    const L = this.rLata;
    const ca = Math.cos(this.rAng);
    const sa = Math.sin(this.rAng);
    const pico = { x: L.x - 84 * ca + 46 * sa, y: L.y - 84 * sa - 46 * ca };
    if (echando) {
      this.rAgua = Math.max(0, this.rAgua - dt * 0.06);
      this.rAcum = (this.rAcum || 0) + dt * 32;
      for (; this.rAcum >= 1; this.rAcum--) this.rGotas.push({ x: pico.x + (Math.random() - 0.5) * 10, y: pico.y, vx: -30 + (Math.random() - 0.5) * 40, vy: 40 + Math.random() * 30 });
      if (Math.random() < dt * 10) this.sonido.ruido(0.06, { volumen: 0.018, freq: 1400 + Math.random() * 600, q: 0.5 });
      if (this.rAgua <= 0) {
        this.rSin = true;
        this.sonido.error();
        this.flotar(W / 2, H * 0.4, '¡Sin agua!', '#c0504d');
        setTimeout(() => this.terminar(false), 1300);
      }
    }
    this.aguaRestante = this.rAgua;
    for (const d of this.rGotas) {
      d.vy += 900 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y >= t.y - 6) {
        d.fuera = true;
        const i = this.trozoRegar(d.x);
        if (i >= 0) {
          this.rTrozos[i] += 0.03;
          if (this.rTrozos[i] > 1.7 && !this.rCharco[i]) {
            this.rCharco[i] = true;
            this.t += 2;
            this.sonido.pop();
            this.flotar(t.x + (i + 0.5) * t.w / this.rTrozos.length, t.y - 40, '¡Encharcada! +2 s', '#c0504d');
          }
        }
      }
    }
    this.rGotas = this.rGotas.filter(d => !d.fuera);
    const n = this.rTrozos.length;
    const ancho = t.w / n;
    g.fillStyle = '#c96f4a';
    g.beginPath();
    g.moveTo(t.x - 16, t.y - 10);
    g.lineTo(t.x + t.w + 16, t.y - 10);
    g.lineTo(t.x + t.w - 22, H * 0.86);
    g.lineTo(t.x + 22, H * 0.86);
    g.fill();
    g.fillStyle = '#b55e3c';
    g.fillRect(t.x - 22, t.y - 24, t.w + 44, 22);
    for (let i = 0; i < n; i++) {
      const h = Math.min(1, this.rTrozos[i]);
      const r = Math.round(196 - h * 110);
      const gg = Math.round(160 - h * 95);
      const b = Math.round(110 - h * 70);
      g.fillStyle = `rgb(${r},${gg},${b})`;
      g.fillRect(t.x + i * ancho, t.y - 2, ancho + 1, 22);
      if (h < 1 && h < 0.4) {
        g.strokeStyle = 'rgba(120,90,50,.6)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(t.x + i * ancho + ancho * 0.2, t.y + 4);
        g.lineTo(t.x + i * ancho + ancho * 0.5, t.y + 12);
        g.lineTo(t.x + i * ancho + ancho * 0.8, t.y + 6);
        g.stroke();
      }
      if (this.rCharco[i]) {
        g.fillStyle = 'rgba(90,160,220,.75)';
        g.beginPath();
        g.ellipse(t.x + (i + 0.5) * ancho, t.y + 2, ancho * 0.45, 6, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
    const listos = this.rTrozos.filter(v => v >= 1).length;
    const tallo = H * 0.12 + listos * H * 0.025;
    g.strokeStyle = '#4f9a3a';
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(W / 2, t.y);
    g.quadraticCurveTo(W / 2 + Math.sin(this.t * 2) * 8, t.y - tallo * 0.6, W / 2, t.y - tallo);
    g.stroke();
    g.fillStyle = listos === n ? '#5cb85c' : '#8fae5a';
    for (const [dx, dy, rot] of [[-22, 0.45, -0.6], [22, 0.6, 0.6], [-18, 0.8, -0.5], [18, 0.95, 0.5]]) {
      g.save();
      g.translate(W / 2 + dx * 0.6, t.y - tallo * dy);
      g.rotate(rot + Math.sin(this.t * 2 + dx) * 0.08);
      g.beginPath();
      g.ellipse(dx * 0.5, 0, 24, 11, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    if (listos === n) {
      g.fillStyle = '#f28aa0';
      g.beginPath();
      g.arc(W / 2, t.y - tallo - 6, 14, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#f7e07a';
      g.beginPath();
      g.arc(W / 2, t.y - tallo - 6, 6, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = 'rgba(90,170,230,.9)';
    for (const d of this.rGotas) {
      g.beginPath();
      g.arc(d.x, d.y, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    g.save();
    g.translate(L.x, L.y);
    g.rotate(this.rAng);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.strokeStyle = '#3d8a5f';
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(40, -20);
    g.bezierCurveTo(66, -18, 66, 20, 40, 22);
    g.stroke();
    const cuerpoG = g.createLinearGradient(-46, 0, 46, 0);
    cuerpoG.addColorStop(0, '#3f9466');
    cuerpoG.addColorStop(0.28, '#7fd6a4');
    cuerpoG.addColorStop(0.55, '#5cb88a');
    cuerpoG.addColorStop(1, '#3a8259');
    g.strokeStyle = cuerpoG;
    g.lineWidth = 11;
    g.beginPath();
    g.moveTo(-34, 14);
    g.quadraticCurveTo(-58, -6, -80, -38);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.35)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-36, 10);
    g.quadraticCurveTo(-58, -10, -78, -40);
    g.stroke();
    g.save();
    g.translate(-86, -46);
    g.rotate(-0.95);
    const rosa = g.createLinearGradient(-14, 0, 14, 0);
    rosa.addColorStop(0, '#8f969d');
    rosa.addColorStop(0.5, '#e4e7ea');
    rosa.addColorStop(1, '#9aa0a6');
    g.fillStyle = rosa;
    g.beginPath();
    g.moveTo(-6, 9);
    g.lineTo(6, 9);
    g.lineTo(14, -4);
    g.lineTo(-14, -4);
    g.closePath();
    g.fill();
    g.fillStyle = '#b7bcc1';
    g.beginPath();
    g.ellipse(0, -4, 14, 4.5, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#6d747a';
    for (const [hx, hy] of [[-7, -4], [-2, -5], [3, -4], [8, -4.5], [0, -2.5], [-4.5, -2.8], [5, -2.6]]) {
      g.beginPath();
      g.arc(hx, hy, 1.1, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
    g.fillStyle = cuerpoG;
    g.beginPath();
    g.moveTo(-38, -26);
    g.lineTo(38, -26);
    g.quadraticCurveTo(46, -26, 46, -16);
    g.lineTo(48, 24);
    g.quadraticCurveTo(48, 34, 38, 34);
    g.lineTo(-38, 34);
    g.quadraticCurveTo(-48, 34, -48, 24);
    g.lineTo(-46, -16);
    g.quadraticCurveTo(-46, -26, -38, -26);
    g.fill();
    g.fillStyle = '#3d8a5f';
    g.beginPath();
    g.roundRect(-50, 26, 100, 9, 4);
    g.fill();
    g.fillStyle = '#f2d06b';
    g.fillRect(-47, 2, 95, 6);
    g.fillStyle = 'rgba(255,255,255,.35)';
    g.fillRect(-47, 2, 95, 2);
    g.fillStyle = '#3d8a5f';
    g.beginPath();
    g.ellipse(0, -26, 42, 7, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#21452f';
    g.beginPath();
    g.ellipse(0, -26, 35, 4.5, 0, 0, Math.PI * 2);
    g.fill();
    if (this.rAgua > 0.05) {
      g.fillStyle = 'rgba(110,185,240,.9)';
      g.beginPath();
      g.ellipse(0, -25, 33 * Math.min(1, this.rAgua + 0.2), 3.5, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#3d8a5f';
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(-24, -28);
    g.bezierCurveTo(-22, -62, 26, -62, 28, -28);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.3)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(-20, -34);
    g.bezierCurveTo(-18, -56, 20, -58, 22, -36);
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.28)';
    g.beginPath();
    g.roundRect(-36, -18, 8, 42, 4);
    g.fill();
    g.fillStyle = 'rgba(20,50,35,.35)';
    g.beginPath();
    g.roundRect(14, -16, 16, 40, 6);
    g.fill();
    g.fillStyle = '#5aa9e6';
    const nivel = 36 * this.rAgua;
    g.beginPath();
    g.roundRect(16, 22 - nivel, 12, nivel, 4);
    g.fill();
    g.restore();
    g.font = '800 15px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillStyle = '#5a4a3a';
    g.fillText(`💧 Agua: ${Math.round(this.rAgua * 100)}%`, 16, H * 0.16);
    this.progreso = Math.min(1, this.rTrozos.reduce((a, v) => a + Math.min(1, v), 0) / n);
  }

  iniciar_ventanal() {
    const T = 26;
    const m = Math.min(this.w, this.h) * 0.06;
    this.vMarco = { x: m, y: this.h * 0.17, w: this.w - m * 2, h: this.h * 0.66 };
    const v = this.vMarco;
    this.vT = T;
    this.vCols = Math.ceil(v.w / T);
    this.vFilas = Math.ceil(v.h / T);
    this.vSucio = new Float32Array(this.vCols * this.vFilas);
    this.vEspuma = new Float32Array(this.vCols * this.vFilas);
    this.vDuro = new Uint8Array(this.vCols * this.vFilas);
    for (let i = 0; i < this.vSucio.length; i++) this.vSucio[i] = 0.55 + Math.random() * 0.45;
    this.vCacas = [];
    for (let k = 0; k < 3; k++) {
      const cx = v.x + v.w * (0.18 + Math.random() * 0.64);
      const cy = v.y + v.h * (0.15 + Math.random() * 0.7);
      this.vCacas.push({ x: cx, y: cy });
      for (let i = 0; i < this.vSucio.length; i++) {
        const x = v.x + (i % this.vCols + 0.5) * T;
        const y = v.y + (Math.floor(i / this.vCols) + 0.5) * T;
        if (Math.hypot(x - cx, (y - cy) * 1.2) < 34) { this.vSucio[i] = 3; this.vDuro[i] = 1; }
      }
    }
    this.vTotal = this.vSucio.reduce((a, b) => a + b, 0);
    this.vEdificios = Array.from({ length: 9 }, (_, i) => ({ x: i / 9, w: 0.08 + Math.random() * 0.06, h: 0.25 + Math.random() * 0.45 }));
    this.vMovido = 0;
    this.vPista = 0;
    this.emojiPuntero = '';
  }

  celdaVentanal(x, y) {
    const v = this.vMarco;
    const c = Math.floor((x - v.x) / this.vT);
    const f = Math.floor((y - v.y) / this.vT);
    if (c < 0 || f < 0 || c >= this.vCols || f >= this.vFilas) return -1;
    return f * this.vCols + c;
  }

  abajo_ventanal() {
    this.vMovido = 0;
  }

  mover_ventanal(p) {
    if (!this.pulsado || !this.anterior) return;
    const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
    this.vMovido += d;
    if (this.vMovido < 14) return;
    const pasos = Math.max(1, Math.ceil(d / 8));
    let algo = false;
    let seco = false;
    for (let s = 0; s <= pasos; s++) {
      const x = this.anterior.x + (p.x - this.anterior.x) * s / pasos;
      const y = this.anterior.y + (p.y - this.anterior.y) * s / pasos;
      for (let dx = -56; dx <= 56; dx += this.vT / 2) {
        for (const dy of [-8, 4]) {
          const i = this.celdaVentanal(x + dx, y + dy);
          if (i < 0 || this.vSucio[i] <= 0) continue;
          if (this.vEspuma[i] > 0) {
            this.vSucio[i] = Math.max(0, this.vSucio[i] - (this.vDuro[i] ? 0.12 : 0.5));
            if (this.vSucio[i] <= 0) this.vEspuma[i] = 0;
            algo = true;
          } else seco = true;
        }
      }
    }
    if (algo) {
      this.frotado = (this.frotado || 0) + d;
      if (this.frotado > 70) { this.frotado = 0; this.sonido.ruido(0.06, { volumen: 0.03, freq: 2600 + Math.random() * 700, q: 1.4 }); }
      if (Math.random() < 0.3) this.particulas.push({ x: p.x + (Math.random() - 0.5) * 100, y: p.y + 14, vx: 0, vy: 60, vida: 0.7, r: 3, color: 'rgba(150,200,230,.8)' });
    } else if (seco && this.vPista <= 0) {
      this.vPista = 1.6;
      this.flotar(p.x, p.y - 40, '¡Echa limpiacristales primero!', '#c0504d');
    }
  }

  arriba_ventanal(p) {
    if (this.vMovido >= 14) return;
    const v = this.vMarco;
    if (p.x < v.x || p.x > v.x + v.w || p.y < v.y || p.y > v.y + v.h) return;
    this.sonido.ruido(0.18, { volumen: 0.05, freq: 900, q: 0.6 });
    for (let i = 0; i < this.vSucio.length; i++) {
      if (this.vSucio[i] <= 0) continue;
      const x = v.x + (i % this.vCols + 0.5) * this.vT;
      const y = v.y + (Math.floor(i / this.vCols) + 0.5) * this.vT;
      if (Math.hypot(x - p.x, y - p.y) < 78) this.vEspuma[i] = 1;
    }
    for (let k = 0; k < 10; k++) this.particulas.push({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 220, vy: (Math.random() - 0.5) * 220, vida: 0.5, r: 4, color: 'rgba(160,215,245,.9)', sinGravedad: true });
  }

  paso_ventanal(dt) {
    const g = this.ctx;
    const v = this.vMarco;
    this.vPista -= dt;
    pared(g, this.w, this.h);
    const cielo = g.createLinearGradient(0, v.y, 0, v.y + v.h);
    cielo.addColorStop(0, '#8fc7ef');
    cielo.addColorStop(1, '#d7ecf7');
    g.fillStyle = cielo;
    g.fillRect(v.x, v.y, v.w, v.h);
    g.fillStyle = '#9fb3c4';
    for (const e of this.vEdificios) {
      g.fillRect(v.x + e.x * v.w, v.y + v.h * (1 - e.h), e.w * v.w, v.h * e.h);
    }
    g.fillStyle = 'rgba(255,255,255,.5)';
    for (const e of this.vEdificios) for (let k = 0; k < 4; k++) g.fillRect(v.x + (e.x + 0.015) * v.w, v.y + v.h * (1 - e.h + 0.05 + k * 0.07), e.w * v.w * 0.3, 6);
    const T = this.vT;
    let resto = 0;
    for (let i = 0; i < this.vSucio.length; i++) {
      const s = this.vSucio[i];
      if (s <= 0) continue;
      resto += s;
      const x = v.x + (i % this.vCols) * T;
      const y = v.y + Math.floor(i / this.vCols) * T;
      if (this.vDuro[i]) g.fillStyle = `rgba(245,245,235,${Math.min(0.95, 0.35 + s * 0.2)})`;
      else g.fillStyle = `rgba(120,105,80,${Math.min(0.75, s * 0.62)})`;
      g.fillRect(x, y, T + 0.5, T + 0.5);
    }
    for (let i = 0; i < this.vEspuma.length; i++) {
      if (!this.vEspuma[i]) continue;
      const x = v.x + (i % this.vCols + 0.5) * T;
      const y = v.y + (Math.floor(i / this.vCols) + 0.5) * T;
      g.fillStyle = 'rgba(255,255,255,.75)';
      g.beginPath();
      g.arc(x + Math.sin(i * 7.1) * 6, y + Math.cos(i * 3.3) * 6, 7 + (i % 3) * 2, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#f2efe9';
    g.lineWidth = 14;
    g.strokeRect(v.x - 7, v.y - 7, v.w + 14, v.h + 14);
    g.fillStyle = '#f2efe9';
    g.fillRect(v.x + v.w / 2 - 5, v.y, 10, v.h);
    g.fillStyle = '#d8cfc0';
    g.fillRect(v.x - 18, v.y + v.h + 7, v.w + 36, 16);
    this.progreso = resto <= 0.01 ? 1 : Math.min(0.99, 1 - resto / this.vTotal);
    if (this.puntero && !this.acabado) {
      const p = this.puntero;
      g.save();
      g.translate(p.x, p.y);
      g.fillStyle = '#2f6fb3';
      g.fillRect(-6, -2, 12, 54);
      g.fillStyle = '#3d3d3d';
      g.fillRect(-60, -12, 120, 12);
      g.fillStyle = '#1a1a1a';
      g.fillRect(-60, -2, 120, 4);
      g.restore();
    }
  }

  iniciar_polvo() {
    const capa = document.createElement('canvas');
    capa.width = this.w;
    capa.height = this.h;
    const c = capa.getContext('2d');
    const cx = this.w / 2;
    const cy = this.h * 0.52;
    const rx = this.w * 0.42;
    const ry = this.h * 0.3;
    for (let i = 0; i < 900; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.sqrt(Math.random());
      const x = cx + Math.cos(a) * rx * d;
      const y = cy + Math.sin(a) * ry * d;
      c.fillStyle = `rgba(${170 + Math.random() * 30},${162 + Math.random() * 30},${150 + Math.random() * 30},${0.5 + Math.random() * 0.5})`;
      c.beginPath();
      c.arc(x, y, 8 + Math.random() * 22, 0, Math.PI * 2);
      c.fill();
    }
    this.capaPolvo = capa;
    this.muestra = document.createElement('canvas');
    this.muestra.width = 96;
    this.muestra.height = 96;
    this.restos = [];
    this.tPista = 0;
    this.inicialPolvo = this.contarPolvo();
    this.tMuestra = 0;
  }

  contarPolvo() {
    const m = this.muestra.getContext('2d', { willReadFrequently: true });
    m.clearRect(0, 0, 96, 96);
    m.drawImage(this.capaPolvo, 0, 0, 96, 96);
    const datos = m.getImageData(0, 0, 96, 96).data;
    let n = 0;
    this.restos = [];
    for (let i = 3; i < datos.length; i += 4) {
      if (datos[i] > 18) {
        n++;
        const k = (i - 3) / 4;
        if (this.restos.length < 400) this.restos.push({ x: ((k % 96) + 0.5) * this.w / 96, y: (Math.floor(k / 96) + 0.5) * this.h / 96 });
      }
    }
    return n;
  }

  mover_polvo(p) {
    if (!this.pulsado) return;
    const c = this.capaPolvo.getContext('2d');
    c.globalCompositeOperation = 'destination-out';
    c.lineCap = 'round';
    c.lineWidth = 105;
    c.beginPath();
    c.moveTo(this.anterior.x, this.anterior.y);
    c.lineTo(p.x, p.y);
    c.stroke();
    c.globalCompositeOperation = 'source-over';
    if (Math.random() < 0.4) this.particulas.push({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 60, vy: -40, vida: 0.8, r: 3 + Math.random() * 4, color: 'rgba(190,180,168,.8)' });
  }

  abajo_polvo(p) {
    this.mover_polvo(p);
  }

  paso_polvo(dt) {
    suelo(this.ctx, this.w, this.h);
    this.ctx.drawImage(this.capaPolvo, 0, 0, this.w, this.h);
    this.tMuestra += dt;
    if (this.tMuestra > 0.25) {
      this.tMuestra = 0;
      const n = this.contarPolvo();
      const resto = n / Math.max(1, this.inicialPolvo);
      if (resto < 0.025 && n > 0 && !this.rematando) {
        this.rematando = true;
        this.restos.slice(0, 12).forEach((r, i) => setTimeout(() => this.chispa(r.x, r.y, '✨', 50), i * 40));
        this.sonido.tono && this.sonido.tono(1568, 0, 0.12, { tipo: 'sine', volumen: 0.05 });
        setTimeout(() => { const c = this.capaPolvo.getContext('2d'); c.clearRect(0, 0, this.w, this.h); this.rematando = false; }, 380);
      }
      this.progreso = n === 0 ? 1 : Math.min(0.99, 1 - resto);
    }
    this.tPista += dt;
    if (this.progreso > 0.9 && this.progreso < 1 && this.restos.length && this.tPista > 0.7) {
      this.tPista = 0;
      const r = this.restos[Math.floor(Math.random() * this.restos.length)];
      this.chispa(r.x, r.y, '✨', 40);
    }
  }

  iniciar_barro() {
    this.manchas = [];
    const n = 5;
    for (let i = 0; i < n; i++) {
      this.manchas.push({
        x: this.w * (0.2 + Math.random() * 0.6),
        y: this.h * (0.28 + Math.random() * 0.5),
        r: 45 + Math.random() * 35,
        sucio: 1,
        forma: Array.from({ length: 6 }, () => [Math.random() * 0.6 - 0.3, Math.random() * 0.6 - 0.3, 0.5 + Math.random() * 0.5])
      });
    }
  }

  mover_barro(p) {
    if (!this.pulsado) return;
    const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
    for (const m of this.manchas) {
      if (m.sucio <= 0) continue;
      if (Math.hypot(p.x - m.x, p.y - m.y) < m.r * 1.35) {
        m.sucio = Math.max(0, m.sucio - d / (m.r * 4.5));
        if (Math.random() < 0.5) this.particulas.push({ x: p.x + (Math.random() - 0.5) * 40, y: p.y + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 40, vy: -60, vida: 1, r: 4 + Math.random() * 7, color: 'rgba(220,240,255,.75)' });
        if (m.sucio === 0) {
          this.sonido.pop();
          for (let k = 0; k < 8; k++) this.chispa(m.x, m.y, '🫧', 160);
        }
      }
    }
  }

  paso_barro() {
    const ctx = this.ctx;
    suelo(ctx, this.w, this.h);
    for (const m of this.manchas) {
      if (m.sucio <= 0) continue;
      ctx.globalAlpha = m.sucio * 0.85;
      ctx.fillStyle = '#5e4128';
      for (const [dx, dy, s] of m.forma) {
        ctx.beginPath();
        ctx.arc(m.x + dx * m.r, m.y + dy * m.r, m.r * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (!this.rematando && this.manchas.every(m => m.sucio < 0.1) && this.manchas.some(m => m.sucio > 0)) this.rematar(this.manchas, 'sucio');
    const quedan = this.manchas.some(m => m.sucio > 0);
    this.progreso = quedan ? Math.min(0.99, 1 - this.manchas.reduce((s, m) => s + m.sucio, 0) / this.manchas.length) : 1;
  }

  iniciar_telarana() {
    const cx = this.w / 2;
    const cy = this.h * 0.48;
    const R = Math.min(this.w, this.h) * 0.4;
    const radios = 8;
    const anillos = [0.3, 0.55, 0.8, 1];
    const puntos = (k, a) => ({ x: cx + Math.cos(a * Math.PI * 2 / radios - Math.PI / 2) * R * k, y: cy + Math.sin(a * Math.PI * 2 / radios - Math.PI / 2) * R * k });
    this.hilos = [];
    for (let a = 0; a < radios; a++) this.hilos.push({ a: { x: cx, y: cy }, b: puntos(1.05, a), roto: false, caida: 0 });
    for (const k of anillos) {
      for (let a = 0; a < radios; a++) this.hilos.push({ a: puntos(k, a), b: puntos(k, a + 1), roto: false, caida: 0 });
    }
    this.arana = { x: cx, y: cy, huye: false };
  }

  mover_telarana(p) {
    if (!this.pulsado) return;
    for (const h of this.hilos) {
      if (h.roto) continue;
      if (cortan(this.anterior, p, h.a, h.b)) {
        h.roto = true;
        this.sonido.tic();
        if (Math.random() < 0.5) this.chispa((h.a.x + h.b.x) / 2, (h.a.y + h.b.y) / 2, '✨', 120);
      }
    }
  }

  paso_telarana(dt) {
    const ctx = this.ctx;
    pared(ctx, this.w, this.h);
    ctx.strokeStyle = 'rgba(255,255,255,.95)';
    ctx.lineWidth = 2.5;
    for (const h of this.hilos) {
      if (h.roto) {
        h.caida += dt;
        if (h.caida > 1) continue;
        ctx.globalAlpha = 1 - h.caida;
      }
      const dy = h.roto ? h.caida * h.caida * 400 : 0;
      ctx.beginPath();
      ctx.moveTo(h.a.x, h.a.y + dy);
      ctx.lineTo(h.b.x, h.b.y + dy);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    const rotos = this.hilos.filter(h => h.roto).length;
    this.progreso = rotos / this.hilos.length;
    const a = this.arana;
    if (this.progreso > 0.5) a.huye = true;
    if (a.huye) a.y += dt * 500;
    else {
      a.x += Math.sin(this.t * 3) * 0.6;
      a.y += Math.cos(this.t * 2) * 0.4;
    }
    if (a.y < this.h + 60) {
      ctx.font = '52px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🕷️', a.x, a.y);
    }
  }

  iniciar_bichos() {
    this.hormigas = [];
    this.muertas = 0;
    this.meta = 15;
    this.tAparecer = 0;
    this.nubes = [];
    this.emojiPuntero = '🧴';
  }

  abajo_bichos(p) {
    this.nubes.push({ x: p.x, y: p.y, t: 0 });
    this.sonido.pop();
    for (const h of this.hormigas) {
      if (!h.viva) continue;
      if (Math.hypot(h.x - p.x, h.y - p.y) < 70) {
        h.viva = false;
        h.t = 0;
        this.muertas++;
      }
    }
  }

  paso_bichos(dt) {
    const ctx = this.ctx;
    suelo(ctx, this.w, this.h);
    this.tAparecer -= dt;
    const vivas = this.hormigas.filter(h => h.viva).length;
    if (this.tAparecer <= 0 && vivas < 7 && this.muertas + vivas < this.meta) {
      this.tAparecer = 0.45;
      const lado = Math.random() < 0.5 ? -1 : 1;
      const y = this.h * (0.2 + Math.random() * 0.65);
      this.hormigas.push({ x: lado < 0 ? -20 : this.w + 20, y, vx: -lado * (70 + Math.random() * 70), fase: Math.random() * 6, viva: true, t: 0 });
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    ctx.shadowColor = 'rgba(255, 246, 220, .9)';
    ctx.shadowBlur = 8;
    for (const h of this.hormigas) {
      if (h.viva) {
        h.x += h.vx * dt;
        h.y += Math.sin(this.t * 8 + h.fase) * 40 * dt;
        if (h.x < -40 || h.x > this.w + 40) h.fuera = true;
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.scale(h.vx > 0 ? -1 : 1, 1);
        ctx.font = '40px serif';
        ctx.fillText('🐜', 0, 0);
        ctx.restore();
      } else {
        h.t += dt;
        ctx.globalAlpha = Math.max(0, 1 - h.t);
        ctx.font = '30px serif';
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(Math.PI);
        ctx.fillText('🐜', 0, 0);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
    }
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    this.hormigas = this.hormigas.filter(h => !h.fuera && (h.viva || h.t < 1));
    for (const n of this.nubes) {
      n.t += dt;
      ctx.globalAlpha = Math.max(0, 0.5 - n.t * 0.6);
      ctx.fillStyle = '#d8f2ea';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 30 + n.t * 90, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    this.nubes = this.nubes.filter(n => n.t < 0.9);
    const quedan = this.hormigas.some(h => h.viva);
    this.progreso = quedan ? Math.min(0.99, this.muertas / this.meta) : this.muertas / this.meta;
  }

  iniciar_caca() {
    this.fase = 0;
    this.bolsa = { x: this.w * 0.25, y: this.h * 0.8, llena: false, nudos: 0 };
    this.caca = { x: this.w / 2, y: this.h * 0.45 };
    this.basura = { x: this.w * 0.8, y: this.h * 0.78 };
    this.mantener = 0;
    this.emojiPuntero = '';
    this.agarrada = false;
  }

  instruccion(texto) {
    this.capa.querySelector('.mj-instruccion').textContent = texto;
  }

  abajo_caca(p) {
    this.agarrada = Math.hypot(p.x - this.bolsa.x, p.y - this.bolsa.y) < 80;
    this.inicioNudo = p.y;
  }

  mover_caca(p) {
    if (!this.pulsado) return;
    if (this.fase === 1) {
      if (this.inicioNudo - p.y > 90) {
        this.bolsa.nudos++;
        this.inicioNudo = p.y;
        this.sonido.pop();
        this.chispa(this.bolsa.x, this.bolsa.y - 40, '✨', 120);
        if (this.bolsa.nudos >= 2) {
          this.fase = 2;
          this.instruccion('Ahora arrástrala hasta la basura');
        }
      }
      if (p.y > this.inicioNudo) this.inicioNudo = p.y;
      return;
    }
    if (this.agarrada) {
      this.bolsa.x = p.x;
      this.bolsa.y = p.y;
    }
  }

  arriba_caca() {
    this.agarrada = false;
    this.mantener = 0;
  }

  paso_caca(dt) {
    const ctx = this.ctx;
    suelo(ctx, this.w, this.h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '86px serif';
    ctx.fillText('🗑️', this.basura.x, this.basura.y);

    if (this.fase === 0) {
      const encima = Math.hypot(this.bolsa.x - this.caca.x, this.bolsa.y - this.caca.y) < 60 && this.pulsado && this.agarrada;
      this.mantener = encima ? this.mantener + dt : Math.max(0, this.mantener - dt);
      ctx.font = '96px serif';
      ctx.save();
      ctx.translate(this.caca.x, this.caca.y);
      ctx.scale(1 + Math.sin(this.t * 6) * 0.04, 1 - Math.sin(this.t * 6) * 0.04);
      ctx.fillText('💩', 0, 0);
      ctx.restore();
      if (Math.random() < 0.05) this.particulas.push({ x: this.caca.x + (Math.random() - 0.5) * 60, y: this.caca.y - 50, vx: (Math.random() - 0.5) * 30, vy: -60, vida: 1, emoji: '〰️' });
      if (this.mantener > 0) {
        ctx.strokeStyle = '#6cc08a';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(this.caca.x, this.caca.y, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, this.mantener / 1));
        ctx.stroke();
      }
      if (this.mantener >= 1) {
        this.fase = 1;
        this.bolsa.llena = true;
        this.sonido.pop();
        this.instruccion('Ata la bolsa: desliza hacia arriba dos veces');
      }
    }

    const b = this.bolsa;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.fillStyle = '#6cc08a';
    ctx.beginPath();
    ctx.ellipse(0, 0, b.llena ? 46 : 40, b.llena ? 52 : 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4e9d6b';
    if (b.nudos >= 1) {
      ctx.beginPath();
      ctx.ellipse(-12, -56, 10, 16, -0.4, 0, Math.PI * 2);
      ctx.ellipse(12, -56, 10, 16, 0.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-30, -52, 60, 10);
    }
    if (b.nudos >= 2) {
      ctx.beginPath();
      ctx.arc(0, -48, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (this.fase === 2 && Math.hypot(b.x - this.basura.x, b.y - this.basura.y) < 70) {
      this.fase = 3;
      b.x = -999;
      for (let k = 0; k < 10; k++) this.chispa(this.basura.x, this.basura.y - 40, '✨', 160);
    }
    this.progreso = this.fase === 0 ? this.mantener / 3 : this.fase === 1 ? 0.33 + b.nudos * 0.16 : this.fase === 2 ? 0.7 : 1;
  }

  // ——— arreglos ———

  iniciar_cucas() {
    this.meta = 9;
    this.muertas = 0;
    this.nubes = [];
    this.emojiPuntero = '🧴';
    this.cucas = Array.from({ length: this.meta }, () => ({
      x: this.w * (0.15 + Math.random() * 0.7), y: this.h * (0.25 + Math.random() * 0.6),
      a: Math.random() * Math.PI * 2, viva: true, t: 0, pausa: Math.random() * 2
    }));
  }

  abajo_cucas(p) {
    this.nubes.push({ x: p.x, y: p.y, t: 0 });
    this.sonido.ruido(0.18, { volumen: 0.06, freq: 3000, q: 0.5 });
    let n = 0;
    for (const c of this.cucas) {
      if (!c.viva || Math.hypot(c.x - p.x, c.y - p.y) > 62) continue;
      c.viva = false;
      c.t = 0;
      n++;
      this.muertas++;
    }
    if (n) {
      this.sonido.pop();
      if (n > 1) this.flotar(p.x, p.y - 40, n > 2 ? '¡Triple!' : '¡Doble!', '#d69a00');
    }
  }

  paso_cucas(dt) {
    const ctx = this.ctx;
    suelo(ctx, this.w, this.h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const c of this.cucas) {
      if (c.viva) {
        let v = 150;
        if (this.puntero) {
          const dx = c.x - this.puntero.x, dy = c.y - this.puntero.y;
          const d = Math.hypot(dx, dy);
          if (d < 150) {
            const huir = Math.atan2(dy, dx);
            let diff = huir - c.a;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            c.a += diff * Math.min(1, dt * 6);
            v = 260;
          }
        }
        c.pausa -= dt;
        if (c.pausa < 0) {
          if (c.pausa < -1.6) c.pausa = 0.4 + Math.random() * 1.8;
          v = v === 260 ? 260 : 0;
        }
        c.a += (Math.random() - 0.5) * 7 * dt;
        c.x += Math.cos(c.a) * v * dt;
        c.y += Math.sin(c.a) * v * dt;
        const m = 30;
        if (c.x < m) { c.x = m; c.a = Math.PI - c.a; }
        if (c.x > this.w - m) { c.x = this.w - m; c.a = Math.PI - c.a; }
        if (c.y < this.h * 0.16) { c.y = this.h * 0.16; c.a = -c.a; }
        if (c.y > this.h - m) { c.y = this.h - m; c.a = -c.a; }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.a + Math.PI / 2);
        ctx.font = '42px serif';
        ctx.fillStyle = '#000';
        ctx.fillText('🪳', 0, 0);
        ctx.restore();
      } else {
        c.t += dt;
        ctx.globalAlpha = Math.max(0, 1 - c.t);
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(Math.PI);
        ctx.font = '34px serif';
        ctx.fillText('🪳', 0, 0);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
    }
    for (const n of this.nubes) {
      n.t += dt;
      ctx.globalAlpha = Math.max(0, 0.5 - n.t * 0.6);
      ctx.fillStyle = '#d8f2ea';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 30 + n.t * 90, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    this.nubes = this.nubes.filter(n => n.t < 0.9);
    this.progreso = this.muertas >= this.meta ? 1 : Math.min(0.99, this.muertas / this.meta);
  }

  iniciar_mancha() {
    this.celdas = [];
    const cx = this.w / 2, cy = this.h * 0.55;
    const R = Math.min(this.w, this.h) * 0.3;
    const lobulos = Array.from({ length: 6 }, () => [Math.random() * Math.PI * 2, 0.55 + Math.random() * 0.45]);
    for (let x = cx - R * 1.3; x < cx + R * 1.3; x += 20) {
      for (let y = cy - R * 1.3; y < cy + R * 1.3; y += 20) {
        const a = Math.atan2(y - cy, x - cx);
        let lim = R * 0.42;
        for (const [la, k] of lobulos) lim += Math.pow(Math.max(0, Math.cos(a - la)), 3) * R * 0.75 * k;
        if (Math.hypot(x - cx, y - cy) < lim) this.celdas.push({ x: x + (Math.random() - 0.5) * 8, y: y + (Math.random() - 0.5) * 8, v: 1 });
      }
    }
    this.espumas = [];
    this.avisoEspuma = 0;
  }

  abajo_mancha(p) {
    this.espumas.push({ x: p.x, y: p.y, r: 62, vida: 1, t: 0 });
    this.sonido.ruido(0.15, { volumen: 0.05, freq: 2600, q: 0.6 });
  }

  mover_mancha(p) {
    if (!this.pulsado) return;
    const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
    const espuma = this.espumas.find(e => e.vida > 0 && Math.hypot(e.x - p.x, e.y - p.y) < e.r + 10);
    if (espuma) espuma.vida = Math.max(0, espuma.vida - d / 2600);
    const fuerza = espuma ? d / 65 : d / 600;
    let toca = false;
    for (const c of this.celdas) {
      if (c.v <= 0) continue;
      const dist = Math.hypot(c.x - p.x, c.y - p.y);
      if (dist > 64) continue;
      const antes = c.v;
      c.v = Math.max(0, c.v - fuerza * (dist < 40 ? 1 : 0.55));
      if (antes > 0 && c.v === 0 && Math.random() < 0.25) this.chispa(c.x, c.y, '✨', 30);
      toca = true;
    }
    if (toca && !espuma && this.t - this.avisoEspuma > 2.5) {
      this.avisoEspuma = this.t;
      this.flotar(p.x, p.y - 50, '¡Echa limpiador! 🧴', '#d9534f');
    }
    if (toca && espuma && Math.random() < 0.5) this.particulas.push({ x: p.x + (Math.random() - 0.5) * 40, y: p.y + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 40, vy: -60, vida: 1, r: 4 + Math.random() * 7, color: 'rgba(220,240,255,.75)' });
  }

  paso_mancha(dt) {
    const ctx = this.ctx;
    suelo(ctx, this.w, this.h);
    ctx.fillStyle = '#3f2b19';
    for (const c of this.celdas) {
      if (c.v <= 0) continue;
      ctx.globalAlpha = c.v * 0.85;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const e of this.espumas) {
      e.t += dt;
      if (e.vida <= 0) continue;
      ctx.globalAlpha = Math.min(1, e.t * 5) * Math.min(1, e.vida * 1.5) * 0.9;
      ctx.fillStyle = '#fff';
      for (let k = 0; k < 11; k++) {
        const a = k * 2.4 + e.x;
        const d = (k % 3) * 0.3 + 0.1;
        ctx.beginPath();
        ctx.arc(e.x + Math.cos(a) * e.r * d, e.y + Math.sin(a) * e.r * d, e.r * (0.18 + (k % 4) * 0.07), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    this.espumas = this.espumas.filter(e => e.vida > 0);
    const total = this.celdas.length;
    const resto = this.celdas.reduce((s, c) => s + c.v, 0) / total;
    const peor = this.celdas.reduce((m, c) => Math.max(m, c.v), 0);
    if (peor < 0.18 && !this.rematando) this.rematar(this.celdas, 'v');
    this.progreso = peor <= 0 ? 1 : Math.min(0.99, 1 - resto);
  }

  rematar(lista, campo) {
    this.rematando = true;
    this.sonido.tono && this.sonido.tono(1568, 0, 0.12, { tipo: 'sine', volumen: 0.05 });
    this.sonido.tono && this.sonido.tono(2093, 0.1, 0.18, { tipo: 'sine', volumen: 0.05 });
    const quedan = lista.filter(c => c[campo] > 0);
    quedan.slice(0, 14).forEach((c, i) => setTimeout(() => this.chispa(c.x, c.y, '✨', 60), i * 40));
    const t0 = performance.now();
    const ini = quedan.map(c => c[campo]);
    const paso = () => {
      const k = Math.min(1, (performance.now() - t0) / 450);
      quedan.forEach((c, i) => { c[campo] = ini[i] * (1 - k); });
      if (k < 1 && this.resolver) requestAnimationFrame(paso);
      else this.rematando = false;
    };
    requestAnimationFrame(paso);
  }

  iniciar_clavos() {
    this.emojiPuntero = '🔨';
    const y = this.h * 0.55;
    this.tabla = { x0: this.w * 0.08, x1: this.w * 0.92, y };
    const n = 4;
    this.clavos = Array.from({ length: n }, (_, i) => ({ x: this.tabla.x0 + (this.tabla.x1 - this.tabla.x0) * (i + 0.5) / n, alto: 1, doblado: 0 }));
    this.mano = { i: 1, t: 0 };
    this.golpe = 0;
    this.ays = 0;
  }

  abajo_clavos(p) {
    this.golpe = 0.15;
    const ang = 0.14 * (1 - this.progreso);
    const mano = this.clavos[this.mano.i];
    if (mano && mano.alto > 0 && Math.hypot(p.x - (mano.x + 40), p.y - this.alturaTabla(mano.x, ang) - 4) < 34) {
      this.ays++;
      this.sonido.error();
      this.flotar(p.x, p.y - 50, '¡Ay, mi dedo! 🤕', '#d9534f');
      this.capa.classList.remove('j3-tiembla');
      void this.capa.offsetWidth;
      this.capa.classList.add('j3-tiembla');
      this.mano.t = 0;
      return;
    }
    let mejor = null, dist = 58;
    for (const c of this.clavos) {
      if (c.alto <= 0) continue;
      const cy = this.alturaTabla(c.x, ang) - c.alto * LARGO;
      const d = Math.hypot(p.x - c.x, p.y - cy);
      if (d < dist) { dist = d; mejor = c; }
    }
    if (!mejor) {
      this.sonido.tono(160, 0, 0.08, { tipo: 'square', volumen: 0.04 });
      return;
    }
    const preciso = dist < 22;
    mejor.alto = Math.max(0, mejor.alto - (preciso ? 0.5 : 0.25));
    this.sonido.tono(preciso ? 420 : 300, 0, 0.09, { tipo: 'square', volumen: 0.08, hasta: 120 });
    for (let k = 0; k < (preciso ? 6 : 3); k++) this.chispa(mejor.x, this.alturaTabla(mejor.x, ang) - 10, preciso ? '✨' : '💥', 140);
    if (mejor.alto === 0) {
      this.flotar(mejor.x, this.alturaTabla(mejor.x, ang) - 60, preciso ? '¡Clavado!' : '¡Hecho!', '#3a8f5a');
      const quedan = this.clavos.map((c, i) => [c, i]).filter(([c]) => c.alto > 0);
      if (quedan.length) this.mano.i = quedan[Math.floor(Math.random() * quedan.length)][1];
    }
  }

  alturaTabla(x, ang) {
    return this.tabla.y - (x - this.tabla.x0) * Math.tan(ang);
  }

  paso_clavos(dt) {
    const ctx = this.ctx;
    suelo(ctx, this.w, this.h);
    const ang = 0.14 * (1 - this.progreso);
    const { x0, x1 } = this.tabla;
    ctx.save();
    ctx.translate(x0, this.tabla.y);
    ctx.rotate(-ang);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillRect(0, 26, x1 - x0, 22);
    ctx.fillStyle = '#a77b52';
    ctx.fillRect(0, -30, x1 - x0, 60);
    ctx.fillStyle = 'rgba(0,0,0,.12)';
    for (let k = 0; k < 5; k++) ctx.fillRect(0, -20 + k * 11, x1 - x0, 2);
    ctx.restore();
    this.mano.t += dt;
    for (let i = 0; i < this.clavos.length; i++) {
      const c = this.clavos[i];
      const by = this.alturaTabla(c.x, ang);
      ctx.fillStyle = '#9aa0a6';
      ctx.fillRect(c.x - 4, by - c.alto * LARGO, 8, c.alto * LARGO);
      ctx.fillStyle = '#6d737a';
      ctx.beginPath();
      ctx.ellipse(c.x, by - c.alto * LARGO, 17, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      if (c.alto > 0) {
        ctx.globalAlpha = 0.35 + Math.sin(this.t * 6 + i) * 0.2;
        ctx.strokeStyle = '#ffd54f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(c.x, by - c.alto * LARGO, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (i === this.mano.i && c.alto > 0) {
        ctx.font = '58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#000';
        ctx.fillText('🤚', c.x + 40, by - 4 + Math.sin(this.mano.t * 3) * 2);
      }
    }
    if (this.golpe > 0) this.golpe -= dt;
    const hecho = this.clavos.reduce((s, c) => s + (1 - c.alto), 0) / this.clavos.length;
    this.progreso = this.clavos.every(c => c.alto <= 0) ? 1 : Math.min(0.99, hecho);
  }

  iniciar_cristal() {
    this.fase = 0;
    const fw = Math.min(this.w * 0.7, 340), fh = Math.min(this.h * 0.38, 300);
    this.marco = { x: this.w / 2 - fw / 2, y: this.h * 0.2, w: fw, h: fh };
    const m = this.marco;
    this.cintas = [[m.x + 10, m.y + 10], [m.x + m.w - 10, m.y + 10], [m.x + 10, m.y + m.h - 10], [m.x + m.w - 10, m.y + m.h - 10]].map(([x, y]) => ({ x, y, quitada: false, t: 0 }));
    this.carton = { caida: 0 };
    this.vidrio = { x: this.w / 2, y: this.h * 0.82, cogido: false, puesto: false };
    this.huellas = [];
  }

  abajo_cristal(p) {
    if (this.fase === 0) {
      for (const c of this.cintas) {
        if (c.quitada || Math.hypot(p.x - c.x, p.y - c.y) > 50) continue;
        c.quitada = true;
        this.sonido.ruido(0.2, { volumen: 0.08, freq: 1200, q: 0.4 });
        this.chispa(c.x, c.y, '📦', 200);
        if (this.cintas.every(x => x.quitada)) { this.fase = 1; this.carton.caida = 0.001; this.sonido.colocar(); }
        return;
      }
    } else if (this.fase === 2) {
      const v = this.vidrio;
      if (Math.abs(p.x - v.x) < this.marco.w / 2 && Math.abs(p.y - v.y) < this.marco.h / 2 + 20) {
        v.cogido = true;
        v.dx = v.x - p.x;
        v.dy = v.y - p.y;
      }
    }
  }

  mover_cristal(p) {
    const v = this.vidrio;
    if (this.fase === 2 && v.cogido) {
      v.x = p.x + v.dx;
      v.y = p.y + v.dy;
    } else if (this.fase === 3 && this.pulsado) {
      const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
      for (const h of this.huellas) {
        if (h.v <= 0 || Math.hypot(p.x - h.x, p.y - h.y) > h.r + 16) continue;
        h.v = Math.max(0, h.v - d / 420);
        if (h.v === 0) { this.sonido.pop(); this.chispa(h.x, h.y, '✨', 120); }
      }
    }
  }

  arriba_cristal() {
    const v = this.vidrio;
    if (this.fase !== 2 || !v.cogido) return;
    v.cogido = false;
    const cx = this.marco.x + this.marco.w / 2, cy = this.marco.y + this.marco.h / 2;
    if (Math.hypot(v.x - cx, v.y - cy) < 42) {
      v.x = cx;
      v.y = cy;
      v.puesto = true;
      this.fase = 3;
      this.sonido.arreglo();
      this.flotar(cx, cy - this.marco.h / 2 - 20, '¡Encaja!', '#3a8f5a');
      this.instruccion('Ahora frota las huellas para que brille');
      const m = this.marco;
      this.huellas = Array.from({ length: 5 }, () => ({ x: m.x + 30 + Math.random() * (m.w - 60), y: m.y + 30 + Math.random() * (m.h - 60), r: 22 + Math.random() * 12, v: 1 }));
    } else {
      this.sonido.error();
      this.flotar(v.x, v.y - 60, 'Más centrado…', '#d9534f');
    }
  }

  paso_cristal(dt) {
    const ctx = this.ctx;
    pared(ctx, this.w, this.h);
    const m = this.marco;
    const cielo = ctx.createLinearGradient(0, m.y, 0, m.y + m.h);
    cielo.addColorStop(0, '#8fd0f5');
    cielo.addColorStop(1, '#d4effc');
    ctx.fillStyle = cielo;
    ctx.fillRect(m.x, m.y, m.w, m.h);
    ctx.font = '40px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    ctx.fillText('☁️', m.x + m.w * 0.3 + Math.sin(this.t * 0.4) * 10, m.y + m.h * 0.3);
    if (this.fase === 1) {
      this.carton.caida += dt;
      if (this.carton.caida > 0.7) {
        this.fase = 2;
        this.instruccion('Arrastra el cristal nuevo hasta el marco');
      }
    }
    if (this.fase <= 1) {
      const k = this.carton.caida;
      ctx.save();
      ctx.translate(m.x + m.w / 2, m.y + m.h / 2 + k * k * 900);
      ctx.rotate(k * 0.8);
      ctx.fillStyle = '#b88a5a';
      ctx.fillRect(-m.w / 2 + 4, -m.h / 2 + 4, m.w - 8, m.h - 8);
      ctx.strokeStyle = 'rgba(0,0,0,.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-m.w / 2 + 20, -10);
      ctx.lineTo(m.w / 2 - 30, 20);
      ctx.stroke();
      ctx.restore();
      for (const c of this.cintas) {
        if (c.quitada) continue;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = 'rgba(230,220,180,.95)';
        ctx.fillRect(-34, -11, 68, 22);
        ctx.restore();
        ctx.globalAlpha = 0.4 + Math.sin(this.t * 6) * 0.25;
        ctx.strokeStyle = '#ffd54f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    ctx.strokeStyle = '#f5f5f5';
    ctx.lineWidth = 14;
    ctx.strokeRect(m.x, m.y, m.w, m.h);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(m.x + m.w / 2, m.y);
    ctx.lineTo(m.x + m.w / 2, m.y + m.h);
    ctx.stroke();
    if (this.fase >= 2) {
      const v = this.vidrio;
      if (!v.puesto) {
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = 'rgba(76,175,80,.8)';
        ctx.lineWidth = 3;
        ctx.strokeRect(m.x + 6, m.y + 6, m.w - 12, m.h - 12);
        ctx.setLineDash([]);
      }
      ctx.fillStyle = 'rgba(200,235,255,.45)';
      ctx.fillRect(v.x - m.w / 2 + 6, v.y - m.h / 2 + 6, m.w - 12, m.h - 12);
      ctx.strokeStyle = 'rgba(255,255,255,.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(v.x - m.w / 2 + 30, v.y - m.h / 2 + 50);
      ctx.lineTo(v.x - m.w / 2 + 70, v.y - m.h / 2 + 15);
      ctx.stroke();
      for (const h of this.huellas) {
        if (h.v <= 0) continue;
        ctx.globalAlpha = h.v * 0.55;
        ctx.fillStyle = '#8c8c8c';
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.ellipse(h.x + (k - 1.5) * h.r * 0.45, h.y - Math.abs(k - 1.5) * 6, h.r * 0.22, h.r * 0.34, (k - 1.5) * 0.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.ellipse(h.x, h.y + h.r * 0.5, h.r * 0.55, h.r * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    this.emojiPuntero = this.fase === 3 ? '🧽' : this.fase === 2 ? '✋' : '👆';
    const brillo = this.huellas.length ? 1 - this.huellas.reduce((s, h) => s + h.v, 0) / this.huellas.length : 0;
    const p = this.fase === 0 ? this.cintas.filter(c => c.quitada).length / 4 * 0.3 : this.fase <= 2 ? 0.35 : 0.5 + brillo * 0.5;
    this.progreso = this.fase === 3 && this.huellas.every(h => h.v <= 0) ? 1 : Math.min(0.99, p);
  }

  iniciar_masilla() {
    this.emojiPuntero = '🖌️';
    this.puntos = [];
    this.grietas = [];
    for (let g = 0; g < 3; g++) {
      let x = this.w * (0.2 + g * 0.3) + (Math.random() - 0.5) * 40;
      let y = this.h * (0.25 + Math.random() * 0.1);
      let a = Math.PI / 2 + (Math.random() - 0.5) * 0.8;
      const linea = [{ x, y }];
      for (let k = 0; k < 9; k++) {
        a += (Math.random() - 0.5) * 1.1;
        a = Math.max(0.5, Math.min(Math.PI - 0.5, a));
        x += Math.cos(a) * this.h * 0.05;
        y += Math.sin(a) * this.h * 0.05;
        x = Math.max(30, Math.min(this.w - 30, x));
        linea.push({ x, y });
      }
      this.grietas.push(linea);
      for (let k = 0; k < linea.length - 1; k++) {
        const A = linea[k], B = linea[k + 1];
        const n = Math.ceil(Math.hypot(B.x - A.x, B.y - A.y) / 7);
        for (let i = 0; i < n; i++) this.puntos.push({ x: A.x + (B.x - A.x) * i / n, y: A.y + (B.y - A.y) * i / n, ok: false, g });
      }
    }
    this.completas = new Set();
  }

  mover_masilla(p) {
    if (!this.pulsado) return;
    const a = this.anterior;
    const pasos = Math.max(1, Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / 8));
    let nuevos = 0;
    for (let s = 0; s <= pasos; s++) {
      const x = a.x + (p.x - a.x) * s / pasos, y = a.y + (p.y - a.y) * s / pasos;
      for (const q of this.puntos) {
        if (!q.ok && Math.hypot(q.x - x, q.y - y) < 24) { q.ok = true; nuevos++; }
      }
    }
    if (nuevos && Math.random() < 0.4) this.particulas.push({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 50, vy: -30, vida: 0.7, r: 3 + Math.random() * 3, color: 'rgba(240,236,228,.9)' });
    for (let g = 0; g < this.grietas.length; g++) {
      if (this.completas.has(g)) continue;
      const suyos = this.puntos.filter(q => q.g === g);
      if (suyos.filter(q => q.ok).length / suyos.length > 0.94) {
        this.completas.add(g);
        suyos.forEach(q => { q.ok = true; });
        this.sonido.pop();
        const fin = this.grietas[g][this.grietas[g].length - 1];
        this.flotar(fin.x, fin.y - 30, '¡Tapada!', '#3a8f5a');
      }
    }
  }

  paso_masilla() {
    const ctx = this.ctx;
    pared(ctx, this.w, this.h);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const linea of this.grietas) {
      ctx.strokeStyle = '#3d3326';
      ctx.lineWidth = 4;
      ctx.beginPath();
      linea.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
      ctx.stroke();
      ctx.strokeStyle = 'rgba(61,51,38,.5)';
      ctx.lineWidth = 1.5;
      for (let i = 1; i < linea.length - 1; i += 2) {
        ctx.beginPath();
        ctx.moveTo(linea[i].x, linea[i].y);
        ctx.lineTo(linea[i].x + (i % 4 ? 14 : -14), linea[i].y + 10);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#eeeae1';
    for (const q of this.puntos) {
      if (!q.ok) continue;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    const hechos = this.puntos.filter(q => q.ok).length / this.puntos.length;
    this.progreso = this.completas.size >= this.grietas.length ? 1 : Math.min(0.99, hechos);
  }

  iniciar_antihumedad() {
    this.manchasH = [];
    this.pendientes = [2.5, 5.5];
    this.totalH = 5 + this.pendientes.length;
    this.quitadas = 0;
    this.niebla = [];
    for (let i = 0; i < 5; i++) this.nuevaHumedad();
  }

  nuevaHumedad() {
    const r = 40 + Math.random() * 25;
    this.manchasH.push({ x: this.w * (0.15 + Math.random() * 0.7), y: this.h * (0.25 + Math.random() * 0.6), r, r0: r, max: r * 1.3, forma: Array.from({ length: 6 }, () => [Math.random() - 0.5, Math.random() - 0.5, 0.4 + Math.random() * 0.5]) });
  }

  paso_antihumedad(dt) {
    const ctx = this.ctx;
    pared(ctx, this.w, this.h);
    if (this.pendientes.length && this.t > this.pendientes[0]) {
      this.pendientes.shift();
      this.nuevaHumedad();
      const m = this.manchasH[this.manchasH.length - 1];
      this.flotar(m.x, m.y - m.r - 20, '¡Ha salido otra!', '#d9534f');
      this.sonido.tono(300, 0, 0.2, { tipo: 'sine', volumen: 0.06, hasta: 200 });
    }
    const p = this.puntero;
    if (this.pulsado && p) {
      for (let k = 0; k < 3; k++) this.niebla.push({ x: p.x + (Math.random() - 0.5) * 30, y: p.y + (Math.random() - 0.5) * 30, r: 10 + Math.random() * 16, t: 0 });
      if (Math.random() < 0.25) this.sonido.ruido(0.08, { volumen: 0.025, freq: 3200, q: 0.5 });
    }
    for (const m of this.manchasH) {
      const rociada = this.pulsado && p && Math.hypot(p.x - m.x, p.y - m.y) < m.r + 40;
      if (rociada) m.r -= 55 * dt;
      else m.r = Math.min(m.max, m.r + 6 * dt);
      if (m.r < 10) {
        m.fuera = true;
        this.quitadas++;
        this.sonido.pop();
        for (let k = 0; k < 8; k++) this.chispa(m.x, m.y, '✨', 150);
        continue;
      }
      ctx.fillStyle = 'rgba(96,110,70,.55)';
      for (const [dx, dy, k] of m.forma) {
        ctx.beginPath();
        ctx.arc(m.x + dx * m.r, m.y + dy * m.r, m.r * k, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(60,70,40,.4)';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    this.manchasH = this.manchasH.filter(m => !m.fuera);
    for (const n of this.niebla) {
      n.t += dt;
      ctx.globalAlpha = Math.max(0, 0.35 - n.t * 0.5);
      ctx.fillStyle = '#e6f7ff';
      ctx.beginPath();
      ctx.arc(n.x, n.y - n.t * 20, n.r + n.t * 30, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    this.niebla = this.niebla.filter(n => n.t < 0.7);
    const parcial = this.manchasH.reduce((s, m) => s + Math.max(0, 1 - m.r / m.r0) * 0.5, 0);
    const acabado = !this.manchasH.length && !this.pendientes.length;
    this.progreso = acabado ? 1 : Math.min(0.99, (this.quitadas + parcial) / this.totalH);
  }

  iniciar_peces() {
    this.emojiPuntero = '🫙';
    const n = Math.max(2, Math.min(6, (this.datos && this.datos.peces) || 3));
    const colores = ['#ff8a3c', '#ffd23c', '#6ec6ff', '#ff6fa8', '#9be36b', '#c59bff'];
    this.pzPeces = Array.from({ length: n }, (_, i) => ({
      x: this.w * (0.2 + Math.random() * 0.6), y: this.h * (0.4 + Math.random() * 0.35),
      vx: (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 30), vy: 0,
      color: colores[i % colores.length], hambre: 3, max: 3, tam: 20 + Math.random() * 8, fase: Math.random() * 6, comido: 0
    }));
    this.pzEscamas = [];
    this.pzPerdidas = 0;
    this.pzEspera = 0;
    this.pzBurbujas = Array.from({ length: 14 }, () => ({ x: Math.random() * this.w, y: Math.random() * this.h, v: 20 + Math.random() * 30 }));
  }

  abajo_peces(p) {
    if (this.pzEspera > 0) return;
    this.pzEspera = 0.22;
    for (let k = 0; k < 3; k++) this.pzEscamas.push({ x: p.x + (Math.random() - 0.5) * 34, y: Math.max(this.h * 0.2, Math.min(p.y, this.h * 0.4)) + Math.random() * 10, vy: 34 + Math.random() * 14, fase: Math.random() * 6, vida: 1, color: ['#e3803c', '#d9a640', '#c7543a'][k] });
    this.sonido.tono(880 + Math.random() * 200, 0, 0.05, { tipo: 'sine', volumen: 0.03 });
  }

  paso_peces(dt) {
    const g = this.ctx;
    const W = this.w;
    const H = this.h;
    this.pzEspera -= dt;
    const turbio = Math.min(0.35, this.pzPerdidas * 0.02);
    const fondo = g.createLinearGradient(0, H * 0.15, 0, H);
    fondo.addColorStop(0, '#8fd6f2');
    fondo.addColorStop(1, '#2f7fb5');
    g.fillStyle = '#cfe9f3';
    g.fillRect(0, 0, W, H);
    g.fillStyle = fondo;
    g.fillRect(0, H * 0.15, W, H * 0.85);
    g.fillStyle = 'rgba(255,255,255,.55)';
    g.fillRect(0, H * 0.15, W, 4);
    g.fillStyle = '#e8d29a';
    g.beginPath();
    g.moveTo(0, H * 0.9);
    for (let x = 0; x <= W; x += 30) g.lineTo(x, H * 0.885 + Math.sin(x * 0.05) * 6);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.fill();
    g.strokeStyle = '#3e9b5a';
    g.lineWidth = 7;
    g.lineCap = 'round';
    for (const bx of [0.12, 0.2, 0.82, 0.9]) {
      g.beginPath();
      g.moveTo(W * bx, H * 0.9);
      g.quadraticCurveTo(W * bx + Math.sin(this.t * 1.5 + bx * 9) * 18, H * 0.8, W * bx + Math.sin(this.t * 1.2 + bx * 5) * 12, H * 0.68);
      g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,.5)';
    for (const b of this.pzBurbujas) {
      b.y -= b.v * dt;
      if (b.y < H * 0.16) { b.y = H * 0.9; b.x = Math.random() * W; }
      g.beginPath();
      g.arc(b.x + Math.sin(this.t * 2 + b.x) * 4, b.y, 3, 0, Math.PI * 2);
      g.fill();
    }
    for (const e of this.pzEscamas) {
      e.y += e.vy * dt;
      e.fase += dt * 3;
      if (e.y >= H * 0.88) {
        e.y = H * 0.88;
        if (!e.suelo) { e.suelo = true; this.pzPerdidas++; if (this.pzPerdidas === 10) this.flotar(W / 2, H * 0.3, '¡No echéis tanta!', '#c0392b'); }
        e.vida -= dt * 0.25;
      }
      g.globalAlpha = Math.max(0, e.vida);
      g.fillStyle = e.color;
      g.save();
      g.translate(e.x + Math.sin(e.fase) * 5, e.y);
      g.rotate(e.fase);
      g.fillRect(-4, -3, 8, 6);
      g.restore();
      g.globalAlpha = 1;
    }
    this.pzEscamas = this.pzEscamas.filter(e => e.vida > 0);
    let comidos = 0;
    let total = 0;
    for (const f of this.pzPeces) {
      total += f.max;
      comidos += f.max - f.hambre;
      const libres = this.pzEscamas.filter(e => !e.suelo);
      let obj = null;
      if (f.hambre > 0 && libres.length) {
        let dm = Infinity;
        for (const e of libres) { const d = Math.hypot(e.x - f.x, e.y - f.y); if (d < dm) { dm = d; obj = e; } }
      }
      if (obj) {
        const dx = obj.x - f.x;
        const dy = obj.y - f.y;
        const d = Math.hypot(dx, dy) || 1;
        const vel = 150;
        f.vx += (dx / d * vel - f.vx) * Math.min(1, dt * 3);
        f.vy += (dy / d * vel - f.vy) * Math.min(1, dt * 3);
        if (d < f.tam * 0.8) {
          obj.vida = 0;
          obj.suelo = true;
          f.hambre--;
          f.comido = 0.35;
          this.sonido.pop();
          this.chispa(f.x, f.y, '🫧', 90);
          if (f.hambre === 0) this.flotar(f.x, f.y - 30, '¡Lleno!', '#2f8a4f');
        }
      } else {
        const objetivoV = f.hambre > 0 ? 70 : 35;
        if (Math.abs(f.vx) < 10) f.vx = (Math.random() < 0.5 ? -1 : 1) * objetivoV;
        f.vx += (Math.sign(f.vx) * objetivoV - f.vx) * Math.min(1, dt);
        f.vy += (Math.sin(this.t * 0.8 + f.fase) * 20 - f.vy) * Math.min(1, dt * 2);
      }
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.x < 30) { f.x = 30; f.vx = Math.abs(f.vx); }
      if (f.x > W - 30) { f.x = W - 30; f.vx = -Math.abs(f.vx); }
      f.y = Math.max(H * 0.22, Math.min(H * 0.84, f.y));
      f.comido = Math.max(0, f.comido - dt);
      const dir = f.vx >= 0 ? 1 : -1;
      const t = f.tam * (1 + f.comido * 0.6);
      g.save();
      g.translate(f.x, f.y);
      g.scale(dir, 1);
      g.fillStyle = f.color;
      g.beginPath();
      g.ellipse(0, 0, t, t * 0.62, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      const cola = Math.sin(this.t * 10 + f.fase) * 5;
      g.moveTo(-t * 0.8, 0);
      g.lineTo(-t * 1.5, -t * 0.55 + cola);
      g.lineTo(-t * 1.5, t * 0.55 + cola);
      g.closePath();
      g.fill();
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(t * 0.45, -t * 0.15, t * 0.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#222';
      g.beginPath();
      g.arc(t * 0.5, -t * 0.15, t * 0.1, 0, Math.PI * 2);
      g.fill();
      g.restore();
      g.fillStyle = 'rgba(255,255,255,.85)';
      g.beginPath();
      g.roundRect(f.x - 18, f.y - t - 16, 36, 7, 4);
      g.fill();
      g.fillStyle = f.hambre === 0 ? '#3cb371' : '#f39c38';
      g.beginPath();
      g.roundRect(f.x - 18, f.y - t - 16, 36 * (1 - f.hambre / f.max), 7, 4);
      g.fill();
    }
    if (turbio > 0) {
      g.fillStyle = `rgba(120,140,80,${turbio})`;
      g.fillRect(0, H * 0.15, W, H * 0.85);
    }
    this.progreso = total ? comidos / total : 1;
  }

  iniciar_canal() {
    this.emojiPuntero = '';
    const n = Math.max(1, Math.min(3, (this.datos && this.datos.gatos) || 1));
    this.cnGatos = Array.from({ length: n }, (_, i) => ({ color: ((this.datos && this.datos.colores) || [])[i] || COLORES_GATO[i % COLORES_GATO.length], fase: Math.random() * 6, reaccion: '', tr: 0, salir: 0 }));
    const gustan = CANALES.filter(c => c.gusta);
    this.cnGusta = gustan[Math.floor(Math.random() * gustan.length)].id;
    let ini = Math.floor(Math.random() * CANALES.length);
    while (CANALES[ini].id === this.cnGusta) ini = (ini + 1) % CANALES.length;
    this.cnCanal = ini;
    this.cnT = 0;
    this.cnEnfado = 0;
    this.cnRayo = 0;
    this.cnFin = 0;
    this.cnPista = 0;
    this.resultadoCanal = null;
  }

  botonesCanal() {
    const W = this.w;
    const H = this.h;
    const bw = Math.min(130, W * 0.32);
    return [
      { d: -1, x: W * 0.06, y: H * 0.86, w: bw, h: 56 },
      { d: 1, x: W * 0.94 - bw, y: H * 0.86, w: bw, h: 56 }
    ];
  }

  abajo_canal(p) {
    if (this.cnFin) return;
    let d = 0;
    for (const b of this.botonesCanal()) if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) d = b.d;
    if (!d) d = p.x < this.w / 2 ? -1 : 1;
    this.cnCanal = (this.cnCanal + d + CANALES.length) % CANALES.length;
    this.cnT = 0;
    this.cnRayo = 0.25;
    this.cnEnfado = Math.min(1, this.cnEnfado + 0.05);
    this.sonido.tono(1320, 0, 0.04, { tipo: 'square', volumen: 0.025 });
    this.sonido.ruido(0.12, { volumen: 0.02, freq: 3000, q: 0.5 });
  }

  paso_canal(dt) {
    const g = this.ctx;
    const W = this.w;
    const H = this.h;
    const c = CANALES[this.cnCanal];
    this.cnT += dt;
    this.cnRayo = Math.max(0, this.cnRayo - dt);
    g.fillStyle = '#f2d9bd';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#e6c7a4';
    for (let x = 0; x < W; x += 40) g.fillRect(x, 0, 2, H * 0.62);
    g.fillStyle = '#a77b55';
    g.fillRect(0, H * 0.62, W, H * 0.38);
    g.fillStyle = '#c56b5a';
    g.beginPath();
    g.ellipse(W / 2, H * 0.78, W * 0.46, H * 0.11, 0, 0, Math.PI * 2);
    g.fill();
    const ty = Math.max(H * 0.17, 128);
    const tw = Math.min(W * 0.74, 420, (H * 0.62 - ty - 40) / 0.6);
    const th = tw * 0.6;
    const tx = (W - tw) / 2;
    g.fillStyle = '#6b4a33';
    g.fillRect(W / 2 - tw * 0.4, ty + th + 10, tw * 0.8, H * 0.62 - ty - th - 10);
    g.fillStyle = '#222';
    g.beginPath();
    g.roundRect(tx - 10, ty - 10, tw + 20, th + 20, 14);
    g.fill();
    g.save();
    g.beginPath();
    g.rect(tx, ty, tw, th);
    g.clip();
    g.fillStyle = c.fondo;
    g.fillRect(tx, ty, tw, th);
    g.font = `${Math.round(th * 0.32)}px serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let k = 0; k < 3; k++) {
      const u = ((this.t * (0.12 + k * 0.05) + k * 0.33) % 1);
      g.fillText(c.emoji, tx + u * (tw + 80) - 40, ty + th * (0.35 + k * 0.2) + Math.sin(this.t * 3 + k) * 8);
    }
    if (this.cnT < 0.3) {
      for (let k = 0; k < 400; k++) {
        g.fillStyle = Math.random() < 0.5 ? '#fff' : '#111';
        g.fillRect(tx + Math.random() * tw, ty + Math.random() * th, 3, 3);
      }
    }
    g.fillStyle = 'rgba(0,0,0,.45)';
    g.fillRect(tx, ty + th - 30, tw, 30);
    g.fillStyle = '#fff';
    g.font = '900 15px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillText(`${this.cnCanal + 1}  ${c.nombre}`, tx + 10, ty + th - 15);
    g.restore();
    const reacciona = this.cnT > 0.8 && !this.cnFin;
    if (reacciona) {
      if (c.id === this.cnGusta) this.progreso = Math.min(1, this.progreso + dt / 3);
      else this.cnEnfado = Math.min(1, this.cnEnfado + dt * (c.odia ? 0.45 : 0.12));
    }
    if (!this.cnFin && this.t > 7 && this.progreso < 0.05 && this.cnPista <= 0) {
      this.cnPista = 6;
      const pista = CANALES.find(x => x.id === this.cnGusta);
      this.cnGatos[0].sueno = pista.emoji;
      this.cnGatos[0].tSueno = 2.2;
    }
    this.cnPista -= dt;
    const n = this.cnGatos.length;
    this.cnGatos.forEach((gt, i) => {
      const cx = W * 0.46 + (i - (n - 1) / 2) * Math.min(130, W * 0.27);
      let cy = H * 0.74;
      if (this.cnFin) { gt.salir += dt; cy += gt.salir * 260; }
      const color = gt.color;
      const bote = c.id === this.cnGusta && reacciona ? Math.abs(Math.sin(this.t * 6 + gt.fase)) * 4 : 0;
      g.fillStyle = color;
      g.beginPath();
      g.ellipse(cx, cy - bote, 42, 50, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(cx, cy - 58 - bote, 30, 0, Math.PI * 2);
      g.fill();
      for (const s of [-1, 1]) {
        g.beginPath();
        g.moveTo(cx + s * 26, cy - 70 - bote);
        g.lineTo(cx + s * 22, cy - 98 - bote + (this.cnEnfado > 0.6 ? 10 : 0));
        g.lineTo(cx + s * 6, cy - 82 - bote);
        g.closePath();
        g.fill();
      }
      g.strokeStyle = color;
      g.lineWidth = 11;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx + 30, cy + 30);
      const ondas = this.cnEnfado > 0.5 ? 18 : 8;
      g.quadraticCurveTo(cx + 70, cy + 20 + Math.sin(this.t * (this.cnEnfado > 0.5 ? 10 : 3) + gt.fase) * ondas, cx + 62, cy - 20);
      g.stroke();
      g.fillStyle = 'rgba(0,0,0,.08)';
      g.beginPath();
      g.ellipse(cx, cy - 10 - bote, 20, 30, 0, 0, Math.PI * 2);
      g.fill();
      let r = '';
      if (gt.tSueno > 0) { gt.tSueno -= dt; r = `💭${gt.sueno}`; }
      else if (this.cnFin) r = '💢';
      else if (reacciona) r = c.id === this.cnGusta ? '😻' : this.cnEnfado > 0.55 ? '😾' : c.odia ? '🙀' : '😒';
      else if (this.cnT < 0.8) r = '❓';
      if (r) {
        g.fillStyle = '#fff';
        g.beginPath();
        g.roundRect(cx - 30, cy - 150 - bote, 60, 38, 14);
        g.fill();
        g.font = '24px serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#000';
        g.fillText(r, cx, cy - 131 - bote);
      }
    });
    const mx = W * 0.9;
    const my = H * 0.76;
    g.save();
    g.translate(mx, my);
    g.rotate(-0.5);
    g.fillStyle = '#f2c9a5';
    g.beginPath();
    g.ellipse(18, 40, 30, 42, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#2b2b30';
    g.beginPath();
    g.roundRect(-14, -50, 30, 100, 10);
    g.fill();
    g.fillStyle = '#e04a4a';
    g.beginPath();
    g.arc(1, -36, 5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#9aa0aa';
    for (let k = 0; k < 6; k++) g.fillRect(-6 + (k % 2) * 10, -22 + Math.floor(k / 2) * 12, 6, 6);
    g.restore();
    if (this.cnRayo > 0) {
      g.strokeStyle = `rgba(255,80,80,${this.cnRayo * 3})`;
      g.lineWidth = 3;
      g.setLineDash([8, 8]);
      g.beginPath();
      g.moveTo(mx - 20, my - 50);
      g.lineTo(W / 2, ty + th / 2);
      g.stroke();
      g.setLineDash([]);
    }
    for (const b of this.botonesCanal()) {
      g.fillStyle = 'rgba(255,255,255,.92)';
      g.beginPath();
      g.roundRect(b.x, b.y, b.w, b.h, 16);
      g.fill();
      g.fillStyle = '#4b3426';
      g.font = '900 18px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(b.d < 0 ? '◀ Canal' : 'Canal ▶', b.x + b.w / 2, b.y + b.h / 2);
    }
    const bw2 = Math.max(60, W * 0.88 - 2 * Math.min(130, W * 0.32) - 40);
    const bx = (W - bw2) / 2 + 10;
    const by = H * 0.86 + 22;
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath();
    g.roundRect(bx, by, bw2, 12, 6);
    g.fill();
    g.fillStyle = this.cnEnfado > 0.6 ? '#e0533f' : '#f2a03c';
    g.beginPath();
    g.roundRect(bx, by, bw2 * this.cnEnfado, 12, 6);
    g.fill();
    g.font = '16px serif';
    g.textAlign = 'right';
    g.fillText('😾', bx - 6, by + 7);
    if (this.cnEnfado >= 1 && !this.cnFin) {
      this.cnFin = 1;
      this.resultadoCanal = 'enfado';
      this.sonido.tono(330, 0, 0.25, { tipo: 'sawtooth', volumen: 0.04, hasta: 180 });
      this.flotar(W / 2, H * 0.45, '¡Se han enfadado y se van!', '#c0392b');
      setTimeout(() => this.terminar(false), 1700);
    }
  }
}
