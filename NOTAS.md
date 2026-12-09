# Nuestro Hogar — notas del proyecto

Documento vivo: aquí se apunta todo lo decidido y lo pendiente para no perder nada entre sesiones.

## Qué es
- Juego cooperativo de Oliver y su novia: un piso cutre en isométrico que se va arreglando y decorando. Sin personajes jugables: se arrastran las cosas.
- Web móvil (PWA): ella tiene iPhone y él Android.
- Online: https://oliver8998.github.io/nuestro-hogar/ (repo Oliver8998/nuestro-hogar). Copia local: `C:\Users\olive\Documents\nuestro-hogar`.
- Regla: a Oliver no se le pasa código. Lo meto yo directamente en el repo y en la carpeta, y hago push.

## Técnica
- Three.js 0.170 por CDN (import map), cámara ortográfica isométrica a 44° con encuadre automático (`camaraIso.encajar`, ver v101).
- Guardado en localStorage con la clave `hogar-estado`. El `sw.js` es network-first: hay que subir la versión de la caché en cada cambio.
- Rejilla de casillas de 0,5 m en una habitación de 6×6 m. Apilado con `soporte` (altura de la superficie) y `apoyo()`.
- Los modelos son listas de `piezas`: `[w,h,d,x,y,z,color,forma?,{rx,ry,rz,transparente,brillo,metal,rugosidad}]`. El orden de las piezas importa para:
  - `colores.grupos`;
  - `encendible.piezas`;
  - el cuerpo del robot (piezas 3..5).
- Pruebas: playwright con `/usr/bin/google-chrome`, swiftshader y los service workers bloqueados. El servidor es `python3 -m http.server 8765`.

## Archivos (js/)
- Datos y modelos:
  - catalogo: muebles, materiales, rarezas y precios;
  - modelos: `construirPiezas`.
- Escena:
  - muebles: el gestor de colocar, arrastrar y apilar;
  - sala: habitación, paredes, ventana y desperfectos (la puerta se quitó en v100);
  - camara.
- Interacción e interfaz:
  - controles: los toques;
  - ui: tienda, inventario, ruleta, misiones y diálogos;
  - tienda3d: Pilar en el mostrador;
  - miniaturas.
- Sistemas del juego:
  - mascotas;
  - personajes: Pilar y Robi;
  - entregas: el dron que deja el paquete en la ventana;
  - suciedad: polvo, telarañas, bichos, barro, caca, robot friegasuelos y Robi;
  - misiones;
  - minijuegos: uno por tipo de suciedad;
  - inventario: objetos con usos;
  - ruleta;
  - sonido.
- main: lo orquesta todo.

## Hecho (resumen)
- Tienda e inventario:
  - Tienda 3D con la dependienta Pilar: lista de dos columnas con pestañas de texto y el objeto girando despacio en el mostrador.
  - Inventario en un panel inferior de 2 filas con barra de scroll. Para colocar algo se arrastra, viendo una vista previa.
  - Los pedidos tardan: los trae un dron que espera en la ventana con el paquete colgando.
- Ruleta con exclusivos, monedas y tickets.
- Mascotas: se adoptan pagando, se les pone nombre, se juega con ellas y tienen sus objetos.
- Suciedad:
  - Hay un minijuego para cada tipo y se usan productos con varios usos.
  - Soluciones periódicas: robot friegasuelos, arenero, jardín, trampa, y Robi, que es un robot de limpieza (decisión explícita de Oliver).
- Misiones diarias, de historia y eventos largos (por ejemplo, la visita de la madre en 10 días).
- Ajustes generales:
  - blancos y brillos rebajados;
  - cámara: ver v101 (44° y encuadre automático);
  - economía más lenta y precios más altos.

## Modelos mejorados con Blender (hecho en gran parte, 23-nov-2026)
Petición de Oliver: "mejora todos los items, muebles, manchas, todo, con Blender, que siga siendo este estilo pero mejor".

Plan:
1. Blender (5.2.1, en el PC de Oliver, por MCP) genera la geometría por script con bmesh:
   - bordes biselados, cojines mullidos, torneados (lathe) para jarrones, macetas y pantallas, hojas, más detalle;
   - todo en metros y con la misma huella y la misma altura de `soporte`.
2. Convenciones del GLB:
   - Un nodo raíz `item_<id>` por objeto.
   - Las mallas `p<i>` sustituyen a la pieza i del catálogo: el color y el material salen del catálogo, así que se siguen pudiendo elegir colores y las luces se siguen encendiendo.
   - Los detalles extra van en mallas `c<hex>_<n>`, con material propio del GLB.
   - Ejes: three (x,y,z) → Blender (x,-z,y). En la exportación se usa +Y arriba.
   - Rotaciones de three en orden XYZ: en mathutils se usa `Euler(...,'ZYX')`.
3. Exportar a `Documents/nuestro-hogar/assets/modelos.glb`, pasarlo al repo y añadirlo a la caché del sw.
4. En JS:
   - Añadir GLTFLoader (`three/addons/`), precargar el GLB y crear `construirItem(info)` en modelos.js. Si falta un modelo, se usan las `piezas` de siempre.
   - `liberar` no debe tirar la geometría compartida.
   - Usarlo en muebles, miniaturas, tienda3d, el robot de suciedad y los modelos de suciedad.
5. Probar con playwright, hacer push y copiarlo a Documents.

## Interfaz
- Los botones (Tienda, Inventario, Misiones, Ruleta, Adoptar y sonido) están en una barra abajo, centrada, porque a la derecha tapaban la casa (petición de Oliver, 23-nov). La barra se oculta cuando el inventario está abierto.

## Plan "todas las ideas" (pedido el 23-nov: "me gustan todas, mete todas")
Fases:
1. ✅ Día y noche con la hora real, clima en la ventana y temporadas.
   - `ambiente.js`. Para probar: `?hora=22&clima=lluvia&temporada=navidad`.
   - Temporadas: Halloween (20 oct – 2 nov), Navidad (10 dic – 6 ene), San Valentín (7–15 feb) y el aniversario. Hay una pestaña "Temporada" en la tienda con objetos exclusivos (`temporada:` en el catálogo, que aún no tienen modelo de Blender).
2. ✅ Botón "Más" (✨) en la barra, que abre la hoja genérica `hoja-gen` / `ui.abrirGen`, con el módulo `mas.js`:
   - Ajustes: nombres, nombre de la casa, aniversario, cumpleaños y sonido. Pilar felicita en las fechas especiales y da un regalo; se guarda en `estado.celebrado`.
   - Cartel de madera con el nombre de la casa y los nombres, en la pared de la ventana.
   - Fotos subidas (`hogar-fotos` en localStorage, reducidas a 640 px) colgadas en 8 huecos de las paredes (`estado.paredFotos`).
   - Foto bonita de la casa con marco, que se puede compartir.
   - Diario con el antes y el después (`hogar-diario`): guarda una foto automática cada 2 días como mínimo.
3. ✅ Minijuegos para ganar monedas (cocina, memory, puzzle con foto), racha diaria, teletrabajo (ordenador) y huerto.
4. ✅ Objetos que se usan: sofá, tele con dibujos, radio con música y piano con teclas.
5. ✅ Mascotas:
   - Personalidad (`PERSONALIDADES`). Crecen: son bebés hasta los 4 días (escala de 0,7 a 1).
   - Trastadas: tiran deco (`datos.tirado` en el mueble) y se levanta con "🙌 Levantar".
   - Accesorios (`acc-*` en MATERIALES) que se ponen desde el menú de la mascota → 🎀 Ropa.
6. ✅ Progresión (`progreso.js`):
   - CASAS: piso cutre, piso reformado, ático, casa con jardín y mansión. Mudarse cuesta monedas y pide un mínimo de acogedor.
   - Habitaciones: `estado.habs[i]` guarda {muebles, suciedad, paredes}; la actual vive en el juego y `estado.habActual` es local. Se cambia con la pastilla de arriba.
   - Al mudarse se completan todos los desperfectos (`sala.completarTodo`).
   - Acogedor de 0 a 100, que da tickets al llegar a 50, 70 y 90.
   - Colecciones (`COLECCIONES`) y 21 logros (`LOGROS`), que dan +30 monedas cada uno.
7. ✅ Pareja con Supabase: sincronizar, notitas en la nevera, regalos, votaciones y misiones de pareja.
   - Proyecto Supabase `nuestro-hogae`, URL https://lekqmspkizhxsceyswzu.supabase.co, con la publishable key en `js/sync.js`. Oliver ya ejecutó el SQL de las tablas `hogares`, `mensajes` y `fotos` (RLS abierta para anon y realtime activado).
   - `sync.js` usa REST + sondeo cada 3 s (sin supabase-js). La casa entera va en `hogares.datos`; gana la última escritura y se usa `version` para el bloqueo optimista.
   - Los muebles llevan `uid` y se aplican por diferencias (`sincronizarMuebles` en main). Solo el móvil "yo=0" (quien creó la casa) genera suciedad.
   - `pareja.js`: notas (`estado.notas`), regalos (`estado.regalos`), votos (`estado.votos`) y misiones de pareja (`estado.parejaDia`). Las fotos van a la tabla `fotos`.
   - Desde el contenedor no se llega a supabase.co: se prueba con un Supabase falso en playwright (`/tmp/prueba/pareja.py`).
   - Juegos y usos: `juegos.js` (cocina, parejas, puzzle; 3 partidas premiadas al día) y `usos.js` (huerto, ordenador/teletrabajo, tele con dibujos, radio con música, piano, sofá con mascotas y notas de la nevera).

## Segunda tanda de ideas (pedida el 23-nov a las 17:32: "mete todo")
Lo de "más mundo" (jardín, terraza, exterior) va SOLO en las casas siguientes al piso y se va ampliando según se avanza.
- P1, pareja:
  - reacciones y presencia en directo (realtime broadcast);
  - cápsula del tiempo;
  - lista de deseos;
  - calendario de planes, con objetos que aparecen en casa;
  - canción vuestra en la radio;
  - "nuestro primer…" (recuerdos) y árbol de recuerdos.
- P2, vida:
  - hora de dormir (manta en el sofá, mascotas a dormir, luces);
  - visitas;
  - averías (gotera y se va la luz) con minijuego;
  - cumpleaños de las mascotas;
  - buzón con cartas.
- P3, cosas que crecen:
  - plantas que hay que regar (mustias o florecen);
  - desgaste y tapizar;
  - acuario vivo (comer y crías).
- P4, economía:
  - mercadillo de fin de semana;
  - pedidos a medida (color libre);
  - reciclar y taller;
  - pase mensual.
- P5, juntos en el mismo móvil:
  - duelo de limpieza y cocina en equipo a pantalla partida;
  - retos de decoración puntuados por el otro.
- P6, más mundo:
  - exteriores: terraza en el ático, jardín en la casa y jardín grande en la mansión, con objetos que se desbloquean;
  - la calle por la ventana;
  - mascotas nuevas: loro, tortuga, cobaya y dragoncito.

### Estado de la segunda tanda: ✅ todo metido (23-nov, por la tarde)
- `pareja.js`:
  - `recordar()` guarda en `estado.recuerdos`;
  - cápsulas (`estado.capsulas`), deseos (`estado.deseos[yo]`) y planes (`estado.planes`; sus objetos salen en `usos.propsPlanes`).
- `sync.js`: `conectarDirecto()` usa supabase-js (realtime broadcast `hogar-CODIGO`) para las reacciones y los toques 💗. Si falla, las reacciones van por la tabla `mensajes`.
- `vida.js`: manta y dormir, visitas (`estado.visita`), averías (`estado.averia`; minijuegos `gotera` y `luz` en juegos.js), cumplemeses de mascotas, buzón (`estado.correo`; el catálogo da un 25% en 3 objetos), loro que habla y dragón con fuego.
- `usos.js`:
  - plantas: regar con `datos.agua` y `datos.racha`; se ponen mustias a los 2 días sin agua y florecen con 3 días seguidos;
  - desgaste: `datos.nuevo` y "Tapizar" por 40;
  - acuario: los peces nadan, "Dar de comer" y crías;
  - "Nuestra canción" en la radio (`pareja.cancion` en Ajustes).
- `economia.js`:
  - mercadillo el sábado y el domingo (para probarlo: `?finde`);
  - pase del mes (`estado.pase`) con corona al completarlo;
  - taller: reciclar (`estado.piezas`), fabricar exclusivos y encargo a medida con un color libre `'#hex'`. `tonosDe` está en muebles.js.
- Más mundo:
  - exteriores Terraza (ático), Jardín (casa) y Jardín grande (mansión). `EXTERIORES` está en progreso.js y `sala.modoExterior` pone valla o barandilla sin paredes;
  - objetos `categoria: 'exterior'` con `nivel`: la pestaña 🌳 de la tienda sale desde el ático y solo se pueden colocar fuera;
  - colecciones nuevas: terraceo, verano y lujo;
  - la vista de la ventana cambia con la casa (`ambiente.vista`): calle con gente y coches (y la furgoneta si hay un pedido), tejados, jardín o colinas;
  - mascotas nuevas: cobaya, tortuga, loro y dragón (`vale-dragon` en la ruleta).
- Minijuegos para dos en el mismo móvil (`JUEGOS_DOS`: duelo y equipo) y retos de decoración (`estado.reto`, que puntúa el otro).
- Modelos de Blender nuevos en `blender/m_exterior.py`.
- Comprobación de sintaxis: `/home/claude/check.sh`. `node --check` no detecta errores en catalogo.js: hay que importarlo.

## Menú principal y cuentas (hecho, commit eee6016)
- `js/inicio.js`: pantalla `#inicio` al abrir. Crear cuenta o iniciar sesión (usuario + contraseña). Con la sesión iniciada: crear casa, unirse con código o "Seguir en vuestra casa".
- Una sola casa por cuenta y máximo 2 personas por casa. Quien se une se queda en esa casa.
- Supabase: tabla `cuentas` (con RLS y sin políticas) y RPCs `registrar_cuenta`, `entrar` y `asignar_hogar` (bcrypt con pgcrypto). Se guarda en `hogar-cuenta`; la contraseña solo está en memoria.
- `js/pareja2.js` (hub 💕 Nosotros): pregunta del día, quiz, mapa de viajes, cuenta atrás, buenas noches 🌙 y metas.

## Tercera tanda (pedida el 23-nov 18:10: "todo menos lo de vosotros dentro del juego") — HECHA
- Más casa (`js/casa2.js`):
  - Reformas (Más → 🪵): suelos (texturas canvas con UV planares en `sala.decorSuelo`), papel pintado (`sala.ponerPapel`, no deja pintar encima), cortinas, marcos y ventanal grande, tiras LED (arcoíris animado) y bombillas de color.
  - Se compra una vez (`estado.decor.compras`) y se pone por habitación en `estado.decor.salas['nivel-hab']`. Suma "Reformas a vuestro gusto" al acogedor (`extras` en `calcularAcogedor`).
  - Cocina (objeto `cocina` o Más → 🍳): `estado.despensa` (el huerto da ingredientes; huevos, harina, queso y leche se compran; setas y moras salen en los paseos), 8 `RECETAS` con un minijuego de punto de cocción → `estado.platos`. Los platos sirven para comer juntos (monedas), para dar a una mascota o para las fiestas.
  - Lavadora: `estado.ropa` sube cada 3 h si hay lavadora (solo yo=0) → Lavar (15 min, vibra) → Tender (minijuego de pinzas).
  - Chimenea (`nivel: 3`): fuego animado, luz que parpadea y chasquidos (`sonido.chasquido`). En invierno da +10 de acogedor si está encendida.
- Mascotas (`js/mascotas2.js`, botón ⭐ Más en el menú de la mascota):
  - trucos (`m.trucos`, 3 entrenos con el minijuego del aro; estado 'truco' en mascotas.js);
  - concursos semanales de belleza y carrera (`estado.concursos`, `estado.trofeos`);
  - paseo (perro y zorro) en canvas;
  - crías (`estado.crias`, nacen en 24 h; los dos padres adultos y contentos, máximo una vez cada 7 días).
- Social (`js/social.js`, Más → 🏘️ Amigos):
  - visitar casas por código en modo solo mirar (`visitando` en main: `guardar` y `aplicarRemoto` se aplazan; `controles.soloMirar`; `sala.modoVisita`);
  - me gusta y notas mediante la tabla `mensajes`, tipo 'visita', a la casa del otro;
  - ranking de amigos con `estado.puntuacion` y `estado.likes`;
  - fiesta: invitados que bailan; puntúan la comida, la música, las luces, lo acogedor y la gente.
- Rejugabilidad:
  - `js/sorpresas.js`: nevada dentro con el minijuego de copos, gatito en la puerta para adoptar y mapa del tesoro escondido en un mueble con pistas. Para probar: `?sorpresa=nieve|gato|tesoro`.
  - Logros nuevos y 14 secretos (`secreto: true`, salen como ??? y dan 80).
  - `js/fotoeditor.js`: filtros (aplicados por píxel para que funcione en iOS), pegatinas que se arrastran y marcos. También se puede guardar en el álbum.
  - `js/lofi.js`: música lofi generativa (mañana, tarde y noche) que se activa en Ajustes; se calla con la radio o en las fiestas.
- `juegos.custom(icono, nombre, montar)` sirve para montar minijuegos desde otros módulos (`j.alTerminar` para limpiar).
- Modelos de Blender en `blender/m_casa3.py`: cocina, lavadora y chimenea (`VERSION_MODELOS = 6`).
- Depuración: `?debug` expone `window.__h`. Tests en `/tmp/prueba/t3.py`, `t4.py` y `t5.py <nieve|gato|tesoro|fiesta|foto|lofi>`.

## Cuadros y pintar (pedido el 23-nov 19:20) — HECHO
- `js/cuadros.js`: los cuadros se cuelgan donde se quiera, en cualquier pared y en cada habitación.
  - Se guardan en `estado.cuadros` = `{id, foto, hab:'nivel-hab', pared, x, y, tam s|m|l|xl, marco madera|blanco|negro|dorado|polaroid|lienzo, k}`.
  - Sustituye a los 8 huecos fijos; `paredFotos` se migra solo.
- Para colgar: `cuadros.colocar(fotoId)` activa `controles.capturaToque`. Se toca una pared visible (no deja tapar la ventana ni la puerta), se eligen tamaño y marco abajo y se pulsa Listo.
- Al tocar un cuadro colgado: mover o cambiar el marco, retocar (si es pintado) o descolgar. En controles van `distCuadro` y `tocarCuadro`.
- Más → 🖼️ Fotos y cuadros:
  - "Fotos de la galería" deja elegir varias (`multiple`); con una sola se pasa directo a colgarla;
  - "Pintar un cuadro" abre `js/pintar.js`: formato y fondo, pincel, borrador, cubo de relleno, 4 grosores, 16 colores + uno libre y deshacer.
- Los cuadros pintados son fotos con `pintura: true` (se sincronizan por la tabla `fotos`).
- Acogedor: cuenta los cuadros de la habitación. Logros nuevos: Artistas y Galería de arte (10 cuadros).

## Trabajo del día (pedido el 23-nov 19:33) — HECHO
- `js/trabajos.js`: 14 minijuegos de trabajo (`TRABAJOS`): pizza, barista, florista, almacén, fachada, cajero, hamburguesa, dj, jardinero, taxi, fotógrafo, pastelero, biblioteca y fontanero.
  - Cada uno tiene `jugar(j, {sonido})` sobre `juegos.custom`; los helpers son `cronometro`, `bucle` y `marcador`.
- Cada día toca uno al azar con semilla por fecha (`delDia`), el mismo en los dos móviles y nunca el mismo que ayer. Para probar uno: `?trabajo=id`.
- 3 turnos al día a paga completa (hasta `pago`, con propina del 25% si es perfecto); después, horas extra al 30%.
- Datos en `estado.trabajos` = `{dia, turnos, mejor{}, hechos[]}`. Hay un chip con los turnos que quedan y un mosaico en Más → 💼.
- Logros: Currantes (5 trabajos distintos); secretos Pluriempleo (los 14) y Empleados del mes (5 turnos perfectos).
- Test: `/tmp/prueba/t7.py hoja,pizza,...`.

## Menú principal bonito (pedido el 23-nov 19:56) — HECHO
- `inicio.js` dibuja con `escenaSvg(nivel)` una escena SVG animada que depende de la hora:
  - de día: sol, nubes y pájaros; al atardecer, el sol se pone; de noche: luna, estrellas que titilan y luciérnagas;
  - casa con humo en la chimenea, ventanas que brillan, gato moviendo la cola, flores, corazones subiendo, valla desde el nivel 3 y torres en la mansión.
- Título con letras que entran y botan.
- En bienvenida, frases que van rotando y el botón grande "¡Empezar!".
- Con la sesión iniciada se ve una tarjeta de la casa (`ctx.resumen()` en main): monedas, racha, acogedor y hasta 3 novedades (regalo diario, trabajo de hoy, mascotas, cartas, pregunta del día y fechas especiales), más el botón "▶ ¡A jugar!" que late.
- El suelo de la escena sube con `.suelo-escena` para que la casa se vea por encima de la tarjeta.

### Escaparate 3D en el menú (pedido el 23-nov 20:03: "menos textos y más visual")
- `js/escaparate.js`: un segundo renderer de three dentro de `#inicio` que va pasando 7 casas decoradas (`SALAS`): salón, dormitorio romántico, cocina, rincón gamer, jardín, mansión y Navidad.
  - Cada sala tiene suelo y papel de casa2, muebles reales (con `GestorMuebles` en un grupo), mascotas, ventana con cortinas y LED, y versión de noche.
  - Entra con rebote, los muebles aparecen uno a uno, la cámara se balancea y cambia sola cada 6,5 s (tocarla no hace nada). Se destruye al cerrar el menú.
- 23-nov 20:13: sin nombre de sala ni puntitos; el fondo es solo cielo (sin colinas, vallas ni árboles). La luz de las salas sigue la hora real (`periodo()` y `LUZ` en escaparate.js): de día luz natural, al atardecer anaranjada y de noche oscuro con lámparas, chimenea y LED encendidos.
- 23-nov 20:20: cielo más elaborado:
  - degradado de 4 colores, sol con halo y rayos que giran, luna con cráteres y halo;
  - nubes esponjosas con sombra y brillo, banco de nubes abajo, globo aerostático (de día y al atardecer), Vía Láctea, estrellas que brillan y estrella fugaz.
  - Se quitaron las burbujas de avisos del menú.
  - La habitación tiene altura fija (52vh, o 44vh con sesión) y todo va centrado, para que no quede hueco hasta los botones.
- El menú tiene ahora menos texto: el título, el nombre de la sala con puntitos, una tarjeta mini (casa, 🪙, 🔥, 🕯️) y avisos en burbujas con icono (`resumen().novedades` = `{i, t}`).

## Día y noche reales (pedido el 23-nov 20:26) — HECHO
- `js/sol.js` calcula el amanecer y el atardecer (fórmula NOAA) según la zona horaria del móvil, con una tabla de ciudades (Madrid, Canarias, Lisboa, Latinoamérica…) y la fecha, así que tiene en cuenta la estación.
- `horaSolar()` estira la hora real para que el amanecer real caiga en el 7 de las tablas de ambiente y el atardecer en el 19,3; `ambiente.horaSol` la usa para luz, cielo y `esNoche`.
  - `ambiente.hora` sigue siendo la hora real: la usan las visitas, dormir y el lofi.
- `periodoSolar()` da día, atardecer o noche para el menú (escaparate y cielo). `?hora=` lo sigue forzando.

## Ideas pendientes (no pedidas aún)
- Sincronizar los dos móviles (Supabase).
- Minijuegos para ganar monedas.
- Mudarse a casas mejores, hasta una mansión.

### Cómo regenerar los modelos
- Los scripts están en `blender/`:
  - `hogar_lib.py`: helpers B (caja biselada), K (cojín), Y (cilindro), S (esfera), L (torno), T (toro), U (tubo) y P (prisma);
  - `m_muebles.py`, `m_resto.py`, `m_materiales.py` y `m_suciedad.py`: un `@modelo('id')` por objeto;
  - `catalogo.json`: los colores de las piezas, generados desde `js/catalogo.js` con node.
- En Blender (MCP): `import construir; construir.construir_todo(); construir.exportar()` escribe `assets/modelos.glb` con compresión Draco.
- Para ver todos los modelos con la luz del juego: `blender/vista.html` (`?viejo` muestra los antiguos y `?ids=a,b` filtra).
- En el juego:
  - `modelos.js` carga el GLB (GLTFLoader + DRACOLoader del CDN) y `construirPiezas(piezas, {id})` usa el modelo nuevo si existe.
  - `modeloSuelto('sucio-x')` sirve para la suciedad, el robot que se mueve (`robot-suelo`) y las cucarachas.
- Al copiar archivos al PC con `device_commit_files`, a veces se copia una versión vieja: hay que comprobarlo y repetir si pasa.

## Idiomas (ES / EN)
- `js/i18n.js` + `js/i18n_en.js` (~1535 frases). No hay claves en el código: el texto español se traduce al vuelo en el DOM (MutationObserver), igual en textos que en placeholder/title/aria-label/alt.
- `idioma()` lee `localStorage['hogar-idioma']`; si no hay, español si el móvil está en español, si no inglés. `ponerIdioma(i)` guarda y recarga.
- Cambiar idioma: píldora ES/EN en el menú principal o botón en Ajustes.
- Reglas de `traducirTexto`: exacta → patrones con `{n}` (un hueco pegado a una letra puede ir vacío, sufijo 'es' → 's') → minúscula → quitar emojis de los lados → partir por ' · ' / ' | ' → partir listas por ', '.
- Para textos nuevos: añadir la frase española exacta (o con `{0}`) a `i18n_en.js`. `[data-no-traducir]` excluye un bloque. Prueba: `/tmp/prueba/t10.py` lista lo que queda en español.

## Nombre
- El juego se llama **Our Place** (igual en los dos idiomas). Descartados: Little Nest (suena a bebés), Hearthly, Snug, Homely, Two Keys, Housewarming.
- Está en `js/inicio.js` (título animado), `index.html` (title y apple-mobile-web-app-title), `manifest.json` y el texto de invitación de `js/pareja.js`.
- Antes de publicarlo en tiendas: revisar bien el nombre (existe un juego de itch.io "Our Place" de 2019, la app educativa "OurPlace" y la marca de cocina Our Place, registrada solo para menaje). Valorar un subtítulo o una palabra inventada.
- "Nuestro Hogar" sigue siendo solo el nombre por defecto de la casa (lo cambia cada pareja en Ajustes).

## Revisión general y mejoras (23-nov 21:00, "adelante" con todo)
- Arreglado: en el menú faltaban `error()` y `ocupado()` (se perdieron con el escaparate), así que Entrar / Crear cuenta / ¡A jugar! fallaban.
- Supabase gratis se pausa tras 7 días sin actividad → `.github/workflows/mantener-vivo.yml` hace una consulta cada 3 días (se puede lanzar a mano en Actions). GitHub desactiva los cron tras 60 días sin commits en el repo: si pasa, reactivarlo en la pestaña Actions.
- Copia de seguridad: Ajustes → 💾 Descargar / 📂 Restaurar (`mas.descargarCopia` / `restaurarCopia`; JSON con `instantanea()`, fotos y diario).
- Menú Más reordenado (`extrasMenu` en main + `mas.abrir`): Buzón, Nosotros (incluye "Notas y regalos" = `pareja.abrir`), Ganar monedas (`abrirGanar`: trabajo + minijuegos), Objetivos (`abrirObjetivos`: pase, logros, colecciones), Casas, Reformas🔒, Cocina🔒, Amigos🔒, Taller🔒, Reto🔒, Fotos (`mas.abrirFotos`: foto, cuadros, diario, fotos del día) y Ajustes. Bloqueos con `bloqueoSi()` según `estado.historia` y el nivel de casa. `abrirHub(titulo, tiles)` sirve para hubs nuevos.
- Guía de inicio `js/guia.js` (5 pasos con flecha 👇 sobre los botones; avanza con `registrar()` y clics; `localStorage['hogar-guia']`, cada móvil la suya; se salta sola si `historia >= 3`).
- Los diálogos de inicio ya no salen con el menú abierto (`enMenu()` dentro de `dialogoAbierto()`).
- Suciedad, trastadas y ropa: las genera el móvil que tiene el turno (`estado.generador = {yo, hasta}`, se renueva cada 60 s, caduca a los 2 min) → si uno juega solo, la casa también se ensucia.
- Sin castigos: la madre ya no quita monedas (deja 30). Al volver tras 3+ días: "¡Os echábamos de menos!" con 60 monedas por día (máx. 300) y 2 tickets.
- Foto del día: `mas.postalDelDia()` una vez al día (`hogar-postal-dia`), polaroid con frase de una mascota; se guardan en `hogar-postales` (máx. 45) → Fotos → Fotos del día.
- Estado de ánimo: chip 💭 (con casa compartida) → 12 estados en `estado.animo[yo]` (duran 20 h). Al otro le sale un aviso.
- Racha de pareja: `estado.vistos[yo]` + `estado.rachaPareja` (sube si entráis los dos el mismo día; da 10 monedas × días, máx. 100). La tarjeta del menú muestra esta racha con casa compartida.
- Tras la mansión: `AMPLIACIONES` (Cine, Biblioteca, Gimnasio, Invernadero, Salón de baile, Torre del observatorio) en Casas → `estado.ampliaciones`; `habsCasa()` da la lista de habitaciones real.
- Notificaciones push:
  - Cliente: `js/avisos.js` (Ajustes → 🔔), `sw.js` con `push` y `notificationclick`. `window.avisarPareja(tipo, texto)` se llama al dejar nota, regalo, buenas noches, reacción 💗 y estado de ánimo.
  - Servidor MONTADO (23-nov 22:05): tablas de `supabase/avisos.sql` creadas y Edge Function `avisar` (código en `supabase/functions/avisar/index.ts`) desplegada desde el panel, con **Verify JWT desactivado**. Las claves VAPID se generaron solas y están en `push_claves`. Probado: clave, suscribir, enviar y quitar responden 200.
  - En iPhone solo funciona con el juego añadido a la pantalla de inicio (iOS 16.4+).
- Tests nuevos: `/tmp/prueba/t11.py` (jugador nuevo), `t12.py` (Más, guía, foto del día, copia, ampliar) y `t13.py <es|en>` (ánimo, racha y llamadas push).

## Mascotas nuevas, refugio, menú y noches (23-nov 22:15)
- Modelos: `js/modeloMascota.js` (`crearModeloMascota(especie, ESPECIES)`, mascotas.js lo reexporta). Ojos con brillo, hocico, nariz, boca, mejillas, bigotes, orejas con interior, patitas, colas de 2 tramos, rayas (gato), parche (perro), mofletes (hámster), dientes (conejo), manchas (cobaya), alas de membrana y pinchos (dragón), caparazón con placas (tortuga), aves con alas en pivote. Parámetros nuevos en `ESPECIES`: redondo, largo, mofletes, bigotes, dientes, pies, rayas, calcetines, hocico ('largo'|'zorro'), parche, manchas, patasCortas, cabezaGrande. Geometrías compartidas (`userData.compartida`).
  - Partes: raiz, cuerpoGrupo, cabeza, patas[], ojos[] (grupos), alas[] (pivotes), orejas[], cola + colaPunta, boca, lengua.
  - Visor: `blender/vista-mascotas.html?ids=gato,perro&lado=1.1&zoom=1` (`/tmp/prueba/vm.py salida.png "query"`).
- Comportamiento (`decidir` en mascotas.js, por pesos y personalidad): paseos de 2–4 paradas (`paseo`/`siguePaseo`), curiosear muebles, saludar a otra mascota, sentado, tumbado, estirarse, bostezo, acicalarse, perseguir la cola, aletear (aves y dragón, con 🔥), saltito (conejo/hámster), mirar alrededor, rascador, caseta, comedero, pelota. `accion(m, estado, dur, extra)` arranca un estado con duración.
  - `animar`: aceleración al andar, cabeza que mira y cabecea, orejas que se mueven, cola según felicidad, lengua del perro al correr/jugar, bostezo con boca, dormir hecho un ovillo, pingüino que se desliza al correr, tortuga que mete la cabeza al dormir.
- Refugio nuevo (`ui.abrirRefugio`): tarjetas de vuestras mascotas con barras ❤️🍖⚡ (al tocar se abre su menú), filtros (Todas / Con pelo / Con plumas / Especiales), tarjetas grandes con fondo del color de la especie y ficha (`ui.fichaEspecie`) con rasgos y botón de adoptar. Clases CSS `adopta-*`.
- Escaparate del menú: mascotas de verdad con `GestorMascotas` (`mas.crear`), que se mueven solas; salas con más muebles y cada sala con luz de noche (lámparas, farolas en el jardín). Cada sala dura 7,5 s. `LUZ.noche` más clara.
- Objeto nuevo `farola` (exterior, encendible, 140 monedas).
- Noches más claras en el juego: tabla `LUZ` de ambiente.js subida y `ambiente.luzNocturna()` añade una luz cálida de techo de 20:00 a 7:00 (no con apagón).
- Arreglo: un estilo `.moneda` del minijuego del cajero se aplicaba al contador de monedas de arriba (lo ponía como círculo dorado). Ahora solo afecta a `.tb-caja` / `.tb-bandeja`.
- Tests: `t14.py <hora> <n>` (mascotas en casa, cuenta estados), `t15.py` (refugio), `t16.py <hora>` (salas del menú).
- Pantalla de carga (23-nov 23:15): `#carga` en index.html (cielo según la hora, título, casita que bota, "Cargando…"/"Loading…") tapa el juego mientras se cargan los módulos y los modelos; main.js la quita con un fundido justo después de `inicio.mostrar()`. Si hay un error al cargar, dice "Algo ha fallado. Recarga la página".
- Menú sin cortes (23-nov 23:20): en `#inicio` lo que se encoge es la casa del medio (`.escaparate` con `flex: 0 1 min(52vh,480px)`, mínimo 70 px); título y panel nunca se cortan (márgenes automáticos y scroll si la pantalla es muy baja, por ejemplo con el teclado abierto). El texto "Crea tu cuenta"/"¡Hola…!" va en blanco con sombra para que se lea sobre el cielo.
- Diálogos largos: `#dialogo` se puede desplazar y la caja se centra cuando cabe (no se corta en pantallas bajas). Test: `/tmp/prueba/t18.py` (menú a 844/667/480 px) y `t19.py` (diálogo).
- Mascotas (24-nov 00:10): las mascotas se quedan como están (modelos de `modeloMascota.js`). Oliver hará los modelos nuevos con **Meshy** (24-nov: aparcado, lo deja para lo último de todo) y luego hay que integrarlos: cargarlos, ajustar tamaño y pivotes, y adaptar las animaciones (cabeza, patas, cola, orejas y alas se mueven por partes en `animar`). Un intento con Blender (cuerpos fusionados con remesh) quedó guardado en `git stash` ("mascotas blender") y sin publicar; en el PC quedaron `blender/m_mascotas.py` y `assets/mascotas.glb`, que el juego no usa.
- Guía de inicio nueva y pantalla más limpia (24-nov 00:30):
  - `js/guia.js` (clave `hogar-guia2`; si alguien terminó la guía vieja, `hogar-guia` ≥ 5, no la vuelve a ver). 9 pasos que te llevan de la mano: abrir la tienda → pestaña Reparar → comprar → cerrar la tienda → tocar el paquete (aro sobre el paquete en 3D con `posPaquete`) → arrastrar desde el inventario → la barra de Reforma → Misiones → Más. Se salta pasos solo si haces la acción por tu cuenta (`SALTOS`).
  - Bocadillo pequeño (máx. 280 px) junto al botón o a lo que hay que tocar, con flechita y aro rosa que late. No se esconde dentro de la tienda ni del inventario, solo con diálogos. Traducción con `traducir()` (respeta las negritas).
  - La visita de la madre no empieza hasta acabar la guía.
  - HUD: fuera el contador de tickets (está en la ruleta) y la píldora de la hora/clima. La barra de Reforma solo sale en el piso cutre mientras quedan arreglos; el 🕯️ acogedor sale después. 🧹 limpieza solo si hay algo sucio. "Mamá en X d" solo los 2 últimos días. Los avisos (cartas, ropa, trabajo, cuenta atrás, estado de ánimo, reto, crías…) ya NO están en el HUD: van en el teléfono fijo de la pared (ver abajo). Visita, avería y sorpresas siguen como píldoras sueltas porque son urgentes.
  - Test: `/tmp/prueba/t20.py` (guía en español) y `t20en.py` (en inglés).

