import { paga } from './balance.js';
import { idioma } from './i18n.js';

const limitar = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function aleatorio(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function barajar(a, r) {
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(r() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}

const FACILES = 'casa|house gato|cat sol|sun árbol|tree coche|car pizza|pizza corazón|heart flor|flower perro|dog luna|moon pez|fish barco|boat helado|ice cream taza|mug gafas|glasses reloj|clock nube|cloud montaña|mountain cama|bed globo|balloon tarta|cake llave|key zapato|shoe camiseta|t-shirt pájaro|bird manzana|apple plátano|banana estrella|star fantasma|ghost robot|robot paraguas|umbrella regalo|present serpiente|snake caracol|snail piña|pineapple oso|bear tortuga|turtle lámpara|lamp cerdo|pig huevo|egg ojo|eye mano|hand boca|mouth sombrero|hat silla|chair mesa|table puerta|door ventana|window libro|book lápiz|pencil tijeras|scissors cuchara|spoon tenedor|fork botella|bottle vela|candle rana|frog ratón|mouse pato|duck vaca|cow conejo|rabbit araña|spider abeja|bee hoja|leaf cactus|cactus seta|mushroom zanahoria|carrot uvas|grapes cereza|cherry fresa|strawberry pan|bread queso|cheese galleta|cookie piruleta|lollipop pelota|ball cometa|kite tren|train arcoíris|rainbow rayo|lightning muñeco_de_nieve|snowman campana|bell ancla|anchor corona|crown diamante|diamond gusano|worm calcetín|sock guante|glove bufanda|scarf teléfono|phone televisión|television avión|plane cohete|rocket castillo|castle nariz|nose oreja|ear pie|foot dientes|teeth cuadro|painting'.split(' ');
const MEDIAS = 'bicicleta|bicycle guitarra|guitar escalera|ladder mariposa|butterfly sofá|sofa playa|beach faro|lighthouse volcán|volcano pirata|pirate sirena|mermaid dragón|dragon unicornio|unicorn dinosaurio|dinosaur tiburón|shark pulpo|octopus ballena|whale jirafa|giraffe elefante|elephant pingüino|penguin búho|owl canguro|kangaroo cocodrilo|crocodile caballo|horse gallina|chicken camello|camel hamburguesa|hamburger perrito_caliente|hot_dog palomitas|popcorn sandía|watermelon aguacate|avocado sushi|sushi espaguetis|spaghetti tienda_de_campaña|tent hoguera|campfire iglú|igloo molino|windmill puente|bridge semáforo|traffic_light ambulancia|ambulance helicóptero|helicopter submarino|submarine tractor|tractor patinete|scooter monopatín|skateboard cámara|camera auriculares|headphones micrófono|microphone ordenador|computer mando|controller bombilla|light_bulb imán|magnet brújula|compass mapa|map tesoro|treasure espada|sword escudo|shield bruja|witch mago|wizard astronauta|astronaut extraterrestre|alien vampiro|vampire momia|mummy esqueleto|skeleton calabaza|pumpkin árbol_de_navidad|christmas_tree papá_noel|santa_claus ducha|shower bañera|bathtub váter|toilet nevera|fridge lavadora|washing_machine sartén|frying_pan tostadora|toaster aspiradora|vacuum_cleaner escoba|broom maleta|suitcase mochila|backpack anillo|ring collar|necklace pintalabios|lipstick peine|comb cepillo_de_dientes|toothbrush tirita|plaster termómetro|thermometer columpio|swing tobogán|slide noria|ferris_wheel payaso|clown trofeo|trophy medalla|medal pesas|dumbbells portería|goal canasta|basket buzón|mailbox gasolinera|petrol_station hospital|hospital iglesia|church granja|farm espantapájaros|scarecrow'.split(' ');
const DIFICILES = 'dormir|sleeping bailar|dancing nadar|swimming cocinar|cooking estornudo|sneeze roncar|snoring enamorados|in_love celos|jealousy vergüenza|embarrassment miedo|fear aburrimiento|boredom sorpresa|surprise cumpleaños|birthday boda|wedding mudanza|moving_house vacaciones|holidays lunes|monday wifi|wifi contraseña|password selfie|selfie atasco|traffic_jam tormenta|storm eclipse|eclipse gravedad|gravity eco|echo sombra|shadow reflejo|reflection tiempo|time música|music silencio|silence sueño|dream pesadilla|nightmare resaca|hangover dieta|diet siesta|nap abrazo|hug beso|kiss cita|date discusión|argument suegra|mother-in-law hipoteca|mortgage factura|bill impuestos|taxes jefe|boss entrevista_de_trabajo|job_interview examen|exam graduación|graduation jubilación|retirement karaoke|karaoke maratón|marathon yoga|yoga meditación|meditation tatuaje|tattoo peluquería|hairdresser dentista|dentist mecánico|mechanic bombero|firefighter cartero|postman ladrón|thief detective|detective espía|spy ninja|ninja superhéroe|superhero zombi|zombie terremoto|earthquake huracán|hurricane aurora_boreal|northern_lights pirámide|pyramid torre_eiffel|eiffel_tower cuarentena|quarantine influencer|influencer cotilleo|gossip mentira|lie secreto|secret despertador|alarm_clock tortilla_de_patatas|spanish_omelette paella|paella churros|churros flamenco|flamenco hormiguero|anthill telaraña|spider_web ola|wave fuegos_artificiales|fireworks primer_beso|first_kiss luna_de_miel|honeymoon ruptura|breakup pedida_de_mano|proposal'.split(' ');
const PISTAS_MENTE = 'Algo rojo|Something red;Un animal de granja|A farm animal;Una fruta|A fruit;Algo de la cocina|Something in the kitchen;Un color|A colour;Un postre|A dessert;Algo que hay en la playa|Something at the beach;Un deporte|A sport;Algo frío|Something cold;Una ciudad|A city;Un país|A country;Algo que se rompe|Something that breaks;Un instrumento|A musical instrument;Algo del baño|Something in the bathroom;Una bebida|A drink;Algo que vuela|Something that flies;Un mueble|A piece of furniture;Algo verde|Something green;Un número del 1 al 10|A number from 1 to 10;Comida rápida|Fast food;Un animal del mar|A sea animal;Algo de Navidad|Something Christmassy;Algo que da miedo|Something scary;Una verdura|A vegetable;Un día de la semana|A day of the week;Un mes del año|A month;Un sitio para una cita|A place for a date;Un nombre para un perro|A name for a dog;Algo que huele bien|Something that smells nice;Un insecto|An insect;Algo redondo|Something round;Una prenda de ropa|A piece of clothing;Un sabor de helado|An ice cream flavour;Algo que hay en el cielo|Something in the sky;Una profesión|A job;Un juego de mesa|A board game;Algo que hacemos el domingo|Something we do on Sundays;Una parte del cuerpo|A body part;Algo dulce|Something sweet;Algo amarillo|Something yellow;Un medio de transporte|A means of transport;Algo que se enchufa|Something you plug in;Un animal de la selva|A jungle animal;Algo de la escuela|Something from school;Un regalo de cumpleaños|A birthday present;Algo que hay en la nevera|Something in the fridge;Una flor|A flower;Algo de invierno|Something wintery'.split(';');
const TEMAS_CONOCES = [
  ['Plan perfecto de domingo|Perfect Sunday plan', 'Sofá y peli|Sofa and a film', 'Salir al campo|Going to the countryside', 'Comer fuera|Eating out', 'Dormir hasta tarde|Sleeping in'],
  ['Para cenar, mejor…|For dinner, I\'d pick…', 'Pizza|Pizza', 'Sushi|Sushi', 'Hamburguesa|Burger', 'Algo casero|Something homemade'],
  ['Superpoder que elegiría|Superpower I\'d choose', 'Volar|Flying', 'Ser invisible|Invisibility', 'Teletransporte|Teleporting', 'Leer mentes|Mind reading'],
  ['Vacaciones ideales|Ideal holiday', 'Playa|Beach', 'Montaña|Mountains', 'Ciudad|City break', 'Viaje muy lejos|A trip far away'],
  ['Lo que más me molesta|What annoys me most', 'Ruido al comer|Noisy eating', 'Llegar tarde|Lateness', 'El desorden|Mess', 'Que no me contesten|Being left on read'],
  ['Mascota soñada|Dream pet', 'Perro|Dog', 'Gato|Cat', 'Algo exótico|Something exotic', 'Ninguna|None'],
  ['Por la mañana soy…|In the morning I\'m…', 'Un zombi|A zombie', 'Un rayo de sol|A ray of sunshine', 'Primero café|Coffee first', 'Depende del día|It depends'],
  ['Mi estación favorita|My favourite season', 'Primavera|Spring', 'Verano|Summer', 'Otoño|Autumn', 'Invierno|Winter'],
  ['Si me toca la lotería…|If I win the lottery…', 'Casa nueva|A new house', 'Viajar por el mundo|Travel the world', 'Ahorrarlo todo|Save it all', 'Invitar a todos|Treat everyone'],
  ['Pelis que más me gustan|Films I like most', 'Comedia|Comedy', 'Terror|Horror', 'Románticas|Romance', 'Acción|Action'],
  ['En una fiesta soy…|At a party I\'m…', 'El que baila|The dancer', 'El que habla con todos|The chatterbox', 'El de la comida|By the snacks', 'El que se va pronto|The first to leave'],
  ['Desayuno favorito|Favourite breakfast', 'Tostadas|Toast', 'Cereales|Cereal', 'Churros|Churros', 'Solo café|Just coffee'],
  ['Lo que más me gusta hacer juntos|What I love doing together', 'Viajar|Travelling', 'Cocinar|Cooking', 'Ver series|Watching series', 'Salir de fiesta|Going out'],
  ['La tarea de casa que menos me gusta|Chore I like least', 'Fregar|Washing up', 'Planchar|Ironing', 'Limpiar el baño|Cleaning the bathroom', 'Tender la ropa|Hanging the washing'],
  ['Me relajo con…|I relax with…', 'Música|Music', 'Un baño|A bath', 'Videojuegos|Video games', 'Una siesta|A nap'],
  ['Si fuera un animal sería…|If I were an animal I\'d be…', 'Un gato|A cat', 'Un perro|A dog', 'Un perezoso|A sloth', 'Un león|A lion'],
  ['Mi postre favorito|My favourite dessert', 'Helado|Ice cream', 'Chocolate|Chocolate', 'Tarta de queso|Cheesecake', 'Fruta|Fruit'],
  ['Cuando me enfado…|When I get angry…', 'Me callo|I go quiet', 'Lo suelto todo|I let it all out', 'Me voy a dar una vuelta|I go for a walk', 'Me pongo a comer|I eat'],
  ['Mi forma favorita de dormir|My favourite way to sleep', 'Boca abajo|On my front', 'De lado|On my side', 'Boca arriba|On my back', 'Como una estrella|Like a starfish'],
  ['Mi canción en el coche|In the car I play…', 'Pop|Pop', 'Reguetón|Reggaeton', 'Rock|Rock', 'Lo que suene en la radio|Whatever\'s on the radio']
];
const CARTAS_MEMORIA = ['🐱', '🐶', '🦊', '🐼', '🐸', '🦄', '🐙', '🦋', '🍕', '🍩', '🍓', '🌵', '🌈', '⭐', '🎈', '🎁', '🚀', '🏠', '☕', '🧸'];
const enIdioma = par => {
  const [es, en] = par.split('|');
  return (idioma() === 'en' ? en || es : es).replace(/_/g, ' ');
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const INGREDIENTES = [
  ['pan', '🍞'], ['carne', '🥩'], ['queso', '🧀'], ['lechuga', '🥬'],
  ['tomate', '🍅'], ['huevo', '🥚'], ['bacon', '🥓'], ['cebolla', '🧅']
];
const ICONO_ING = Object.fromEntries(INGREDIENTES);

const normalizar = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9 ]/g, '').replace(/^(el|la|los|las|un|una|unos|unas) /, '').replace(/\s+/g, ' ').trim();

function distancia(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

function parecido(texto, palabra) {
  const a = normalizar(texto);
  const b = normalizar(palabra);
  if (!a) return false;
  if (a === b || a === `${b}s` || `${a}s` === b || a === `${b}es`) return true;
  return b.length >= 5 && distancia(a, b) <= 1;
}

function casiCasi(texto, palabra) {
  const a = normalizar(texto);
  const b = normalizar(palabra);
  return a.length >= 3 && (distancia(a, b) <= 2 || b.includes(a) || a.includes(b));
}

function pista(palabra, nivel) {
  const letras = [...palabra];
  return letras.map((c, i) => {
    if (c === ' ') return '<i class="hueco"></i>';
    const ver = (nivel >= 1 && i === 0) || (nivel >= 2 && i === letras.length - 1);
    return `<i>${ver ? c.toUpperCase() : ''}</i>`;
  }).join('') + `<small>${letras.filter(c => c !== ' ').length} letras</small>`;
}

export const JUEGOS_DUO = {
  dibujo: { icono: '✏️', nombre: 'Adivina el dibujo', texto: 'Uno dibuja y el otro escribe qué es. 6 rondas, cada vez más difíciles. Os turnáis.', duracion: '5 min' },
  telepatia: { icono: '🧠', nombre: 'Mente conectada', texto: 'Sale una pista y cada uno escribe una palabra. ¿Pensáis lo mismo?', duracion: '3 min' },
  conoces: { icono: '💕', nombre: '¿Cuánto me conoces?', texto: 'Uno contesta sobre sí mismo en secreto y el otro tiene que acertarlo.', duracion: '3 min' },
  memoria: { icono: '🃏', nombre: 'Parejas a dúo', texto: 'Un tablero de cartas para los dos. Os turnáis para encontrar todas las parejas.', duracion: '2 min' },
  conecta: { icono: '🔴', nombre: 'Cuatro en raya', texto: 'El clásico, uno contra otro. Gana quien junte 4 fichas en línea.', duracion: '3 min' },
  cocina: { icono: '🍳', nombre: 'Cocina a dúo', texto: 'Quien invita es el chef y ve las comandas. El pinche tiene los ingredientes. ¡Coordinaos!', duracion: '1 min', juntos: true },
  sofa: { icono: '🛋️', nombre: 'Subir el sofá', texto: 'Cada uno levanta una punta del sofá. Subidlo por la escalera sin darle a las vigas.', duracion: '45 s', juntos: true }
};
const AVISO_JUNTOS = 'Para este juego tenéis que hablar todo el rato, así que hay que estar juntos en persona (o en una llamada).';

export class Duo {
  constructor(ctx) {
    this.ctx = ctx;
    this.sesion = null;
    this.invitacion = null;
    this.oyentes = [];
    this.vistas = new Set();
  }

  disponible() {
    const s = this.ctx.sync;
    return s && s.activo;
  }

  nombrePareja() {
    const e = this.ctx.estado;
    const yo = this.ctx.sync.yo;
    return (e.pareja && e.pareja.nombres && e.pareja.nombres[1 - yo]) || 'Tu pareja';
  }

  miNombre() {
    const e = this.ctx.estado;
    const yo = this.ctx.sync.yo;
    return (e.pareja && e.pareja.nombres && e.pareja.nombres[yo]) || 'Tu pareja';
  }

  enviar(t, datos = {}) {
    this.ctx.sync.emitir('duo', { t, s: this.sesion && this.sesion.id, ...datos });
  }

  abrir(volver = null) {
    const { ui } = this.ctx;
    if (!this.disponible()) {
      ui.dialogo({ titulo: '🎮 Jugar juntos', texto: 'Para jugar a dúo tenéis que conectar vuestras casas (Ajustes → 💑 Casa compartida) y estar los dos con el juego abierto.', botones: [{ texto: 'Vale', tipo: 'primario' }] });
      return;
    }
    const cuerpo = ui.abrirGen('🎮 Jugar juntos', `
      <p class="gen-intro">Minijuegos para jugar a la vez, cada uno desde su móvil. ${this.ctx.sync.enDirecto ? '🟢 Conectados en directo' : '🟡 Conectando…'}</p>
      <div class="duo-lista">${Object.entries(JUEGOS_DUO).map(([id, g]) => `
        <button class="duo-juego" data-id="${id}"><span>${g.icono}</span><div><b>${g.nombre}</b><small>${g.texto}</small>${g.juntos ? '<strong class="duo-juntos">🗣️ Juntos en persona o en llamada</strong>' : '<strong class="duo-lejos">📱 Se puede jugar a distancia</strong>'}<em>⏱️ ${g.duracion} · 🪙 hasta ${paga(250)}</em></div></button>`).join('')}</div>
      <small class="nota">Las monedas van a la hucha de la casa, así que son para los dos. Las 3 primeras partidas de cada día dan el premio completo.</small>`, volver);
    cuerpo.querySelectorAll('.duo-juego').forEach(b => b.addEventListener('click', () => this.elegir(b.dataset.id)));
  }

  elegir(id, antes = null) {
    const g = JUEGOS_DUO[id];
    if (!g) return;
    const ir = () => { if (antes) antes(); this.invitar(id); };
    if (!g.juntos) return ir();
    this.ctx.ui.dialogo({
      titulo: `${g.icono} ${g.nombre}`,
      texto: `🗣️ ${AVISO_JUNTOS} ¿Estáis juntos?`,
      botones: [
        { texto: '¡Sí, estamos juntos!', tipo: 'primario', accion: ir },
        { texto: 'Mejor otro juego', tipo: 'secundario' }
      ]
    });
  }

  invitar(juego) {
    const { ui, sync } = this.ctx;
    if (!sync.enDirecto) sync.conectarDirecto && sync.conectarDirecto();
    const id = Math.random().toString(36).slice(2, 10);
    this.sesion = { id, juego, host: true, estado: 'esperando' };
    const g = JUEGOS_DUO[juego];
    const datos = { t: 'invita', s: id, juego, de: this.miNombre(), cuando: Date.now() };
    sync.emitir('duo', datos);
    if (sync.mandar) sync.mandar('duo', datos);
    if (window.avisarPareja) window.avisarPareja('duo', `🎮 ¡Te invita a jugar a ${g.nombre}!`);
    ui.cerrarHojas && ui.cerrarHojas();
    const d = ui.dialogo({
      titulo: `${g.icono} ${g.nombre}`,
      texto: `Esperando a que ${this.nombrePareja()} acepte… Si no tiene el juego abierto, le llegará un aviso.`,
      html: '<div class="duo-espera"><i></i><i></i><i></i></div>',
      botones: [{ texto: 'Cancelar', tipo: 'secundario', accion: () => this.cancelar() }]
    });
    this.dialogoEspera = d;
    clearTimeout(this.tEspera);
    this.tEspera = setTimeout(() => {
      if (this.sesion && this.sesion.id === id && this.sesion.estado === 'esperando') {
        this.cancelar();
        ui.aviso(`${this.nombrePareja()} no ha contestado. ¡Probad cuando estéis los dos!`, true);
      }
    }, 90000);
  }

  cancelar() {
    if (this.sesion && this.sesion.estado === 'esperando') this.enviar('cancela');
    this.sesion = null;
    clearTimeout(this.tEspera);
    if (this.dialogoEspera) this.dialogoEspera.cerrar();
    this.dialogoEspera = null;
  }

  recibir(d) {
    if (!d || !d.t) return;
    const { ui, sonido } = this.ctx;
    if (d.t === 'invita') {
      if (Date.now() - (d.cuando || 0) > 90000 && d.cuando) return;
      if (this.sesion && this.sesion.estado === 'jugando') return;
      if (this.vistas.has(d.s)) return;
      this.vistas.add(d.s);
      this.invitacion = d;
      const g = JUEGOS_DUO[d.juego];
      if (!g) return;
      sonido.premio();
      ui.dialogo({
        titulo: `🎮 ${this.nombrePareja()} te invita a jugar`,
        texto: `${g.icono} ${g.nombre}: ${g.texto}${g.juntos ? ` 🗣️ ${AVISO_JUNTOS}` : ''}`,
        botones: [
          { texto: '¡Vamos! 🎮', tipo: 'primario', accion: () => this.aceptar(d) },
          { texto: 'Ahora no', tipo: 'secundario', accion: () => { this.ctx.sync.emitir('duo', { t: 'rechaza', s: d.s }); this.invitacion = null; } }
        ]
      });
      return;
    }
    if (!this.sesion || d.s !== this.sesion.id) {
      if (d.t === 'cancela' && this.invitacion && this.invitacion.s === d.s) {
        this.invitacion = null;
        ui.aviso(`${this.nombrePareja()} ha cancelado la invitación`);
        if (ui.elDialogo && ui.elDialogo.classList.contains('abierto')) ui.elDialogo.classList.remove('abierto');
      }
      return;
    }
    if (d.t === 'acepta' && this.sesion.host && this.sesion.estado === 'esperando') {
      clearTimeout(this.tEspera);
      if (this.dialogoEspera) this.dialogoEspera.cerrar();
      this.dialogoEspera = null;
      const semilla = Math.floor(Math.random() * 1e9);
      this.sesion.semilla = semilla;
      this.enviar('empieza', { juego: this.sesion.juego, semilla });
      this.empezar();
      return;
    }
    if (d.t === 'rechaza' && this.sesion.host) {
      this.cancelar();
      ui.aviso(`${this.nombrePareja()} ahora no puede jugar 😅`);
      return;
    }
    if (d.t === 'empieza' && !this.sesion.host) {
      this.sesion.semilla = d.semilla;
      this.sesion.juego = d.juego;
      this.empezar();
      return;
    }
    if (d.t === 'sale') {
      if (this.sesion.estado === 'jugando' && this.j) {
        this.sesion.estado = 'fin';
        this.j.final(`😢 ${this.nombrePareja()} ha salido de la partida`, 0);
      }
      return;
    }
    if (d.t === 'fin' && !this.sesion.host && this.j) {
      this.sesion.estado = 'fin';
      this.j.final(`${d.texto}<br><small>+${d.monedas} monedas para la casa</small>`, d.p);
      return;
    }
    if (d.t === 'j') for (const f of this.oyentes) f(d);
  }

  aceptar(d) {
    this.sesion = { id: d.s, juego: d.juego, host: false, estado: 'esperando' };
    this.invitacion = null;
    this.ctx.sync.emitir('duo', { t: 'acepta', s: d.s });
    this.ctx.ui.aviso('🎮 ¡Preparados!');
    clearTimeout(this.tEspera);
    this.tEspera = setTimeout(() => {
      if (this.sesion && this.sesion.id === d.s && this.sesion.estado === 'esperando') {
        this.sesion = null;
        this.ctx.ui.aviso('No se ha podido conectar con tu pareja', true);
      }
    }, 15000);
  }

  async empezar() {
    const { juegos, ui } = this.ctx;
    const ses = this.sesion;
    ses.estado = 'jugando';
    clearTimeout(this.tEspera);
    ui.cerrarHojas && ui.cerrarHojas();
    this.oyentes = [];
    const g = JUEGOS_DUO[ses.juego];
    const est0 = this.ctx.estado;
    const yaHoy = est0.duoHoy && est0.duoHoy.dia === new Date().toDateString() ? est0.duoHoy.n : 0;
    juegos.ponerPremio(`hasta 🪙 ${Math.round(paga(250) * (yaHoy < 3 ? 1 : 0.3))} para la casa`);
    const p = await juegos.custom(g.icono, (/dúo/i.test(g.nombre) ? g.nombre : `${g.nombre} · a dúo`), j => {
      this.j = j;
      const previo = j.alTerminar;
      j.alTerminar = () => {
        if (ses.estado === 'jugando') this.enviar('sale');
        ses.estado = 'fin';
        this.oyentes = [];
        if (previo) previo();
      };
      const api = {
        host: ses.host,
        r: aleatorio(ses.semilla),
        sonido: this.ctx.sonido,
        yo: this.miNombre(),
        otro: this.nombrePareja(),
        mandar: (k, datos = {}) => this.enviar('j', { k, ...datos }),
        escuchar: f => this.oyentes.push(f),
        terminar: (texto, puntos) => {
          if (ses.estado !== 'jugando') return;
          ses.estado = 'fin';
          const est = this.ctx.estado;
          const hoy = new Date().toDateString();
          if (!est.duoHoy || est.duoHoy.dia !== hoy) est.duoHoy = { dia: hoy, n: 0 };
          est.duoHoy.n++;
          const hoyTrab = est.trabajos && est.trabajos.dia === hoy ? est.trabajos.hoy || [] : [];
          const repetido = !!window.__trabajoDuo && hoyTrab.includes(window.__trabajoDuo);
          if (window.__trabajoDuo && this.ctx.trabajoHecho) { this.ctx.trabajoHecho(window.__trabajoDuo); window.__trabajoDuo = null; }
          const factor = (est.duoHoy.n <= 3 ? 1 : 0.3) * (repetido ? 0.5 : 1);
          const monedas = Math.max(5, Math.round(paga(Math.round(60 + 190 * puntos)) * factor));
          this.enviar('fin', { texto, p: puntos, monedas });
          ses.monedas = monedas;
          j.final(`${texto}<br><small>+${monedas} monedas para la casa</small>`, puntos);
        }
      };
      this.cuentaAtras(j, () => JUEGOS[ses.juego](j, api));
    });
    this.j = null;
    if (ses.host && ses.monedas && p !== null && p !== undefined) {
      this.ctx.estado.monedas += ses.monedas;
      this.ctx.registrar('duo');
      this.ctx.refrescarHud();
      this.ctx.guardar();
    }
    if (this.sesion === ses) this.sesion = null;
  }

  cuentaAtras(j, seguir) {
    let n = 3;
    j.info(`Jugando con ${this.nombrePareja()}`);
    j.cuerpo.innerHTML = '<div class="duo-cuenta"><b>3</b></div>';
    const b = j.cuerpo.querySelector('b');
    const id = setInterval(() => {
      n--;
      if (n <= 0) {
        clearInterval(id);
        seguir();
        return;
      }
      b.textContent = n;
      b.style.animation = 'none';
      void b.offsetWidth;
      b.style.animation = '';
      this.ctx.sonido.tic && this.ctx.sonido.tic();
    }, 800);
  }
}

function cronometro(j, seg, cada, alFin) {
  const ini = performance.now();
  let vivo = true;
  const id = setInterval(() => {
    if (!vivo) return;
    const t = (performance.now() - ini) / 1000;
    j.tiempo(Math.max(0, 1 - t / seg));
    if (cada) cada(t);
    if (t >= seg) {
      vivo = false;
      clearInterval(id);
      alFin && alFin();
    }
  }, 100);
  const previo = j.alTerminar;
  j.alTerminar = () => { vivo = false; clearInterval(id); if (previo) previo(); };
  return () => { vivo = false; clearInterval(id); };
}

const JUEGOS = {
  dibujo(j, api) {
    const NIVELES = [0, 1, 1, 2, 2, 2];
    const RONDAS = NIVELES.length;
    const TIEMPO = [45, 55, 70];
    const VALOR = [0.8, 1, 1.25];
    const NOMBRE_NIVEL = ['🟢 Fácil', '🟡 Media', '🔴 Difícil'];
    const r = api.r;
    const listas = [FACILES, MEDIAS, DIFICILES].map(l => barajar([...l], r));
    const usados = [0, 0, 0];
    const rondas = NIVELES.map((n, i) => ({ palabra: enIdioma(listas[n][usados[n]++]), nivel: n, dibuja: i % 2 === 0 ? 'host' : 'invitado' }));
    let SEG = TIEMPO[0];
    let ronda = -1;
    let puntos = 0;
    let aciertos = 0;
    let pararReloj = null;
    let inicioRonda = 0;
    let penal = 0;
    const COLORES = ['#3b2f26', '#8a8a8a', '#e53935', '#ff8a65', '#f9a825', '#ffee58', '#7cb342', '#2e7d32', '#4fc3f7', '#1e5fbf', '#8e5bd6', '#f06292', '#8d5a3b', '#f5d6b8'];
    const GROSORES = [3, 6, 14];
    let color = COLORES[0];
    let grosor = 1;
    const yoDibujo = () => (rondas[ronda].dibuja === 'host') === api.host;
    let lienzo = null;
    let g = null;
    let trazo = null;
    let cola = [];
    const linea = (pts, col, w = 1) => {
      if (!g || pts.length < 1) return;
      const W = lienzo.width;
      const H = lienzo.height;
      const goma = col === 'goma';
      g.globalCompositeOperation = goma ? 'destination-out' : 'source-over';
      g.strokeStyle = goma ? '#000' : col;
      g.lineWidth = (goma ? 22 : GROSORES[w] || 6) * (W / 340);
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(pts[0][0] * W, pts[0][1] * H);
      for (const [x, y] of pts.slice(1)) g.lineTo(x * W, y * H);
      if (pts.length === 1) g.lineTo(pts[0][0] * W + 0.1, pts[0][1] * H);
      g.stroke();
      g.globalCompositeOperation = 'source-over';
    };
    const pintar = () => {
      const R = rondas[ronda];
      const dibujo = yoDibujo();
      j.info(dibujo ? `✏️ Dibuja: «${R.palabra.toUpperCase()}» para que ${api.otro} lo adivine. ¡Sin letras!` : `🤔 ${api.otro} está dibujando. ¿Qué es?`);
      j.cuerpo.innerHTML = `<div class="t2 t2-dibujo"><div class="t2-marcador">Ronda ${ronda + 1}/${RONDAS} · ${NOMBRE_NIVEL[R.nivel]} · ⭐ ${aciertos}</div>
        ${dibujo ? `<div class="di-palabra" data-no-traducir>${esc(R.palabra)}</div>` : ''}
        <canvas class="di-lienzo ${dibujo ? 'mio' : ''}"></canvas>
        ${dibujo ? `<div class="di-colores">${COLORES.map(c => `<button style="--c:${c}" data-c="${c}" class="${c === color ? 'activo' : ''}" aria-label="Color"></button>`).join('')}</div>
          <div class="di-herramientas">${GROSORES.map((w, i) => `<button class="di-grosor ${i === grosor ? 'activo' : ''}" data-w="${i}" aria-label="Grosor"><i style="--w:${w + 2}px"></i></button>`).join('')}<button class="di-goma ${color === 'goma' ? 'activo' : ''}" data-c="goma">⬜ Goma</button><button class="di-borrar">🧽 Borrar todo</button></div>`
          : `<div class="di-pista" data-no-traducir>${pista(R.palabra, 0)}</div><form class="di-adivina"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="30" placeholder="¿Qué es? Escríbelo…"><button class="primario">Probar</button></form><div class="di-intentos"></div>`}</div>`;
      lienzo = j.cuerpo.querySelector('.di-lienzo');
      const rect = lienzo.getBoundingClientRect();
      lienzo.width = Math.round(rect.width);
      lienzo.height = Math.round(rect.height);
      g = lienzo.getContext('2d');
      if (dibujo) {
        const punto = e => {
          const b = lienzo.getBoundingClientRect();
          return [+((e.clientX - b.left) / b.width).toFixed(3), +((e.clientY - b.top) / b.height).toFixed(3)];
        };
        lienzo.addEventListener('pointerdown', e => {
          e.preventDefault();
          lienzo.setPointerCapture(e.pointerId);
          trazo = [punto(e)];
          cola.push({ nuevo: true, c: color, w: grosor, p: [trazo[0]] });
          linea(trazo, color, grosor);
        });
        lienzo.addEventListener('pointermove', e => {
          if (!trazo) return;
          const p = punto(e);
          linea([trazo[trazo.length - 1], p], color, grosor);
          trazo.push(p);
          const ult = cola[cola.length - 1];
          if (ult && !ult.enviado) ult.p.push(p);
          else cola.push({ nuevo: false, c: color, w: grosor, p: [trazo[trazo.length - 2], p] });
        });
        const fin = () => { trazo = null; };
        lienzo.addEventListener('pointerup', fin);
        lienzo.addEventListener('pointercancel', fin);
        const marcar = () => {
          j.cuerpo.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('activo', x.dataset.c === color));
          j.cuerpo.querySelectorAll('[data-w]').forEach(x => x.classList.toggle('activo', +x.dataset.w === grosor && color !== 'goma'));
        };
        j.cuerpo.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { color = b.dataset.c; marcar(); }));
        j.cuerpo.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => {
          grosor = +b.dataset.w;
          if (color === 'goma') color = COLORES[0];
          marcar();
        }));
        j.cuerpo.querySelector('.di-borrar').addEventListener('click', () => {
          g.clearRect(0, 0, lienzo.width, lienzo.height);
          cola = [];
          api.mandar('borra', { r: ronda });
        });
      } else {
        const form = j.cuerpo.querySelector('.di-adivina');
        const input = form.querySelector('input');
        const intentos = j.cuerpo.querySelector('.di-intentos');
        setTimeout(() => input.focus(), 150);
        form.addEventListener('submit', e => {
          e.preventDefault();
          const texto = input.value.trim();
          if (!texto || cerradas.has(ronda) || acertado) return;
          input.value = '';
          if (parecido(texto, R.palabra)) {
            acertado = true;
            input.disabled = true;
            form.classList.add('bien');
            api.sonido.arreglo();
            api.mandar('acierto', { r: ronda });
            if (api.host) cerrarRonda(true);
          } else {
            const casi = casiCasi(texto, R.palabra);
            const b = document.createElement('span');
            b.textContent = casi ? `🔥 ${texto}` : `❌ ${texto}`;
            b.className = casi ? 'casi' : '';
            intentos.prepend(b);
            form.classList.remove('mal');
            void form.offsetWidth;
            form.classList.add('mal');
            api.sonido.error();
            api.mandar('fallo', { r: ronda, tx: texto.slice(0, 30), casi });
          }
        });
      }
    };
    const enviarTrazos = setInterval(() => {
      if (ronda < 0 || !yoDibujo() || !cola.length) return;
      for (const t of cola) {
        if (t.enviado && t.p.length < 2) continue;
        api.mandar('trazo', { r: ronda, n: t.nuevo && !t.enviado, c: t.c, w: t.w, p: t.p });
        t.enviado = true;
        t.nuevo = false;
        t.p = [t.p[t.p.length - 1]];
      }
      cola = cola.slice(-1);
    }, 90);
    const previo = j.alTerminar;
    j.alTerminar = () => { clearInterval(enviarTrazos); if (pararReloj) pararReloj(); if (previo) previo(); };
    let acertado = false;
    const siguiente = n => {
      if (pararReloj) pararReloj();
      ronda = n;
      penal = 0;
      acertado = false;
      cola = [];
      inicioRonda = performance.now();
      if (ronda < RONDAS) SEG = TIEMPO[rondas[ronda].nivel];
      if (ronda >= RONDAS) {
        clearInterval(enviarTrazos);
        const maximo = NIVELES.reduce((s, n) => s + VALOR[n], 0);
        if (api.host) api.terminar(aciertos === RONDAS ? '¡Os leéis la mente! 🧠💕' : aciertos >= 3 ? `¡${aciertos} de ${RONDAS} adivinados!` : 'Más práctica de dibujo… 🎨', limitar(puntos / maximo));
        return;
      }
      pintar();
      pararReloj = cronometro(j, SEG, t => {
        const el = j.cuerpo.querySelector('.di-pista');
        if (el) {
          const nivel = t > SEG * 0.75 ? 2 : t > SEG * 0.4 ? 1 : 0;
          if (el.dataset.n !== String(nivel)) { el.dataset.n = nivel; el.innerHTML = pista(rondas[ronda].palabra, nivel); }
        }
        if (t + penal >= SEG && api.host) cerrarRonda(false);
      }, null);
    };
    const cerradas = new Set();
    const cerrarRonda = ok => {
      if (!api.host || cerradas.has(ronda)) return;
      cerradas.add(ronda);
      const t = (performance.now() - inicioRonda) / 1000 + penal;
      const pts = ok ? (0.45 + 0.55 * limitar(1 - t / SEG)) * VALOR[rondas[ronda].nivel] : 0;
      if (ok) { puntos += pts; aciertos++; }
      api.mandar('ronda', { n: ronda + 1, ok, puntos, aciertos, palabra: rondas[ronda].palabra });
      resultado(ok, rondas[ronda].palabra, () => siguiente(ronda + 1));
    };
    const resultado = (ok, palabra, luego) => {
      if (pararReloj) pararReloj();
      const caja = j.cuerpo.querySelector('.t2-dibujo');
      if (caja) {
        const aviso = document.createElement('div');
        aviso.className = `di-resultado ${ok ? 'bien' : 'mal'}`;
        aviso.innerHTML = ok ? `✅ ¡Era «${esc(palabra)}»!` : `⏰ Era «${esc(palabra)}»`;
        caja.appendChild(aviso);
      }
      api.sonido[ok ? 'premio' : 'error']();
      setTimeout(luego, 1800);
    };
    api.escuchar(d => {
      if (d.k === 'trazo' && d.r === ronda && !yoDibujo() && Array.isArray(d.p)) linea(d.p, d.c === 'goma' || /^#[0-9a-f]{6}$/i.test(d.c) ? d.c : COLORES[0], d.w);
      if (d.k === 'borra' && d.r === ronda && g) g.clearRect(0, 0, lienzo.width, lienzo.height);
      if (d.k === 'acierto' && api.host && d.r === ronda) cerrarRonda(true);
      if (d.k === 'fallo' && d.r === ronda && yoDibujo()) {
        const caja = j.cuerpo.querySelector('.t2-dibujo');
        if (caja) {
          const b = document.createElement('div');
          b.className = 'di-fallo';
          b.textContent = `${d.casi ? '🔥 ¡Casi!' : '❌'} ¿${d.tx || ''}?`;
          caja.appendChild(b);
          setTimeout(() => b.remove(), 1500);
        }
      }
      if (d.k === 'ronda' && !api.host) {
        puntos = d.puntos;
        aciertos = d.aciertos;
        resultado(d.ok, (rondas[d.n - 1] && rondas[d.n - 1].palabra) || d.palabra, () => siguiente(d.n));
      }
    });
    siguiente(0);
  },

  cocina(j, api) {
    const SEG = 60;
    const r = api.r;
    const NOMBRES = ['Bocata del abuelo', 'Burger doble', 'Tosta loca', 'Sándwich mixto', 'El especial', 'Hamburguesa veggie', 'Mollete', 'Desayuno inglés'];
    const comanda = () => {
      const n = 3 + Math.floor(Math.random() * 3);
      const ing = INGREDIENTES.map(x => x[0]);
      const lista = ['pan'];
      for (let i = 0; i < n - 2; i++) lista.push(ing[1 + Math.floor(Math.random() * (ing.length - 1))]);
      lista.push(Math.random() < 0.7 ? 'pan' : ing[1 + Math.floor(Math.random() * (ing.length - 1))]);
      const n2 = k => lista.filter(x => x === k).length;
      const carne = n2('carne'), bacon = n2('bacon'), huevo = n2('huevo');
      const abierta = lista[lista.length - 1] !== 'pan';
      const nombre = abierta ? 'Tosta loca' : carne >= 2 ? 'Burger doble' : carne ? 'Burger de la casa' : bacon && huevo ? 'Desayuno inglés' : !bacon ? 'Bocata veggie' : NOMBRES[Math.floor(Math.random() * 2) === 0 ? 0 : 4];
      return { nombre, lista };
    };
    let st = { plato: [], servidos: 0, fallos: 0, n: 0 };
    let receta = api.host ? comanda() : null;
    const icono = k => ICONO_ING[k];
    const pintarPlato = () => {
      const el = j.cuerpo.querySelector('.co2-plato');
      if (el) el.innerHTML = st.plato.map((k, i) => `<i style="--k:${i}">${icono(k)}</i>`).join('') || '<small>Plato vacío</small>';
      const m = j.cuerpo.querySelector('.t2-marcador');
      if (m) m.textContent = `🍽️ ${st.servidos} servidos · ❌ ${st.fallos}`;
    };
    const difundir = () => api.mandar('st', st);
    if (api.host) {
      j.info(`👨‍🍳 Eres el chef. Toca los ingredientes de la comanda para decírselos a ${api.otro} y sirve cuando esté bien`);
      const pintarReceta = () => {
        j.cuerpo.querySelector('.co2-comanda').innerHTML = `<b>🧾 ${receta.nombre}</b><div>${receta.lista.map((k, i) => `<button data-k="${k}" class="${st.plato[i] === k ? 'hecho' : ''}">${icono(k)}</button>`).join('<em>›</em>')}</div><small>De abajo (primero) a arriba</small>`;
        j.cuerpo.querySelectorAll('.co2-comanda button').forEach(b => b.addEventListener('click', () => {
          api.mandar('grita', { ing: b.dataset.k });
          api.sonido.pop();
          b.classList.add('grita');
          setTimeout(() => b.classList.remove('grita'), 300);
        }));
      };
      j.cuerpo.innerHTML = `<div class="t2 t2-cocina2"><div class="t2-marcador"></div>
        <div class="co2-comanda"></div>
        <div class="co2-mesa"><div class="co2-plato"></div></div>
        <div class="co2-botones"><button class="co2-quitar">↩️ Quitar</button><button class="co2-tirar">🗑️ Tirar</button><button class="co2-servir primario">🛎️ ¡Servir!</button></div></div>`;
      pintarReceta();
      pintarPlato();
      const quitar = () => {
        if (!st.plato.length) return;
        st.plato.pop();
        api.sonido.pop();
        pintarPlato();
        pintarReceta();
        difundir();
      };
      j.cuerpo.querySelector('.co2-quitar').addEventListener('click', quitar);
      j.cuerpo.querySelector('.co2-tirar').addEventListener('click', () => {
        st.plato = [];
        api.sonido.error();
        pintarPlato();
        pintarReceta();
        difundir();
      });
      j.cuerpo.querySelector('.co2-servir').addEventListener('click', () => {
        if (!st.plato.length) return;
        const ok = st.plato.length === receta.lista.length && st.plato.every((k, i) => k === receta.lista[i]);
        if (ok) {
          st.servidos++;
          api.sonido.premio();
          j.cuerpo.querySelector('.co2-mesa').classList.add('servido');
          setTimeout(() => { const m = j.cuerpo.querySelector('.co2-mesa'); if (m) m.classList.remove('servido'); }, 400);
        } else {
          st.fallos++;
          api.sonido.error();
          j.cuerpo.querySelector('.co2-mesa').classList.add('mal');
          setTimeout(() => { const m = j.cuerpo.querySelector('.co2-mesa'); if (m) m.classList.remove('mal'); }, 400);
        }
        st.plato = [];
        st.n++;
        receta = comanda();
        st.ok = ok;
        pintarReceta();
        pintarPlato();
        difundir();
        st.ok = undefined;
      });
      api.escuchar(d => {
        if (d.k === 'quita') quitar();
        if (d.k === 'pon' && st.plato.length < 7) {
          st.plato.push(d.ing);
          api.sonido.tic && api.sonido.tic();
          pintarPlato();
          pintarReceta();
          difundir();
        }
      });
      cronometro(j, SEG, null, () => api.terminar(st.servidos >= 6 ? '¡Cocina de cinco estrellas! ⭐' : `¡${st.servidos} ${st.servidos === 1 ? "plato servido" : "platos servidos"}!`, limitar((st.servidos - st.fallos * 0.5) / 6)));
    } else {
      j.info(`🧑‍🍳 Eres el pinche. ${api.otro} ve las comandas: escucha lo que te pide y pon los ingredientes en orden`);
      j.cuerpo.innerHTML = `<div class="t2 t2-cocina2"><div class="t2-marcador"></div>
        <div class="co2-grito"></div>
        <div class="co2-mesa"><div class="co2-plato"></div></div>
        <div class="co2-despensa"></div>
        <div class="co2-botones"><button class="co2-quitar">↩️ Quitar el último</button></div></div>`;
      j.cuerpo.querySelector('.co2-quitar').addEventListener('click', () => {
        if (!st.plato || !st.plato.length) return;
        api.mandar('quita', {});
        api.sonido.pop();
      });
      const pintarDespensa = () => {
        const orden = barajar(INGREDIENTES.slice(), r);
        const el = j.cuerpo.querySelector('.co2-despensa');
        el.innerHTML = orden.map(([k, e]) => `<button data-k="${k}">${e}<small>${k}</small></button>`).join('');
        el.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', ev => {
          ev.preventDefault();
          api.mandar('pon', { ing: b.dataset.k });
          b.classList.add('pulsa');
          setTimeout(() => b.classList.remove('pulsa'), 200);
        }));
      };
      pintarDespensa();
      pintarPlato();
      let n = 0;
      api.escuchar(d => {
        if (d.k === 'st') {
          const cambio = d.n !== n;
          st = d;
          if (cambio) {
            n = d.n;
            api.sonido[d.ok ? 'premio' : 'error']();
            const m = j.cuerpo.querySelector('.co2-mesa');
            if (m) {
              m.classList.add(d.ok ? 'servido' : 'mal');
              setTimeout(() => m.classList.remove('servido', 'mal'), 400);
            }
            pintarDespensa();
          }
          pintarPlato();
        }
        if (d.k === 'grita') {
          const el = j.cuerpo.querySelector('.co2-grito');
          if (el) {
            el.innerHTML = `<span>${api.otro}:</span> ¡${icono(d.ing)} ${d.ing}!`;
            el.classList.remove('nuevo');
            void el.offsetWidth;
            el.classList.add('nuevo');
          }
          api.sonido.tono && api.sonido.tono(700, 0, 0.08, { tipo: 'triangle', volumen: 0.05 });
        }
      });
      cronometro(j, SEG, null, null);
    }
  },

  sofa(j, api) {
    const SEG = 45;
    const r = api.r;
    const vigas = [];
    let x = 0.14;
    while (x < 0.92) {
      const largo = 0.05 + r() * 0.05;
      vigas.push([x, x + largo]);
      x += largo + 0.12 + r() * 0.12;
    }
    let mio = 0;
    let suyo = 0;
    let pulsado = false;
    let progreso = 0;
    let golpes = 0;
    let enfriar = 0;
    let terminado = false;
    let ultimoEnvio = 0;
    const izq = api.host;
    j.info(`Mantén pulsado para levantar tu punta (${izq ? 'izquierda' : 'derecha'}). Subid a la vez, y bajad antes de las vigas 🚧`);
    j.cuerpo.innerHTML = `<div class="t2 t2-sofa"><div class="t2-marcador"></div>
      <div class="so-escena"><div class="so-escalera"></div><div class="so-vigas">${vigas.map(([a, b]) => `<i style="left:${a * 100}%;width:${(b - a) * 100}%"></i>`).join('')}</div>
        <div class="so-sofa"><div class="so-cuerpo">🛋️</div><span class="so-mano izq">${izq ? '🫵' : '🤝'}</span><span class="so-mano der">${izq ? '🤝' : '🫵'}</span></div></div>
      <div class="so-medidores"><div class="so-medidor ${izq ? 'mio' : ''}"><i></i><small>${izq ? api.yo : api.otro}</small></div><div class="so-medidor ${izq ? '' : 'mio'}"><i></i><small>${izq ? api.otro : api.yo}</small></div></div>
      <button class="so-boton">💪 Levantar</button></div>`;
    const boton = j.cuerpo.querySelector('.so-boton');
    const sofa = j.cuerpo.querySelector('.so-sofa');
    const medidores = j.cuerpo.querySelectorAll('.so-medidor i');
    const escena = j.cuerpo.querySelector('.so-escena');
    const abajo = e => { e.preventDefault(); pulsado = true; boton.classList.add('on'); };
    const arriba = () => { pulsado = false; boton.classList.remove('on'); };
    boton.addEventListener('pointerdown', abajo);
    window.addEventListener('pointerup', arriba);
    window.addEventListener('pointercancel', arriba);
    const enViga = p => vigas.some(([a, b]) => p >= a - 0.02 && p <= b);
    const vigaCerca = p => vigas.some(([a, b]) => p >= a - 0.08 && p <= b);
    api.escuchar(d => {
      if (d.k === 'h' && api.host) suyo = d.h;
      if (d.k === 's' && !api.host) {
        suyo = d.h;
        progreso = d.pr;
        if (d.g > golpes) {
          golpes = d.g;
          golpe();
        }
      }
    });
    const golpe = () => {
      api.sonido.error();
      escena.classList.add('golpe');
      setTimeout(() => escena.classList.remove('golpe'), 350);
    };
    let ultimo = performance.now();
    let vivo = true;
    const paso = t => {
      if (!vivo) return;
      const dt = Math.min(0.05, (t - ultimo) / 1000);
      ultimo = t;
      mio = limitar(mio + (pulsado ? 1.3 : -1.1) * dt);
      if (t - ultimoEnvio > 80) {
        ultimoEnvio = t;
        if (api.host) api.mandar('s', { h: +mio.toFixed(3), pr: +progreso.toFixed(4), g: golpes });
        else api.mandar('h', { h: +mio.toFixed(3) });
      }
      const hI = izq ? mio : suyo;
      const hD = izq ? suyo : mio;
      if (api.host && !terminado) {
        enfriar = Math.max(0, enfriar - dt);
        const dif = Math.abs(hI - hD);
        const alto = Math.max(hI, hD);
        if (enViga(progreso) && alto > 0.5) {
          if (!enfriar) { golpes++; enfriar = 1; golpe(); }
        } else if (dif > 0.45) {
          if (!enfriar) { golpes++; enfriar = 1; golpe(); }
        } else if (dif < 0.28 && !enfriar) {
          progreso = Math.min(1, progreso + dt * 0.055 * Math.min(hI, hD) * 2);
        }
        if (progreso >= 1) {
          terminado = true;
          api.terminar(golpes === 0 ? '¡Ni un rasguño! Mudanceros profesionales 💪' : `¡Arriba! Con ${golpes} golpe${golpes > 1 ? 's' : ''} en la pared`, limitar(0.75 + 0.25 * (1 - (performance.now() - inicio) / 1000 / SEG) - golpes * 0.07));
        }
      }
      medidores[0].style.height = `${hI * 100}%`;
      medidores[1].style.height = `${hD * 100}%`;
      const inc = (hD - hI) * 22;
      sofa.style.left = `${8 + progreso * 70}%`;
      sofa.style.bottom = `${10 + progreso * 52 + (hI + hD) * 7}%`;
      sofa.style.transform = `rotate(${-inc}deg)`;
      const m = j.cuerpo.querySelector('.t2-marcador');
      if (m) m.textContent = `🏠 ${Math.round(progreso * 100)}% · 💥 ${golpes}${vigaCerca(progreso) ? ' · 🚧 ¡VIGA! ¡Bajad!' : ''}`;
      escena.classList.toggle('aviso', vigaCerca(progreso));
      requestAnimationFrame(paso);
    };
    const inicio = performance.now();
    requestAnimationFrame(paso);
    const previo = j.alTerminar;
    j.alTerminar = () => { vivo = false; window.removeEventListener('pointerup', arriba); window.removeEventListener('pointercancel', arriba); if (previo) previo(); };
    cronometro(j, SEG, null, () => {
      if (!api.host || terminado) return;
      terminado = true;
      api.terminar(`Se acabó el tiempo… llegasteis al ${Math.round(progreso * 100)}%`, limitar(progreso * 0.7 - golpes * 0.07));
    });
  },
  telepatia(j, api) {
    const RONDAS = 6;
    const SEG = 25;
    const lista = barajar([...PISTAS_MENTE], api.r).slice(0, RONDAS).map(enIdioma);
    let ronda = -1;
    let aciertos = 0;
    let mia = null;
    let suya = null;
    let cerrada = false;
    let parar = null;
    let vivo = true;
    const previo = j.alTerminar;
    j.alTerminar = () => { vivo = false; if (parar) parar(); if (previo) previo(); };
    const revelar = (yo, otro, ok) => {
      if (parar) parar();
      const caja = j.cuerpo.querySelector('.t2-mente');
      if (!caja) return;
      const form = caja.querySelector('form');
      if (form) form.remove();
      const est = caja.querySelector('.me-estado');
      if (est) est.remove();
      const div = document.createElement('div');
      div.className = `me-revela ${ok ? 'bien' : 'mal'}`;
      const mk = caja.querySelector('.t2-marcador');
      if (mk) mk.textContent = `Ronda ${ronda + 1}/${RONDAS} · 🧠 ${aciertos}`;
      div.innerHTML = `<div><small>Tú</small><b data-no-traducir>${esc(yo || '…')}</b></div><div><small>${esc(api.otro)}</small><b data-no-traducir>${esc(otro || '…')}</b></div><p>${ok ? '✨ ¡Mente conectada!' : '🙈 Esta vez no…'}</p>`;
      caja.appendChild(div);
      api.sonido[ok ? 'premio' : 'error']();
    };
    const siguiente = n => {
      if (!vivo) return;
      ronda = n;
      mia = null;
      suya = null;
      cerrada = false;
      if (ronda >= RONDAS) {
        if (api.host) api.terminar(aciertos >= 5 ? '¡Sois la misma persona! 🧠💕' : aciertos >= 3 ? `¡${aciertos} de ${RONDAS} iguales!` : `${aciertos} de ${RONDAS}… ¡a conoceros más! 😄`, limitar(0.15 + aciertos / RONDAS));
        return;
      }
      j.info(`🧠 Escribe lo primero que se te ocurra. ¡A ver si ${api.otro} piensa lo mismo!`);
      j.cuerpo.innerHTML = `<div class="t2 t2-mente"><div class="t2-marcador">Ronda ${ronda + 1}/${RONDAS} · 🧠 ${aciertos}</div>
        <div class="me-pista" data-no-traducir>${esc(lista[ronda])}</div>
        <form class="di-adivina"><input type="text" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Una palabra…"><button class="primario">¡Listo!</button></form>
        <div class="me-estado">Escribid los dos a la vez</div></div>`;
      const form = j.cuerpo.querySelector('form');
      const input = form.querySelector('input');
      setTimeout(() => input.focus(), 150);
      form.addEventListener('submit', e => {
        e.preventDefault();
        const texto = input.value.trim().slice(0, 24);
        if (!texto || mia !== null) return;
        mia = texto;
        input.disabled = true;
        form.classList.add('bien');
        api.sonido.pop();
        j.cuerpo.querySelector('.me-estado').textContent = `Esperando a ${api.otro}…`;
        if (api.host) comprobar();
        else api.mandar('resp', { r: ronda, tx: texto });
      });
      parar = cronometro(j, SEG, null, () => { if (api.host) cerrar(); });
    };
    const comprobar = () => { if (mia !== null && suya !== null) cerrar(); };
    const cerrar = () => {
      if (cerrada || !api.host) return;
      cerrada = true;
      const a = mia || '';
      const b = suya || '';
      const ok = !!(a && b && (normalizar(a) === normalizar(b) || parecido(a, normalizar(b)) || parecido(b, normalizar(a))));
      if (ok) aciertos++;
      api.mandar('rev', { r: ronda, a, b, ok, aciertos });
      revelar(a, b, ok);
      const n = ronda + 1;
      setTimeout(() => siguiente(n), 2600);
    };
    api.escuchar(d => {
      if (d.k === 'resp' && api.host && d.r === ronda) {
        suya = String(d.tx || '').slice(0, 24);
        const est = j.cuerpo.querySelector('.me-estado');
        if (est && mia === null) est.textContent = `¡${api.otro} ya ha contestado!`;
        comprobar();
      }
      if (d.k === 'rev' && !api.host && d.r === ronda) {
        aciertos = d.aciertos;
        revelar(d.b, d.a, d.ok);
        setTimeout(() => siguiente(d.r + 1), 2600);
      }
    });
    siguiente(0);
  },

  conoces(j, api) {
    const RONDAS = 6;
    const SEG = 20;
    const temas = barajar([...TEMAS_CONOCES], api.r).slice(0, RONDAS);
    let ronda = -1;
    let aciertos = 0;
    let mia = null;
    let suya = null;
    let cerrada = false;
    let parar = null;
    let vivo = true;
    const previo = j.alTerminar;
    j.alTerminar = () => { vivo = false; if (parar) parar(); if (previo) previo(); };
    const soyProta = () => (ronda % 2 === 0) === api.host;
    const siguiente = n => {
      if (!vivo) return;
      ronda = n;
      mia = null;
      suya = null;
      cerrada = false;
      if (ronda >= RONDAS) {
        if (api.host) api.terminar(aciertos >= 5 ? '¡Os conocéis de memoria! 💕' : aciertos >= 3 ? `¡${aciertos} de ${RONDAS} acertadas!` : `${aciertos} de ${RONDAS}… ¡tenéis mucho que contaros! 😄`, limitar(0.15 + aciertos / RONDAS));
        return;
      }
      const [tema, ...ops] = temas[ronda];
      const prota = soyProta();
      j.info(prota ? `💕 Contesta la verdad sobre ti. ${api.otro} tiene que adivinarlo` : `🤔 ¿Qué habrá elegido ${api.otro}?`);
      j.cuerpo.innerHTML = `<div class="t2 t2-conoces"><div class="t2-marcador">Ronda ${ronda + 1}/${RONDAS} · 💕 ${aciertos}</div>
        <div class="me-quien">${prota ? '🙋 Sobre ti' : `🔍 Sobre ${esc(api.otro)}`}</div>
        <div class="me-pista" data-no-traducir>${esc(enIdioma(tema))}</div>
        <div class="cn-opciones">${ops.map((o, i) => `<button data-i="${i}" data-no-traducir>${esc(enIdioma(o))}</button>`).join('')}</div>
        <div class="me-estado">${prota ? 'Nadie lo verá hasta el final de la ronda' : `Piensa como ${esc(api.otro)}…`}</div></div>`;
      j.cuerpo.querySelectorAll('.cn-opciones button').forEach(b => b.addEventListener('click', () => {
        if (mia !== null) return;
        mia = +b.dataset.i;
        b.classList.add('elegida');
        j.cuerpo.querySelector('.cn-opciones').classList.add('cerrado');
        api.sonido.pop();
        j.cuerpo.querySelector('.me-estado').textContent = `Esperando a ${api.otro}…`;
        if (api.host) comprobar();
        else api.mandar('elige', { r: ronda, i: mia });
      }));
      parar = cronometro(j, SEG, null, () => { if (api.host) cerrar(); });
    };
    const revelar = (real, guess, ok) => {
      if (parar) parar();
      const botones = j.cuerpo.querySelectorAll('.cn-opciones button');
      botones.forEach((b, i) => {
        b.classList.toggle('real', i === real);
        b.classList.toggle('fallo', i === guess && guess !== real);
      });
      const cont = j.cuerpo.querySelector('.cn-opciones');
      if (cont) cont.classList.add('cerrado');
      const est = j.cuerpo.querySelector('.me-estado');
      const mk = j.cuerpo.querySelector('.t2-marcador');
      if (mk) mk.textContent = `Ronda ${ronda + 1}/${RONDAS} · 💕 ${aciertos}`;
      if (est) est.textContent = real === null || real === undefined ? '⏰ No dio tiempo a contestar' : ok ? '💘 ¡Acertado!' : '🙈 ¡Fallaste!';
      api.sonido[ok ? 'premio' : 'error']();
    };
    const comprobar = () => { if (mia !== null && suya !== null) cerrar(); };
    const cerrar = () => {
      if (cerrada || !api.host) return;
      cerrada = true;
      const prota = soyProta();
      const real = prota ? mia : suya;
      const guess = prota ? suya : mia;
      const ok = real !== null && guess !== null && real === guess;
      if (ok) aciertos++;
      api.mandar('rev', { r: ronda, real, guess, ok, aciertos });
      revelar(real, guess, ok);
      const n = ronda + 1;
      setTimeout(() => siguiente(n), 2400);
    };
    api.escuchar(d => {
      if (d.k === 'elige' && api.host && d.r === ronda) {
        suya = Number.isInteger(d.i) ? d.i : null;
        comprobar();
      }
      if (d.k === 'rev' && !api.host && d.r === ronda) {
        aciertos = d.aciertos;
        revelar(d.real, d.guess, d.ok);
        setTimeout(() => siguiente(d.r + 1), 2400);
      }
    });
    siguiente(0);
  },

  memoria(j, api) {
    const SEG = 100;
    const caras = barajar([...CARTAS_MEMORIA], api.r).slice(0, 8);
    const cartas = barajar([...caras, ...caras], api.r);
    let st = { ab: [], en: [], tu: 0, mv: 0 };
    let bloqueo = false;
    let fin = false;
    const miTurno = () => st.tu === (api.host ? 0 : 1);
    j.info(`🃏 Por turnos: levanta dos cartas. Si son pareja, ¡repites!`);
    j.cuerpo.innerHTML = `<div class="t2 t2-memoria"><div class="t2-marcador"></div><div class="mem-turno"></div><div class="mem-tablero">${cartas.map((c, i) => `<button data-i="${i}"><span>${c}</span></button>`).join('')}</div></div>`;
    const pintar = () => {
      j.cuerpo.querySelectorAll('.mem-tablero button').forEach((b, i) => {
        b.classList.toggle('abierta', st.ab.includes(i) || st.en.includes(i));
        b.classList.toggle('hecha', st.en.includes(i));
      });
      const m = j.cuerpo.querySelector('.t2-marcador');
      if (m) m.textContent = `✨ ${st.en.length / 2}/8 parejas · 🔁 ${st.mv} intentos`;
      const t = j.cuerpo.querySelector('.mem-turno');
      if (t) {
        t.textContent = miTurno() ? '👉 ¡Te toca!' : `⏳ Le toca a ${api.otro}`;
        t.classList.toggle('mio', miTurno());
      }
    };
    const difundir = () => api.mandar('st', st);
    const acabar = porTiempo => {
      if (fin || !api.host) return;
      fin = true;
      const parejas = st.en.length / 2;
      if (porTiempo) api.terminar(`Se acabó el tiempo: ${parejas} de 8 parejas`, limitar(parejas / 8 * 0.7));
      else api.terminar(st.mv <= 12 ? `¡Memoria de elefante! 🐘 ${st.mv} intentos` : `¡Todas las parejas en ${st.mv} intentos!`, limitar(1.1 - (st.mv - 8) * 0.04));
    };
    const voltear = i => {
      if (fin || bloqueo || st.ab.length >= 2 || st.ab.includes(i) || st.en.includes(i)) return;
      st.ab = [...st.ab, i];
      api.sonido.pop();
      if (st.ab.length === 2) {
        st.mv++;
        const [a, b] = st.ab;
        bloqueo = true;
        const par = cartas[a] === cartas[b];
        setTimeout(() => {
          if (par) st.en = [...st.en, a, b];
          else st.tu = 1 - st.tu;
          st.ab = [];
          bloqueo = false;
          api.sonido[par ? 'arreglo' : 'error']();
          pintar();
          difundir();
          if (st.en.length === 16) acabar(false);
        }, par ? 550 : 1000);
      }
      pintar();
      difundir();
    };
    j.cuerpo.querySelectorAll('.mem-tablero button').forEach(b => b.addEventListener('click', () => {
      if (!miTurno()) return;
      const i = +b.dataset.i;
      if (api.host) voltear(i);
      else if (!st.ab.includes(i) && !st.en.includes(i) && st.ab.length < 2) api.mandar('voltea', { i });
    }));
    api.escuchar(d => {
      if (d.k === 'voltea' && api.host && st.tu === 1 && Number.isInteger(d.i) && d.i >= 0 && d.i < 16) voltear(d.i);
      if (d.k === 'st' && !api.host) {
        const antes = st.ab.length + st.en.length;
        st = { ab: d.ab || [], en: d.en || [], tu: d.tu, mv: d.mv };
        if (st.ab.length + st.en.length > antes) api.sonido.pop();
        pintar();
      }
    });
    pintar();
    cronometro(j, SEG, null, () => acabar(true));
  },

  conecta(j, api) {
    const C = 7;
    const F = 6;
    const SEG = 180;
    let tab = Array(C * F).fill(0);
    let tu = 1;
    let gana = 0;
    let linea = [];
    let ult = -1;
    let fin = false;
    const yo = api.host ? 1 : 2;
    const nombre = p => (p === 1) === api.host ? api.yo : api.otro;
    j.info(`${api.host ? '🔴' : '🟡'} Eres ${api.host ? 'rojo' : 'amarillo'}. Toca una columna para soltar ficha`);
    j.cuerpo.innerHTML = `<div class="t2 t2-conecta"><div class="t2-marcador"></div><div class="c4-tablero">${Array.from({ length: C * F }, (_, i) => `<div data-i="${i}"><i></i></div>`).join('')}</div></div>`;
    const celdas = j.cuerpo.querySelectorAll('.c4-tablero > div');
    const pintar = () => {
      celdas.forEach((c, i) => {
        c.className = tab[i] === 1 ? 'r' : tab[i] === 2 ? 'a' : '';
        if (i === ult) c.classList.add('nueva');
        if (linea.includes(i)) c.classList.add('gana');
      });
      const m = j.cuerpo.querySelector('.t2-marcador');
      if (m) m.textContent = gana === 3 ? '🤝 ¡Empate!' : gana ? `${gana === 1 ? '🔴' : '🟡'} ¡Gana ${nombre(gana)}!` : tu === yo ? `${yo === 1 ? '🔴' : '🟡'} ¡Te toca!` : `⏳ Le toca a ${api.otro}`;
      j.cuerpo.querySelector('.c4-tablero').classList.toggle('mio', !gana && tu === yo);
    };
    const comprobar = i => {
      const p = tab[i];
      const x = i % C;
      const y = Math.floor(i / C);
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        const l = [i];
        for (const s of [1, -1]) {
          let cx = x + dx * s;
          let cy = y + dy * s;
          while (cx >= 0 && cx < C && cy >= 0 && cy < F && tab[cy * C + cx] === p) {
            l.push(cy * C + cx);
            cx += dx * s;
            cy += dy * s;
          }
        }
        if (l.length >= 4) return l;
      }
      return null;
    };
    const acabar = () => {
      if (fin || !api.host) return;
      fin = true;
      setTimeout(() => api.terminar(gana === 3 ? '¡Empate! 🤝' : `${gana === 1 ? '🔴' : '🟡'} ¡Gana ${nombre(gana)}!`, gana === 3 ? 0.6 : 0.75), 1400);
    };
    const soltar = (col, p) => {
      if (gana || p !== tu || col < 0 || col >= C) return;
      let fila = -1;
      for (let y = F - 1; y >= 0; y--) if (!tab[y * C + col]) { fila = y; break; }
      if (fila < 0) return;
      const i = fila * C + col;
      tab[i] = p;
      ult = i;
      const l = comprobar(i);
      if (l) { gana = p; linea = l; } else if (tab.every(v => v)) gana = 3;
      else tu = 3 - tu;
      api.sonido[gana && gana !== 3 ? 'premio' : 'pop']();
      api.mandar('st', { tab, tu, gana, linea, ult });
      pintar();
      if (gana) acabar();
    };
    j.cuerpo.querySelector('.c4-tablero').addEventListener('click', e => {
      const c = e.target.closest('[data-i]');
      if (!c || gana || tu !== yo) return;
      const col = +c.dataset.i % C;
      if (api.host) soltar(col, 1);
      else api.mandar('col', { c: col });
    });
    api.escuchar(d => {
      if (d.k === 'col' && api.host && Number.isInteger(d.c)) soltar(d.c, 2);
      if (d.k === 'st' && !api.host && Array.isArray(d.tab) && d.tab.length === C * F) {
        const nuevo = d.ult !== ult;
        tab = d.tab;
        tu = d.tu;
        gana = d.gana;
        linea = d.linea || [];
        ult = d.ult;
        if (nuevo) api.sonido[gana && gana !== 3 ? (gana === yo ? 'premio' : 'error') : 'pop']();
        pintar();
      }
    });
    pintar();
    cronometro(j, SEG, null, () => {
      if (gana || !api.host) return;
      gana = 3;
      api.mandar('st', { tab, tu, gana, linea, ult });
      pintar();
      acabar();
    });
  }
};
export { JUEGOS as PARTIDAS_DUO };
