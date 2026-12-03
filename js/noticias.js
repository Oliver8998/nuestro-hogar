export const OFERTAS = [
  { id: 'planta', pct: 25, icono: '🏢', titulo: 'Oferta de hoy: plantas del edificio al 25 % menos', texto: 'Solo hoy, comprar una planta nueva del edificio os sale un 25 % más barata. Id al ascensor y mirad qué plantas se venden.', ir: 'plantas', boton: '🛗 Ver plantas' },
  { id: 'ampliar', pct: 20, icono: '📐', titulo: 'Oferta de hoy: ampliar plantas un 20 % más barato', texto: 'El constructor está de buenas: hoy ampliar cualquier habitación, salón incluido, cuesta un 20 % menos. Las flechas de ampliar muestran el precio rebajado.', ir: 'plantas', boton: '🛗 Ir al ascensor' },
  { id: 'reforma', pct: 20, icono: '🪵', titulo: 'Oferta de hoy: reformas al 20 % menos', texto: 'Suelos, papel pintado, ventanas, cortinas y luces LED con un 20 % de descuento solo hoy.', ir: 'reforma', boton: '🪵 Ver reformas' },
  { id: 'ruleta', pct: 50, icono: '🎰', titulo: 'Oferta de hoy: el zarpazo del gato a mitad de precio', texto: 'Hoy cada zarpazo pagado con monedas cuesta la mitad. Los tickets y el zarpazo gratis siguen igual.', ir: 'ruleta', boton: '🐾 Al zarpazo' }
];

const TRUCO_DESEOS = ['❤️', 'Si marcáis con el corazón algo del catálogo de Pilar, queda en vuestra lista de deseos: sale un poco más a menudo en el mostrador y, en cuanto aparezca, Pilar os avisa para que lo compréis antes de que se acabe.', 'tienda'];