## Teléfono de pared (avisos) — v44
- `js/telefono.js`: clase `Telefono(escena, sala)` con un teléfono retro rojo de disco (placa de madera, auricular colgado, cable rizado). Se cuelga en la primera pared visible según la cámara (orden pared 0 x=-2.45, pared 2 x=-0.8, pared 3 x=-1.7, pared 1 x=1.6; evita grietas y ventana). En exteriores va en un poste de madera con tejadillo en la esquina. Oculto al visitar otra casa.
- `crearExclamacion(tam)` (sprite "!" naranja, depthTest off) se reutiliza en los paquetes de la puerta (`entregas.crearPaquete`). Se quitó la píldora "📦 ¡Paquete en la puerta!"; la cuenta atrás 🚚 sigue.
- main.js: `pintarChipsVida()` deja en el HUD solo los URGENTES; el resto va a `mensajesTelefono`. Cada mensaje tiene firma (`firmaMensaje`: id + texto con números como #; correo y ánimo con texto exacto). Las firmas vistas se guardan en localStorage `hogar-tel-vistos`; si hay alguna sin ver, el teléfono suena (vibra) y sale el "!".
- Tocar el teléfono (vía `distCuadro`/`tocarCuadro` de controles) descuelga el auricular y abre el diálogo "☎️ Teléfono" con filas (título claro + detalle, `TITULOS_TELEFONO`); las nuevas llevan "!". Tocar una fila ejecuta su acción.

## Guía: paso "cerrar inventario" — v45
- Nuevo paso 8/10 en `js/guia.js` (`cerrarInv`, apunta a `#cerrar-inv`) entre "Reforma" y "Misiones"; se salta solo si el inventario ya está cerrado. Clave nueva `hogar-guia3` (migra `hogar-guia2`: valores >=7 se suman 1). `guia` expuesta en `?debug` (`__h.guia`).

## v46
- Barra de abajo: la insignia verde ("¡Gratis!") va centrada encima de su botón y los contadores rosas pegados a la esquina (right:-3px), así no se pisan entre botones vecinos.
- Guía: nuevo paso `cerrarMis` (cerrar la hoja de Misiones con su ✕) antes del paso de Más. Ahora son 11 pasos. Clave `hogar-guia4` (migra guia3 +1 desde 9, guia2 +1 desde 7 y +2 desde 8).

## Tocar vs mantener (v47)
- `js/controles.js`: tocar un mueble = interactuar (`eventos.alInteractuar`); mantener 380 ms (vibra) = seleccionar → arrastrar/minimenú. Si arrastras sin esperar, gira la cámara. Si el mueble ya está seleccionado se puede arrastrar directo, y un toque sobre él también interactúa. Mascotas igual: toque = reacción (`alInteractuarMascota`), mantener = ficha.
- `js/interacciones.js`: `Interacciones` con una reacción (o varias que se van alternando) para cada uno de los 65 objetos del catálogo: animaciones (salto, meneo, temblor, giro, latido, aplastar, balanceo, flotar), sonidos sintetizados, partículas y bocadillos de texto (`ui.bocadillo`). Las lámparas parpadean y cambian, la tele se enciende, la radio pone música, la pelota rueda y viene una mascota a jugar, el comedero llama a una mascota, el piano improvisa una melodía, etc. Un objeto tirado se levanta con un toque. Con algo encima solo hay efectos (sin mover). Mascotas: reacción según especie; dormidas sueltan 💤 y al tercer toque bostezan.
- Pistas la primera vez (3 veces) "Mantén pulsado…" en localStorage `hogar-pista-mantener`.

## Tienda con mostrador (v49)
- `js/mostrador.js`: `mostradorActual({nivelCasa, imprescindibles})` elige 7 objetos (3 muebles, 2 deco, 1 de mascotas/limpieza, 1 exterior si la casa lo permite) + 1 mascota no exclusiva, con semilla = periodo de 2 días locales (`periodoMostrador`), así los dos móviles ven lo mismo. Uno de los 7 va al -30%. `imprescindibles`: si la historia pide cama (paso 5) o robot (paso 8) y no lo tenéis, se mete en el mostrador.
- Pestañas de la tienda: 🏪 Mostrador · 🧰 Reparar · 🧴 Básicos (materiales de limpieza y mascotas: pienso, chuches, accesorios…) · 🎁 Temporada y 🧺 Mercadillo cuando tocan. Alias: abrirTienda('muebles'|'deco'|'exterior') → mostrador, ('limpieza'|'mascotas') → basicos. Las ofertas de cartas salen al final del mostrador (✉️ -25%).
- `js/tienda3d.js`: mostrador 3D con 8 huecos (4 arriba en una tarima y 4 delante, cada uno en su platito); Pilar detrás. El seleccionado sube, gira y tiene un aro dorado y foco. Se puede tocar el objeto en 3D para elegirlo (`alTocarHueco`). En las otras pestañas se ve el plato giratorio de antes. La mascota del mostrador está en un cojín y se mueve.
- Adoptar: la mascota del mostrador se adopta desde la tienda (`alAdoptarMostrador`); queda "¡Adoptado!" hasta el siguiente cambio (`estado.mostradorAdoptado = periodo`). Quitado el botón 🐾 Adoptar de la barra; el refugio ahora es "Vuestras mascotas" (tile en Más), solo con la lista de las vuestras (Mateo, el veterinario).
- `comprobarEvento` ya no salta con una hoja abierta.

## Objetos de pared: teléfono y ventanas (v50)
- `js/paredObjs.js` (`ObjetosPared`): `estado.paredObjs = [{id, tipo:'ventana'|'telefono', hab, pared, x, y, tam?, principal?}]`. Cada habitación tiene por defecto su ventana principal (`v0-<hab>`, pared 0 x=1) y su teléfono (`t-<hab>`, pared 0 x=-2.45). El teléfono ya NO cambia de pared al girar la cámara (`Telefono.fijar`); fuera sigue en el poste.
- Tocar = interactuar (teléfono abre mensajes; ventana: pajaritos/estrellas + bocadillo). Mantener pulsado (380 ms, `eventos.mantenerPared` en controles) = opciones: mover (barra `#colocar-pared`, tocar una pared), tamaño de ventana (Pequeña 0.65, Normal 1, Grande 1.3, Ventanal 1.6), "➕ Poner otra ventana · 🪙 200" y quitar (solo las extra). También hay botón "Añadir otra ventana" en Reformas → Ventana.
- La ventana principal es `sala.ventana` (lleva el cielo de ambiente, la cortina y el desperfecto del cristal); mientras el cristal está roto no se puede tocar/mover. Las extra se construyen aparte con el cielo compartido (`ambiente.textura`) y el color de marco actual. `casa2.aplicar` ya no escala la ventana: guarda `ventanaGrande` (si no hay tam, la principal sale 'l') y llama a `alAplicar` → `paredObjs.pintar()`.
- Choques: puerta, otros objetos de pared y cuadros (`rectangulos`/`choca`); `Cuadros.choca` usa también `paredObjs`. Si la pareja mueve algo, `actualizar` detecta el cambio de firma y repinta.

## Barra de abajo y botón Trabajar (v51)
- Bucle del juego: Trabajar (ganar) → Tienda (gastar) → Inventario/colocar (decorar) → Misiones (rumbo + más monedas). La barra: 🛒 Tienda · 🎒 Inventario · 💼 TRABAJAR (grande, verde, sobresale) · 📋 Misiones · ✨ Más. Iconos en "baldosas" de color suave; contadores pegados al icono.
- `#btn-trabajar` → `abrirTrabajar()` (main.js): tarjeta del trabajo de hoy con 3 turnos (✓), botón "¡A trabajar!" con la paga, "Ver todos los trabajos", y "Más formas de ganar": 🎡 Ruleta diaria (se quitó el botón de la barra) y 🎮 Minijuegos. `abrirGanar` = `abrirTrabajar`; quitada la tile "Ganar monedas" de Más.
- Insignia naranja del botón: turnos con paga entera que quedan, o 🎡 si solo queda la tirada gratis; late si hay algo pendiente (`refrescarTrabajar`, llamado en `ordenarHud`; `ui.tiradaGratis` guarda `ui.ruletaGratis`).
- Guía: el último paso apunta a Trabajar.

## Encargos en vez de minijuegos libres (v53)
- Ya no se pueden jugar minijuegos cuando quieras. `js/encargos.js`: la familia, vecinos y amigos llaman por teléfono pidiendo favores puntuales. Clientes (`CLIENTES`): Mamá, Don Ramón (personaje nuevo 'ramon'), Sol, Vuestros amigos, Pilar. Cada uno tiene confianza 0-100 (`estado.encargos.conf`), que se ve como corazones.
- `TIPOS`: cada encargo tiene cliente, confianza mínima (`min`) para desbloquearse, texto, pago base y qué se juega: receta (cocina de verdad: necesita una cocina en casa + ingredientes de la despensa, con botón "Comprar lo que falta"; usa `casa2.juegoCoccion`), un trabajo (`TRABAJOS` de trabajos.js: jardinero, fontanero, almacén, florista, DJ…) o un juego de juegos.js (puzzle, memory, duelo, equipo).
- Llamadas: cada 2-5 h reales (solo el móvil generador, sin guía ni menú), máx. 2 a la vez, el cliente se elige por confianza (<12 no llama). Duran 24 h (recetas 36 h); si caducan, -8 confianza. "Decirle que no" -3. Resultado: pago = base·(0.35+0.65·nota); confianza += (nota-0.55)·30; si sube, la siguiente llamada llega antes. Con más confianza piden cosas nuevas y mejor pagadas.
- Aparecen como mensajes en el teléfono (chips `enc-…`) y en Trabajar → "📞 Encargos" (agenda con todos los clientes). Si hay una receta pendiente y no tenéis cocina, la cocina entra en el mostrador (`alImprescindibles`).
- Ingredientes de huerto ahora también se compran (tomate 4, lechuga 4, zanahoria 3, patata 3, fresa 6, pimiento 4). Pase del mes: "Ayudad con encargos" (5) en vez de "Jugad minijuegos". Quitada la lista de trabajos por descubrir y el consejo de abajo de Trabajar. `?encargo` fuerza una llamada a los ~20 s.

## Minijuegos propios de los encargos (v55)
- `js/favores.js` → `JUEGOS_FAVOR`: 13 minijuegos nuevos que solo salen en encargos (ninguno repite los trabajos del día): tartaletas (mantener y soltar en la raya), cesped (arrastrar para cortar sin pisar flores), gotas (mover el cubo), buscar (objeto escondido en el trastero), escalera (izquierda/derecha alternando con equilibrio), regar (mantener 6 plantas en la zona verde), cuadros (clavar cuando está recto), parrilla (dar la vuelta y servir sin quemar), globos (inflar hasta la marca sin explotar), hoguera (frotar de lado a lado), cola (dar a cada cliente lo que pide), bici (saltar obstáculos), bandeja (equilibrar). Estilos `.fv-*`.
- `encargos.js`: los tipos usan `favor:` en vez de `trabajo:`; los de juegos.js (puzzle de mamá, duelo de limpieza de Sol, cena en equipo, parejas de Pilar) y la receta se mantienen porque ya no se pueden jugar sueltos.

## Todo llega al teléfono; fuera el buzón (v57)
- Quitada la tile "Buzón" de Más y el aviso del trabajo del día del teléfono (el botón Trabajar ya lleva el contador).
- Cada carta sin leer es un mensaje propio en el teléfono ("Carta de X" + título) que abre la carta directamente (`vida.abrirCarta`). Las ya leídas: botón "📬 Cartas anteriores" en el teléfono (`vida.abrirCorreo`, vuelve al teléfono).
- Lo de la pareja ya no salta solo: notas, regalos y propuestas de compra llegan como mensajes del teléfono (`pareja.chips()`, `verNota`, `abrirRegalo`, `verVoto`). La respuesta a tus propuestas sigue saliendo sola.
- Los chips pueden traer `titulo` (se usa como título de la fila del teléfono).

## Lofi sin petardeo (v57)
- El "vinilo" tenía clics aleatorios metidos en el ruido (~40/s) y la caja y el charles usaban ese mismo ruido con clics → petardeo. Ahora: ruido limpio para la batería, siseo suave sin clics y con fundido en el bucle, y ataques de 4-5 ms en bombo/caja/charles. Medido renderizando 10 s: 300-400 saltos bruscos antes, 0 ahora, mismo volumen.
- Furgoneta (v58): la franja rosa acababa justo en la cara trasera de la caja → parpadeo (z-fighting). Ahora sobresale 1-2 cm (`PIEZAS_FURGONETA[4]` = 1.53 × 0.97, x -0.255).
- Minijuego de hormigas (v59): las hormigas salían casi transparentes porque el canvas dibuja los emojis con la transparencia del último `fillStyle` (el del suelo era rgba .08). Ahora `suelo()`/`pared()` dejan `fillStyle = '#000'`, y las hormigas llevan un halo claro y son algo más grandes (40px).

## Economía más dura: todo ×3 de caro, ganancias ÷2 (v60)
- `js/balance.js`: `MULT_PRECIO = 3`, `MULT_GANANCIA = 0.5`, `caro(n)`, `paga(n)`, `encarecer(lista)`. Para reajustar, cambiar ahí (y los literales listados abajo).
- Precios ×3 aplicados sobre los datos al cargar: CATALOGO, MATERIALES, PRECIO_RAREZA (catalogo.js), suelos/papeles/cortinas/marcos/LEDs/bombillas e ingredientes (casa2.js), ESPECIES (mascotas.js), CASAS (progreso.js), AMPLIACIONES (main.js). Literales: tirada de ruleta 240, Robi exprés 120, tapizar 120, ventana extra 600. Vender un objeto da 1/12 de su precio nuevo (la mitad de lo de antes).
- Ganancias ÷2: `ganar()` aplica `paga()` salvo que se le pase `exacto=true` (encargos ya calculan `e.pago` con `paga`). Con `paga()` en el origen: premios de misiones/historia/eventos (`darPremio` + `textoPremio`), pase, colecciones, cartas, concursos de mascotas, fiestas, visitas. Literales a la mitad (con sus textos): regalo de reforma 100, logros 15/40, racha de pareja 5/día máx. 50, retos 10/estrella, cumpleaños 75, bienvenida 30/día máx. 150, bonus diario 25+5/día, averías 13, cumple de mascota 25, misiones de pareja 20/30, preguntas 10, quiz 8/acierto, reencuentro 25, metas 30, tesoro 50, ruleta 20/60/10. Los textos que muestran pagos (Trabajar, trabajo del día, ordenador) usan `paga()`.

## Minijuegos más difíciles + 6 clásicos nuevos (v62)
- Dificultad global: `TIEMPO = 0.8` y `VELOCIDAD = 1.2` exportados de `js/favores2.js`; los `cronometro`/`bucle` de trabajos.js, favores.js y favores2.js los aplican (20% menos tiempo, todo un 20% más rápido). juegos.js: tubería 10 s, cocina en equipo 48 s, cocina 36 s, puzzle 70 s, parejas con 8 parejas (rejilla 4×4) y nota más estricta.
- `js/favores2.js` → `JUEGOS_FAVOR2` (canvas + cruceta/deslizar): conducir (vista desde arriba, 3 carriles, esquivar coches/conos/baches, charcos frenan; nota por tiempo en llegar, mamá al médico), cruzar (tipo Frogger, Don Ramón al mercado, 3 viajes), pasear (tipo Snake con Toby y la correa, empieza al deslizar), almacen (Sokoban, 4 niveles verificados con BFS, deshacer/reiniciar), cometa (tipo Flappy, 3 vidas, empieza al tocar), diferencias (2 láminas de 5 diferencias). Encargos nuevos en `TIPOS`: medico, pasatiempos (mamá), mercado (Ramón), toby (Sol), cometa (amigos), almacen-pilar (Pilar).
- Trabajo de fontanería rehecho tipo Pipe Mania: tablero 6×8 lleno de piezas giradas (rectas, codos, T y cruces), el agua sale sola tras una cuenta atrás (o con "¡Abrir el agua ya!") y avanza; si llega a un hueco es fuga. Nota = tableros resueltos/3 − fugas.
- Las llamadas de encargos no entran mientras hay un minijuego abierto.

## Objetos de corazón con forma real (v63)
- Nueva forma de pieza `'corazon'` en `construirPiezas` (js/modelos.js): `THREE.Shape` de corazón extruida con bisel (aspecto mullido), normalizada a 1×1×1 y escalada a w×h×d; geometría compartida (`userData.compartida`). Si un objeto tiene alguna pieza `'corazon'` se ignora su versión del GLB (la del GLB eran 3 bultos).
- cojin-corazon, lampara-corazon (base + corazón, `encendible.piezas: [1]`) y puff-corazon (tumbado con `rx: -PI/2`) usan ahora una sola pieza de corazón.

## Objetos de pared se mueven como los muebles + minijuegos de limpiar (v64)
- Teléfono, ventanas y cuadros: mantener pulsado (380 ms) los selecciona (brillo amarillo, rojo si choca) y se arrastran directamente por las paredes visibles, también a otra pared. Si ya está seleccionado, se arrastra sin esperar. Al soltar se guarda. Tocar fuera deselecciona; tocar uno seleccionado interactúa (abre el teléfono, reacción de la ventana, ver el cuadro). Con 2 dedos se cancela y vuelve a su sitio.
- Menú flotante como el de los muebles (`paredObjs.opcionesMenu`): ventana → 📏 tamaño (cicla Pequeña/Normal/Grande/Ventanal si cabe), ➕ Otra 🪙600, 📤 Quitar (solo las extra); teléfono → ☎️ Mensajes; cuadro (`cuadros.opcionesMenu`) → 📏 tamaño, 🖼️ marco, 🖌️ Retocar (pinturas), 📤 Descolgar.
- `comprarVentana` ya no pide tocar una pared: busca un hueco libre (`huecoLibre`) en las paredes visibles, la pone y la deja seleccionada. El modo viejo de colocar (barra `#colocar-pared`/`#colocar-cuadro` con `capturaToque`) solo se usa al colgar un cuadro nuevo desde el álbum.
- controles.js: modo `'pared'` con eventos `paredSeleccionada`, `agarrarPared`, `moverPared`, `soltarPared`, `cancelarPared` (sustituye a `mantenerPared`). main.js: `refrescarMenu`/`colocarMenu` contemplan `paredObjs.sel`; seleccionar mueble o mascota deselecciona lo de la pared.
- minijuegos.js: el suelo pinta primero un fondo oscuro, así las juntas entre tablas ya no dejan restos de fotogramas anteriores. Polvo: muestra 96×96 y termina solo cuando no queda nada (con ✨ de pista en los restos al pasar del 90%). Barro y hormigas: no se completa mientras quede alguna mancha u hormiga viva; las hormigas dejan de salir al llegar a la meta.

## Niveles de experiencia y Obras en vez de mudanzas (v65)
- Decisión de Oliver (24-nov): se quitan las mudanzas. El piso crece con **Obras** (habitaciones y exteriores) que se desbloquean por **nivel de experiencia** y se pagan. Fases siguientes: ampliar el salón por filas (6×6 → 6×9) y **pisos de inversión** (uno a la vez; comprar, reformar y vender o alquilar con inquilinos; los muebles se quedan en el piso).
- `js/experiencia.js`: `estado.xp` (compartido). `xpPara(n) = 150 + 75·(n−1)`, nivel máx. 30. `XP_EVENTO` da XP por cada `registrar(evento)` (trabajar 40, encargo 35, reformar 25, obra 150…); los eventos pequeños tienen tope de 15 al día (`estado.xpHoy`). Gastar monedas da 1 XP por cada 15 (lo detecta `refrescarHud` con `monedasVistas`; `aplicarRemoto` lo resetea para no contar lo de la pareja). Misión reclamada +20, logro +50.
- Subir de nivel: 30·nivel monedas + 1 ticket por nivel y diálogo con lo desbloqueado (espera si hay diálogo, hoja, minijuego, guía o visita; `retener(ms)`). Pastilla `#pill-nivel` (⭐ + barra) cuando no está la de Reforma; abre el panel de nivel con todos los desbloqueos. Migración: `migrar()` calcula XP desde `estado.stats`, logros y el nivel de casa anterior.
- `OBRAS` en progreso.js (nivel, precio): Dormitorio 5/5000, Terraza 8/7000, Cocina 10/8000, Baño 13/10000, Estudio 16/12000, Jardín 20/18000, Sala de juegos 22, Cine 24, Gimnasio 25, Biblioteca 26, Invernadero 27, Salón de baile 28, Observatorio 30. `habsCasa()` = habitaciones de `CASAS[nivel]` (se queda fijo, sin mudanzas) + `ampliaciones` viejas + `estado.obras`. `abrirObras` (Más → Obras) y `hacerObra`: cobra, añade la habitación, te lleva a ella y la llena de suciedad (polvo, telarañas, barro, hormigas); las paredes salen sin pintar. La primera obra pide la reforma terminada.
- Objetos con `nivel` en el catálogo: 2→nivel 8, 3→14, 4→20 (`NIVEL_OBJETO`) y los de exterior además piden tener terraza o jardín (`puedeItem`, que usa el mostrador). Reto de decoración: nivel 6. Cocina (Más): mueble de cocina u obra de cocina. Logros "¡Más espacio!" (primera obra) y "Vida de lujo" (nivel 20).

## Ampliar el salón y pisos de inversión (v66)
- **Ampliar el salón** (obras `ampliar1/2/3`, niveles 4/11/18, 2500/4000/6000): `estado.salonFilas` (0–3) ensancha la habitación 0 en X de 6 a 9 m (`anchoHab(i)`; las demás habitaciones y exteriores siguen 6×6). `aplicarTam()` en main ajusta todo al entrar en cada habitación, al cargar, al visitar (`anchoVisita`) y al sincronizar:
  - sala.js: `redimensionar(ancho)` reconstruye los tramos de las paredes 0 y 1 (`construirTramos`), mueve las paredes 2 y 3, muestra 12–18 tablas y escala la base; `largoPared(i)` y `ancho()`.
  - muebles.js: límites por eje `lx`/`lz` (en casillas) y rejilla rectangular propia (`ajustarTam`). mascotas.js: rejilla `NX×NZ` (`usarRejilla`, `posCelda`, `claveCelda`); suciedad y la fiesta de social.js lo usan. camara.js: `ajustar(ancho, fondo)` agranda la vista y el paneo. paredObjs/cuadros limitan con `largoPared`. Tiras LED y el jardincito de fuera se recolocan.
- **Inmobiliaria** (`js/inmobiliaria.js`, nivel 9 con el piso reformado; Más → 🔑 Inmobiliaria). Solo un piso a la vez en `estado.inversion = {calle, tipo, precio, compra, acogedor, hab:{muebles, suciedad, paredes, sucio?}, inquilino:{id, desde, tarifa}, satisfaccion, averia, proximaAveria, cobrado}`.
  - Ofertas: 3 cada 3 días con semilla (iguales en los dos móviles): "Para tirarlo" 3000–4500 (colchón y cajas de trastos + mucha suciedad), "Hecho polvo" 4500–6000, "Solo necesita pintura" 6000–8000.
  - El piso es la habitación especial `INV = 50` (`estado.habActual`), con sus datos en `estado.inversion.hab` (`habDe`, `enPiso`, `nombreHab`). Se entra desde la pastilla de habitaciones o la ficha. Paredes sin pintar. La clave de habitación `nivel-50` vale para ventanas, cuadros y decoración, y se borra al vender (`limpiarRastro`).
  - Vender: precio × (0,8 + 0,8 × acogedor/100); los muebles se quedan en el piso. Alquilar: 3 candidatos (`INQUILINOS`: estudiante, pareja, señora con gato, teletrabajo, familia) con muebles que quieren; tarifa/h = precio × 0,0016 × (0,5 + acogedor/100) × mult × (×1,4 si tiene todo, −15% por cada cosa que falte). La hucha llena 24 h y se cobra en la ficha (al cobrar, la tarifa se acerca a la actual).
  - Averías (gotera o luz, con los minijuegos de juegos.js) cada 36–60 h. Si pasan 24 h sin arreglar, −40 de satisfacción; a 0 el inquilino se va. Llegan como mensajes del teléfono (`chips()`): llamada de Mateo al desbloquear, avería, hucha llena e inquilino que se ha ido.
  - XP: comprar piso 60, alquilar 20, cobrar 5, vender: beneficio/10 (mínimo 60).

## Salón ampliable también hacia el fondo (v67)
- 6 obras de ampliación en orden (`filas` = paso, `estado.salonFilas` 0–6): 6×7 (nivel 4, 2500), 7×7 (7, 3500), 7×8 (11, 4500), 8×8 (14, 6000), 8×9 (18, 7500), 9×9 (22, 9000). `TAM_SALON` en main da [ancho X, fondo Z] por paso; `tamHab(i)` sustituye a `anchoHab`.
- `sala.redimensionar(ancho, fondo)`: mueve las 4 paredes, reconstruye los tramos de todas y escala las tablas y la base en Z; `sala.fondo()`. Los paquetes y la furgoneta de entregas van en un grupo raíz que se desplaza con la puerta (`entregas.desplazarZ`).

## Mascotas y personajes de Kenney (v68)
- Oliver eligió los packs CC0 de Kenney: **Cube Pets** (mascotas) y **Mini Characters 1** (personajes). Copias en `assets/kenney/mascotas/` y `assets/kenney/personajes/`, cada una con su `Textures/colormap.png`, y las licencias en `assets/kenney/`. Los zips originales están en Descargas del PC.
- Especies ahora (`ESPECIES`, campo `kenney`):
  - conejo (bunny), pato → "Pollito" (chick), cerdito (pig, nueva), gato, koala (nueva), perro, loro;
  - pingüino (épico) y zorro y panda (legendarios; panda nueva, sustituye al dragón; `vale-dragon` ahora da un panda).
  - Fuera: hámster, cobaya, tortuga y dragón. Las mascotas guardadas se convierten con `ESPECIE_ANTIGUA` (hámster→conejo, cobaya→cerdito, tortuga→koala, dragón→panda).
- `modeloMascota.js`: `cargarMascotasKenney` (se espera al arrancar, en main) y `modeloKenney`: clona la escena del GLB a escala 0.27 dentro de `cuerpoGrupo` (la raíz sigue a tam × 1,5 × crecimiento) con `AnimationMixer`. Las piezas sueltas (patas, cola…) quedan vacías y el modelo procedural sigue como respaldo. En `GestorMascotas.animar` el estado elige la animación (`ponerClip`): idle, walk, run, eat, dance, gesture-positive y static (para dormir). La tienda 3D y el gato callejero actualizan su mixer.
- `personajes.js`: lola→female-b (Pilar), mateo→male-d, sol→female-c, mama→female-d, ramon→male-b, amigos→male-f. Se clonan con SkeletonUtils a escala 1.45, con animación idle (`actualizarPersonajes(dt)` en el bucle de main, `animarPersonaje(g, clip)`) y `userData.cabeza` = el hueso `head`. Robi (la limpiadora) es el robot de Kenney (`character-robot`): hace la animación interact-right mientras limpia y emote-yes al irse. Pilar en la tienda: escala 1.35, y 1.18.

## Cosas del mundo con "!" y se tocan directamente (v70)
- Visitas, el gatito callejero y las averías de casa ya no tienen pastilla en el HUD. Llevan un "!" encima (`crearExclamacion`, que se balancea) y se atienden tocándolos: el visitante, el gato, el charco de la gotera o el cuadro eléctrico nuevo de la pared del fondo (`vida.cuadroLuz`, x=2.35 y=1.95, solo mientras no hay luz).
- controles.js: modo `'mundo'` que se mira antes que los paquetes (`eventos.mundo(rayo)` → `vida.tocable(r)` o `sorpresas.tocable(r)`, que devuelven la acción). Los avisos dicen "Tocadle para saludar" o "Tocad el charco / el cuadro eléctrico".
- Zonas táctiles: tocar una pared ya no abre las grietas o la humedad si no se toca encima de ellas (se quitó el atajo al `requisito` en `sala.tocar`). La zona de las grietas pasa de 1,1×1,3 a 0,8×1,0.

## Inventario con nombres (v71)
- Cada casilla del inventario lleva el nombre debajo (`.nombre-ranura`, hasta 2 líneas). Filas de 86 px y bandeja de 160 px de alto.

## Barra de durabilidad y cartel movible (v73)
- Inventario: los objetos con `usos > 1` llevan una barra de durabilidad (`.durabilidad`) en vez del "x/y". Es verde por encima del 60%, amarilla por encima del 30% y roja por debajo, y baja animada (`ui.durPrev` guarda el valor anterior). En esas casillas el nombre se queda en una línea.
- El cartel "Nuestro Hogar" (`mas.cartel`) es ahora un objeto de pared más (`tipo: 'cartel'`, por defecto `c-<hab>` en la pared 0, x=-0,35, y=2,1, medidas 0,95×0,8). Se mantiene pulsado para moverlo, al tocarlo se balancea, y su menú tiene ✏️ Cambiar texto, que abre Ajustes.

## Confianza de los encargos más lenta (v74)
- `terminar`: confianza += round((nota − 0,6) × 12) (antes (nota − 0,55) × 30). Un encargo perfecto da +5 y uno malo hasta −7. Corazones = floor(confianza/20) (antes redondeaba), así que hacen falta unos 4–5 encargos bien hechos por corazón.

## Biblioteca de arrastrar y pulido de minijuegos (v75)
- Biblioteca (trabajos.js): ya no se pulsa. Los libros salen desordenados en un carrito y hay que arrastrarlos (pointer events + fantasma `.bb-arrastrado`) a la estantería de abajo en orden, de menor a mayor. Si sueltas el que no toca, rebota y cuenta como fallo. Las estanterías tienen 6 libros o más, y desde la 3.ª llevan códigos letra+número (se ordenan por letra y luego por número). Dura 55 s y la nota es (colocados − fallos·2)/26.
- DJ: tocar un carril sin nota cuenta como fallo (nota = (aciertos − fallos·0,5)/total). Además lleva chispas al acertar, notas con brillo, anillos en los carriles y 🔥 con la racha.
- CSS de pulido visual: cielo con nubes (globos), techo y tuberías (gotas), noche con hoguera, pastelería (tartaletas), calle con edificios (bici), mesa (bandeja), mostrador (cola), escalera, cocina (hamburguesería) y sombras en los canvas de DJ y fachada.

## Más juegos y eventos de vecinos (v76)
- `js/trabajos2.js`: 6 trabajos nuevos que se suman a `TRABAJOS` (ahora 20; el del día rota entre todos):
  - 🎣 Pescador: mantener pulsado para subir la red y que el pez quede dentro (estilo Stardew). Peces con distinta dificultad (carpa, payaso, globo, tiburón raro).
  - ✉️ Cartero: arrastrar cartas al buzón de su piso. Las ⚡ urgentes dan extra si van en menos de 4 s, la 📰 publicidad va a la papelera. Los buzones cambian cada 6 cartas.
  - 🛟 Socorrista: tocar a los que se hunden 🆘 antes de que se les acabe la burbuja. Los que saludan 👋 son trampa.
  - 🔐 Cerrajero: tocar cuando la ganzúa pasa por la franja verde; cada fallo tira un pin. Más pines y franjas más estrechas en cada cerradura.
  - 🍣 Sushi: arrastrar los platos de la cinta al cliente que los pidió, antes de que se le acabe la paciencia.
  - 🍦 Heladería: mover el cucurucho y coger las bolas en el orden del pedido. Una equivocada lo estropea.
- `JUEGOS_FAVOR3` (también en trabajos2.js): cartas (mayor o menor con Don Ramón), karaoke (tipo Simón), calcetines (emparejar color + dibujo) y toby (pillar al perro cuando asoma; el gato es trampa). También incluye los 6 trabajos para usarlos como favores.
- encargos.js: 10 encargos nuevos: partida y pesca (Ramón), colada y toby-escapa (Sol), karaoke y piscina (amigos), llaves y japonés (mamá), correo y helados (Pilar).
- `js/vecinos.js`: eventos de vecinos. Cada visita lleva un `ev` (elegido con `elegirEvento`) y al tocar al visitante se abre `atenderEvento`:
  - sal: piden un ingrediente; se da de la despensa o se compra.
  - cartas, toby y karaoke: se juega el minijuego y paga según la nota.
  - pelis: preparar algo con 2 ingredientes o pedir pizza.
  - tupper: mamá trae ingredientes.
  - muestras y esquejes: elegir un objeto gratis.
  - ruido: pedir perdón, invitar a café o hacerse el sordo.
  - cita: elegir la ropa que pega con su plan.
  - consejo: pregunta con una respuesta buena.
  - saludo: la visita de siempre.
  - Las respuestas suben o bajan la confianza del encargo de esa persona (`CLIENTE_DE`).
- vida.js: Don Ramón también visita. Las visitas pueden llegar cada 5 h (antes 18 h), de 10 a 22 h, duran 6 min y no repiten visitante seguido. `forzarVisita(quien, ev)` para pruebas (`__h.vida.forzarVisita('ramon','cartas')`) y `terminarVisita()`. main pasa `encargos` al ctx de Vida.

## Escaparate del inicio rehecho (v77)
- `escaparate.js` tiene 8 salas de tamaños distintos (`ancho`/`fondo` en metros): estudio 5×5, salón alargado 8×5, dormitorio 6×6, cocina 7×6, gamer 6×5, jardín 8×6, mansión 8×8 y Navidad 6×6.
- Cada sala tiene su lista de `ventanas` (`['f'|'i', posición, ancho]`, en el fondo o en la pared izquierda). Algunas tienen 2 o 3 ventanas.
- Los muebles están colocados con sentido: sofá mirando a la tele o a la chimenea, sillas alrededor de la mesa, mesitas a los lados de la cama, cosas encima de cómodas y estanterías. Se comprobó que no hay solapes ni piezas fuera de la sala.
- Robi (el robot de Kenney) limpia en el estudio y en la mansión: recorre `robi` (puntos en metros), anda con `walk` y limpia con `interact-right` echando burbujas. En el salón alargado y en la cocina, la aspiradora (`aspiradora: {base, ruta}`) sale de su base, recorre la ruta tragándose las bolas de polvo y vuelve; el polvo reaparece después.
- La cámara ajusta el zoom al tamaño de cada sala, con transición suave.
- Fluidez:
  - La sala siguiente se construye por trozos durante la actual (un generador `pasosConstruir` con unos 5 ms por fotograma) y se precompilan sus shaders con `compileAsync` antes de cambiar.
  - Las luces de las lámparas salen de los muebles y usan un grupo fijo de 8 PointLights. Así el número de luces no cambia y no se recompila todo al aparecer una lámpara.
  - Los muebles aparecen con escala, no con `visible`.
  - La sala vieja se libera poco a poco (`basura`, 2 ms por fotograma). No se liberan las geometrías ni los materiales compartidos de Kenney.
- main.js: mientras se ve el menú de inicio (`enMenu()`), el bucle del juego no renderiza (antes había dos escenas 3D a la vez). Solo sigue la sincronización.
- CSS: quitado `filter: drop-shadow` del canvas, que era carísimo en móvil. Ahora la sombra es un degradado debajo (`.esc-lienzo::before`).
- Medido en pruebas: la mediana de fotograma pasó de 167 a 83 ms y el pico de 350 a 150 ms (en el renderizado por software de las pruebas, que es mucho más lento que un móvil).

## Mascotas: subirse a muebles, volar, caca y pis (v78)
- `mascotas.js`:
  - Cada especie tiene `salto`, la altura máxima a la que sube: gato 0,85, zorro 0,62, koala 0,6, perro 0,55, pollito 0,5 (aletea), panda 0,5, conejo 0,45, cerdito 0,4, pingüino 0. El loro tiene `vuela` y llega a 1,9.
  - `SUBIBLE` da la altura de la superficie de cada mueble (sofá 0,5, cama 0,55, puff, mesita, cómoda, mesa, estantería 1,6, nevera 1,8…). En sofá, cama y sillón huevo no se usa la fila del respaldo. Tampoco las casillas tapadas por objetos encima ni las ocupadas por otra mascota (`superficie`).
  - `subirA` / `subirAlgo`: va al lado, se agacha (`agacharse`) y salta en arco (`saltarA`: estado `saltar` con `m.salto`, y `m.alturaBase` marca la altura). Arriba guarda `m.encima` y solo se sienta, se tumba, mira, se acicala o bosteza. Si está cansada duerme allí (si es sofá, cama o puff). Al rato baja con `bajar`.
  - `ir()` baja primero si la mascota está encima de algo y espera a que acabe un salto. `accion()` también espera al salto.
  - Si quitan o mueven el mueble, la mascota se suelta (`soltar`) y cae.
  - Al aterrizar en el suelo hace un pequeño aplastamiento.
  - El loro (`volarAlgo`) vuela a muebles altos (75%) o da una vuelta y aterriza en otro sitio. Vuela en curva batiendo las alas, y desde arriba a veces vuela a otro mueble.
  - Estados nuevos `caca` y `pis`. En caca se agacha temblando, con la cola arriba y los ojos apretados. En pis el perro y el zorro levantan la pata trasera junto a un mueble (`levantaPata`); los demás se agachan.
  - `m.alAcabar` es un callback que se ejecuta al terminar una acción. `necesidad(m, tipo, alFin, junto)`.
  - Kenney: `modeloMascota` guarda `partes.nodos` (alas, cola, patas, cuerpo con su quaternion de reposo). Tras el mixer se suman giros: las alas aletean, la cola se mueve y se levanta, y la pata se levanta para el pis.
  - Al cargar, si una mascota queda dentro de un mueble, se mueve a una casilla libre.
- `suciedad.js`:
  - Tipo nuevo `pis`: charco amarillo brillante. Se limpia con la fregona (`limpiaTipo`; el minijuego es el del barro), con el robot o con Robi.
  - `necesidad()` sustituye a la caca instantánea:
    - Si tienen arenero, gatos, conejos y koalas van y lo hacen allí, sin ensuciar.
    - Si hay jardín, perros, pollitos, pingüinos y zorros salen a hacerlo fuera.
    - Si no, se hace la animación y aparece la caca o el charco detrás. El perro lo hace junto a una planta o un mueble.
  - Temporizadores: `tCaca` cada 6–12 min y `tPis` cada 5–11 min (las aves no hacen pis). Si la mascota está ocupada se reintenta a los 15 s.
- El escaparate del inicio también usa todo esto: el gato se sube al sofá y el loro vuela.

## Parpadeo de la ventana (v79)
- Era z-fighting: el cielo de la ventana estaba a solo 4 mm de la pared, y la cámara tenía near 0,1 / far 100. Con el búfer de profundidad de 16 bits de muchos móviles no alcanza la precisión.
- camara.js: near 4 y far 44, ajustados a la escena porque la cámara está a 20 del objetivo. La precisión de profundidad es más del doble.
- Capas de la ventana separadas de la pared (`cara` ya está 6 mm por fuera): cielo +1 mm, cristal +12 mm, grietas +16 mm y cartón +24 mm. Se aplicó en sala.js (ventana principal), paredObjs.js (ventanas extra) y ambiente.js (el cielo).

## Jugar juntos, mascotas sociales, plantas que crecen, racha semanal y álbum (v80)
- `duo.js` (Más → 🎮 Jugar juntos): minijuegos a dúo en directo por el canal broadcast de Supabase (`sync.emitir('duo', …)`). La invitación también va por `sync.mandar` y por aviso push.
  - Protocolo: `invita` → `acepta` → `empieza` (con semilla) → `j` (datos de juego) → `fin`, o `sale`. Quien invita es el anfitrión: decide el resultado y cobra las monedas (van al estado compartido). XP `duo` 25.
  - ✏️ Adivina el dibujo: 4 rondas por turnos. Los trazos se envían cada 90 ms. El que adivina elige entre 6 opciones y cada fallo resta 4 s.
  - 🍳 Cocina a dúo: el chef (anfitrión) ve la comanda y «grita» ingredientes. El pinche tiene la despensa, que se baraja en cada plato. El anfitrión lleva el plato y lo reenvía.
  - 🛋️ Subir el sofá: cada uno mantiene pulsado para levantar su punta. Si hay desnivel o se pasa por una viga con el sofá alto, golpe. El anfitrión simula y envía el estado a unos 12 Hz.
- Mascotas (mascotas.js):
  - `perseguir` (una huye y la otra la sigue corriendo), `jugarJuntas` (saltitos y cola mirándose), `acurrucarse` (con poca energía duerme al lado de otra que duerme) y `celos` (si otra está comiendo en el comedero, se enfadan: estado `enfado` con el clip gesture-negative).
  - Suciedad: `m.sucia` sube un 33% al día (y al jugar con la pelota). Se ven manchas de barro en el cuerpo (`pintarManchas`), salen moscas si pasa de 0,7 y pierden felicidad más rápido.
  - Menú 🛁 Bañar (`bano.js`): frotar las manchas con la esponja y aclarar la espuma con la ducha. Después la mascota se sacude (`sacudirse`). XP `banar`.
- Plantas (usos.js):
  - `crece` va de 0,25 (brote) a 1 (adulta): +0,25 por cada día regado y el tamaño va del 50% al 100%. Las plantas antiguas pasan a adultas.
  - Burbuja 💧 encima cuando tienen sed (más de 20 h sin regar).
  - Se mueven con la brisa (más en el exterior). Las mustias se inclinan.
  - La lluvia riega las plantas del exterior. Añadida la maceta grande (olivo).
  - muebles.js respeta `escalaVis` y `balanceo`.
- Racha diaria (`album.js` PREMIOS_RACHA): calendario de 7 días (monedas, ticket, pienso, objeto raro el 7.º). Si se falta un día vuelve al día 1. Cada semana seguida da +10 monedas por día (hasta +30).
- Álbum de pegatinas (Objetivos → 📒): todos los objetos del catálogo y las especies. Se pegan al tenerlos en casa, en el inventario o al adoptar. 6 pestañas y premios por hitos (5, 12, 20… y todo). `album.revisar()` corre en `revisarProgreso`.
- main.js: mientras hay un minijuego abierto (`juegoTapando`), la escena 3D no se renderiza.

## Presentación antes de cada juego (v82)
- `intro.js`: `mostrarIntro()` abre una capa (`#intro-juego`) con el vídeo del juego arriba, el botón «▶ ¡A jugar!» en medio y «¿De qué va?» y «Cómo se juega» debajo. Tiene la casilla «No volver a mostrar» (localStorage `hogar-intro-saltar`). Si se cierra con ✕, el juego no empieza y la llamada devuelve null.
- `conIntro(op, abrir)` envuelve `juegos.custom(icono, nombre, montar, intro)`, `juegos.jugar(id)` (clave `jue:id`) y `minijuegos.jugar(tipo)` (clave `limp:tipo`; la limpieza solo la enseña la primera vez de cada tipo, guardado en `hogar-intro-limpieza`). Los métodos `customYa`, `jugarYa` y `minijuegos.jugarYa` arrancan sin presentación. `window.__sinIntro = true` la desactiva (para pruebas).
- Claves: `trab:id` (trabajos; en «qué» va `t.texto` y además el pago), `fav:id` (favores; el encargo pasa su texto), `jue:*`, `limp:*`, `bano`, `copos`, `tender`, `entrenar`, `carrera`, `paseo`, `cocinar`. Las de casa2, sorpresas y mascotas2 se deducen del nombre en `custom`, o con `juegos.siguienteIntro`.
- `intros.js` (generado): `{ que, como, video }`. El «cómo» sale del primer `j.info()` de cada juego. `video: 'trab-x'` reutiliza el vídeo de un trabajo y `video: false` enseña solo el icono animado.
- Vídeos en `assets/videos/<clave con - en vez de :>.mp4`: 56 clips H.264 de 320×400, unos 6 s, 1,3 MB en total. Se grabaron jugando con un bot (Playwright `record_video` y recorte con ffmpeg; scripts en /tmp/prueba t80.py y cortar.py). El service worker no los intercepta (por las peticiones Range). Sin vídeo (tender, entrenar, carrera, paseo, cocinar) se ve el icono flotando.
- Arreglado: en el cajero salía «Paga con: NaN €» cuando el total pasaba de 50 € (faltaba el billete de 100).

## Optimizaciones sin perder calidad (v83)
- Arranque: `cargarModelos()`, las mascotas Kenney y los personajes se cargan a la vez (`Promise.all`); antes se esperaba primero a `modelos.glb`.
- Service worker: los recursos pesados que no cambian (assets/ menos los vídeos, CDN de jsdelivr con three, fuentes e iconos) se sirven de la caché `hogar-recursos-1` al instante y se actualizan por detrás. Esta caché no se borra al subir de versión. JS, CSS y HTML siguen siendo red-primero. **Si se cambia un asset sin cambiar su URL (`?v=`), hay que subir `RECURSOS` a `hogar-recursos-2`.**
- Luces: `estabilizarLuces()` corre antes de cada render y mantiene fijo el número de PointLights visibles, rellenando con luces apagadas (`userData.relleno`) en escalones de 4 que solo suben. Así añadir, quitar o encender lámparas, o cambiar de habitación, ya no recompila todos los shaders (era el tirón al colocar una lámpara). Comprobado: los programas se quedan en 20 al añadir y quitar lámparas.
- Sync: tras guardar con éxito se emite `cambio` por el canal en directo y la pareja descarga al momento. Con el directo conectado, el sondeo baja de cada 3 s a cada 10 s (menos batería y datos, y los cambios llegan antes).
- usos.js: la limpieza de las burbujas de sed se hace cada 2 s, no en cada fotograma.
- (Ya estaba en v80: no se renderiza la escena 3D con un minijuego abierto. Y en v77: no se renderiza en el menú de inicio.)

## Bienvenida única y lo que hace tu pareja (v84)
- `bienvenida.js`: al entrar sale UNA sola pantalla (`mostrarBienvenida`) con, si toca: fecha especial (con botón a la tienda en temporada), foto del día (`mas.postalHoy()`, botón «Al álbum»), calendario de la racha con el premio de hoy, vuelta tras días fuera, racha de pareja, «Mientras no estabas» y «La casa os necesita» (`pendientesCasa()`: suciedad, hambre, baños, sed, paquetes y avisos de la inmobiliaria). Sustituye a los diálogos encadenados de antes (buenos días, os echábamos de menos, fechas, racha de pareja y postal). La primera vez sigue saliendo solo la bienvenida de Pilar.
- `revisarFechas(true)` y `revisarRachaPareja(true)` devuelven datos sin abrir diálogos. `mas.postalDelDia(true)` (respaldo cada 5 s) guarda la foto sin diálogo.
- Actividad de pareja: `registrar()` anota en `estado.actividad` (`{de, e, t, n}`, últimas 60, agrupa repeticiones en 30 min) los eventos de `ACTIVIDAD` (regar, bañar, comer, cocinar, limpiar, trabajar, favores, obras…). En la bienvenida se ve lo nuevo del otro desde tu última visita (`hogar-actividad-vista` en localStorage). Al llegar un cambio remoto con actividad reciente (menos de 3 min) salen avisos en directo: «💧 Lucía ha regado las plantas».
- El calendario de racha muestra las monedas ya ajustadas con `paga()`.

## Menú ordenado y castigos más suaves (v85)
- Más (`mas.abrir`) agrupado: 💑 Vosotros, 🏠 La casa, 🏘️ El barrio, ⭐ Progreso, ⚙️ Otros. Colecciones van dentro del álbum (pestaña «colecciones», `htmlColecciones`). La ruleta pasa a Objetivos (ya no está en Trabajar ni cuenta en su globo). Fuera los juegos de dos en el mismo móvil (ya están los de dúo en directo).
- Racha diaria: un día de gracia por semana (`racha.perdon` = semana usada). Si faltáis un solo día se mantiene y la bienvenida lo avisa.
- Suciedad: `TOPE_SUCIEDAD = 7`. Sin jugar se generan como mucho 3 cosas nuevas; las mascotas fuera de línea hacen como mucho 1 caca; en juego, tope de 3 cacas y 2 pises.
- Las plantas mustias ya no quitan puntos de «acogedor».
- Vecinos: decir que no a una visita ya no resta corazones; «Hacerse el sordo» con el ruido resta 2 y el evento sale la mitad de veces.
- Dúo: las 3 primeras partidas del día pagan completo, las siguientes el 30 % (`estado.duoHoy`).

## La casa de vuestros sueños, ajustes, guía tardía, minijuegos e inglés (v86)
- `sueno.js` (Objetivos → 🏡, primera casilla): 8 sueños (`METAS`): todas las obras, nivel 30, acogedor 90 (`estado.acogedorMax`), 80 % del álbum, 3 mascotas, 50 recuerdos, 4 vecinos con cariño ≥ 80 (`encargos.datos().conf`) y 100 días jugando (`estado.diasJugados`, sube en cada día nuevo; también `estado.rachaMax`). Cada sueño da `paga(400)` y un recuerdo. `sueno.revisar()` corre en `revisarProgreso` (no en el piso de inversión).
- Al cumplir los 8: escena final (`escenaFinal`) cuando no hay nada abierto: franjas de cine, cámara girando, frases con días, muebles, mascotas y recuerdos, «La casa de vuestros sueños», vuestros nombres y fuegos artificiales. `body.modo-cine` esconde el HUD. Premio: `paga(3000)`, 10 tickets y la **Placa de la casa soñada** (`placa-suenos`, legendaria). `estado.sueno.final` guarda la fecha; se puede volver a ver desde la ficha del sueño.
- Libro de recuerdos (`sueno.libro()`, también en Nosotros → 📖): portada con la casa y vuestros nombres, «Nuestros números», recuerdos de 6 en 6 por meses, fotos (postales y fotos de la pared) y cierre. Se pasa con flechas o deslizando. `estado.inicio` = fecha del primer recuerdo.
- Ajustes: deslizador de música (0 = apagada, `lofi.ponerVolumen`, `hogar-vol-musica`) y de efectos (`sonido.ponerVolumen`, bus propio, `hogar-vol-efectos`), tamaño de texto (Normal / Grande / Muy grande → `body.texto-grande/texto-muy`, `zoom` en hojas, diálogos, presentación y libro; `hogar-texto`) y avisos (Todos / Solo importantes, `hogar-avisos-modo`).
- Avisos: `ui.aviso` ya no pisa uno que lleva menos de 1,3 s: se encolan (máx. 3, sin repetir). `ui.avisoSuave()` se salta en modo «Solo importantes»: actividad de la pareja en directo, caca y pis, nuevo recuerdo, pegatina nueva y la lluvia.
- Guía para quien se une tarde (`mostrarGuiaTarde` en bienvenida.js): si al unirte la casa ya tiene progreso (nivel 3+, 3 recuerdos, 3 días o nivel de casa), al entrar salen 4 tarjetas: lo que ya tenéis, «aquí no hay muñecos: sois vosotros», cómo se avanza y qué hacer juntos. Marca con `hogar-guia-tarde`.
- Minijuegos clásicos: Cocina rápida (los ingredientes vuelan a la sartén, cada plato suma tiempo, ⭐ si sale sin fallos, objetivo 6 platos); Parejas (vistazo de 1,6 s al empezar y racha); Puzzle (2 pistas que colocan una pieza a cambio de 6 s).
- Inglés: ~450 entradas nuevas en `i18n_en.js`. Para buscar lo que falte: script con acorn que saca literales y plantillas (los `${}` pasan a `{n}`), los parte por etiquetas HTML y prueba `traducirTexto` (en /tmp/i18n/faltan.mjs durante la sesión). Lo que queda marcado son nombres propios (Don Ramón → Mr Ramón, etc.).

## Modo foto (v87)
- Más → Fotos → 📸 Modo foto (`mas.modoFoto()`): se esconde todo el HUD (`body.modo-foto`) y queda un marco cuadrado con rejilla de tercios (botón # para quitarla). La cámara se mueve con los gestos de siempre.
- Botón de luz: Ahora / Mañana (9 h) / Atardecer (19:24) / Noche (22:30). Cambia `ambiente.horaFija` y llama a `calcular()`; al salir se restaura.
- 🐾 ¡Posad!: las mascotas despiertas miran a cámara 7 s (`ctx.posar` en main.js, estado `mirar` con `objetivoMirar`).
- Disparo: flash y sonido de obturador. `capturarZona(rect)` recorta justo lo que hay dentro del marco, sin los sprites (avisos «!», burbujas de sed) y lo pasa al editor de siempre (filtros, pegatinas y marcos) → compartir, álbum o diario (`editarYCompartir`).
- Mientras está abierto cuenta como `dialogoAbierto()`, así no saltan visitas ni eventos encima.
- Meshy queda cerrado: se usan los modelos de cubo descargados.

## Las entidades no se atraviesan (v88)
- `choques.js` → `separar(cuerpos, dt, libre)`: cada cuerpo es un círculo en el suelo `{ p, r, peso, fijo, y, mueve, vx, vz }`. Si dos se solapan se empujan poco a poco (más el de menos peso). Si los dos van andando uno contra otro, además se apartan de lado para cruzarse sin atascarse. `libre(x, z)` impide empujar a nadie dentro de un mueble o fuera de la habitación; si un lado no puede moverse, se mueve el otro.
- En casa (`evitarChoques` en main.js, cada fotograma): mascotas en el suelo (`mascotas.cuerposChoque()`, radio 0,16 × tamaño; quedan fuera las que están encima de muebles, saltando, en el baño o de paseo), el robot aspirador (peso 3; fijo mientras limpia), Robi la limpiadora y el vecino de visita (fijos).
- En los pisos de la pantalla de inicio (escaparate.js): mascotas contra Robi y la aspiradora, que siguen su ruta y apartan a las mascotas.

## El piso dentro de un edificio y el dron de reparto (v89)
- `edificio.js` (`Edificio`): el piso ya no flota. Está en la 4ª planta de un edificio:
  - Debajo: el bloque del edificio (`bloque`) con fachada de ventanas y balcones, cornisas por planta y bajos con tiendas y toldos, hasta la calle (`CALLE_Y` = -9,5).
  - Encima: 3 plantas más (`paneles`, uno por pared) que siguen la misma regla que las paredes: se esconden las que dan a la cámara.
  - Alrededor: 2 calles con asfalto, pasos de cebra, bordillos, farolas y árboles (InstancedMesh), 8 coches que circulan (InstancedMesh, color por instancia) y ~45 edificios vecinos de 3 a 12 plantas.
  - Edificios vecinos fusionados en una malla por material, con un atributo `aV` (índice del edificio) y un uniform `uEsc[96]`: si un edificio quedaría delante del piso tapándolo, se «hunde» suavemente en el suelo (`actualizar`). Una sola llamada de dibujo por material.
  - Texturas de fachada hechas en canvas (6 estilos; 12 × 12 m por repetición) con un `emissiveMap` de ventanas encendidas al azar. De noche (`ambiente.nocheK`, de 18:30 a 21 sube poco a poco) se encienden ventanas, escaparates, farolas y faros. Niebla con el color del cielo para la distancia.
  - Se dibuja en dos pasadas (`edificio.renderizar`): primero la ciudad (capa 2, near -40 / far 170) y, tras limpiar profundidad, la casa con la cámara de siempre (near 4 / far 44). Así no se pierde precisión de profundidad en la casa (lo del parpadeo de la ventana). Las fotos (`mas.capturar`) usan la misma función (`ctx.pintar`).
  - Según la casa (`tipoEdificio`): pisos 0-1 en medio del edificio; ático sin plantas encima; casa con jardín, mansión y jardín a pie de calle (el bloque de abajo se esconde y la ciudad sube). Los pisos de inversión, en medio.
  - Zoom mínimo 0,5 para ver más ciudad.
- Reparto en dron (`entregas.js`): sustituye a la furgoneta. Llega volando desde fuera y se queda flotando junto a la pared que da a la cámara (la abierta) con el paquete colgando de un cable. Si giráis la cámara, se recoloca. Al tocar el paquete se suelta y el dron se va. Varios paquetes = varios drones en fila. `entregas.puntoEspera(k)` en main.js decide el sitio.

## Pisos de los vecinos de abajo y gente en la calle (v90)
- Fuera las plantas de encima: el edificio acaba en vuestro piso.
- `pisosVecinos.js` (`PisosVecinos`, dentro de `edificio`): las 2 plantas de debajo son pisos abiertos como el vuestro, con paredes que se esconden del lado de la cámara, ventana y muebles del catálogo (4 decorados: salón, dormitorio con escritorio, comedor, salón con tele). La planta baja sigue con tiendas.
- Cada 7-19 s pasa algo en uno de esos pisos (`empezarEvento`): alguien se asoma al borde y saluda, pasea por casa, dos vecinos charlan, alguien se sienta en el sofá con la tele cambiando de color, riega la planta, un gato o un perro da una vuelta y se asoma; de noche, fiesta con luces de colores y gente saltando, o se enciende/apaga la luz del piso. Los puntos se eligen en la mitad que da a la cámara para que se vea. Pasos: `aparecer / ir / anim / mirar / mover / espera / desaparecer`.
- De noche los pisos de abajo tienen luz cálida (emisivo de paredes y suelo); uno de cada cuatro, a oscuras.
- Peatones (`edificio.peatones`): 5 vecinos que van andando por las aceras.

## Pisos de abajo cerrados, se ven por la ventana (v91)
- Los 2 pisos de debajo ya no están abiertos: tienen fachada completa (`pisosVecinos.construir`) con huecos de ventana de verdad (cajas alrededor de cada hueco), marco, cristal casi transparente, alféizar, cortinas por dentro y, por fuera, macetas con flores o balcón con barandilla (en los balcones el hueco llega al suelo y sirve de puerta). Por dentro las paredes llevan papel pintado (`ShapeGeometry` con agujeros donde van las ventanas).
- Los eventos se hacen en una ventana que da a la cámara (`ventanas[]` con `dentro`, `alfeizar`, `fuera`): alguien se asoma y saluda, sale al balcón, pasa por delante, dos vecinos charlan junto a la ventana, riega las macetas, un gato se sienta en el alféizar; de noche, la luz azulada de la tele parpadeando, fiesta con colores o luces que se encienden/apagan.
- Edificios vecinos: ya no hay ninguno pegado al vuestro (calle de 3 m alrededor) y se hunden también si tapan los pisos de abajo, no solo el vuestro. Casa con jardín y mansión, a pie de calle.

## Más vida: ventanas variadas, calle con tráfico y más vecinos (v92)
- Fachada de los pisos de abajo (`pisosVecinos.js`): cada lado tiene de 1 a 3 ventanas de tipos al azar (con semilla, siempre iguales para el mismo tamaño de piso): normal, francesa con barandilla (casi hasta el suelo), ancha, pequeña de baño (con travesaño) y balcón con puerta. Encima de cada ventana va una moldura. Por fuera: macetas con flores de colores, aparatos de aire acondicionado, balcones con toldo de rayas, maceta grande, silla y cuerda de tender con ropa. Bajantes en dos esquinas. Persianas por dentro, cada una a su altura. Todo lo fijo se fusiona en una malla por material (pocas llamadas de dibujo); persianas y ropa van sueltas porque se animan.
- Eventos nuevos (paso `accion` con función propia): sacudir la alfombra por la ventana, tender o recoger la ropa en el balcón, subir o bajar la persiana, una paloma que se posa en el alféizar o la barandilla y se va volando, un dron que trae un paquete a un vecino y este lo recoge, alguien haciendo ejercicio y alguien hablando por teléfono paseando junto a la ventana. Siguen los de antes.
- `calle.js` (`Calle`): 12 vehículos circulando (coches, un taxi con su luz, furgonetas y un autobús rojo) que paran en rojo en el cruce; semáforos de verdad (ciclo de 16 s), unos 15 coches aparcados, bancos, papeleras, contenedores verde/amarillo/azul, parada de autobús con marquesina y gente esperando, 10 peatones (algunos con perro o gato) y una bandada de pájaros dando vueltas por encima de la ciudad.

## Repaso de la calle y de las luces (v93)
- Tráfico: cada vehículo frena si tiene otro delante en su carril (hueco según su largo), para en rojo antes de la línea de detención (nuevas líneas blancas antes de los pasos de cebra) y el autobús para 4,5 s en su parada. Circulan por la derecha (comprobado: +x en z>zC, +z en x<xC).
- Peatones (14, dos corriendo): caminan por el centro de la acera (`LP` = calle/2 + 2,15), lejos de farolas, árboles y bancos; los pasos de cebra están justo en su línea y esperan con el semáforo en rojo para ellos. No cruzan las calles lejanas sin semáforo (ruta acotada). Las mascotas que llevan van animadas (`mascotaSuelta`, que también usan los pisos de abajo; antes daba error porque `crearModeloMascota` devuelve las partes, no el objeto).
- Farolas y árboles ya no salen en mitad de otra calle ni en los pasos de cebra; los coches aparcados dejan libres contenedores, parada y cruces.
- Detalles nuevos: terraza del «Café Pilar» con mesas, sillas, sombrillas y vecinos sentados, toldo verde y cartel; portal con puerta, número y escalón; cartel de «Panadería»; quiosco; aparcabicis; bolardos en las esquinas; boca de riego; buzón; tapas de alcantarilla; jardineras. Edificios de la ciudad con toldos en los bajos, casetas en la azotea, antenas y placas solares.
- Barandillas: la gente del balcón se queda dentro de la barandilla (`fuera` a 0,7 de `dentro`) y en las ventanas francesas se queda detrás de los barrotes.
- Luces: al atardecer (desde las 18 h, sube del 35 % al 100 % a las 20 h) se encienden casi todas las ventanas (90 %) de los edificios y los pisos de abajo (93 %). Arreglado que las ventanas de la ciudad no se encendían nunca (los materiales clonados no recibían la intensidad).
- Muebles de los pisos de abajo fusionados por material para dibujar menos.

## Repaso de detalles de la calle (v94)
- Bicis rehechas (`bici()` en calle.js): ruedas con eje, cuadro de tubos que van de buje a sillín y manillar sin atravesar las ruedas, en su aparcabicis de acero y sin chocar con nada.
- Gente sentada: la pose `sit` de los personajes se sienta en el suelo, así que se suben 0,4 para que queden en la silla o el banco (terraza, banco y parada).
- Árboles más altos (tronco 2,4) para que la copa no atraviese las cabezas; peatones en dos sentidos separados (cada uno por su derecha, a 1,9 y 2,5 m del bordillo) y frenan si alcanzan a alguien; marquesina, boca de riego, jardineras y bolardos recolocados para no estar en su camino ni dentro de edificios vecinos; carteles del café y la panadería por delante de la cornisa.
- Sucesos en la calle cada 30-75 s (`calle.especial`): coche de policía a toda velocidad con luces azul/roja, ambulancia con luces, persecución (dos personas corriendo por la acera), un perro persiguiendo a un gato y un globo que se le escapa a alguien en la terraza y sube al cielo.

## Ventana con vista real, peatones sin pegarse y siempre 2 paredes (v95)
- Ventanas del piso: el «cielo» pintado se cambia por una máscara (`MASCARA_VENTANA` en ambiente.js: `colorWrite: false`, `renderOrder: -10`). Se dibuja antes que la pared y escribe solo profundidad, así la pared no se pinta en ese hueco y se ve lo que la pasada de la ciudad dejó detrás: la calle, coches, gente y edificios de verdad. Cristal más transparente (0,16). Vale para la ventana principal y las extra (paredObjs.js).
- Cámara: al soltar, el giro se asienta en la diagonal más cercana (45° + k·90°), así siempre se ven dos paredes. En sala.js siempre se muestran exactamente las dos paredes del fondo (con un poco de histéresis). `camara.libre = true` desactiva el ajuste (escena final del sueño).
- Peatones: cada uno guarda `s` (avance) y `off` (distancia al bordillo, entre 1,5 y 2,6). Si alcanza a alguien más lento en su sentido, se aparta a un lado para adelantar si hay hueco (si no, frena); con alguien de frente se separan; vuelven a su carril (por su derecha) cuando no hay nadie. Salen repartidos por tramos para no empezar en fila. De vez en cuando se paran 2-5 s (a veces mirando un escaparate). Los perros van a su lado.
- Persecución y perro-gato ahora son peatones temporales (`temporal: true`): corren adelantando a la gente sin atravesarla y no esperan al semáforo. Medido: 0 solapes entre peatones en 25 s sin persecución.

## Efecto maqueta: el piso, protagonista (v96)
- Idea sacada de juegos isométricos acogedores (tilt-shift/desenfoque de lo lejano, fondo tranquilo): la ciudad se dibuja a media resolución en un `WebGLRenderTarget` (HalfFloat) y se pinta en pantalla con un shader (`edificio.cuadro()`) que la desenfoca (disco de 13 muestras, más fuerte hacia arriba/abajo y los lados), le quita un 22 % de saturación y le da un velo del color del cielo. Luego se limpia profundidad y se dibuja la casa nítida como siempre. Tono y espacio de color se aplican en ese shader (`tonemapping_fragment` / `colorspace_fragment`, alfa premultiplicado para que se vea el cielo CSS).
- Vuestro edificio (bloque de abajo y pisos de los vecinos) pasa a la capa 0: se dibuja nítido con la casa. La calle, los coches y los demás edificios siguen en la capa 2 (desenfocados).
- Los edificios cercanos que quedan detrás del piso se bajan (hasta un 30 % de su altura) para que su silueta no pase de un poco por encima del piso.
- Cámara: zoom inicial 1,2 (`ZOOM_INICIAL`), el piso llena más la pantalla; alejando se ve la ciudad.
- Con la cámara cerca (zoom > 1,15) coches y peatones van al 75 % de velocidad (`calle.calma`).
- Ajustes → 🔍 Efecto maqueta (Sí/No, `hogar-maqueta`). Con «No» vuelve el dibujo directo sin desenfoque ni bajar edificios.

## Maqueta más suave y centrada en la habitación (v97)
- El foco ya no es una franja fija: cada fotograma se proyectan las 8 esquinas de la habitación y se pasa su rectángulo en pantalla al shader (`foco`). Dentro y justo alrededor, nítido; el desenfoque crece con la distancia a ese rectángulo (radio 0,35 → 2,25 texeles a media resolución, antes hasta 4,2) y el apagado/velo también (antes era fijo).
- El edificio (pisos de abajo y bajos) vuelve a la pasada de la ciudad (capa 2): se ve casi nítido pegado a la habitación y se va difuminando hacia abajo, para que el protagonista sea la habitación y no el bloque.

## Menos desenfoque, luz de la maqueta y pájaros por delante (v98)
- Desenfoque máximo bajado otra vez (radio 0,25 → 1,5 texeles).
- Luz que destaca la habitación (solo con el efecto maqueta): `luzCalida` (PointLight cálida en el centro de la habitación: 2,2 de día, hasta 7,2 de noche), viñeta CSS `#vineta` (esquinas más oscuras, más de noche, `--vk`) y de noche un halo cálido aditivo (`edificio.halo`, sprite en la pasada de la ciudad, opacidad hasta 0,42) que hace que el piso «brille» sobre la ciudad. Se recalcula en `ambiente.alCalcular` y al cambiar la opción en Ajustes.
- Pájaros: van en su propia capa (4) y se dibujan al final, sin prueba de profundidad, así que siempre pasan por delante de la habitación en vez de meterse por debajo.

## Luz de la maqueta más suave y siluetas en las ventanas (v99)
- Luz de la maqueta muy rebajada: `luzCalida` 0,6 de día y hasta 2,0 de noche; viñeta 0,12-0,2; halo nocturno hasta 0,14.
- Siluetas en ventanas encendidas (`edificio.siluetas` / `nuevaSilueta`): de noche (`noche > 0.35`) van apareciendo hasta 7 a la vez en los edificios de la ciudad, en la cara que mira a la cámara y solo en ventanas que de verdad están encendidas en su textura (`fachada()` ahora devuelve la tabla `encendidas` de cada estilo y cada edificio guarda su `estilo`; la posición de cada ventana se calcula con la misma cuenta que las UV: celdas de 3 m, ventana centrada, de 0,84 a 2,39 m sobre el suelo de la planta). Tipos: persona quieta, persona con el brazo levantado (a veces dando saltitos), un gato y otra persona; algunas cruzan despacio la ventana. Aparecen y desaparecen con fundido; al estar en la pasada de la ciudad se ven suaves con el efecto maqueta.

## Dron fijo en la ventana y sin puerta en la habitación (v100)
- El dron de los pedidos espera siempre delante de la ventana principal (pared 0), fijo aunque se gire la cámara (`entregas.puntoEspera` usa la posición/normal de `sala.ventana`; varios drones se reparten a los lados). Si el cristal está roto se pone en el lado del cristal.
- Cuando esa pared está al fondo, los drones se pintan en la capa 2 (la de la ciudad) para verse a través del hueco de la ventana; si la pared está oculta, capa 0 (`entregas.ponerCapa`, el raycast activa la capa).
- Quitada la puerta de la habitación (pared 1 entera). Textos de "llega a la puerta" → "a la ventana"; pared 1 se llama "de enfrente".

## Cámara que encuadra el piso (v101)
- Cámara más alta: 44° (antes 32°), el suelo se ve más grande en vertical.
- Encuadre automático (`camaraIso.encajar`): calcula el zoom para que la habitación (con paredes y forjado) quepa justa de lado a lado y en el hueco libre entre el HUD de arriba y la barra de abajo (`ponerMargenes`, medido desde main cada 0,5 s y al redimensionar). El frustum se desplaza para centrar el piso en ese hueco. `zoomFit` sustituye a ZOOM_INICIAL; zoom mínimo 0,5×fit y máximo 3,2×fit.
- Ampliado (`ampliada()`: zoom > 1,25×fit) un dedo arrastra la vista en vez de girar. Doble toque en hueco: si está normal acerca 2× a ese punto (`acercarA`); si está ampliado vuelve a la vista general.
- Dron más pequeño (escala 1,1) y recolocado para que con el nuevo ángulo quepa dentro del marco de la ventana.

## Cruces limpios, gaviotas y sin corazón (v102)
- Cruces: las dos calzadas se solapaban en el cruce (parpadeo y líneas de una calle pintadas encima de la otra). Ahora cada cruce lleva un parche de asfalto sin líneas (`matCruce`, `asfalto(false)`) por encima.
- Pájaros rehechos (`calle.moverPajaros`): gaviotas low-poly (cuerpo, cabeza, pico, cola, alas en dos tramos que se doblan), bandadas en V de 5-9 que cruzan la escena en una dirección al azar cada 12-37 s, alternan aleteo y planeo. Su pasada (capa 4) limpia la profundidad y enciende las luces en la capa 4, así se iluminan y se tapan bien entre ellas.
- Quitado el botón 💗 de reacciones de arriba a la derecha (y su menú). Las reacciones que llegan de la pareja se siguen mostrando.

## Repaso general (v103)
- Dron: mientras la ventana está rota (cartón) el dron espera por encima de la pared y en la capa normal, para que se vea bien (en la guía casi no se veía tras el cartón). Con la ventana arreglada vuelve a verse a través del cristal.
- Cámara: con el inventario abierto el panel cuenta como margen de abajo y el piso entero cabe encima.
- Trabajo del día: la presentación decía "Hasta 120 monedas" (pago sin aplicar `paga()`) y la propina igual; ahora muestran lo que de verdad se cobra. La variable local `paga` se llama `cobro` para no tapar la función.
- Obras durante la reforma: ya no habla de "nivel 4" (el nivel aún no se ve); dice "Primero terminad la reforma del piso".
- Mascotas sin adoptar: el texto mandaba a mirar "abajo" (vacío); ahora manda al mostrador de Pilar y el texto ya no se corta.
- "Nuestras metas 0/0 cumplidas" → "Apuntad lo que queréis conseguir" si no hay metas.
- Ruleta: el botón ponía "Tirar" (en inglés salía "Throw away"); ahora "¡A girar!".
- i18n: un texto con emoji delante y "?" al final ya encuentra su traducción.
- Pruebas hechas: guía completa hasta coger el paquete, todas las pantallas de Más/Tienda/Trabajar/Misiones/Inventario, búsqueda de español sin traducir en inglés, 20 trabajos arrancados con toques al azar y 80 s de juego con mascotas, noche y pedidos: sin errores de JS.

## Piso inicial pequeño y "Nosotros" pasa a objetos (v104)
- Salón: `TAM_SALON` = 4×4, 5×4, 5×5, 6×6, 7×7, 8×8, 9×9 (antes empezaba en 6×6). Con la cámara de encuadre automático el piso pequeño se ve mucho más cerca. Obras de ampliar renombradas y abaratadas al principio (5×4 nivel 2 · 1200; 5×5 nivel 4 · 2200; 6×6 nivel 7 · 3500; 7×7 nivel 11; 8×8 nivel 16; 9×9 nivel 22).
- Partidas viejas: `estado.tamV` (2 = medidas nuevas). Si una partida (o lo que llega de la pareja) no lo tiene, `migrarTam` pasa `salonFilas` a la fila nueva con el mismo tamaño o mayor (6×6→6×6, 7×6→7×7…), así nadie pierde espacio.
- Posiciones pensadas para 6×6 ahora se adaptan: `js/medidas.js` (`ponerMedidas`, `enSala`) para el gato de la puerta, Robi, visitas, gotera y decoraciones de planes; desperfectos (tabla, mancha, cucarachas, grietas, humedad), teléfono (-1,55) y cartel (-1, 2,15) recolocados para 4×4. Mobiliario inicial: colchón (-4,-4) y cajas en (2..3, -3..-2).
- Quitado el apartado "Nosotros" de Más. Todo se hace con objetos que se compran en la nueva pestaña **💕 Pareja** de la tienda (los objetos `pareja: true` salen siempre ahí y ya no en el mostrador que rota) y se tocan en casa (`usos.opciones`):
  - Ordenador portátil + Impresora → ✉️ Carta (`pareja.escribirCarta`: carta larga, llega como mensaje "Carta de X", papel de rayas). Si falta uno de los dos, avisa.
  - Caballete de pintar → 🎨 Pintar (`mas.pintarNuevo`).
  - Calendario de mesa → ⏳ Cuenta atrás y 📅 Planes.
  - Tarro de preguntas → 💬 Pregunta del día (con ❗ si toca; si el tarro está en casa también llega al teléfono) y 🎯 Quiz.
  - Tablón de corcho → 📌 Metas y ❤️ Deseos.
  - Cofre del tiempo → 💌 Cápsula del tiempo.
  - Árbol de recuerdos → 📜 Recuerdos y 📖 Libro; Mapa del mundo → ✈️ Viajes; Nevera → 📝 Notas (como antes).
  - Cada objeto lleva en la tienda un chip 💡 con para qué sirve (`uso`).
- El código de la casa y las misiones de pareja están en Ajustes → "💑 Casa compartida".

## Trabajos a elegir, luz de noche, historial de monedas e inicio en la ciudad (v105)
- Trabajar: 3 ofertas distintas cada día (`trabajos.ofertasDia()`, la primera es `delDia()`; mismas en los dos móviles). Cada turno se elige cuál; tarjetas con icono, texto, vuestro mejor % o "Nuevo para vosotros" y la paga.
- Luz del piso de noche: `luzTecho` (PointLight cálida, sin bombilla ni modelo) en el centro a 2,35 m; intensidad `nocheK × 3,2`, alcance según el tamaño del salón; apagada en exteriores.
- Monedas: tocar la pastilla 🪙 abre "Vuestras monedas" (ganado y gastado de la semana y lista por días). `refrescarHud` anota cada cambio de monedas en `estado.movs` (8 días, máx. 80; agrupa seguidos iguales). El motivo sale de `pista(icono, texto)` justo antes (tienda, adopción, ruleta, Robi exprés, obras) o del icono de `ganar()` (`TEXTO_EMOJI`); `ganar` acepta un 5.º parámetro de texto (los trabajos ponen "Trabajo: X"). Lo que llega de la pareja no se anota en tu móvil (se sincroniza su lista).
- Pantalla de inicio: el piso del escaparate está encima de una torre (`crearTorre` en escaparate.js: fachada con ventanas que se encienden según día/tarde/noche y que se ajusta al tamaño de cada salón) y al fondo hay dos capas de edificios con ventanas en el SVG (en vez del banco de nubes). El lienzo se funde por abajo con una máscara.

## Objetos de pareja en el mostrador normal e info de cada objeto (v106)
- Quitada la pestaña 💕 Pareja: ordenador, impresora, caballete, calendario, tarro de preguntas, corcho, cofre, árbol de recuerdos y mapa vuelven a salir (o no) en el mostrador que rota, como cualquier objeto. Si falta ordenador o impresora para la carta, el aviso dice que a veces los tiene Pilar.
- Info de lo que hace cada objeto (`uso`): además de los de pareja, `USOS` en catalogo.js da texto a tele, nevera, cocina, lavadora, chimenea, sofás/pufs/sillón (relax y tapizar), cama, silla, radio, piano, acuario, huerto, cosas de mascotas, robot, arenero y trampa; plantas → "Regadla una vez al día"; cualquier `encendible` → "Tocadla para encenderla o apagarla". Sale como chip 💡 en la tienda y como cabecera (nombre + 💡) en el menú al tocar el objeto en casa.
- Inicio: quitado el dibujo de la ciudad del fondo (vuelve el banco de nubes); se queda la torre bajo el piso.

## Siempre un objeto de pareja en el mostrador (v107)
- `mostradorActual`: si en el reparto no ha caído ningún objeto `pareja`, se añade uno al azar (misma semilla del periodo, igual en los dos móviles). Comprobado en 12 periodos seguidos: siempre hay al menos uno.

## Escaparate: el edificio cambia con cada piso y más variedad (v108)
- La torre ya no es una sola fija: cada sala del escaparate construye la suya (`crearTorre(per, W, D, k, texturas)`) dentro de su grupo, así entra y sale con la habitación. 8 estilos (`ESTILOS_TORRE`): terracota, crema con ventanas altas, gris azulado de 5 columnas, rosa con contraventanas verdes, ladrillo, salvia con persianas naranjas, piedra con marcos oscuros y amarillo con persianas azules; balcones, macetas y luces encendidas al azar según la hora.
- 6 salas nuevas (14 en total) con tamaños de 4×4 a 9×9: Vuestro primer piso (4×4, colchón y cajas), Rincón de pareja (7×5, ordenador, impresora, mapa, corcho, caballete, calendario, tarro, cofre y árbol), Cuarto de mascotas (5×5, 6 mascotas), Loft enorme (9×9), Terraza (6×4, exterior) y Noche de Halloween (5×4). Zoom del escaparate entre 0,72 y 1,6 para que quepan todas.
- Los muebles del escaparate aceptan un 7.º valor `base` para apilar (las cajas del primer piso).

## Inventario de una fila, sin mover la cámara (v109)
- Quitado lo de v103 que subía la cámara al abrir el inventario (Oliver no lo quiere).
- En su lugar el inventario es una sola fila con scroll horizontal (`#inventario` 92 px, `grid-auto-flow: column`, `touch-action: pan-x`): el panel mide ~160 px y el piso 4×4 cabe entero encima sin mover nada.
- `__h.inventario` añadido al modo debug.

## Patio pegado al salón en vez de habitación aparte (v110)
- Las obras Terraza (nivel 8) y Jardín (nivel 20) ya no crean una habitación nueva: ponen `estado.patio = 'terraza' | 'jardin'` y el salón (habitación 0) gana una extensión al aire libre por el lado +x, detrás de una cristalera con un hueco de paso de 1,5 m en el centro. El "Jardín para el perro" (servicio) es un patio pequeño de césped con valla blanca (`tipoPatio()` devuelve 'perro' si hay `estado.jardin` y no hay patio de obra); ya no se usa la malla flotante `construirJardin`.
- Anchos: perro 2 m, terraza 3 m (baldosas, barandilla de cristal), jardín 5 m (césped, valla de madera); fondo = el del salón. `sala.ponerPatio(tipo, ancho)` construye losa, suelo, vallas en los 3 lados de fuera y la cristalera; la pared 3 se oculta siempre y la cristalera solo se ve cuando esa pared estaría al fondo.
- Rejilla de muebles asimétrica: `gestor.ajustarTam(ancho, fondo, extra)` → `ex` celdas más por +x; no se puede poner un mueble a caballo de la cristalera. Mascotas: `usarRejilla` con `OX` (origen) y `NX = 2·lx + ex`; la cristalera bloquea las 2 columnas junto a ella salvo el hueco del centro.
- Cámara: `ajustar(ancho, fondo, extra)` mueve el centro a `extra/2` (objetivo, reinicio, límites de arrastre y encuadre). Edificio: se construye con `ancho + extra` y `raiz.position.x = extra/2`; el foco de la maqueta y el hundimiento de vecinos restan ese desplazamiento.
- `obraHecha` para terraza/jardín mira el rango del patio; `tieneExterior()` cuenta el patio (no el del perro). Partidas antiguas con "Terraza"/"Jardín" como habitación aparte se quedan como estaban.
- Arreglado el diálogo de ampliar el salón, que decía las medidas al revés.

## La terraza empieza pequeña y se amplía pagando (v111)
- El patio ya no ocupa todo el lado del salón: empieza en 2×2 (ancho × fondo) sea cual sea el piso, centrado en el lado +x, y crece con obras como el salón: `TAM_PATIO` = 2×2, 3×3, 3×4, 4×5, 5×6 (`estado.patioFilas`; el fondo nunca pasa del del salón). Obras nuevas en `OBRAS`: Ampliar la terraza 3×3 (nivel 10 · 2000), 3×4 (12 · 3200), 4×5 (15 · 5000), 5×6 (19 · 7500) con `patioFilas`; necesitan la terraza hecha y la ampliación anterior. Terraza baja a 5000; Jardín (nivel 20 · 12000) ahora solo cambia las baldosas por césped y mantiene el tamaño. El jardín del perro es siempre 2×2.
- Muebles: `gestor.ez` = medio fondo del patio en celdas; fuera de esa franja no se puede poner nada en el lado del patio. Mascotas: esas celdas están bloqueadas. Rejilla dibujada con la forma real.
- Lo que sobra a los lados del patio es azotea (losa gris con pretil) para que no se vea el hueco; la cristalera sigue ocupando todo el lado del salón.

## Terraza solo comprándola y bien integrada (v112)
- Ya nadie empieza con patio: `tipoPatio()` solo mira `estado.patio` (obra Terraza). Antes, quien tenía el "Jardín para el perro" veía un patio 2×2 sin haberlo comprado. Ese servicio sale de la tienda (`enTienda: false`); los perros y compañía hacen sus cosas fuera si hay terraza (`suciedad.jardin = jardin antiguo || patio`).
- La pared del lado de la terraza ya no desaparece: se construye con un hueco del ancho del patio (`userData.hueco`, tramos a los lados y dintel a 2,25 m, también en el zócalo), sigue las reglas normales de paredes que se ocultan y lleva la pintura/papel de siempre. En el hueco va la cristalera (vidrio a los lados, paso de 1,5 m en el centro, marco, dintel y umbral), visible solo cuando esa pared se ve.
- Cuadros y objetos de pared que caigan en el hueco no se dibujan (`sala.enHueco`).

## La terraza es un balcón que sale del edificio (v113)
- El edificio ya no se ensancha bajo la terraza: `edificio.construir(ancho, fondo, extraX)` mantiene el bloque del tamaño del piso (`raiz.position.x = 0`) y solo usa `extraX` para dejar libre ese lado al colocar edificios vecinos. Debajo del balcón no hay pisos: losa de 26 cm con canto claro y dos ménsulas metálicas (puntal, tirante y placa) contra la fachada. Quitada la azotea de los lados.

## Balcón sin borde saliente (v114)
- La losa del balcón ya no sobresale de las barandillas (antes 25 cm más un canto claro): mide E + 5 cm × F + 10 cm, a ras de la barandilla. Quitado el canto.

## Botón de cámara, retos semanales, piso vivo y más (v115)
- **Cámara (arriba a la derecha):** botón 📷 con menú (🎯 Centrar, 🏙️ Ver desde la calle ↔ 🏠 Volver al piso, ↻ Girar la casa). Si hay balcón aparece una flecha al lado: lleva la vista al balcón y, estando en el balcón, de vuelta al piso. La flecha gira suave hacia donde está en pantalla la otra zona vista desde el centro actual (`actualizarFlecha`, proyecta los dos centros con la cámara). `camaraIso.enfocar('todo'|'piso'|'balcon')`, `centroZona`, `medirCaja(ancho, fondo)`, `vistaCalle(si)` (zoom 0,42×fit y objetivo bajado a y = -4); `zoomMin` = 0,3×fit.
- **Retos de la semana en pareja** (Misiones): 600 monedas entre los dos, limpiar 15 cosas, entrar los dos 4 días. Cada uno da 60 🪙 + 2 🎟️; los tres, unos **Farolillos de papel** exclusivos. `estado.semana` (semana que empieza el lunes); las monedas se suman desde `anotarMovimiento`, la limpieza desde `registrar('limpiar')`, los días al abrir el juego.
- **Piso vivo:** el cristal de la ventana principal se va llenando de polvo en 4 días (`estado.cristalLimpio`, capa con manchas en `sala.ponerPolvoVentana`); se limpia tocando la ventana → 🧽 Limpiar. (Las plantas ya crecían, se mustiaban y florecían, y los muebles blandos ya se desgastaban.)
- **Resumen al entrar:** la bienvenida también sale si llevabais más de 2 h fuera, y "La casa os necesita" incluye encargos, cartas, misiones por recoger, turnos de trabajo y el cristal sucio.
- **Luces nuevas:** Guirnalda de luces y Velas en el mostrador; Farolillos solo con los retos.
- **Vecinos:** con la radio puesta de 23 a 8 h más de un minuto, el de abajo golpea el techo (una vez por sesión). Con 3 o más cosas en el balcón, Sol os deja una nota y 30 monedas (una vez).
- **Dron:** con muebles grandes el paquete y el dron son más grandes; con lluvia o nieve tarda 15 s más y lo avisa.
- **Clima en el balcón:** nieve en las barandillas y una capa blanca en el suelo cuando nieva; charcos cuando llueve (`sala.ponerClimaPatio`).
- **Sonido de ambiente:** rumor suave de ciudad (ruido marrón filtrado en bucle, `sonido.ambiente`), más alto mirando el balcón o desde la calle y más bajo de noche; va por el volumen de efectos.
- **Obras con andamio:** al hacer una obra sale 3 s un andamio con lona donde se amplía (salón o balcón), con golpes y polvo; el aviso de obra terminada llega después.
- **Guía de 6 pasos** (antes 11): tienda, Reparar, comprar (la tienda se cierra sola), paquete, arrastrar y Reforma (que ya menciona Trabajar). Misiones y Trabajar enseñan un aviso corto la primera vez que se abren.

## Cámara de cine arriba en el centro y HUD más limpio (v116)
- El botón de cámara es ahora 🎥 grande (38 px), sin círculo blanco, fijo arriba en el centro; la flecha del balcón va a su izquierda (también sin fondo, blanca con sombra) y el menú se abre centrado debajo.
- Quitadas de la pantalla principal las pastillas de Reforma y de Limpieza (`display: none`). El progreso de la reforma sigue en Misiones e historia.

## La flecha gira alrededor de la cámara (v117)
- La flecha del balcón ya no está fija a la izquierda: orbita alrededor del 🎥 a 40 px del centro, en la misma dirección hacia la que apunta (`actualizarFlecha` mueve el botón con translate y gira la flecha).

## Tamaños, pájaros, música, engranaje (v119-v120)
- **Tamaños de objetos pequeños:** medidos todos los muebles con su modelo real; los pequeños se veían diminutos en isométrica. `ESCALA_VISUAL` en catalogo.js → `def.escala` (jarrón 1,7; cactus 1,6; rosas y tarro 1,5; velas 1,45; lámparas de mesa/corazón, calendario y pelota 1,4; radio, trampa 1,35; libros, comedero, lámpara de lava 1,3; cojín 1,25; peluche 1,15; impresora 1,1; caballete 0,9). `GestorMuebles` escala los hijos del modelo, la altura de la luz y el `alto` de los que son soporte; apilar usa `od.alto`.
- **Cámara:** quitado "Girar la casa" del menú.
- **Pájaros:** volvían a pasar por debajo del piso porque `edificio.renderizar` pone toda la raíz en la capa 2 y la versión nueva ya no los devolvía a la 4. `moverPajaros` los vuelve a poner en la capa 4 si hace falta.
- **Música:** quitado el ruido de ciudad (`sonido.ambiente` ya no se llama). La música lofi viene encendida por defecto (`hogar-lofi` ≠ 'no'); se apaga con el deslizador de Ajustes.
- **⚙️ Ajustes** arriba a la izquierda (abre `mas.abrirAjustes`); las pastillas de la izquierda se apartan 50 px.

## Más trabajos, encargos y minijuegos de arreglar (v121)
- **js/juegos3.js** (nuevo): 5 trabajos (`TRABAJOS3`, se añaden a `TRABAJOS`) y 7 juegos de favor (`JUEGOS_FAVOR4`, se mezclan en encargos.js). Usan los ayudantes de trabajos2.js, que ahora se exportan (`cronometro`, `bucle`, `chispas`, `marcador`, `limitar`…).
  - 🥖 Panadero de madrugada: 6 huecos de horno, cada pan se dora con una barra; tocar en la franja dorada (centro = ¡Perfecto!), si se pasa se quema. Racha.
  - 🚿 Túnel de lavado (canvas): esponja convierte el barro en espuma, manguera aclara la espuma (con barro no sirve). Coches seguidos, cada vez más manchas.
  - 🎸 Músico callejero: 3 carriles, notas que caen, tocar en la línea (perfecto/bien), racha → público y monedas al sombrero 🎩.
  - 🔧 Taller de neumáticos: mantener «Inflar» (acelera cuanto más rato), soltar en la zona verde y aguantar 0,45 s; si pasa de arriba revienta. Coche, bici, moto…, zona cada vez más estrecha.
  - 🛎️ Recepcionista: cola de huéspedes con paciencia; dar la llave pedida o colgar la que devuelven en su gancho vacío. Propina según paciencia.
  - Solo favor: 🛒 lista de la compra de mamá (memoria tipo Simón, 7 listas, 2 vidas, el estante se baraja desde la 3.ª) y 🔨 topos del huerto de Don Ramón (topo dorado ×3, no dar a tulipanes ni al gato).
- **Encargos nuevos:** mamá (compra, lavar el coche), Don Ramón (topos), amigos (concierto), Pilar (hornear pan), Sol (ruedas de la bici, cubrir la recepción del hotel). Textos de intro en intros.js.
- **Todos los juegos (juegos.js):**
  - Cuenta atrás «3, 2, 1, ¡Ya!» antes de los trabajos y favores (y tender, copos, carrera, paseo, entrenar), solo si se abren con intro; `customYa(…, { clave, cuenta })`.
  - Tic-tac cuando queda menos del 20 % de tiempo (más rápido al final).
  - Pantalla final con 1-3 estrellas animadas (≥0,15/0,45/0,75), récord por juego en `hogar-records` («¡Nuevo récord!» + confeti; confeti también con 3 estrellas) y «Vuestro mejor».
- **Arreglar la casa con minijuego:** soltar un material sobre un desperfecto ya no lo arregla al instante. `controles.soltarColocacion` devuelve `{ reparacion: obj }` y `jugarReparacion` (main.js) lanza el minijuego; si se gana se aplica, se gasta el material y avisa. Pintar paredes sigue siendo directo.
  - cucarachas → `cucas` (huyen del dedo, ¡Doble!/¡Triple!), mancha → `mancha` (tocar para echar limpiador y frotar sobre la espuma), tabla → `clavos` (4 clavos, golpe preciso clava más, una mano 🤚 sujeta un clavo: si le das, ¡Ay!), ventana → `cristal` (arrancar 4 cintas, cae el cartón, arrastrar el cristal al marco, frotar huellas), grietas → `masilla` (repasar 3 grietas), humedad → `antihumedad` (mantener para rociar; si no, vuelven a crecer y salen 2 más).
- **Limpieza y arreglos:** al acabar salen estrellas por tiempo (`RAPIDO` por tipo), el tiempo y el récord (`hogar-records-limpieza`); sonido al frotar; textos flotantes en el canvas (`flotar`).
- Vídeos de intro grabados para los 13 juegos nuevos.

## Sin interrupciones mientras se juega (v122)
- `UI.ocupado()` = hay un juego/trabajo (`#juego.abierto`), un minijuego de limpiar/arreglar (`#minijuego.abierto`) o la intro de un juego (`#intro-juego`).
- Mientras está ocupado, `ui.dialogo` no se abre: monta la caja aparte y la mete en `ui.dialogosPendientes`; `ui.aviso` guarda hasta 3 avisos en `avisosPendientes`. `esperarLibre` comprueba cada 0,6 s y al acabar el juego enseña los diálogos de uno en uno y luego los avisos. `cerrar()` de un diálogo aún no mostrado lo cancela.
- `dialogoAbierto()` (main.js) también cuenta si hay juego o diálogos en cola, para que los eventos no se amontonen. Los golpes del vecino no suenan durante un juego.
- Push (sw.js): si la app está abierta y en primer plano no se enseña la notificación (salvo en iPhone/Safari, que obliga a enseñarlas siempre).

## Empezar otra casa y cerrar sesión (v123)
- Cerrar sesión no se veía: el diálogo (z-index 40) quedaba debajo de `#inicio` (90). Ahora `body:has(> #inicio:not(.fuera)) #dialogo` lo sube a 100.
- Botón «🏠 Empezar otra casa» en el menú con casa: pide la contraseña y llama a la RPC nueva `salir_hogar(p_usuario, p_clave)` (creada en Supabase el 28-nov desde el editor SQL): quita `hogar`/`yo` de la cuenta y, si en esa casa no queda nadie, borra el hogar (fotos y mensajes van en cascada) y sus `push_subs`.
- En el cliente: `ctx.olvidarCasa()` corta la sincronización, borra todo el `localStorage` `hogar-*` salvo cuenta, idioma, sonido/volúmenes, música y dispositivo, bloquea `guardar()` (`window.__sinGuardar`) y recarga. La contraseña pasa por `sessionStorage` (`hogar-clave-tmp`, se borra al leerla) para poder crear casa nueva sin volver a escribirla.

## Botones, inventario y sincronización (v124)
- **Zoom al tocar rápido (iPhone):** iOS ignora `user-scalable=no` y el doble toque hacía zoom y se comía el clic (p. ej. «Dar cambio» del cajero). Ahora `*, *::before, *::after { touch-action: manipulation; }` (las reglas con `touch-action` propio siguen mandando).
- `juegos.info()` hace un destello al cambiar el texto y, si es un fallo («¡Le falta dinero!», «¡Ese ramo no es…!»), lo pone en rojo y sacude el juego, para que se note que el botón sí ha hecho algo.
- `juegos.terminar` y `minijuegos.terminar` ya no ocultan la capa si en esos 250 ms se ha abierto otro juego.
- Prueba automática de los 24 trabajos y los favores (`/tmp/rep/r46.py`): abre cada uno, toca botones y canvas al azar 3 s y apunta errores.
- **Visitas:** tocar a la visita usa la caja del personaje con margen (`Box3.expandByScalar(0.18)`), así no se cuela la tabla levantada u otro desperfecto de detrás.
- **Cocina a dúo:** botón «↩️ Quitar» para el chef y «↩️ Quitar el último» para el pinche (manda `quita` al chef, que es quien lleva el plato).
- **Inventario:** rejilla de 4 columnas, 2 filas a la vista (186 px) y scroll vertical. `#inventario` tiene `touch-action: none` y el scroll lo hace `tocarRanura` a mano: arrastrar en vertical mueve la lista, y al sacar el dedo por encima del inventario (o arrastrar en horizontal, o si no hay scroll) empieza a arrastrar el objeto.
- **Sincronización:**
  - El fallo gordo: `sync.marcarCambio()` ponía `tEnvio = 0` en cada `guardar()`, y como `revisarProgreso` guarda cada pocos segundos, el móvil que estaba jugando casi nunca llegaba a enviar. Ahora solo se reinicia si no había nada pendiente (se envía como mucho 1,2 s después del primer cambio).
  - Al traer cambios con algo local sin enviar (o al chocar versiones) ya no se pierde lo local: `aplicarRemoto` suma la diferencia de monedas, tickets e inventario respecto a `baseSync` (lo último que se envió o se recibió). Probado con Supabase falso: los dos añaden cosas a la vez y se quedan las de los dos.
  - Al entrar con la casa ya conectada se fuerza un envío para subir lo que se quedara sin mandar.
  - Los pedidos (`entregas`) van en la instantánea: los paquetes llegan a los dos móviles y, cuando uno lo abre, desaparece en el otro (`entregas.fusionar` / `marcarVistos`).
  - Las visitas (mamá, vecinos…) avisan también en el otro móvil (`vida.visitaRemota`).
  - Los golpes del vecino de abajo se mandan por el canal en directo (`golpes`).
  - Los eventos especiales de la calle (policía, ambulancia, persecución, perro y gato, globo) ya no van al azar en cada móvil: cada minuto se decide con una semilla `codigo-minuto` (`azarSemilla` en calle.js), así los dos ven el mismo evento a la vez.

## Pareja conectada, fotos, ajustes, precios y ruleta (v125)
- **Fotos de los cuadros:** si el cuadro llegaba antes que su foto, `cuadros.textura` no hacía nada y no se volvía a intentar. Ahora apunta `faltan`, pide fotos ya (`ctx.pedirFotos`, como mucho cada 5 s) y `mas.fusionarFotos` repinta los cuadros cuando llegan.
- **Ajustes de pareja:** al chocar cambios se quedaba siempre lo remoto. Ahora `baseSync.est` guarda cada clave de `estado` en JSON: si una clave ha cambiado aquí y no allí, gana la local (aniversario, nombres, cuadros…). En Ajustes, «Tú» y «Tu pareja» (nombres y cumpleaños) salen según `yo` (`ctx.miYo`).
- **Presencia:** cada móvil manda por el canal en directo `estoy { act }` al cambiar de actividad y cada ~9 s, y `fuera` al ocultar la app. `#pill-pareja` (arriba a la derecha, debajo de las monedas) muestra el nombre, un punto verde si se ha sabido de ella en los últimos 25 s y qué hace (`actividadActual`: trabajando/encargo/jugando con el título, limpiando, tienda, refugio, ruleta, misiones, menús, decorando, menú principal, en casa).
- **Precios:** `MULT_PRECIO` 3 → 3,6 (redondeado a 5), obras ×1,2 (`MULT_OBRAS`, redondeado a 50), tirada de ruleta 240 → 290, mascotas ×2 sobre eso.
- **Ruleta:** botón propio 🎡 en la barra de abajo (entre Misiones y Más). Gira y brilla con insignia «¡Gratis!» o «!» cuando hay tirada gratis o tickets (`ui.pintarBotonRuleta`).

## Teléfono, telarañas y confirmar al editar (v126)
- **Teléfono y diálogos bloqueados:** en v121, al arreglar `minijuegos.terminar`, se borró sin querer el `classList.remove('abierto')`. `#minijuego` se quedaba `.abierto` para siempre tras la primera limpieza, así que `UI.ocupado()` daba siempre verdadero y todos los diálogos (teléfono, encargos…) se quedaban en cola. Restaurado, y además `UI.ocupado()`, `puedeLlamar` y `ocupado` de vecinos exigen `.abierto:not(.oculto)`.
- **Telarañas:** al tocar, la suciedad va antes que los objetos de pared (el cartel tapaba la telaraña de la esquina). Su zona invisible es de doble cara.
- **Confirmar al editar:** al seleccionar un mueble o un objeto/cuadro de pared se guarda cómo estaba (`empezarEdicion`). Si se mueve, gira, cambia de color, de tamaño o de marco (`marcarEdicion`), sale abajo la barra `#confirmar-edicion` con «↩️ Deshacer» (lo devuelve a como estaba) y «✅ Confirmar» (lo deja y deselecciona). Tocar fuera también lo deja como está.

## Ruleta en 3D y fuera de la barra (v127)
- El botón de la ruleta sale de la barra de abajo (Trabajar vuelve al centro): ahora es un botón redondo flotante `#btn-ruleta` abajo a la derecha, encima de la barra. Gira y late con «¡Gratis!» o «!» cuando hay tirada; se oculta con hojas abiertas, inventario, colgando o en modo foto.
- **js/ruleta3d.js** (nuevo): la rueda es 3D con Three.js en su propio renderer dentro de `.rueda-marco` (clase `en3d`). Tiene disco con la cara de `#rueda` (el canvas 2D de siempre, ahora oculto) como `CanvasTexture`, clavijas doradas entre premios, buje, aro dorado con 24 bombillas que parpadean (más rápido al girar), puntero 3D que se mueve en cada tic, y soporte de patas y base rosa/dorada. Usa entorno `RoomEnvironment` para los reflejos del oro, y la rueda queda un poco girada para que se vea en perspectiva.
  - `ui.tirar` llama a `r3d.angulo(ang)` y `r3d.golpe()`. Solo pinta mientras la hoja de la ruleta está abierta. Si WebGL falla, se queda la rueda 2D.
  - El disco va girado `rotation.y = PI/2` para que el premio que marca el puntero sea el mismo que calcula el código.

## Adivina el dibujo escrito, trabajo de dos y tickets más difíciles (v128)
- **Adivina el dibujo:** ya no hay opciones para elegir. El que adivina escribe la palabra (`.di-adivina`) y debajo ve sus intentos.
  - Comprobación (`parecido`): sin tildes, mayúsculas ni artículos; acepta plurales y 1 letra mal en palabras de 5 o más letras. `casiCasi` marca 🔥 «¡Casi!».
  - Pista con huecos por letra: al 40 % del tiempo se ve la primera letra y al 75 % la última.
  - El que dibuja ve lo que escribe el otro.
  - `JUEGOS` de duo.js se exporta como `PARTIDAS_DUO` para poder probarlo.
- **Trabajo de dos:** con la casa conectada, la 3.ª oferta de Trabajar es el juego a dúo del día (rota por fecha entre dibujo, cocina y sofá). Lleva la etiqueta «👫 De 2» y lanza `duo.invitar`. Se quita «Jugar juntos» de Más (las invitaciones siguen llegando igual).
- **Tickets mucho más difíciles:**
  - Subir de nivel solo da ticket cada 3 niveles.
  - Ruleta: el ticket pesa 5 en vez de 12.
  - Colecciones: 0 o 1 ticket (más monedas). Álbum: menos tickets (más monedas).
  - Racha: un solo premio con 1 ticket.
  - Pase: la tarea de la ruleta da monedas, encargos piden 8, completarlo da 1 ticket.
  - Misiones: menos tickets.
  - Acogedor: solo el de 90 da ticket. Reto: sin ticket.
  - Reforma, cumple y volver tras días: 1 ticket. Temporada: ninguno. Casa soñada: 3.

## Menú de mascota corto y catálogo en la tienda (v129)
- **Mascotas:** el menú flotante solo tiene 💕 Mimos, 🍖 Comer, 🎾 Jugar y ⋯ Más (`opcionesMascota` filtra `opcionesMascotaTodas`). «Más» abre un diálogo en columna con Premio, Bañar, Ropa, Cuidados y más (`mascotas2.abrir`) y Nombre.
- **Tienda → 📖 Catálogo:** nueva pestaña con todos los muebles y decoración que pueden salir en el mostrador (`enTienda !== false`, sin temporada ni exclusivos), ordenados por categoría y precio. Se ven en 3D con su info y nivel; no se compran desde ahí («🏪 Sale a veces en el mostrador»), pero se pueden marcar con 🤍 como deseo.
- El botón flotante de la ruleta también se oculta con la tienda o un juego abiertos.

## Ruleta con «Nada», «-100» y casillas de distinto tamaño (v130)
- `SEGMENTOS` ya no lleva `peso`, lleva `tam`: el tamaño de la casilla es también su probabilidad. Al cargar se calculan `ini`/`fin` (fracción de vuelta) y `segmentoEn(f)` dice qué casilla hay en una posición.
  - Tamaños: 20 🪙 (12), raro (9), **Nada** (14), común (13), ticket (4), 60 🪙 (8), **-100 🪙** (10), épico (6), 10 🪙 (11), legendario (3).
- `dibujarRueda` pinta cada casilla con su ángulo y escala el icono y el texto según el ancho (💨 Nada, 💸 -100 en rojo). `tirar` apunta al centro de la casilla con un desvío proporcional a su ancho. Las clavijas 3D van en cada `ini`.
- `perder` quita como mucho las monedas que haya (`premio.cantidad` se ajusta). Diálogos propios para «¡Nada!» y «-100 monedas».

## Ruleta: dentro de Más y menos clarita (v131-v132)
- Fuera el botón flotante `#btn-ruleta`. La ruleta va como banner grande y destacado arriba del todo en Más (`.mas-ruleta`, viene de `extrasMenu` con id `ruleta`): gira y pone «¡Tirad!» cuando hay tirada gratis o tickets.
- La hoja de la ruleta enseña la rueda y el botón de tirar a la vez: `.rueda-marco.en3d` mide `min(42vh, 320px)` de alto, sin soporte de patas, y la cámara solo encuadra la rueda.
- Menos blanca: fondo granate oscuro con viñeta, colores de casilla más vivos, textos blancos con borde, menos exposición, luces y reflejos, y bombillas más suaves.

## Reformas por dron y entregas más lentas según el precio (v133)
- **Entregas:** `tiempoEntrega(precio, cantidad)` = 45 s + √precio × 12, con +10 % por unidad extra, +25 % con lluvia o nieve y tope de 30 min. Por ejemplo, 55 🪙 son unos 2 min, 215 🪙 unos 4 min y 3240 🪙 unos 12 min. Con la guía activa son 20 s para no atascar el tutorial. Los avisos dicen «X min» (`textoTiempo`).
- **Reformas** (suelos, papel, cortinas, ventanas, LED, bombillas): al comprar ya no se ponen al momento. Llegan en un paquete de dron como pedido `reforma:cat:id:sala` (`pedirReforma`). En la lista sale «🛸 En camino». Al abrir el paquete, `casa2.recibirReforma` lo marca como comprado y lo pone en la habitación donde se compró. Como los pedidos se sincronizan, el paquete llega también al otro móvil.

## Icono de la ruleta (v134)
- El 🎡 era una noria. El banner de Más y la ficha de Objetivos usan ahora `ICONO_RULETA` (ruleta.js): un SVG de ruleta con las 8 casillas de colores, aro dorado y flechita roja, que no gira. En textos sueltos el emoji pasa a 🎰.

## Límite diario de trabajos (v135)
- Cada día hay 3 ofertas y cada una se puede hacer **una sola vez** (`trabajos.datos().hoy`, `hechoHoy`, `marcarHecho`). Con 3 hechos se acaba la jornada: se quitan las horas extra al 30 %, se ve «¡Jornada terminada! Mañana hay ofertas nuevas» y las ofertas hechas salen en gris con «✅ Hecho».
- El trabajo de dos se marca como hecho al terminar la partida a dúo (`window.__trabajoDuo` → `ctx.trabajoHecho`).
- Para compensar que no se puede repetir, la paga de todos los trabajos sube un 30 %.

## Avisos de paquetes aunque el juego esté cerrado (v136)
- Al pedir algo (tienda o reforma), `avisarLlegada` llama a `avisos.programar(...)`: la función `avisar` guarda en la tabla `push_programados` un aviso para la hora de llegada, para los dos móviles (`para` null). Una tarea `pg_cron` cada minuto llama a `avisar` con `accion: 'despachar'`, que manda los avisos vencidos y borra los de hace más de un día. El SQL está en `supabase/avisos.sql` y el código en `supabase/functions/avisar/index.ts` (acciones nuevas `programar`, `cancelar` y `despachar`).
- Con la app abierta pero en segundo plano, si el dron llega, sale un aviso local (`avisos.avisoLocal`).
- La primera vez al día que se pide algo sin avisos activados, sale un diálogo para activarlos (en iPhone sin instalar, explica cómo instalar).
- Estado al 29-nov: solo `yo=1` (iPhone de la pareja) tenía suscripción, el móvil de Oliver no. Falta que Oliver ejecute el SQL y despliegue la función (el modo automático no dejó hacer cambios de esquema y cron en producción sin su permiso).

## Chat de pareja (v137)
- js/chat.js: tocar la píldora de la pareja abre el chat. Mensajes por broadcast (`chat`) + tabla mensajes (tipo chat) para el historial (sync.historialChat, últimos 120) + push a la pareja.
- Guardado local en 'hogar-chat' {lista, leido}; globo 💬 con no leídos en la píldora; fila de emojis rápidos; mensajes solo-emoji se ven grandes.

## Menos suciedad, más vecinos (v138)
- suciedad.js: polvo cada 420s (máx 3), telaraña 1080 (2), hormigas 1500 (1), mancha 960 (2); TOPE_SUCIEDAD 4.
- vida.js revisarVisita: visitas entre 9 y 23 h, mínimo 1,5 h entre visitas (antes 5 h).
- encargos.js: próximo encargo en 45 min–2 h (antes 2–5 h), hasta 3 activos.

## Más barato, mejor ruleta, más sueldo (v139)
- balance.js: MULT_PRECIO 3.6→3.1 (tienda ~14% más barata), MULT_OBRAS 1.2→1.05, MULT_GANANCIA 0.5→0.6 (premios de álbum, colecciones, duo, etc. +20%).
- trabajos.js: pago de trabajos ×1.6 (antes ×1.3).
- ruleta.js tam: nada 14→10, perder 7 (antes 10), raro 11, épico 8, legendario 4, ticket 5, 60 monedas 10.

## Reformas sincronizadas (v140)
- aplicarRemoto copiaba `estado.decor` pero solo repintaba la casa si cambiaba el nivel: ahora compara decor antes/después y llama a aplicarEstiloCasa (+ aviso suave "X ha hecho una reforma").
- __h (debug) expone aplicarRemoto e instantanea para pruebas.

## Nivel más lento y pastillas bajo el engranaje (v141)
- experiencia.js: MULT_XP = 0.5 en ganar() (toda la experiencia vale la mitad; no cambia xpPara, así nadie baja de nivel).
- style.css: `#hud .hud-izquierda` ya no va a la derecha del ⚙️ (margin-left 50) sino debajo (margin-top 50).

## Eventos aunque nadie juegue + generador (v142)
- Bug: el turno de generador (`estado.generador`) lo renovaba también un móvil con el juego en segundo plano (setInterval sigue vivo), y ese móvil no ejecuta el bucle → nadie generaba llamadas/sorpresas. Ahora solo se reclama/renueva con `document.visibilityState === 'visible'` y al ocultarse se suelta (hasta: 0).
- encargos.js: al volver, se crean las llamadas atrasadas (1 por cada 1,4 h desde `proximo`) con tope MAX_ACTIVOS (3), con `inicio` en el pasado, y aviso «Mientras no estabais os han llamado N veces».
- Push programado `llamada` (clave única) a la hora de `proximo` para los dos, vía avisos.programar (necesita el SQL/edge de v136 desplegados).
- vida.js: si han pasado 6 h sin visita, viene una en cuanto entráis (de 9 a 23 h).

## Trabajos sin límite (v143)
- 5 ofertas al día (TURNOS = 5), se pueden repetir sin tope; los puntitos cuentan ofertas probadas (`pendientesHoy`). Pago ×1.4 (antes ×1.6).

## Máquina arcade jugable (v144)
- js/arcade.js: «NEON RUN», carrera en primera persona estilo synthwave (3 carriles, muros que esquivar, estrellas +50, velocidad creciente). Se ve la máquina de frente: marquesina, pantalla CRT con scanlines, palanca y botones ◀ ▶ que se mueven. También toque izquierda/derecha en la pantalla y flechas del teclado.
- No da monedas ni experiencia. Guarda `estado.arcade = { top: [{n, yo, p, t}] (8 mejores), mejor: {0, 1} }` (se sincroniza como el resto del estado). Al acabar: puntuación, récord y quién lo tiene, duelo entre los dos y top 5. Si le quitas el récord a tu pareja le llega un push.
- Se abre con la opción «🕹️ Jugar» del menú de la máquina (usos.opciones → ctx.abrirArcade). `#arcade` cuenta en UI.ocupado (no molestan avisos) y en la presencia («Jugando a la máquina arcade»).

## Pregunta del día y récords arcade fusionados (v145)
- aplicarRemoto: `estado.preguntas` se fusiona respuesta a respuesta (si una de las dos está vacía en remoto y la tengo en local, se queda la mía). Antes, si respondíais casi a la vez, una respuesta pisaba a la otra y nunca salían las dos.
- `estado.arcade`: se juntan los top de los dos (sin repetidos) y `mejor` coge el máximo de cada uno.

## Pagos de trabajos (v146)
- Trabajos de 1: ×1.2 (antes ×1.4) → unas 72–101 monedas como máximo.
- Trabajos de 2 (duo.js): base 60 + 190 × puntos (antes 40 + 120) → hasta 150 monedas; la oferta muestra pago 250 (antes de `paga`).

## Estrellas de trabajos más difíciles (v147)
- juegos.final(): si la clave es `trab:*`, las estrellas piden 40 % / 72 % / 93 % (antes 15 / 45 / 75, que siguen para el resto de juegos). El pago no cambia (sigue proporcional a los puntos).

## Reto de decoración quitado (v148)
- Fuera del menú Más (main.js extras + mas.js GRUPOS), de los desbloqueos de nivel y su chip (`RETO_ACTIVO = false` en main.js; el código de empezarReto/verReto sigue ahí para recuperarlo).
- En el pase del mes la tarea «retos de decoración» pasa a ser «Haced trabajos de 2» (stats `duo`, meta 3, 1 ticket).

## Repetir trabajo = mitad de paga (v149)
- trabajos.trabajar: si el id ya está en `datos().hoy`, factor 0.5 (sin propina de perfecto) y aviso «Trabajo repetido hoy: se paga la mitad». La oferta muestra 🔁 y la paga a la mitad.
- duo.js: igual para el trabajo de 2 repetido (se multiplica con el 0.3 a partir de la 4.ª partida a dúo).

## Pregunta del día: reenviar lo fusionado (v150)
- Bug de v145: aplicarRemoto fusionaba las respuestas pero `sync.aplicando` bloquea marcarCambio, así que el resultado fusionado nunca volvía al otro móvil. Ahora, si `preguntas` o `arcade` quedan distintos de lo recibido, se marca cambio 0,5 s después (ya fuera de aplicando). No hay rebote: el otro recibe lo mismo que tiene y no reenvía.

## Aún menos suciedad (v151)
- suciedad.js: polvo cada 1080 s (máx 2), telaraña 2700 (1), hormigas 3600 (1), mancha 2400 (1); TOPE_SUCIEDAD 3; al volver como mucho 2 nuevas.
- Mascotas: caca cada 20–35 min (antes 6–12), pis cada 15–30 min (antes 5–11); fuera del juego, 1 caca/pis por mascota a partir de 1 h (antes 30 min).

## Solo uno de los dos puede hacer cada cosa (v152)
- sync.reclamar(clave): inserta un `mensajes` tipo 'reclamo' {c: clave} y lee los reclamos/liberaciones de esa clave de los últimos 10 min (orden creado, id): gana el primer reclamo cuyo autor no lo haya soltado. Sin conexión o si falla, deja hacerlo. sync.liberar(clave) inserta 'libera'.
- main.js: `turnoUnico(clave)` (aviso «X ya se está encargando de eso») y `soltarTurno`, también en window para los módulos.
- Claves: limpiar `limp:<id>`, reparar `rep:<hab>:<id>`, paquetes `paq:<id>`, visitas `vis:<ultimaVisita>`, averías `ave:<tipo>:<desde>`, encargos `enc:<id>`, tesoro `tes:<uid>`, gato `gato:<hasta>`. Si se cancela el minijuego se suelta; al terminar se comprueba que la cosa siga existiendo.

## 19 muebles nuevos (v153)
- catalogo.js: cama-doble, sofa-dos, butaca, mesa-centro, libreria, taburete, recibidor, perchero, monstera, bonsai (raro), tocadiscos, lampara-arco, reloj-pie (épico), neon-corazon (épico), consola, hamaca, gnomo (raro), bici, jacuzzi (legendario). `NOVEDADES` → `d.nuevo` → etiqueta NUEVO en la tienda; aviso único (localStorage 'hogar-nov-153').
- usos.js: tocadiscos = música como la radio (disco gira); consola → Neon Run; reloj de pie con péndulo animado y «La hora» (campanadas); butaca «Leer»; bici «Dar una vuelta»; relax en sofa-dos, hamaca y jacuzzi (burbujas animadas). Monstera y bonsái se riegan como plantas; cama-doble/sofa-dos/butaca se desgastan y las mascotas se suben.
- progreso.js (acogedor): nuevas luces, plantas, asientos y textiles. Misión de la cama y clientes de la inmobiliaria aceptan cama-doble/sofa-dos/monstera.
- Ojo con 'cil' girado: ancho = diámetro, alto = grosor (antes salían ruedas como tambores).

## Cocina, baño, mascotas, estaciones, foto y logros de decoración (v154)
- catalogo.js (22 nuevos, en NOVEDADES): cocina (encimera, isla, microondas, cafetera, especiero, frutero), baño (banera, lavabo, inodoro, toallero, alfombra-bano), mascotas (pecera, jaula, torre-gato) y temporada (tulipanes, cometa · ventilador, flotador · castanas, paraguero · trineo, chocolate).
- usos.js: café (con pareja conectada le llega «☕ X te ha hecho un café» por broadcast `cafe` + push; stat `cafe`), microondas, fregar/desayunar, baño de espuma, dientes, cadena, jaula que canta. Animaciones: ventilador, peces de la pecera, pájaro que salta. torre-gato cuenta como rascador.
- Estaciones: ambiente.estacion() (?estacion= para probar). temporada() devuelve la estación fuera de las fechas especiales → pestaña de temporada en la tienda todo el año (y ticket al empezar cada una). edificio.ponerEstacion: copas rosas/verdes/naranjas/nevadas, tejados y aceras nevados en invierno; la ventana enseña hojas cayendo en otoño y pétalos en primavera.
- Modo foto: botón 🖼️ de marco (Polaroid con habitación y fecha / Cine / Sin marco) y diálogo de resultado (álbum directo, filtros y pegatinas, compartir). Atajo «📸 Hacer una foto» en el menú de la cámara.
- Logros de decoración con `premio` (monedas/tickets): jungla, calidez, conjuntados (5 muebles del mismo tono, `mismoColorHab`), llena (30 cosas), temporadeo, cafeteros, novedades. Colecciones nuevas: cocina, spa, arca, lectura, dormitorio2 y una por estación.

## Edificio por plantas (v155)
- Cada habitación interior es una planta del edificio: bajo (0) a 7ª. El salón está en la 3ª (`PLANTA_SALON`). `estado.plantas = { nombreHab: planta }` (por NOMBRE, porque los índices de habsCasa cambian al subir de casa); `asegurarPlantas()` coloca las habitaciones que ya había en el orden [4,5,2,6,1,7,0] (las exteriores de EXTERIORES no son plantas).
- Comprar planta: ascensor (pastilla `🛗 3ª · Salón`, visible desde piso reformado) → planta «Se vende» → elegir uso (`USOS_PLANTA`, sin repetir nombres). Precio 5000 × 1,5^`comprasPlantas` (redondeado a 50). Añade el nombre a `estado.ampliaciones`, `tamPlantas[nombre] = 0` (5×5) y lleva allí.
- Tamaño: `TAM_PLANTA` 5×5, 6×6, 7×7, 8×8 (`tamPlantas[nombre]`; sin dato = 6×6 como antes). «📐 Ampliar» en el ascensor: 2500 / 4500 / 7000.
- edificio.js: `ponerPlanta(p, info, animar)`; `construir` mete `planta` e info en la clave, hace `p-1` pisos de vecinos debajo (bajo oculto si p = 0) y desplaza la raíz `offY = -(p-3)·PISO`; al cambiar de planta la raíz se desliza (`offYVis`) con un fundido «🛗 ▲ 5ª · Cocina» (`efectoAscensor`). `construirTorre`: plantas de encima hasta la 7ª con pretil de azotea y carteles (vuestras: icono y nombre; libres: «🔑 SE VENDE»), visibles solo en «Ver desde la calle» (`verTorre`).
- Presencia: «🍳 En cocina · 5ª».

## Azotea, bajo y vuestras plantas vistas desde fuera (v157)
- Azotea: EXTERIORES['Azotea'] (tipo terraza) en la planta 8 (`PLANTA_AZOTEA`), 9000 fijas y sin contar en `comprasPlantas`; sale arriba del todo en el ascensor. Desbloquea los muebles de exterior.
- Bajo: además de los usos normales ofrece Garaje y Tienda propia (`USOS_BAJO`). Muebles nuevos: coche (🚗 Dar una vuelta), banco de trabajo (🔨 Chapuzas) y mostrador de tienda (🏪 Abrir la tienda: 30–69 🪙 una vez al día, `estado.tiendaPropia`).
- Debajo de la planta actual: solo las 2 plantas más cercanas son pisos con interior (pisosVecinos); el resto es un bloque de fachada. Si una de esas 2 es vuestra, se ve con VUESTROS muebles (`mueblesPlantas()` → niveles `{ y, propios }`; sin vecinos asomándose).
- `tienePlanta(i)`: habitaciones que no caben en el edificio (más de 7) salen sin «3ª» en la pastilla y van en «Otros sitios».
- Casas (nivel 3–4, tipo casa): las plantas funcionan igual pero sin torre en la vista de calle.
- __h.arcade para pruebas. Pruebas: /tmp/rep r80 (plantas), r82 (partidas antiguas), r83 (estaciones, 44 objetos nuevos y sus acciones, tienda, arcade, trabajos, fotos, visitas), r84 (chat, reclamos y café con pareja simulada), r85 (precios).

## Notificaciones con el juego cerrado: servidor activado (29-11-2026)
- Ejecutado supabase/avisos.sql en el proyecto (tablas push_*, push_programados, pg_cron + pg_net, job `despachar-avisos` cada minuto → avisar {accion: despachar}; solo usa la clave publicable).
- Desplegada la función `avisar` actual (programar / cancelar / despachar / enviar / suscribir / quitar).
- Comprobado: aviso de prueba programado para PW4YS2 (yo 0) → el cron lo despachó (`enviados: 1`). Los dos móviles de PW4YS2 tienen suscripción.

## Tanda v158
- Ventanal: minijuego propio `ventanal` (minijuegos.js): tocar echa limpiacristales (espuma en radio 78 px) y arrastrar la rasqueta solo limpia donde hay espuma; 3 cacas de pájaro que cuestan más. `limpiarVentana()` ahora es async: turnoUnico('ventanal:<hab>') + minijuego.
- Arcade: sin bote de cámara, inclinación suavizada con exp(), empieza a 18 y sube a 62, huecos más cortos, más filas dobles y, pasado el 25 % de nivel, muros que se cambian de carril.
- Encargos: `juegos.modoEncargo` → estrellas a 30/60/85 %; pago 0,3 + 0,7·p; confianza sube desde 0,65. Al acabar cualquier juego sin 3 estrellas sale «Te ha faltado un X % para ⭐⭐».
- Reclamos: el encargo se reclama al pulsar «¡Vamos allá!» (no al abrir) y se suelta si se cancela; si al terminar ya no está, no se cobra. `turnoUnico` ignora los reclamos de la pareja si está desconectada (presencia > 25 s) → `sync.reclamar(clave, soloYo)`.
- Modelos: teléfono de pared con RoundedBoxGeometry y teclado; letrero «Nuestro Hogar» nuevo (madera redondeada, casita, corazones, cuerdas al clavo). modelos.js admite formas 'toro' (op.tubo, op.arco), 'redonda' (op.radio) y 'cil' con op.arriba (tronco de cono). Temporada rehecha: tulipanes, cometa, ventilador, flotador (donut glaseado), castañas, paragüero, trineo, chocolate + nuevas regadera (primavera), tumbona-playa (verano), hojas (otoño), mantas (invierno); muñeco de nieve (navidad) con piezas nuevas (aunque usa GLB).
- Tienda: solo Mostrador, Básicos, Reparar y Catálogo. Lo de temporada y el mercadillo del finde salen al final del mostrador con etiqueta. Reserva: botón 📌 en productos del mostrador; `estado.reserva = { id, precio, slot }` (solo una; pedir otra pregunta si cambiar). mostradorActual pone lo reservado en su hueco en cada cambio; al comprarlo `estado.huecoMostrador = { periodo, slot }` → hueco vacío (🕳️) hasta el siguiente cambio.
- Pase del mes fuera de Objetivos (el código de economia sigue, sin entrada).
- Plantas: comprar ya no pide uso; es una planta vacía 5×5 «Planta 5ª» / «El bajo» que se amplía y se renombra desde el ascensor (✏️; cambia ampliaciones, plantas y tamPlantas). Flechas ▲▼ fijas a la derecha (#flechas-planta) para ir a la planta vuestra más cercana arriba/abajo; tras comprar parpadean 9 s. Se esconden con hojas/diálogos/minijuegos/vista de calle.
- Pruebas: /tmp/rep r86 (temporada), r87 (pared), r88 (todo lo de esta tanda), r89 (muros móviles).

## v159
- Racha al entrar: el premio ya no se da solo; `estado.rachaPendiente` y se recoge tocando el día resaltado (`.racha-dia.hoy`) o con «🎁 Recoger y entrar». Bienvenida solo con la racha (`.bv-racha2`: llama, barra, semana); fuera postal y «La casa os necesita». Día 6 = «1 ticket», día 7 = «Objeto raro» (sin cifras).
- Teléfono de pared rehecho: cuerpo con cuna, el auricular colgado delante con el teclado; al descolgar se levanta y gira.
- Preguntas del tarro: js/preguntas.js (203 preguntas). `siguientePregunta('nuestro-hogar', usadas)` recorre una baraja fija con semilla (igual en los dos móviles) saltando las ya usadas (todas las `q` de `estado.preguntas`), así nunca se repiten hasta agotarlas.
- Pared: el toque corto ya no abre «Pared pintada»; solo al mantener pulsado (esperar() en la rama final de controles.abajo).
- Muebles: interacciones.txt() vacío (sin bocadillos de texto), fuera la frase de la ventana y la pista «mantén pulsado» al tocar muebles. Solo animación, partículas y sonido.
- Esquinas: los muros ya no se solapan; cada pared tiene tapas de esquina (`userData.tapas.alto/bajo`) y `ajustarEsquinas()` deja visible solo una por esquina (la de la pared 0/1 si se ve, si no la de 2/3; abajo, la del zócalo de 0/1) → sin parpadeo con colores distintos.
- Pruebas: /tmp/rep r90 (esquinas), r91 (racha + preguntas), r92 (teléfono de cerca), r93 (sin bocadillos).

## v160
- Regadera (`regadera-mano`, Básicos, 30). `estado.regadera` = agua 0..1 (compartida). Regar planta/huerto pide regadera con agua → minijuego `regar` (arrastra la regadera, mantener = echar agua, 6 trozos de tierra, >1.7 = charco +2 s, gasta 0.06/s → ~2 plantas por llenado; si se acaba, falla). Grifos (FUENTES_AGUA: encimera, isla, bañera, lavabo, inodoro, jacuzzi, piscinas, fuente) → «🚰 Llenar regadera» → minijuego `llenar` (mantener grifo, soltar en la franja verde 78–92 %, si rebosa baja a 55 %). Minijuegos.jugar(tipo, datos) admite datos; deja `aguaRestante`.
- Arcade: en la pantalla de espera salen los 3 récords (nombre y puntos).
- Pingüino: al deslizarse se recalcula la altura con la caja del cuerpo (ya no se hunde).
- Teléfono: ya no sale «Cómo estáis hoy» en la lista; el 💭 está en la cabecera del chat.
- Lofi: quitado el siseo de vinilo en bucle (el ruido blanco de fondo).

## v161
- Favores que caducan: al pasar `fin` (24 h por defecto) el cliente pierde confianza y se guarda en `encargos.plantados`; `mostrarPlantado()` enseña un diálogo con su foto y una frase tipo «Vale, pues nada…» (PLANTADO por cliente). Visto por móvil en localStorage `hogar-plantados`.
- Cámara: «🏢 Ver vuestras plantas» (verPlantasEdificio → camaraIso.vistaPlantas(y, alto)) centra el edificio en el rango de plantas vuestras (bajo/salón/plantas/azotea) con la torre visible. «Volver al piso» desde el mismo menú.
- Obras: ya no se compran habitaciones por tipo (Dormitorio, Cocina, Baño…: ocultas con OBRAS_VISIBLES); arriba sale «🏢 Comprar una planta» (plantaLibre(): siguiente de ORDEN_PLANTAS, luego la azotea) que abre comprarPlanta.
- Pruebas: /tmp/rep r94–96 (pingüino), r98–99 (regadera), r100 (favor plantado), r101 (cámara plantas + obras).

## v162
- Iconos nuevos (/tmp/ico/hacer.py los genera con PIL): icon-192/512 (casita con corazón sobre degradado melocotón-rosa), maskable-192/512 (con margen, purpose maskable en el manifest), apple-180, favicon-32 y badge-96 (silueta blanca sobre transparente). Las notificaciones usan badge-96 → en Android ya no sale el cuadrado blanco en la barra.

## v163
- Gato propio hecho con Meshy: assets/gato/gato.glb (15k tris, 43 huesos, clips Walking, Running, cat_idle, cat_idle1, cat_idle2). Optimizado con /tmp/gato/opt.py (texturas a 1024 JPG, fuera metallic-roughness → 4 MB). Originales de Meshy en Documents\nuestro-hogar\assets\gato\meshy\ (solo en el PC, no en git).
- ESPECIES.gato lleva `glb`, `alto`, `giro: π/4` (el modelo viene girado 45°), `crece: 7` días, `huesos` y `clips` (clave del juego → [clip, velocidad]). modeloMascota.modeloPropio clona con SkeletonUtils; si el GLB falla se usa el Kenney de antes.
- Crecer: crecimiento() = 0.5 + 0.5·madurez (madurez = edad/crece) y la cabeza se escala ×(1 + 0.4·(1−madurez)) tras el mixer → bebé pequeño y cabezón. Quieto alterna idle0/1/2 cada 5–12 s.

## v164
- Gato: 4 animaciones nuevas hechas en Blender (Documents\nuestro-hogar\assets\gato\meshy\gato_animaciones.blend, texto `gatoutil` con las poses sentar/tumbar/dormir/comer): cat_sit, cat_lie (en hogaza), cat_sleep (cabeza agachada, respira), cat_eat (cabeza al suelo, mastica). Exportado a gato_anim_full.glb → opt.py → assets/gato/gato.glb (3,4 MB, 9 clips).
- Mascotas (solo `partes.propio`): dormir → sleep, sofá/tumbado → lie, comer → eat, caca/pis/agacharse → sit. En reposo alterna idle0-2 y a veces se sienta (idle3) o se tumba (idle4) un rato más largo.

## v165
- Gato cambiado por uno estilo juguete de vinilo (Meshy, 6k caras, rig cuadrúpedo de 51 huesos, nombres distintos al anterior). Fuente en Documents\nuestro-hogar\assets\gato\meshy2\ (gato2_rig_original.glb, gato2_animaciones.blend con texto `gato2util`: sentar/tumbar/dormir/comer + buscar() de ángulos de patas). gato.glb queda en 1,3 MB.
- ESPECIES.gato: giro 0.5 rad, alto 0.42; cabeza de bebé ×(1 + 0.22·(1−madurez)) porque este ya es cabezón.
- Truco para bajar de Meshy desde el navegador de Claude: la petición `asset-url?...includeRiggedCharacter=true...` devuelve la URL firmada del GLB y se descarga desde Blender con urllib.

## v166
- 6 animaciones más del gato hechas en Blender (gato2util: estirar, saludar, lamerse, panza, saltar, acechar): cat_stretch, cat_wave, cat_groom, cat_belly, cat_jump, cat_pounce. gato.glb 1,5 MB, 15 clips.
- Estados (solo partes.propio): saludo → wave, feliz/saltito/vueltas → jump, jugar/cola → pounce, truco → belly (panza arriba), rascar/sacudirse → groom. En reposo a veces se estira (idle5, 3,75 s) o se lame la pata (idle6, 6 s).

## v167
- Animaciones del gato corregidas al suelo: al grabar en Blender cada fotograma se ajusta con la malla evaluada (minz) para que el punto más bajo toque el suelo (panza arriba flotaba 5 cm). Las de Meshy que se hunden un poco se compensan en el juego con `ESPECIES.gato.desfase` (por clip, suavizado en m.desfaseY).
- Subirse a muebles: `alturaReal(mueble, x, z, porDefecto)` lanza un rayo hacia abajo sobre el mueble para saber la altura real de la superficie (superficie(), alSofa, cama de mascota). Si sale algo raro, usa la tabla SUBIBLE.
- Comportamientos nuevos del gato (raros): `cazar(m)` crea un bichito (crearBicho) que corretea, el gato lo mira, se acerca, acecha (pounce) y se lanza deslizándose hasta él; `empujar(m)` va a un objeto pequeño cercano y le da manotazos (cat_swat): el objeto tiembla y se desplaza un poco y vuelve (empujarVisual/actualizarEmpujes, solo visual). La trastada de tirar cosas ahora va precedida del manotazo.
- Estados mapeados: sentado/bostezo → sit, estirarse → stretch, acicalarse → groom, manotazo → swat, acechar → pounce.

## v168
- Solo gato de momento: `ACTIVAS = ['gato']` / `activa(id)` en mascotas.js. Refugio, mostrador, ruleta (vales de zorro/panda/pingüino fuera del pool), álbum y adoptar() solo admiten el gato. Las mascotas de otras especies que ya hubiera no se borran: se «aparcan» (`GestorMascotas.aparcadas`) y se siguen guardando en serializar() para recuperarlas cuando se reactiven.
- Gato a 3000 monedas (`ESPECIES.gato.precio = 3000`).
- Cabeza sin atravesar nada: `evitarCabeza(m)` cada fotograma (solo partes.propio, no encima de muebles ni saltando) mira el hueso de la cabeza + morro + lados; si entra en una celda bloqueada (mueble) o pasa la pared, empuja al gato hacia atrás lo justo.
- Para el gato propio se anulan los meneos procedurales del cuerpo (rotaciones, saltitos, giros) porque ya los hace la animación.
- Gato: animación nueva cat_tailchase (persigue su cola dando vueltas) para los estados cola/vueltas; maullidos sintetizados (`sonido.maullido`) de vez en cuando (más si tiene hambre, más agudo de bebé) y tras cazar; ronroneo (`sonido.ronroneo`) al acariciarlo, y se sienta.

## v190
- Avisos con calma (ui.js): los diálogos y avisos que salen solos (sin que hayas tocado nada en 3 s) van a `colaAuto` / `colaAvisosAuto`. Nada automático en los primeros 20 s tras entrar y 30 s entre diálogos automáticos. `prisa: true` en `ui.dialogo` lo salta (bienvenida, primer Pilar, ampliar).
- Llamadas: las que pasan mientras no estás se marcan como perdidas (📵, con «hace X h») y ya no suenan todas al entrar.
- Periódico: solo las noticias del día. Las trae una paloma (js/paloma.js, capa 2) que se posa en la repisa exterior de la ventana (crearRepisa, también en las ventanas extra). Al tocarla se abre el periódico.
- Ascensor con cabina móvil (sala.js): `cabina`, `usarAscensor(fn)` (cola), `moverCabina(y, seg, pasajeros)`, `puertasAsc`, `esperarAsc`, `cabinaAqui`. Las visitas llegan subiendo en la cabina, salen rectas (umbral → dentro) y al irse entran y la cabina baja.
- Reparto: los drones se guardan en js/drones.js (EntregasDron). js/entregas.js nuevo: el repartidor (Kenney male-f con gorra) sube en la cabina y apila los paquetes dentro (máx. MAX_PEDIDOS = 4 pedidos entre de camino y en el ascensor). Al coger un paquete vuela a la mochila (`ui.volarAMochila`), sin abrir el inventario. Si hay una visita esperando en la cabina, el repartidor espera.
- Gemas (`estado.gemas`, pill 💎): logros +2, misiones del día +1, racha diaria +2, subir de nivel +3/nivel. Sirven para traer pedidos ya, limpiar todo al instante y cambiar por monedas. Panel de pedidos (`abrirPedidos`) y de gemas (`abrirGemas`), también en Más.
- Partida nueva: el colchón sale fuera de la puerta del ascensor y `sacarDelAscensor()` recoloca cualquier mueble que quede en la zona vetada. Teléfono por defecto rojo y en x −0,05.
- Recompensa visible: `juegos.ponerPremio(texto)` o `extra.premio` / tercer parámetro de `minijuegos.jugar`. Sale en la intro y en una pastilla en la cabecera del juego. Limpiar suciedad da 6 🪙, reparar 20 🪙 y el cristal 10 🪙. `xpDe(evento)` calcula la XP que se muestra.
- Quitado: la sorpresa de la nieve con su minijuego, el taller (reciclar/fabricar) y la terraza (las obras de terraza y ampliarla; las partidas con terraza pasan lo que había en ella al inventario).
- Modelos: martillo centrado y cafetera nueva en Blender → assets/modelos2.glb (se carga después de modelos.glb y lo sobrescribe). Muelles del zarpazo de alambre en espiral (TubeGeometry).
- Fregar: pincel más grande, más fuerza y `rematar()` limpia los restos con brillos cuando queda poco.
- Zarpazo: obstáculos en las esquinas de las casillas (ninguna casilla queda tapada); cama elástica y lámpara fuera de la alfombra. El gato vuelve a sentarse tras el manotazo.
- Papel pintado cuenta como pared pintada (`sala.paredesPintadas()`).
- Tienda (tienda3d.js): sin mostrador; Pilar grande a la izquierda y una peana a la derecha con el objeto elegido en grande. El bocadillo de Pilar se coloca encima de su cabeza. Sin reservas. El robot friegasuelos sale en Básicos. Color a medida con la paleta 🎨 de la ficha: ×1,4 y llega en 24 h.
- Acogedor fuera del HUD (ahora en Más). Ampliar con flechas (`abrirAmpliar`): +1 m hacia el lado elegido, moviendo muebles, objetos de pared y cuadros. `estado.tamSalon` / `estado.tamPlantasDim`. Niveles por área en AREA_NIVEL.
- Cambio de planta: el edificio ya no se desliza; la cámara se desplaza (`camaraIso.desfaseY`). La luz cálida se actualiza cada fotograma (antes tardaba hasta 20 s). La azotea tiene ascensor y las barandillas se ocultan del lado de la cámara.
- Fiesta: solo en vuestro piso; los invitados se colocan sin pisar muebles; barra de progreso (40 s) y minijuego de atender lo que piden (🍕🥤🎵…) que cuenta en las estrellas.
- Mascotas por planta: `m.hab`, `mascotas.ausentes`, `ponerPlanta(hab)`. js/viajes.js: los gatos se van a otra planta (o a la azotea) por el ascensor o por la ventana y vuelven igual; en «Vuestras mascotas» se puede llamar a las que están en otra planta.

## v189
- **Heladería (trabajo):** al completar un helado o estropearlo, `nuevoPedido` iba con 200–250 ms de retraso. Mientras tanto `pedido[llevo]` era `undefined`, y la siguiente bola que caía hacía `SABORES[undefined]`, lo que rompía el bucle y colgaba el juego. Ahora hay una bandera `cambiando` (no se cogen bolas mientras se cambia de pedido) y el sabor que cae tiene un respaldo (`pedido[llevo] || elegir(claves)`). Al terminar el turno cambia el texto de arriba. Probado con un bot de principio a fin.
- La madre ya no sube en el ascensor: se quita de `VISITANTES` en `vida.js` (se colaba ahí aunque no estuviera en los eventos).

## v188
- **Parpadeos (z-fighting):**
  - Polvo del cristal de la ventana principal a z 0,022: estaba en 0,03, justo en la cara del travesaño del medio.
  - Grietas del cristal y de la pared, y manchas de humedad, cada una con un pequeño desfase y `renderOrder` para que no se peleen entre ellas.
  - Ventanas de los pisos de abajo (`pisosVecinos`): los marcos se meten 3 cm en el hueco, así que las caras de la fachada (jambas, alféizar y dintel) ya no coinciden con las del marco. Los balcones llevan un marco inferior fino.
  - Ascensor: la pared del fondo de la cabina cabe entre las laterales, que antes se solapaban en las esquinas. El techo de la cabina sobresale un pelín y la losa del suelo baja 3 mm.
- **Toques que abrían el minijuego directamente:** al tocar una mancha, el diálogo se abría en `pointerup` (modo 'rotar') y el click sintético del móvil caía en «Limpiar a mano». `tragarClick` ahora también cubre los modos 'rotar', 'mueble' y 'seleccion'.
- **Bicho que caza el gato (cucaracha):** se puede tocar para aplastarlo (`mascotas.tocarBicho` en la cadena `mundo`). Sale «🪳 ¡Bicho fuera!».
- **Terraza de la calle:** las mesas iban en `-D/2+1.2`, `0` y `D/2-1.4`, que con pisos estrechos se pisaban. Ahora van fijas en z −2, 0 y 2.
- **Coches:** antes de entrar en el cruce miran si hay un coche de la otra calle dentro de la caja del cruce y esperan si lo hay. En la simulación de 200 s pasan de 112 a 0 choques en el cruce; solo quedan solapes en el borde de reaparición, a ±70, fuera de cámara.
- **Gatos trepadores:**
  - `altoSubible()`: para gatos vale cualquier mueble (salvo plantas, lámparas, etc., según `NO_SUBIR`) con altura entre 0,22 y 2,3, medida con su `Box3`.
  - `recorridoArriba()`: si algo está demasiado alto (más que `salto`), busca un mueble vecino a media altura (`vecinos()`, a 0,6 m como mucho), sube ahí y luego salta al alto.
  - `bajar()` desde algo alto pasa primero por un vecino más bajo.
  - `saltarAVecino()`: desde arriba a veces salta a otro mueble cercano.
  - Saltos con perfil por bordes (`fraccionBorde`, `borde`/`bordeSale` en `m.salto`):
    - al bajar se mantiene arriba hasta salir del mueble y luego cae;
    - al subir alcanza la altura antes de entrar.
    Ya no atraviesan la cama. Se aterriza en la celda libre más cercana (`celdaJuntoCerca`).
  - Corregido que se hundieran mientras se agachaban antes del salto: el `encima` se suelta justo al saltar.
- **Gatos sociales:**
  - `discutir()`: cara a cara bufando (estado 'bufar', clip pounce), 😾💢, algún manotazo; al final uno se va ofendido 🙄.
  - `frotarse()`: se arrima a otro y va y viene a su lado (estado 'frotar', clip walk) ronroneando, 💕/😻.
  - `ronronear()`: tumbado, 💤 y sonido de ronroneo.
  - Los dos implicados quedan reservados (`ocupadoHasta`) para que otros no los interrumpan.
  - Al quedarse atascado junto al destino (otro gato en medio), si está a menos de 0,75 m se da por llegado y se ejecuta `alLlegar`.
  - `junto()` busca también diagonales y a 2 celdas.
- **Teléfono nuevo:**
  - De pared, de disco, como el de la captura: cuerpo con frontal inclinado, horquilla, auricular horizontal con copas, disco cromado con 10 agujeros y tope, y cable rizado de verdad (hélice sobre una curva).
  - Colores en `COLORES_TELEFONO` (negro por defecto, rojo, crema, menta, azul, rosa, mostaza). Se cambian con el botón 🎨 del menú del teléfono, se guardan en el objeto de pared (`r.color`) y se sincronizan.

## v187
- **Zarpazo:**
  - Estantería de 3,1 m (`ALTO`): el gato y el ovillo salen desde arriba del todo.
  - 4 muelles (`crearMuelle`, e 1.45 y patada 1.2), cama elástica (e 1.5), repisa de goma en la pared (e 1.1) y pouf más botón (e 1.15). Se quita el cojín, que frenaba.
  - Suelo con rebote 0,62 (antes 0,36) y paredes con 0,85.
  - 12 huecos de bloques, algunos altos, y salen 7 por tirada.
  - Cámara más alejada y alta. Tirada más floja para que no se salga.
  - La simulación dura hasta 12 s.
- **Hasta 3 partidas por persona** (`js/partida.js`, importado lo primero en main):
  - Cada hueco tiene su propio `localStorage`: el hueco 0 usa las claves de siempre y los huecos 1, 2 y 3 añaden el sufijo `@n` a todo lo que empieza por `hogar-`, salvo las claves globales (`GLOBALES`: cuenta, idioma, volumen…). Se hace parcheando `Storage.prototype`.
  - Para cambiar de partida se usa `cambiarHueco(n, accion)`, que guarda el hueco en `hogar-partida`, deja la acción en `sessionStorage` (`hogar-accion`) y recarga. `inicio.continuarAccion()` la retoma: `jugar` entra solo y `nueva` crea o se une.
  - El inicio con sesión muestra 3 tarjetas (`tarjetaPartida`): resumen de cada hueco, leído del `hogar-estado` de ese hueco, con «Jugar», «⋯» para salir de esa partida y «➕ Nueva partida».
  - En la vista `nueva` se elige 💑 En pareja o 🤝 Con amigos, y luego crear o unirse con código.
  - `cuenta.partidas[3]` sustituye a `cuenta.hogar`/`yo`, que ahora reflejan el hueco activo. Las cuentas viejas se migran solas (su casa pasa al hueco 0).
  - Cerrar sesión borra los 3 huecos. Olvidar una casa solo borra la suya (`borrarHueco`).
  - **Servidor:** `supabase/partidas.sql` es aditivo. Crea la tabla `partidas_extra` (huecos 1 y 2), `miembros_hogar()` y las RPCs `listar_partidas`, `asignar_partida` y `salir_partida`. También actualiza `asignar_hogar` y `salir_hogar` para contar a la gente de los dos sitios y no dejar entrar dos veces en la misma casa. **HAY QUE EJECUTARLO** en el editor SQL de Supabase: se dejó cargado en el navegador de Oliver, pero el modo automático no dejó darle a Run. Mientras no se ejecute, el hueco 1 sigue funcionando por `asignar_hogar` y los huecos 2 y 3 dan el error «aún no están activadas en el servidor».
- **Modo amigos:**
  - `estado.tipo` puede ser 'pareja' o 'amigos'. Se sincroniza, se elige al crear la casa y se puede cambiar en Ajustes («¿Con quién jugáis?»).
  - `js/amistad.js` es una capa de texto sobre el DOM (MutationObserver con reglas en ES y EN): «tu pareja» pasa a «tu compi», «misiones de pareja» a «en equipo», 💑 a 🤝, aniversario a «aniversario de amistad»… No toca `#inicio`.
  - `aplicarTipo()` se llama al cargar, al recibir datos remotos y al cambiar el tipo.
  - Las preguntas del día tienen su propia lista para amigos (`PREGUNTAS_AMIGOS`, 50).
- **Casero en vez de la madre:**
  - El evento 0 ahora es `casero` (personaje nuevo `casero`, Kenney male-d con traje). Viene cada 7 días y se alterna con la fiesta, que dura 5.
  - Cobra `alquilerCasero()` = 250 + 90·nivel + 60 por planta comprada:
    - con 80 o más puntos, la mitad y un ticket;
    - con 50 o más, el alquiler normal;
    - con menos de 50, el alquiler ×1,6 (multa).
  - Nunca deja las monedas en negativo. El chip de aviso es «🔑 Casero en X d».
  - La madre ya no sube en el ascensor: el tupper lo trae Sol. Las llamadas de encargos de mamá siguen igual.
- **Partida de pruebas** (hueco 3, `PRUEBAS`):
  - Se activa abriendo la web una vez con `?pruebas`, que guarda `hogar-pruebas`. Entonces sale la tarjeta «🧪 Partida de pruebas» en el inicio.
  - Es local, sin sincronizar, con 999.999 monedas y 999 tickets que se rellenan solos cada 1,5 s, y nivel 30 (40.000 de XP).

## v186
- Zarpazo más espectacular (se mantiene la mecánica de lanzar el ovillo; sigue siendo puro azar):
  - **Bloques ? flotantes:** cada tirada salen 5 de 10 huecos (`HUECOS_BLOQUE`), lucky blocks dorados en 3D que flotan y giran.
    - El ovillo choca con ellos en la simulación (`paso`, `b.vivos`): rebota hacia arriba y el bloque revienta con confeti y un texto flotante.
    - Cada bloque da un extra con `sortearBono`: 55 % +5, 30 % +10, 12 % +20 monedas, 3 % un ticket. Se suma al lanzar con `ev.alBonusZarpazo`.
    - Si rompe varios sale el cartel de combo (`.zp-combo`: «¡Combo x2!»…).
  - **Cámara lenta:** en el último tramo, cuando el ovillo va bajo, el tiempo va a la mitad y la cámara se acerca un poco y lo sigue. Hay temblor de cámara al romper bloques y al revelar el premio.
  - **Revelado:** de la casilla premiada sale un lucky block que crece girando, explota en confeti y suelta la miniatura del premio. Después se destapa la alfombra y sale el diálogo, que ahora tarda unos 2,3 s.
  - **El gato baja:** salta de la estantería hasta el ovillo, se queda mirándolo (saltando de alegría o sentado si es «nada» o -100) y vuelve a subir de un salto al reponer.
  - Textos de ayuda y de «Premios» actualizados.

## v185
- Mover cosas ya no da experiencia, para que no se pueda farmear:
  - Arrastrar una ventana, el teléfono o el cartel por la pared (`paredObjs.soltar`) ya no registra `reformar`, que daba 25 de XP sin tope. Moverlos con el modo «colocar» tampoco; solo cuenta al poner una ventana nueva.
  - Volver a colgar un cuadro que ya estaba puesto no registra `colgar-cuadro`; solo cuenta el primero.
  - `colocar` (poner algo del inventario) da 0 de XP, porque se podía guardar y volver a poner sin fin. Sigue contando para la misión diaria «Coloca 2 objetos»; la XP de comprar ya llega por `gastar`.

## v184
- La «Cocina con horno» (`cocina`) tiene fregadero, así que ahora cuenta como fuente de agua para llenar la regadera (`FUENTES_AGUA`).

## v183
- **Toques que no hacían nada (ascensor, plantas, etc.) en el móvil:** la acción se lanzaba en `pointerup` y abría una hoja; justo después el navegador táctil mandaba el `click` sintético, que caía sobre el fondo de la hoja (`ui.elFondo`) y la cerraba al momento. Ahora `controles` se traga el siguiente `click` (450 ms) que no vaya al canvas tras un toque en modo espera/mundo/paquete/mascota/etc. Comprobado con un toque táctil emulado: antes fallaba siempre, ahora abre siempre.
- Gotas de sed de las plantas: el sprite cuelga de la escena, no del mueble, así que `tocarIcono` no encontraba la planta. Ahora usa `sprite.userData.mueble`.
- Gato: `cat_stretch` dura 3,79 s y «estirarse» duraba 1,8–2 s, así que se cortaba a mitad y pegaba un salto al volver al idle. En `accion()`, para el modelo propio, estirarse dura al menos 3,7 s.
- Interfaz de arriba (pastillas de monedas, nivel, pareja, habitación, flechas de planta) sin fondo blanco: texto blanco con contorno oscuro.
- Regadera:
  - Modelo 3D nuevo: cuerpo cónico metálico, base, banda dorada, borde, asa arriba y atrás, pitorro afinado y alcachofa plateada.
  - En el minijuego de regar se dibuja una regadera nueva: degradado de volumen, alcachofa con agujeritos, asas, banda, agua por arriba y ventanita con el nivel. Las gotas salen de la alcachofa.

## v182
- Ascensor: el menú de plantas solo se abre al tocar las puertas, no la cabina, el techo ni la torre de abajo.
  - `vida.tocable` mira el primer objeto visible que toca el rayo y exige `userData.puertaAsc`.
  - Las hojas de la puerta lo llevan, y además hay un `toquePuerta` invisible (colorWrite false) que tapa todo el hueco.
  - `toquePuerta` cuelga de `ascensor` y no de `ascAlto`, así que también funciona con la pared del ascensor oculta al girar la cámara.
- Toques que «no salían»: en modo `mundo` (ascensor, avisos, visitas…) el dedo puede moverse hasta 16 px sin que se convierta en girar la cámara (antes eran 8 px), y al soltar ya no se exige otra vez el umbral de 8 px.
- Drones: al abrir un paquete o al llegar uno nuevo, `entregas.recolocar()` reparte los que esperan entre los huecos más centrados, sin cruzarse (se ordenan por lado). El que se queda solo se va a la ventana, al centro. Los que ya se están yendo no vuelven.

## v181
- Edificio: máximo 4 plantas (Bajo, 1ª, 2ª y 3ª, que es la del salón y la más alta) + azotea. `TECHO_EDIFICIO = 3`, `ORDEN_PLANTAS = [2, 1, 0]`, `PLANTA_AZOTEA = 4`. `asegurarPlantas` recoloca las plantas antiguas por encima de la 3ª en huecos libres (si no hay, se quedan donde estaban y el edificio crece para ellas). La torre de `edificio.construirTorre` llega hasta la 3ª con el pretil de la azotea encima.
- Vista «Ver vuestras plantas» rehecha:
  - `edificio.verPlantas(true)` reconstruye el edificio con todas las plantas de abajo con interior (`verTodas`, desde la 1ª).
  - No se ve nada por encima de la planta en la que estáis.
  - El enfoque del efecto maqueta cubre todo el edificio.
  - Cada planta lleva un cartel nítido (`cartelPlanta`): las vuestras con icono y nombre, y las que no tenéis en oscuro con un candado y «Bloqueada · se vende». Los carteles van en la capa 5, con su propio pase de render.
  - Sale un botón «🏠 Volver al piso» (`#salir-plantas`).
  - En cuanto la cámara deja de estar lejos (Centrar, cambiar de planta…), `salirVistaEdificio()` lo quita todo. Antes la torre y los carteles se quedaban puestos.
  - Al pasar a «Ver desde la calle» ya no salen carteles, solo la torre.
- Ascensor: el tramo de la torre de cristal por debajo del suelo (`ascBajo` y las bandas) va en la capa 2, la del edificio, así que se tapa con las plantas de abajo en vez de traspasarlas. `sala.fondoAscensor(planta)` lo estira o encoge hasta la calle según la planta (en el bajo no hay tramo).
- Menú inferior (`#lateral`) sin el fondo blanco: botones flotantes con iconos en losetas de color con relieve y textos blancos con sombra. El botón de Trabajar lleva un borde translúcido.

## v180
- Arrastre de cosas de pared (teléfono, ventanas, cartel, cuadros): antes se quedaban en la última posición válida («se ponía al lado»). Ahora `arrastrar()` apunta `sel.malo` (y `sel.enPuerta` si choca con `sala.zonaPuerta()`), y si sueltas en un sitio no válido `soltar()` lo devuelve a `sel.orig` con aviso («🛗 En la puerta del ascensor…» o «Ahí no cabe, vuelve a su sitio»).
- Revisado: los muebles del suelo ya volvían a su sitio (`gestor.soltar` recoloca en `x0/z0` si `tmp` no es válido) y lo nuevo del inventario vuelve al inventario.

## v179
- Ascensor: la puerta y el suelo justo delante (2×2 casillas, `gestor.ponerVetadas` desde `vetarAscensor()` en main) están vetados. `apoyo()` devuelve `vetado:true` y el aviso es «🛗 Delante del ascensor no se puede poner nada».
- En modo mover/colocar (rejilla visible, arrastrando un objeto de pared o colocando un cuadro), la zona vetada del suelo y la puerta (`sala.marcarPuerta`) se pintan con rayas rojas (`texturaVeto()`).
- Los objetos de pared y los cuadros tampoco se pueden poner sobre la puerta: `sala.zonaPuerta()` entra en `paredObjs.rectangulos()`.
- Zarpazo: las 16 casillas de la alfombra son cajas sorpresa «?» doradas (tipo lucky block) que no dejan ver el premio. Se barajan en cada tirada (también justo al lanzar), así que es puro azar y solo queda la gracia de lanzar. Al caer se destapa la casilla premiada y, a los 0,65 s, el resto (atenuadas) un momento; en `reponer()` se vuelven a tapar.

## v178
- La ruleta pasa a ser **el zarpazo del gato** (`js/zarpazo.js`, overlay `#zarpazo` con su propio renderer; el bucle principal no pinta mientras está abierto vía `juegoTapando`). Escena 3D: estantería con libros y el gato (modelo GLB real, clips sit/swat/jump) arriba con un ovillo; obstáculos con física propia (pouf botón, muelle con rebote 1.3 y empujón aleatorio, dos tazas, lámpara de pie, balda inclinada con maceta, cojín). Alfombra 4×4 con las 16 casillas `REPARTO` (índices de SEGMENTOS: 2× m20, raro, nada, común, m60, m10; 1× ticket, -100, épico, legendario), barajadas en cada zarpazo y pintadas en canvas con los iconos de premio. Arrastrar hacia abajo = fuerza, a los lados = dirección (tirachinas), con puntitos de trayectoria de los primeros 0,5 s. Al soltar se simula toda la física (dt 1/240, ruido ±4 % y ±2°), se paga y se cobra con `alGirar(casilla)` y luego se reproduce; al parar brilla la casilla y sale el diálogo de siempre (`alFinGiro`). Si el ovillo se queda en la estantería, empujón. Mediana 3,2 s, máximo 9 s.
- `alEstadoRuleta` devuelve también monedas y nombreGato; `alGirar(indiceForzado)`. Textos de ruleta → zarpazo en menús, misiones, noticias, álbum, experiencia, logros y diálogos; icono nuevo (ovillo + pata). La hoja vieja `#ruleta` queda solo como reserva si falla la carga.
- Vender: 1/4 del precio (antes 1/12).
- Envíos: lo pequeño (materiales y muebles de 1×1) tarda 60 s fijos (`esPequeno`).
- Gatos más grandes: alto 0.74 y crecimiento 0.68 + 0.32·madurez.
- Luces: lámparas 1,8× más intensas, alcance 6 y halo aditivo (sprite sin raycast, creado después de medir el alto); emisivos ×2,2; luz de techo de noche 4,2·k con alcance 2× la sala. Copos de la nevada: textura de copo de 6 brazos, tamaño 0.16, sin niebla ni tone mapping (blancos de verdad).
- El catálogo sigue siendo solo informativo (se compra en el mostrador).

## v177 (tras la partida de prueba completa)
- Guía paso 5 (arrastrar): el bocadillo va arriba (`arriba: true`) y ya no tapa la tabla. Al empezar a arrastrar algo del inventario, `#barra.arrastrando` lo recoge dejando 58 px: antes solo se podía soltar en la mitad de atrás de la habitación (sobreBarra cancelaba).
- Ascensor: tocarlo funciona aunque haya una visita pendiente (antes no hacía nada). La visita espera en el ascensor de la planta en la que estéis (`vida.puedeVisitar()` = ascensor visible), no solo en el salón.
- Mientras la guía está activa no salen sorpresas, averías ni visitas nuevas (`window.__guiaActiva`).
- Cuadro eléctrico: candidatos [2.35, lim, −0.6, 0, …] para no pegarse al teléfono en salones de 4 m.
- Textos: «¡El bajo es vuestro!», compra de planta sin «5×5 como vuestro primer piso», «Sin conexión» en vez de «Desconectad@», y los resultados de mamá/fiesta ya no dicen cantidades que no cuadran con `paga()`.

## v176
- Desempate de turnos: `reclamar` emite {c, t, d} y apunta `mios`. Si llega un reclamo de la pareja para una clave que reclamé hace < 6 s, `recibirReclamo` decide: si las horas difieren más de 1,5 s gana la más antigua; si no, gana el dispositivo con id menor. El que pierde recibe `ev.turnoPerdido(c)` → main `perderTurno`: cierra minijuego/juego/intro y el diálogo abierto desde el reclamo, ejecuta los `alPerderTurno` (paquete: quita del inventario lo que añadió; tesoro: quita objeto y 50 monedas) y avisa «se te ha adelantado por un pelo».
- Cobro único: tras cada minijuego/diálogo con turno se mira `turnoPerdido(clave)` antes de dar nada (limpieza, reparación, ventanal, avería, encargos, visita). Test lógico /tmp/tsync.mjs.

## v175
- Turnos instantáneos: `sync.reclamar(clave)` ya no consulta la red. Si por el canal en directo ha llegado un 'reclamo' de la pareja para esa clave (últimos 10 min, sin 'libera') devuelve false al momento; si no, emite el reclamo por broadcast (y lo guarda en mensajes sin esperar) y devuelve true. El primero que toca lo hace. `liberar` también emite 'libera' por broadcast.

## v174
- Ascensor rehecho: torre de cristal con columnas, bandas por planta, guías, techo, maquinaria con rejilla y baliza; cabina de madera con espejo, pasamanos y botonera; losa con alfombra (siempre visible). Hueco 0.94 (MEDIO_HUECO 0.47), hojas de 0.44 que se esconden enteras dentro del muro, marcos sin caras coplanarias con la pared (antes parpadeaba el lado que toca la pared) y puerta a 1 m de la esquina. TODO lo alto, incluido el hueco hasta la calle, va en `ascAlto` y se oculta cuando la pared 2 se baja al girar. pisosVecinos no pone ventanas en la cara x− donde está la torre.
- Gatos: ya no arañan muebles ni dejan marcas; solo usan el rascador o la torre si la hay. Las marcas y contadores viejos se borran solos (bucle lento de usos). Quitado reparar y la venta a mitad. Trucos de noticias actualizados.
- Quitado el gatito callejero de las sorpresas (si había uno activo se quita).
- Drones: cada dron tiene su hueco fijo (`d.slot`, el primero libre) y ya no se cruzan al irse otro; separación 1.4 y filas de 5 a +1.05.
- Iconos 3D más grandes (exclamaciones ×1.35, gota de sed 0.42) y tocables: `tocarIcono(rayo)` en el modo 'mundo' busca el sprite más cercano al rayo y hace lo suyo (visita, avería, teléfono, paquete, regar la planta con `usos.regarDirecto`, o abre el mueble).
- sync.reclamar: si la pareja no está conectada ya no espera a la red (antes cada toque a visitas, paquetes, gatito… esperaba 2 peticiones); si está conectada, como mucho 1,5 s.

## v173
- Ascensor (sala.js): cabina fija pegada a la pared 2 (x−), fuera del piso, con hueco de puerta descentrado (`userData.huecoX`, construirTramos y enHueco lo soportan) a z = −(fondo/2 − 0.85). Puertas de cristal correderas (`puertaAscensor(abrir)`), hueco del ascensor hasta la calle, techo y maquinaria. La parte alta (`ascAlto`: paredes, puertas, marco, indicador) se oculta cuando la pared 2 está bajada por la cámara. `ponerAscensor(!enPiso())` en aplicarTam; se recoloca al redimensionar y se quita en modo exterior. `posAscensor(dentro)`.
- Visitas (vida.js): esperan dentro del ascensor (20 min). Al tocarlas se abren las puertas, entran andando a un sitio libre junto a la puerta (`sitioDentro` con libreChoque) y luego sale su diálogo. `visita.dentro` se guarda. A falta de 4 min: aviso «se está cansando»; al caducar sin abrir: «se ha cansado y se ha ido». Al llegar se avisa a la pareja por push. Tocar el ascensor vacío abre el ascensor de plantas (`abrirHabitaciones`). Visitante a escala 1 (antes 1.25).
- Gatos y personas: main pasa `mascotas.obstaculos` (visitante, limpiadora, robot) y el gato que anda los trata como otro gato: se para, rodea o abandona (ya no corre en el sitio).
- Cuadro eléctrico de la avería: `vida.xCuadroLuz()` lo coloca dentro de la pared 0 según su largo y lejos de la ventana (antes x fija 2.35 se salía en pisos pequeños).
- Drones esperando: separación 0.9 entre ellos y filas de 5 más arriba y más fuera (antes 0.45 y se metían uno dentro de otro).
- Primera planta del edificio: 3000 (×1.5 por compra).
- Noticias (js/noticias.js): cada día una oferta real (rota planta −25 %, ampliar −20 %, reforma −20 %, ruleta −50 %; `multOferta(tipo)` aplicada en precioPlanta, precioAmpliar, casa2.precio y costeTirada) y 6 noticias más repartidas por el día (8:00, 10:00, 12:30, 15:00, 17:30, 20:00, 22:00): trucos «¿Sabíais que…?» (~120, en orden barajado sin repetir) y noticias del barrio (~45). Teléfono: fila «📰 Noticias» cuando hay nuevas y botón 📰 Noticias; hoja con Hoy/Ayer…, NUEVA y botón para ir (ruleta, reformas, ascensor, tienda). Aviso suave cuando llega una mientras jugáis. `localStorage hogar-noticias-vistas`.
- Push programados al ocultar la app (`programarRecordatorios`, con clave y se cancelan si ya no tocan): visita que se cansa, gato con hambre (hambre baja 4/h), favor a 3 h de caducar, plantas con sed (agua + 20 h, entre 10 y 22 h), oferta de mañana a las 10:30 y «no perdáis la racha» mañana a las 20:45 (solo para quien no ha entrado). avisos.js: `programar(..., para)` y `cancelar`.

## v172
- Giro de cabeza 360° (causa real): el PropertyMixer de Three solo vuelve a escribir un hueso si su valor cambia; en poses fijas (sit, lie…) no reescribía neck2 y la rotación de mirar a los lados/mirar a la cámara se acumulaba cada fotograma (medido: −22 rad en 25 s). Ahora se guarda p.cuelloBase tras mixer.update y se restaura antes del siguiente update. Test r136.
- Personas (Kenney) más pequeñas: escala 1.45 → 1.15 (signo ❗ del visitante a 1.05).
- Escaparate del menú principal: solo salen las mascotas activas (ahora solo el gato).

## v171
- Giro de cabeza raro: el clip de Meshy cat_idle1 hacía girar la cabeza en círculo (yaw ±0,8 y pitch ±0,9 con saltos) y cat_idle2 la movía a tirones. Ya no se usan: idle1→cat_idle 0.8, idle2→cat_sit 0.8, dance→cat_jump, gesture-negative→cat_swat 0.8 (desfases quitados). Medido con r132 (eje frontal de la cabeza por clip).
- Mirarte: al tocarlo, durante 4 s (6,5 si estaba dormido) gira neck2 para que la cabeza apunte a la cámara real (sube la mirada). p.ejeCab = eje local de la cabeza que apunta al frente, calculado la primera vez con walk/sit/idle0 al 100 %. Peso m.pesoCam suavizado, máximo 1,1 rad.
- Gatos juntos: los quietos usan radio ×1.33 (se separan suave a ~0,59) salvo si hay otro andando a menos de 1 m; el que anda (estado andar/correr, aunque esté parado) tiene peso 1 y los quietos 12. libreChoque comprueba también 4 puntos a 0.6·r (no empuja contra paredes/muebles). evitarCabeza evita también la cabeza y el cuerpo de otros gatos quietos (empuje máx. 0,03 por fotograma y solo si el sitio está libre).

## v170
- Choques entre gatos: radio 0.15·crecimiento·alto/0.42; el que está quieto pesa 6 y el que anda 1. Si un gato que anda tiene a otro delante (dist < 1.1·suma de radios y dot > 0.45) se para en vez de empujarlo (`tapado`); a los 0,35 s recalcula la ruta bloqueando la celda del otro (m.rodeo) y si a los 1,2 s sigue tapado abandona el trayecto. Ya no se arrastran ni siguen empujando contra un tope.
- evitarCabeza no actúa mientras anda con ruta (antes podía dejar al gato andando en el sitio para siempre junto a esquinas).
- Gatos más grandes: alto 0.62 y el bebé empieza en 0.6 (crecimiento 0.6 + 0.4·madurez).
- Quitado perseguirse la cola (acción cat_tailchase borrada en Blender; 'vueltas/cola' usan jump y la opción de cola hace acicalarse). La mirada a los lados solo en quieto/sentado/mirar, más suave (dt·3) y limitada a ±0,6 rad.
- Arañar: nueva acción Blender `cat_scratch` (gato2util.aranar, de pie con las patas alternando) → clip 'scratch', estado 'aranar'. `aranar(m)`: si hay rascador o torre-gato va siempre ahí (sin daño); si no, va a un mueble de ARANABLES (prefiere uno ya arañado), se pone en una celda de enfrente (`celdaFrente`, solo ortogonales) mirando a la cara del mueble. Cada arañazo suma datos.aranazos; a los 3 se guarda datos.marca {cara, x, z} y aviso «Compradle un rascador». usos.marcaGarras dibuja 4 rayas oscuras en la cara del mueble más cercana al gato (se reconstruye en el bucle lento). Con marca se vende por la mitad y aparece «🪚 Reparar arañazos · max(40, 20% precio)». Sonido 'aranar' (ruiditos rápidos).

## v169
- Tarro de preguntas: `diaPregunta()` crea/valida la de hoy; si la de hoy está sin responder y repite una de otro día (pasaba con el código viejo, que usaba el día UTC: entre las 00:00 y la 01:00 creaba la de hoy con la de ayer), se cambia. siguientePregunta compara textos normalizados (sin tildes/signos). En aplicarRemoto, si las dos versiones de un día tienen distinta pregunta gana la que tenga más respuestas o la que no esté repetida.
- Gato más grande (alto 0.52); la protección de cabeza y los desfases escalan con alto/0.42.
- Cabeza recta: el modelo de Meshy tenía la cabeza girada 38,9° respecto al cuerpo. En Blender se ha aplicado a TODAS las acciones `rot('neck1', U, -38.9)` fotograma a fotograma (marcadas con `cabeza_recta`; CABEZA_RECTA en gato2util). giro 0.6. En el juego mira a los lados de vez en cuando girando neck2 en el eje Y del mundo (m.yawCab, solo en estados tranquilos o 'mirar').
- Ventana/cartel: el rebote al tocar ya no se acumula (escala base guardada en userData.escalaBase y animación con ficha animToque).
- Calle: el coche de policía/ambulancia salía un fotograma en el centro (se añadía en el origen y sin la capa 2 hasta el siguiente fotograma). Ahora se coloca y se pone en la capa 2 al crearlo; los corredores se ocultan 0,15 s.
- Gato al tocarlo: `mirarte(m)` se sienta mirando a la cámara 2,5–4 s (a veces maúlla) y luego sigue; si duerme, se despierta (se estira y te mira). Se mueve menos (pasear/curiosear/subirse con menos peso, se sienta y tumba más rato), velocidad variable por trayecto (m.ritmo 0.5–1.1, también la animación), siestas largas (`siesta`, 45–120 s mínimo, la energía sube más despacio en gatos) y peleas entre gatos (`pelear`: se acerca, manotazos mutuos con 💢😾💥 y bufido, uno sale corriendo).

## v191
- HUD: la píldora de gemas ya no tiene caja. Menú de cámara semitransparente. Cualquier gasto (monedas, gemas, tickets) se apunta con `ui.anotarGasto` y al volver al piso sale en rojo debajo del contador, desvaneciéndose (`.gasto-flota`).
- Menú de opciones de un objeto: se escala con `--esc` y hace wrap para no salirse nunca de la pantalla (arcade incluida).
- Tienda: la cámara 3D encuadra el objeto entero en la zona libre entre cabecera y lista (`escena3d.zona`). Los colores flotan encima del objeto expuesto (`#tienda-colores`, colocarColores) y el bocadillo de Pilar se aparta si choca. Fuera el «¿otro color?». Botones con texto (Deseos/Regalar/Proponer). Ofertas claras: precio tachado, precio nuevo y -X%.
- Lista de deseos: cada deseo guarda `t`. `mostradorActual({ deseados })` empuja un poco (30 %) los deseados de periodos anteriores (no cambia el mostrador del periodo en curso). `revisarDeseosMostrador` avisa con Pilar una vez por periodo si sale algo de la lista; recordatorio push `r-deseo` para el siguiente cambio. Truco fijo del periódico cada 3 días (TRUCO_DESEOS).
- Ofertas del día visibles: banner `.oferta-banner` en ascensor y reformas, `htmlPrecio(nuevo, viejo)` (tachado + -X%) en plantas, flechas de ampliar, reformas y zarpazo.
- Regadera: herramienta (`info.herramienta`) que se arrastra desde el inventario; sobre un grifo (FUENTES_AGUA, cocina con horno incluida) lanza el minijuego de llenar, sobre una planta riega. En el inventario sale «💧 Llena / XX% / Vacía» con barra azul.
- Jardín: ahora es la azotea con césped (`estado.azoteaJardin`, `exteriorDe`). Pide haber comprado la azotea. El ascensor también funciona en exteriores (valla con hueco).
- Obras → «Comprar una planta» abre el ascensor (misma interfaz).
- Flechas de ampliar: chevrones SVG blancos sin fondo, orientados según la normal de cada pared proyectada en pantalla (giran con la cámara).
- Ascensor: si la pared 2 mira a la cámara se ocultan `ascAlto` y las paredes de la cabina (`cabinaParedes`); quedan la base, lo que haya dentro y el cristal de las plantas de abajo (`ascBajo` y bandas ahora cuelgan de `ascensor`).
- Paquetes: se apilan dentro del piso junto a la puerta del ascensor (cuelgan de `sala.ascensor`, `sitioPila`). El repartidor sale hasta el umbral para dejarlos. Las visitas que entran o salen saltan la pila (`vida.saltarPaquetes`) con frases variadas.
- Zarpazo: confirmación antes de gastar ticket o monedas (`confirmarPago`) y «-1 🎟️ / -X 🪙» flotando. Al caer: se quitan los obstáculos de la alfombra (`sobreAlfombra`), se destapan todas las casillas, la cámara hace zoom fuerte al premio (`zoomPremio`) y el gato baja y se lleva el ovillo fuera de cámara (`llevar`); luego vuelve todo.
- Social (antes Amigos): pisos de vecinos para cada personaje (VECINOS en social.js: Mamá, Mateo, Sol, Dani, Pilar) con muebles colocados solos (`auto` en verHabitacionVisita). En cualquier visita salen marcas 💧 (regar con minijuego), 🧽 (limpiar con minijuego), 🕹️ (arcade en modo reto: `arcade.abrir({ nombre, record, alSuperar })`), 💬 (hablar con el vecino) y a veces ✨ una gema escondida solo para el visitante (`gemaHoy`, algunos días). Botón 🎁 Regalo (de la mochila; a amigos llega por sync, al vecino le devuelve monedas y a veces una gema). Las ayudas a amigos les llegan como aviso. Límites por casa y día en `estado.ayudas`.
- Minijuegos nuevos: `peces` (acuario y pecera: echar escamas hasta llenar a cada pez) y `canal` (tele con los gatos de espaldas y el mando: hay que dar con su canal favorito antes de que se enfaden). Si aciertas se quedan viendo la tele (`mascotas.verTele`); si no, se van (`huirDeTele`). La tele encendida suena bajito (`sonido.murmulloTele`).
- Maullido más flojo.

## v192
- Menú de partidas: sin caja blanca. La partida elegida sale como tarjeta grande + «¡A jugar!» (como cuando solo había una) y debajo una fila de huecos (`vistaPartidas`, `huecoVer`, `.ini-hueco`) para cambiar de partida o crear otra; la de pruebas también es un hueco.
- Robot friegasuelos: ya no se atasca con gatos cerca (cuerpo fijo en `evitarChoques`, llegada con tolerancia y detección de atasco en `mover`). Reacciones de gatos al salir el robot (`mascotas.conRobot`): susto y huida, perseguirlo a manotazos o subirse encima y viajar con él (`m.montaRobot`). `mascotas.forzarReaccion` para probar.
- Explicación con vídeo en todos los minijuegos: los de limpieza/casa ya no se saltan tras la primera vez (sigue la casilla «No volver a mostrar»). Vídeos nuevos (bot de Playwright en /tmp/pj/grabar.py, 320×400): limp-ventanal/llenar/regar/peces/canal, tender, entrenar, carrera, paseo, cocinar. Intro de bañar (`bano`). El dúo no lleva intro para no desincronizar.
- Mover cosas: con un mueble seleccionado, tocar el suelo lo mueve ahí; si no cabe se queda en rojo (`controles.pendiente`) y el botón de la barra de edición pasa a «🚫 No cabe»; Deshacer o seleccionar otra cosa lo devuelve. Lo mismo con ventanas/cuadros/teléfono en la pared (`paredObjs.moverA`, `marcarPendiente`, `devolverPendiente`), también arrastrando entre paredes.
- Tienda: categorías en rejilla fija de 4, colores sin fondo y más separados del objeto (+0,3). Música propia (`lofi` estilo `tienda`, más alegre).
- Sonido: bus `busPiso` en sonido.js para lo del piso (ambiente, gatos, tele, arañazos, ruido de ciudad). `sonido.ponerEnPiso(false)` en tienda, juegos, minijuegos, zarpazo, arcade, intros y foto. Ruidos de ciudad lejanos cada 45–155 s (`sonido.ciudad`: claxon, pitidos, derrape, sirena, moto).
- Coches de la calle con silueta de coche (perfil extruido, techo, cristales oscuros, paragolpes, pasos de rueda y llantas). `piezasCoche()` exportado para pruebas.
- Zarpazo: al entrar sale la pantalla de pago (`mostrarPago`: gastar ticket, pagar monedas o ver anuncio) y tras cada tirada vuelve a salir. Arriba a la derecha las monedas como en el piso y debajo los tickets; abajo solo «Premios». `alGirar(i, { conTicket })` respeta si se eligió pagar con monedas.
- Gato: nueva cat_sleep enroscado de lado (gato2util en Blender, `enroscado()` hecho en la sesión; exportado a gato2_anim_full_v192.glb → opt.py). URL `gato.glb?v=192`. Dormido ronronea bajito (`ronroneo-dormido`) y salen 💤/Zz.
- Caca: moscas animadas que revolotean (`crearMoscas`), las del modelo se ocultan.
- Toques: onda blanca donde se toca (`ondaToque`) y los iconos 3D (gota de sed, exclamaciones) hacen un pop antes de la acción (`pulsarSprite`).
- HUD: fuera el ⚙️ de arriba (Ajustes sigue en Más), nivel en la esquina y gemas debajo de las monedas. Pastilla de la pareja de ancho fijo y una línea, con botón redondo de chat.
- Historial de compras y mejoras (`estado.historial`, `apuntarHistorial`, `abrirHistorial`): se apunta desde `pista()` al gastar monedas y desde `gastarGemas`; reformas, despensa e inversión usan `window.pista`. En Más → Historial y desde la hoja de monedas.
- Regalo único de 🪙 2000 para la partida cuyo nombre de casa o jugadores contiene «albañil» (`regaloAlbanil`, flag `estado.regaloAlbanil`).
- Monetización (js/pagos.js): packs de gemas con dinero real (Google Play Billing vía Digital Goods API cuando sea TWA; si no, aviso «muy pronto», sin cobrar nada), anuncios recompensados con interfaz `verAnuncio` (modo `prueba` con pantalla de 5 s; `real` usa `adBreak` de H5 Games Ads) con límite diario: +2 💎 en la hoja de gemas (3/día) y tirada gratis en el zarpazo (2/día). Falta: verificar compras en servidor y dar de alta productos/ads.
- Periódico rediseñado como periódico de papel (`#periodico`): cabecera «La Gaceta del Portal», portada con titular, breves, consejos, anuncio de la oferta y el tiempo.
- Chat: frases rápidas, panel de emojis, textarea que crece, Enter envía, aviso «escribiendo…» por broadcast `escribiendo`, burbujas con colita.

## v193
- Mover muebles: con algo seleccionado, tocar fuera del piso cancela el movimiento (`moverSeleccionadoA` devuelve false fuera de los límites y se deselecciona/devuelve).
- Robot friegasuelos: también recoge cacas (`robot: true` en TIPOS.caca). Depósito de `DEPOSITO_ROBOT` = 16 (caca cuenta 2); lleno sale una ❗ en la base (`robotLleno`) y deja de salir hasta vaciarlo (tocar la ❗, tocar la base o «🗑️ Vaciar x/16» en sus opciones, `vaciarRobot`).
- Gatos dormidos: ojos cerrados con textura alternativa `assets/gato/ojos_cerrados.jpg` (pintada en Blender proyectando la curva sobre las UV de los ojos), cambiada en un material clonado por gato (`cerrarOjos` en modeloMascota.js, `ojosCerrados` en la especie). También parpadean y entornan los ojos en el sofá. Las «Z» ahora son sprites 3D que suben encima del gato (`actualizarZzz`). Ronroneo más fuerte (dormido 0,42, normal 0,7, filtro 260 Hz).
- Discusiones entre gatos más frecuentes y con sonido (`discusion`: gruñidos, maullidos graves y bufidos) + una discusión forzada cada 5–12 min si hay dos gatos libres (`tDiscusion`).
- Gatos asomados a la ventana (`asomarse`, estado `asomarse` con clip sit mirando a la ventana, 👀 y a veces 🐦/🦋 con `cotorreo`). Las ventanas las da `mascotas.ventanas()` desde main. Cuando llega la paloma un gato va a mirarla.
- Ruidos de los vecinos de abajo cuando la planta de abajo no es vuestra (`plantaAbajoAjena`, `ruidoVecinoAbajo`: fiesta, taladro, muebles, martillo) cada 7–16 min: sonido en `busPiso`, ondas en el suelo (`ondaSuelo`) e iconos saliendo del suelo; los gatos se asustan (`mascotas.asustarDelSuelo`: se despiertan, bufan, 🙀 y huyen o se suben a algo).
- Objetos de pared: los muebles ocupan pared solo donde están pegados de verdad (`paredObjs.contactosMuebles`: triángulos paralelos a la pared a menos de 9 cm, con área mínima, cacheado por mueble). La tele bloquea el mueble pero no la pantalla; lámparas, plantas, globo, espejo… no bloquean.
- Paloma: ❗ encima cuando está posada con el periódico (`paloma.aviso`), se puede tocar.
- HUD: tocar las monedas abre «Comprar monedas» (`abrirGemas('monedas')`, cambiar gemas por monedas primero) y las gemas su hoja. Monedas/gemas/tickets sin fondo blanco en interfaces (tienda incluida, texto blanco con sombra). Pastilla de la pareja debajo del nivel. Cámara un poco más abajo y botón «🎯 Centrar» debajo cuando la cámara se ha movido (`camaraIso.movida()`, `centrarCamara` sale también de la vista de calle); con él visible los avisos bajan (`body.con-centrar`).
- sonido.ruido ahora en bucle (antes se cortaba al pasar de ~0,5 s).

## v194
- Bug de visitas: mientras visitabais, `sync.enviar` podía subir la instantánea con los muebles del vecino como si fueran vuestra habitación (y luego volvía al bajar la partida). Ahora `todasHabitaciones()` no toca nada estando de visita e `instantanea()` usa la copia de vuestra casa hecha al entrar (`casaAntesVisita`).
- Reparación automática (`repararFugaVisita`, al arrancar y cada 20 s): si en una habitación vuestra está completo el salón de un vecino (listas de VECINOS con 6+ muebles), se quitan esos muebles (se queda con los vuestros si había repetidos), se guarda y se sube. Aviso «🧹 Hemos quitado X muebles de los vecinos…».
- Pisos de vecinos: los muebles `auto` ya no se amontonan en el centro (`colocarAutoVisita`): grandes y decoración pegados a las paredes (mejor las del fondo), separados entre sí, y alfombra/mesa de centro en medio; colocación fija por vecino y habitación.

## v195
- Pisos de vecinos diseñados a mano (social.js): cada vecino tiene sus plantas (`habs: [{ nombre, tam, decor, variantes }]`) y el juego las enseña con `npcHabs` (habsCasa), `tamSalon`/`tamPlantasDim` y la decoración de suelo, papel, cortinas, LED y bombilla por planta (`decor.salas`).
  - Pilar (rica): Salón, Cocina, Comedor, Dormitorio, Baño y Almacén. Mamá: Salón, Cocina, Dormitorio y Baño. Dani: Salón, Cocina y Dormitorio. Mateo: Salón y Dormitorio. Sol (pobre): un estudio con todo dentro.
  - Variantes de distribución que cambian cada 3 días (`turno`, `social.turnoExtra` para probar).
  - Mini-lenguaje de colocación: `F/I/D/A(id, t)` pegado a la pared del fondo/izquierda/derecha/frente mirando hacia dentro, `C(id, u, v)` en medio, `S(id, k)` encima de otro, `J(id, k, lado)` al lado (n/s/o/e, `al` para alinear con el cabecero), `Fr(id, k, dist)` delante de otro mirándolo (sofá frente a la tele, silla en el escritorio). Lo coloca `colocarDisenoVisita` (main.js), que si no cabe lo corre por la pared y, si no, lo busca en otra pared.
- `SALONES_ANTIGUOS` mantiene las listas viejas para la reparación de la fuga de muebles.

## v196
- Al cambiar el tamaño de la habitación (ampliar, obras, cambiar de planta o `aplicarTam` en general) se recolocan los personajes (`reubicarPersonajes`, tras mover los muebles):
  - Visitante: si espera en el ascensor se pone en la cabina nueva (`posAscensor(false)`); si ya ha entrado, vuelve a buscar sitio libre junto al ascensor (`vida.reubicar` → `colocarDentro`). Si está andando o saliendo no se toca; si ya no hay ascensor se oculta.
  - `sitioDentro` busca el hueco libre más cercano en toda la habitación si los de al lado del ascensor están ocupados (antes se quedaba encima de un mueble o fuera).
  - Mascotas que quedan fuera de las paredes o dentro de un mueble se pasan a una casilla libre (`mascotas.reubicar`).

## v197
- Visitas: vuestras mascotas (ocultas) ya no suenan ni sacan partículas mientras estáis de visita (el «rrrr» grave era el ronroneo de vuestros gatos dormidos).
- Pisos visitados como un edificio: cada habitación es una planta (`PISOS_NPC`, `e.plantas`); el ascensor, el edificio (`infoPlantas(e)`, `mueblesPlantas(e, hab)`) y las flechas naranjas (`plantasVecinas` → `social.irHab`) usan las plantas de la casa visitada, con el efecto de ascensor. Al volver se repintan las vuestras. Las habitaciones NPC se resuelven todas al entrar (`resolverPisoVisita`) para que se vean los muebles de las otras plantas.
- Estado persistente de los vecinos en `estado.casasNpc[id]` (se sincroniza con la pareja): suciedad por habitación que aparece con el tiempo y que el vecino también va limpiando (`simularCasa`), riego de cada planta por clave (`npcKey`, sed a las 20 h), y regalos que se quedan puestos en su salón (últimos 3). Lo que limpiáis o regáis se guarda y no vuelve a salir.
- Casas de amigos: limpiar/regar manda `{ ayuda, hab, sid|uid }` y su casa lo aplica de verdad (`quitarSuciedadRemota`, `regarRemoto`); mientras tanto se oculta en local (`estado.ayudasAmigo`). Premios por ayudas: 10 al día por casa.
- Vecino con vida (`actualizarNpc`/`decidirNpc`): anda por la casa con rutas por la rejilla (`mascotas.rutaHasta`, `frenteDe`, `sitioLibre`), limpia suciedad, riega plantas sedientas, ve la tele (la enciende), juega a la arcade, pasea y se va a otras plantas por el ascensor; desde otra planta a veces vuelve a donde estáis o limpia por su cuenta. El 💬 le sigue; si no está, el bocadillo dice dónde está.
- Saludo distinto de noche.

## v198
- Telarañas: se recolocan en su esquina (`suciedad.reubicarTelaranas`, por `hueco` y el tamaño actual) cada vez que cambia el tamaño de la habitación (`aplicarTam` y `reubicarPersonajes`). Antes se quedaban con la posición del tamaño con el que se crearon (p. ej. la de una visita a una planta más grande) y salían fuera del piso sin poder limpiarse.

## v199
- Fuera el sonido del ronroneo de los gatos (despiertos y dormidos): el evento `ronroneo`/`ronroneo-dormido` ya no suena (`sonido.ronroneo` sigue en sonido.js sin usarse).

## v200
- Fuera el aviso de arriba con el nombre de la sala al cambiar de habitación/planta (tapaba la cámara); queda el efecto del ascensor.

## v201
- Pisos de vecinos: siempre dentro de un edificio normal (`edificio.ponerTipo(null)` si `e.npc`); antes Mamá (nivel 3) y Pilar (nivel 4) salían como casa a pie de calle.
- Periódico: una edición al día (sale a las 7:00, `HORA_PERIODICO`) y la paloma solo viene si no se ha leído hoy (`hogar-periodico-leido` = `claveDia()`). Fuera las etiquetas «NUEVO». Cada edición: oferta, 4 titulares y 5 consejos.
- Muchos más contenidos en noticias.js: `TRUCOS_EXTRA` (consejos del juego nuevos), `CONSEJOS_HOGAR` (consejos de casa, mascotas y pareja) y `TITULARES` (titulares inventados del barrio). 227 consejos y 115 titulares en total, rotando sin repetir hasta dar la vuelta.
- Gatos: botón «✋ Mover» en su menú; luego se toca el suelo y se dejan allí (`soltarMascotaEn` en main, `controles.eventos.soltarMascotaEn`, `mascotas.dejarEn`).
- Gatos durmiendo en el suelo: antes de tumbarse buscan una orientación sin muebles alrededor (`mascotas.sitioDormir`); si no cabe, se van andando a una casilla cercana libre y se duermen allí.

## v202
- Mover gatos entre plantas: al pulsar «✋ Mover» sale una barra (`#mover-mascota`, `pintarMoverMascota`) con «tocad el suelo» y botones para llevarlo a cualquier otra planta/habitación vuestra. Al cambiar de planta mientras se mueve (botón o flechas), el gato viene con vosotros (`mascotaMoviendo.hab = i` en `cambiarHabitacion`) y luego se toca el suelo para dejarlo donde queráis. «Cancelar» lo deja donde está.

## v203
- Azoteas en pisos de vecinos: Sol tiene azotea con césped (`azoteaJardin`: huerto, cerezo, columpio, hamaca, mesa de picnic, gnomo…) y Mateo una azotea sin césped (cajas, bici, tumbona, sombrilla, barbacoa, farola). Planta 4 (`PLANTA_AZOTEA`), a la altura del tejado (`edificio.ponerTipo('terraza')` para cualquier azotea, también la vuestra con jardín). En azoteas la suciedad es barro y polvo.
- Camas para gatos nuevas (catálogo, categoría mascotas, con `camaMascota` y `alturaCama`): cojín (suelo), cesta de mimbre, hamaca columpio y cama en altura; la torre para gatos también vale de cama (duermen arriba del todo). Los gatos eligen cama libre (`elegirCama`: no ocupada, más cerca, prefieren su favorita `camaFavorita`) y la usan el 80-85 % de las veces (`irACama`); se ponen en el centro de la cama y suben/bajan suave (`yCamaVis`).
- Ascensor: el botón de ampliar se cambia por «🏘️ Social · visitar vecinos y amigos». Ampliar sigue en Más → Casa/Obras y ahora amplía la habitación en la que estáis.

## v204
- Paquetes: si la pareja ya había recibido el paquete (remoto en `puerta`), el local pasa a `puerta` y se apila sin volver a subir el repartidor (`fusionar`). Si el pedido se abre en otro móvil mientras sube, la caja se quita en vez de quedarse suelta (`apilar` comprueba que el pedido sigue). `ordenarPila` borra de la escena las cajas que ya no tienen pedido o están repetidas (eran los paquetes «fantasma» sin «!»).
- Los paquetes se dejan siempre en la 3ª planta (`entregas.ctx.aqui`): solo se ven, se tocan y estorban a las visitas en esa planta; el repartidor solo sale animado si estáis en ella.
- Nombre de la planta principal: por defecto «3ª planta» (`nombreVisible(0)`, `estado.nombreSalon`) y se puede cambiar desde el ascensor («✏️ Cambiar el nombre…», también para las plantas compradas). Sale en la pastilla de arriba, en el ascensor, en los carteles del edificio y al mover mascotas. Internamente sigue siendo 'Salón'.

## v205
- Gatos: se mueven arrastrándolos (pulsar sobre el gato y arrastrar: `modo 'arrastrarMascota'` en controles, `empezar/mover/soltarArrastreMascota` en main). El gato se levanta (`m.cogida`, flota a 0,35 m) y al soltar se queda ahí o en el hueco libre más cercano; si no hay hueco vuelve a su sitio. Fuera lo de tocar el suelo para dejarlo. El botón «✋ Mover» queda para llevarlo a otra planta (y luego arrastrarlo).

## v206
- Fuera el «Montón de hojas» del catálogo (y de NOVEDADES).
- Plantas: ya no crecen/encogen con `crece`; tamaño completo siempre (`escalaPlanta` = 1, 0,95 mustia, 1,06 florecida). Antes al entrar en una planta salían grandes y se encogían.
- Paquetes: limpieza cada 2 s de cajas sueltas (`userData.esPaquete`) en el ascensor o la escena que no estén en la pila, volando o en manos del repartidor (`enMano`).
- Chat de la pareja: vuelve el icono 💬 de antes (sin círculo rosa). Pastilla de la pareja más estrecha (126 px) y botón Centrar más compacto para que no se pisen.

## v207
- Modelos nuevos hechos en Blender (`blender/m_mejoras.py` y `m_mejoras2.py`, exportados a `assets/modelos3.glb`, que se carga después de `modelos.glb` y `modelos2.glb` y los sustituye; `VERSION_MODELOS` = 8). 37 objetos:
  - Gatos: cojín (con ribete, botones y huella), cesta de mimbre trenzada con asas, mantita y ovillo, hamaca columpio (tela que cuelga, cuerdas, borreguito y juguete de plumas), cama en altura (poste de sisal, plataforma, cuenco mullido y pompón), cama de mascota (costuras, hueso y ovillo), torre para gatos (sisal, cueva con agujero, cuenco arriba) y pelota de tenis con su costura.
  - Deco: globo terráqueo con continentes de verdad, meridiano de latón y eje inclinado; piano con teclas sueltas y partitura; caballete con cuadro pintado (cielo, sol, colina y corazón), pinturas y pinceles; calendario de mesa con anillas, días y un corazón; tarro de preguntas de cristal con tapa de rosca, cordel, notas enrolladas y etiqueta con «?»; guirnalda de bombillas colgando del cable con hojitas; farolillos de papel con costillas, tapas y borlas; árbol de recuerdos con ramas, corazones, polaroids y lucecitas; árbol de Navidad con puntas de ramas, espumillón, luces y regalos; mapa del mundo en un caballete con marco, chinchetas y avión (el lienzo tiene UVs y sigue mostrando vuestros viajes); velas con cera derretida; cofre con tapa curva y herrajes; monstera con hojas agujereadas; bonsái; lámpara de arco; librería con libros, jarrón y potos colgando.
  - Muebles: sofá y sofá de dos plazas (brazos redondeados, capitoné, patas de madera, cojines y manta), butaca orejera con libro y manta, taburete alto con aro reposapiés, perchero con abrigo, sombrero y bufanda, cama de matrimonio (cabecero capitoné, edredón que cae por los lados, manta con flecos), mesa de centro con jarrón, taza y libros, bañera con patas y patito, lavabo con espejo de arco, inodoro, tumbona (respaldo bien orientado, cojín y toalla), olivo en maceta (antes solo se veía la maceta: el tronco y la copa faltaban), gnomo y farola.
- `blender/catalogo.json` incluye los ids nuevos (se añaden sin tocar los que ya estaban).

## v208
- Ya están hechos en Blender todos los objetos del catálogo (`node` con los `@modelo` de `blender/` no deja ninguno sin modelo). Nuevo módulo `blender/m_mejoras3.py` (va en `construir.MODULOS`); todo se exporta junto a `assets/modelos3.glb` (71 objetos, 2 MB). `VERSION_MODELOS` = 9.
- Tanda nueva (34): placa de la casa soñada, impresora, tablón de corcho, mueble recibidor, tocadiscos (el disco y la etiqueta giran sobre su centro), reloj de pie (péndulo y pesa animados como antes), neón de corazón (tubo), videoconsola con mandos, hamaca de jardín con tela a rayas, bici (radios, cadena, pedales, cesta con flores), jacuzzi (hueco de verdad con agua, chorros, burbujas, escalón y toallas), encimera con fregadero, isla de cocina, microondas, especiero con tarros, frutero, toallero, alfombrilla de baño, pecera (peces y alga, se siguen moviendo), jaula con pájaro (sigue saltando), tulipanes, cometa, regadera con flores, ventilador (aspas giran), flotador donut con glaseado y virutas, tumbona de playa, cesta de castañas, paragüero con paraguas, trineo, chocolate con churros, cesta de mantas, coche y banco de trabajo con tablero perforado y mostrador de tienda.
- Arreglos: la bañera ya no lleva patas y apoya en el suelo; gnomo con el gorro bien puesto (rehecho entero); butaca de lectura rehecha (orejas, brazos enrollados, capitoné, patas torneadas); piano con el cuerpo bien orientado (la parte recta delante, junto al teclado) y las tres patas debajo del cuerpo (antes una quedaba fuera).
- Las piezas animadas (`tocadiscos`, `reloj-pie`, `ventilador`, `pecera`, `jaula`, `jacuzzi`) tienen el origen de la pieza donde lo espera `usos.js`.

## v209
- Tanda 1 de muebles con estilos (20, hechos en `blender/m_tanda1.py`, exportados a `assets/modelos4.glb`, `VERSION_MODELOS` = 10): sofá Chesterfield, sofá esquinero, sofá curvo futurista, sofá rústico, futón japonés, sillón reclinable, sillón pavo real de mimbre, silla gamer, puf pera, banco rústico, mesa de comedor rústica, mesa de centro de cristal, mesa de centro futurista, estantería escalera, aparador retro, cama flotante con luces, cama rústica de troncos, lámpara de anillo LED, estufa de leña y mueble de TV nórdico. Están en NOVEDADES y traducidos al inglés.
- Catálogo: campos nuevos `estilo` (ver `ESTILOS` en catalogo.js) y `como` (el mueble se comporta como otro: 'sofa', 'butaca', 'cama', 'cama-doble', 'silla', 'puff', 'mesa', 'mesa-centro'). `como` se usa en: opciones de sentarse/leer y desgaste (`usos.js`), gatos que se suben, se tumban y arañan (`mascotas.js`), mantas de noche en el sofá (`vida.js`), puntuación de hogar acogedor (`progreso.js`), muebles que pide la inmobiliaria, misiones (`tieneMueble`) y colocación en visitas (`main.js`). `alturaAsiento` opcional para la altura del gato encima.
- Flujo de tandas: borrador en `blender/borrador_tandaN.js` (no lo carga el juego), modelos en `blender/m_tandaN.py`, se prueba con `globalThis.__modelosExtra = ['tandaN']` (modelos.js lo admite) y, cuando Oliver da el visto bueno, se pasa al catálogo y el GLB se renombra a `modelosM.glb`.

## v210
- Tanda 2 de muebles: cocina y comedor (20, `blender/m_tanda2.py` → `assets/modelos5.glb`, `VERSION_MODELOS` = 11): cocina retro, cocina rústica de hierro, cocina moderna con inducción, nevera retro, nevera americana, fregadero de granja, isla de mármol, mesa redonda nórdica, mesa industrial, mesa de mármol, silla nórdica, silla de enea, silla metálica industrial, silla de terciopelo, taburete alto con respaldo, vitrina con vajilla, estantería de despensa, lámpara trípode industrial, carrito de cocina y botellero. Estilo nuevo `industrial`.
- `como` ampliado: las cocinas cuentan como cocina para las recetas y la planta de cocina (`tieneCocinaEnCasa`), las neveras dan la opción de nevera, fregadero e isla las de fregar/desayunar y llenan la regadera (`FUENTES_AGUA`). Gatos: si el mueble tiene `como` y `alturaAsiento`/`soporte`, se suben a esa altura en vez de a la del respaldo.

## v211
- Tanda 3 de muebles: dormitorio y baño (20, `blender/m_tanda3.py` → `assets/modelos6.glb`, `VERSION_MODELOS` = 12): cama con dosel, cama nórdica, cama tapizada capitoné, litera, mesita retro, mesita de tronco (con taza y libro), armario ropero, armario de puertas correderas, tocador con espejo, cómoda retro, biombo japonés, burro de ropa, espejo de arco, ducha con mampara, bañera exenta (sin patas), bañera japonesa de madera (con cubo, taburete, toallas y cazo), lavabo de pie, mueble de lavabo doble, inodoro suspendido y estantería de bambú.
- `como` en `usos.js` también para baño de espuma (`banera`), lavarse los dientes (`lavabo`) y tirar de la cadena (`inodoro`). Las camas nuevas cuentan como `cama`/`cama-doble`, las mesitas como `mesita`, la cómoda retro como `comoda` y el espejo de arco como `espejo`.

## v212
- Tanda 4 de muebles: salón y ocio (20, `blender/m_tanda4.py` → `assets/modelos7.glb`, `VERSION_MODELOS` = 13): guitarra española, guitarra eléctrica con ampli, piano vertical, batería, escritorio gamer, mesa de billar, futbolín, diana de dardos, máquina de pinball (forma tipo pinball moderno con caja trasera, arte propio), mesa de ajedrez, estantería de cubos, chaise longue, lámpara de papel, lámpara de bolas, rincón de cine, mueble tocadiscos, rincón de cojines, barra de bar, ave del paraíso y mueble bar globo.
- Muebles de pared desde el catálogo: `pared: true` (+ `anchoPared`, `altoPared`, `alturaPared`). Al soltarlos desde el inventario no van al suelo: `paredObjs.ponerItem` los cuelga en el primer hueco libre (tipo `'item'` en `estado.paredObjs`, se dibujan con `construirPiezas` y el modelo GLB, centrados en el origen y mirando a +z). Se mueven como las ventanas. Opciones: Color, Guardar (vuelve al inventario) y, en la diana, Lanzar dardos. `controles.empezarColocacion` no crea preview de suelo para ellos.
- `como` también para piano (Tocar), arcade (Jugar) y tocadiscos (Poner vinilo + disco girando).

## v213
- Tanda 5 de estilos: exterior y jardín (20 muebles, `blender/m_tanda5.py` → `assets/modelos8.glb`, VERSION_MODELOS 14): barbacoa de obra (ladrillo a ladrillo), kamado, mesa de teca con sillas, set bistró, sofá de palets, tumbona de ratán, balancín, pérgola, sillón colgante, brasero, estanque, invernadero, caseta, limonero, palmera, jardinera de lavanda, rincón de cactus, farolillos solares, bebedero y carretilla.
- Nuevo estilo `mediterraneo` en ESTILOS.
- Animaciones en usos.js: los peces del estanque nadan en círculo (piezas 2 y 3), al bebedero llega un pájaro cada ~22 s, se posa, bebe y se va (pieza 3), y las llamas del brasero (pieza 1) parpadean y se ocultan cuando está apagado.
- interacciones.js: las reacciones al tocar usan también `def.como` (la barbacoa de obra y el kamado reaccionan como barbacoa).
- Helpers nuevos en m_tanda5.py: `piedra` (caja con ruido), `ladrillos_caja` (muro de ladrillos sobre núcleo de mortero), `hoja`, `flor5`.

## v214
- Tanda 6 de estilos: decoración (20, `blender/m_tanda6.py` → `assets/modelos9.glb`, VERSION_MODELOS 15).
  - De pared (`pared: true`): cuadro abstracto, paisaje con marco dorado y lamparita, espejo sol de ratán, reloj sol retro, reloj de estación, baldas flotantes con plantas, tapiz de macramé, pergamino japonés, paneles hexagonales LED y platos de cerámica.
  - De suelo: alfombras persa, de yute y bereber, ficus lira, jarrón con pampas, escultura de anillo, lámpara de sal, ikebana, proyector de hologramas y escalera de mantas.
- usos.js: el holograma (pieza 1) gira y se oculta al apagarlo.
- Helpers nuevos en m_tanda6.py: `hoja_z`, `disco`, `roca`, `marco`, `media_corona`, `circulo` y `pinceladas` (trazos planos con alfa). En las piezas pintadas se usa `suave=False` para que no salgan con sombreado de bulto.

## v215
- Tanda 7 de estilos: mascotas (`blender/m_tanda7.py` → `assets/modelos10.glb`, VERSION_MODELOS 16). Entran 16:
  - camas: donut, cueva de fieltro, cápsula, tipi, retro, gamer, zabutón y elevada;
  - comederos: madera, automático, japonés, fuente y mediterráneo;
  - rascadores: cactus, árbol de abedul (`como: 'torre-gato'`, también cama arriba) y cartón ondulado (también cama).
- Las cosas de perro (cama-sofa-perro, cama-palet, caseta-moderna, caseta-rustica) están modeladas y dentro del GLB, pero NO van al catálogo hasta que haya perro. Sus fichas están en `blender/borrador_tanda7.js`.
- mascotas.js: el rascador, la caseta y las camas solo para gatos usan `def.como || def.id`.
- Helpers nuevos en m_tanda7.py: `croquetas`, `hueso`, `cuenco`, `en_cono`/`en_panel` (decorar el tipi), `superelipse`.

## v216
- Tanda 8 de estilos: más cocina y baño (20, `blender/m_tanda8.py` → `assets/modelos11.glb`, VERSION_MODELOS 17).
  - Cocina: industrial, nórdica, japonesa y horno de pizza (todas `como: 'cocina'`), nevera inteligente, isla de carnicero, fregadero de granja y lavavajillas (`como: 'encimera'`), alacena y cafetera espresso (`como: 'cafetera'`).
  - Baño: bañera de esquina y ducha industrial (`como: 'banera'`), lavabos rústico, japonés y mediterráneo, inodoro inteligente y victoriano, cesto de la ropa, espejo LED (de pared) y carrito.
- usos.js: las llamas del horno de pizza (pieza 2) parpadean y se ocultan al apagarlo.
- Helpers nuevos en m_tanda8.py: `anillo` (pieza hueca a partir de dos contornos: lavabos, pilas, bandejas), `rrect`, `lavamanos`, `grifo`, `puerta`, `cajon`, `zocalo`, `placa_induccion`, `quemador_hierro`, `olla`, `tarro`, `plato_pila`, `botella`, `planta_mini`, `normales`.
- Aviso para el futuro: al sustituir bloques `@modelo` con regex, el texto nuevo tiene que empezar por `\n`; si no, el primer bloque no se sustituye.

## v217
- **Razas de gato** (`RAZAS` en mascotas.js): son 13. Todas usan el mismo modelo y animaciones; solo cambian el pelaje (textura) y el tamaño (`tam`).
  - Comunes: atigrado naranja (el original), atigrado gris, negro, blanco y esmoquin.
  - Raras: siamés, carey, bengalí, azul ruso y persa.
  - Épicas: Maine coon (×1.28) y esfinge.
  - Legendaria: galaxia (con brillo emisivo y ✨ de noche).
  - Cada raza tiene `mult` de precio y `caracter` (maulla, energia, juega, salto, locura, siesta, carino, timido, calor, traviesa, brilla). Lo lee `this.rasgo(m, k)` y multiplica los pesos de `decidir`.
- **Texturas:** `assets/gato/razas/<raza>.jpg` y `<raza>_cerrados.jpg`. Se generan con `blender/gatos/pelajes.py`, que recolorea la textura original por clases (naranja, raya, crema, rosa, ojo).
  - Usa un mapa texel → posición 3D, normal y hueso sacado del GLB con `blender/gatos/mapa.py`. Los `.npy` no se suben al repo: hay que regenerarlos con `mapa.py`.
  - Patrones en 3D: siamés (puntas en cara, orejas, patas y cola), esmoquin, carey (ruido fbm), bengalí (worley), esfinge (arrugas) y galaxia (degradado, nebulosa y estrellas).
  - Ojos de color: iris y pupila por componente conexa.
- **modeloMascota.js:** `ponerPelaje(partes, raza)` cambia la textura (abierta y de ojos cerrados) por gato. También `precargarPelajes(razas)`, `pelajeListo` y `urlsPelaje` (V_PELAJES = 1). `miniaturas.mascota(especie, raza)` no guarda en caché la miniatura si el pelaje aún no ha cargado.
- **Adopción:** `adoptar(especie, gratis, raza)`.
  - Al comprar un gato se abre `ui.elegirRaza`: rejilla de cartas con miniatura, rareza y precio = precio del gato × `mult`.
  - Si es gratis (zarpazo, sorpresa) la raza sale al azar ponderada por rareza (`razaAlAzar`).
  - Crías: `heredarRaza(a, b)`. Naranja + negro puede dar carey; también puede salir esmoquin; a veces sale una raza común al azar. La raza va guardada en `estado.crias[].razas`.
  - La ficha de la mascota muestra la raza.
- **Comportamientos nuevos** (mascotas.js):
  - Meterse en cajas.
  - Tirar cosas mirándote primero.
  - Locura / zoomies (más de noche, en juguetonas y bengalíes).
  - Panza arriba (`panza`, clip belly). Si la acariciáis puede ser una trampa y os suelta un manotazo.
  - Amasar (`amasar`, clip scratch) en sofás y camas antes de dormir.
  - Pedir comida en la nevera.
  - Traer un ratón de juguete de regalo (`crearRaton`, lo deja cerca de la cámara y desaparece a los 40 s).
  - Dormir en vuestra cama.
  - Tomar el sol junto a la ventana de día, con un parche de luz en el suelo.
  - Esconderse o ir a saludar cuando llega una visita (`revisarVisita`).
  - Cazar moscas en la pared (`crearMosca`, `actualizarMoscas`).
  - Ir a curiosear cuando tocáis un mueble (`curiosidad`, desde `alSeleccionar`).
- **Ganchos nuevos en main:** `mascotas.esNoche`, `hayVisita`, `posVisita` y `eventos.aviso`.

## v218
- Ojos de color de los gatos rehechos. El ojo está repartido en varias islas UV, así que calcular el iris por la distancia al borde en 2D dejaba anillos raros siguiendo los cortes.
  - Ahora `pintar_ojos` (pelajes.py) separa los dos ojos por la X en 3D y ajusta a cada uno una elipse con PCA sobre el mapa de posiciones. Iris, borde oscuro y pupila se calculan con esa distancia elíptica, con sombra arriba. Se conservan los brillos blancos originales.
- Texturas de negro, blanco, esmoquin, siamés, bengalí, azul ruso, persa, esfinge y galaxia regeneradas. `V_PELAJES = 2` para saltarse la caché.

## v219
- Ojos de color: a Oliver no le gustó la pupila. Ahora se colorea el ojo entero, sin pupila, con luz degradada (más oscuro arriba y en el borde) calculada con la misma elipse 3D, y se conservan los brillos blancos del original. `V_PELAJES = 3`.

## v220
- Ojos de color, limpieza:
  - Dentro de la elipse 3D (rr < 1) se recolorea todo; entre 1 y 1,32 se recolorean los píxeles oscuros, los de relleno UV y los brillos originales. Así desaparecen las líneas negras de las costuras y los puntitos negros que quedaban dentro del brillo.
  - Los brillos originales se tapan y se pinta uno propio igual para todos, en coordenadas del ojo: punto blanco arriba y destello pequeño abajo.
  - `V_PELAJES = 5`.

## v221
- Ojos de los gatos pulidos: los dos ojos comparten el mismo marco simétrico (mismo tamaño, forma y brillo), las motitas y rayas oscuras alrededor se rellenan con el pelo de al lado, ojo entero de color con borde suave y un solo brillo blanco arriba más uno pequeñito abajo. V_PELAJES 6.

## v222
- Brillo de los ojos simétrico: en el ojo derecho del gato el puntito blanco va hacia dentro como en el izquierdo (espejo). V_PELAJES 7.

## v223
- Animación de amasar de verdad para el gato: clip cat_knead generado al cargar el GLB (clipAmasar en modeloMascota.js) a partir de la pose de cat_idle, patas delanteras alternando subir y apretar, balanceo de cadera y pecho, cabeza que acompaña y cola lenta. Mientras amasa cierra los ojos casi todo el rato.

## v224
- Minijuegos de limpieza, tanda 1 (polvo, barro, telarañas, hormigas, cucarachas, mancha). Nuevo js/mjdibujo.js con dibujos compartidos: suelo de madera con vetas y nudos (lo usan todos los minijuegos de suelo), rincón de pared y techo, hormiga, cucaracha, araña, mosca, rociada de spray con gotitas, espuma de burbujas y huellas.
- Polvo: capa de polvo realista sobre mesa o bajo la cama, pelusas que ruedan al acercarte y hay que pillar, y a veces un objeto perdido escondido debajo.
- Barro: huellas de gato, pisadas de zapato o salpicones al azar, con rastro mojado de la esponja.
- Telarañas: rincón con techo, hilos curvados con gotas de rocío, araña dibujada que trepa por su hilo al huir, mosca atrapada que da las gracias al liberarla y remate automático al final.
- Hormigas: salen de una grieta hacia una galleta o un terrón de azúcar y vuelven cargando migas; si llegan, se escapan. Spray con nube y gotitas en vez de círculos grises.
- Cucarachas: dibujadas con patas y antenas animadas, rodapié al fondo, patas arriba al morir.
- Mancha: café, vino, chocolate o tomate con cerco seco y bordes, se borra de verdad donde frotas, espuma de burbujas y pista de brillo para los restos.

## v225
- Arreglos de casa, tanda 2: gotera, cuadro eléctrico, caca, clavos, cristal y masilla.
- Gotera y cuadro eléctrico pasan de juegos.js (botones HTML) a minijuegos.js en canvas; juegos.jugar(gotera|luz) los delega a minijuegos (juegos.mj = minijuegos en main.js) manteniendo la intro jue:gotera / jue:luz.
- Gotera: tubería de cobre en baño alicatado con 2-3 tuercas que pierden agua; se aprietan dando vueltas con el dedo alrededor (llave inglesa que sigue al dedo), chorritos, gotas que caen y charcos que crecen y se secan al arreglarlo.
- Cuadro eléctrico: casa a oscuras con linterna que sigue al dedo, cuadro con palancas ON/OFF animadas y LEDs, 5 o 6 palancas, siempre hace falta 3 movimientos como mínimo, pista si te atascas, la lámpara se enciende al acabar.
- Caca: caca dibujada con moscas y peste, 1 o 2 cacas, bolsa de plástico que se va llenando y cubo de pedal que abre la tapa al acercarte.
- Clavos: 3-5 clavos, tabla con vetas, martillo dibujado que golpea, astillas, clavos que se tuercen si das mal y hay que enderezar.
- Cristal: ventana con vistas a la ciudad, cartón con cinta de embalar que sale volando, cristal con reflejos, huellas dactilares y destello final.
- Masilla: 2-3 grietas con grosor y ramas, masilla lisa de verdad, espátula dibujada y agujeros de tacos para tapar.
- paredBonita (papel pintado o azulejo) y rodapié en mjdibujo.js; pared() la usa.

## v226
- ARREGLO: en v225 faltaba una coma en i18n_en.js y el juego no cargaba.
- Los minijuegos usan el suelo y la pared de la habitación donde estáis: minijuegos.fondo() (main.js) lee el color y la textura de las tablas del suelo y de la pared de la sala en 3D (suelo comprado, papel pintado, pintura o la pared sucia de serie) y mjdibujo.ponerFondo() hace que sueloMadera, paredBonita y rincon los dibujen. Fuera (terraza/patio) la pared no se usa.

## v227
- Arreglos y cuidados, tanda 3: humedad, ventanal, llenar regadera, regar, peces y tele de los gatos.
- Humedad: moho de verdad (puntitos verdinegros, halo amarillento de agua), spray con nube, pared de la habitación.
- Ventanal: la suciedad ya no son cuadraditos (capa suavizada), cagadas de pájaro dibujadas, espuma de burbujas y rasqueta mejor.
- Llenar: fregadero con grifo cromado y palanca que gira, la regadera bonita de regar (dibujarRegadera compartido) y un medidor con la franja verde.
- Regar: maceta de barro con brillo, pared y suelo de la habitación y 4 plantas al azar (flor, monstera, cactus, tomatera) que se ven mustias y se ponen sanas al regarlas.
- Peces: acuario con rayos de luz, piedrecitas, castillo, plantas que se mecen y peces con aletas, escamas y brillo.
- Tele de los gatos: salón de la casa con alfombra, mueble de tele, tele con reflejo y gatos con orejas, patitas y sombra.

## v228
- Llenar regadera: el fondo es el del mueble donde se llena (fregadero de cocina/encimera/isla, lavabo con espejo, bañera, ducha con alcachofa, grifo junto al váter, jacuzzi con burbujas, piscina o piscina hinchable con ducha de exterior, fuente de jardín). main.js pasa { fuente } (las duchas van como ducha aunque su como sea banera).
- Regar: se dibuja la planta que estáis regando (planta, cactus, jarrón con flores, cerezo, ramo de rosas, olivo, monstera, bonsái, tulipanes y huerto) con su maceta, jarrón, cesta, bandeja o jardinera, y el color de maceta que tenga. Las de jarrón tienen la boca estrecha y menos trozos. regadera.regar(m) y llenar(m) reciben el mueble; los vecinos pasan su planta.

## v229
- Llenar en el lavabo: el grifo cae en el centro y la regadera ya no se sale por la izquierda.

## v230
- Trabajos, tanda 1 (pizza, barista, floristería, almacén, fachada) rehechos en canvas en js/trabajos4.js (helper lienzo(j): canvas que llena jg-cuerpo, botones, bocadillos, partículas y textos flotantes; marcador encima).
- Pizza: calle con casas dibujadas (tejado, ventanas, puerta y número), moto que va hasta el portal, termómetro de la pizza (si llega calentita, propina), vecinos que se asoman contentos o enfadados y pedidos dobles a partir de la 5ª entrega.
- Barista: cafetería con pizarra de la carta, cafetera, clientes con paciencia, y el vaso se llena por capas (café, leche, espuma, cacao, hielo, caramelo).
- Floristería: nota del encargo con lo que llevas, cubos con flores, ramo que se va montando en el cucurucho y clientes con paciencia.
- Almacén: cinta transportadora con varios paquetes, cajas con pegatina de color, paquetes que vuelan al camión, camiones que se llenan y se van.
- Fachada: edificio de 3 plantas con ventanas con cortinas y jardineras, puerta, rodillo dibujado, goterones y aviso si pintas una ventana.
- Vídeos de intro trab-*.mp4 de estos 5 regrabados con bot (Playwright capturas + ffmpeg 320×400). j.estadoBot() expone lo justo para el bot.

## v231
- Trabajos, tanda 2 (cajero, hamburguesería, DJ, jardinero, taxi) en canvas en trabajos4.js.
- Cajero: cinta con productos que pasan por el lector con pitido, pantalla verde de caja, cajón con billetes y monedas de euro dibujados, bandeja del cambio y clientes con paciencia.
- Hamburguesería: ingredientes dibujados (pan con sésamo, carne con marcas de plancha, queso que gotea, lechuga, tomate, cebolla), comanda con receta al azar (a veces doble carne), caída con gravedad y la capa se resbala del plato si cae mal.
- DJ: pista de baile de boda con invitados que bailan más cuanto mejor lo haces, bola de discoteca y focos, notas como vinilos, pads de colores y barra de ánimo.
- Jardinero: jardín con valla, agujeros de tierra, malas hierbas que se arrancan con raíz, caracoles que salen volando, tulipanes de colores y mariposas.
- Taxi: calle vista desde arriba con edificios a los lados, coches y autobuses dibujados, conos de obra, gente que pide TAXI! y flechas en el canvas.
- Vídeos de intro de estos 5 regrabados.

## v232
- Taxi sin situaciones imposibles: antes de soltar un coche, bus o cono se simula el futuro (velocidades reales de cada cosa) y se descarta si en la zona del taxi quedarían los 3 carriles tapados o si obligaría a saltar del carril 0 al 2 en menos de medio segundo; si no cabe, se espera un poco. La gente que pide taxi no sale encima de un coche. Cambio de carril algo más rápido. Probado con bot: 0 muros, 8-10 pasajeros y 0-1 choques en 35 s (máximo con 12).

## v233
- Taxi: la gente que pide taxi ya no la atraviesan los coches. Antes los coches iban más lentos que el asfalto y la persona (pegada a la calle) se les metía por encima; ahora al sacar a alguien se simula su bajada y solo se pone en un carril donde ningún coche, bus o cono se le cruce hasta pasar el taxi (si no hay hueco, se espera). Contador interno atraviesa en estadoBot: 0 en las pruebas, con 9-13 pasajeros recogidos.

## v234
- Vídeos de intro de los 18 arreglos y cuidados regrabados con los minijuegos nuevos (limp-*.mp4 y jue-gotera / jue-luz), con bots que los juegan bien y cortando al terminar.

## v235
- Trabajos, tanda 3 (fotógrafo, pastelería, biblioteca, fontanería, pescador) en canvas en trabajos4.js (pescador vive en trabajos2.js pero delega en jugarPescador).
- Fotógrafo: bosque con árboles y pinos por capas, animales que vuelan, revolotean, saltan o andan a la altura del visor, visor con esquinas que se ponen amarillas/verdes al enfocar, flash y carrete de polaroids; a veces un ciervo dorado que vale más.
- Pastelería: tarta de verdad en su peana, cuencos de fresas, chocolate, cerezas y kiwi que se iluminan, los adornos caen sobre la tarta y se quedan puestos mientras repites, cartel Mira… / ¡Tu turno!.
- Biblioteca: sala con estanterías llenas, carrito con ruedas, libros con etiqueta que se arrastran a la balda, hueco que parpadea donde va el siguiente.
- Fontanería: tablero alicatado con tuberías metálicas con juntas que giran animadas, agua azul que corre, llave de paso roja y grifo de salida.
- Pescador: atardecer en el pantano con juncos, embarcadero, pescador, caña con sedal y boya que se hunde al picar, pez que salta al cubo y panel lateral con la red.
- Vídeos de intro regrabados.

## v236
- Pantalla de intro de los juegos: quitado el apartado ¿De qué va?; solo queda Cómo se juega (si un juego no tuviera texto de cómo, se usa el de qué va en su lugar).

## v237
- Trabajos tanda 4 rehechos en canvas (trabajos4.js): cartero (buzones de latón que se abren, sobres con sello, publicidad a la papelera azul, vecinos nuevos y buzones barajados), socorrista (piscina con corcheras, bañistas que nadan/saludan/se hunden, flotador lanzado desde la silla), cerrajero (cilindro con muelles y pistones, ganzúa, distintos clientes y cerraduras), sushi (barra con clientes y bocadillos, cinta transportadora, cocina) y heladería (toldo, bolas con toppings, ticket del pedido, guindas extra).
- Vídeos de cómo se juega regrabados para los 5. Texto del cerrajero actualizado.

## v238
- Trabajos tanda 5 rehechos en canvas (trabajos4.js), delegados desde juegos3.js: panadero (horno con dos bandejas, panes que se doran y humean, cesta), lavacoches (túnel con rodillos, barro/espuma, botones esponja/manguera en el lienzo), músico (calle de noche, carriles con notas, público que crece con la racha, monedas cayendo al sombrero), mecánico (rueda que se hincha, manómetro redondo con zona verde, reventón) y recepción (tablero de llaves por planta, cola de huéspedes con paciencia, timbre).
- Vídeos de cómo se juega regrabados para los 5. Con esto están todos los trabajos.

## v239
- Muebles con mecánica, tanda 1:
  - Piano rehecho: cuerpo de madera, teclas con nombre de nota, modo «Aprender canción» con la tecla que toca iluminada, partitura que avanza, barra de progreso y estrellas al acabar. Canciones: Estrellita (completa), Cumpleaños feliz (corregida), Himno de la alegría, Martinillo y Navidad, Navidad.
  - NEON RUN: generación justa (nunca obliga a cruzar dos carriles sin tiempo, hueco mínimo según velocidad), filas de estrellas, potenciadores escudo (S) e imán (M), muro que se rompe con el escudo y bonus «¡Por poco!».
  - Diana de dardos con juego de verdad (js/muebles4.js): mira que se mueve, aguantar la respiración, 3 rondas de 3 dardos con dobles, triples y diana. Intro mue:diana con vídeo.

## v240
- Muebles con mecánica, tanda 2 (js/muebles4.js):
  - Videoconsola con juego propio «Gato Saltarín»: plataformas en pixel art, gato que salta solo, plataformas que se mueven, que se rompen y muelles, peces que suman, cielo que pasa de día a atardecer y a noche estrellada según subes.
  - Máquina de pinball con juego propio: palas con física (se pueden usar las dos a la vez), 3 bumpers, tirachinas, 3 dianas abatibles con bonus, 3 luces arriba que suben el multiplicador, bola salvada al empezar y 3 bolas.
  - La recreativa sigue con NEON RUN. Intros mue:consola y mue:pinball con vídeo.

## v241
- Muebles de salón con juego propio (js/muebles4.js), con su intro y vídeo:
  - Billar (mesa-billar): 10 bolas, 12 tiros, apuntar arrastrando con línea de guía y barra de fuerza, falta si se mete la blanca.
  - Futbolín: 4 barras, tú con los azules contra la máquina, a 5 goles; las bolas atascadas se desatascan solas.
  - Mesa de ajedrez: «Mate en uno», 8 problemas con pista y solución.
  - Batería: aros de luz que se cierran sobre 5 tambores y platillos, ritmo que se acelera.
  - Guitarra (y guitarra eléctrica): afinador con clavijas y aguja, 6 cuerdas, y rasgueo final.
- Arreglado: el marcador de todos los trabajos en canvas no se veía (buscaba .t2-marcador).
- Arreglado: el lienzo se medía antes de poner la explicación de arriba y salía estirado; ahora la explicación va antes.
- Vídeos de cómo se juega regrabados para los 25 trabajos y los 8 juegos de muebles, ya sin estirar y con marcador.

## v242
- Favores rehechos en canvas (js/favores5.js), los 25 propios: tartaletas, césped, goteras, buscar en el trastero, escalera, regar, cuadros, parrilla, globos, hoguera, cola de la tienda, bici, bandeja, conducir, cruzar, pasear a Toby, almacén (sokoban), cometa, diferencias, cartas, karaoke, calcetines, buscar a Toby, lista de la compra y topos. Mismas reglas y puntuación, con escenas dibujadas, animaciones y algo de variedad (cremas, gotones, clientes con dos cosas, topo de oro, obstáculos distintos…).
- encargos.js y vecinos.js usan las versiones nuevas; las viejas siguen en su sitio sin usarse.
- Bandeja: la física ya no depende de los FPS del móvil.
- Intro de fav:almacen corregida (explicaba el trabajo del almacén en vez del sokoban).
- Vídeos de cómo se juega nuevos para los 25 favores; los favores que reutilizan trabajos usan el vídeo del trabajo.

## v243
- Zarpazo: al abrirlo (también desde las noticias) siempre sale el cuadro de pago; si hay tirada gratis, sale un botón «Usar la tirada gratis de hoy» en vez de tirar directamente.
- Paloma: ya no desaparece al girar la cámara. Cuando la pared de la ventana se oculta, se dibuja en la capa normal y se posa en un saliente de piedra propio.
- Monedas 🪙: fuente propia (assets/fuentes/moneda.ttf, COLR) solo para ese carácter, puesta la primera en el CSS y en todos los canvas (parche de ctx.font en index.html). Se ven doradas igual en iPhone y Android.
- Encargos: si caducan sin hacerlos ya no se pierde confianza con el vecino.
- Pantalla de cómo se juega: sin la casilla de «No volver a mostrar» (se muestra siempre) y los trabajos ya no enseñan las monedas que dan.
- Trabajar: ya no se elige; ruleta con todos los trabajos (1,3 s, se puede saltar tocando) que da uno al azar, priorizando los no hechos hoy. El trabajo de dos sigue igual.

## v244
- Ruleta de trabajos: el trabajo que toca se guarda (estado.trabajos.toca) y se queda fijo hasta completarlo; al volver a abrir Trabajar se ve ese mismo trabajo sin poder girar. Si se sale a mitad del minijuego, sigue tocando el mismo.

## v245 — App Android con Capacitor
- Librerías en local (`vendor/`): three 0.170 (+ addons usados, incluido SkeletonUtils), decodificador draco, supabase-js empaquetado con esbuild y la fuente Nunito (woff2). Ya no se tira de jsdelivr ni de Google Fonts.
- Capacitor 9: `package.json`, `capacitor.config.json` (id **com.ourplacegame.app**), proyecto `android/`. `node app/construir.mjs` copia el juego a `www/` y empaqueta `app/puente.js` → `www/vendor/nativo.js` (solo existe en la app). `app/config.json`: IDs de AdMob (ahora los de prueba de Google) y los packs de gemas. Push se activa solo si existe `android/app/google-services.json`.
- `js/nativo.js`: `esApp`, botón atrás de Android (cierra diálogo, la capa de arriba o la hoja; si no hay nada, minimiza), barra de estado, splash, enlaces externos fuera. En la app no se registra el service worker.
- Anuncios: AdMob recompensado con formulario de consentimiento UMP; en Ajustes sale «Privacidad de los anuncios» si hace falta. Compras: `@capgo/native-purchases` (Play Billing, consumibles). En la web sigue todo igual.
- Avisos: en la app van por FCM (`push_subs` con endpoint `fcm:<token>` y `sub.fcm`). La función `avisar` manda por FCM si existe el secreto `FCM_CUENTA` (JSON de la cuenta de servicio de Firebase). Hay que volver a desplegarla.
- Compartir código e invitar: Share nativo con enlace a Play. Copia de seguridad en la app: Filesystem + Share.
- Legal: `privacidad.html`, `terminos.html`, `borrar-cuenta.html` (en GitHub Pages). Ajustes → Privacidad y cuenta. RPC nueva `borrar_cuenta` en `supabase/cuenta.sql` (SIN EJECUTAR, Oliver).
- Compilación: `.github/workflows/android.yml` (manual, o sola al cambiar package.json, app/ o android/ — para sacar versión nueva se sube `version` en package.json; las etiquetas git no se pueden subir desde aquí). Sin secretos → APK de prueba; con `FIRMA_BASE64`/`FIRMA_CLAVE`/`FIRMA_ALIAS` → APK + AAB firmados. Deja la descarga en Releases. La llave de subida está en `firma/` (no se sube a git).
- Iconos adaptativos, splash e icono de notificación (`ic_stat_aviso`) generados desde `app/recursos/`.

## v246 — Entrar con correo o Google, música del menú y sonido de botones
- Cuentas con **Supabase Auth**: correo+contraseña y Google (web: Google Identity Services con nonce; app: `@capgo/capacitor-social-login` con `webClientId`, idToken → `signInWithIdToken`). `js/cuenta.js` (cliente con `storageKey: 'hogar-auth'`, flowType implicit). `GOOGLE_WEB` vacío = no sale el botón de Google (falta que Oliver cree el cliente OAuth).
- `supabase/app.sql` (EJECUTADO el 7-dic por Claude desde el navegador de Oliver, a petición suya) junta partidas.sql + cuenta.sql (borrados) y añade `cuentas.auth_id/correo`, `cuenta_valida(c, p_clave)` (vale la sesión de Auth o la contraseña), `mi_cuenta()`, `crear_cuenta_auth(nombre)`, `vincular_cuenta(usuario, clave)`. `borrar_cuenta` también borra el usuario de `auth.users`.
- `inicio.js`: vistas `bienvenida` (Google + correo + «Tenía una cuenta con nombre de usuario»), `correo`, `confirmar`, `nombre`, `vincular`. Cuenta Auth: `cuenta.auth = true`, las RPC van con el token (`rpcCuenta`, `p_clave: ''`) y no se pide contraseña para crear/salir/borrar. Cuentas antiguas: botón «Añade tu correo o Google» en partidas.
- `nueva-clave.html`: poner contraseña nueva desde el correo y aviso de correo confirmado. `borrar-cuenta.html` acepta correo o usuario.
- Música del menú: estilo `menu` en lofi.js (vals en Fa con caja de música, melodía fija de 8 compases). Suena en la pantalla de inicio (antes estaba callada).
- Sonido de botones: `sonido.tocar()` nuevo (pop con brillo, sin repetirse en 90 ms) y listener global de clic en botones (fuera de minijuegos y del piano). Botones con efecto de pulsado.
- Supabase configurado (7-dic): Site URL `https://oliver8998.github.io/nuestro-hogar/`, redirect `https://oliver8998.github.io/nuestro-hogar/**`, «Confirm email» desactivado hasta tener SMTP propio. Probado de punta a punta con una cuenta de prueba (alta → crear_cuenta_auth → listar → borrar_cuenta, que también borra el usuario de Auth). Faltan: SMTP (Gmail con contraseña de aplicación) y el proveedor Google (cliente OAuth web + Android).

## v247 — Google activado
- Proyecto de Google Cloud **our-place-517009** («Our Place») creado desde el navegador de Oliver: pantalla de consentimiento (externa, EN PRODUCCIÓN, enlaces a privacidad/términos), cliente web `1024934400186-ka5hic3bh8qdru2n07pc45lt7e1ogage` (origen https://oliver8998.github.io, redirección al callback de Supabase) y cliente Android `1024934400186-9d94l0uttp1cq79kvvci0bn1nu7nbat1` (com.ourplacegame.app + SHA-1 de la llave de subida). Falta otro cliente Android con el SHA-1 de «Firma de apps de Play» cuando la app esté en Play.
- Supabase → Google activado con los dos Client IDs y sin secreto (solo usamos ID tokens; el secreto solo haría falta para el flujo OAuth con redirección).
- `GOOGLE_WEB` puesto en `js/cuenta.js`.
- SMTP propio (7-dic): Gmail ourplace.soporte@gmail.com con contraseña de aplicación (la puso Oliver). «Confirm email» vuelto a activar. Plantillas en español con el estilo del juego: confirmar registro, restablecer contraseña y cambio de correo. Probado: alta de `ourplace.soporte+prueba@gmail.com` → Supabase mandó el correo de confirmación sin error (ese usuario de prueba hay que borrarlo).

## v248 — Juntos (tareas, retos, marcador) y cuartos propios
- Al crear partida: «❤️ Pareja» y «🤝 Amigo» (antes 💑 En pareja / 🤝 Con amigos). También en Ajustes. La idea de más de 2 personas por casa queda DESCARTADA por Oliver.
- **Cuartos propios** (en los dos modos): `estado.cuarto0` / `estado.cuarto1` = índice de habitación (claves separadas por jugador para no pisarse al sincronizar). En el ascensor, en cualquier habitación interior que no sea la principal (0), ni azotea ni exterior: «🚪 Hacer de «X» mi cuarto» / «Que deje de ser mi cuarto». En la lista sale «🚪 Tu cuarto» o «🚪 de Ana». Al entrar: «Estás en el cuarto de Ana». Avisa a la pareja.
- **`js/juntos.js`** (Más → 🤝 Juntos, con «!» si tienes algo pendiente). Datos por jugador en `estado.equipo0/1` (cada uno solo escribe el suyo):
  - **Tareas de hoy:** 2 tareas al día elegidas con semilla del día entre limpiar 3, trabajar, favor, regar (si hay plantas), cocinar (si hay cocina), dar de comer (si hay mascotas). Se reparten por la paridad del día, así que se van turnando. Cada una da 🪙30 y +15 pts. Si los dos hacéis la vuestra, 🪙20 de «Casa en orden» para quien termina segundo. Se cuenta desde `registrar()` con `juntos.evento(ev, n)`.
  - **Retos:** NEON RUN en modo duelo (`arcade.abrir({ duelo, record, nombre, alTerminar })`, un solo intento; salir a mitad cuenta lo que lleves). El que reta guarda `reto {id, prenda, p, t}`; el otro guarda `resp {id, p}`. Prendas: honor, fregar, invitar a cenar, elegir la peli, desayuno o una escrita. Ganar suma +20 pts. Avisos push a la pareja. Los retos caducan a los 3 días.
  - **Marcador semanal:** puntos por trabajar 10, favor 12, limpiar 2, regar 3, cocinar 5, comer 3, avería 6, obra 5, etc. Semana ISO. Al cambiar de semana guarda `ant`; el ganador de la anterior recoge la copa (`copas` +1) y 🪙50.

## v249
- Menú principal: el edificio bajo las habitaciones ahora usa los mismos pisos que en la partida (PisosVecinos: balcones, toldos, jardineras, cortinas), con luz de día/tarde/noche.
- Cielo 3D a pantalla completa detrás de todo: degradado según la hora, sol o luna con brillo, estrellas que titilan, nubes 3D que se mueven, pájaros, globo aerostático y torres vecinas. El SVG queda solo de reserva si falla WebGL.
- Habitaciones del menú más ricas: cuadros procedurales enmarcados en las paredes (paisaje, abstracto, corazón, gato, flores, ondas), objetos extra encima de muebles y gatos de razas distintas (hasta 3).
- App 1.0.5.

## v250
Arreglos tras jugar una partida entera:
- El premio de "¡Habitación reformada!" (100 monedas + 1 ticket) ya no se repite al volver a entrar estando en otra planta (bandera `reformaPremiada`).
- Modo Ampliar: con el diálogo de confirmar abierto, las flechas se esconden y ya no tapan el botón.
- Quitadas de los niveles las obras que ya no se pueden hacer (salón, dormitorio, cocina, baño, terraza…); solo queda el Jardín. Textos de Obras y Cocina actualizados.
- La sala principal se llama igual en todos sitios ("la 3ª planta" o el nombre que le pongáis), ya no "el salón".
- Pintura: la tienda dice "Pinta 2 paredes"; al soltarla fuera explica cómo girar la cámara; nuevo "🔄 Girar la vista" en el menú de cámara.
- Caben 6 pedidos en el ascensor (antes 4). Si una visita bloquea el ascensor, sale un aviso y el chip lo dice claro.
- Favores caducados mientras no jugabais ya no salen como reproche; el texto ya no dice que pierden confianza (no era verdad).
- Juntos: hasta que entra la pareja/amigo enseña una pantalla explicando qué es y dónde está el código (flags `entro0`/`entro1`).
- El alquiler del casero se fija al anunciarlo y es el que se cobra.
- App 1.0.6.

## v251
Repaso completo hasta el final (nivel 30, todo el edificio, jardín, inmobiliaria, historia 10/10, 3 mascotas y escena final). Probados también los 25 trabajos, 36 favores, 18 minijuegos de reparar/limpiar, 5 juegos, los 46 usos de muebles y los 310 objetos de la tienda sin errores. Arreglado:
- El sueño "Todas las obras hechas" era imposible (pedía 15 obras que ya no existen): ahora es "Todo el edificio vuestro" (3 plantas + azotea + jardín). El logro "¡Más espacio!" cuenta ampliar o comprar planta.
- Mascotas contadas en toda la casa (no solo en la habitación actual) para el sueño de la familia, logros, misiones diarias y tarea de comer.
- El jardín se ve al momento al terminar la obra (antes hacía falta recargar). Texto de la obra exterior: barro, no pintura.
- Subidas de nivel: se juntan si llegan varias seguidas y ya no salen desordenadas ni repetidas.
- Diálogos: no se puede tocar la barra de visita (ni la de colgar cuadros) por detrás de un diálogo; el "Regalo para Mamá" se quedaba abierto en casa.
- Zarpazo: el gato de la estantería es de la raza de vuestro gato.
- Favor "Cometa": error al perder la última vida. Los juegos paran sus bucles al llegar a la pantalla final. Avisos de favores caducados no salen en mitad de un trabajo.
- Inmobiliaria: botón ‹ al volver tras alquilar; al vender con inquilino avisa y os da lo de la hucha.
- Reto semanal "Entrad los dos 4 días" sin pareja: pasa a "Entrad 4 días".
- Vecinos: ahora son "de la calle" con su portal (antes vivían en plantas que son vuestras).
- Recuerdos de plantas bien escritos ("Compramos la 1ª planta", "Compramos el bajo").
- Reformas: "las luces de la 3ª planta". El menú de la mascota/mueble se esconde con una hoja abierta. La escena final esconde flechas y chips, y el premio sale cuando acaba.
- Más textos traducidos al inglés.
- App 1.0.7.

## v252
Prueba real con dos "móviles" (dos pestañas en orígenes distintos contra el Supabase de verdad, casa de prueba borrada al acabar):
- Funcionaba: unirse con el código, ver lo que pone el otro, dinero sumado bien al gastar los dos a la vez, chat en los dos sentidos con aviso de no leídos y presencia, Juntos (tareas por turnos, reto de NEON RUN enviado/aceptado/resultado), y los tres juegos a dúo (dibujo con trazos en directo, cocina chef/pinche, sofá) incluido avisar cuando el otro se sale.
- Arreglado: si los dos colocabais o quitabais muebles a la vez, se perdían los cambios de uno (ahora se fusionan mueble a mueble por uid, igual la suciedad y las paredes).
- Arreglado: el nombre de uno se borraba si el otro entraba justo a la vez.
- Retos: al enviar, la máquina ya no pone "récord a batir: Tu pareja 0"; avisos de reto enviado / ganado / perdido, y quien acepta ve el resultado en Juntos. "Tú (tú)" corregido.
- Juegos a dúo: "Cocina a dúo · a dúo" duplicado, nombres de platos que cuadran con los ingredientes, "1 plato servido". La cabecera de los minijuegos ya no aplasta el título en móvil. El aviso sin pareja apunta a Ajustes → Casa compartida.
- App 1.0.8.

## v253
- Seguridad (Supabase): cada casa tiene un secreto que solo reciben sus dos miembros (funciones de cuenta). Casas, mensajes y fotos solo se leen y escriben con funciones que piden código + secreto (h_leer, h_guardar, m_nuevos, m_mandar, m_chat, f_*). Las visitas de amigos usan ver_casa (sin lo privado: recuerdos, notas, amigos, visitas…) y mandar_visita (limitado). Ranking por función. Canal en directo con el secreto en el nombre. Avisos push exigen el secreto. Fichero supabase/seguridad.sql (parte 1 nuevas funciones, parte 2 cierra las tablas).
- Cuentas antiguas (usuario y contraseña) piden la contraseña una vez para conseguir el secreto.
- Todo lo que llega de otros (sincronización, visitas, mensajes, directo) se limpia de < > " ` para evitar inyección de HTML.
- Café: el nombre ya no sale como "0"/"1". Invitación a dúo: siempre el nombre de la pareja.
- Adivina el dibujo: 300 palabras en 3 niveles (fácil, media, difícil) con versión en inglés, 6 rondas cada vez más difíciles (más tiempo y más puntos las difíciles), 14 colores, 3 grosores y goma. Los fallos del que adivina ya le salen al que dibuja.
- Juegos a dúo marcados: "📱 Se puede jugar a distancia" o "🗣️ Juntos en persona o en llamada" (cocina y sofá), con confirmación antes de invitar y aviso en la invitación.
- Juegos a dúo nuevos: Mente conectada, ¿Cuánto me conoces?, Parejas a dúo y Cuatro en raya.
- Aplicado en Supabase (partes 1 y 2) y función `avisar` desplegada con la comprobación del secreto (y FCM). Probado con dos pestañas reales: sin secreto ya no se puede listar, leer, borrar ni mandar avisos; con él sincronizan casa, dinero, chat, visitas y Cuatro en raya en directo. Casa de prueba borrada.
- Los avisos del Security Advisor de "SECURITY DEFINER ejecutable sin sesión" son a propósito (las funciones comprueban secreto o contraseña).

## v254
- Pareja → sección con el nombre de la otra persona:
  - 🔕 Silenciar: no salen sus mensajes, reacciones, toques, cafés ni invitaciones a jugar (el chat se sigue pudiendo leer) y el servidor deja de mandarte sus avisos push (columna `silencios`, función `h_silenciar`).
  - 🚪 Echar de la casa (solo quien la creó, yo = 0): la saca de la partida en el servidor, cambia el secreto (su móvil pierde el acceso al momento y le sale "Ya no estás en esta casa") y, si se marca, la veta para que no pueda volver con el código (`vetados`, `expulsar`, `quitar_vetos`, `asignar_*` devuelven `vetado`).
  - 🔓 Dejar que vuelva quien eché.
- Visitas: botón 🚫 Bloquear en "Os han visitado" (por código de casa), lista de casas bloqueadas para desbloquear. `ver_casa` ya no enseña la lista de bloqueados.
- SQL: supabase/seguridad.sql PARTE 3. Función `avisar`: no manda push a quien ha silenciado.
- Aplicado en Supabase (parte 3) y función avisar redesplegada. Probado en el servidor real: quien no creó la casa no puede echar, contraseña mala falla, silenciar guarda, echar cambia el secreto, saca a la otra cuenta y la veta (al intentar volver: vetado), y tras 'dejar volver' puede entrar. En el móvil echado sale 'Ya no estás en esta casa' (también se detecta al guardar). Casa y cuentas de prueba borradas.
- App 1.0.11.

## v255
- Puerta del ascensor siempre limpia: la humedad del piso inicial pasa al otro lado de la pared izquierda, el polvo/barro/bichos no salen delante de la puerta (y si había alguno guardado ahí, se recoloca) y las telarañas ya no usan las dos esquinas junto al ascensor.
- Icono nuevo: edificio de pisos al atardecer (azotea con guirnalda, sombrilla y árbol, ventanas con gato, perro, amigos, plantas, librería, una a oscuras con la luna, balcón con flores, tienda con toldo en el bajo, árbol con fruta en el jardín y ciudad de fondo). Aplicado a la app Android (normal, redondo, adaptativo), web (192/512, maskable, apple, favicon), icono de notificación y badge (silueta de edificio) y pantallas de inicio del APK. Fuente en icons/fuente/.
- Pantalla de carga con 🏢. App 1.0.12.

## v256
- Icono hecho por otra IA a partir de un prompt (edificio en corte tipo casa de muñecas al atardecer, icons/fuente/icono-ia.png). Puesto en el icono Android (normal, redondo y adaptativo: la imagen va de capa delantera con fondo de color), web (192/512, maskable con fondo difuminado, apple, favicon) y pantallas de inicio del APK (imagen con esquinas redondeadas + "Our Place"). El icono de notificación sigue siendo la silueta blanca del edificio. App 1.0.13.

## v257
- Icono con el edificio de la IA sin fondo (icons/fuente/edificio-transparente.png): capa delantera del icono adaptativo con el edificio al 80% y capa de fondo con degradado de atardecer (melocotón → rosa → lila). Iconos normales, redondo, web y maskable con esa misma composición. Pantallas de inicio del APK con el edificio suelto sobre crema + "Our Place". App 1.0.14.

## v258
- Icono y pantallas de inicio: el edificio se centra por su masa (no por el recuadro, que incluía los arbustos de la izquierda) y queda al 77%. App 1.0.15.

## v259
- Versión de noche del dibujo (icons/fuente/icono-noche.png) en las pantallas de inicio del APK cuando el móvil está en modo oscuro (drawable-*-night): fondo azul noche y "Our Place" en crema. App 1.0.16.

## v260
- Icono de la app y de la web: versión simple del edificio (icons/fuente/icono-simple.png: 3 plantas, ventanas grandes, toldo y luces), que se lee a 48 px. El dibujo detallado se queda en la pantalla de inicio del APK (claro) y el de noche en modo oscuro. App 1.0.17.
