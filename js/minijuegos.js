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
  gotera: { titulo: 'Arregla la tubería', instruccion: 'Pon el dedo en cada tuerca y gira alrededor para apretarla', emoji: '🔧', arreglo: true, fin: '¡Sin goteras!' },
  luz: { titulo: 'Cuadro eléctrico', instruccion: 'Cada palanca mueve también las de al lado. ¡Ponlas todas en ON!', emoji: '⚡', arreglo: true, fin: '¡Hay luz!' },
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

const RAPIDO = { peces: 12, canal: 9, llenar: 5, regar: 9, ventanal: 16, polvo: 9, barro: 8, telarana: 7, bichos: 13, caca: 10, cucas: 12, mancha: 11, clavos: 9, cristal: 15, masilla: 12, antihumedad: 11, gotera: 10, luz: 14 };
const LARGO = 56;
const FROTAR = { polvo: 1, barro: 1, mancha: 1, cristal: 1 };

function suelo(ctx, w, h) {
  sueloMadera(ctx, w, h, 0);
  ctx.fillStyle = '#000';
}

function pared(ctx, w, h) {
  paredBonita(ctx, w, h, 0);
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
import { sueloMadera, rincon, hormiga, cucaracha, arana, mosca, rociada, dibujarRociadas, burbujas, huellaGato, huellaZapato, salpicon, lienzo, ponerFondo, paredBonita, rodapie, martillo, llaveInglesa, tuerca } from './mjdibujo.js';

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

  jugar(tipo, datos = null, premio = null, clave = null) {
    this.datos = datos;
    const info = INFO[tipo];
    const el = this.capa.querySelector('.mj-premio');
    el.classList.toggle('oculto', !premio);
    el.textContent = premio ? `🎁 ${premio}` : '';
    return conIntro({ clave: clave || `limp:${tipo}`, icono: info.emoji, nombre: info.titulo, que: info.que || '', como: info.instruccion, premio, sonido: this.sonido }, () => this.jugarYa(tipo)).then(r => r ?? false);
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
      try { ponerFondo(this.fondo ? this.fondo() : null); } catch (e) { ponerFondo(null); }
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
    const ESC = ['cocina', 'encimera', 'isla', 'lavabo', 'banera', 'ducha', 'inodoro', 'jacuzzi', 'piscina', 'piscina-hinchable', 'fuente'];
    const f = this.datos && this.datos.fuente;
    this.lEscena = ESC.includes(f) ? f : ESC[Math.floor(Math.random() * ESC.length)];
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

  escenaLlenar(g, W, H) {
    const e = this.lEscena || 'cocina';
    const cx = W / 2;
    const abierto = this.lAbierto;
    const cromo = (x0, x1) => {
      const gc = g.createLinearGradient(x0, 0, x1, 0);
      gc.addColorStop(0, '#8d959c');
      gc.addColorStop(0.5, '#f1f4f6');
      gc.addColorStop(1, '#858d94');
      return gc;
    };
    const palanca = (x, y, ang0 = 0) => {
      g.save();
      g.translate(x, y);
      g.rotate(ang0 + (abierto ? -0.7 : 0));
      g.fillStyle = '#d8dde1';
      g.beginPath();
      g.roundRect(-4, -40, 8, 40, 4);
      g.fill();
      g.fillStyle = abierto ? '#5a9fd6' : '#e05050';
      g.beginPath();
      g.arc(0, -42, 7, 0, Math.PI * 2);
      g.fill();
      g.restore();
    };
    const exterior = e === 'piscina' || e === 'piscina-hinchable' || e === 'fuente';
    if (exterior) {
      const cielo = g.createLinearGradient(0, 0, 0, H * 0.6);
      cielo.addColorStop(0, '#7ec4ef');
      cielo.addColorStop(1, '#dff2fb');
      g.fillStyle = cielo;
      g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (const [x, y, r] of [[0.2, 0.16, 26], [0.3, 0.15, 20], [0.75, 0.22, 22], [0.83, 0.21, 16]]) { g.beginPath(); g.arc(W * x, H * y, r, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#9ccf6e';
      g.fillRect(0, H * 0.55, W, H * 0.45);
      g.fillStyle = '#86bb5a';
      for (let i = 0; i < 60; i++) g.fillRect((i * 53) % W, H * 0.56 + ((i * 29) % (H * 0.44)), 2, 6);
    } else {
      paredBonita(g, W, H, 1);
    }
    if (e === 'cocina' || e === 'encimera' || e === 'isla') {
      const encimera = H * 0.8;
      g.fillStyle = 'rgba(0,0,0,.2)';
      g.fillRect(0, encimera - 4, W, 6);
      const ge = g.createLinearGradient(0, encimera, 0, H);
      ge.addColorStop(0, '#e6dfd3');
      ge.addColorStop(0.1, '#cfc6b8');
      ge.addColorStop(1, '#9d9488');
      g.fillStyle = ge;
      g.fillRect(0, encimera, W, H - encimera);
      g.fillStyle = '#8f979e';
      g.beginPath();
      g.roundRect(cx - W * 0.34, encimera + 4, W * 0.68, 14, 6);
      g.fill();
      const base = H * 0.22;
      g.fillStyle = '#b7bec4';
      g.beginPath();
      g.roundRect(cx + 47, base - 9, 34, 18, 6);
      g.fill();
      const sy = H * 0.36;
      g.strokeStyle = cromo(0, W);
      g.lineWidth = 18;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx + 64, base);
      g.lineTo(cx + 64, sy - 50);
      g.quadraticCurveTo(cx + 64, sy - 82, cx + 30, sy - 82);
      g.lineTo(cx + 10, sy - 82);
      g.quadraticCurveTo(cx, sy - 82, cx, sy - 60);
      g.lineTo(cx, sy);
      g.stroke();
      palanca(cx + 64, base - 6);
      return { sx: cx, sy: sy + 4, suelo: encimera };
    }
    if (e === 'lavabo') {
      const enc = H * 0.78;
      g.fillStyle = 'rgba(255,255,255,.6)';
      g.fillRect(cx - W * 0.4, H * 0.12, W * 0.8, H * 0.18);
      g.strokeStyle = '#c9a85a';
      g.lineWidth = 6;
      g.strokeRect(cx - W * 0.4, H * 0.12, W * 0.8, H * 0.18);
      g.fillStyle = 'rgba(180,215,230,.5)';
      g.fillRect(cx - W * 0.38, H * 0.13, W * 0.76, H * 0.16);
      const gl = g.createLinearGradient(0, enc - 30, 0, enc + 50);
      gl.addColorStop(0, '#ffffff');
      gl.addColorStop(1, '#d9dde0');
      g.fillStyle = gl;
      g.beginPath();
      g.roundRect(cx - W * 0.42, enc - 18, W * 0.84, 24, 10);
      g.fill();
      g.beginPath();
      g.moveTo(cx - W * 0.4, enc + 6);
      g.quadraticCurveTo(cx, enc + 110, cx + W * 0.4, enc + 6);
      g.fill();
      g.fillStyle = '#b58a58';
      g.fillRect(cx - W * 0.36, enc + 40, W * 0.72, H - enc - 40);
      g.fillStyle = 'rgba(0,0,0,.15)';
      g.fillRect(cx - 1, enc + 50, 2, H - enc - 60);
      const sy = H * 0.42;
      g.strokeStyle = cromo(0, W);
      g.lineWidth = 14;
      g.lineCap = 'round';
      const tx = cx + 52;
      g.beginPath();
      g.moveTo(tx, enc - 20);
      g.lineTo(tx, sy - 40);
      g.quadraticCurveTo(tx, sy - 56, tx - 20, sy - 56);
      g.lineTo(tx - 40, sy - 56);
      g.quadraticCurveTo(tx - 52, sy - 56, tx - 52, sy - 44);
      g.stroke();
      palanca(tx + 4, sy - 60, 0.3);
      return { sx: cx, sy: sy - 38, suelo: enc - 18 };
    }
    if (e === 'banera' || e === 'jacuzzi') {
      const borde = H * 0.72;
      const sy = H * 0.34;
      g.strokeStyle = cromo(0, W);
      g.lineWidth = 14;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx + 70, H * 0.2);
      g.lineTo(cx + 20, H * 0.2);
      g.quadraticCurveTo(cx, H * 0.2, cx, H * 0.24);
      g.lineTo(cx, sy);
      g.stroke();
      g.fillStyle = '#c3cacf';
      g.beginPath();
      g.arc(cx + 70, H * 0.2, 14, 0, Math.PI * 2);
      g.fill();
      palanca(cx + 70, H * 0.2, 1.2);
      const gb = g.createLinearGradient(0, borde, 0, H);
      gb.addColorStop(0, e === 'jacuzzi' ? '#e7f3f6' : '#ffffff');
      gb.addColorStop(1, '#c9d1d6');
      g.fillStyle = 'rgba(150,200,225,.55)';
      g.fillRect(0, borde - 40, W, 40);
      if (e === 'jacuzzi') {
        g.fillStyle = 'rgba(255,255,255,.7)';
        for (let i = 0; i < 18; i++) { const x = (i * 47 + this.t * 30) % W; g.beginPath(); g.arc(x, borde - 30 + Math.sin(this.t * 4 + i) * 6, 3 + (i % 3), 0, Math.PI * 2); g.fill(); }
      }
      g.fillStyle = gb;
      g.beginPath();
      g.roundRect(-20, borde, W + 40, H - borde + 20, 30);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.8)';
      g.fillRect(0, borde + 6, W, 4);
      if (e === 'jacuzzi') { g.fillStyle = '#8b6a46'; g.fillRect(0, borde + 40, W, H); }
      return { sx: cx, sy: sy + 4, suelo: borde - 14 };
    }
    if (e === 'ducha') {
      const plato = H * 0.84;
      g.fillStyle = 'rgba(200,230,240,.25)';
      g.fillRect(W * 0.82, H * 0.1, W * 0.18, plato - H * 0.1);
      g.strokeStyle = '#2b2b2b';
      g.lineWidth = 4;
      g.strokeRect(W * 0.82, H * 0.1, W * 0.2, plato - H * 0.1);
      g.fillStyle = '#e8ecef';
      g.fillRect(0, plato, W, H - plato);
      g.fillStyle = '#b9c0c5';
      g.beginPath();
      g.ellipse(cx, plato + 30, 18, 6, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = cromo(0, W);
      g.lineWidth = 10;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(W * 0.12, H * 0.6);
      g.lineTo(W * 0.12, H * 0.16);
      g.quadraticCurveTo(W * 0.12, H * 0.12, W * 0.2, H * 0.12);
      g.lineTo(cx, H * 0.12);
      g.lineTo(cx, H * 0.15);
      g.stroke();
      g.fillStyle = '#c3cacf';
      g.beginPath();
      g.ellipse(cx, H * 0.17, 40, 9, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#7b848b';
      for (let i = -3; i <= 3; i++) { g.beginPath(); g.arc(cx + i * 9, H * 0.18, 1.6, 0, Math.PI * 2); g.fill(); }
      palanca(W * 0.12, H * 0.55, 1.4);
      return { sx: cx, sy: H * 0.18, suelo: plato, lluvia: true };
    }
    if (e === 'inodoro') {
      const suelo = H * 0.86;
      g.fillStyle = '#d6dadd';
      g.fillRect(0, suelo, W, H - suelo);
      g.fillStyle = '#f4f2ee';
      g.beginPath();
      g.roundRect(W * 0.66, H * 0.42, W * 0.3, H * 0.14, 8);
      g.fill();
      g.beginPath();
      g.ellipse(W * 0.78, H * 0.62, W * 0.2, H * 0.04, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.moveTo(W * 0.62, H * 0.62);
      g.quadraticCurveTo(W * 0.68, suelo, W * 0.8, suelo);
      g.lineTo(W * 0.9, suelo);
      g.quadraticCurveTo(W * 0.97, H * 0.7, W * 0.97, H * 0.62);
      g.fill();
      g.fillStyle = '#c3cacf';
      g.fillRect(W * 0.76, H * 0.43, 22, 6);
      const sy = H * 0.46;
      g.fillStyle = '#c3cacf';
      g.beginPath();
      g.arc(cx - 70, H * 0.36, 14, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = cromo(0, W);
      g.lineWidth = 12;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx - 70, H * 0.36);
      g.lineTo(cx - 20, H * 0.36);
      g.quadraticCurveTo(cx - 2, H * 0.36, cx - 2, H * 0.4);
      g.lineTo(cx - 2, sy);
      g.stroke();
      palanca(cx - 70, H * 0.36, -0.3);
      return { sx: cx - 2, sy: sy + 4, suelo, x: cx - 20 };
    }
    if (e === 'piscina' || e === 'piscina-hinchable') {
      const bordeY = H * 0.62;
      if (e === 'piscina') {
        g.fillStyle = '#e9e2d2';
        g.fillRect(0, bordeY - 16, W, 26);
        const ga = g.createLinearGradient(0, bordeY, 0, H);
        ga.addColorStop(0, '#5fc3e8');
        ga.addColorStop(1, '#2a8ac2');
        g.fillStyle = ga;
        g.fillRect(0, bordeY + 10, W, H);
        g.strokeStyle = 'rgba(255,255,255,.35)';
        g.lineWidth = 2;
        for (let i = 0; i < 6; i++) { g.beginPath(); for (let x = 0; x <= W; x += 10) g.lineTo(x, bordeY + 40 + i * 50 + Math.sin(x * 0.05 + this.t * 2 + i) * 4); g.stroke(); }
      } else {
        g.fillStyle = '#3b8fd0';
        g.beginPath();
        g.roundRect(-20, bordeY - 30, W + 40, 60, 30);
        g.fill();
        g.fillStyle = '#5aaee6';
        g.beginPath();
        g.roundRect(-20, bordeY + 30, W + 40, 60, 30);
        g.fill();
        g.fillStyle = '#7fd3f5';
        g.fillRect(0, bordeY + 90, W, H);
      }
      const px = W * 0.14;
      g.fillStyle = '#c9cfd4';
      g.fillRect(px - 8, H * 0.2, 16, bordeY - H * 0.2);
      g.strokeStyle = cromo(0, W);
      g.lineWidth = 10;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(px, H * 0.2);
      g.quadraticCurveTo(px, H * 0.14, px + 40, H * 0.14);
      g.lineTo(cx, H * 0.14);
      g.lineTo(cx, H * 0.17);
      g.stroke();
      g.fillStyle = '#c3cacf';
      g.beginPath();
      g.ellipse(cx, H * 0.18, 26, 7, 0, 0, Math.PI * 2);
      g.fill();
      palanca(px, H * 0.4, -1.4);
      return { sx: cx, sy: H * 0.19, suelo: bordeY - 4, lluvia: true };
    }
    const fy = H * 0.8;
    g.fillStyle = '#c9c0b0';
    g.beginPath();
    g.ellipse(cx, fy, W * 0.46, H * 0.06, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#6fb6d8';
    g.beginPath();
    g.ellipse(cx, fy - 6, W * 0.42, H * 0.045, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#b8ae9c';
    g.fillRect(cx - W * 0.46, fy, W * 0.92, H * 0.08);
    g.fillStyle = '#d2c9b9';
    g.fillRect(cx + W * 0.2, H * 0.3, 26, fy - H * 0.3);
    g.beginPath();
    g.ellipse(cx + W * 0.2 + 13, H * 0.3, 46, 12, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(140,200,230,.7)';
    for (let i = 0; i < 2; i++) {
      g.beginPath();
      g.ellipse(cx + W * 0.2 + 13 + (i ? 40 : -40), H * 0.3 + 60, 4, 60, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#b8ae9c';
    g.lineWidth = 12;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx + W * 0.2 + 13, H * 0.34);
    g.quadraticCurveTo(cx + 10, H * 0.32, cx, H * 0.4);
    g.stroke();
    g.fillStyle = '#9b927f';
    g.beginPath();
    g.arc(cx + W * 0.2 + 13, H * 0.52, 12, 0, Math.PI * 2);
    g.fill();
    palanca(cx + W * 0.2 + 13, H * 0.52, 1.4);
    return { sx: cx, sy: H * 0.41, suelo: fy - 8 };
  }

  paso_llenar(dt) {
    const g = this.ctx;
    const W = this.w;
    const H = this.h;
    this.lPista -= dt;
    const E = this.escenaLlenar(g, W, H);
    const objetivo = this.lAbierto ? 1 : 0;
    this.lFlujo += (objetivo - this.lFlujo) * Math.min(1, dt * (this.lAbierto ? 3.2 : 9));
    const flujo = this.lFlujo * (0.85 + Math.sin(this.t * 7.3) * 0.25 + Math.sin(this.t * 2.1) * 0.15);
    const esc = Math.min(2, W / 190);
    const lata = { x: E.sx, y: E.suelo - 34 * esc };
    const boca = lata.y - 26 * esc;
    if (flujo > 0.02) {
      if (E.lluvia) {
        g.strokeStyle = 'rgba(170,215,245,.75)';
        g.lineWidth = 2;
        for (let i = 0; i < 16; i++) {
          const fase = (this.t * 3 + i * 0.37) % 1;
          const x0 = E.sx + (i - 7.5) * 5;
          const x1 = E.sx + (i - 7.5) * 8 * flujo;
          const y0 = E.sy + fase * (boca - E.sy) * 0.3;
          g.beginPath();
          g.moveTo(x0 + (x1 - x0) * fase, y0);
          g.lineTo(x0 + (x1 - x0) * Math.min(1, fase + 0.3), Math.min(boca, y0 + (boca - E.sy) * 0.7));
          g.stroke();
        }
      } else {
        const ancho = 4 + flujo * 8;
        const gr = g.createLinearGradient(E.sx - ancho, 0, E.sx + ancho, 0);
        gr.addColorStop(0, 'rgba(110,180,235,.7)');
        gr.addColorStop(0.5, 'rgba(210,240,255,.95)');
        gr.addColorStop(1, 'rgba(110,180,235,.7)');
        g.fillStyle = gr;
        g.fillRect(E.sx - ancho / 2, E.sy, ancho, boca - E.sy);
      }
      if (Math.random() < flujo * 0.7) this.particulas.push({ x: E.sx + (Math.random() - 0.5) * 30, y: boca, vx: (Math.random() - 0.5) * 120, vy: -80 - Math.random() * 80, vida: 0.4, r: 2.5, color: 'rgba(140,200,240,.9)' });
      this.lNivel += flujo * dt * 0.3;
      if (Math.floor(this.t * 10) % 3 === 0 && Math.random() < 0.3) this.sonido.ruido(0.05, { volumen: 0.02, freq: 900 + Math.random() * 500, q: 0.6 });
    }
    if (this.lNivel > 1) {
      this.lNivel = 0.55;
      this.lAbierto = false;
      this.lFlujo = 0;
      this.sonido.error();
      this.flotar(W / 2, H * 0.42, '¡Que se sale!', '#c0504d');
      for (let k = 0; k < 24; k++) this.particulas.push({ x: lata.x + (Math.random() - 0.5) * 80 * esc, y: boca, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 200, vida: 0.8, r: 4, color: 'rgba(120,190,240,.9)' });
    }
    const nv = Math.min(1, this.lNivel);
    g.fillStyle = 'rgba(0,0,0,.2)';
    g.beginPath();
    g.ellipse(lata.x + 6, E.suelo + 2, 52 * esc, 8, 0, 0, Math.PI * 2);
    g.fill();
    this.dibujarRegadera(g, lata.x, lata.y, 0, nv, esc);
    const tub = { x: W - 30 - W * 0.06, y: H * 0.3, w: 30, h: H * 0.36 };
    g.fillStyle = 'rgba(255,255,255,.88)';
    g.beginPath();
    g.roundRect(tub.x - 6, tub.y - 6, tub.w + 12, tub.h + 12, 16);
    g.fill();
    g.fillStyle = '#e8f4f8';
    g.beginPath();
    g.roundRect(tub.x, tub.y, tub.w, tub.h, 12);
    g.fill();
    this.lOnda += dt * 6;
    const yAgua = tub.y + tub.h * (1 - nv);
    g.save();
    g.beginPath();
    g.roundRect(tub.x, tub.y, tub.w, tub.h, 12);
    g.clip();
    g.fillStyle = '#5a9fd6';
    g.beginPath();
    g.moveTo(tub.x, tub.y + tub.h);
    for (let x = 0; x <= tub.w; x += 3) g.lineTo(tub.x + x, yAgua + Math.sin(this.lOnda + x * 0.3) * 2 * (nv > 0.01 ? 1 : 0));
    g.lineTo(tub.x + tub.w, tub.y + tub.h);
    g.fill();
    g.restore();
    const y1 = tub.y + tub.h * (1 - this.lMax);
    const y2 = tub.y + tub.h * (1 - this.lMin);
    g.fillStyle = 'rgba(60,216,112,.35)';
    g.fillRect(tub.x - 8, y1, tub.w + 16, y2 - y1);
    g.strokeStyle = '#2a9a50';
    g.lineWidth = 2;
    g.strokeRect(tub.x - 8, y1, tub.w + 16, y2 - y1);
    g.font = '20px serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('💧', tub.x + tub.w / 2, tub.y - 22);
    this.progreso = Math.max(this.progreso >= 1 ? 1 : 0, Math.min(0.97, nv / this.lMin * 0.97));
    if (this.progreso < 1 && nv >= this.lMin && nv <= this.lMax && this.lAbierto) {
      g.font = '900 24px system-ui, sans-serif';
      g.strokeStyle = '#fff';
      g.lineWidth = 6;
      g.lineJoin = 'round';
      g.strokeText('¡Suelta ya!', W / 2, H * 0.47);
      g.fillStyle = '#2a9a50';
      g.fillText('¡Suelta ya!', W / 2, H * 0.47);
    }
  }

  dibujarRegadera(g, x, y, ang, agua, escala = 1) {
    g.save();
    g.translate(x, y);
    g.scale(escala, escala);
    g.rotate(ang);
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
    if (agua > 0.05) {
      g.fillStyle = 'rgba(110,185,240,.9)';
      g.beginPath();
      g.ellipse(0, -25, 33 * Math.min(1, agua + 0.2), 3.5, 0, 0, Math.PI * 2);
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
    const nivel = 36 * agua;
    g.beginPath();
    g.roundRect(16, 22 - nivel, 12, nivel, 4);
    g.fill();
    g.restore();
  }

  tono(hex, k) {
    if (!hex || hex[0] !== '#') return hex;
    const n = parseInt(hex.slice(1), 16);
    const f = c => Math.max(0, Math.min(255, Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k))));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }

  dibujarMaceta(g, k) {
    const d = this.rDef, C = this.rCont, t = this.rTierra;
    const W = this.w;
    const cx = W / 2;
    const { ancho, base, arriba } = C;
    const alto = base - arriba;
    const col = d.color;
    g.fillStyle = 'rgba(0,0,0,.22)';
    g.beginPath();
    g.ellipse(cx + 6, base + 2, ancho * 0.48, 11, 0, 0, Math.PI * 2);
    g.fill();
    const grad = (a, b) => {
      const gr = g.createLinearGradient(a, 0, b, 0);
      gr.addColorStop(0, this.tono(col, -0.25));
      gr.addColorStop(0.32, this.tono(col, 0.18));
      gr.addColorStop(0.6, col);
      gr.addColorStop(1, this.tono(col, -0.32));
      return gr;
    };
    const vaso = ['jarron', 'cilindro', 'cristal'].includes(d.tipo);
    const tierra = () => {
      const n = this.rTrozos.length;
      const an = t.w / n;
      for (let i = 0; i < n; i++) {
        const h = Math.min(1, this.rTrozos[i]);
        if (vaso) g.fillStyle = `rgb(${Math.round(200 - h * 110)},${Math.round(196 - h * 36)},${Math.round(180 + h * 40)})`;
        else g.fillStyle = `rgb(${Math.round(176 - h * 100)},${Math.round(138 - h * 80)},${Math.round(96 - h * 62)})`;
        g.fillRect(t.x + i * an, t.y - 2, an + 1, vaso ? 8 : 16);
        if (!vaso) {
          g.fillStyle = 'rgba(0,0,0,.18)';
          for (let q = 0; q < 4; q++) g.fillRect(t.x + i * an + ((q * 13 + i * 7) % Math.max(4, an - 4)), t.y + 2 + (q % 3) * 4, 3, 2);
          if (h < 0.4) {
            g.strokeStyle = 'rgba(120,90,50,.6)';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(t.x + i * an + an * 0.2, t.y + 3);
            g.lineTo(t.x + i * an + an * 0.5, t.y + 9);
            g.lineTo(t.x + i * an + an * 0.8, t.y + 4);
            g.stroke();
          }
        }
        if (this.rCharco[i]) {
          g.fillStyle = 'rgba(90,160,220,.8)';
          g.beginPath();
          g.ellipse(t.x + (i + 0.5) * an, t.y + 1, an * 0.45, 5, 0, 0, Math.PI * 2);
          g.fill();
        }
      }
    };
    if (vaso) {
      this.dibujarPlanta(g, cx, arriba, k);
      if (d.tipo === 'jarron') {
        const b = ancho * (d.boca || 0.5);
        g.fillStyle = grad(cx - ancho * 0.7, cx + ancho * 0.7);
        g.beginPath();
        g.moveTo(cx - b / 2, arriba);
        g.bezierCurveTo(cx - b / 2, arriba + alto * 0.2, cx - ancho * 0.75, arriba + alto * 0.35, cx - ancho * 0.7, arriba + alto * 0.65);
        g.bezierCurveTo(cx - ancho * 0.65, base - 6, cx - ancho * 0.35, base, cx - ancho * 0.3, base);
        g.lineTo(cx + ancho * 0.3, base);
        g.bezierCurveTo(cx + ancho * 0.35, base, cx + ancho * 0.65, base - 6, cx + ancho * 0.7, arriba + alto * 0.65);
        g.bezierCurveTo(cx + ancho * 0.75, arriba + alto * 0.35, cx + b / 2, arriba + alto * 0.2, cx + b / 2, arriba);
        g.closePath();
        g.fill();
        g.fillStyle = this.tono(col, -0.15);
        g.beginPath();
        g.ellipse(cx, arriba, b / 2 + 4, 7, 0, 0, Math.PI * 2);
        g.fill();
      } else if (d.tipo === 'cilindro') {
        g.fillStyle = grad(C.x, C.x + ancho);
        g.beginPath();
        g.roundRect(C.x, arriba, ancho, alto, [4, 4, 14, 14]);
        g.fill();
        g.fillStyle = '#e04a5c';
        g.fillRect(C.x, arriba + alto * 0.12, ancho, alto * 0.12);
        g.fillStyle = 'rgba(255,255,255,.4)';
        g.fillRect(C.x + ancho * 0.18, arriba + 6, 6, alto - 14);
      } else {
        const nivel = arriba + alto * (1 - Math.min(0.85, 0.25 + k * 0.6));
        g.fillStyle = 'rgba(120,190,230,.35)';
        g.fillRect(C.x + 6, nivel, ancho - 12, base - nivel - 6);
        g.fillStyle = 'rgba(200,235,250,.35)';
        g.beginPath();
        g.moveTo(C.x, arriba);
        g.lineTo(C.x + ancho, arriba);
        g.quadraticCurveTo(C.x + ancho + 10, base - alto * 0.4, C.x + ancho * 0.85, base);
        g.lineTo(C.x + ancho * 0.15, base);
        g.quadraticCurveTo(C.x - 10, base - alto * 0.4, C.x, arriba);
        g.fill();
        g.strokeStyle = 'rgba(255,255,255,.75)';
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = 'rgba(255,255,255,.5)';
        g.fillRect(C.x + ancho * 0.18, arriba + 8, 5, alto - 22);
      }
      tierra();
      return;
    }
    if (d.tipo === 'bandeja') {
      g.fillStyle = grad(C.x, C.x + ancho);
      g.beginPath();
      g.moveTo(C.x, arriba);
      g.lineTo(C.x + ancho, arriba);
      g.lineTo(C.x + ancho - 14, base - 8);
      g.lineTo(C.x + 14, base - 8);
      g.closePath();
      g.fill();
      g.fillStyle = this.tono(col, -0.35);
      g.fillRect(C.x + 22, base - 8, 26, 8);
      g.fillRect(C.x + ancho - 48, base - 8, 26, 8);
      g.fillStyle = this.tono(col, 0.15);
      g.fillRect(C.x - 4, arriba - 6, ancho + 8, 8);
    } else if (d.tipo === 'jardinera') {
      g.fillStyle = grad(C.x, C.x + ancho);
      g.fillRect(C.x, arriba, ancho, alto);
      g.strokeStyle = this.tono(col, -0.4);
      g.lineWidth = 2;
      for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(C.x, arriba + alto * i / 3); g.lineTo(C.x + ancho, arriba + alto * i / 3); g.stroke(); }
      g.fillStyle = this.tono(col, -0.25);
      g.fillRect(C.x - 6, arriba - 8, 14, alto + 8);
      g.fillRect(C.x + ancho - 8, arriba - 8, 14, alto + 8);
      g.fillStyle = this.tono(col, 0.12);
      g.fillRect(C.x - 6, arriba - 10, ancho + 12, 8);
    } else {
      const ab = ancho * 0.78;
      g.fillStyle = grad(C.x, C.x + ancho);
      g.beginPath();
      g.moveTo(C.x + 6, arriba);
      g.lineTo(C.x + ancho - 6, arriba);
      g.lineTo(cx + ab / 2, base);
      g.quadraticCurveTo(cx, base + 6, cx - ab / 2, base);
      g.closePath();
      g.fill();
      if (d.tipo === 'cesta') {
        g.strokeStyle = this.tono(col, -0.3);
        g.lineWidth = 2;
        for (let y = arriba + 10; y < base - 4; y += 9) { g.beginPath(); g.moveTo(C.x + 8 + (y - arriba) * 0.12, y); g.lineTo(C.x + ancho - 8 - (y - arriba) * 0.12, y); g.stroke(); }
        g.strokeStyle = this.tono(col, -0.15);
        for (let x = C.x + 18; x < C.x + ancho - 10; x += 16) { g.beginPath(); g.moveTo(x, arriba + 4); g.lineTo(x + (cx - x) * 0.2, base - 4); g.stroke(); }
      }
      const gb = g.createLinearGradient(0, arriba - 16, 0, arriba + 6);
      gb.addColorStop(0, this.tono(col, 0.2));
      gb.addColorStop(1, this.tono(col, -0.2));
      g.fillStyle = gb;
      g.beginPath();
      g.roundRect(C.x - 4, arriba - 16, ancho + 8, 20, 5);
      g.fill();
    }
    tierra();
    this.dibujarPlanta(g, cx, arriba, k);
  }

  dibujarPlanta(g, x, y, k) {
    const H = this.h, W = this.w;
    const tipo = this.rPlanta;
    const caida = (1 - k) * 0.32;
    const brisa = Math.sin(this.t * 2) * 0.04;
    const verde = `rgb(${Math.round(150 - k * 80)},${Math.round(160 + k * 25)},${Math.round(80 - k * 25)})`;
    const oscuro = `rgb(${Math.round(110 - k * 60)},${Math.round(130 + k * 15)},${Math.round(60 - k * 20)})`;
    const hoja = (px, py, ang, L, an, col = verde) => {
      g.save();
      g.translate(px, py);
      g.rotate(ang);
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(L * 0.5, -an, L, 0);
      g.quadraticCurveTo(L * 0.5, an, 0, 0);
      g.fill();
      g.strokeStyle = 'rgba(0,0,0,.15)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(L * 0.9, 0);
      g.stroke();
      g.restore();
    };
    const tallo = (x0, y0, x1, y1, curva, ancho = 3, col = oscuro) => {
      g.strokeStyle = col;
      g.lineWidth = ancho;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x0, y0);
      g.quadraticCurveTo((x0 + x1) / 2 + curva, (y0 + y1) / 2, x1, y1);
      g.stroke();
    };
    if (tipo === 'planta') {
      for (let i = 0; i < 11; i++) {
        const a = -Math.PI / 2 + (i - 5) * 0.24 + Math.sign(i - 5) * caida + brisa;
        hoja(x + (i - 5) * 3, y + 2, a, H * (0.11 + (5 - Math.abs(i - 5)) * 0.012), 9, i % 2 ? verde : oscuro);
      }
    } else if (tipo === 'cactus') {
      const alto = H * (0.21 + k * 0.03);
      g.save();
      g.translate(x, y);
      g.scale(1.3, 1);
      g.translate(-x, -y);
      const gc = g.createLinearGradient(x - 30, 0, x + 30, 0);
      gc.addColorStop(0, oscuro);
      gc.addColorStop(0.4, verde);
      gc.addColorStop(1, oscuro);
      g.fillStyle = gc;
      g.beginPath();
      g.roundRect(x - 27, y - alto, 54, alto + 4, 27);
      g.fill();
      g.beginPath();
      g.roundRect(x - 52, y - alto * 0.62, 30, 16, 8);
      g.roundRect(x - 52, y - alto * 0.95, 18, alto * 0.4, 9);
      g.roundRect(x + 22, y - alto * 0.5, 30, 16, 8);
      g.roundRect(x + 34, y - alto * 0.78, 18, alto * 0.34, 9);
      g.fill();
      g.fillStyle = '#fffbe8';
      for (let i = 0; i < 22; i++) { const xx = x - 18 + (i * 11) % 36, yy = y - alto + 14 + ((i * 17) % (alto - 20)); g.fillRect(xx, yy, 2, 2); }
      g.fillStyle = k >= 1 ? '#ff7aa8' : '#d98aa0';
      const f = 0.5 + k * 0.6;
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * 7 * f, y - alto - 2 + Math.sin(a) * 5 * f, 6 * f, 4 * f, a, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#f7e07a';
      g.beginPath();
      g.arc(x, y - alto - 2, 3.5 * f, 0, Math.PI * 2);
      g.fill();
      g.restore();
    } else if (tipo === 'maceta-grande' || tipo === 'cerezo') {
      const alto = H * (tipo === 'cerezo' ? 0.3 : 0.27);
      const tx = x + Math.sin(this.t) * 3, ty = y - alto;
      tallo(x, y, tx, ty, 14, 7, '#6b4a2c');
      tallo(tx, ty + alto * 0.25, tx - 40, ty + 4, -6, 4, '#6b4a2c');
      tallo(tx, ty + alto * 0.18, tx + 36, ty - 2, 6, 4, '#6b4a2c');
      const puntos = [[0, 0], [-40, 6], [36, 0], [-22, -18], [18, -22], [0, -30], [-50, -10], [48, -12], [-8, 12], [26, 14]];
      if (tipo === 'cerezo') {
        for (const [dx, dy] of puntos) {
          const r = 26 + ((dx * 7 + dy) % 6);
          g.fillStyle = k > 0.5 ? '#f5a9c4' : '#e9c6cf';
          g.beginPath();
          g.arc(tx + dx, ty + dy + caida * 18, r * (0.7 + k * 0.3), 0, Math.PI * 2);
          g.fill();
          g.fillStyle = 'rgba(255,255,255,.4)';
          g.beginPath();
          g.arc(tx + dx - 5, ty + dy - 5 + caida * 18, r * 0.35, 0, Math.PI * 2);
          g.fill();
        }
        if (k >= 1) for (let i = 0; i < 5; i++) { const fy = (this.t * 40 + i * 70) % 200; g.fillStyle = '#f5a9c4'; g.beginPath(); g.ellipse(tx - 60 + i * 30 + Math.sin(this.t * 2 + i) * 10, ty + fy, 4, 2.5, this.t + i, 0, Math.PI * 2); g.fill(); }
      } else {
        for (let i = 0; i < 60; i++) {
          const [dx, dy] = puntos[i % puntos.length];
          const a = i * 2.4;
          hoja(tx + dx + Math.cos(a) * 14, ty + dy + Math.sin(a) * 10 + caida * 16, a + brisa, 16, 4, i % 3 ? '#8fa77a' : '#6f8a5c');
        }
        if (k > 0.6) { g.fillStyle = '#3c3050'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(tx - 30 + i * 12, ty + 6 + (i % 2) * 8, 3, 4, 0, 0, Math.PI * 2); g.fill(); } }
      }
    } else if (tipo === 'monstera') {
      for (const [dx, s, alto, tam] of [[-6, -1, 0.2, 1.2], [6, 1, 0.24, 1.1], [0, -1, 0.3, 1], [2, 1, 0.14, 0.95]]) {
        const ex = x + s * (40 + caida * 30), ey = y - H * alto * (1 - caida * 0.35);
        tallo(x + dx, y, ex, ey, s * 16, 3);
        g.save();
        g.translate(ex, ey);
        g.rotate(s * (0.5 + caida) + brisa);
        const L = 62 * tam * (0.85 + k * 0.15);
        g.fillStyle = verde;
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(s * L * 0.2, -L * 0.6, s * L * 1.05, -L * 0.55, s * L * 1.1, 0);
        g.bezierCurveTo(s * L * 1.05, L * 0.55, s * L * 0.2, L * 0.6, 0, 0);
        g.fill();
        g.strokeStyle = 'rgba(243,230,207,.95)';
        g.lineWidth = 3.5;
        for (const f of [0.35, 0.6, 0.85]) { g.beginPath(); g.moveTo(s * L * f, -L * 0.5); g.lineTo(s * L * (f - 0.04), -L * 0.18); g.moveTo(s * L * f, L * 0.5); g.lineTo(s * L * (f - 0.04), L * 0.18); g.stroke(); }
        g.strokeStyle = oscuro;
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(s * L, 0);
        g.stroke();
        g.restore();
      }
    } else if (tipo === 'bonsai') {
      const tr = '#6b4527';
      g.strokeStyle = tr;
      g.lineCap = 'round';
      g.lineWidth = 14;
      g.beginPath();
      g.moveTo(x - 10, y);
      g.bezierCurveTo(x - 40, y - 40, x + 40, y - 60, x + 10, y - 100);
      g.stroke();
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(x + 8, y - 60);
      g.quadraticCurveTo(x + 50, y - 70, x + 70, y - 60);
      g.moveTo(x - 4, y - 40);
      g.quadraticCurveTo(x - 40, y - 44, x - 64, y - 30);
      g.stroke();
      for (const [cx2, cy2, r] of [[x + 10, y - 110, 34], [x + 74, y - 68, 26], [x - 66, y - 40, 26]]) {
        for (let i = 0; i < 7; i++) {
          const a = i / 7 * Math.PI * 2;
          g.fillStyle = i % 2 ? verde : oscuro;
          g.beginPath();
          g.ellipse(cx2 + Math.cos(a) * r * 0.55, cy2 + Math.sin(a) * r * 0.25 + caida * 10, r * 0.55 * (0.7 + k * 0.3), r * 0.35, 0, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.fillStyle = '#7da35a';
      for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x - 70 + i * 28, y - 4, 10, 4, 0, 0, Math.PI * 2); g.fill(); }
    } else if (tipo === 'huerto') {
      const C = this.rCont;
      for (let i = 0; i < 5; i++) {
        const px = C.x + C.ancho * (0.12 + i * 0.19);
        for (let j = 0; j < 6; j++) hoja(px, y, -Math.PI / 2 + (j - 2.5) * 0.4 + Math.sign(j - 2.5) * caida * 0.8 + brisa, 44 + (j % 2) * 12, 11, j % 2 ? verde : oscuro);
        const roja = `rgb(${Math.round(150 + k * 80)},${Math.round(170 - k * 120)},${Math.round(70 - k * 30)})`;
        for (const [dx, dy] of [[-12, -26], [11, -34], [0, -14]]) {
          g.fillStyle = roja;
          g.beginPath();
          g.arc(px + dx, y + dy + caida * 10, 9, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = 'rgba(255,255,255,.4)';
          g.beginPath();
          g.arc(px + dx - 2, y + dy - 2 + caida * 10, 2, 0, Math.PI * 2);
          g.fill();
        }
      }
    } else {
      const flores = tipo === 'jarron' ? [['#f2809a', -0.25, 0.3], ['#f5c84a', 0.2, 0.26], ['#f2809a', 0.05, 0.36]]
        : tipo === 'rosas' ? [['#c8102e', -0.3, 0.26], ['#d4183a', -0.1, 0.32], ['#c8102e', 0.1, 0.3], ['#b00c26', 0.3, 0.25], ['#d4183a', 0, 0.22]]
        : [['#e8323a', -0.32, 0.3], ['#f5c030', -0.12, 0.35], ['#8a4ad0', 0.08, 0.33], ['#ff8a3a', 0.28, 0.29], ['#e8323a', 0.18, 0.24]];
      for (const [col, a, alto] of flores) {
        const ang = a + Math.sign(a || 0.1) * caida + brisa;
        const L = H * alto;
        const ex = x + Math.sin(ang) * L, ey = y + H * 0.04 - Math.cos(ang) * L;
        tallo(x + a * 20, y + H * 0.05, ex, ey, a * 30, 3);
        if (tipo === 'tulipanes') hoja(x + a * 20, y + H * 0.02, -Math.PI / 2 + ang * 1.4, L * 0.55, 7);
        else if (tipo === 'rosas') { hoja((x + ex) / 2, (y + ey) / 2, ang - 2.2, 16, 6); hoja((x + ex) / 2, (y + ey) / 2 + 12, ang - 0.9, 14, 5); }
        g.save();
        g.translate(ex, ey);
        g.rotate(ang);
        const f = (0.85 + k * 0.15) * 1.5;
        g.scale(f, f);
        if (tipo === 'tulipanes') {
          g.fillStyle = col;
          g.beginPath();
          g.moveTo(-11, -4);
          g.quadraticCurveTo(-13, 12, 0, 13);
          g.quadraticCurveTo(13, 12, 11, -4);
          g.lineTo(6, -14);
          g.lineTo(2, -4);
          g.lineTo(-2, -15);
          g.lineTo(-6, -4);
          g.closePath();
          g.fill();
          g.fillStyle = 'rgba(255,255,255,.25)';
          g.fillRect(-7, -2, 3, 10);
        } else if (tipo === 'rosas') {
          g.fillStyle = col;
          g.beginPath();
          g.arc(0, 0, 12, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = 'rgba(80,0,10,.5)';
          g.lineWidth = 1.5;
          for (const r of [9, 5.5, 2.5]) { g.beginPath(); g.arc(1, -1, r, 0.6, Math.PI * 1.8); g.stroke(); }
          g.fillStyle = oscuro;
          g.beginPath();
          g.moveTo(-8, 8); g.lineTo(0, 15); g.lineTo(8, 8); g.fill();
        } else {
          for (let i = 0; i < 5; i++) { const aa = i / 5 * Math.PI * 2; g.fillStyle = col; g.beginPath(); g.ellipse(Math.cos(aa) * 9, Math.sin(aa) * 9, 8, 5, aa, 0, Math.PI * 2); g.fill(); }
          g.fillStyle = '#f7e07a';
          g.beginPath();
          g.arc(0, 0, 5, 0, Math.PI * 2);
          g.fill();
        }
        g.restore();
      }
    }
  }

  iniciar_regar() {
    this.emojiPuntero = '';
    const W = this.w, H = this.h;
    const TIPOS = {
      planta: { tipo: 'maceta', w: 0.5, alto: 0.15, color: '#c96f4a', n: 4 },
      cactus: { tipo: 'maceta', w: 0.56, alto: 0.17, color: '#c4612f', n: 4 },
      'maceta-grande': { tipo: 'maceta', w: 0.6, alto: 0.19, color: '#b85f38', n: 5 },
      monstera: { tipo: 'maceta', w: 0.56, alto: 0.15, color: '#efe6d6', n: 5 },
      cerezo: { tipo: 'cesta', w: 0.5, alto: 0.15, color: '#c9a36a', n: 4 },
      bonsai: { tipo: 'bandeja', w: 0.82, alto: 0.07, color: '#6e3f22', n: 6 },
      huerto: { tipo: 'jardinera', w: 0.88, alto: 0.13, color: '#9c6a3c', n: 6 },
      jarron: { tipo: 'jarron', w: 0.3, alto: 0.25, color: '#5d7894', n: 3, boca: 0.5 },
      rosas: { tipo: 'cilindro', w: 0.3, alto: 0.2, color: '#f4f2ee', n: 3, boca: 0.9 },
      tulipanes: { tipo: 'cristal', w: 0.3, alto: 0.22, color: '#bfe0f0', n: 3, boca: 0.85 }
    };
    const ids = Object.keys(TIPOS);
    const id = this.datos && TIPOS[this.datos.planta] ? this.datos.planta : ids[Math.floor(Math.random() * ids.length)];
    const def = { ...TIPOS[id] };
    if (this.datos && this.datos.color) def.color = this.datos.color;
    this.rPlanta = id;
    this.rDef = def;
    const ancho = def.w * W;
    const base = H * 0.86;
    const arriba = base - def.alto * H;
    const boca = ancho * (def.boca || 1);
    this.rCont = { x: W / 2 - ancho / 2, ancho, base, arriba };
    this.rTierra = { x: W / 2 - boca / 2 + (def.boca ? 0 : ancho * 0.04), y: arriba + 2, w: def.boca ? boca : ancho * 0.92 };
    const n = def.n;
    this.rTrozos = Array.from({ length: n }, () => 0);
    this.rCharco = Array.from({ length: n }, () => false);
    this.rGotas = [];
    this.rAgua = this.datos && typeof this.datos.agua === 'number' ? this.datos.agua : 1;
    this.aguaRestante = this.rAgua;
    this.rSin = false;
    this.rLata = { x: W * 0.62, y: H * 0.36 };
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
    paredBonita(g, W, H, 0);
    g.save();
    g.beginPath();
    g.rect(0, H * 0.84, W, H * 0.16);
    g.clip();
    sueloMadera(g, W, H, 0);
    g.restore();
    rodapie(g, W, H * 0.84 - 26);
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
    const listos = this.rTrozos.filter(v => v >= 1).length;
    this.dibujarMaceta(g, listos / n);
    g.fillStyle = 'rgba(90,170,230,.9)';
    for (const d of this.rGotas) {
      g.beginPath();
      g.arc(d.x, d.y, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    this.dibujarRegadera(g, L.x, L.y, this.rAng, this.rAgua);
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
    this.vCapa = null;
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
    if (!this.vCapa) {
      this.vCapa = document.createElement('canvas');
      this.vCapa.width = this.vCols;
      this.vCapa.height = this.vFilas;
      this.vDatos = this.vCapa.getContext('2d').createImageData(this.vCols, this.vFilas);
    }
    const D = this.vDatos.data;
    for (let i = 0; i < this.vSucio.length; i++) {
      const s = this.vSucio[i];
      resto += Math.max(0, s);
      const ruido = ((i * 2654435761) >>> 0) % 40;
      D[i * 4] = 118 + ruido * 0.5;
      D[i * 4 + 1] = 104 + ruido * 0.4;
      D[i * 4 + 2] = 82 + ruido * 0.2;
      D[i * 4 + 3] = this.vDuro[i] ? 0 : Math.round(Math.min(0.72, Math.max(0, s) * 0.62) * 255);
    }
    this.vCapa.getContext('2d').putImageData(this.vDatos, 0, 0);
    g.save();
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.beginPath();
    g.rect(v.x, v.y, v.w, v.h);
    g.clip();
    g.drawImage(this.vCapa, v.x, v.y, this.vCols * T, this.vFilas * T);
    for (const c of this.vCacas) {
      let suma = 0, n = 0;
      for (let i = 0; i < this.vSucio.length; i++) if (this.vDuro[i]) {
        const x = v.x + (i % this.vCols + 0.5) * T, y = v.y + (Math.floor(i / this.vCols) + 0.5) * T;
        if (Math.hypot(x - c.x, (y - c.y) * 1.2) < 34) { suma += Math.max(0, this.vSucio[i]) / 3; n++; }
      }
      const al = n ? suma / n : 0;
      if (al <= 0.01) continue;
      g.globalAlpha = Math.min(1, al * 1.3);
      g.fillStyle = '#f4f2ea';
      g.beginPath();
      for (let k = 0; k <= 24; k++) {
        const an = k / 24 * Math.PI * 2;
        const r = 22 + Math.sin(an * 5 + c.x) * 6 + Math.sin(an * 3) * 4;
        const px = c.x + Math.cos(an) * r, py = c.y + Math.sin(an) * r * 0.85;
        if (k) g.lineTo(px, py); else g.moveTo(px, py);
      }
      g.fill();
      g.fillRect(c.x - 5, c.y + 10, 9, 26);
      g.beginPath();
      g.arc(c.x - 0.5, c.y + 37, 5.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(140,140,120,.55)';
      g.beginPath();
      g.ellipse(c.x + 3, c.y - 2, 9, 6, 0.4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(60,60,50,.6)';
      g.beginPath();
      g.arc(c.x + 4, c.y - 3, 3.5, 0, Math.PI * 2);
      g.fill();
      g.globalAlpha = 1;
    }
    for (let i = 0; i < this.vEspuma.length; i++) {
      if (!this.vEspuma[i]) continue;
      const x = v.x + (i % this.vCols + 0.5) * T + Math.sin(i * 7.1) * 11;
      const y = v.y + (Math.floor(i / this.vCols) + 0.5) * T + Math.cos(i * 3.3) * 11;
      const r = 7 + (i % 3) * 2;
      g.fillStyle = 'rgba(255,255,255,.82)';
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(150,195,225,.7)';
      g.lineWidth = 1;
      g.stroke();
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(x - r * 0.35, y - r * 0.35, r * 0.25, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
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
      g.fillStyle = 'rgba(0,0,0,.18)';
      g.beginPath();
      g.roundRect(-58, 2, 120, 8, 4);
      g.fill();
      const gm = g.createLinearGradient(0, -2, 0, 56);
      gm.addColorStop(0, '#3a7fc4');
      gm.addColorStop(1, '#245a8e');
      g.fillStyle = gm;
      g.beginPath();
      g.roundRect(-7, -4, 14, 60, 6);
      g.fill();
      const gr = g.createLinearGradient(0, -14, 0, 0);
      gr.addColorStop(0, '#d9dee2');
      gr.addColorStop(1, '#8b949b');
      g.fillStyle = gr;
      g.beginPath();
      g.roundRect(-62, -14, 124, 12, 4);
      g.fill();
      g.fillStyle = '#1a1a1a';
      g.beginPath();
      g.roundRect(-62, -3, 124, 5, 2);
      g.fill();
      g.restore();
    }
  }

  iniciar_polvo() {
    const w = this.w, h = this.h;
    this.superficie = Math.random() < 0.5 ? 'mesa' : 'suelo';
    const zona = this.superficie === 'mesa'
      ? { x: w * 0.07, y: h * 0.2, w: w * 0.86, h: h * 0.66 }
      : { x: 0, y: h * 0.12, w, h: h * 0.88 };
    this.zona = zona;
    const capa = document.createElement('canvas');
    capa.width = w;
    capa.height = h;
    const c = capa.getContext('2d');
    c.save();
    c.beginPath();
    c.roundRect(zona.x + 6, zona.y + 6, zona.w - 12, zona.h - 12, 14);
    c.clip();
    for (let i = 0; i < 140; i++) {
      const x = zona.x + Math.random() * zona.w, y = zona.y + Math.random() * zona.h;
      const r = 30 + Math.random() * 70;
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      const a = 0.22 + Math.random() * 0.25;
      g.addColorStop(0, `rgba(196,190,180,${a})`);
      g.addColorStop(1, 'rgba(196,190,180,0)');
      c.fillStyle = g;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 2600; i++) {
      const x = zona.x + Math.random() * zona.w, y = zona.y + Math.random() * zona.h;
      const v = 170 + Math.random() * 60;
      c.fillStyle = `rgba(${v},${v - 6},${v - 14},${0.35 + Math.random() * 0.5})`;
      c.fillRect(x, y, 1 + Math.random() * 2.2, 1 + Math.random() * 2.2);
    }
    c.strokeStyle = 'rgba(215,210,200,.5)';
    c.lineWidth = 0.8;
    for (let i = 0; i < 70; i++) {
      const x = zona.x + Math.random() * zona.w, y = zona.y + Math.random() * zona.h;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + (Math.random() - 0.5) * 20, y + (Math.random() - 0.5) * 20, x + (Math.random() - 0.5) * 26, y + (Math.random() - 0.5) * 26);
      c.stroke();
    }
    c.restore();
    this.capaPolvo = capa;
    this.muestra = document.createElement('canvas');
    this.muestra.width = 96;
    this.muestra.height = 96;
    this.restos = [];
    this.tPista = 0;
    this.pelusas = Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => ({
      x: zona.x + zona.w * (0.15 + Math.random() * 0.7), y: zona.y + zona.h * (0.15 + Math.random() * 0.7),
      vx: 0, vy: 0, r: 15 + Math.random() * 9, giro: Math.random() * 6, viva: true, t: 0,
      fibras: Array.from({ length: 26 }, () => [Math.random() * Math.PI * 2, 0.4 + Math.random() * 0.75, (Math.random() - 0.5) * 1.6])
    }));
    const tesoros = [['🪙', 'una moneda perdida'], ['🔑', 'la llave que buscabais'], ['🧷', 'un imperdible'], ['🧩', 'la pieza del puzle'], ['💍', '¡un anillo!'], ['🎲', 'un dado']];
    const [emoji, nombre] = tesoros[Math.floor(Math.random() * tesoros.length)];
    this.tesoro = Math.random() < 0.6 ? { emoji, nombre, x: zona.x + zona.w * (0.2 + Math.random() * 0.6), y: zona.y + zona.h * (0.2 + Math.random() * 0.6), visto: false } : null;
    this.inicialPolvo = this.contarPolvo();
    this.tMuestra = 0;
    this.emojiPuntero = '🧽';
  }

  contarPolvo() {
    const m = this.muestra.getContext('2d', { willReadFrequently: true });
    m.clearRect(0, 0, 96, 96);
    m.drawImage(this.capaPolvo, 0, 0, 96, 96);
    const datos = m.getImageData(0, 0, 96, 96).data;
    let n = 0;
    this.restos = [];
    for (let i = 3; i < datos.length; i += 4) {
      if (datos[i] > 26) {
        n++;
        const k = (i - 3) / 4;
        if (this.restos.length < 400) this.restos.push({ x: ((k % 96) + 0.5) * this.w / 96, y: (Math.floor(k / 96) + 0.5) * this.h / 96 });
      }
    }
    if (this.tesoro && !this.tesoro.visto) {
      const tx = Math.floor(this.tesoro.x / this.w * 96), ty = Math.floor(this.tesoro.y / this.h * 96);
      let tapado = 0;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) tapado += datos[((ty + dy) * 96 + tx + dx) * 4 + 3] || 0;
      if (tapado < 9 * 40 && this.inicialPolvo) {
        this.tesoro.visto = true;
        this.flotar(this.tesoro.x, this.tesoro.y - 40, `¡${this.tesoro.nombre}!`, '#d69a00');
        for (let k = 0; k < 8; k++) this.chispa(this.tesoro.x, this.tesoro.y, '✨', 120);
        this.sonido.tono && this.sonido.tono(1319, 0, 0.1, { tipo: 'sine', volumen: 0.05 });
        this.sonido.tono && this.sonido.tono(1760, 0.08, 0.16, { tipo: 'sine', volumen: 0.05 });
      }
    }
    return n;
  }

  mover_polvo(p) {
    if (!this.pulsado) return;
    const c = this.capaPolvo.getContext('2d');
    c.globalCompositeOperation = 'destination-out';
    c.lineCap = 'round';
    c.lineWidth = 92;
    c.strokeStyle = 'rgba(0,0,0,.85)';
    c.beginPath();
    c.moveTo(this.anterior.x, this.anterior.y);
    c.lineTo(p.x, p.y);
    c.stroke();
    c.globalCompositeOperation = 'source-over';
    const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
    if (d > 2 && Math.random() < 0.55) this.particulas.push({ x: p.x + (Math.random() - 0.5) * 50, y: p.y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 50, vy: -30 - Math.random() * 30, vida: 0.9, r: 2 + Math.random() * 3.5, color: 'rgba(200,194,184,.7)', sinGravedad: true });
    for (const q of this.pelusas) {
      if (!q.viva) continue;
      const dq = Math.hypot(q.x - p.x, q.y - p.y);
      if (dq < q.r + 26) {
        q.viva = false;
        q.t = 0;
        this.sonido.pop();
        this.flotar(q.x, q.y - 30, '¡Pelusa!', '#8a7f72');
        for (let k = 0; k < 6; k++) this.particulas.push({ x: q.x, y: q.y, vx: (Math.random() - 0.5) * 160, vy: (Math.random() - 0.5) * 160, vida: 0.8, r: 3 + Math.random() * 4, color: 'rgba(190,184,175,.8)', sinGravedad: true });
      } else if (dq < 120) {
        const f = (120 - dq) / 120 * 300;
        q.vx += (q.x - p.x) / dq * f * 0.016;
        q.vy += (q.y - p.y) / dq * f * 0.016;
      }
    }
  }

  abajo_polvo(p) {
    this.mover_polvo(p);
  }

  paso_polvo(dt) {
    const ctx = this.ctx, w = this.w, h = this.h, z = this.zona;
    if (this.superficie === 'mesa') {
      sueloMadera(ctx, w, h, 0);
      ctx.fillStyle = 'rgba(0,0,0,.25)';
      ctx.beginPath();
      ctx.roundRect(z.x + 6, z.y + 14, z.w, z.h, 18);
      ctx.fill();
      const g = ctx.createLinearGradient(z.x, z.y, z.x + z.w, z.y + z.h);
      g.addColorStop(0, '#4a2d1c');
      g.addColorStop(0.5, '#5b3824');
      g.addColorStop(1, '#3f2616');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(z.x, z.y, z.w, z.h, 18);
      ctx.fill();
      ctx.strokeStyle = 'rgba(30,15,5,.25)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 9; i++) {
        ctx.beginPath();
        const yy = z.y + (z.h * i) / 9;
        ctx.moveTo(z.x + 10, yy);
        ctx.bezierCurveTo(z.x + z.w * 0.3, yy + 8, z.x + z.w * 0.7, yy - 8, z.x + z.w - 10, yy);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,230,200,.18)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(z.x + 3, z.y + 3, z.w - 6, z.h - 6, 16);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.06)';
      ctx.beginPath();
      ctx.moveTo(z.x + z.w * 0.55, z.y);
      ctx.lineTo(z.x + z.w * 0.8, z.y);
      ctx.lineTo(z.x + z.w * 0.4, z.y + z.h);
      ctx.lineTo(z.x + z.w * 0.15, z.y + z.h);
      ctx.fill();
    } else {
      sueloMadera(ctx, w, h, 1);
      const g = ctx.createLinearGradient(0, 0, 0, h * 0.3);
      g.addColorStop(0, 'rgba(10,5,0,.8)');
      g.addColorStop(1, 'rgba(10,5,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h * 0.3);
      ctx.fillStyle = '#3b2a20';
      ctx.fillRect(0, 0, w, h * 0.1);
      ctx.fillStyle = '#2a1d16';
      for (const x of [w * 0.06, w * 0.9]) ctx.fillRect(x, h * 0.08, 18, h * 0.07);
    }
    if (this.tesoro) {
      ctx.font = '34px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.tesoro.emoji, this.tesoro.x, this.tesoro.y);
    }
    ctx.drawImage(this.capaPolvo, 0, 0, w, h);
    for (const q of this.pelusas) {
      if (q.viva) {
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.vx *= Math.pow(0.12, dt);
        q.vy *= Math.pow(0.12, dt);
        q.giro += (q.vx + q.vy) * dt * 0.03 + dt * 0.3;
        q.x = Math.max(z.x + q.r, Math.min(z.x + z.w - q.r, q.x));
        q.y = Math.max(z.y + q.r, Math.min(z.y + z.h - q.r, q.y));
      } else q.t += dt;
      const k = q.viva ? 1 : Math.max(0, 1 - q.t * 3);
      if (k <= 0) continue;
      ctx.save();
      ctx.translate(q.x, q.y);
      ctx.rotate(q.giro);
      ctx.scale(k, k);
      ctx.fillStyle = 'rgba(160,152,142,.55)';
      ctx.beginPath();
      ctx.arc(0, 0, q.r * 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(205,198,188,.85)';
      ctx.lineWidth = 1.2;
      for (const [a, d, cu] of q.fibras) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * q.r * 0.2, Math.sin(a) * q.r * 0.2);
        ctx.quadraticCurveTo(Math.cos(a + cu) * q.r * d * 0.8, Math.sin(a + cu) * q.r * d * 0.8, Math.cos(a) * q.r * d * 1.25, Math.sin(a) * q.r * d * 1.25);
        ctx.stroke();
      }
      ctx.restore();
    }
    this.tMuestra += dt;
    const vivas = this.pelusas.filter(q => q.viva).length;
    if (this.tMuestra > 0.25) {
      this.tMuestra = 0;
      const n = this.contarPolvo();
      const resto = n / Math.max(1, this.inicialPolvo);
      if (resto < 0.03 && n > 0 && !this.rematando) {
        this.rematando = true;
        this.restos.slice(0, 12).forEach((r, i) => setTimeout(() => this.chispa(r.x, r.y, '✨', 50), i * 40));
        this.sonido.tono && this.sonido.tono(1568, 0, 0.12, { tipo: 'sine', volumen: 0.05 });
        setTimeout(() => { const c = this.capaPolvo.getContext('2d'); c.clearRect(0, 0, this.w, this.h); this.rematando = false; }, 380);
      }
      this.limpio = n === 0 ? 1 : Math.min(0.99, 1 - resto);
    }
    const total = this.pelusas.length;
    this.progreso = (this.limpio || 0) >= 1 && !vivas ? 1 : Math.min(0.99, (this.limpio || 0) * 0.82 + (1 - vivas / total) * 0.18);
    this.tPista += dt;
    if ((this.limpio || 0) > 0.9 && this.tPista > 0.8) {
      this.tPista = 0;
      const q = this.pelusas.find(x => x.viva);
      if (q) this.flotar(q.x, q.y - 36, '¡Y la pelusa!', '#8a7f72');
      else if (this.restos.length && (this.limpio || 0) < 1) {
        const r = this.restos[Math.floor(Math.random() * this.restos.length)];
        this.chispa(r.x, r.y, '✨', 40);
      }
    }
  }

  iniciar_barro() {
    const w = this.w, h = this.h;
    const tipos = ['gato', 'zapatos', 'salpicones'];
    this.tipoBarro = tipos[Math.floor(Math.random() * tipos.length)];
    this.manchas = [];
    this.rastro = [];
    this.mojado = document.createElement('canvas');
    this.mojado.width = this.w;
    this.mojado.height = this.h;
    const R = () => Array.from({ length: 6 }, () => Math.random());
    if (this.tipoBarro === 'gato') {
      const x0 = w * (0.15 + Math.random() * 0.2), y0 = h * 0.88;
      const x1 = w * (0.65 + Math.random() * 0.2), y1 = h * 0.2;
      const ang = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
      const n = 9;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1);
        const lado = i % 2 ? 1 : -1;
        const nx = Math.cos(ang - Math.PI / 2 + Math.PI / 2), ny = Math.sin(ang);
        this.manchas.push({ forma: 'gato', x: x0 + (x1 - x0) * k + nx * lado * 16 + Math.sin(k * 5) * 20, y: y0 + (y1 - y0) * k + ny * lado * 16, r: 30, ang: ang + (Math.random() - 0.5) * 0.3, sucio: 1, R: R(), k: 1.15 });
      }
    } else if (this.tipoBarro === 'zapatos') {
      const xc = w * (0.4 + Math.random() * 0.2);
      const n = 6;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1);
        const lado = i % 2 ? 1 : -1;
        this.manchas.push({ forma: 'zapato', izq: lado < 0, x: xc + lado * 34 + Math.sin(k * 3) * 30, y: h * 0.86 - k * h * 0.64, r: 40, ang: (Math.random() - 0.5) * 0.25 + lado * 0.08, sucio: 1, R: R(), k: 1.15 });
      }
    } else {
      for (let i = 0; i < 4; i++) {
        this.manchas.push({ forma: 'salpicon', x: w * (0.2 + Math.random() * 0.6), y: h * (0.26 + i * 0.17 + Math.random() * 0.06), r: 40 + Math.random() * 22, ang: Math.random() * 6, sucio: 1, R: R(), k: 1 });
      }
    }
    this.emojiPuntero = '🧽';
  }

  mover_barro(p) {
    if (!this.pulsado) return;
    const d = Math.hypot(p.x - this.anterior.x, p.y - this.anterior.y);
    if (d > 1) this.rastro.push({ a: { ...this.anterior }, b: { ...p }, t: 0 });
    for (const m of this.manchas) {
      if (m.sucio <= 0) continue;
      if (Math.hypot(p.x - m.x, p.y - m.y) < m.r * 1.35) {
        m.sucio = Math.max(0, m.sucio - d / (m.r * 4.2));
        if (Math.random() < 0.45) this.particulas.push({ x: p.x + (Math.random() - 0.5) * 40, y: p.y + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 40, vy: -60, vida: 1, r: 3 + Math.random() * 6, color: 'rgba(235,245,255,.85)' });
        if (m.sucio === 0) {
          this.sonido.pop();
          for (let k = 0; k < 5; k++) this.chispa(m.x, m.y, '🫧', 140);
        }
      }
    }
  }

  paso_barro(dt) {
    const ctx = this.ctx;
    sueloMadera(ctx, this.w, this.h, 0);
    const mo = this.mojado.getContext('2d');
    mo.globalCompositeOperation = 'destination-out';
    mo.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 1.1)})`;
    mo.fillRect(0, 0, this.w, this.h);
    mo.globalCompositeOperation = 'source-over';
    mo.lineCap = 'round';
    mo.lineJoin = 'round';
    for (const r of this.rastro) {
      mo.strokeStyle = 'rgba(70,45,25,.25)';
      mo.lineWidth = 60;
      mo.beginPath();
      mo.moveTo(r.a.x, r.a.y);
      mo.lineTo(r.b.x, r.b.y);
      mo.stroke();
    }
    this.rastro = [];
    ctx.globalAlpha = 0.55;
    ctx.drawImage(this.mojado, 0, 0, this.w, this.h);
    ctx.globalAlpha = 1;
    for (const m of this.manchas) {
      if (m.sucio <= 0) continue;
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.ang);
      const capas = [['#3d2614', 1.06, 0, 0], ['#5e3d22', 1, 0, 0], ['#7a5232', 0.55, -3, -3]];
      for (const [col, s, ox, oy] of capas) {
        ctx.globalAlpha = Math.min(1, m.sucio * 1.25) * (col === '#7a5232' ? 0.5 : 0.92);
        ctx.fillStyle = col;
        ctx.save();
        ctx.translate(ox, oy);
        if (m.forma === 'gato') huellaGato(ctx, m.k * s);
        else if (m.forma === 'zapato') huellaZapato(ctx, m.k * s, m.izq);
        else { ctx.scale(s, s); salpicon(ctx, m.R, m.r); }
        ctx.restore();
      }
      ctx.globalAlpha = Math.min(1, m.sucio * 1.25) * 0.18;
      ctx.fillStyle = '#fff6e8';
      ctx.beginPath();
      ctx.ellipse(-m.r * 0.18, -m.r * 0.22, m.r * 0.12, m.r * 0.05, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if (!this.rematando && this.manchas.every(m => m.sucio < 0.12) && this.manchas.some(m => m.sucio > 0)) this.rematar(this.manchas, 'sucio');
    const quedan = this.manchas.some(m => m.sucio > 0);
    this.progreso = quedan ? Math.min(0.99, 1 - this.manchas.reduce((s, m) => s + m.sucio, 0) / this.manchas.length) : 1;
  }

  iniciar_telarana() {
    const w = this.w, h = this.h;
    const cx = w * (0.4 + Math.random() * 0.2);
    const cy = h * (0.42 + Math.random() * 0.1);
    const R = Math.min(w, h) * (0.36 + Math.random() * 0.06);
    const radios = 7 + Math.floor(Math.random() * 3);
    const anillos = Math.random() < 0.5 ? [0.22, 0.42, 0.62, 0.8, 0.96] : [0.28, 0.52, 0.76, 0.97];
    const largo = Array.from({ length: radios }, () => 0.85 + Math.random() * 0.3);
    const ang0 = Math.random() * 0.5;
    const pt = (k, a) => {
      const i = ((a % radios) + radios) % radios;
      const an = ang0 + a * Math.PI * 2 / radios - Math.PI / 2;
      return { x: cx + Math.cos(an) * R * k * largo[i], y: cy + Math.sin(an) * R * k * largo[i] };
    };
    this.centroTela = { x: cx, y: cy };
    this.hilos = [];
    for (let a = 0; a < radios; a++) this.hilos.push({ a: { x: cx, y: cy }, b: pt(1.18, a), roto: false, caida: 0, curva: 0 });
    for (const k of anillos) {
      for (let a = 0; a < radios; a++) this.hilos.push({ a: pt(k, a), b: pt(k, a + 1), roto: false, caida: 0, curva: 0.16, gotas: Math.random() < 0.3 ? [0.3 + Math.random() * 0.4] : [] });
    }
    this.arana = { x: cx, y: cy, huye: false, hiloY: cy };
    const anillo = this.hilos.filter(hh => hh.curva).filter((_, i) => i % 3 === 1);
    const hh = anillo[Math.floor(Math.random() * anillo.length)];
    this.moscaTela = Math.random() < 0.6 && hh ? { x: (hh.a.x + hh.b.x) / 2, y: (hh.a.y + hh.b.y) / 2, libre: false, t: 0, vx: 0, vy: 0 } : null;
    this.emojiPuntero = '🪶';
  }

  puntoHilo(hh, k) {
    const mx = (hh.a.x + hh.b.x) / 2, my = (hh.a.y + hh.b.y) / 2;
    const c = this.centroTela;
    const qx = mx + (c.x - mx) * hh.curva, qy = my + (c.y - my) * hh.curva;
    const u = 1 - k;
    return { x: u * u * hh.a.x + 2 * u * k * qx + k * k * hh.b.x, y: u * u * hh.a.y + 2 * u * k * qy + k * k * hh.b.y, qx, qy };
  }

  mover_telarana(p) {
    if (!this.pulsado) return;
    for (const hh of this.hilos) {
      if (hh.roto) continue;
      const m = this.puntoHilo(hh, 0.5);
      if (cortan(this.anterior, p, hh.a, m) || cortan(this.anterior, p, m, hh.b)) {
        hh.roto = true;
        this.sonido.tic();
        if (Math.random() < 0.4) this.chispa(m.x, m.y, '✨', 100);
      }
    }
  }

  paso_telarana(dt) {
    const ctx = this.ctx;
    rincon(ctx, this.w, this.h);
    ctx.lineCap = 'round';
    for (const hh of this.hilos) {
      let dy = 0;
      if (hh.roto) {
        hh.caida += dt;
        if (hh.caida > 1) continue;
        ctx.globalAlpha = 1 - hh.caida;
        dy = hh.caida * hh.caida * 420;
      }
      const m = this.puntoHilo(hh, 0.5);
      ctx.strokeStyle = 'rgba(255,255,255,.95)';
      ctx.lineWidth = hh.curva ? 1.6 : 2.2;
      ctx.beginPath();
      ctx.moveTo(hh.a.x, hh.a.y + dy);
      if (hh.curva) ctx.quadraticCurveTo(m.qx, m.qy + dy + (hh.roto ? 30 * hh.caida : 0), hh.b.x, hh.b.y + dy);
      else ctx.lineTo(hh.b.x, hh.b.y + dy);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(120,110,90,.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hh.a.x + 2, hh.a.y + 3 + dy);
      if (hh.curva) ctx.quadraticCurveTo(m.qx + 2, m.qy + 3 + dy, hh.b.x + 2, hh.b.y + 3 + dy);
      else ctx.lineTo(hh.b.x + 2, hh.b.y + 3 + dy);
      ctx.stroke();
      if (!hh.roto && hh.gotas) {
        for (const k of hh.gotas) {
          const g = this.puntoHilo(hh, k);
          ctx.fillStyle = 'rgba(200,230,255,.85)';
          ctx.beginPath();
          ctx.arc(g.x, g.y + 2, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255,255,255,${0.6 + Math.sin(this.t * 3 + k * 9) * 0.4})`;
          ctx.beginPath();
          ctx.arc(g.x - 1, g.y + 1, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    const rotos = this.hilos.filter(hh => hh.roto).length;
    if (rotos / this.hilos.length > 0.88 && !this.rematando) {
      this.rematando = true;
      this.sonido.tono && this.sonido.tono(1568, 0, 0.12, { tipo: 'sine', volumen: 0.05 });
      this.hilos.filter(hh => !hh.roto).forEach((hh, i) => setTimeout(() => { hh.roto = true; const m = this.puntoHilo(hh, 0.5); this.chispa(m.x, m.y, '✨', 60); }, i * 60));
    }
    this.progreso = rotos / this.hilos.length;
    const mo = this.moscaTela;
    if (mo) {
      if (!mo.libre) {
        const cerca = this.hilos.filter(hh => !hh.roto && Math.hypot(this.puntoHilo(hh, 0.5).x - mo.x, this.puntoHilo(hh, 0.5).y - mo.y) < 45).length;
        if (cerca === 0) {
          mo.libre = true;
          mo.vx = (Math.random() < 0.5 ? -1 : 1) * 160;
          mo.vy = -220;
          this.flotar(mo.x, mo.y - 30, '¡Gracias! 🪰', '#3a8f5a');
        }
      } else {
        mo.t += dt;
        mo.x += (mo.vx + Math.sin(mo.t * 20) * 120) * dt;
        mo.y += (mo.vy + Math.cos(mo.t * 17) * 120) * dt;
      }
      if (mo.y > -40) {
        ctx.save();
        ctx.translate(mo.x, mo.y);
        if (!mo.libre) ctx.rotate(Math.sin(this.t * 18) * 0.25);
        mosca(ctx, 0, 0, mo.libre ? this.t : this.t * 0.3 + (Math.sin(this.t * 4) > 0.6 ? this.t : 0), 1.1);
        ctx.restore();
      }
    }
    const a = this.arana;
    if (this.progreso > 0.45) a.huye = true;
    if (a.huye) {
      a.y -= dt * 420;
    } else {
      a.x = this.centroTela.x + Math.sin(this.t * 1.3) * 3;
      a.y = this.centroTela.y + Math.cos(this.t * 0.9) * 2;
    }
    if (a.y > -60) {
      if (a.huye) {
        ctx.strokeStyle = 'rgba(255,255,255,.9)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, 0);
        ctx.lineTo(a.x, a.y);
        ctx.stroke();
      }
      arana(ctx, a.x, a.y, a.huye ? this.t * 3 : this.t, 1.15);
    }
  }

  iniciar_bichos() {
    const w = this.w, h = this.h;
    this.hormigas = [];
    this.muertas = 0;
    this.escapadas = 0;
    this.meta = 15;
    this.tAparecer = 0.4;
    this.nubes = [];
    this.emojiPuntero = '🧴';
    const izq = Math.random() < 0.5;
    this.agujero = { x: izq ? w * 0.12 : w * 0.88, y: h * (0.78 + Math.random() * 0.08) };
    this.comida = { x: izq ? w * (0.6 + Math.random() * 0.2) : w * (0.2 + Math.random() * 0.2), y: h * (0.26 + Math.random() * 0.12), tipo: Math.random() < 0.5 ? 'azucar' : 'galleta', resto: 1 };
  }

  abajo_bichos(p) {
    rociada(this.nubes, p.x, p.y);
    this.sonido.ruido(0.16, { volumen: 0.05, freq: 3200, q: 0.5 });
    let n = 0;
    for (const hh of this.hormigas) {
      if (!hh.viva) continue;
      if (Math.hypot(hh.x - p.x, hh.y - p.y) < 66) {
        hh.viva = false;
        hh.t = 0;
        this.muertas++;
        n++;
      }
    }
    if (n) {
      this.sonido.pop();
      if (n > 1) this.flotar(p.x, p.y - 40, n > 2 ? `¡x${n}!` : '¡Doble!', '#d69a00');
    }
  }

  paso_bichos(dt) {
    const ctx = this.ctx, A = this.agujero, C = this.comida;
    sueloMadera(ctx, this.w, this.h, 0);
    ctx.save();
    ctx.translate(A.x, A.y);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 26, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a0f08';
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(-12, -11, 0, -9);
    ctx.quadraticCurveTo(14, -12, 21, 1);
    ctx.quadraticCurveTo(8, 10, -4, 8);
    ctx.quadraticCurveTo(-16, 8, -20, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,25,15,.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(20, 0); ctx.lineTo(34, -6); ctx.lineTo(44, -4);
    ctx.moveTo(-19, 1); ctx.lineTo(-32, 7);
    ctx.stroke();
    ctx.restore();
    if (C.resto > 0) {
      ctx.save();
      ctx.translate(C.x, C.y);
      const s = 0.55 + C.resto * 0.45;
      ctx.scale(s, s);
      ctx.fillStyle = 'rgba(0,0,0,.2)';
      ctx.beginPath();
      ctx.ellipse(4, 18, 30, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      if (C.tipo === 'azucar') {
        ctx.fillStyle = '#fffdf6';
        ctx.strokeStyle = '#d9d2c2';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-20, -14, 36, 30, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ece6d8';
        ctx.beginPath();
        ctx.moveTo(16, -14); ctx.lineTo(24, -8); ctx.lineTo(24, 20); ctx.lineTo(16, 16);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.9)';
        for (let i = 0; i < 7; i++) ctx.fillRect(-16 + (i * 11) % 30, -10 + (i * 7) % 22, 2, 2);
      } else {
        ctx.fillStyle = '#c98b45';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0.3, Math.PI * 2 - 0.2);
        ctx.lineTo(10, 4);
        ctx.fill();
        ctx.fillStyle = '#5a3418';
        for (const [x, y] of [[-8, -6], [6, -10], [-2, 8], [10, 8], [-12, 6]]) {
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      ctx.fillStyle = C.tipo === 'azucar' ? '#fffaf0' : '#c98b45';
      for (let i = 0; i < 9; i++) ctx.fillRect(C.x - 34 + ((i * 23) % 70), C.y + 16 + ((i * 13) % 20), 3, 3);
    }
    this.tAparecer -= dt;
    const vivas = this.hormigas.filter(hh => hh.viva).length;
    if (this.tAparecer <= 0 && vivas < 7 && this.muertas + vivas < this.meta) {
      this.tAparecer = 0.5 + Math.random() * 0.35;
      this.hormigas.push({ x: A.x, y: A.y, ang: 0, fase: Math.random() * 6, viva: true, t: 0, vuelta: false, v: 75 + Math.random() * 35 });
    }
    for (const hh of this.hormigas) {
      if (hh.viva) {
        const meta = hh.vuelta ? A : C;
        const dx = meta.x - hh.x, dy = meta.y - hh.y;
        const d = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx) + Math.sin(this.t * 3 + hh.fase) * 0.5;
        hh.ang = ang;
        hh.x += Math.cos(ang) * hh.v * dt;
        hh.y += Math.sin(ang) * hh.v * dt;
        if (!hh.vuelta && d < 22) {
          hh.vuelta = true;
          C.resto = Math.max(0, C.resto - 0.04);
        } else if (hh.vuelta && d < 14) {
          hh.fuera = true;
          this.escapadas++;
          this.flotar(A.x, A.y - 30, '¡Se ha escapado una!', '#d9534f');
        }
        hormiga(ctx, hh.x, hh.y, hh.ang, this.t + hh.fase, 1.35, 0, hh.vuelta);
      } else {
        hh.t += dt;
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, hh.t - 0.5) * 1.5);
        hormiga(ctx, hh.x, hh.y, hh.ang, this.t + hh.fase, 1.25, hh.t + 0.01, false);
        ctx.globalAlpha = 1;
      }
    }
    this.hormigas = this.hormigas.filter(hh => !hh.fuera && (hh.viva || hh.t < 1.2));
    dibujarRociadas(ctx, this.nubes, dt, 62);
    const quedan = this.hormigas.some(hh => hh.viva);
    this.progreso = quedan ? Math.min(0.99, this.muertas / this.meta) : this.muertas / this.meta;
  }

  iniciar_caca() {
    const w = this.w, h = this.h;
    this.fase = 0;
    this.bolsa = { x: w * 0.22, y: h * 0.82, llena: 0, nudos: 0 };
    const n = Math.random() < 0.35 ? 2 : 1;
    this.cacas = Array.from({ length: n }, (_, i) => ({ x: n === 1 ? w * (0.42 + Math.random() * 0.16) : w * (0.3 + i * 0.38), y: h * (0.4 + Math.random() * 0.12), cogida: false, t: 0, k: 0.85 + Math.random() * 0.3 }));
    this.moscas = this.cacas.flatMap((c, i) => Array.from({ length: 2 }, (_, j) => ({ c: i, a: Math.random() * 6, r: 48 + j * 16, v: (j ? -1 : 1) * (2 + Math.random()), vx: 0, vy: 0, fuera: false })));
    this.basura = { x: w * 0.8, y: h * 0.8, tapa: 0 };
    this.mantener = 0;
    this.emojiPuntero = '';
    this.agarrada = false;
  }

  instruccion(texto) {
    this.capa.querySelector('.mj-instruccion').textContent = texto;
  }

  abajo_caca(p) {
    this.agarrada = Math.hypot(p.x - this.bolsa.x, p.y - this.bolsa.y) < 85;
    this.inicioNudo = p.y;
    if (!this.agarrada && this.fase !== 1) this.flotar(p.x, p.y - 40, 'Coge la bolsa 🛍️', '#d9534f');
  }

  mover_caca(p) {
    if (!this.pulsado) return;
    if (this.fase === 1) {
      if (this.inicioNudo - p.y > 80) {
        this.bolsa.nudos++;
        this.inicioNudo = p.y;
        this.sonido.pop();
        this.chispa(this.bolsa.x, this.bolsa.y - 50, '✨', 120);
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

  dibujarCaca(ctx, c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    const s = c.k * (1 + Math.sin(this.t * 5 + c.x) * 0.025);
    ctx.scale(s, s * (1 - Math.sin(this.t * 5 + c.x) * 0.02));
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(4, 34, 52, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    const capas = [[0, 20, 46, 20], [-2, 0, 36, 17], [2, -18, 25, 14], [6, -32, 11, 10]];
    for (const [x, y, rx, ry] of capas) {
      const g = ctx.createRadialGradient(x - rx * 0.3, y - ry * 0.5, 2, x, y, rx);
      g.addColorStop(0, '#9a6a3a');
      g.addColorStop(0.6, '#6e4422');
      g.addColorStop(1, '#4e2e14');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,230,190,.35)';
    ctx.beginPath();
    ctx.ellipse(-14, 12, 14, 4, -0.2, 0, Math.PI * 2);
    ctx.ellipse(-10, -6, 10, 3, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(140,170,70,.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const fase = (this.t * 0.6 + i / 3) % 1;
      ctx.globalAlpha = Math.sin(fase * Math.PI) * 0.8;
      ctx.beginPath();
      const x0 = c.x - 26 + i * 26;
      for (let k = 0; k <= 10; k++) {
        const yy = c.y - 50 - fase * 50 - k * 4;
        const xx = x0 + Math.sin(k * 0.8 + this.t * 4 + i) * 6;
        if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  paso_caca(dt) {
    const ctx = this.ctx, b = this.bolsa, B = this.basura;
    sueloMadera(ctx, this.w, this.h, 0);
    const cerca = this.fase === 2 && Math.hypot(b.x - B.x, b.y - B.y) < 170;
    B.tapa += ((cerca ? 1 : 0) - B.tapa) * Math.min(1, dt * 10);
    ctx.save();
    ctx.translate(B.x, B.y);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(4, 52, 46, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    const gb = ctx.createLinearGradient(-40, 0, 40, 0);
    gb.addColorStop(0, '#7c858d');
    gb.addColorStop(0.4, '#c9cfd4');
    gb.addColorStop(1, '#6a737b');
    ctx.fillStyle = gb;
    ctx.beginPath();
    ctx.moveTo(-36, -36);
    ctx.lineTo(36, -36);
    ctx.lineTo(31, 50);
    ctx.lineTo(-31, 50);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4a5157';
    ctx.fillRect(-14, 44, 28, 8);
    ctx.save();
    ctx.translate(-38, -38);
    ctx.rotate(-B.tapa * 1.1);
    ctx.fillStyle = '#58606a';
    ctx.beginPath();
    ctx.roundRect(0, -9, 76, 11, 5);
    ctx.fill();
    ctx.restore();
    if (B.tapa > 0.3) {
      ctx.fillStyle = 'rgba(20,20,20,.7)';
      ctx.beginPath();
      ctx.ellipse(0, -36, 34 * B.tapa, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (this.fase === 0) {
      const objetivo = this.cacas.find(c => !c.cogida);
      const encima = objetivo && Math.hypot(b.x - objetivo.x, b.y - objetivo.y) < 65 && this.pulsado && this.agarrada;
      this.mantener = encima ? this.mantener + dt : Math.max(0, this.mantener - dt);
      if (objetivo && this.mantener > 0) {
        ctx.strokeStyle = '#6cc08a';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(objetivo.x, objetivo.y, 76, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, this.mantener / 0.9));
        ctx.stroke();
      }
      if (objetivo && this.mantener >= 0.9) {
        objetivo.cogida = true;
        b.llena++;
        this.mantener = 0;
        this.sonido.pop();
        for (const m of this.moscas) if (m.c === this.cacas.indexOf(objetivo)) { m.fuera = true; m.vx = (Math.random() - 0.5) * 300; m.vy = -260; }
        if (this.cacas.every(c => c.cogida)) {
          this.fase = 1;
          this.instruccion('Ata la bolsa: desliza hacia arriba dos veces');
        } else this.flotar(objetivo.x, objetivo.y - 60, '¡Una menos!', '#3a8f5a');
      }
    }
    for (const c of this.cacas) if (!c.cogida) this.dibujarCaca(ctx, c);
    for (const m of this.moscas) {
      const c = this.cacas[m.c];
      if (m.fuera) {
        m.x += (m.vx + Math.sin(this.t * 20 + m.r) * 100) * dt;
        m.y += m.vy * dt;
        if (m.y < -40) continue;
      } else {
        m.a += m.v * dt;
        m.x = c.x + Math.cos(m.a) * m.r;
        m.y = c.y - 20 + Math.sin(m.a * 1.3) * m.r * 0.5;
      }
      mosca(ctx, m.x, m.y, this.t + m.r, 0.8);
    }
    ctx.save();
    ctx.translate(b.x, b.y);
    const lleno = Math.min(1, b.llena / this.cacas.length);
    const ancho = 40 + lleno * 8;
    ctx.fillStyle = 'rgba(0,0,0,.2)';
    ctx.beginPath();
    ctx.ellipse(4, 48, ancho, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(96,180,120,.85)';
    ctx.beginPath();
    ctx.moveTo(-ancho * 0.7, -40);
    ctx.quadraticCurveTo(-ancho * 1.15, 10, -ancho * 0.85, 44);
    ctx.lineTo(ancho * 0.85, 44);
    ctx.quadraticCurveTo(ancho * 1.15, 10, ancho * 0.7, -40);
    ctx.closePath();
    ctx.fill();
    if (lleno > 0) {
      ctx.fillStyle = 'rgba(80,45,20,.75)';
      ctx.beginPath();
      ctx.ellipse(0, 30 - lleno * 6, ancho * 0.7, 10 + lleno * 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-ancho * 0.6, -20);
    ctx.quadraticCurveTo(-ancho * 0.85, 10, -ancho * 0.6, 34);
    ctx.stroke();
    ctx.fillStyle = '#4e9d6b';
    if (b.nudos >= 1) {
      ctx.beginPath();
      ctx.ellipse(-12, -50, 9, 15, -0.5, 0, Math.PI * 2);
      ctx.ellipse(12, -50, 9, 15, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = '#4e9d6b';
      ctx.lineWidth = 5;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(s * ancho * 0.45, -40, 13, Math.PI, 0);
        ctx.stroke();
      }
    }
    if (b.nudos >= 2) {
      ctx.beginPath();
      ctx.arc(0, -42, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (this.fase === 1) {
      ctx.globalAlpha = 0.5 + Math.sin(this.t * 6) * 0.3;
      ctx.fillStyle = '#fff';
      ctx.font = '900 30px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⬆', b.x + 60, b.y - 30 - ((this.t * 60) % 30));
      ctx.globalAlpha = 1;
    }
    if (this.fase === 2 && Math.hypot(b.x - B.x, b.y - B.y) < 70) {
      this.fase = 3;
      b.x = -999;
      this.sonido.colocar && this.sonido.colocar();
      for (let k = 0; k < 10; k++) this.chispa(B.x, B.y - 40, '✨', 160);
    }
    const n = this.cacas.length;
    this.progreso = this.fase === 0 ? Math.min(0.32, (b.llena + this.mantener / 0.9) / n * 0.33) : this.fase === 1 ? 0.33 + b.nudos * 0.16 : this.fase === 2 ? 0.7 : 1;
  }

  // ——— arreglos ———

  iniciar_cucas() {
    this.meta = 9;
    this.muertas = 0;
    this.nubes = [];
    this.emojiPuntero = '🧴';
    this.cucas = Array.from({ length: this.meta }, () => ({
      x: this.w * (0.15 + Math.random() * 0.7), y: this.h * (0.3 + Math.random() * 0.55),
      a: Math.random() * Math.PI * 2, viva: true, t: 0, pausa: Math.random() * 2, fase: Math.random() * 6, mueve: false
    }));
  }

  abajo_cucas(p) {
    rociada(this.nubes, p.x, p.y);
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
    const ctx = this.ctx, w = this.w, h = this.h;
    sueloMadera(ctx, w, h, 1);
    const techo = h * 0.2;
    const g = ctx.createLinearGradient(0, techo - 20, 0, techo + 60);
    g.addColorStop(0, 'rgba(0,0,0,.55)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, techo - 20, w, 80);
    ctx.fillStyle = '#d9cbb0';
    ctx.fillRect(0, 0, w, techo - 14);
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    for (let x = 12; x < w; x += 34) ctx.fillRect(x, 0, 10, techo - 30);
    ctx.fillStyle = '#f4efe6';
    ctx.fillRect(0, techo - 34, w, 22);
    ctx.fillStyle = '#d6cdbd';
    ctx.fillRect(0, techo - 14, w, 3);
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.fillRect(0, techo - 34, w, 3);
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
        c.mueve = v > 0;
        c.a += (Math.random() - 0.5) * 7 * dt;
        c.x += Math.cos(c.a) * v * dt;
        c.y += Math.sin(c.a) * v * dt;
        const m = 30;
        if (c.x < m) { c.x = m; c.a = Math.PI - c.a; }
        if (c.x > w - m) { c.x = w - m; c.a = Math.PI - c.a; }
        if (c.y < techo + 20) { c.y = techo + 20; c.a = -c.a; }
        if (c.y > h - m) { c.y = h - m; c.a = -c.a; }
        ctx.fillStyle = 'rgba(0,0,0,.22)';
        ctx.beginPath();
        ctx.ellipse(c.x + 3, c.y + 5, 18, 12, c.a, 0, Math.PI * 2);
        ctx.fill();
        cucaracha(ctx, c.x, c.y, c.a, this.t + c.fase, c.mueve);
      } else {
        c.t += dt;
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, c.t - 0.6) * 1.6);
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(1, -1);
        cucaracha(ctx, 0, 0, -c.a, this.t * 1.3 + c.fase, false, c.t + 0.01);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
    }
    dibujarRociadas(ctx, this.nubes, dt, 62);
    this.progreso = this.muertas >= this.meta ? 1 : Math.min(0.99, this.muertas / this.meta);
  }

  iniciar_mancha() {
    const tipos = [
      { nombre: 'café', c: [74, 44, 23], borde: [48, 26, 12] },
      { nombre: 'vino', c: [118, 22, 52], borde: [72, 10, 32] },
      { nombre: 'chocolate', c: [88, 52, 30], borde: [56, 30, 16] },
      { nombre: 'tomate', c: [168, 48, 28], borde: [118, 28, 14] }
    ];
    this.tinte = tipos[Math.floor(Math.random() * tipos.length)];
    this.celdas = [];
    const cx = this.w / 2 + (Math.random() - 0.5) * this.w * 0.12, cy = this.h * (0.5 + Math.random() * 0.1);
    const R = Math.min(this.w, this.h) * 0.3;
    const lobulos = Array.from({ length: 6 }, () => [Math.random() * Math.PI * 2, 0.55 + Math.random() * 0.45]);
    const limite = a => {
      let lim = R * 0.42;
      for (const [la, k] of lobulos) lim += Math.pow(Math.max(0, Math.cos(a - la)), 3) * R * 0.75 * k;
      const ca = Math.cos(a), sa = Math.sin(a);
      if (ca > 0.01) lim = Math.min(lim, (this.w - 40 - cx) / ca);
      if (ca < -0.01) lim = Math.min(lim, (cx - 40) / -ca);
      if (sa > 0.01) lim = Math.min(lim, (this.h - 50 - cy) / sa);
      if (sa < -0.01) lim = Math.min(lim, (cy - this.h * 0.2) / -sa);
      return lim;
    };
    for (let x = cx - R * 1.3; x < cx + R * 1.3; x += 20) {
      for (let y = cy - R * 1.3; y < cy + R * 1.3; y += 20) {
        if (Math.hypot(x - cx, y - cy) < limite(Math.atan2(y - cy, x - cx))) this.celdas.push({ x: x + (Math.random() - 0.5) * 8, y: y + (Math.random() - 0.5) * 8, v: 1 });
      }
    }
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const l = limite(a) * 0.98;
      this.celdas.push({ x: cx + Math.cos(a) * l, y: cy + Math.sin(a) * l, v: 1 });
    }
    const [tex, tx] = lienzo(this.w, this.h);
    const t = this.tinte;
    tx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const l = limite(a) * (1 + Math.sin(a * 11) * 0.03);
      const x = cx + Math.cos(a) * l, y = cy + Math.sin(a) * l;
      if (i === 0) tx.moveTo(x, y); else tx.lineTo(x, y);
    }
    tx.closePath();
    const g = tx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3);
    g.addColorStop(0, `rgba(${t.c[0] + 30},${t.c[1] + 22},${t.c[2] + 14},.78)`);
    g.addColorStop(0.7, `rgba(${t.c},.88)`);
    g.addColorStop(1, `rgba(${t.borde},.95)`);
    tx.fillStyle = g;
    tx.fill();
    tx.lineWidth = 7;
    tx.strokeStyle = `rgba(${t.borde},.9)`;
    tx.stroke();
    tx.save();
    tx.clip();
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * R * 0.9;
      const r = 8 + Math.random() * 26;
      tx.fillStyle = `rgba(${t.borde},${0.12 + Math.random() * 0.2})`;
      tx.beginPath();
      tx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r, 0, Math.PI * 2);
      tx.fill();
    }
    tx.strokeStyle = `rgba(${t.borde},.35)`;
    tx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      tx.beginPath();
      for (let k = 0; k <= 60; k++) {
        const a = (k / 60) * Math.PI * 2;
        const l = limite(a) * (0.55 + i * 0.13);
        const x = cx + Math.cos(a) * l, y = cy + Math.sin(a) * l;
        if (k === 0) tx.moveTo(x, y); else tx.lineTo(x, y);
      }
      tx.stroke();
    }
    tx.restore();
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2, d = limite(a) * (1.1 + Math.random() * 0.3);
      if (cx + Math.cos(a) * d < 30 || cx + Math.cos(a) * d > this.w - 30 || cy + Math.sin(a) * d > this.h - 90 || cy + Math.sin(a) * d < this.h * 0.2) continue;
      tx.fillStyle = `rgba(${t.c},.85)`;
      tx.beginPath();
      tx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 3 + Math.random() * 7, 0, Math.PI * 2);
      tx.fill();
      this.celdas.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, v: 1 });
    }
    this.texMancha = tex;
    [this.mascara, this.mctx] = lienzo(this.w, this.h);
    this.espumas = [];
    this.avisoEspuma = 0;
    this.tPista = 0;
    this.emojiPuntero = null;
  }

  abajo_mancha(p) {
    this.espumas.push({ x: p.x, y: p.y, r: 62, vida: 1, t: 0, s: Math.random() * 1000 | 0 });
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
    if (toca && espuma && Math.random() < 0.5) this.particulas.push({ x: p.x + (Math.random() - 0.5) * 40, y: p.y + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 40, vy: -60, vida: 1, r: 4 + Math.random() * 7, color: 'rgba(235,245,255,.85)' });
  }

  paso_mancha(dt) {
    const ctx = this.ctx;
    sueloMadera(ctx, this.w, this.h, 0);
    const m = this.mctx;
    m.globalCompositeOperation = 'source-over';
    m.clearRect(0, 0, this.w, this.h);
    m.drawImage(this.texMancha, 0, 0, this.w, this.h);
    m.globalCompositeOperation = 'destination-out';
    for (const c of this.celdas) {
      if (c.v >= 1) continue;
      const g = m.createRadialGradient(c.x, c.y, 0, c.x, c.y, 34);
      g.addColorStop(0, `rgba(0,0,0,${1 - c.v})`);
      g.addColorStop(0.6, `rgba(0,0,0,${(1 - c.v) * 0.9})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      m.fillStyle = g;
      m.fillRect(c.x - 34, c.y - 34, 68, 68);
    }
    if (this.celdas.some(c => c.v > 0)) ctx.drawImage(this.mascara, 0, 0, this.w, this.h);
    for (const e of this.espumas) {
      e.t += dt;
      if (e.vida <= 0) continue;
      burbujas(ctx, e.x, e.y, e.r * 0.85, this.t, Math.min(1, e.t * 5) * Math.min(1, e.vida * 1.5) * 0.85, e.s);
    }
    this.espumas = this.espumas.filter(e => e.vida > 0);
    const total = this.celdas.length;
    const resto = this.celdas.reduce((s, c) => s + c.v, 0) / total;
    const peor = this.celdas.reduce((mx, c) => Math.max(mx, c.v), 0);
    if (peor < 0.18 && !this.rematando) this.rematar(this.celdas, 'v');
    this.progreso = peor <= 0 ? 1 : Math.min(0.99, 1 - resto);
    this.tPista = (this.tPista || 0) + dt;
    if (this.progreso > 0.85 && this.progreso < 1 && this.tPista > 0.9) {
      this.tPista = 0;
      const c = this.celdas.filter(x => x.v > 0.18).sort((a, b) => b.v - a.v)[0];
      if (c) this.chispa(c.x, c.y, '✨', 40);
    }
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
    this.emojiPuntero = '';
    const y = this.h * 0.56;
    this.tabla = { x0: this.w * 0.06, x1: this.w * 0.94, y, tono: Math.random() < 0.5 ? 0 : 1 };
    const n = 3 + Math.floor(Math.random() * 3);
    this.clavos = Array.from({ length: n }, (_, i) => ({ x: this.tabla.x0 + (this.tabla.x1 - this.tabla.x0) * (i + 0.5 + (Math.random() - 0.5) * 0.25) / n, alto: 0.8 + Math.random() * 0.2, doblado: 0, latido: Math.random() * 6 }));
    this.mano = { i: Math.floor(Math.random() * n), t: 0 };
    this.golpe = 0;
    this.ays = 0;
    this.sacudida = 0;
  }

  abajo_clavos(p) {
    this.golpe = 0.16;
    const ang = 0.14 * (1 - this.progreso);
    const mano = this.clavos[this.mano.i];
    if (mano && mano.alto > 0 && Math.hypot(p.x - (mano.x + 42), p.y - this.alturaTabla(mano.x, ang) - 4) < 32) {
      this.ays++;
      this.sonido.error();
      this.flotar(p.x, p.y - 50, '¡Ay, mi dedo! 🤕', '#d9534f');
      this.capa.classList.remove('j3-tiembla');
      void this.capa.offsetWidth;
      this.capa.classList.add('j3-tiembla');
      this.mano.t = 0;
      this.mano.ay = 0.6;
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
      this.sacudida = 0.1;
      return;
    }
    const preciso = dist < 22;
    if (mejor.doblado) {
      mejor.doblado = Math.max(0, mejor.doblado - 0.5);
      this.sonido.tono(520, 0, 0.07, { tipo: 'square', volumen: 0.06, hasta: 300 });
      if (!mejor.doblado) this.flotar(mejor.x, this.alturaTabla(mejor.x, ang) - 90, '¡Enderezado!', '#3a8f5a');
      return;
    }
    if (!preciso && Math.random() < 0.22 && mejor.alto > 0.3) {
      mejor.doblado = 1;
      this.sonido.tono(240, 0, 0.12, { tipo: 'sawtooth', volumen: 0.05, hasta: 120 });
      this.flotar(mejor.x, this.alturaTabla(mejor.x, ang) - 90, '¡Se ha torcido! Golpea para enderezarlo', '#d9534f');
      return;
    }
    mejor.alto = Math.max(0, mejor.alto - (preciso ? 0.5 : 0.25));
    this.sacudida = preciso ? 0.18 : 0.1;
    this.sonido.tono(preciso ? 420 : 300, 0, 0.09, { tipo: 'square', volumen: 0.08, hasta: 120 });
    const by = this.alturaTabla(mejor.x, ang);
    for (let k = 0; k < (preciso ? 6 : 3); k++) this.chispa(mejor.x, by - 10, preciso ? '✨' : '💥', 140);
    for (let k = 0; k < 5; k++) this.particulas.push({ x: mejor.x + (Math.random() - 0.5) * 20, y: by - 4, vx: (Math.random() - 0.5) * 160, vy: -80 - Math.random() * 120, vida: 0.8, r: 1.5 + Math.random() * 2, color: '#c9a070' });
    if (mejor.alto === 0) {
      this.flotar(mejor.x, by - 60, preciso ? '¡Clavado!' : '¡Hecho!', '#3a8f5a');
      const quedan = this.clavos.map((c, i) => [c, i]).filter(([c]) => c.alto > 0);
      if (quedan.length) this.mano.i = quedan[Math.floor(Math.random() * quedan.length)][1];
    }
  }

  alturaTabla(x, ang) {
    return this.tabla.y - (x - this.tabla.x0) * Math.tan(ang);
  }

  paso_clavos(dt) {
    const ctx = this.ctx;
    sueloMadera(ctx, this.w, this.h, 1);
    const ang = 0.14 * (1 - this.progreso);
    const { x0, x1, tono } = this.tabla;
    this.sacudida = Math.max(0, this.sacudida - dt);
    const temblor = Math.sin(this.t * 90) * this.sacudida * 14;
    ctx.save();
    ctx.translate(0, temblor);
    ctx.save();
    ctx.translate(x0, this.tabla.y);
    ctx.rotate(-ang);
    const L = x1 - x0;
    ctx.fillStyle = 'rgba(0,0,0,.4)';
    ctx.fillRect(4, 26, L, 24);
    const g = ctx.createLinearGradient(0, -30, 0, 30);
    g.addColorStop(0, tono ? '#d2a272' : '#b98a5c');
    g.addColorStop(0.5, tono ? '#c08e5e' : '#a77b52');
    g.addColorStop(1, tono ? '#9e7048' : '#8a623e');
    ctx.fillStyle = g;
    ctx.fillRect(0, -30, L, 60);
    ctx.strokeStyle = 'rgba(80,50,25,.28)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 7; k++) {
      ctx.beginPath();
      for (let xx = 0; xx <= L; xx += 12) {
        const yy = -24 + k * 8 + Math.sin(xx * 0.02 + k * 1.7) * 2.5;
        if (xx) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy);
      }
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(80,50,25,.35)';
    ctx.beginPath();
    ctx.ellipse(L * 0.37, 4, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6e4a2c';
    ctx.fillRect(L - 8, -30, 8, 60);
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    ctx.fillRect(0, -30, L, 3);
    ctx.restore();
    this.mano.t += dt;
    if (this.mano.ay) this.mano.ay = Math.max(0, this.mano.ay - dt);
    for (let i = 0; i < this.clavos.length; i++) {
      const c = this.clavos[i];
      const by = this.alturaTabla(c.x, ang);
      const largo = c.alto * LARGO;
      const dob = c.doblado * 0.7;
      const tx = c.x + Math.sin(dob) * largo, ty = by - Math.cos(dob) * largo;
      const gc = ctx.createLinearGradient(c.x - 4, 0, c.x + 4, 0);
      gc.addColorStop(0, '#7d848b');
      gc.addColorStop(0.5, '#dfe3e6');
      gc.addColorStop(1, '#757c83');
      ctx.strokeStyle = gc;
      ctx.lineWidth = 7;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.moveTo(c.x, by);
      if (dob) ctx.quadraticCurveTo(c.x, by - largo * 0.5, tx, ty);
      else ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,.3)';
      ctx.beginPath();
      ctx.ellipse(c.x + 3, by + 2, 9, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      const gh = ctx.createLinearGradient(tx - 17, ty - 6, tx + 17, ty + 6);
      gh.addColorStop(0, '#e7eaed');
      gh.addColorStop(1, '#6a7178');
      ctx.fillStyle = gh;
      ctx.beginPath();
      ctx.ellipse(tx, ty, 17, 6.5, dob, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5b6168';
      ctx.beginPath();
      ctx.ellipse(tx, ty + 3, 17, 4, dob, 0, Math.PI);
      ctx.fill();
      if (c.alto > 0) {
        ctx.globalAlpha = 0.35 + Math.sin(this.t * 6 + i) * 0.2;
        ctx.strokeStyle = c.doblado ? '#ff8a65' : '#ffd54f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(tx, ty, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (i === this.mano.i && c.alto > 0) {
        ctx.font = '58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#000';
        const sube = this.mano.ay ? -Math.sin(this.mano.ay * 12) * 8 : 0;
        ctx.fillText('🤚', c.x + 42, by - 4 + Math.sin(this.mano.t * 3) * 2 + sube);
      }
    }
    ctx.restore();
    if (this.golpe > 0) this.golpe -= dt;
    if (this.puntero) {
      const k = Math.max(0, this.golpe) / 0.16;
      martillo(ctx, this.puntero.x + 40, this.puntero.y + 6, -0.9 + (1 - Math.abs(k * 2 - 1)) * 0.9);
    }
    const hecho = this.clavos.reduce((s, c) => s + (1 - c.alto), 0) / this.clavos.length;
    this.progreso = this.clavos.every(c => c.alto <= 0) ? 1 : Math.min(0.99, hecho);
  }

  iniciar_cristal() {
    this.fase = 0;
    const fw = Math.min(this.w * 0.72, 340), fh = Math.min(this.h * 0.38, 300);
    this.marco = { x: this.w / 2 - fw / 2, y: this.h * 0.2, w: fw, h: fh };
    const m = this.marco;
    this.cintas = [[m.x + 12, m.y + 12, 1], [m.x + m.w - 12, m.y + 12, -1], [m.x + 12, m.y + m.h - 12, -1], [m.x + m.w - 12, m.y + m.h - 12, 1]].map(([x, y, s]) => ({ x, y, s, quitada: false, t: 0 }));
    this.carton = { caida: 0 };
    this.vidrio = { x: this.w / 2, y: this.h * 0.8, cogido: false, puesto: false };
    this.huellas = [];
    this.brilloFinal = -1;
    this.edificios = Array.from({ length: 7 }, (_, i) => ({ x: i / 7, ancho: 0.1 + Math.random() * 0.06, alto: 0.25 + Math.random() * 0.35, tono: Math.random() }));
  }

  abajo_cristal(p) {
    if (this.fase === 0) {
      for (const c of this.cintas) {
        if (c.quitada || Math.hypot(p.x - c.x, p.y - c.y) > 50) continue;
        c.quitada = true;
        c.vx = c.s * 160;
        this.sonido.ruido(0.2, { volumen: 0.08, freq: 1200, q: 0.4 });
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
    if (Math.hypot(v.x - cx, v.y - cy) < 46) {
      v.x = cx;
      v.y = cy;
      v.puesto = true;
      this.fase = 3;
      this.sonido.arreglo();
      this.flotar(cx, cy - this.marco.h / 2 - 20, '¡Encaja!', '#3a8f5a');
      this.instruccion('Ahora frota las huellas para que brille');
      const m = this.marco;
      this.huellas = Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => ({ x: m.x + 34 + Math.random() * (m.w - 68), y: m.y + 34 + Math.random() * (m.h - 68), r: 20 + Math.random() * 10, v: 1, a: Math.random() * 6 }));
    } else {
      this.sonido.error();
      this.flotar(v.x, v.y - 60, 'Más centrado…', '#d9534f');
    }
  }

  paso_cristal(dt) {
    const ctx = this.ctx, m = this.marco;
    paredBonita(ctx, this.w, this.h, 0);
    rodapie(ctx, this.w, this.h - 70);
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    ctx.fillRect(m.x - 14, m.y - 10, m.w + 34, m.h + 34);
    const cielo = ctx.createLinearGradient(0, m.y, 0, m.y + m.h);
    cielo.addColorStop(0, '#6fb8ec');
    cielo.addColorStop(1, '#cfeefe');
    ctx.fillStyle = cielo;
    ctx.fillRect(m.x, m.y, m.w, m.h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(m.x, m.y, m.w, m.h);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,240,180,.9)';
    ctx.beginPath();
    ctx.arc(m.x + m.w * 0.78, m.y + m.h * 0.22, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    const nx = m.x + ((this.t * 8) % (m.w + 120)) - 60;
    for (const [dx, dy, r] of [[0, 0, 16], [18, -6, 20], [38, 0, 15]]) {
      ctx.beginPath();
      ctx.arc(nx + dx, m.y + m.h * 0.3 + dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const e of this.edificios) {
      const ex = m.x + e.x * m.w, ew = e.ancho * m.w, eh = e.alto * m.h;
      ctx.fillStyle = `rgb(${150 + e.tono * 40},${160 + e.tono * 30},${185 + e.tono * 20})`;
      ctx.fillRect(ex, m.y + m.h - eh, ew, eh);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      for (let yy = m.y + m.h - eh + 8; yy < m.y + m.h - 8; yy += 14) for (let xx = ex + 5; xx < ex + ew - 6; xx += 11) ctx.fillRect(xx, yy, 5, 6);
    }
    ctx.restore();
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
      const gc = ctx.createLinearGradient(-m.w / 2, -m.h / 2, m.w / 2, m.h / 2);
      gc.addColorStop(0, '#c99a66');
      gc.addColorStop(1, '#a97a4a');
      ctx.fillStyle = gc;
      ctx.fillRect(-m.w / 2 + 4, -m.h / 2 + 4, m.w - 8, m.h - 8);
      ctx.strokeStyle = 'rgba(90,60,30,.25)';
      ctx.lineWidth = 2;
      for (let yy = -m.h / 2 + 14; yy < m.h / 2; yy += 6) {
        ctx.beginPath();
        ctx.moveTo(-m.w / 2 + 4, yy);
        ctx.lineTo(-m.w / 2 + 12, yy);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(90,60,30,.3)';
      ctx.beginPath();
      ctx.moveTo(-m.w / 2 + 20, -10);
      ctx.lineTo(m.w / 2 - 30, 20);
      ctx.moveTo(-20, -m.h / 2 + 20);
      ctx.lineTo(10, m.h / 2 - 30);
      ctx.stroke();
      ctx.fillStyle = 'rgba(60,40,20,.55)';
      ctx.font = '900 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FRÁGIL ↑', -m.w * 0.25, -m.h * 0.2);
      ctx.restore();
    }
    for (const c of this.cintas) {
      if (c.quitada) {
        c.t += dt;
        if (c.t > 1) continue;
        c.x += c.vx * dt;
        c.y += (c.t * 600 - 120) * dt;
      }
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.s * Math.PI / 4 + (c.quitada ? c.t * 6 * c.s : 0));
      ctx.globalAlpha = c.quitada ? 1 - c.t : 1;
      ctx.fillStyle = 'rgba(214,196,140,.88)';
      ctx.beginPath();
      ctx.moveTo(-36, -11);
      for (let k = 0; k <= 6; k++) ctx.lineTo(-36 + (k % 2 ? 3 : 0), -11 + k * 22 / 6);
      ctx.lineTo(36, 11);
      for (let k = 6; k >= 0; k--) ctx.lineTo(36 - (k % 2 ? 3 : 0), -11 + k * 22 / 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.3)';
      ctx.fillRect(-34, -9, 68, 4);
      ctx.restore();
      ctx.globalAlpha = 1;
      if (!c.quitada) {
        ctx.globalAlpha = 0.4 + Math.sin(this.t * 6) * 0.25;
        ctx.strokeStyle = '#ffd54f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    const gm = ctx.createLinearGradient(m.x, m.y, m.x + m.w, m.y + m.h);
    gm.addColorStop(0, '#fbf8f2');
    gm.addColorStop(1, '#e3ddd1');
    ctx.strokeStyle = gm;
    ctx.lineWidth = 16;
    ctx.strokeRect(m.x, m.y, m.w, m.h);
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(m.x + m.w / 2, m.y);
    ctx.lineTo(m.x + m.w / 2, m.y + m.h);
    ctx.stroke();
    ctx.fillStyle = '#efe9de';
    ctx.fillRect(m.x - 22, m.y + m.h + 6, m.w + 44, 14);
    ctx.fillStyle = 'rgba(0,0,0,.15)';
    ctx.fillRect(m.x - 22, m.y + m.h + 20, m.w + 44, 5);
    if (this.fase >= 2) {
      const v = this.vidrio;
      if (!v.puesto) {
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = 'rgba(76,175,80,.8)';
        ctx.lineWidth = 3;
        ctx.strokeRect(m.x + 6, m.y + 6, m.w - 12, m.h - 12);
        ctx.setLineDash([]);
      }
      const gx = v.x - m.w / 2 + 6, gy = v.y - m.h / 2 + 6, gw = m.w - 12, gh = m.h - 12;
      ctx.fillStyle = v.puesto ? 'rgba(210,240,255,.18)' : 'rgba(200,235,255,.5)';
      ctx.fillRect(gx, gy, gw, gh);
      if (!v.puesto) {
        ctx.strokeStyle = 'rgba(140,190,215,.9)';
        ctx.lineWidth = 2;
        ctx.strokeRect(gx, gy, gw, gh);
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(gx, gy, gw, gh);
      ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.beginPath();
      ctx.moveTo(gx + gw * 0.1, gy + gh);
      ctx.lineTo(gx + gw * 0.35, gy);
      ctx.lineTo(gx + gw * 0.45, gy);
      ctx.lineTo(gx + gw * 0.2, gy + gh);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(gx + gw * 0.5, gy + gh);
      ctx.lineTo(gx + gw * 0.62, gy);
      ctx.lineTo(gx + gw * 0.66, gy);
      ctx.lineTo(gx + gw * 0.54, gy + gh);
      ctx.fill();
      if (this.brilloFinal >= 0) {
        this.brilloFinal += dt * 1.6;
        const bx = gx - gw * 0.4 + this.brilloFinal * gw * 1.8;
        const gb = ctx.createLinearGradient(bx - 40, 0, bx + 40, 0);
        gb.addColorStop(0, 'rgba(255,255,255,0)');
        gb.addColorStop(0.5, 'rgba(255,255,255,.85)');
        gb.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gb;
        ctx.fillRect(bx - 40, gy, 80, gh);
      }
      ctx.restore();
      for (const h of this.huellas) {
        if (h.v <= 0) continue;
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.a);
        ctx.globalAlpha = h.v * 0.6;
        ctx.strokeStyle = '#7d8a92';
        ctx.lineWidth = 1.6;
        for (let k = 1; k <= 5; k++) {
          ctx.beginPath();
          ctx.ellipse(0, 0, h.r * 0.16 * k, h.r * 0.22 * k, 0, Math.PI * 0.15, Math.PI * 1.9);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
    this.emojiPuntero = this.fase === 3 ? '🧽' : this.fase === 2 ? '✋' : '👆';
    const brillo = this.huellas.length ? 1 - this.huellas.reduce((s, h) => s + h.v, 0) / this.huellas.length : 0;
    const p = this.fase === 0 ? this.cintas.filter(c => c.quitada).length / 4 * 0.3 : this.fase <= 2 ? 0.35 : 0.5 + brillo * 0.5;
    const limpio = this.fase === 3 && this.huellas.every(h => h.v <= 0);
    if (limpio && this.brilloFinal < 0) {
      this.brilloFinal = 0;
      this.sonido.tono && this.sonido.tono(1760, 0, 0.2, { tipo: 'sine', volumen: 0.05 });
    }
    this.progreso = limpio && this.brilloFinal > 0.9 ? 1 : Math.min(0.99, p);
  }

  iniciar_masilla() {
    this.emojiPuntero = '';
    this.puntos = [];
    this.grietas = [];
    const ng = 2 + Math.floor(Math.random() * 2);
    for (let g = 0; g < ng; g++) {
      let x = this.w * ((g + 0.5) / ng) + (Math.random() - 0.5) * 40;
      let y = this.h * (0.22 + Math.random() * 0.1);
      let a = Math.PI / 2 + (Math.random() - 0.5) * 0.8;
      const linea = [{ x, y, an: 1.5 }];
      const n = 8 + Math.floor(Math.random() * 3);
      for (let k = 0; k < n; k++) {
        a += (Math.random() - 0.5) * 1.1;
        a = Math.max(0.5, Math.min(Math.PI - 0.5, a));
        x += Math.cos(a) * this.h * 0.05;
        y += Math.sin(a) * this.h * 0.05;
        x = Math.max(30, Math.min(this.w - 30, x));
        linea.push({ x, y, an: 1.5 + Math.sin((k + 1) / n * Math.PI) * 4 });
      }
      linea[linea.length - 1].an = 1;
      linea.ramas = [3, 6].map(i => {
        const q = linea[i];
        const s = Math.random() < 0.5 ? -1 : 1;
        return [q, { x: q.x + s * (18 + Math.random() * 16), y: q.y + 10 + Math.random() * 14 }];
      });
      this.grietas.push(linea);
      for (let k = 0; k < linea.length - 1; k++) {
        const A = linea[k], B = linea[k + 1];
        const m = Math.ceil(Math.hypot(B.x - A.x, B.y - A.y) / 7);
        for (let i = 0; i < m; i++) this.puntos.push({ x: A.x + (B.x - A.x) * i / m, y: A.y + (B.y - A.y) * i / m, ok: false, g });
      }
    }
    this.agujeros = Array.from({ length: Math.floor(Math.random() * 3) }, () => ({ x: this.w * (0.15 + Math.random() * 0.7), y: this.h * (0.3 + Math.random() * 0.45), v: 1 }));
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
    const d = Math.hypot(p.x - a.x, p.y - a.y);
    for (const h of this.agujeros) {
      if (h.v > 0 && Math.hypot(h.x - p.x, h.y - p.y) < 30) {
        h.v = Math.max(0, h.v - d / 140);
        if (!h.v) { this.sonido.pop(); this.flotar(h.x, h.y - 30, '¡Agujero tapado!', '#3a8f5a'); }
      }
    }
    if (nuevos && Math.random() < 0.4) this.particulas.push({ x: p.x, y: p.y, vx: (Math.random() - 0.5) * 50, vy: -30, vida: 0.7, r: 3 + Math.random() * 3, color: 'rgba(250,248,242,.95)' });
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
    paredBonita(ctx, this.w, this.h, 0);
    rodapie(ctx, this.w, this.h - 60);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const h of this.agujeros) {
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath();
      ctx.arc(h.x + 1.5, h.y + 1.5, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3a2f23';
      ctx.beginPath();
      ctx.arc(h.x, h.y, 7, 0, Math.PI * 2);
      ctx.fill();
      if (h.v < 1) {
        ctx.fillStyle = `rgba(250,248,242,${1 - h.v})`;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 7 + (1 - h.v) * 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (const linea of this.grietas) {
      for (let i = 0; i < linea.length - 1; i++) {
        const A = linea[i], B = linea[i + 1];
        ctx.strokeStyle = 'rgba(255,255,255,.55)';
        ctx.lineWidth = (A.an + B.an) / 2 + 2;
        ctx.beginPath();
        ctx.moveTo(A.x + 1.5, A.y + 1.5);
        ctx.lineTo(B.x + 1.5, B.y + 1.5);
        ctx.stroke();
        ctx.strokeStyle = '#3a2f23';
        ctx.lineWidth = (A.an + B.an) / 2;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(58,47,35,.7)';
      ctx.lineWidth = 1.5;
      for (const [A, B] of linea.ramas) {
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      }
    }
    for (let g = 0; g < this.grietas.length; g++) {
      const pts = this.puntos.filter(q => q.g === g);
      for (const [col, an] of [['rgba(180,172,160,.6)', 22], ['#f4f1ea', 19]]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = an;
        ctx.beginPath();
        let abierto = false;
        for (const q of pts) {
          if (q.ok) { if (abierto) ctx.lineTo(q.x, q.y); else { ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + 0.1, q.y); abierto = true; } }
          else abierto = false;
        }
        ctx.stroke();
      }
      if (this.completas.has(g)) {
        ctx.strokeStyle = 'rgba(255,255,255,.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        pts.forEach((q, i) => (i ? ctx.lineTo(q.x - 4, q.y - 3) : ctx.moveTo(q.x - 4, q.y - 3)));
        ctx.stroke();
      }
    }
    if (this.puntero) {
      const { x, y } = this.puntero;
      ctx.save();
      ctx.translate(x + 6, y - 6);
      ctx.rotate(-0.6);
      ctx.fillStyle = '#c8cfd5';
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(22, 0);
      ctx.lineTo(12, -30);
      ctx.lineTo(-12, -30);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f4f1ea';
      ctx.fillRect(-20, -6, 40, 6);
      ctx.fillStyle = '#e0a33c';
      ctx.beginPath();
      ctx.roundRect(-6, -78, 12, 50, 5);
      ctx.fill();
      ctx.restore();
    }
    const hechos = this.puntos.filter(q => q.ok).length / this.puntos.length;
    const huecos = this.agujeros.every(h => h.v <= 0);
    this.progreso = this.completas.size >= this.grietas.length && huecos ? 1 : Math.min(0.99, hechos * 0.9 + (this.agujeros.length ? this.agujeros.filter(h => !h.v).length / this.agujeros.length * 0.1 : 0.1));
  }

  iniciar_gotera() {
    const w = this.w, h = this.h;
    this.tuboY = h * 0.3;
    this.sueloY = h * 0.84;
    const n = Math.random() < 0.5 ? 2 : 3;
    this.fugas = Array.from({ length: n }, (_, i) => ({ x: w * ((i + 0.5) / n) + (Math.random() - 0.5) * 30, apretado: 0, giro: Math.random(), tGota: Math.random(), charco: 8, lado: Math.random() < 0.5 ? -1 : 1 }));
    this.gotas = [];
    this.activa = null;
    this.avisoGiro = 0;
    this.toques = 0;
    this.emojiPuntero = '';
  }

  abajo_gotera(p) {
    let mejor = null, dist = 90;
    for (const f of this.fugas) {
      if (f.apretado >= 1) continue;
      const d = Math.hypot(p.x - f.x, p.y - this.tuboY);
      if (d < dist) { dist = d; mejor = f; }
    }
    this.activa = mejor;
    if (mejor) {
      this.angAnt = Math.atan2(p.y - this.tuboY, p.x - mejor.x);
      this.recorrido = 0;
    }
  }

  mover_gotera(p) {
    const f = this.activa;
    if (!this.pulsado || !f || f.apretado >= 1) return;
    const a = Math.atan2(p.y - this.tuboY, p.x - f.x);
    let d = a - this.angAnt;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.angAnt = a;
    if (Math.hypot(p.x - f.x, p.y - this.tuboY) < 18) return;
    f.giro += d;
    if (d > 0) {
      f.apretado = Math.min(1, f.apretado + d / (Math.PI * 2 * 2));
      this.recorrido += d;
      if (this.recorrido > 0.9) {
        this.recorrido = 0;
        this.sonido.tono && this.sonido.tono(700 + f.apretado * 500, 0, 0.04, { tipo: 'square', volumen: 0.025 });
      }
      if (f.apretado >= 1) {
        this.sonido.pop();
        this.flotar(f.x, this.tuboY - 50, '¡Apretada!', '#3a8f5a');
        for (let k = 0; k < 8; k++) this.chispa(f.x, this.tuboY, '✨', 140);
        this.activa = null;
      }
    }
  }

  arriba_gotera() {
    const f = this.activa;
    if (f && f.apretado < 1 && Math.abs(f.giro) < 0.6) {
      this.toques++;
      if (this.toques >= 2 && this.t - this.avisoGiro > 3) {
        this.avisoGiro = this.t;
        this.flotar(f.x, this.tuboY + 90, 'Gira el dedo alrededor 🔄', '#d9534f');
      }
    }
    this.activa = null;
  }

  paso_gotera(dt) {
    const ctx = this.ctx, w = this.w, h = this.h, ty = this.tuboY, sy = this.sueloY;
    paredBonita(ctx, w, h, 1);
    const gs = ctx.createLinearGradient(0, sy, 0, h);
    gs.addColorStop(0, '#9aa7ad');
    gs.addColorStop(1, '#7d8a90');
    ctx.fillStyle = gs;
    ctx.fillRect(0, sy, w, h - sy);
    ctx.strokeStyle = 'rgba(60,70,75,.35)';
    ctx.lineWidth = 1;
    for (let x = -40; x < w + 40; x += 52) { ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x - 30, h); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, sy + 40); ctx.lineTo(w, sy + 40); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    ctx.fillRect(0, sy - 3, w, 3);
    for (const f of this.fugas) {
      if (f.apretado >= 1) f.charco = Math.max(0, f.charco - dt * 6);
      const r = f.charco;
      if (r <= 0) continue;
      const gc = ctx.createRadialGradient(f.x, sy + 26, 0, f.x, sy + 26, r * 1.6);
      gc.addColorStop(0, 'rgba(150,200,230,.75)');
      gc.addColorStop(1, 'rgba(150,200,230,0)');
      ctx.fillStyle = gc;
      ctx.beginPath();
      ctx.ellipse(f.x, sy + 26, r * 1.6, r * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      ctx.beginPath();
      ctx.ellipse(f.x - r * 0.4, sy + 22, r * 0.4, r * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    ctx.fillRect(0, ty + 18, w, 12);
    const gt = ctx.createLinearGradient(0, ty - 17, 0, ty + 17);
    gt.addColorStop(0, '#e9b48a');
    gt.addColorStop(0.35, '#d08a55');
    gt.addColorStop(1, '#8e5530');
    ctx.fillStyle = gt;
    ctx.fillRect(-10, ty - 17, w + 20, 34);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(-10, ty - 12, w + 20, 4);
    for (const x of [w * 0.04, w * 0.96]) {
      ctx.fillStyle = '#c9ced2';
      ctx.fillRect(x - 10, ty - 30, 20, 60);
      ctx.fillStyle = '#9aa1a7';
      ctx.fillRect(x - 10, ty + 22, 20, 8);
    }
    for (const f of this.fugas) {
      const suelta = 1 - f.apretado;
      if (suelta > 0) {
        f.tGota -= dt * (1.5 + suelta * 5);
        if (f.tGota <= 0) {
          f.tGota = 1;
          this.gotas.push({ x: f.x + (Math.random() - 0.5) * 10, y: ty + 18, vy: 30, f });
        }
        ctx.fillStyle = `rgba(160,210,240,${0.55 * suelta})`;
        for (let k = 0; k < 8; k++) {
          const fase = (this.t * 2.4 + k / 8) % 1;
          const sx = f.x + f.lado * fase * 70 * suelta;
          const syy = ty - 6 + fase * fase * 90 * suelta - fase * 30;
          ctx.beginPath();
          ctx.arc(sx, syy, 2.6 * (1 - fase * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const gj = ctx.createLinearGradient(0, ty - 24, 0, ty + 24);
      gj.addColorStop(0, '#f0c39b');
      gj.addColorStop(1, '#94592f');
      ctx.fillStyle = gj;
      ctx.beginPath();
      ctx.roundRect(f.x - 26, ty - 23, 52, 46, 6);
      ctx.fill();
      tuerca(ctx, f.x, ty, 20, f.giro * 0.6, f.apretado >= 1 ? '#b8e0c0' : '#b6bcc2');
      if (f.apretado < 1) {
        ctx.save();
        ctx.globalAlpha = 0.45 + Math.sin(this.t * 5) * 0.25;
        ctx.strokeStyle = '#ffd54f';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        const a0 = this.t * 2;
        ctx.beginPath();
        ctx.arc(f.x, ty, 54, a0, a0 + Math.PI * 1.4);
        ctx.stroke();
        const ae = a0 + Math.PI * 1.4;
        const ex = f.x + Math.cos(ae) * 54, ey = ty + Math.sin(ae) * 54;
        ctx.beginPath();
        ctx.moveTo(ex + Math.cos(ae + 2.4) * 12, ey + Math.sin(ae + 2.4) * 12);
        ctx.lineTo(ex, ey);
        ctx.lineTo(ex + Math.cos(ae - 0.9) * 12, ey + Math.sin(ae - 0.9) * 12);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,.25)';
        ctx.beginPath();
        ctx.roundRect(f.x - 26, ty + 32, 52, 7, 3);
        ctx.fill();
        ctx.fillStyle = '#6cc08a';
        ctx.beginPath();
        ctx.roundRect(f.x - 26, ty + 32, 52 * f.apretado, 7, 3);
        ctx.fill();
      }
    }
    for (const g of this.gotas) {
      g.vy += 900 * dt;
      g.y += g.vy * dt;
      ctx.fillStyle = 'rgba(140,200,240,.9)';
      ctx.beginPath();
      ctx.moveTo(g.x, g.y - 9);
      ctx.quadraticCurveTo(g.x + 5, g.y, g.x, g.y + 4);
      ctx.quadraticCurveTo(g.x - 5, g.y, g.x, g.y - 9);
      ctx.fill();
      if (g.y > sy + 24) {
        g.fuera = true;
        g.f.charco = Math.min(70, g.f.charco + 1.2);
        for (let k = 0; k < 3; k++) this.particulas.push({ x: g.x, y: sy + 22, vx: (Math.random() - 0.5) * 120, vy: -90 - Math.random() * 60, vida: 0.5, r: 1.6 + Math.random() * 1.5, color: 'rgba(170,215,245,.9)' });
        if (Math.random() < 0.3) this.sonido.tono && this.sonido.tono(1200 + Math.random() * 500, 0, 0.03, { tipo: 'sine', volumen: 0.02, hasta: 600 });
      }
    }
    this.gotas = this.gotas.filter(g => !g.fuera);
    const f = this.activa;
    if (f && this.puntero) {
      const a = Math.atan2(this.puntero.y - ty, this.puntero.x - f.x);
      llaveInglesa(ctx, f.x, ty, a, Math.max(60, Math.min(150, Math.hypot(this.puntero.x - f.x, this.puntero.y - ty) - 10)));
    } else if (this.puntero) {
      llaveInglesa(ctx, this.puntero.x - 20, this.puntero.y + 20, -0.8, 90);
    }
    const suma = this.fugas.reduce((s, x) => s + x.apretado, 0) / this.fugas.length;
    this.progreso = this.fugas.every(x => x.apretado >= 1) ? 1 : Math.min(0.99, suma);
  }

  iniciar_luz() {
    const w = this.w, h = this.h;
    const n = Math.random() < 0.5 ? 5 : 6;
    this.nLuz = n;
    this.palancas = Array.from({ length: n }, () => ({ on: true, k: 1 }));
    const pulsar = i => { for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < n) this.palancas[k].on = !this.palancas[k].on; };
    this.pulsarLuz = pulsar;
    this.nLuz = n;
    for (let intento = 0; intento < 40; intento++) {
      for (const pl of this.palancas) pl.on = true;
      const veces = 3 + Math.floor(Math.random() * 4);
      for (let k = 0; k < veces; k++) pulsar(Math.floor(Math.random() * n));
      if (this.minimoLuz() >= 3) break;
    }
    for (const pl of this.palancas) pl.k = pl.on ? 1 : 0;
    const pw = Math.min(w * 0.88, 380);
    this.panel = { x: w / 2 - pw / 2, y: h * 0.36, w: pw, h: Math.min(h * 0.36, 280) };
    this.etiquetas = ['🍳', '🛋️', '🛁', '🛏️', '💡', '📺'].slice(0, n);
    this.movs = 0;
    this.linterna = { x: w / 2, y: h * 0.5 };
    this.encendida = 0;
    this.resuelto = false;
    this.emojiPuntero = '';
  }

  minimoLuz() {
    const n = this.nLuz;
    let mejor = 99;
    for (let m = 0; m < 1 << n; m++) {
      const est = this.palancas.map(p => p.on);
      for (let i = 0; i < n; i++) if (m >> i & 1) for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < n) est[k] = !est[k];
      if (est.every(Boolean)) mejor = Math.min(mejor, m.toString(2).split('1').length - 1);
    }
    return mejor;
  }

  solucionLuz() {
    const n = this.nLuz;
    let mejor = null;
    for (let m = 0; m < 1 << n; m++) {
      const est = this.palancas.map(p => p.on);
      for (let i = 0; i < n; i++) if (m >> i & 1) for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < n) est[k] = !est[k];
      if (est.every(Boolean)) {
        const c = m.toString(2).split('1').length - 1;
        if (!mejor || c < mejor.c) mejor = { m, c };
      }
    }
    if (!mejor) return -1;
    for (let i = 0; i < n; i++) if (mejor.m >> i & 1) return i;
    return -1;
  }

  rectPalanca(i) {
    const P = this.panel, n = this.nLuz;
    const ancho = P.w / n;
    return { x: P.x + ancho * i + ancho * 0.18, y: P.y + P.h * 0.22, w: ancho * 0.64, h: P.h * 0.5 };
  }

  abajo_luz(p) {
    if (this.resuelto) return;
    for (let i = 0; i < this.nLuz; i++) {
      const r = this.rectPalanca(i);
      if (p.x > r.x - 8 && p.x < r.x + r.w + 8 && p.y > r.y - 20 && p.y < r.y + r.h + 20) {
        this.pulsarLuz(i);
        this.movs++;
        this.sonido.tono && this.sonido.tono(1800, 0, 0.03, { tipo: 'square', volumen: 0.05 });
        this.sonido.tono && this.sonido.tono(500, 0.02, 0.05, { tipo: 'square', volumen: 0.04 });
        for (const k of [i - 1, i, i + 1]) {
          if (k < 0 || k >= this.nLuz) continue;
          const rk = this.rectPalanca(k);
          if (Math.random() < 0.6) this.chispa(rk.x + rk.w / 2, rk.y, '⚡', 90);
        }
        if (this.palancas.every(x => x.on)) {
          this.resuelto = true;
          this.tResuelto = 0;
          this.sonido.arreglo && this.sonido.arreglo();
        }
        return;
      }
    }
  }

  paso_luz(dt) {
    const ctx = this.ctx, w = this.w, h = this.h, P = this.panel;
    paredBonita(ctx, w, h, 0);
    rodapie(ctx, w, h - 60);
    const lx = w / 2, ly = h * 0.15;
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, ly - 22);
    ctx.stroke();
    ctx.fillStyle = '#3d3d42';
    ctx.beginPath();
    ctx.moveTo(lx - 40, ly);
    ctx.lineTo(lx + 40, ly);
    ctx.lineTo(lx + 14, ly - 24);
    ctx.lineTo(lx - 14, ly - 24);
    ctx.fill();
    const on = this.palancas.filter(x => x.on).length / this.nLuz;
    const brillo = this.resuelto ? 1 : 0;
    this.encendida += (brillo - this.encendida) * Math.min(1, dt * 4);
    ctx.fillStyle = this.encendida > 0.2 ? '#fff6c8' : '#bfbfa8';
    ctx.beginPath();
    ctx.arc(lx, ly + 8, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.roundRect(P.x + 8, P.y + 12, P.w, P.h, 14);
    ctx.fill();
    const gp = ctx.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h);
    gp.addColorStop(0, '#e9ecef');
    gp.addColorStop(1, '#b9c0c6');
    ctx.fillStyle = gp;
    ctx.beginPath();
    ctx.roundRect(P.x, P.y, P.w, P.h, 14);
    ctx.fill();
    ctx.fillStyle = '#2f3438';
    ctx.beginPath();
    ctx.roundRect(P.x + 12, P.y + P.h * 0.14, P.w - 24, P.h * 0.64, 8);
    ctx.fill();
    ctx.fillStyle = '#f2c230';
    ctx.beginPath();
    ctx.moveTo(P.x + P.w / 2 - 14, P.y + 6);
    ctx.lineTo(P.x + P.w / 2 + 14, P.y + 6);
    ctx.lineTo(P.x + P.w / 2, P.y + 30);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.font = '900 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡', P.x + P.w / 2, P.y + 15);
    const pista = !this.resuelto && (this.movs >= 8 || this.t > 25) ? this.solucionLuz() : -1;
    for (let i = 0; i < this.nLuz; i++) {
      const pl = this.palancas[i];
      pl.k += ((pl.on ? 1 : 0) - pl.k) * Math.min(1, dt * 18);
      const r = this.rectPalanca(i);
      ctx.fillStyle = '#1d2124';
      ctx.beginPath();
      ctx.roundRect(r.x, r.y, r.w, r.h, 6);
      ctx.fill();
      ctx.fillStyle = '#f4f4f4';
      ctx.beginPath();
      ctx.roundRect(r.x + 3, r.y + 3, r.w - 6, r.h - 6, 5);
      ctx.fill();
      const ly2 = r.y + r.h * (0.72 - pl.k * 0.44);
      ctx.fillStyle = '#3a3f44';
      ctx.fillRect(r.x + r.w * 0.35, r.y + r.h * 0.2, r.w * 0.3, r.h * 0.6);
      const gl = ctx.createLinearGradient(r.x, ly2 - 14, r.x, ly2 + 14);
      gl.addColorStop(0, pl.k > 0.5 ? '#5bd17a' : '#ff6b5e');
      gl.addColorStop(1, pl.k > 0.5 ? '#2d9a4c' : '#c23a2e');
      ctx.fillStyle = gl;
      ctx.beginPath();
      ctx.roundRect(r.x + r.w * 0.14, ly2 - 13, r.w * 0.72, 26, 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.fillRect(r.x + r.w * 0.2, ly2 - 10, r.w * 0.6, 4);
      ctx.fillStyle = pl.on ? '#39e07a' : '#ff4a3d';
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(r.x + r.w / 2, r.y - 12, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#e8eaec';
      ctx.font = '900 11px system-ui, sans-serif';
      ctx.fillText(pl.on ? 'ON' : 'OFF', r.x + r.w / 2, r.y + r.h + 12);
      ctx.font = '20px serif';
      ctx.fillStyle = '#000';
      ctx.fillText(this.etiquetas[i], r.x + r.w / 2, P.y + P.h * 0.9);
      if (i === pista) {
        ctx.strokeStyle = `rgba(255,213,79,${0.5 + Math.sin(this.t * 6) * 0.4})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(r.x - 6, r.y - 24, r.w + 12, r.h + 44, 10);
        ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(40,40,40,.75)';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText(`${this.movs} ${this.movs === 1 ? 'movimiento' : 'movimientos'}${pista >= 0 ? ' · pista ✨' : ''}`, w / 2, P.y + P.h + 26);
    if (this.puntero) {
      this.linterna.x += (this.puntero.x - this.linterna.x) * Math.min(1, dt * 12);
      this.linterna.y += (this.puntero.y - this.linterna.y) * Math.min(1, dt * 12);
    }
    const oscuro = 0.86 * (1 - this.encendida);
    if (oscuro > 0.01) {
      const L = this.linterna;
      const g = ctx.createRadialGradient(L.x, L.y, 40, L.x, L.y, 210);
      g.addColorStop(0, 'rgba(8,10,24,0)');
      g.addColorStop(1, `rgba(8,10,24,${oscuro})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgba(255,240,190,${0.08 * (1 - this.encendida)})`;
      ctx.beginPath();
      ctx.arc(L.x, L.y, 120, 0, Math.PI * 2);
      ctx.fill();
    }
    if (this.encendida > 0.05) {
      const g = ctx.createRadialGradient(lx, ly + 8, 5, lx, ly + 8, 220 * this.encendida);
      g.addColorStop(0, `rgba(255,245,200,${0.7 * this.encendida})`);
      g.addColorStop(1, 'rgba(255,245,200,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h * 0.6);
    }
    if (this.resuelto) this.tResuelto += dt;
    this.progreso = this.resuelto && this.tResuelto > 0.7 ? 1 : Math.min(0.95, on * 0.95);
  }

  iniciar_antihumedad() {
    this.manchasH = [];
    this.pendientes = [2.5, 5.5];
    this.totalH = 5 + this.pendientes.length;
    this.quitadas = 0;
    this.niebla = [];
    this.emojiPuntero = '🧴';
    for (let i = 0; i < 5; i++) this.nuevaHumedad();
  }

  nuevaHumedad() {
    const r = 40 + Math.random() * 25;
    const puntos = Array.from({ length: 70 }, () => {
      const a = Math.random() * Math.PI * 2;
      const d = Math.pow(Math.random(), 0.7);
      return [Math.cos(a) * d, Math.sin(a) * d * 0.85, 1.2 + Math.random() * 3.6, Math.random()];
    });
    this.manchasH.push({ x: this.w * (0.15 + Math.random() * 0.7), y: this.h * (0.25 + Math.random() * 0.55), r, r0: r, max: r * 1.3, puntos, forma: Array.from({ length: 7 }, () => [Math.random() - 0.5, Math.random() - 0.5, 0.4 + Math.random() * 0.5]) });
  }

  paso_antihumedad(dt) {
    const ctx = this.ctx;
    pared(ctx, this.w, this.h);
    rodapie(ctx, this.w, this.h - 60);
    if (this.pendientes.length && this.t > this.pendientes[0]) {
      this.pendientes.shift();
      this.nuevaHumedad();
      const m = this.manchasH[this.manchasH.length - 1];
      this.flotar(m.x, m.y - m.r - 20, '¡Ha salido otra!', '#d9534f');
      this.sonido.tono(300, 0, 0.2, { tipo: 'sine', volumen: 0.06, hasta: 200 });
    }
    const p = this.puntero;
    if (this.pulsado && p) {
      this.tNiebla = (this.tNiebla || 0) - dt;
      if (this.tNiebla <= 0) { this.tNiebla = 0.07; rociada(this.niebla, p.x + (Math.random() - 0.5) * 20, p.y + (Math.random() - 0.5) * 20, '225,245,255'); }
      if (Math.random() < 0.25) this.sonido.ruido(0.08, { volumen: 0.025, freq: 3200, q: 0.5 });
    }
    for (const m of this.manchasH) {
      const rociando = this.pulsado && p && Math.hypot(p.x - m.x, p.y - m.y) < m.r + 40;
      if (rociando) m.r -= 55 * dt;
      else m.r = Math.min(m.max, m.r + 6 * dt);
      if (m.r < 10) {
        m.fuera = true;
        this.quitadas++;
        this.sonido.pop();
        for (let k = 0; k < 8; k++) this.chispa(m.x, m.y, '✨', 150);
        continue;
      }
      const k = m.r / m.r0;
      const halo = ctx.createRadialGradient(m.x, m.y, m.r * 0.2, m.x, m.y, m.r * 1.5);
      halo.addColorStop(0, 'rgba(150,130,70,.28)');
      halo.addColorStop(0.7, 'rgba(170,150,90,.14)');
      halo.addColorStop(1, 'rgba(170,150,90,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * 1.5, 0, Math.PI * 2);
      ctx.fill();
      for (const [dx, dy, s] of m.forma) {
        const g = ctx.createRadialGradient(m.x + dx * m.r, m.y + dy * m.r, 0, m.x + dx * m.r, m.y + dy * m.r, m.r * s);
        g.addColorStop(0, 'rgba(55,65,40,.5)');
        g.addColorStop(1, 'rgba(70,80,50,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x + dx * m.r, m.y + dy * m.r, m.r * s, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const [dx, dy, s, c] of m.puntos) {
        if (Math.hypot(dx, dy) > Math.min(1, k)) continue;
        ctx.fillStyle = c < 0.5 ? 'rgba(30,38,24,.75)' : c < 0.8 ? 'rgba(70,90,50,.7)' : 'rgba(110,120,70,.6)';
        ctx.beginPath();
        ctx.arc(m.x + dx * m.r * 1.1, m.y + dy * m.r * 1.1, s * (0.7 + k * 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
      if (rociando) {
        ctx.fillStyle = 'rgba(255,255,255,.18)';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    this.manchasH = this.manchasH.filter(m => !m.fuera);
    dibujarRociadas(ctx, this.niebla, dt, 46);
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
    paredBonita(g, W, H, 0);
    const fondo = g.createLinearGradient(0, H * 0.15, 0, H);
    fondo.addColorStop(0, '#7fd0ef');
    fondo.addColorStop(0.6, '#3d93c8');
    fondo.addColorStop(1, '#23679c');
    g.fillStyle = fondo;
    g.fillRect(0, H * 0.15, W, H * 0.85);
    g.save();
    g.globalAlpha = 0.12;
    g.fillStyle = '#fff';
    for (let k = 0; k < 5; k++) {
      const x0 = W * (k / 5) + Math.sin(this.t * 0.4 + k) * 30;
      g.beginPath();
      g.moveTo(x0, H * 0.15);
      g.lineTo(x0 + 40, H * 0.15);
      g.lineTo(x0 + 120, H * 0.9);
      g.lineTo(x0 + 40, H * 0.9);
      g.fill();
    }
    g.restore();
    g.fillStyle = 'rgba(255,255,255,.6)';
    g.beginPath();
    g.moveTo(0, H * 0.15);
    for (let x = 0; x <= W; x += 12) g.lineTo(x, H * 0.15 + Math.sin(x * 0.05 + this.t * 2) * 2.5);
    g.lineTo(W, H * 0.15 + 5);
    g.lineTo(0, H * 0.15 + 5);
    g.fill();
    g.fillStyle = '#e8d29a';
    g.beginPath();
    g.moveTo(0, H * 0.9);
    for (let x = 0; x <= W; x += 30) g.lineTo(x, H * 0.885 + Math.sin(x * 0.05) * 6);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.fill();
    for (let k = 0; k < 26; k++) {
      const x = (k * 97) % W, y = H * 0.9 + ((k * 37) % 50);
      g.fillStyle = ['#c9b07a', '#a08560', '#e9dcc0', '#8f9aa0'][k % 4];
      g.beginPath();
      g.ellipse(x, y, 5 + (k % 3) * 2, 3.5 + (k % 2), 0, 0, Math.PI * 2);
      g.fill();
    }
    const cx = W * 0.7, cy = H * 0.9;
    g.fillStyle = '#b9a58a';
    g.fillRect(cx - 34, cy - 70, 68, 70);
    g.fillRect(cx - 44, cy - 96, 22, 96);
    g.fillRect(cx + 22, cy - 96, 22, 96);
    for (const x of [cx - 44, cx - 33, cx + 22, cx + 33]) g.fillRect(x, cy - 104, 8, 10);
    g.fillStyle = '#3b4c5e';
    g.beginPath();
    g.arc(cx, cy - 22, 13, Math.PI, 0);
    g.lineTo(cx + 13, cy);
    g.lineTo(cx - 13, cy);
    g.fill();
    g.fillRect(cx - 37, cy - 80, 8, 12);
    g.fillRect(cx + 29, cy - 80, 8, 12);
    g.fillStyle = 'rgba(0,0,0,.12)';
    g.fillRect(cx + 10, cy - 70, 24, 70);
    for (const [bx, alto, col] of [[0.1, 0.24, '#3e9b5a'], [0.17, 0.18, '#57b36a'], [0.24, 0.13, '#3e9b5a'], [0.88, 0.2, '#57b36a'], [0.94, 0.26, '#3e9b5a']]) {
      g.fillStyle = col;
      for (let k = 0; k < 3; k++) {
        const x = W * bx + (k - 1) * 8;
        g.beginPath();
        g.moveTo(x - 5, H * 0.9);
        const sw = Math.sin(this.t * 1.4 + bx * 9 + k) * 14;
        g.quadraticCurveTo(x + sw - 10, H * (0.9 - alto * 0.5), x + sw, H * (0.9 - alto));
        g.quadraticCurveTo(x + sw + 10, H * (0.9 - alto * 0.5), x + 5, H * 0.9);
        g.fill();
      }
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
      const cola = Math.sin(this.t * 10 + f.fase) * 5;
      g.fillStyle = f.color;
      g.globalAlpha = 0.85;
      g.beginPath();
      g.moveTo(-t * 0.75, 0);
      g.quadraticCurveTo(-t * 1.2, -t * 0.2 + cola * 0.5, -t * 1.6, -t * 0.62 + cola);
      g.quadraticCurveTo(-t * 1.35, cola * 0.6, -t * 1.6, t * 0.62 + cola);
      g.quadraticCurveTo(-t * 1.2, t * 0.2 + cola * 0.5, -t * 0.75, 0);
      g.fill();
      g.beginPath();
      g.moveTo(-t * 0.3, -t * 0.5);
      g.quadraticCurveTo(0, -t * 1.05, t * 0.35, -t * 0.55);
      g.fill();
      g.globalAlpha = 1;
      const gf = g.createLinearGradient(0, -t * 0.62, 0, t * 0.62);
      gf.addColorStop(0, f.color);
      gf.addColorStop(0.55, f.color);
      gf.addColorStop(1, 'rgba(255,255,255,.85)');
      g.fillStyle = gf;
      g.beginPath();
      g.ellipse(0, 0, t, t * 0.62, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(0,0,0,.12)';
      g.lineWidth = 1.2;
      for (const k of [-0.35, -0.05, 0.25]) {
        g.beginPath();
        g.arc(t * k, 0, t * 0.35, -0.9, 0.9);
        g.stroke();
      }
      g.fillStyle = 'rgba(255,255,255,.35)';
      g.beginPath();
      g.ellipse(t * 0.1, -t * 0.32, t * 0.45, t * 0.1, -0.1, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(0,0,0,.18)';
      g.beginPath();
      g.ellipse(-t * 0.05, t * 0.15, t * 0.28, t * 0.12, 0.5 + Math.sin(this.t * 8 + f.fase) * 0.3, 0, Math.PI * 2);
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
    paredBonita(g, W, H, 0);
    g.save();
    g.beginPath();
    g.rect(0, H * 0.62, W, H * 0.38);
    g.clip();
    sueloMadera(g, W, H, 0);
    g.restore();
    rodapie(g, W, H * 0.62 - 26);
    g.fillStyle = 'rgba(0,0,0,.18)';
    g.beginPath();
    g.ellipse(W / 2 + 6, H * 0.79, W * 0.47, H * 0.11, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#c56b5a';
    g.beginPath();
    g.ellipse(W / 2, H * 0.78, W * 0.46, H * 0.11, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#f2d9bd';
    g.lineWidth = 3;
    g.setLineDash([10, 7]);
    g.beginPath();
    g.ellipse(W / 2, H * 0.78, W * 0.4, H * 0.085, 0, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);
    const ty = Math.max(H * 0.17, 128);
    const tw = Math.min(W * 0.74, 420, (H * 0.62 - ty - 40) / 0.6);
    const th = tw * 0.6;
    const tx = (W - tw) / 2;
    const gmu = g.createLinearGradient(0, ty + th + 10, 0, H * 0.62);
    gmu.addColorStop(0, '#86603f');
    gmu.addColorStop(1, '#5e412a');
    g.fillStyle = gmu;
    g.beginPath();
    g.roundRect(W / 2 - tw * 0.45, ty + th + 18, tw * 0.9, H * 0.62 - ty - th - 18, 6);
    g.fill();
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.fillRect(W / 2 - 1, ty + th + 28, 2, H * 0.62 - ty - th - 36);
    g.fillStyle = '#d9b48a';
    for (const s2 of [-1, 1]) { g.beginPath(); g.arc(W / 2 + s2 * 12, ty + th + 18 + (H * 0.62 - ty - th - 18) / 2, 3, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#333';
    g.fillRect(W / 2 - 20, ty + th + 8, 40, 12);
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.beginPath();
    g.roundRect(tx - 6, ty - 4, tw + 20, th + 20, 14);
    g.fill();
    const gtv = g.createLinearGradient(0, ty - 10, 0, ty + th + 10);
    gtv.addColorStop(0, '#3a3a40');
    gtv.addColorStop(1, '#16161a');
    g.fillStyle = gtv;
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
    const brillo = g.createLinearGradient(tx, ty, tx + tw, ty + th);
    brillo.addColorStop(0, 'rgba(255,255,255,.18)');
    brillo.addColorStop(0.4, 'rgba(255,255,255,0)');
    g.fillStyle = brillo;
    g.fillRect(tx, ty, tw, th);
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
      g.fillStyle = 'rgba(0,0,0,.2)';
      g.beginPath();
      g.ellipse(cx, cy + 46, 46, 10, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = color;
      g.lineWidth = 12;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx + 30, cy + 30);
      const ondas = this.cnEnfado > 0.5 ? 18 : 8;
      const colaX = cx + 62, colaY = cy - 20 + Math.sin(this.t * (this.cnEnfado > 0.5 ? 10 : 3) + gt.fase) * ondas * 0.5;
      g.quadraticCurveTo(cx + 74, cy + 20 + Math.sin(this.t * (this.cnEnfado > 0.5 ? 10 : 3) + gt.fase) * ondas, colaX, colaY);
      g.stroke();
      const gcu = g.createRadialGradient(cx - 14, cy - 20 - bote, 6, cx, cy - bote, 56);
      gcu.addColorStop(0, color);
      gcu.addColorStop(1, color);
      g.fillStyle = gcu;
      g.beginPath();
      g.ellipse(cx, cy - bote, 42, 50, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.arc(cx, cy - 58 - bote, 30, 0, Math.PI * 2);
      g.fill();
      for (const s of [-1, 1]) {
        const caida = this.cnEnfado > 0.6 ? 10 : 0;
        g.fillStyle = color;
        g.beginPath();
        g.moveTo(cx + s * 27, cy - 68 - bote);
        g.lineTo(cx + s * 23, cy - 98 - bote + caida);
        g.lineTo(cx + s * 5, cy - 83 - bote);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(0,0,0,.22)';
        g.beginPath();
        g.moveTo(cx + s * 23, cy - 74 - bote);
        g.lineTo(cx + s * 21, cy - 92 - bote + caida);
        g.lineTo(cx + s * 11, cy - 82 - bote);
        g.closePath();
        g.fill();
      }
      g.fillStyle = 'rgba(0,0,0,.1)';
      for (const k of [0, 1, 2]) {
        g.beginPath();
        g.ellipse(cx, cy - 36 + k * 18 - bote, 30 - k * 4, 4, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = 'rgba(255,255,255,.15)';
      g.beginPath();
      g.ellipse(cx - 16, cy - 16 - bote, 10, 22, 0.2, 0, Math.PI * 2);
      g.fill();
      for (const s of [-1, 1]) {
        g.fillStyle = color;
        g.beginPath();
        g.ellipse(cx + s * 22, cy + 42 - bote * 0.3, 13, 8, 0, 0, Math.PI * 2);
        g.fill();
      }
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