const TRUCOS = [
  TRUCO_DESEOS,
  ['🛗', 'Tocad el ascensor cuando no haya nadie dentro y podréis cambiar de planta, comprar plantas nuevas o ampliarlas.', 'plantas'],
  ['🚪', 'Las visitas esperan en el ascensor. Tocadlas para que pasen y os cuenten qué quieren. ¡Si tardáis mucho se cansan y se van!'],
  ['🐈', 'El gato llega siendo un bebé y va creciendo día a día hasta hacerse adulto.'],
  ['😼', 'Si tenéis rascador o torre para gatos, el gato se pasará de vez en cuando a afilarse las uñas.'],
  ['🐾', 'Tocad al gato y se quedará mirándoos un ratito. Si está dormido, se despierta.'],
  ['🪳', 'De vez en cuando el gato sale a cazar algún bicho que se cuela en casa. ¡Es su forma de ayudar!'],
  ['😴', 'Los gatos echan siestas largas. Si os da pena, tocadlos y se despiertan.'],
  ['🥊', 'Con dos gatos en casa, a veces se pelean jugando. No os preocupéis: luego se les pasa.'],
  ['🍖', 'Las mascotas tienen hambre, ganas de jugar y energía. Tocadlas para ver cómo están.'],
  ['🎰', 'El zarpazo del gato es gratis una vez al día. Además podéis jugar con tickets o con monedas.', 'ruleta'],
  ['✨', 'Algunos objetos solo salen en el zarpazo: son exclusivos y no se pueden comprar en la tienda.', 'ruleta'],
  ['🎟️', 'Los tickets del zarpazo se ganan con logros, temporadas especiales y algunos regalos.', 'ruleta'],
  ['🏪', 'Pilar cambia lo que hay en el mostrador cada poco. Si veis algo que os gusta, no lo dejéis escapar.', 'tienda'],
  ['📦', 'Todo lo que pedís en la tienda os lo sube el repartidor en el ascensor. Tocad el paquete para guardarlo en la mochila.'],
  ['📦', 'En el ascensor caben 4 paquetes, uno encima de otro. Si tenéis prisa, con gemas 💎 el pedido llega al momento.'],
  ['🪵', 'En Reformas podéis cambiar el suelo, el papel pintado, las cortinas, las ventanas y poner luces LED.', 'reforma'],
  ['🪟', 'Podéis poner más de una ventana. Mantened pulsada una ventana para moverla o cambiarle el tamaño.', 'reforma'],
  ['💡', 'Las bombillas cambian el color de la luz de la casa. ¡Por la noche se nota un montón!', 'reforma'],
  ['🎨', 'Mantened pulsada una pared para pintarla del color que queráis.'],
  ['🖼️', 'Podéis colgar en la pared fotos de vuestra galería o pintar vosotros un cuadro.'],
  ['📸', 'El modo foto deja elegir la luz y que posen las mascotas. ¡Luego le podéis poner filtros y pegatinas!'],
  ['🎞️', 'Cada día se guarda una foto de vuestra casa. Las veréis en «Fotos del día».'],
  ['📔', 'El diario del hogar guarda el antes y el después de vuestra casa. Da gusto ver cuánto ha cambiado.'],
  ['☎️', 'El teléfono de la pared guarda los avisos y los recados. Si tiene un «!», hay algo nuevo.'],
  ['🧵', 'En la tienda, tocad la paleta 🎨 de un mueble y Pilar os lo encarga en el color que queráis. Es exclusivo y llega al día siguiente.'],
  ['🕊️', 'Cuando hay noticias, una paloma os trae el periódico del día y se posa en la ventana. ¡Tocadla para leerlo!'],
  ['📞', 'A veces os llaman por teléfono para pedir un favor. Si lo hacéis, os pagan y os cogen más confianza.'],
  ['⏳', 'Los favores no esperan para siempre. Si pasan días sin hacerlos, la persona se cansa y lo deja estar.'],
  ['🔑', 'En la inmobiliaria podéis comprar pisos cutres, reformarlos y venderlos o alquilarlos.'],
  ['🏠', 'Cada inquilino quiere cosas distintas: una pareja quiere cocina y plantas, y Doña Carmen, un rascador para su gato.'],
  ['🔧', 'Si salta una avería en un piso de alquiler, arregladla pronto para que el inquilino esté contento.'],
  ['💧', 'Si veis un charco, es una gotera. Tocadlo para arreglar la tubería y ganar unas monedas.'],
  ['⚡', 'Si se va la luz, tocad el cuadro eléctrico de la pared para volver a subir los plomos.'],
  ['🧹', 'La casa se ensucia con el uso. Limpiar sube el ambiente acogedor.'],
  ['🤖', 'Robi, el robot aspirador, limpia solo. Si os corre prisa, podéis pagar para que lo haga ya.'],
  ['🕸️', 'Si no limpiáis en mucho tiempo, salen telarañas por las esquinas.'],
  ['🕯️', 'El nivel acogedor sube con plantas, luces, alfombras y una casa limpia.'],
  ['🌱', 'Las plantas hay que regarlas. Con una regadera es más fácil: llenadla en el fregadero, la ducha o cualquier grifo.'],
  ['🚿', 'La regadera se llena en cualquier sitio con agua: fregadero, váter, ducha, bañera…'],
  ['🍳', 'Con cocina podéis preparar recetas con los ingredientes de la despensa.'],
  ['🧺', 'Si tenéis lavadora, de vez en cuando hay que poner una lavadora con la ropa sucia.'],
  ['🎮', 'En «Jugar juntos» hay minijuegos a dúo para jugar a la vez desde los dos móviles.'],
  ['🕹️', 'La máquina arcade guarda los 3 mejores récords. ¿Quién de los dos manda?'],
  ['💬', 'El chat de pareja está en el teléfono. Los mensajes os llegan aunque el otro tenga el juego cerrado.'],
  ['💭', 'Podéis decir cómo estáis hoy con el chip 💭. Al otro le llega un aviso.'],
  ['📝', 'Dejad notas en la nevera para el otro. Las verá al entrar.'],
  ['🎁', 'Podéis mandaros regalos. Llegan envueltos y hay que abrirlos en casa.'],
  ['☕', 'Hacedle un café al otro desde la cafetera. Le llegará un aviso con mucho cariño.'],
  ['🌙', 'Antes de dormir, dad las buenas noches: al otro le llega un aviso.'],
  ['🔥', 'Si entráis los dos el mismo día, sube la racha de pareja y os dan monedas extra.'],
  ['📅', 'Entrar cada día tiene premio: mirad el calendario de la racha al abrir el juego.'],
  ['⏱️', 'Poned la fecha de vuestro próximo encuentro y sale una cuenta atrás en casa.'],
  ['💬', 'Con el tarro de preguntas sale cada día una pregunta distinta para contestar los dos.'],
  ['🏆', 'Los logros dan monedas y tickets. Miradlos en Objetivos.'],
  ['🏡', 'La casa de vuestros sueños tiene 8 sueños por cumplir. Al acabarlos sale un libro de recuerdos.'],
  ['📒', 'Abrid paquetes para conseguir pegatinas y completar el álbum y las colecciones.'],
  ['⭐', 'Todo lo que hacéis da experiencia. Al subir de nivel se desbloquean cosas nuevas.'],
  ['🏘️', 'En Amigos podéis visitar las casas de otras parejas, ver el ranking e ir a fiestas.'],
  ['💼', 'Hay muchos trabajos: pizzero, barista, florista, DJ, taxista, fontanero… Cada uno es un minijuego.'],
  ['🍕', 'En el trabajo de repartidor de pizzas hay que llevar cada pizza a su portal antes de que se enfríe.'],
  ['☕', 'En el trabajo de barista hay que preparar los cafés tal cual los piden.'],
  ['🎧', 'De DJ en una boda hay que tocar al ritmo para que la gente no pare de bailar.'],
  ['📚', 'En la biblioteca hay que colocar los libros devueltos en orden.'],
  ['🧁', 'En la pastelería hay que repetir la decoración de la tarta en el mismo orden.'],
  ['🔧', 'De fontanero hay que girar las tuberías para que el agua llegue al grifo.'],
  ['🌿', 'De jardinero hay que quitar las malas hierbas y los caracoles sin pisar las flores.'],
  ['📸', 'De fotógrafo de naturaleza hay que disparar justo cuando el animal pasa por el centro.'],
  ['🍔', 'En la hamburguesería, cuanto más centrados apiléis los ingredientes, mejor.'],
  ['🛒', 'De cajero del súper hay que devolver el cambio exacto. ¡Cuidado con las prisas!'],
  ['🚕', 'De taxista hay que recoger pasajeros esquivando el tráfico.'],
  ['📦', 'De mozo de almacén hay que clasificar los paquetes de la cinta según su destino.'],
  ['🖌️', 'De pintor de fachadas hay que pintar toda la pared sin manchar las ventanas.'],
  ['💐', 'En la floristería hay que montar los ramos tal y como los encargan.'],
  ['🌳', 'Podéis tener patio, terraza o jardín al lado de la casa principal.'],
  ['🌇', 'La azotea es al aire libre. ¡Ideal para una barbacoa o mirar las estrellas!'],
  ['🏢', 'Cada planta del edificio que compráis es una habitación nueva que podéis usar para lo que queráis.'],
  ['🅿️', 'La planta baja está a pie de calle: garaje, tienda, taller… lo que se os ocurra.'],
  ['📐', 'Las plantas nuevas empiezan pequeñas, pero se pueden ampliar desde el ascensor.', 'plantas'],
  ['🧳', 'Si estáis fuera mucho tiempo, al volver veréis «Mientras no estabais» con lo que ha pasado.'],
  ['🌧️', 'El tiempo de fuera cambia: lluvia, nieve, sol… y la luz de casa cambia con la hora del día.'],
  ['🎄', 'En las temporadas especiales la tienda tiene cosas que solo están esos días.'],
  ['💰', 'Los muebles se pueden vender. Los exclusivos del zarpazo no se pueden volver a comprar en la tienda.'],
  ['🗃️', 'Lo que guardáis va al inventario. Desde ahí lo podéis volver a colocar cuando queráis.'],
  ['🔁', 'Mantened pulsado un mueble para moverlo, girarlo o guardarlo.'],
  ['🎨', 'Muchos muebles tienen varios colores. Elegid el que mejor pegue con vuestra casa.'],
  ['🛁', 'Las mascotas se ensucian. Bañadlas de vez en cuando para que estén contentas.'],
  ['🎾', 'Jugar con las mascotas las pone felices. ¡Y a vosotros también!'],
  ['🧶', 'A los gatos les encanta el rascador: es uno de sus sitios favoritos de la casa.'],
  ['🛏️', 'Una cama para mascotas hace que vuestro gato duerma más a gusto.'],
  ['🔔', 'Activad los avisos en Ajustes para enteraros de paquetes, visitas y mensajes con el juego cerrado.'],
  ['🔤', 'En Ajustes podéis poner el texto más grande si os cuesta leerlo.'],
  ['💾', 'En Ajustes podéis hacer una copia de seguridad de la casa.'],
  ['🎵', 'La música y los efectos tienen volumen por separado en Ajustes.'],
  ['🌍', 'El juego también está en inglés. Se cambia en Ajustes.'],
  ['🔑', 'El casero pasa cada pocos días a cobrar y a mirar el piso: limpio y bonito os hace descuento, hecho un desastre os multa.'],
  ['🧂', 'Mateo, el vecino, siempre viene a por sal. Algún día os la devolverá…'],
  ['👴', 'Don Ramón, el vecino de abajo, sube a ver qué tal os va y a veces os pide favores.'],
  ['🎉', 'Sol, vuestra amiga, se presenta por sorpresa a cotillear la casa.'],
  ['🎁', 'Cuando una visita está contenta con vuestra casa, a veces os trae un regalo o monedas.'],
  ['📬', 'Las cartas llegan al teléfono. Algunas traen ofertas de la tienda o monedas.'],
  ['🎯', 'Las misiones del día dan monedas extra. ¡Echadles un ojo!'],
  ['🪴', 'Las plantas grandes suben mucho el ambiente acogedor.'],
  ['🧩', 'Llenar una habitación con 30 cosas desbloquea un logro.'],
  ['💞', 'Lo que hace uno, el otro lo ve en «Actividad de pareja» al entrar.'],
  ['🌙', 'Por la noche las ventanas de los vecinos se encienden. ¡Mirad la ciudad desde arriba!'],
  ['🎥', 'Pulsad la cámara para ver el piso entero o centrar las plantas que tenéis.'],
  ['🔄', 'Girad la cámara para ver la casa desde otro lado: las paredes de delante se bajan solas.'],
  ['🧽', 'En el duelo de limpieza, uno juega arriba y otro abajo en el mismo móvil.'],
  ['👩‍🍳', 'Cocina en equipo es un minijuego para hacer recetas entre los dos.'],
  ['🃏', 'Parejas, puzzle y cocina rápida son minijuegos para cuando os apetezca un rato tranquilo.'],
  ['🏅', 'El ranking de Amigos compara vuestra casa con la de otras parejas.'],
  ['🪙', 'Las monedas se ganan trabajando, con favores, visitas, logros, el zarpazo y alquilando pisos.'],
  ['📈', 'Un piso bien reformado y amueblado se vende mucho más caro en la inmobiliaria.'],
  ['🐣', 'Las mascotas tienen personalidad: juguetonas, cariñosas, traviesas…'],
  ['😾', 'Un gato travieso usa el rascador mucho más a menudo que uno tranquilo.'],
  ['🫧', 'Cuantas más cosas tengáis limpias y ordenadas, mejor opinión tendrán las visitas.']
];

