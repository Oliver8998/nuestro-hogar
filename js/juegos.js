import { CATALOGO } from './catalogo.js';

const INGREDIENTES = ['🍅', '🧀', '🥚', '🥬', '🍞', '🥓', '🍄', '🧅', '🥕', '🍗', '🥔', '🌶️'];
const RECETAS = [
  { nombre: 'Tostada', pasos: ['🍞', '🧀', '🍅'] },
  { nombre: 'Tortilla', pasos: ['🥔', '🧅', '🥚'] },
  { nombre: 'Ensalada', pasos: ['🥬', '🍅', '🥕', '🧅'] },
  { nombre: 'Sándwich', pasos: ['🍞', '🥓', '🧀', '🍞'] },
  { nombre: 'Pizza', pasos: ['🍞', '🍅', '🧀', '🍄'] },
  { nombre: 'Pollo asado', pasos: ['🍗', '🥔', '🌶️'] },
  { nombre: 'Huevos rotos', pasos: ['🥔', '🥚', '🥓'] },
  { nombre: 'Revuelto', pasos: ['🥚', '🍄', '🧅', '🧀'] }
];

export const JUEGOS = [
  { id: 'cocina', icono: '🍳', nombre: 'Cocina rápida', texto: 'Prepara las recetas antes de que se acabe el tiempo', premio: 45 },
  { id: 'memory', icono: '🃏', nombre: 'Parejas', texto: 'Encuentra las parejas de muebles', premio: 40 },
  { id: 'puzzle', icono: '🧩', nombre: 'Puzzle', texto: 'Recompón una de vuestras fotos (o la casa)', premio: 50 }
];

export const PARTIDAS_PREMIADAS = 3;

const EXTRA = {
  gotera: { icono: '🔧', nombre: 'Arreglar la tubería' },
  luz: { icono: '⚡', nombre: 'Cuadro eléctrico' },
  duelo: { icono: '🧽', nombre: 'Duelo de limpieza' },
  equipo: { icono: '👩‍🍳', nombre: 'Cocina en equipo' }
};

export const JUEGOS_DOS = [
  { id: 'duelo', icono: '🧽', nombre: 'Duelo de limpieza', texto: 'Uno arriba y otro abajo: ¡quien limpie antes sus manchas gana!', premio: 40 },
  { id: 'equipo', icono: '👩‍🍳', nombre: 'Cocina en equipo', texto: 'Cada uno tiene la mitad de los ingredientes: ¡coordinaos!', premio: 50 }
];

function barajar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

import { conIntro } from './intro.js';

export class Juegos {
  constructor({ sonido, miniaturas }) {
    this.sonido = sonido;
    this.mini = miniaturas;
    const capa = document.createElement('div');
    capa.id = 'juego';
    capa.className = 'oculto';
    capa.innerHTML = `
      <div class="jg-cabecera">
        <div><b class="jg-titulo"></b><small class="jg-info"></small></div>
        <span class="jg-premio oculto"></span>
        <button class="cerrar">✕</button>
      </div>
      <div class="jg-tiempo"><i></i></div>
      <div class="jg-cuerpo"></div>`;
    document.body.appendChild(capa);
    this.capa = capa;
    this.cuerpo = capa.querySelector('.jg-cuerpo');
    capa.querySelector('.cerrar').addEventListener('click', () => this.terminar(null));
  }

  info(texto) {
    const el = this.capa.querySelector('.jg-info');
    const antes = el.textContent;
    el.textContent = texto;
    if (texto && antes && texto !== antes && this.capa.classList.contains('abierto') && !this.cuerpo.querySelector('.jg-final')) {
      const malo = /¡(Le |Ese |Eso |Te |Ojo|Cuidado|No )|no es|falta|de más|mal/i.test(texto);
      el.classList.remove('jg-info-nuevo', 'jg-info-mal');
      void el.offsetWidth;
      el.classList.add(malo ? 'jg-info-mal' : 'jg-info-nuevo');
      if (malo) {
        const c = this.cuerpo.firstElementChild;
        if (c) { c.classList.remove('j3-tiembla'); void c.offsetWidth; c.classList.add('j3-tiembla'); }
      }
    }
  }

