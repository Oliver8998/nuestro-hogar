let ctx = null;
let activo = true;

try {
  activo = localStorage.getItem('hogar-sonido') !== 'no';
} catch (e) {}

let volEfectos = 1;
try {
  const v = parseFloat(localStorage.getItem('hogar-vol-efectos'));
  if (!isNaN(v)) volEfectos = Math.max(0, Math.min(1, v));
} catch (e) {}
let busEfectos = null;
let busPiso = null;
let enPiso = true;

function contexto() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    busEfectos = ctx.createGain();
    busEfectos.gain.value = volEfectos;
    busEfectos.connect(ctx.destination);
    busPiso = ctx.createGain();
    busPiso.gain.value = enPiso ? 1 : 0;
    busPiso.connect(busEfectos);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function nota(freq, inicio, duracion, { tipo = 'sine', volumen = 0.15, hasta = null, piso = false, filtro = 0 } = {}) {
  const c = contexto();
  if (!c || !activo || volEfectos <= 0.001) return;
  const t = c.currentTime + inicio;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t);
  if (hasta) osc.frequency.exponentialRampToValueAtTime(hasta, t + duracion);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volumen, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duracion);
  let salida = g;
  if (filtro) {
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = filtro;
    g.connect(f);
    salida = f;
  }
  osc.connect(g);
  salida.connect(piso ? busPiso : busEfectos);
  osc.start(t);
  osc.stop(t + duracion + 0.02);
}