const BARRIO = [
  ['📰', 'El vecino del cuarto se ha comprado una batería. El edificio entero está encantado (no).'],
  ['📰', 'La panadería de la esquina estrena croissants de chocolate. Dicen que vuelan.'],
  ['📰', 'Pilar dice que esta semana le llegan cosas nuevas al mostrador. Ya veréis.'],
  ['📰', 'Alguien ha dejado un sofá en el portal con un cartel de «Gratis». Nadie se atreve.'],
  ['📰', 'El ascensor del edificio ha pasado la revisión. El técnico dice que es «de los buenos».'],
  ['📰', 'Don Ramón ha vuelto a ganar el campeonato de dominó del barrio. Cuarto año seguido.'],
  ['📰', 'Se busca gato naranja que se escapa a cazar polillas. Si lo veis, no le hagáis caso: siempre vuelve.'],
  ['📰', 'El ayuntamiento pondrá más árboles en la calle. Las palomas lo celebran.'],
  ['📰', 'Mateo, el vecino, sigue sin comprar sal. Fuentes cercanas confirman que no piensa hacerlo.'],
  ['📰', 'Récord en la frutería: hoy han vendido 200 kilos de mandarinas.'],
  ['📰', 'El repartidor del barrio ya ha subido más de mil paquetes este mes. Dice que el ascensor es su mejor amigo.'],
  ['📰', 'Abre un bar de karaoke en la calle de abajo. Se recomiendan tapones.'],
  ['📰', 'Encuesta del barrio: el 87 % prefiere el olor a pan recién hecho al de la gasolina.'],
  ['📰', 'Sol ha montado un club de lectura. De momento solo leen las cartas de los menús.'],
  ['📰', 'Nueva moda en el edificio: plantas colgantes en todos los balcones.'],
  ['📰', 'El cartero dice que vuestro buzón es «el más bonito de la escalera».'],
  ['📰', 'Se ha visto a un taxi esquivar tres atascos seguidos. Los expertos hablan de un taxista legendario.'],
  ['📰', 'La floristería regala una rosa a cada pareja que entre de la mano.'],
  ['📰', 'Huelga de palomas en la azotea: exigen más migas.'],
  ['📰', 'El robot aspirador del tercero se ha quedado atascado debajo de un sofá. Lo rescataron sus dueños.'],
  ['📰', 'Las obras de la calle terminarán «pronto». Nadie sabe qué significa eso.'],
  ['📰', 'Mamá ha preguntado en el grupo de la familia si coméis bien. Contestad algo.'],
  ['📰', 'Un vecino asegura haber visto un gato durmiendo 14 horas seguidas sin despeinarse.'],
  ['📰', 'Pilar ha subido una foto de su gato al grupo del barrio. 40 corazones en 5 minutos.'],
  ['📰', 'La biblioteca del barrio pide que devolváis los libros a tiempo. Y en orden, por favor.'],
  ['📰', 'Una boda en el salón de abajo bailó hasta las 4 gracias a un DJ desconocido.'],
  ['📰', 'Aumentan las ventas de rascadores para gatos. Pilar dice que se los quitan de las manos.'],
  ['📰', 'El hombre del tiempo promete sol, pero lleva paraguas. Sacad vuestras conclusiones.'],
  ['📰', 'Se celebra la semana de la siesta. Vuestro gato ya se había apuntado.'],
  ['📰', 'Dani, vuestro colega, dice que ya mismo os vuelve a visitar. Preparad algo de picar.'],
  ['📰', 'Un perro del parque ha aprendido a dar la pata a cambio de galletas. Negociador nato.'],
  ['📰', 'La pizzería Luigi celebra su aniversario con un 2×1. Los repartidores ya tiemblan.'],
  ['📰', 'Vuelve la moda de los suelos de madera clara. Los decoradores lo aplauden.'],
  ['📰', 'Una pareja del barrio ha llenado su piso de lucecitas LED. Desde la calle parece una feria.'],
  ['📰', 'La fontanería del barrio no da abasto: esta semana van 12 goteras.'],
  ['📰', 'Los vecinos votan: la mejor hora para regar las plantas es por la mañana temprano.'],
  ['📰', 'Encuentran un ticket del zarpazo en el ascensor. Su dueño sigue sin aparecer.'],
  ['📰', 'Se acerca una ola de frío. Buen momento para una manta en el sofá.'],
  ['📰', 'Un estudio revela que los gatos miran fijamente a sus dueños para pedir comida. Sorpresa: ninguna.'],
  ['📰', 'El barrio estrena farolas nuevas. Por la noche la calle se ve preciosa desde arriba.'],
  ['📰', 'Pilar busca a alguien que le ayude a colocar la tienda. Paga en galletas.'],
  ['📰', 'Las inmobiliarias avisan: los pisos reformados del barrio se venden en días.'],
  ['📰', 'Récord de visitas en las casas abiertas del barrio. ¿Habéis ido a cotillear alguna?'],
  ['📰', 'El café de la esquina estrena tazas con forma de gato. Se agotan las de rayas naranjas.'],
  ['📰', 'Gran noticia: el ascensor ya no hace ruido raro en el segundo. Nadie sabe quién lo arregló.']
];

