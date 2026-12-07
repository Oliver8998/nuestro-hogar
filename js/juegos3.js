import { cronometro, bucle, chispas, marcador, limitar, barajar, alTerminar, azar, elegir } from './trabajos2.js';
import { jugarPanadero, jugarLavacoches, jugarMusico, jugarMecanico, jugarRecepcion } from './trabajos4.js';

const tiembla = el => {
  el.classList.remove('j3-tiembla');
  void el.offsetWidth;
  el.classList.add('j3-tiembla');
};

const flotar = (caja, x, y, texto, clase = '') => {
  const r = caja.getBoundingClientRect();
  const e = document.createElement('b');
  e.className = `j3-flota ${clase}`;
  e.textContent = texto;
  e.style.left = `${x - r.left}px`;
  e.style.top = `${y - r.top}px`;
  caja.appendChild(e);
  setTimeout(() => e.remove(), 900);
};

const centro = el => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};

function lienzo(cv, alto) {
  const r = window.devicePixelRatio || 1;
  const w = Math.min(380, cv.parentElement.clientWidth || 340);
  cv.width = w * r;
  cv.height = alto * r;
  cv.style.width = `${w}px`;
  cv.style.height = `${alto}px`;
  const ctx = cv.getContext('2d');
  ctx.setTransform(r, 0, 0, r, 0, 0);
  return { ctx, w, h: alto };
}

export const PANADERO = {
  id: 'panadero', icono: '🥖', nombre: 'Panadero de madrugada', texto: 'Sacad cada pan del horno cuando esté doradito: ni crudo ni quemado', pago: 120,
  jugar: (j, s) => jugarPanadero(j, s)
};

export const LAVACOCHES = {
  id: 'lavacoches', icono: '🚿', nombre: 'Túnel de lavado', texto: 'Enjabonad el barro con la esponja y luego aclarad la espuma con la manguera', pago: 115,
  jugar: (j, s) => jugarLavacoches(j, s)
};

export const MUSICO = {
  id: 'musico', icono: '🎸', nombre: 'Músico callejero', texto: 'Tocad cada nota justo cuando llegue a la línea. ¡Con racha caen más monedas al sombrero!', pago: 110,
  jugar: (j, s) => jugarMusico(j, s)
};

export const MECANICO = {
  id: 'mecanico', icono: '🔧', nombre: 'Taller de neumáticos', texto: 'Inflad cada rueda hasta la zona verde. ¡Si os pasáis, revienta!', pago: 125,
  jugar: (j, s) => jugarMecanico(j, s)
};

export const RECEPCION = {
  id: 'recepcion', icono: '🛎️', nombre: 'Recepcionista de hotel', texto: 'Dad a cada huésped la llave de su habitación y colgad las que os devuelvan', pago: 120,
  jugar: (j, s) => jugarRecepcion(j, s)
};