  tiempo(k) {
    const el = this.capa.querySelector('.jg-tiempo');
    el.classList.toggle('oculto', k === null);
    if (k !== null) {
      el.querySelector('i').style.width = `${Math.max(0, k) * 100}%`;
      el.classList.toggle('poco', k < 0.25);
      const ahora = performance.now();
      if (k > 0 && k < 0.2 && ahora - (this.ultimoTic || 0) > (k < 0.08 ? 260 : 520)) {
        this.ultimoTic = ahora;
        this.sonido.tic();
      }
    }
  }

  ponerPremio(texto) {
    this.premioSiguiente = texto || null;
    return this;
  }

  pintarPremio(texto) {
    const el = this.capa.querySelector('.jg-premio');
    el.classList.toggle('oculto', !texto);
    el.textContent = texto ? `🎁 ${texto}` : '';
  }

  jugar(id, extra = {}) {
    const def = JUEGOS.find(x => x.id === id) || EXTRA[id];
    const premio = extra.premio || this.premioSiguiente || null;
    this.premioSiguiente = null;
    if ((id === 'gotera' || id === 'luz') && this.mj) return this.mj.jugar(id, null, premio, `jue:${id}`);
    return conIntro({ clave: `jue:${id}`, icono: def.icono, nombre: def.nombre, sonido: this.sonido, premio, ...(extra.intro || {}) }, () => { this.pintarPremio(premio); return this.jugarYa(id, extra); });
  }

  jugarYa(id, extra = {}) {
    return new Promise(resolve => {
      this.resolver = resolve;
      const j = JUEGOS.find(x => x.id === id) || EXTRA[id];
      this.claveRecord = `jue:${id}`;
      this.capa.querySelector('.jg-titulo').textContent = `${j.icono} ${j.nombre}`;
      this.capa.classList.remove('oculto');
      requestAnimationFrame(() => this.capa.classList.add('abierto'));
      this.tiempo(null);
      if (id === 'cocina') this.cocina();
      else if (id === 'memory') this.memory();
      else if (id === 'puzzle') this.puzzle(extra.imagen);
      else if (id === 'gotera') this.gotera();
      else if (id === 'luz') this.luz();
      else if (id === 'duelo') this.duelo();
      else if (id === 'equipo') this.equipo();
    });
  }

  custom(icono, nombre, montar, intro = null) {
    if (!intro && this.siguienteIntro) intro = this.siguienteIntro;
    this.siguienteIntro = null;
    const premio = this.premioSiguiente || (intro && intro.premio) || null;
    this.premioSiguiente = null;
    if (!intro) {
      const clave = nombre.startsWith('Bañar a') ? 'bano' : nombre === 'Tender la ropa' ? 'tender' : nombre === 'Atrapa los copos' ? 'copos' : nombre.startsWith('Entrenar:') ? 'entrenar' : nombre === 'Carrera de mascotas' ? 'carrera' : nombre.startsWith('Paseo con') ? 'paseo' : null;
      if (clave) intro = { clave };
    }
    const clave = intro && intro.clave;
    const cuenta = !!clave && /^(trab:|fav:|tender$|copos$|carrera$|paseo$|entrenar$|bano$)/.test(clave);
    return conIntro(intro ? { icono, nombre, sonido: this.sonido, premio, ...intro } : null, () => { this.pintarPremio(premio); return this.customYa(icono, nombre, montar, { clave: clave || nombre, cuenta }); });
  }

  customYa(icono, nombre, montar, op = {}) {
    return new Promise(resolve => {
      this.resolver = resolve;
      this.claveRecord = op.clave || nombre;
      this.capa.querySelector('.jg-titulo').textContent = `${icono} ${nombre}`;
      this.info('');
      this.capa.classList.remove('oculto');
      requestAnimationFrame(() => this.capa.classList.add('abierto'));
      this.tiempo(null);
      this.cuerpo.innerHTML = '';
      if (!op.cuenta) {
        montar(this);
        return;
      }
      const yo = resolve;
      const capa = document.createElement('div');
      capa.className = 'jg-cuenta';
      this.capa.appendChild(capa);
      const pasos = ['3', '2', '1', '¡Ya!'];
      let i = 0;
      const siguiente = () => {
        if (this.resolver !== yo) { capa.remove(); return; }
        if (i >= pasos.length) {
          capa.remove();
          montar(this);
          return;
        }
        const ya = i === pasos.length - 1;
        capa.innerHTML = `<b class="${ya ? 'ya' : ''}">${pasos[i]}</b>`;
        this.sonido.tono(ya ? 880 : 520, 0, ya ? 0.25 : 0.12, { tipo: 'triangle', volumen: 0.1 });
        i++;
        setTimeout(siguiente, ya ? 380 : 560);
      };
      siguiente();
    });
  }