const HORAS = [8, 10, 12.5, 15, 17.5, 20, 22];

function hash(t) {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) {
    h ^= t.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function claveDia(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function numeroDia(d) {
  return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000 + 0.5);
}

export function ofertaDe(d = new Date()) {
  const k = claveDia(d);
  const n = numeroDia(d);
  const anterior = OFERTAS[hash(claveDia(new Date(d.getTime() - 86400000))) % OFERTAS.length];
  let o = OFERTAS[hash(k) % OFERTAS.length];
  if (o === anterior) o = OFERTAS[(OFERTAS.indexOf(o) + 1 + (n % (OFERTAS.length - 1))) % OFERTAS.length];
  return o;
}

export function multOferta(tipo, d = new Date()) {
  const o = ofertaDe(d);
  return o.id === tipo ? 1 - o.pct / 100 : 1;
}

function permutar(lista, semilla) {
  const idx = lista.map((_, i) => i);
  let s = semilla || 1;
  for (let i = idx.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    const j = s % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

const ORDEN_TRUCOS = permutar(TRUCOS, 7919);
const ORDEN_BARRIO = permutar(BARRIO, 104729);

function delDia(d) {
  const n = numeroDia(d);
  const base = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const lista = [];
  const o = ofertaDe(d);
  lista.push({ id: `o-${claveDia(d)}`, t: base + HORAS[0] * 3600000, tipo: 'oferta', icono: o.icono, titulo: o.titulo, texto: o.texto, ir: o.ir, boton: o.boton });
  const ranuras = ['truco', 'barrio', 'truco', 'truco', 'barrio', 'truco'];
  let it = n * 4;
  let ib = n * 2;
  ranuras.forEach((r, k) => {
    const t = base + HORAS[k + 1] * 3600000 + (hash(`${n}-${k}`) % 40) * 60000;
    if (r === 'truco') {
      const [icono, texto, ir] = k === 2 && n % 3 === 0 ? TRUCO_DESEOS : TRUCOS[ORDEN_TRUCOS[it++ % TRUCOS.length]];
      lista.push({ id: `t-${n}-${k}`, t, tipo: 'truco', icono, titulo: '¿Sabíais que…?', texto, ir });
    } else {
      const [icono, texto] = BARRIO[ORDEN_BARRIO[ib++ % BARRIO.length]];
      lista.push({ id: `b-${n}-${k}`, t, tipo: 'barrio', icono, titulo: 'Noticias del barrio', texto });
    }
  });
  return lista;
}

export function noticias(ahora = Date.now(), dias = 5) {
  const out = [];
  for (let i = 0; i < dias; i++) out.push(...delDia(new Date(ahora - i * 86400000)));
  return out.filter(x => x.t <= ahora).sort((a, b) => b.t - a.t);
}

export function siguienteNoticia(ahora = Date.now()) {
  const futuras = [...delDia(new Date(ahora)), ...delDia(new Date(ahora + 86400000))].filter(x => x.t > ahora).sort((a, b) => a.t - b.t);
  return futuras[0] || null;
}

export const TOTAL_TRUCOS = TRUCOS.length;
export const TOTAL_BARRIO = BARRIO.length;