let bufRuido = null;
let ultimoToque = -1;
function ruido(duracion, { volumen = 0.08, freq = 1800, q = 1, inicio = 0, piso = false, hasta = null } = {}) {
  const c = contexto();
  if (!c || !activo) return;
  if (!bufRuido) {
    bufRuido = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = bufRuido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime + inicio;
  const src = c.createBufferSource();
  src.buffer = bufRuido;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  f.Q.value = q;
  if (hasta) f.frequency.exponentialRampToValueAtTime(hasta, t + duracion);
  const g = c.createGain();
  g.gain.setValueAtTime(volumen, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duracion);
  src.connect(f).connect(g).connect(piso ? busPiso : busEfectos);
  src.start(t, Math.random() * 0.5);
  src.stop(t + duracion + 0.02);
}

let amb = null;
function ambiente(nivel) {
  const c = ctx;
  if (!c || c.state !== 'running') return;
  if (!amb) {
    const largo = c.sampleRate * 4;
    const buf = c.createBuffer(1, largo, c.sampleRate);
    const d = buf.getChannelData(0);
    let ult = 0;
    for (let i = 0; i < largo; i++) {
      ult = (ult + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = ult * 3.2;
    }
    const n = 2000;
    for (let i = 0; i < n; i++) {
      const k = i / n;
      d[i] = d[i] * k + d[largo - n + i] * (1 - k);
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.loopEnd = (largo - n) / c.sampleRate;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 520;
    const g = c.createGain();
    g.gain.value = 0;
    src.connect(f).connect(g).connect(busPiso);
    src.start();
    amb = { g };
  }
  const objetivo = activo ? Math.max(0, nivel) * 0.12 : 0;
  amb.g.gain.setTargetAtTime(objetivo, c.currentTime, 1.2);
}

export function audio() {
  return contexto();
}

export const sonido = {
  ruido(duracion, op) {
    ruido(duracion, op);
  },
  chasquido() {
    ruido(0.04 + Math.random() * 0.05, { volumen: 0.05 + Math.random() * 0.06, freq: 1500 + Math.random() * 2500, q: 0.8 });
  },
  agua() {
    for (let k = 0; k < 4; k++) ruido(0.25, { volumen: 0.04, freq: 600 + k * 300, q: 2, inicio: k * 0.08 });
  },
  get activo() {
    return activo;
  },
  get volumen() {
    return volEfectos;
  },
  ponerVolumen(v) {
    volEfectos = Math.max(0, Math.min(1, v));
    try {
      localStorage.setItem('hogar-vol-efectos', String(volEfectos));
    } catch (e) {}
    if (busEfectos) busEfectos.gain.setTargetAtTime(volEfectos, ctx.currentTime, 0.05);
  },
  alternar() {
    activo = !activo;
    try {
      localStorage.setItem('hogar-sonido', activo ? 'si' : 'no');
    } catch (e) {}
    if (activo) this.pop();
    return activo;
  },
  desbloquear() {
    contexto();
  },
  ambiente(nivel) {
    ambiente(nivel);
  },
  tono(freq, inicio = 0, duracion = 0.3, op = {}) {
    nota(freq, inicio, duracion, op);
  },
  ahora() {
    const c = contexto();
    return c ? c.currentTime : 0;
  },
  murmulloTele(tipo = 0) {
    if (tipo === 0) {
      const base = 150 + Math.random() * 160;
      const n = 2 + Math.floor(Math.random() * 3);
      for (let k = 0; k < n; k++) nota(base * (0.85 + Math.random() * 0.4), k * 0.09, 0.07 + Math.random() * 0.05, { tipo: 'triangle', volumen: 0.012, hasta: base * (0.8 + Math.random() * 0.5), piso: true });
      ruido(0.18, { volumen: 0.004, freq: 900 + Math.random() * 600, q: 0.6, piso: true });
    } else {
      const escala = [392, 440, 494, 523, 587, 659];
      for (let k = 0; k < 3; k++) nota(escala[Math.floor(Math.random() * escala.length)], k * 0.16, 0.14, { tipo: 'sine', volumen: 0.01, piso: true });
    }
  },
  ponerEnPiso(si) {
    if (enPiso === si) return;
    enPiso = si;
    if (busPiso && ctx) busPiso.gain.setTargetAtTime(si ? 1 : 0, ctx.currentTime, 0.25);
  },
  get enPiso() {
    return enPiso;
  },
  ciudad(tipo = null) {
    const c = contexto();
    if (!c || !activo || !enPiso) return;
    const t = tipo || ['claxon', 'claxon', 'derrape', 'sirena', 'moto', 'pitidos'][Math.floor(Math.random() * 6)];
    const v = 0.5 + Math.random() * 0.5;
    if (t === 'claxon') {
      const f = 330 + Math.random() * 120;
      nota(f, 0, 0.22, { tipo: 'square', volumen: 0.012 * v, piso: true, filtro: 900 });
      if (Math.random() < 0.6) nota(f, 0.3, 0.35, { tipo: 'square', volumen: 0.012 * v, piso: true, filtro: 900 });
    } else if (t === 'pitidos') {
      for (let k = 0; k < 3; k++) nota(420, k * 0.18, 0.1, { tipo: 'square', volumen: 0.008 * v, piso: true, filtro: 1000 });
    } else if (t === 'derrape') {
      ruido(0.9, { volumen: 0.012 * v, freq: 2400, q: 7, piso: true, hasta: 1500 });
      ruido(0.7, { volumen: 0.006 * v, freq: 3200, q: 9, piso: true, inicio: 0.15, hasta: 2000 });
    } else if (t === 'sirena') {
      for (let k = 0; k < 4; k++) nota(k % 2 ? 620 : 780, k * 0.45, 0.45, { tipo: 'sine', volumen: 0.006 * v, piso: true, filtro: 1400 });
    } else if (t === 'moto') {
      nota(90, 0, 1.6, { tipo: 'sawtooth', volumen: 0.01 * v, hasta: 140, piso: true, filtro: 500 });
    }
  },
  pop() {
    nota(520, 0, 0.09, { tipo: 'triangle', hasta: 780, volumen: 0.12 });
  },
  tocar() {
    const c = contexto();
    if (!c) return;
    if (c.currentTime - ultimoToque < 0.09) return;
    ultimoToque = c.currentTime;
    const k = 1 + (Math.random() - 0.5) * 0.08;
    nota(940 * k, 0, 0.085, { tipo: 'sine', hasta: 520 * k, volumen: 0.13 });
    nota(1880 * k, 0, 0.035, { tipo: 'triangle', volumen: 0.035 });
    nota(260 * k, 0, 0.06, { tipo: 'sine', hasta: 180 * k, volumen: 0.07 });
    ruido(0.025, { volumen: 0.05, freq: 3800, q: 1.4 });
  },
  comprar() {
    nota(660, 0, 0.1, { tipo: 'triangle' });
    nota(990, 0.08, 0.16, { tipo: 'triangle' });
  },
  colocar() {
    nota(220, 0, 0.12, { tipo: 'sine', hasta: 140, volumen: 0.2 });
  },
  error() {
    nota(200, 0, 0.18, { tipo: 'square', hasta: 150, volumen: 0.05 });
  },
  arreglo() {
    [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.07, 0.18, { tipo: 'triangle', volumen: 0.1 }));
  },
  tic() {
    nota(1200, 0, 0.03, { tipo: 'square', volumen: 0.03 });
  },
  premio() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.09, 0.25, { tipo: 'triangle', volumen: 0.11 }));
  },
  claxon() {
    nota(392, 0, 0.14, { tipo: 'square', volumen: 0.05 });
    nota(392, 0.2, 0.22, { tipo: 'square', volumen: 0.05 });
  },
  mascota() {
    nota(880, 0, 0.08, { tipo: 'sine', hasta: 1200, volumen: 0.1 });
    nota(1100, 0.1, 0.1, { tipo: 'sine', hasta: 1400, volumen: 0.08 });
  },
  maullido(tono = 1, largo = 1) {
    const c = contexto();
    if (!c || !activo || volEfectos <= 0.001) return;
    const t = c.currentTime;
    const d = 0.55 * largo;
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    const f0 = 520 * tono;
    osc.frequency.setValueAtTime(f0 * 0.85, t);
    osc.frequency.linearRampToValueAtTime(f0 * 1.45, t + d * 0.35);
    osc.frequency.linearRampToValueAtTime(f0 * 1.2, t + d * 0.7);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.75, t + d);
    const vib = c.createOscillator();
    const vg = c.createGain();
    vib.frequency.value = 6;
    vg.gain.value = 8 * tono;
    vib.connect(vg).connect(osc.frequency);
    const f1 = c.createBiquadFilter();
    f1.type = 'bandpass';
    f1.Q.value = 3;
    f1.frequency.setValueAtTime(900, t);
    f1.frequency.linearRampToValueAtTime(1800, t + d * 0.35);
    f1.frequency.linearRampToValueAtTime(1100, t + d);
    const f2 = c.createBiquadFilter();
    f2.type = 'lowpass';
    f2.frequency.value = 3200;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.085, t + 0.05);
    g.gain.setValueAtTime(0.085, t + d * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    osc.connect(f1).connect(f2).connect(g).connect(busPiso);
    osc.start(t);
    vib.start(t);
    osc.stop(t + d + 0.05);
    vib.stop(t + d + 0.05);
  },
  ronroneo(duracion = 1.6, vol = 0.5) {
    const c = contexto();
    if (!c || !activo || volEfectos <= 0.001) return;
    if (!bufRuido) ruido(0.01, { volumen: 0.0001 });
    const t = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = bufRuido;
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 260;
    const am = c.createGain();
    am.gain.value = 0;
    const lfo = c.createOscillator();
    lfo.frequency.value = 24;
    const lg = c.createGain();
    lg.gain.value = 0.5;
    lfo.connect(lg).connect(am.gain);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.25);
    g.gain.setValueAtTime(vol, t + duracion - 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duracion);
    src.connect(f).connect(am).connect(g).connect(busPiso);
    src.start(t);
    lfo.start(t);
    src.stop(t + duracion + 0.05);
    lfo.stop(t + duracion + 0.05);
  }
};
