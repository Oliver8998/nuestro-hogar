import { TIEMPO, VELOCIDAD } from './favores2.js';

import { jugarPescador, jugarCartero, jugarSocorrista, jugarCerrajero, jugarSushi, jugarHeladeria } from './trabajos4.js';
const azar = n => Math.floor(Math.random() * n);
const elegir = l => l[azar(l.length)];

function barajar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}

function alTerminar(j, fn) {
  const previo = j.alTerminar;
  j.alTerminar = () => { fn(); if (previo) previo(); };
}

function cronometro(j, seg, alFin) {
  seg *= TIEMPO;
  const ini = performance.now();
  let vivo = true;
  const id = setInterval(() => {
    if (!vivo) return;
    const t = (performance.now() - ini) / 1000;
    j.tiempo(Math.max(0, 1 - t / seg));
    if (t >= seg) {
      vivo = false;
      clearInterval(id);
      alFin();
    }
  }, 100);
  const parar = () => { vivo = false; clearInterval(id); };
  alTerminar(j, parar);
  return parar;
}

function bucle(j, fn) {
  let vivo = true;
  let ultimo = performance.now();
  const paso = t => {
    if (!vivo) return;
    const dt = Math.min(0.05, (t - ultimo) / 1000) * VELOCIDAD;
    ultimo = t;
    if (fn(dt) === false) return;
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
  const parar = () => { vivo = false; };
  alTerminar(j, parar);
  return parar;
}

const marcador = (j, texto) => {
  const el = j.cuerpo.querySelector('.t2-marcador, .tb-marcador');
  if (el) el.innerHTML = texto;
};

const limitar = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function arrastrable(el, { alCoger, alMover, alSoltar }) {
  el.addEventListener('pointerdown', e => {
    if (el.classList.contains('bloqueado')) return;
    e.preventDefault();
    if (alCoger && alCoger() === false) return;
    el.setPointerCapture(e.pointerId);
    const r = el.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    const fantasma = el.cloneNode(true);
    fantasma.classList.add('t2-fantasma');
    fantasma.style.width = `${r.width}px`;
    fantasma.style.height = `${r.height}px`;
    document.body.appendChild(fantasma);
    el.classList.add('levantado');
    const mover = ev => {
      fantasma.style.left = `${ev.clientX - dx}px`;
      fantasma.style.top = `${ev.clientY - dy}px`;
      if (alMover) alMover(ev.clientX, ev.clientY);
    };
    mover(e);
    const soltar = ev => {
      el.removeEventListener('pointermove', mover);
      el.removeEventListener('pointerup', soltar);
      el.removeEventListener('pointercancel', soltar);
      el.classList.remove('levantado');
      const ok = ev.type !== 'pointercancel' && alSoltar(ev.clientX, ev.clientY, fantasma);
      if (!ok) fantasma.remove();
    };
    el.addEventListener('pointermove', mover);
    el.addEventListener('pointerup', soltar);
    el.addEventListener('pointercancel', soltar);
  });
}

const dentroDe = (el, x, y, m = 6) => {
  const r = el.getBoundingClientRect();
  return x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m;
};

const limpiarFantasmas = () => document.querySelectorAll('.t2-fantasma').forEach(x => x.remove());

function rebotar(fantasma) {
  fantasma.classList.add('rebota');
  setTimeout(() => fantasma.remove(), 380);
}

function chispas(caja, x, y, emoji = '✨', n = 5) {
  const r = caja.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.className = 't2-chispa';
    c.textContent = emoji;
    c.style.left = `${x - r.left}px`;
    c.style.top = `${y - r.top}px`;
    c.style.setProperty('--dx', `${(Math.random() - 0.5) * 120}px`);
    c.style.setProperty('--dy', `${-30 - Math.random() * 70}px`);
    caja.appendChild(c);
    setTimeout(() => c.remove(), 700);
  }
}

export const PESCADOR = {
  id: 'pescador', icono: '🎣', nombre: 'Pescador en el pantano', texto: 'Mantened el pez dentro de la red verde hasta sacarlo del agua', pago: 125,
  jugar: (j, s) => jugarPescador(j, s)
};