const LISTA = {
  icono: '🛒',
  jugar(j, s) {
    const PRODUCTOS = ['🍎', '🥛', '🍞', '🧀', '🥚', '🍌', '🐟', '🥕', '🍅'];
    const FRASES = ['¡Qué memoria tenéis!', '¡Eso es, cariño!', '¡Igualitos que vuestro padre!', '¡Perfecto!'];
    const RONDAS = 7;
    j.info('Mamá dice la lista una vez. Luego toca los productos en el mismo orden');
    j.cuerpo.innerHTML = `<div class="t2 j3-lista"><div class="t2-marcador"></div>
      <div class="ls-mama"><span>👵</span><p></p></div>
      <div class="ls-carro">🛒<div></div></div>
      <div class="ls-estante"></div></div>`;
    const caja = j.cuerpo.querySelector('.j3-lista');
    const bocadillo = caja.querySelector('.ls-mama p');
    const carro = caja.querySelector('.ls-carro div');
    const estante = caja.querySelector('.ls-estante');
    let ronda = 0, vidas = 2, seq = [], paso = 0, fase = 'mira', completas = 0;
    let orden = PRODUCTOS.slice();
    const pintar = () => marcador(j, `📝 Lista ${Math.min(ronda + 1, RONDAS)} de ${RONDAS} · ${'❤️'.repeat(Math.max(0, vidas))}${'🤍'.repeat(2 - vidas)}`);
    const montarEstante = () => {
      estante.innerHTML = orden.map(p => `<button data-p="${p}">${p}</button>`).join('');
      estante.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); elegirP(b); }));
    };
    const esperas = [];
    const luego = (fn, ms) => esperas.push(setTimeout(fn, ms));
    alTerminar(j, () => esperas.forEach(clearTimeout));
    const empezar = () => {
      fase = 'mira';
      caja.classList.add('mirando');
      paso = 0;
      carro.innerHTML = '';
      seq = Array.from({ length: ronda + 3 }, () => elegir(PRODUCTOS));
      if (ronda >= 2) { orden = barajar(orden.slice()); montarEstante(); }
      pintar();
      bocadillo.innerHTML = 'Apuntad…';
      const ms = Math.max(520, 900 - ronda * 60);
      seq.forEach((p, i) => luego(() => {
        bocadillo.innerHTML = `<b class="ls-grande">${p}</b>`;
        s.sonido.tono(523 + i * 60, 0, 0.15, { tipo: 'sine', volumen: 0.09 });
      }, 600 + i * ms));
      luego(() => {
        bocadillo.innerHTML = '¡Ahora vosotros!';
        fase = 'toca';
        caja.classList.remove('mirando');
      }, 600 + seq.length * ms);
    };
    const elegirP = b => {
      if (fase !== 'toca') return;
      const p = b.dataset.p;
      if (p === seq[paso]) {
        paso++;
        s.sonido.tono(660 + paso * 40, 0, 0.1, { tipo: 'triangle', volumen: 0.1 });
        b.classList.remove('bien');
        void b.offsetWidth;
        b.classList.add('bien');
        const i = document.createElement('i');
        i.textContent = p;
        carro.appendChild(i);
        if (paso >= seq.length) {
          fase = 'espera';
          completas++;
          ronda++;
          s.sonido.arreglo();
          bocadillo.textContent = elegir(FRASES);
          const [x, y] = centro(carro);
          chispas(caja, x, y, '✨', 6);
          if (ronda >= RONDAS) luego(acabar, 900);
          else luego(empezar, 1200);
        }
      } else {
        vidas--;
        fase = 'espera';
        s.sonido.error();
        tiembla(b);
        bocadillo.innerHTML = `¡Eso no! Era ${seq[paso]}`;
        pintar();
        if (vidas <= 0) luego(acabar, 1100);
        else luego(empezar, 1500);
      }
    };
    const acabar = () => j.final(completas >= RONDAS ? '¡La lista entera sin fallar! Mamá está orgullosa' : `¡${completas} listas completas!`, limitar(completas / (RONDAS - 1)));
    montarEstante();
    empezar();
  }
};