  terminar(resultado) {
    if (this.alTerminar) {
      this.alTerminar();
      this.alTerminar = null;
    }
    clearInterval(this.reloj);
    this.reloj = null;
    this.capa.classList.remove('abierto');
    setTimeout(() => { if (!this.resolver) this.capa.classList.add('oculto'); }, 250);
    if (this.resolver) this.resolver(resultado);
    this.resolver = null;
  }

  final(texto, puntos) {
    if (this.alTerminar) {
      const f = this.alTerminar;
      this.alTerminar = null;
      try { f(); } catch (e) {}
    }
    clearInterval(this.reloj);
    this.reloj = null;
    this.tiempo(null);
    const p = Math.max(0, Math.min(1, Number(puntos) || 0));
    const duro = String(this.claveRecord || '').startsWith('trab:');
    const cortes = duro ? [0.93, 0.72, 0.4] : this.modoEncargo ? [0.85, 0.6, 0.3] : [0.75, 0.45, 0.15];
    const nEst = x => (x >= cortes[0] ? 3 : x >= cortes[1] ? 2 : x >= cortes[2] ? 1 : 0);
    const estrellas = nEst(p);
    let records = {};
    try { records = JSON.parse(localStorage.getItem('hogar-records')) || {}; } catch (e) {}
    const clave = this.claveRecord || 'juego';
    const previo = records[clave];
    const record = previo !== undefined && p > previo + 0.005;
    if (previo === undefined || p > previo) {
      records[clave] = Math.round(p * 1000) / 1000;
      try { localStorage.setItem('hogar-records', JSON.stringify(records)); } catch (e) {}
    }
    const mejor = Math.max(p, previo || 0);
    const estMejor = nEst(mejor);
    this.cuerpo.innerHTML = `<div class="jg-final"><div class="jg-estrellas">${[0, 1, 2].map(() => '<i>⭐</i>').join('')}</div>
      ${record ? '<div class="jg-record">🏆 ¡Nuevo récord!</div>' : ''}<b>${texto}</b>
      ${estrellas < 3 && p > 0 ? `<div class="jg-falta">Te ha faltado un <b>${Math.max(1, Math.ceil((cortes[2 - estrellas] - p) * 100))} %</b> para ${'⭐'.repeat(estrellas + 1)}</div>` : ''}
      ${previo !== undefined && !record ? `<div class="jg-mejor">Vuestro mejor: ${'⭐'.repeat(estMejor) || '—'}</div>` : ''}
      <button class="primario">Recoger premio</button></div>`;
    const ii = this.cuerpo.querySelectorAll('.jg-estrellas i');
    for (let k = 0; k < estrellas; k++) {
      setTimeout(() => {
        if (!ii[k].isConnected) return;
        ii[k].classList.add('on');
        this.sonido.tono(660 * Math.pow(1.26, k), 0, 0.22, { tipo: 'triangle', volumen: 0.12 });
      }, 250 + k * 320);
    }
    setTimeout(() => this.sonido.premio(), 250 + estrellas * 320);
    if (record || estrellas === 3) this.confeti();
    this.cuerpo.querySelector('button').addEventListener('click', () => this.terminar(puntos));
  }