export const CARTERO = {
  id: 'cartero', icono: '✉️', nombre: 'Cartero', texto: 'Arrastrad cada carta al buzón de su piso. La publicidad, a la papelera', pago: 115,
  jugar: (j, s) => jugarCartero(j, s)
};

export const SOCORRISTA = {
  id: 'socorrista', icono: '🛟', nombre: 'Socorrista', texto: 'Tocad a quien pida ayuda en la piscina. ¡Los que saludan solo os saludan!', pago: 120,
  jugar: (j, s) => jugarSocorrista(j, s)
};

export const CERRAJERO = {
  id: 'cerrajero', icono: '🔐', nombre: 'Cerrajero', texto: 'Subid cada pin justo cuando la ganzúa pasa por la zona verde', pago: 135,
  jugar: (j, s) => jugarCerrajero(j, s)
};

export const SUSHI = {
  id: 'sushi', icono: '🍣', nombre: 'Restaurante de sushi', texto: 'Coged los platos de la cinta y arrastradlos al cliente que los ha pedido', pago: 130,
  jugar: (j, s) => jugarSushi(j, s)
};

export const HELADERIA = {
  id: 'heladeria', icono: '🍦', nombre: 'Heladería', texto: 'Moved el cucurucho para coger las bolas en el orden del pedido', pago: 125,
  jugar: (j, s) => jugarHeladeria(j, s)
};

export const TRABAJOS2 = [PESCADOR, CARTERO, SOCORRISTA, CERRAJERO, SUSHI, HELADERIA];