const TOPOS = {
  icono: '🔨',
  jugar(j, s) {
    const BICHOS = [
      { e: '🐹', tipo: 'topo', p: 0.62, puntos: 1 },
      { e: '🐹', tipo: 'oro', p: 0.1, puntos: 3 },
      { e: '🌷', tipo: 'flor', p: 0.15, puntos: -2 },
      { e: '🐱', tipo: 'gato', p: 0.13, puntos: -2 }
    ];
    const QUEJAS = { flor: '¡Mis tulipanes no! 😱', gato: '¡Al gato no, criaturas! 🐱' };
    j.info('¡Dales a los topos! Ni a las flores de Don Ramón ni a su gato');
    j.cuerpo.innerHTML = `<div class="t2 j3-topos"><div class="t2-marcador"></div><div class="tp-ramon"><span>👴</span><p>¡Que me destrozan el huerto!</p></div>
      <div class="tp-huerto">${Array.from({ length: 9 }, (_, i) => `<button class="tp-agujero" data-i="${i}"><span></span></button>`).join('')}</div></div>`;
    const caja = j.cuerpo.querySelector('.j3-topos');
    const ramon = caja.querySelector('.tp-ramon p');
    const agujeros = [...caja.querySelectorAll('.tp-agujero')].map(el => ({ el, b: null, t: 0, dur: 0 }));
    let puntos = 0, golpes = 0, escapados = 0, errores = 0, t = 0, prox = 0.5;
    const pintar = () => marcador(j, `🔨 ${golpes} topos · 💨 ${escapados} escapados`);
    pintar();
    const elegirBicho = () => {
      let r = Math.random();
      for (const b of BICHOS) { r -= b.p; if (r <= 0) return b; }
      return BICHOS[0];
    };
    const bajar = a => {
      a.b = null;
      a.el.classList.remove('arriba', 'oro', 'flor', 'gato', 'topo');
    };
    agujeros.forEach(a => a.el.addEventListener('pointerdown', e => {
      e.preventDefault();
      a.el.classList.remove('martillo');
      void a.el.offsetWidth;
      a.el.classList.add('martillo');
      if (!a.b || a.golpeado) return;
      const b = a.b;
      a.golpeado = true;
      puntos += b.puntos;
      if (b.puntos > 0) {
        golpes++;
        s.sonido.tono(b.tipo === 'oro' ? 1047 : 330, 0, 0.12, { tipo: 'square', volumen: 0.07, hasta: 180 });
        chispas(caja, e.clientX, e.clientY, b.tipo === 'oro' ? '⭐' : '💫', b.tipo === 'oro' ? 7 : 4);
        flotar(caja, e.clientX, e.clientY - 30, `+${b.puntos}`, b.tipo === 'oro' ? 'oro' : 'bien');
        a.el.querySelector('span').textContent = '😵';
        ramon.textContent = b.tipo === 'oro' ? '¡El topo dorado! ¡Bravo!' : elegir(['¡Toma!', '¡Eso es!', '¡Dale!', '¡Ja!']);
      } else {
        errores++;
        s.sonido.error();
        tiembla(caja);
        flotar(caja, e.clientX, e.clientY - 30, `${b.puntos}`, 'mal');
        ramon.textContent = QUEJAS[b.tipo];
      }
      a.dur = Math.min(a.dur, a.t + 0.25);
      pintar();
    }));
    const parar = bucle(j, dt => {
      t += dt;
      prox -= dt;
      if (prox <= 0) {
        prox = Math.max(0.32, 0.75 - t * 0.012) * (0.7 + Math.random() * 0.6);
        const libres = agujeros.filter(a => !a.b);
        if (libres.length) {
          const a = elegir(libres);
          const b = elegirBicho();
          a.b = b;
          a.t = 0;
          a.golpeado = false;
          a.dur = Math.max(0.55, 1.05 - t * 0.012) * (b.tipo === 'oro' ? 0.7 : 1);
          a.el.querySelector('span').textContent = b.e;
          a.el.classList.add('arriba', b.tipo);
        }
      }
      for (const a of agujeros) {
        if (!a.b) continue;
        a.t += dt;
        if (a.t >= a.dur) {
          if (!a.golpeado && a.b.puntos > 0) { escapados++; pintar(); }
          bajar(a);
        }
      }
    });
    cronometro(j, 36, () => {
      parar();
      j.final(golpes ? `¡${golpes} topos a raya!${errores ? ` (${errores} sustos)` : ''}` : 'Los topos se han quedado con el huerto…', limitar(puntos / 30));
    });
  }
};

export const TRABAJOS3 = [PANADERO, LAVACOCHES, MUSICO, MECANICO, RECEPCION];

export const JUEGOS_FAVOR4 = {
  hornear: { icono: PANADERO.icono, jugar: PANADERO.jugar },
  lavado: { icono: LAVACOCHES.icono, jugar: LAVACOCHES.jugar },
  concierto: { icono: MUSICO.icono, jugar: MUSICO.jugar },
  ruedas: { icono: MECANICO.icono, jugar: MECANICO.jugar },
  hotel: { icono: RECEPCION.icono, jugar: RECEPCION.jugar },
  lista: LISTA,
  topos: TOPOS
};
