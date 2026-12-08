const URL_BASE = 'https://lekqmspkizhxsceyswzu.supabase.co/rest/v1';
const CLAVE = 'sb_publishable_voSDxyUttxgPjrF0l0MG7w_7XCPV2Dr';

function cabeceras(extra = {}) {
  return { apikey: CLAVE, Authorization: `Bearer ${CLAVE}`, 'Content-Type': 'application/json', ...extra };
}

async function pedir(ruta, opciones = {}) {
  const r = await fetch(`${URL_BASE}/${ruta}`, { ...opciones, headers: cabeceras(opciones.headers) });
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
  const texto = await r.text();
  return texto ? JSON.parse(texto) : null;
}

const PELIGROSOS = /[<>"`]/g;
const HAY = /[<>"`]/;
const CAMBIO = { '<': '‹', '>': '›', '"': '”', '`': "'" };

export function limpiar(v, n = 0) {
  if (typeof v === 'string') return HAY.test(v) ? v.replace(PELIGROSOS, c => CAMBIO[c]) : v;
  if (!v || typeof v !== 'object' || n > 40) return v;
  if (Array.isArray(v)) {
    for (let i = 0; i < v.length; i++) v[i] = limpiar(v[i], n + 1);
    return v;
  }
  for (const k of Object.keys(v)) {
    const val = limpiar(v[k], n + 1);
    if (HAY.test(k)) {
      delete v[k];
      v[k.replace(PELIGROSOS, c => CAMBIO[c])] = val;
    } else v[k] = val;
  }
  return v;
}

function leerLocal(clave, defecto) {
  try {
    return JSON.parse(localStorage.getItem(clave)) ?? defecto;
  } catch (e) {
    return defecto;
  }
}

export class Sync {
  constructor(eventos) {
    this.ev = eventos;
    this.reclamados = new Map();
    this.mios = new Map();
    this.conf = leerLocal('hogar-sync', null);
    this.dispositivo = localStorage.getItem('hogar-dispositivo');
    if (!this.dispositivo) {
      this.dispositivo = Math.random().toString(36).slice(2, 12);
      localStorage.setItem('hogar-dispositivo', this.dispositivo);
    }
    this.version = this.conf ? this.conf.version || 0 : 0;
    this.pendiente = false;
    this.enviando = false;
    this.ultimoMensaje = this.conf ? this.conf.ultimoMensaje || new Date(Date.now() - 86400000).toISOString() : null;
    this.ultimaRemota = 0;
    this.error = false;
    this.sinPermiso = 0;
    this.tPoll = 0;
    this.tEnvio = 0;
  }

  get activo() {
    return !!this.conf;
  }

  get codigo() {
    return this.conf && this.conf.codigo;
  }

  get secreto() {
    return (this.conf && this.conf.s) || '';
  }

  ponerSecreto(s) {
    if (!this.conf || !s || this.conf.s === s) return;
    this.conf.s = s;
    this.guardarConf();
    if (this.canal) {
      this.canal.unsubscribe();
      this.canal = null;
      this.conectarDirecto();
    }
  }

  get yo() {
    return this.conf ? this.conf.yo : 0;
  }

  guardarConf() {
    if (this.conf) {
      this.conf.version = this.version;
      this.conf.ultimoMensaje = this.ultimoMensaje;
    }
    localStorage.setItem('hogar-sync', JSON.stringify(this.conf));
  }

  async rpc(nombre, args) {
    return limpiar(await pedir(`rpc/${nombre}`, { method: 'POST', body: JSON.stringify(args) }));
  }

  usar(codigo, yo, version = 0, s = '') {
    this.conf = { codigo, yo, s };
    this.version = version;
    this.ultimoMensaje = new Date(Date.now() - 3 * 86400000).toISOString();
    this.guardarConf();
  }

  async unirse(codigo, yo, s) {
    codigo = codigo.trim().toUpperCase();
    const f = await this.rpc('h_leer', { p_hogar: codigo, p_s: s || '', p_version: -1 });
    if (!f) return null;
    this.conf = { codigo, yo, s };
    this.version = f.version;
    this.ultimoMensaje = new Date(Date.now() - 3 * 86400000).toISOString();
    this.guardarConf();
    return f.datos;
  }

  async conectarDirecto() {
    if (!this.activo || this.canal || !this.secreto) return;
    try {
      const { createClient } = await import('../vendor/supabase.js');
      this.cliente = createClient(URL_BASE.replace('/rest/v1', ''), CLAVE);
      this.canal = this.cliente.channel(`hogar-${this.codigo}-${this.secreto.slice(0, 16)}`, { config: { broadcast: { self: false } } });
      this.canal.on('broadcast', { event: '*' }, m => {
        if (m && m.payload) m.payload = limpiar(m.payload);
        if (m.event === 'cambio') {
          if (!this.enviando) this.traer();
          return;
        }
        if (m.event === 'reclamo' && m.payload && m.payload.c) {
          this.recibirReclamo(m.payload);
          return;
        }
        if (m.event === 'libera' && m.payload && m.payload.c) {
          this.reclamados.delete(m.payload.c);
          return;
        }
        if (this.ev.directo) this.ev.directo(m.event, m.payload);
      });
      this.canal.subscribe(estado => {
        this.enDirecto = estado === 'SUBSCRIBED';
      });
    } catch (e) {
      this.enDirecto = false;
    }
  }

  emitir(evento, datos) {
    if (!this.activo) return;
    const payload = { ...datos, de: this.yo };
    if (this.enDirecto && this.canal) {
      this.canal.send({ type: 'broadcast', event: evento, payload });
    } else if (evento === 'reaccion') {
      this.mandar('reaccion', payload);
    }
  }

  salir() {
    if (this.canal) {
      this.canal.unsubscribe();
      this.canal = null;
    }
    this.conf = null;
    localStorage.removeItem('hogar-sync');
  }

  marcarCambio() {
    if (!this.activo || this.aplicando) return;
    if (!this.pendiente) this.tEnvio = 0;
    this.pendiente = true;
  }

  async enviar() {
    if (!this.activo || this.enviando || !this.pendiente) return;
    this.enviando = true;
    this.pendiente = false;
    const datos = this.ev.instantanea();
    try {
      const nueva = this.version + 1;
      const hecho = await this.rpc('h_guardar', { p_hogar: this.codigo, p_s: this.secreto, p_version: this.version, p_datos: datos, p_autor: this.dispositivo });
      if (hecho) {
        this.version = nueva;
        this.guardarConf();
        if (this.ev.enviado) this.ev.enviado(datos);
        if (this.enDirecto && this.canal) this.canal.send({ type: 'broadcast', event: 'cambio', payload: { v: nueva, de: this.yo } });
      } else {
        await this.traer(true);
        this.pendiente = true;
      }
      this.error = false;
    } catch (e) {
      this.error = true;
      this.pendiente = true;
      this.revisarPermiso(e);
    }
    this.enviando = false;
  }

  revisarPermiso(e) {
    if (!/42501|sin_permiso/.test(String(e && e.message))) return;
    if (++this.sinPermiso >= 2 && this.ev.expulsado) {
      if (this.conf) this.conf.s = '';
      this.pendiente = false;
      this.ev.expulsado();
    }
  }

  async traer(conflicto = false) {
    if (!this.activo) return;
    try {
      const f = await this.rpc('h_leer', { p_hogar: this.codigo, p_s: this.secreto, p_version: this.version });
      if (f) {
        if (f.autor !== this.dispositivo) {
          this.aplicando = true;
          try {
            this.ev.aplicar(f.datos, conflicto || this.pendiente);
          } finally {
            this.aplicando = false;
          }
          this.ultimaRemota = Date.now();
        }
        this.version = f.version;
        this.guardarConf();
      }
      this.error = false;
      this.sinPermiso = 0;
    } catch (e) {
      this.error = true;
      this.revisarPermiso(e);
    }
  }

  async silenciar(on) {
    if (!this.activo || !this.secreto) return false;
    try {
      await this.rpc('h_silenciar', { p_hogar: this.codigo, p_s: this.secreto, p_yo: this.yo, p_on: !!on });
      return true;
    } catch (e) {
      return false;
    }
  }

  async mensajesNuevos() {
    if (!this.activo || !this.secreto) return;
    try {
      const filas = await this.rpc('m_nuevos', { p_hogar: this.codigo, p_s: this.secreto, p_desde: this.ultimoMensaje });
      for (const m of Array.isArray(filas) ? filas : []) {
        this.ultimoMensaje = m.creado;
        if (m.de === this.dispositivo) continue;
        this.ev.mensaje(m);
      }
      if (Array.isArray(filas) && filas.length) this.guardarConf();
    } catch (e) {
      this.error = true;
    }
  }

  async mandar(tipo, datos) {
    if (!this.activo) return false;
    try {
      await this.rpc('m_mandar', { p_hogar: this.codigo, p_s: this.secreto, p_tipo: tipo, p_de: this.dispositivo, p_datos: datos });
      return true;
    } catch (e) {
      return false;
    }
  }

  recibirReclamo(p) {
    const c = p.c;
    const mio = this.mios.get(c);
    if (mio && Date.now() - mio.recibido < 6000) {
      const dif = (p.t || 0) - mio.t;
      const ganaOtro = Math.abs(dif) > 1500 ? dif < 0 : String(p.d || '') < String(this.dispositivo || '');
      if (!ganaOtro) return;
      this.mios.delete(c);
      this.reclamados.set(c, Date.now());
      if (this.ev.turnoPerdido) this.ev.turnoPerdido(c);
      return;
    }
    this.reclamados.set(c, Date.now());
  }

  async reclamar(clave) {
    if (!this.activo || !this.codigo) return true;
    const t = this.reclamados.get(clave);
    if (t && Date.now() - t < 10 * 60000) return false;
    const ahora = Date.now();
    this.mios.set(clave, { t: ahora, recibido: ahora });
    this.emitir('reclamo', { c: clave, t: ahora, d: this.dispositivo });
    this.rpc('m_mandar', { p_hogar: this.codigo, p_s: this.secreto, p_tipo: 'reclamo', p_de: this.dispositivo, p_datos: { c: clave } }).catch(() => {});
    return true;
  }

  liberar(clave) {
    if (!this.activo || !this.codigo) return;
    this.mios.delete(clave);
    this.emitir('libera', { c: clave });
    this.mandar('libera', { c: clave });
  }

  async historialChat() {
    if (!this.activo || !this.secreto) return [];
    try {
      const r = await this.rpc('m_chat', { p_hogar: this.codigo, p_s: this.secreto });
      return Array.isArray(r) ? r : [];
    } catch (e) {
      return [];
    }
  }

  async verCasa(codigo) {
    return (await this.rpc('ver_casa', { p_hogar: codigo })) || null;
  }

  async mandarA(codigo, tipo, datos) {
    try {
      return !!(await this.rpc('mandar_visita', { p_hogar: codigo, p_de: this.dispositivo, p_datos: datos }));
    } catch (e) {
      return false;
    }
  }

  async ranking(codigos) {
    const lista = codigos.filter(c => /^[A-Z0-9]{4,8}$/.test(c));
    if (!lista.length) return [];
    return (await this.rpc('ranking', { p_codigos: lista.slice(0, 30) })) || [];
  }

  async subirFoto(foto) {
    if (!this.activo) return;
    try {
      await this.rpc('f_subir', { p_hogar: this.codigo, p_s: this.secreto, p_id: foto.id, p_data: foto.data });
    } catch (e) {}
  }

  async borrarFoto(id) {
    if (!this.activo) return;
    try {
      await this.rpc('f_borrar', { p_hogar: this.codigo, p_s: this.secreto, p_id: id });
    } catch (e) {}
  }

  async listaFotos(conocidas) {
    if (!this.activo) return null;
    try {
      const r = await this.rpc('f_ids', { p_hogar: this.codigo, p_s: this.secreto });
      const ids = Array.isArray(r) ? r : [];
      const faltan = ids.filter(id => !conocidas.includes(id));
      const nuevas = [];
      for (const id of faltan.slice(0, 6)) {
        const f = await this.rpc('f_ver', { p_hogar: this.codigo, p_s: this.secreto, p_id: id });
        if (f) nuevas.push({ id: f.id, data: f.data, fecha: Date.parse(f.creado) });
      }
      return { todas: ids, nuevas };
    } catch (e) {
      return null;
    }
  }

  actualizar(dt) {
    if (!this.activo || !this.secreto) return;
    this.tPoll += dt;
    this.tEnvio += dt;
    if (this.pendiente && this.tEnvio > 1.2) this.enviar();
    if (this.tPoll > (document.hidden ? 20 : this.enDirecto ? 10 : 3)) {
      this.tPoll = 0;
      if (!this.enviando) this.traer();
      this.mensajesNuevos();
    }
  }
}