  confeti() {
    const piezas = ['🎉', '🎊', '✨', '⭐', '💛', '💚'];
    for (let i = 0; i < 28; i++) {
      const c = document.createElement('i');
      c.className = 'jg-confeti';
      c.textContent = piezas[i % piezas.length];
      c.style.left = `${Math.random() * 100}vw`;
      c.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
      c.style.setProperty('--r', `${(Math.random() - 0.5) * 720}deg`);
      c.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
      c.style.animationDelay = `${Math.random() * 0.5}s`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3600);
    }
  }

  gotera() {
    let vueltas = 0;
    const total = 11;
    let quedan = 10;
    this.info('¡Toca la llave muchas veces para apretar la tubería!');
    this.cuerpo.innerHTML = `<div class="jg-tuberia"><div class="tubo"></div><div class="gotas">💧</div></div><button class="jg-llave">🔧</button><div class="jg-barra"><i></i></div>`;
    const llave = this.cuerpo.querySelector('.jg-llave');
    const barra = this.cuerpo.querySelector('.jg-barra i');
    llave.addEventListener('pointerdown', () => {
      vueltas++;
      llave.style.transform = `rotate(${vueltas * 35}deg)`;
      barra.style.width = `${Math.min(100, vueltas / total * 100)}%`;
      this.sonido.pop();
      if (vueltas >= total) {
        clearInterval(this.reloj);
        this.cuerpo.querySelector('.gotas').textContent = '✨';
        this.sonido.arreglo();
        setTimeout(() => this.terminar(true), 700);
      }
    });
    this.reloj = setInterval(() => {
      quedan -= 0.1;
      this.tiempo(quedan / 10);
      if (quedan <= 0) {
        vueltas = Math.max(0, vueltas - 6);
        quedan = 10;
        this.sonido.error();
        this.info('¡Se ha aflojado! Otra vez, más rápido');
      }
    }, 100);
  }

  luz() {
    const n = 5;
    const estado = Array(n).fill(true);
    const pulsar = (i, arr) => {
      for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < n) arr[k] = !arr[k];
    };
    for (let k = 0; k < 6; k++) pulsar(Math.floor(Math.random() * n), estado);
    if (estado.every(Boolean)) pulsar(2, estado);
    let movs = 0;
    this.info('Cada interruptor mueve también los de al lado. ¡Ponlos todos en ON!');
    const pintar = () => {
      this.cuerpo.innerHTML = `<div class="jg-cuadro"><div class="bombilla ${estado.every(Boolean) ? 'on' : ''}">💡</div><div class="interruptores">${estado.map((on, i) => `<button data-i="${i}" class="${on ? 'on' : ''}"><i></i><small>${on ? 'ON' : 'OFF'}</small></button>`).join('')}</div><small class="movs">${movs} movimientos</small></div>`;
      this.cuerpo.querySelectorAll('.interruptores button').forEach(b => b.addEventListener('click', () => {
        pulsar(Number(b.dataset.i), estado);
        movs++;
        this.sonido.pop();
        pintar();
        if (estado.every(Boolean)) {
          this.sonido.arreglo();
          setTimeout(() => this.terminar(true), 800);
        }
      }));
    };
    pintar();
  }

  duelo() {
    const manchas = () => Array.from({ length: 10 }, () => ({ x: 8 + Math.random() * 80, y: 12 + Math.random() * 70, vida: 3 }));
    const jugadores = [manchas(), manchas()];
    const quedan = [10, 10];
    let fin = false;
    this.info('Cada uno en su mitad. ¡Frotad (tocad) las manchas!');
    this.cuerpo.innerHTML = `<div class="jg-duelo">${[0, 1].map(j => `<div class="mitad m${j}"><b>${j === 0 ? '⬆️ Jugador 1' : '⬇️ Jugador 2'} · <span>10</span> manchas</b>${jugadores[j].map((m, i) => `<button class="mancha" data-j="${j}" data-i="${i}" style="left:${m.x}%;top:${m.y}%"></button>`).join('')}</div>`).join('')}</div>`;
    this.cuerpo.querySelectorAll('.mancha').forEach(b => b.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (fin) return;
      const j = Number(b.dataset.j);
      const m = jugadores[j][Number(b.dataset.i)];
      if (m.vida <= 0) return;
      m.vida--;
      b.style.opacity = 0.25 + m.vida * 0.25;
      b.style.transform = `scale(${0.6 + m.vida * 0.13})`;
      this.sonido.pop();
      if (m.vida === 0) {
        b.classList.add('limpia');
        quedan[j]--;
        this.cuerpo.querySelector(`.m${j} span`).textContent = quedan[j];
        if (quedan[j] === 0) {
          fin = true;
          this.sonido.premio();
          this.cuerpo.innerHTML = `<div class="jg-final"><span>🏆</span><b>¡Gana el jugador ${j + 1}!</b><button class="primario">Recoger premio</button></div>`;
          this.cuerpo.querySelector('button').addEventListener('click', () => this.terminar(1));
        }
      }
    }));
  }

  equipo() {
    const lista = barajar(RECETAS.slice()).slice(0, 4);
    let ronda = 0;
    let paso = 0;
    let hechas = 0;
    const total = 48;
    let quedan = total;
    const pintar = () => {
      const r = lista[ronda];
      const todos = barajar([...new Set([...r.pasos, ...barajar(INGREDIENTES.slice()).slice(0, 8)])]).slice(0, 10);
      for (const p of r.pasos) if (!todos.includes(p)) todos[Math.floor(Math.random() * todos.length)] = p;
      const mitades = [todos.filter((_, i) => i % 2 === 0), todos.filter((_, i) => i % 2 === 1)];
      this.info(`Receta ${ronda + 1} de ${lista.length}: ${r.nombre}`);
      this.cuerpo.innerHTML = `<div class="jg-duelo equipo">
        <div class="mitad m0 girada"><div class="jg-receta mini"><div class="pasos">${r.pasos.map((p, i) => `<span class="${i < paso ? 'hecho' : ''}">${p}</span>`).join('<i>›</i>')}</div></div><div class="jg-ingredientes">${mitades[0].map(o => `<button>${o}</button>`).join('')}</div></div>
        <div class="mitad m1"><div class="jg-receta mini"><div class="pasos">${r.pasos.map((p, i) => `<span class="${i < paso ? 'hecho' : ''}">${p}</span>`).join('<i>›</i>')}</div></div><div class="jg-ingredientes">${mitades[1].map(o => `<button>${o}</button>`).join('')}</div></div>
      </div>`;
      this.cuerpo.querySelectorAll('.jg-ingredientes button').forEach(b => b.addEventListener('click', () => {
        if (b.textContent === r.pasos[paso]) {
          paso++;
          this.sonido.pop();
          this.cuerpo.querySelectorAll('.pasos').forEach(ps => ps.children[(paso - 1) * 2] && ps.children[(paso - 1) * 2].classList.add('hecho'));
          if (paso >= r.pasos.length) {
            hechas++;
            ronda++;
            paso = 0;
            this.sonido.arreglo();
            if (ronda >= lista.length) return this.final(`¡${hechas} recetas en equipo!`, hechas / lista.length);
            setTimeout(pintar, 350);
          }
        } else {
          this.sonido.error();
          quedan -= 2;
        }
      }));
    };
    pintar();
    this.reloj = setInterval(() => {
      quedan -= 0.1;
      this.tiempo(quedan / total);
      if (quedan <= 0) this.final(`Se acabó el tiempo: ${hechas} recetas`, hechas / lista.length);
    }, 100);
  }

  cocina() {
    const OBJETIVO = 6;
    const total = 40;
    let quedan = total;
    let hechas = 0;
    let perfectas = 0;
    let paso = 0;
    let fallosReceta = 0;
    let anterior = null;
    let r = null;
    const nueva = () => {
      const posibles = RECETAS.filter(x => x !== anterior);
      r = posibles[Math.floor(Math.random() * posibles.length)];
      anterior = r;
      paso = 0;
      fallosReceta = 0;
    };
    const pintar = () => {
      if (!this.reloj && hechas) return;
      const extra = Math.min(8, 5 + hechas);
      const opciones = barajar([...new Set([...r.pasos, ...barajar(INGREDIENTES.filter(x => !r.pasos.includes(x))).slice(0, extra)])]).slice(0, 9);
      this.info(`${hechas} de ${OBJETIVO} platos${perfectas ? ` · ${perfectas} ⭐` : ''} · Toca los ingredientes en orden`);
      this.cuerpo.innerHTML = `
        <div class="jg-receta"><b>${r.nombre}</b><div class="pasos">${r.pasos.map((p, i) => `<span class="${i < paso ? 'hecho' : ''}">${p}</span>`).join('<i>›</i>')}</div></div>
        <div class="jg-sarten"><span class="js-sarten">🍳</span><div class="js-dentro"></div></div>
        <div class="jg-ingredientes">${opciones.map(o => `<button>${o}</button>`).join('')}</div>`;
      const sarten = this.cuerpo.querySelector('.jg-sarten');
      this.cuerpo.querySelectorAll('.jg-ingredientes button').forEach(b => b.addEventListener('click', () => {
        if (quedan <= 0) return;
        if (b.textContent === r.pasos[paso]) {
          paso++;
          this.sonido.pop();
          b.classList.add('bien');
          const a = b.getBoundingClientRect();
          const d = sarten.getBoundingClientRect();
          const vuela = document.createElement('span');
          vuela.className = 'js-vuela';
          vuela.textContent = b.textContent;
          vuela.style.left = `${a.left + a.width / 2}px`;
          vuela.style.top = `${a.top + a.height / 2}px`;
          vuela.style.setProperty('--dx', `${d.left + d.width / 2 - (a.left + a.width / 2)}px`);
          vuela.style.setProperty('--dy', `${d.top + d.height / 2 - (a.top + a.height / 2)}px`);
          document.body.appendChild(vuela);
          setTimeout(() => {
            vuela.remove();
            const dentro = sarten.querySelector('.js-dentro');
            if (dentro) dentro.insertAdjacentHTML('beforeend', `<i>${b.textContent}</i>`);
            sarten.classList.remove('salta');
            void sarten.offsetWidth;
            sarten.classList.add('salta');
            this.sonido.ruido(0.25, { volumen: 0.05, freq: 3500, q: 0.7 });
          }, 280);
          const spans = this.cuerpo.querySelectorAll('.pasos span');
          if (spans[paso - 1]) spans[paso - 1].classList.add('hecho');
          if (paso >= r.pasos.length) {
            hechas++;
            const perfecta = fallosReceta === 0;
            if (perfecta) perfectas++;
            quedan = Math.min(total, quedan + (perfecta ? 6 : 4));
            this.sonido.arreglo();
            setTimeout(() => {
              sarten.insertAdjacentHTML('beforeend', `<div class="js-listo">${perfecta ? '⭐ ¡Perfecto!' : '¡Listo!'} +${perfecta ? 6 : 4} s</div>`);
            }, 300);
            if (hechas >= OBJETIVO) return setTimeout(() => this.final(`¡${hechas} platos${perfectas ? `, ${perfectas} perfectos` : ''}!`, perfectas >= 4 ? 1 : 0.85), 700);
            nueva();
            setTimeout(pintar, 900);
          }
        } else {
          this.sonido.error();
          b.classList.add('mal');
          fallosReceta++;
          quedan -= 2;
          setTimeout(() => b.classList.remove('mal'), 300);
        }
      }));
    };
    nueva();
    pintar();
    this.reloj = setInterval(() => {
      quedan -= 0.1;
      this.tiempo(quedan / total);
      if (quedan <= 0) this.final(`Se acabó el tiempo: ${hechas} de ${OBJETIVO} platos`, Math.min(1, hechas / OBJETIVO));
    }, 100);
  }

  memory() {
    const ids = barajar(CATALOGO.filter(d => d.enTienda !== false && !d.temporada)
      .map(d => d.id)).slice(0, 8);
    const cartas = barajar([...ids, ...ids]);
    let abiertas = [];
    let parejas = 0;
    let fallos = 0;
    let racha = 0;
    let mirando = true;
    this.info('👀 ¡Memorizad dónde está cada cosa!');
    this.cuerpo.innerHTML = `<div class="jg-memory">${cartas.map((id, i) => `
      <button class="carta" data-i="${i}"><div class="dorso">🏠</div><div class="frente"><img src="${this.mini.item(id, 0)}" alt=""></div></button>`).join('')}</div>`;
    const botones = [...this.cuerpo.querySelectorAll('.carta')];
    setTimeout(() => botones.forEach(b => b.classList.add('vuelta')), 250);
    setTimeout(() => {
      botones.forEach(b => b.classList.remove('vuelta'));
      mirando = false;
      this.info('Toca dos cartas para darles la vuelta');
    }, 1900);
    botones.forEach(b => b.addEventListener('click', () => {
      if (mirando || abiertas.length >= 2 || b.classList.contains('vuelta')) return;
      b.classList.add('vuelta');
      this.sonido.tocar();
      abiertas.push(b);
      if (abiertas.length < 2) return;
      const [a, c] = abiertas;
      if (cartas[a.dataset.i] === cartas[c.dataset.i]) {
        parejas++;
        racha++;
        abiertas = [];
        this.sonido.arreglo();
        a.classList.add('hecha');
        c.classList.add('hecha');
        this.info(`${parejas} de 8 parejas · ${fallos} fallos${racha >= 2 ? ` · 🔥 ${racha} seguidas` : ''}`);
        if (parejas === 8) setTimeout(() => this.final(`¡Todas las parejas con ${fallos} fallos!`, fallos <= 5 ? 1 : fallos <= 10 ? 0.66 : 0.35), 500);
      } else {
        fallos++;
        racha = 0;
        this.info(`${parejas} de 8 parejas · ${fallos} fallos`);
        setTimeout(() => {
          a.classList.remove('vuelta');
          c.classList.remove('vuelta');
          abiertas = [];
        }, 750);
      }
    }));
  }

  puzzle(imagen) {
    const n = 3;
    let orden = barajar([...Array(n * n).keys()]);
    if (orden.every((v, i) => v === i)) orden = [1, 0, ...orden.slice(2)];
    let sel = null;
    let movimientos = 0;
    const total = 70;
    let quedan = total;
    let pistas = 2;
    this.info('Toca dos piezas para cambiarlas de sitio');
    const pintar = () => {
      this.cuerpo.innerHTML = `<div class="jg-puzzle">${orden.map((p, i) => {
        const x = (p % n) * 50;
        const y = Math.floor(p / n) * 50;
        return `<button data-i="${i}" class="${sel === i ? 'sel' : ''}${p === i ? ' ok' : ''}" style="background-image:url(${imagen});background-position:${x}% ${y}%"></button>`;
      }).join('')}</div><div class="jg-modelo"><img src="${imagen}" alt=""><small>Así tiene que quedar</small><button class="jg-pista"${pistas ? '' : ' disabled'}>💡 Pista (${pistas})</button></div>`;
      this.cuerpo.querySelector('.jg-pista').addEventListener('click', () => {
        if (!pistas) return;
        const i = orden.findIndex((v, k) => v !== k);
        if (i < 0) return;
        const j = orden.indexOf(i);
        [orden[i], orden[j]] = [orden[j], orden[i]];
        pistas--;
        quedan -= 6;
        sel = null;
        this.sonido.arreglo();
        if (orden.every((v, k) => v === k)) {
          pintar();
          return setTimeout(() => this.final(`¡Puzzle completo en ${movimientos} movimientos!`, 0.66), 400);
        }
        pintar();
        const pieza = this.cuerpo.querySelector(`.jg-puzzle button[data-i="${i}"]`);
        if (pieza) pieza.classList.add('pista');
      });
      this.cuerpo.querySelectorAll('.jg-puzzle button').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.i);
        if (sel === null) {
          sel = i;
          this.sonido.tocar();
        } else {
          [orden[sel], orden[i]] = [orden[i], orden[sel]];
          sel = null;
          movimientos++;
          this.sonido.pop();
          if (orden.every((v, k) => v === k)) {
            pintar();
            return setTimeout(() => this.final(`¡Puzzle completo en ${movimientos} movimientos!`, quedan > total * 0.5 ? 1 : quedan > total * 0.2 ? 0.66 : 0.4), 400);
          }
        }
        pintar();
      }));
    };
    pintar();
    this.reloj = setInterval(() => {
      quedan -= 0.1;
      this.tiempo(quedan / total);
      if (quedan <= 0) this.final('Se acabó el tiempo', 0.2);
    }, 100);
  }
}
