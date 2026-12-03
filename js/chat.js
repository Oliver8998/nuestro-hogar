const CLAVE = 'hogar-chat';
const RAPIDOS = ['❤️', '😘', '😂', '🥺', '👍', '🥰', '😴', '🙈', '🔥', '🎉', '🏠', '🐱'];
const FRASES = ['¿Jugamos un rato? 🎮', 'Te echo de menos 🥺', 'Ya llego a casa 🏃', '¿Qué cenamos? 🍝', 'Mira lo que he puesto en casa 🏠', '¡Buenos días! ☀️', 'Buenas noches 🌙', 'Te quiero ❤️', 'Dale de comer al gato 🐱', 'Te he dejado un regalo 🎁'];

function escapar(t) {
  return String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function hora(t) {
  const d = new Date(t);
  const hoy = new Date();
  const hh = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  if (d.toDateString() === hoy.toDateString()) return hh;
  return `${d.getDate()}/${d.getMonth() + 1} ${hh}`;
}

export class Chat {
  constructor(ctx) {
    this.ctx = ctx;
    this.lista = [];
    this.leido = 0;
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE) || '{}');
      this.lista = d.lista || [];
      this.leido = d.leido || 0;
    } catch (e) {}
    this.capa = null;
  }

  guardar() {
    this.lista = this.lista.slice(-200);
    try { localStorage.setItem(CLAVE, JSON.stringify({ lista: this.lista, leido: this.leido })); } catch (e) {}
  }

  get yo() {
    return this.ctx.sync.yo;
  }

  nombre(i) {
    const n = (this.ctx.estado.pareja && this.ctx.estado.pareja.nombres) || [];
    return n[i] || (i === this.yo ? 'Tú' : 'Tu pareja');
  }

  noLeidos() {
    return this.lista.filter(m => m.yo !== this.yo && m.t > this.leido).length;
  }

  recibir(m, avisar = true) {
    if (!m || !m.id || !m.texto || this.lista.some(x => x.id === m.id)) return;
    this.lista.push({ id: m.id, yo: m.yo, texto: String(m.texto).slice(0, 500), t: m.t || Date.now() });
    this.lista.sort((a, b) => a.t - b.t);
    if (this.abierto()) this.leido = Math.max(this.leido, m.t || Date.now());
    this.guardar();
    if (this.abierto()) {
      this.pintarLista(true);
      if (m.yo !== this.yo && this.capa) this.capa.querySelector('.chat-escribe').classList.add('oculto');
    }
    else if (avisar && m.yo !== this.yo) {
      this.ctx.sonido.pop();
      this.ctx.ui.aviso(`💬 ${this.nombre(m.yo)}: ${String(m.texto).slice(0, 60)}`);
    }
    if (this.ctx.alCambiar) this.ctx.alCambiar();
  }

  async sincronizar() {
    const filas = await this.ctx.sync.historialChat();
    for (const f of filas) if (f.datos) this.recibir(f.datos, false);
  }

  mandar(texto) {
    texto = texto.trim();
    if (!texto) return;
    const m = { id: `c${Date.now()}${Math.floor(Math.random() * 1000)}`, yo: this.yo, texto: texto.slice(0, 500), t: Date.now() };
    this.recibir(m, false);
    const { sync } = this.ctx;
    if (sync.enDirecto) sync.emitir('chat', m);
    sync.mandar('chat', m);
    if (window.avisarPareja) window.avisarPareja('chat', `💬 ${texto.slice(0, 120)}`);
    this.ctx.sonido.tocar();
  }

  escribiendo(de) {
    if (de === this.yo || !this.capa) return;
    const el = this.capa.querySelector('.chat-escribe');
    el.querySelector('span').textContent = `${this.nombre(1 - this.yo)} está escribiendo…`;
    el.classList.remove('oculto');
    clearTimeout(this.tEscribe);
    this.tEscribe = setTimeout(() => el.classList.add('oculto'), 3500);
  }

  abierto() {
    return !!this.capa && this.capa.classList.contains('abierto');
  }

  abrir() {
    const { sync, ui } = this.ctx;
    if (!sync || !sync.activo) {
      ui.aviso('Para chatear tenéis que estar en la misma casa', true);
      return;
    }
    if (!this.capa) this.montar();
    this.capa.querySelector('.chat-titulo b').textContent = this.nombre(1 - this.yo);
    this.capa.classList.remove('oculto');
    requestAnimationFrame(() => this.capa.classList.add('abierto'));
    this.leido = Date.now();
    this.guardar();
    this.pintarLista(true);
    if (this.ctx.alCambiar) this.ctx.alCambiar();
    this.sincronizar();
  }

  cerrar() {
    if (!this.capa) return;
    this.capa.classList.remove('abierto');
    setTimeout(() => this.capa.classList.add('oculto'), 250);
    this.capa.querySelector('textarea').blur();
  }

  montar() {
    const c = document.createElement('div');
    c.id = 'chat';
    c.className = 'oculto';
    c.innerHTML = `<div class="chat-fondo"></div><div class="chat-panel">
      <div class="chat-cab"><div class="chat-titulo">💬 <b></b></div><button class="chat-animo" title="¿Cómo estás?">💭</button><button class="cerrar">✕</button></div>
      <div class="chat-lista"></div>
      <div class="chat-escribe oculto"><i></i><i></i><i></i> <span></span></div>
      <div class="chat-frases">${FRASES.map(f => `<button>${f}</button>`).join('')}</div>
      <div class="chat-rapidos oculto">${RAPIDOS.map(e => `<button>${e}</button>`).join('')}</div>
      <form class="chat-form"><button type="button" class="chat-emojis" aria-label="Emojis">😊</button><textarea rows="1" maxlength="500" placeholder="Escribe un mensaje…" autocomplete="off"></textarea><button class="primario chat-enviar" disabled aria-label="Enviar">➤</button></form></div>`;
    document.body.appendChild(c);
    this.capa = c;
    const input = c.querySelector('textarea');
    const enviar = c.querySelector('.chat-enviar');
    const ajustar = () => {
      input.style.height = 'auto';
      input.style.height = `${Math.min(110, input.scrollHeight)}px`;
      enviar.disabled = !input.value.trim();
    };
    input.addEventListener('input', () => {
      ajustar();
      const ahora = Date.now();
      if (ahora - (this.tAviso || 0) > 2500 && this.ctx.sync.enDirecto) {
        this.tAviso = ahora;
        this.ctx.sync.emitir('escribiendo', {});
      }
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        c.querySelector('.chat-form').requestSubmit();
      }
    });
    c.querySelector('.chat-emojis').addEventListener('click', () => {
      const r = c.querySelector('.chat-rapidos');
      const f = c.querySelector('.chat-frases');
      const ver = r.classList.contains('oculto');
      r.classList.toggle('oculto', !ver);
      f.classList.toggle('oculto', ver);
    });
    c.querySelectorAll('.chat-frases button').forEach(b => b.addEventListener('click', () => this.mandar(b.textContent)));
    this.ajustar = ajustar;
    c.querySelector('.cerrar').addEventListener('click', () => this.cerrar());
    c.querySelector('.chat-animo').addEventListener('click', () => { if (!this.ctx.abrirAnimo) return; this.cerrar(); setTimeout(() => this.ctx.abrirAnimo(), 260); });
    c.querySelector('.chat-fondo').addEventListener('click', () => this.cerrar());
    c.querySelector('.chat-form').addEventListener('submit', e => {
      e.preventDefault();
      this.mandar(input.value);
      input.value = '';
      ajustar();
      input.focus();
    });
    c.querySelectorAll('.chat-rapidos button').forEach(b => b.addEventListener('click', () => {
      if (input.value.trim()) {
        input.value += b.textContent;
        ajustar();
        input.focus();
      } else this.mandar(b.textContent);
    }));
  }

  pintarLista(bajar) {
    const el = this.capa.querySelector('.chat-lista');
    if (!this.lista.length) {
      el.innerHTML = `<p class="chat-vacio">Aún no os habéis escrito nada.<br>¡Mandadle un mensaje a ${escapar(this.nombre(1 - this.yo))}! 💌</p>`;
      return;
    }
    let dia = '';
    el.innerHTML = this.lista.map(m => {
      const d = new Date(m.t).toDateString();
      const sep = d !== dia ? `<div class="chat-dia">${d === new Date().toDateString() ? 'Hoy' : new Date(m.t).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</div>` : '';
      dia = d;
      const solo = /^(\p{Extended_Pictographic}|\uFE0F|\u200D){1,8}$/u.test(m.texto);
      return `${sep}<div class="chat-msg ${m.yo === this.yo ? 'mio' : 'suyo'}${solo ? ' emoji' : ''}"><span>${escapar(m.texto)}</span><small>${hora(m.t)}${m.yo === this.yo ? ' ✓' : ''}</small></div>`;
    }).join('');
    if (bajar) el.scrollTop = el.scrollHeight;
  }
}