const PALOS = ['♥', '♦', '♣', '♠'];
const VALORES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export const JUEGOS_FAVOR3 = {
  cartas: {
    icono: '🃏',
    jugar(j, s) {
      const FRASES_BIEN = ['¡Eso es!', '¡Tenéis buen ojo!', '¡Ja! Me vais a dejar sin pensión', '¡Olé!'];
      const FRASES_MAL = ['¡Ja, ja! Os pillé', 'La suerte es así…', 'Eso os pasa por jóvenes'];
      let baraja = barajar(PALOS.flatMap(p => VALORES.map((v, i) => ({ p, v, n: i + 1 }))));
      let actual = baraja.pop();
      let aciertos = 0;
      let racha = 0;
      let mejor = 0;
      let ronda = 0;
      const RONDAS = 12;
      j.info('¿La siguiente carta será mayor o menor? Si sale igual, cuenta como acierto. ¡Don Ramón se pica!');
      const carta = c => `<div class="cr-carta ${c.p === '♥' || c.p === '♦' ? 'roja' : ''}"><b>${c.v}</b><span>${c.p}</span><b class="ab">${c.v}</b></div>`;
      j.cuerpo.innerHTML = `<div class="t2 t2-cartas"><div class="t2-marcador"></div>
        <div class="cr-ramon"><span>👴</span><p>Vamos a ver qué sabéis hacer…</p></div>
        <div class="cr-mesa"><div class="cr-actual"></div><div class="cr-mazo"><i></i><i></i><i></i></div></div>
        <div class="cr-botones"><button data-a="mayor" class="primario">⬆️ Mayor</button><button data-a="menor" class="primario">⬇️ Menor</button></div></div>`;
      const caja = j.cuerpo.querySelector('.t2-cartas');
      const actualEl = caja.querySelector('.cr-actual');
      const dice = caja.querySelector('.cr-ramon p');
      const pintar = () => {
        actualEl.innerHTML = carta(actual);
        marcador(j, `🃏 ${ronda}/${RONDAS} · ✅ ${aciertos} · 🔥 ${racha}`);
      };
      pintar();
      let ocupado = false;
      caja.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        if (ocupado) return;
        ocupado = true;
        const sig = baraja.pop();
        const ok = sig.n === actual.n || (b.dataset.a === 'mayor' ? sig.n > actual.n : sig.n < actual.n);
        ronda++;
        actualEl.innerHTML = `${carta(actual)}<div class="cr-nueva">${carta(sig)}</div>`;
        s.sonido.chasquido();
        setTimeout(() => {
          if (ok) {
            aciertos++;
            racha++;
            mejor = Math.max(mejor, racha);
            s.sonido.tono(600 + racha * 70, 0, 0.1, { tipo: 'triangle', volumen: 0.06 });
            dice.textContent = elegir(FRASES_BIEN);
            caja.classList.add('bien');
          } else {
            racha = 0;
            s.sonido.error();
            dice.textContent = elegir(FRASES_MAL);
            caja.classList.add('mal');
          }
          setTimeout(() => caja.classList.remove('bien', 'mal'), 350);
          actual = sig;
          if (baraja.length < 2) baraja = barajar(PALOS.flatMap(p => VALORES.map((v, i) => ({ p, v, n: i + 1 }))));
          pintar();
          ocupado = false;
          if (ronda >= RONDAS) {
            const p = limitar((aciertos - 6) / 5 + mejor * 0.03);
            j.final(aciertos >= 10 ? `¡${aciertos} de ${RONDAS}! Don Ramón pide la revancha` : aciertos >= 8 ? `${aciertos} de ${RONDAS}. «No está mal, chavales»` : `${aciertos} de ${RONDAS}. «Otro día será»`, p);
          }
        }, 450);
      }));
    }
  },

  karaoke: {
    icono: '🎤',
    jugar(j, s) {
      const NOTAS = [
        { c: '#e57373', f: 392, e: '🎸' },
        { c: '#f2c15b', f: 494, e: '🥁' },
        { c: '#6cc08a', f: 587, e: '🎹' },
        { c: '#5a9fd6', f: 698, e: '🎺' }
      ];
      const META = 9;
      let serie = [];
      let paso = 0;
      let turno = 'escucha';
      let fallos = 0;
      let mejor = 0;
      j.info('Escuchad la canción y repetidla tocando los instrumentos en el mismo orden. ¡Cada vez es más larga!');
      j.cuerpo.innerHTML = `<div class="t2 t2-karaoke"><div class="t2-marcador"></div>
        <div class="ka-escenario"><div class="ka-focos"><i></i><i></i><i></i></div><div class="ka-cantante">🧑‍🎤</div><div class="ka-publico">👏🙌🥳👏🙌</div></div>
        <div class="ka-teclas">${NOTAS.map((n, i) => `<button data-i="${i}" style="--c:${n.c}">${n.e}</button>`).join('')}</div></div>`;
      const caja = j.cuerpo.querySelector('.t2-karaoke');
      const teclas = [...caja.querySelectorAll('.ka-teclas button')];
      const cantante = caja.querySelector('.ka-cantante');
      const encender = (i, ms = 320) => {
        teclas[i].classList.add('on');
        caja.style.setProperty('--foco', NOTAS[i].c);
        s.sonido.tono(NOTAS[i].f, 0, ms / 1000, { tipo: 'triangle', volumen: 0.08 });
        setTimeout(() => teclas[i].classList.remove('on'), ms - 40);
      };
      const pintarMarcador = () => marcador(j, `🎵 ${serie.length}/${META} notas · ❌ ${fallos}/3`);
      let vivo = true;
      alTerminar(j, () => { vivo = false; });
      const reproducir = () => {
        turno = 'escucha';
        caja.classList.add('escuchando');
        j.info('🎧 Escuchad…');
        const ms = Math.max(280, 520 - serie.length * 25);
        serie.forEach((n, k) => setTimeout(() => vivo && encender(n, ms - 60), 500 + k * ms));
        setTimeout(() => {
          if (!vivo) return;
          turno = 'toca';
          paso = 0;
          caja.classList.remove('escuchando');
          j.info('🎤 ¡Vuestro turno!');
        }, 500 + serie.length * ms);
      };
      const ronda = () => {
        serie.push(azar(4));
        pintarMarcador();
        reproducir();
      };
      teclas.forEach((b, i) => b.addEventListener('pointerdown', e => {
        e.preventDefault();
        if (turno !== 'toca') return;
        encender(i, 250);
        if (serie[paso] === i) {
          paso++;
          cantante.classList.add('canta');
          setTimeout(() => cantante.classList.remove('canta'), 200);
          if (paso >= serie.length) {
            mejor = serie.length;
            turno = 'espera';
            caja.classList.add('aplausos');
            setTimeout(() => caja.classList.remove('aplausos'), 600);
            if (serie.length >= META) {
              s.sonido.arreglo();
              vivo = false;
              j.final('¡Ovación del público! 🎤✨', 1);
              return;
            }
            setTimeout(ronda, 700);
          }
        } else {
          fallos++;
          turno = 'espera';
          s.sonido.error();
          caja.classList.add('mal');
          setTimeout(() => caja.classList.remove('mal'), 400);
          pintarMarcador();
          if (fallos >= 3) {
            vivo = false;
            j.final(`Llegasteis a ${mejor} notas seguidas`, limitar(mejor / META));
            return;
          }
          j.info('¡Desafinado! Os la ponemos otra vez');
          setTimeout(reproducir, 800);
        }
      }));
      setTimeout(() => vivo && ronda(), 300);
    }
  },

  calcetines: {
    icono: '🧦',
    jugar(j, s) {
      const COLORES = ['#e57373', '#5a9fd6', '#6cc08a', '#f2c15b', '#a070d8', '#f08c2a', '#ec8fb5', '#7a8a99'];
      const DIBUJOS = ['liso', 'rayas', 'lunares', 'rombos'];
      let parejas = 0;
      let fallos = 0;
      let tanda = 0;
      let elegido = null;
      j.info('Toca un calcetín y luego su pareja (mismo color y mismo dibujo). ¡Ojo, que hay muy parecidos!');
      j.cuerpo.innerHTML = `<div class="t2 t2-colada"><div class="t2-marcador"></div><div class="co-monton"></div><div class="co-cesta">🧺 <span></span></div></div>`;
      const caja = j.cuerpo.querySelector('.t2-colada');
      const monton = caja.querySelector('.co-monton');
      const cesta = caja.querySelector('.co-cesta span');
      const pintarMarcador = () => marcador(j, `🧦 ${parejas} parejas · ❌ ${fallos}`);
      const nueva = () => {
        tanda++;
        const n = Math.min(8, 4 + tanda);
        const tipos = new Set();
        while (tipos.size < n) tipos.add(`${azar(Math.min(COLORES.length, 3 + tanda))}-${elegir(DIBUJOS)}`);
        const lista = barajar([...tipos].flatMap(t => [t, t]));
        monton.innerHTML = lista.map((t, i) => {
          const [c, d] = t.split('-');
          return `<button class="co-calcetin ${d}" data-t="${t}" style="--c:${COLORES[c]};--r:${-25 + azar(50)}deg;--d:${i * 30}ms"><i></i></button>`;
        }).join('');
        monton.querySelectorAll('.co-calcetin').forEach(b => b.addEventListener('pointerdown', e => {
          e.preventDefault();
          if (b.classList.contains('fuera')) return;
          if (!elegido) {
            elegido = b;
            b.classList.add('elegido');
            s.sonido.tic();
            return;
          }
          if (elegido === b) {
            b.classList.remove('elegido');
            elegido = null;
            return;
          }
          if (elegido.dataset.t === b.dataset.t) {
            parejas++;
            for (const x of [elegido, b]) x.classList.add('fuera');
            cesta.textContent = '🧦'.repeat(Math.min(12, parejas));
            s.sonido.pop();
            chispas(caja, e.clientX, e.clientY, '✨', 3);
            elegido = null;
            if (!monton.querySelector('.co-calcetin:not(.fuera)')) {
              s.sonido.arreglo();
              setTimeout(nueva, 400);
            }
          } else {
            fallos++;
            s.sonido.error();
            const a = elegido;
            a.classList.remove('elegido');
            for (const x of [a, b]) x.classList.add('mal');
            setTimeout(() => { a.classList.remove('mal'); b.classList.remove('mal'); }, 350);
            elegido = null;
          }
          pintarMarcador();
        }));
        pintarMarcador();
      };
      nueva();
      cronometro(j, 45, () => j.final(`¡${parejas} parejas dobladas!${fallos ? ` (${fallos} despistes)` : ''}`, limitar((parejas - fallos * 0.7) / 17)));
    }
  },

  toby: {
    icono: '🐶',
    jugar(j, s) {
      const SITIOS = ['🛋️', '🪴', '🛏️', '📦', '🧺', '🚪', '🪑', '🗄️', '🧸'];
      const META = 6;
      let pillado = 0;
      let fallos = 0;
      let donde = -1;
      let visible = 0;
      let espera = 0.8;
      let t = 0;
      j.info('¡Toby se esconde por la casa! Tócale cuando asome la cabeza 🐶. Ojo con el gato 🐱, que no es él');
      j.cuerpo.innerHTML = `<div class="t2 t2-toby"><div class="t2-marcador"></div><div class="tb2-casa">${SITIOS.map((x, i) => `<button data-i="${i}"><span class="mueble">${x}</span><span class="asoma"></span></button>`).join('')}</div><div class="tb2-sol">👩 <small>¡Toby, ven aquí!</small></div></div>`;
      const caja = j.cuerpo.querySelector('.t2-toby');
      const huecos = [...caja.querySelectorAll('.tb2-casa button')];
      const pintarMarcador = () => marcador(j, `🐶 ${pillado}/${META} · ❌ ${fallos}`);
      pintarMarcador();
      let gato = false;
      const esconder = () => {
        huecos.forEach(h => h.classList.remove('fuera', 'gato'));
        donde = -1;
      };
      huecos.forEach((h, i) => h.addEventListener('pointerdown', e => {
        e.preventDefault();
        if (i === donde && !gato) {
          pillado++;
          s.sonido.mascota();
          chispas(caja, e.clientX, e.clientY, '🦴', 4);
          esconder();
          espera = 0.6 + Math.random() * 0.6;
          pintarMarcador();
          if (pillado >= META) {
            parar();
            pararReloj();
            j.final(`¡Toby atrapado! ${fallos ? `(${fallos} sustos)` : 'A la primera'}`, limitar(1 - fallos * 0.08 - Math.max(0, t - 18) * 0.02));
          }
        } else {
          fallos++;
          s.sonido.error();
          h.classList.add('mal');
          setTimeout(() => h.classList.remove('mal'), 300);
          if (i === donde && gato) j.info('¡Ese es el gato de Don Ramón! 🐱');
          pintarMarcador();
        }
      }));
      const parar = bucle(j, dt => {
        t += dt;
        if (donde >= 0) {
          visible -= dt;
          if (visible <= 0) { esconder(); espera = 0.3 + Math.random() * 0.7; }
          return;
        }
        espera -= dt;
        if (espera > 0) return;
        donde = azar(huecos.length);
        gato = Math.random() < 0.22;
        visible = Math.max(0.55, 1.1 - pillado * 0.08);
        huecos[donde].querySelector('.asoma').textContent = gato ? '🐱' : '🐶';
        huecos[donde].classList.add('fuera');
        huecos[donde].classList.toggle('gato', gato);
        if (!gato) s.sonido.tono(900, 0, 0.05, { tipo: 'square', volumen: 0.03 });
      });
      const pararReloj = cronometro(j, 30, () => {
        parar();
        j.final(`Toby se ha escapado… pillado ${pillado} de ${META} veces`, limitar(pillado / META - fallos * 0.05));
      });
    }
  }
};

for (const t of TRABAJOS2) JUEGOS_FAVOR3[t.id] = { icono: t.icono, jugar: t.jugar };

export { cronometro, bucle, chispas, marcador, limitar, barajar, alTerminar, arrastrable, dentroDe, limpiarFantasmas, rebotar, azar, elegir };
