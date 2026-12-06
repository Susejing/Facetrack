// FaceTrack — Facebook en Kino · github.com/Susejing/Facetrack
// Copyright (C) 2026 Susejing
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// FaceTrack 0.4.4 — el relevo llega a TIEMPO.
//
// La prueba del teléfono con la 0.4.3 (6 dic, 6 capturas) dejó tres
// verdades: (1) el playback por fin CONFIRMADO en vivo («MP4 HD ·
// intento 1 · Último fallo: —») — el TESTIGO cura; (2) la búsqueda
// «anime» siguió en 0 y el informe NO mostró la traza «oculto»: el
// relevo del navegador oculto estaba bien escrito pero llegaba
// TARDE — el fetch plano (navegador:400→galletas:400→simple:200,
// 505 mil letras, 0 vídeos) se comía el presupuesto y el conTope de
// 12 s lo cortaba antes de que terminara; (3) el Inicio volvió a
// fallar: cada fila Descubre podía gastar 9 s planos + 12 s de
// relevo interno, y la suma reventaba el presupuesto de Kino.
// CURAS: videosDePagina ahora recibe su PRESUPUESTO (planoMs para el
// fetch plano, relevoMs para el navegador oculto — 0 = sin relevo);
// la búsqueda recorta el plano a 3.5 s y le da 9.5 s al relevo (el
// navegador oculto va PRIMERO en prioridad); y el Inicio corre SUS
// filas SIN relevo y con plano de 5 s, que una portada no puede
// pagar 12 s por fila.

// FaceTrack 0.4.1 — Descubre en paralelo y a prueba de instancias.
//
// La primera prueba del catálogo (16:44) contó la verdad: la 0.4.0
// instaló bien y el buscador sí intentó «videojuegos» como página,
// pero en el Inicio solo salió el riel de siempre — ni una fila
// Descubre. Dos culpas del diseño, no de Facebook: las 6 páginas se
// pedían UNA POR UNA detrás del riel Para ti (la suma de latencias
// se comía el presupuesto de 13 s y el catálogo nacía vacío — la
// misma lección que Loop aprendió: las filas de una portada se
// piden en paralelo), y la caché vivía solo en la MEMORIA de la
// instancia, que Kino renueva al pasar por el reproductor (por eso
// el informe decía «Último Inicio: —» justo cuando hacía falta).
// Esta versión: las 6 páginas Descubre se piden EN PARALELO (tope
// de 9 s por página, la que no contesta se omite sin esperarla),
// las filas que llegan quedan GUARDADAS en el almacén del teléfono
// (3 h: la próxima visita nace llena aunque una página tarde o no
// conteste — con o sin sesión), y las trazas del Inicio y del riel
// también se guardan en el almacén: el informe ya no pierde la
// verdad del catálogo al reproducir un vídeo.

// FaceTrack 0.4.0 — el catálogo de verdad.
//
// La queja del usuario fue justa: el plugin era un laboratorio (había
// que adivinar palabras para que la búsqueda local encontrara algo) y
// no un catálogo. La búsqueda por palabras de Facebook sigue CERRADA
// con evidencia (0.2.2–0.2.6: sus resultados viven detrás de GraphQL
// con llaves que nacen de JavaScript, y el plugin no ejecuta
// JavaScript) — pero la experiencia sí se puede parecer a la de
// Facebook, y esta versión lo hace con dos puertas:
// (1) EL CATÁLOGO «DESCUBRE»: filas fijas de páginas que publican
// vídeos cada día, elegidas por tema (anime, doramas, películas,
// música, AMV y videojuegos — las pidió el usuario). Se suman al
// Inicio después del riel «Para ti» y de las páginas tuyas. Las que
// no traen vídeos hoy no salen (nada de filas vacías) y la caché de
// 30 min va llenando la portada con cada visita; la línea «Descubre»
// del informe dice cuántas filas trajeron. El teléfono es el juez:
// la que nunca traiga se cambia en la lista DESCUBRE del código.
// (2) LA PUERTA DE PÁGINAS EN EL BUSCADOR: cualquier texto se intenta
// también como nombre de página (los nombres de Facebook no llevan
// espacios): «videojuegos» trae los vídeos de esa página aunque la
// memoria no tenga nada. La búsqueda por palabras queda de respaldo.

// FaceTrack 0.3.3 — watch primero.
//
// La captura del teléfono con la 0.3.2 (16:04) trajo por fin la caza
// completa del riel: reels mudo en todas las caras (358 mil letras y
// cero vídeos), y el que SIRVE el riel es la página de watch con cara
// de navegador — «watch: nav:200/487k/V:8». Con el orden viejo
// (reels primero) la caza gastaba intentos y hasta 7 segundos antes
// de dar con el ganador; con watch primero se acaba en el primer
// intento del común de las veces. Lo demás queda de respaldo por si
// Facebook cambia de humor, y la línea «Riel Para ti» del informe
// sigue contando cada intento (arreglada también la letra del código
// HTTP en esa línea, que la 0.3.2 había dejado muda).

// FaceTrack 0.3.2 — la caza del riel Para ti.
//
// La prueba del teléfono con la 0.3.1 (13:29) dejó por primera vez el
// informe completo en la pantalla, y contó la verdad: «parati» NO se
// cae por tiempo — recorrió reels y watch y ambas volvieron sin un
// solo vídeo; la fila de la página guardada también vino vacía
// (0/1), y hasta la página del último enlace (781 mil letras) llegó
// sin vídeo adentro — solo el TESTIGO trajo MP4. PERO la 0.3.1 tenía
// un hueco de diseño: el riel aceptaba la PRIMERA cara que abriera
// la puerta, y esa cara entrega la página vacía (el feed real lo
// carga JavaScript en el navegador). Esta versión sube la CAZA MAYOR
// al riel: reels, watch y la portada se piden con TODAS las caras —
// www y móvil — y se acepta la primera que traiga vídeos de verdad,
// con presupuesto corto para no gastar el del buscador. Cada intento
// queda en la línea «Riel Para ti» del informe (cara, estado, letras
// y vídeos; un * significa que la página traía señal de vídeo que no
// se dejó leer) y cada fila de página cuenta su propia caza en
// «Último Inicio». La próxima captura decide con evidencia si algún
// riel es posible o la puerta se cierra con honestidad.

// FaceTrack 0.3.1 — el informe que se deja leer.
//
// La prueba del teléfono con la 0.3.0 (13:16) dejó dos verdades:
// (1) «parati» se cayó con el mensaje genérico de Kino («Ningún
// plugin respondió») y el error se perdió sin rastro; (2) el informe
// «debug» se corta a 900 caracteres y la parte larga de la prueba en
// vivo se comía TODAS las líneas de diagnóstico — «Última búsqueda»,
// «Último fallo» y «Memoria» jamás llegaban a verse en la pantalla.
// Arreglos de esta versión: el informe pone PRIMERO las líneas que
// deciden (sesión, búsquedas, fallo, memoria) y la prueba en vivo va
// al final, que es lo que se corta; y «parati» queda blindado — si
// el riel falla, la causa queda registrada en «Último fallo» y sale
// un mensaje honesto en vez del genérico.

// FaceTrack 0.3.0 — la memoria del plugin.
//
// VEREDICTO con el que se construye esta versión: la búsqueda por
// palabras de Facebook quedó CERRADA con evidencia del teléfono
// (0.2.2–0.2.6). Las puertas de búsqueda entregan un cascarón sin
// vídeos ni páginas nombradas; y las páginas con sesión — portada,
// watch, páginas guardadas, tres páginas reales de 360–530 mil letras
// cada una — vienen SIN las llaves del GraphQL (dtsg:no · doc:0).
// Esas llaves nacen de JavaScript, y el plugin no ejecuta JavaScript:
// el mismo muro que TubeKino con sus PO tokens. La respuesta es la
// misma de siempre: una cascada de planes que sí funcionan.
//
// LA MEMORIA DEL PLUGIN: todo vídeo que pasa por FaceTrack (parati,
// páginas, enlaces, reels, «Ver más») queda recordado en el almacén
// del plugin. La búsqueda por palabras ahora es LOCAL: filtra esa
// memoria por título — sin acentos y sin distinguir mayúsculas. Se
// llena sola con el uso: mientras más se usa el plugin, más encuentra
// la búsqueda. Lo que sigue igual: enlaces pegados, páginas por nombre
// EXACTO (sin espacios), parati, mis páginas, filas del Inicio. El
// informe «debug» cuenta la memoria y explica la puerta cerrada (ya
// no gasta 13 s repitiendo la prueba muerta).

// FaceTrack 0.2.6 — las llaves donde sí hay sesión.
//
// La prueba del teléfono con la 0.2.5 (captura ~9:55) trajo dos
// verdades: (1) la puerta de búsqueda www se cerró más (simple:404, y
// el móvil contesta con un cascarón de 3.823 letras vacío); (2) la
// portada se pidió heredando la cara MÓVIL que dejó la escalera de la
// búsqueda — por eso dijo dtsg:no — y esa prueba no valió. Esta
// versión busca las llaves donde sí hay sesión de verdad: la PORTADA,
// la página del WATCH y la primera página guardada, todas SOLO por www
// y con la cara de navegador primero, sin heredar caras m. que traen
// cascarones vacíos. El POST a /api/graphql/ marca si la respuesta
// trae errores (llaves buenas pero consulta equivocada) y el informe
// «debug» cuenta cada fuente y qué respondió la puerta. Si ni así
// abre, queda la decisión honesta.

// FaceTrack 0.2.5 — las llaves con todos sus nombres.
//
// La prueba del teléfono con la 0.2.4 (captura ~9:43) contó la verdad:
// el cascarón de búsqueda trae el lsd (lsd:sí) pero ni token ni
// consultas (dtsg:no · doc:0). El token de Facebook hoy firma como
// DTSGInitData — la 0.2.4 solo conocía su nombre viejo,
// DTSGInitialToken — y las consultas pueden venir con las comillas
// escapadas una y otra vez. Esta versión caza el token por TODOS sus
// nombres, des-escapa la página en cascada (una, dos, tres veces) y,
// si el cascarón sigue mudo, va por las llaves a la PORTADA de
// Facebook (facebook.com), que las trae seguras. El POST a
// /api/graphql/ con las galletas sigue siendo la puerta; el informe
// «debug» cuenta cascarón, portada y qué respondió el POST.

// FaceTrack 0.2.4 — la puerta interna.
//
// La prueba del teléfono con la 0.2.3 contó la verdad completa (7 nov):
// las puertas de búsqueda —www, Watch, móvil— entregan un CASCARÓN sin
// un solo vídeo ni página nombrada (V:0, págs:0). Los resultados de
// búsqueda de Facebook se cargan por su puerta interna, GraphQL, que
// solo habla con JavaScript. PERO ese cascarón trae las LLAVES de esa
// puerta: el token fb_dtsg, el lsd y (a veces) el doc_id de las
// consultas. Esta versión las caza del cascarón y hace el POST a
// /api/graphql/ con las galletas de la sesión — la única puerta que
// puede traer resultados de verdad. El informe «debug» cuenta las
// llaves encontradas (dtsg/lsd/doc) y qué le respondió el POST; si el
// doc_id no es el de búsqueda o el formato cambió, quedan el respaldo
// de páginas y las puertas de siempre, y con esa captura se decide si
// la búsqueda por palabras es posible o se declara imposible con
// honestidad.

// FaceTrack 0.2.3 — el cascarón y el respaldo de páginas.
//
// El interrogatorio de la 0.2.2 contó la verdad del teléfono (7 nov):
// las puertas de búsqueda de www contestan con un CASCARÓN — 730 mil
// letras, 36 bloques JSON, sin muro, sin un solo vídeo. Los resultados
// de búsqueda se cargan hoy por la puerta interna de Facebook (con
// JavaScript), no en el HTML que le da al plugin. Pero en ese cascarón
// Facebook SÍ nombra las páginas que coinciden con la búsqueda (sus
// "username"). Así que esta versión: (1) prueba primero las puertas
// nuevas — la búsqueda de Watch y la móvil — por si alguna aún
// entrega resultados; (2) EL RESPALDO: si ninguna trae vídeos, caza
// las páginas nombradas en el cascarón y va directo a por los vídeos
// de la primera que exista (los vídeos de una página SÍ vienen
// renderizados en el HTML). El informe «debug» cuenta ahora, por cada
// puerta, los nodos de vídeo crudos (V:) y las páginas halladas
// (págs:) — con eso se ve si el cascarón trae perfiles o si habrá que
// ir a la puerta interna GraphQL.

// FaceTrack 0.2.2 — el interrogatorio del buscador.
//
// Primera prueba del teléfono con la sesión puesta (7 nov): la 0.2.1
// instaló bien (la lista «Tus páginas», la ventanita funcionó, sesión
// activa) pero la búsqueda real trajo 0 vídeos (con «anime»). El banco
// de pruebas no puede reproducirlo (Facebook bloquea la IP del
// servidor), así que esta versión INTERROGA: la búsqueda prueba hasta
// cuatro puertas (la general y la de vídeos, en www y en m.) y abre la
// primera con la cara de NAVEGADOR aunque la escalera tenga otra
// recordada — con las galletas puestas, esa cara es la que Facebook
// toma en serio para contestar. Y el informe «debug» trae la línea
// nueva «BÚSQUEDA EN VIVO»: qué cara abrió cada puerta, cuántas letras
// y bloques JSON trajo, si había muro, señal de MP4 y cuántos vídeos
// salieron. Con esa captura se sabe si Facebook entrega el esqueleto
// vacío (habría que ir a la puerta interna GraphQL) o un muro, y la
// 0.2.3 sale certera en vez de a ciegas.

// FaceTrack 0.2.1 — la lista de páginas.
//
// Qué pasó con la 0.2.0: le sumó tres ajustes de cookies a los 12 que
// ya había, y Kino solo admite 12 ajustes CON VALOR por plugin (sección,
// acción y estado no cuentan porque no guardan nada). El manifiesto
// quedó rebotado con "error en su kino-plugin.json" y el plugin no se
// actualizaba. El arreglo: las 12 casillas de páginas (Página 1..6 y
// Nombre de la fila 1..6) se funden en UNA lista, «Tus páginas», donde
// cada entrada trae su página y, si quiere, el nombre de su fila —
// hasta 12 páginas en un solo ajuste, y sobra espacio para los tres
// campos de cookies (el respaldo a mano de la ventanita). OJO: quien
// venía de la 0.1.x tiene que volver a escribir sus páginas en la
// lista nueva (las casillas viejas se van con sus valores); es una
// sola vez. Todo lo demás queda como en la 0.2.0.

// FaceTrack 0.2.0 — Facebook en Kino: ahora también con tu cuenta.
//
// Novedades de la 0.2.0 (la ventanita de sesión): en Ajustes del plugin
// está «Iniciar sesión en Facebook»: Kino abre su ventanita, uno entra
// a su cuenta y la ventana se cierra sola al quedar la sesión lista
// (Kino pregunta permiso en cada apertura; las galletas las guarda Kino
// en ajustes password y el plugin nunca las ve). Con la sesión activa:
// (1) el riel «Para ti» — los vídeos que trae tu algoritmo (escribe
// «parati» en el buscador, o mira la primera fila del Inicio); (2) la
// búsqueda REAL de Facebook por palabras (antes pedía sesión a secas);
// (3) las páginas por nombre con sus vídeos completos (antes Facebook
// le enseñaba al plugin una pared de login); (4) «mis paginas»: los
// vídeos de las páginas que sigue la cuenta (experimental, esa puerta
// de Facebook cambia seguido). Todo lo que ya funcionaba (enlaces
// pegados, escalera de caras, caza mayor, testigo, tahoe, informe
// debug) sigue igual — ahora, si hay sesión, las peticiones viajan con
// las galletas de la cuenta, que es lo que Facebook quiere ver para
// contestar de verdad.
//
// Honestidad de la 0.2.0: las tripas de la sesión solo se prueban de
// verdad en el teléfono; si «Para ti» o la búsqueda no traen nada, el
// informe «debug» dice si la sesión está activa. Sin sesión, el plugin
// funciona igual que siempre. Y Facebook puede negarse a dejar entrar
// dentro de una ventana embebida (como le pasa a Google con YouTube
// Music): si un día no deja, queda el respaldo de pegar las cookies.

// FaceTrack 0.1.6 — Facebook en Kino: vídeos públicos, nada más.
//
// Novedades de la 0.1.6 (el testigo y la caza mayor, juntos): dos frentes
// atacaron a la vez el mismo problema y aquí se funden en uno. La CAZA
// MAYOR: cuando una página abre pero viene sin señal de vídeo
// (marcaVideo), se sube la escalera DESDE ABAJO y solo se acepta la cara
// que entregue la página CON vídeo. EL TESTIGO: el reproductor público de
// incrustar (plugins/video.php?href=…), el que usan las webs para meter
// vídeos de Facebook sin sesión — ahora es peldaño en el reproductor
// (resolve) y pregunta estrella del detective: si el testigo tampoco
// trae MP4, Facebook solo entrega ese reel con sesión. Sus enlaces
// hd_src/sd_src ya cuentan como vídeo por todas partes.
//
// Novedades de la 0.1.5 (la caza mayor): el cuarto informe clavó la
// verdad — la cara que abre la puerta entrega la página del reel VACÍA
// de vídeo (445 mil letras sin un solo enlace de MP4, cero bloques JS,
// sin muro de sesión). Facebook reparte a veces la casa vacía según la
// cara. LA CAZA MAYOR: cuando una página abre pero viene sin señal de
// vídeo (marcaVideo: playable_url / browser_native / progressive por
// cualquier rincón), se sube la escalera DESDE ABAJO — navegador,
// galletas, simple, móviles — y solo se acepta la cara que entregue la
// página CON vídeo; la cara ganadora queda recordada. La usan la
// búsqueda (en la dirección final del enlace) y el reproductor (en cada
// dirección de vídeo). Y el detective 2.0: el informe "debug" ahora
// prueba en vivo el enlace, el REEL DIRECTO con todas las caras y la
// puerta trasera TAHOE — una sola captura dice qué cara (si alguna)
// trae el vídeo.
//
// Novedades de la 0.1.4 (el tercer informe: la puerta se abre pero la
// casa viene vacía): la escalera funcionó y la página del reel bajó
// entera, PERO con cero MP4 adentro — Facebook le entrega a veces una
// versión VACÍA de la página a la cara que abre. Tres trucos nuevos:
// (1) LOS BLOQUES JS: además de los data-sjs, se cazan los bloques
// handleServerJS / bigPipe.onPageletArrive / s.handle (con claves sin
// comillas y comillas simples, convertidas a JSON) — ahí vive el
// VideoConfig con los MP4 cuando el data-sjs viene vacío (el mismo
// respaldo que usa el extractor de yt-dlp); (2) LA SEGUNDA VUELTA: si
// una página abre pero trae el vídeo vacío, se vuelve a abrir empezando
// la escalera desde abajo (navegador, galletas...) — otra cara puede
// entregar la página buena; (3) LA PUERTA TRASERA: al reproducir se
// prueba también la dirección antigua video/tahoe/async/<id>, que
// contesta en JSON cuando las páginas de vídeo vienen vacías. El
// informe "debug" ahora cuenta los bloques js y dice si el enlace del
// vídeo (playable_url) anda suelto por el HTML crudo.
//
// Novedades de la 0.1.3 (el segundo informe del teléfono encontró al
// culpable): la escalera de la 0.1.2 funcionó — una cara pasó y la página
// del vídeo bajó entera (445 mil caracteres) — pero "vídeos: 0": la página
// era un REEL, y en los reels el vídeo vive en un nodo interior que llega
// SIN su número de identificación (lo lleva el nodo papá). El cazador
// viejo exigía ese número y tiraba el vídeo a la basura. Ahora: (1) el
// caminador PRESTA la cédula del papá al vídeo sin id (y si tampoco hay
// papá con cédula, inventa una a partir del enlace del MP4); (2) el
// respaldo a ojo en el HTML crudo también busca las marcas doble-escapadas
// (\"playable_url\"); (3) al reproducir un id se prueban también las
// direcciones de reel (www./reel/<id> y m./reel/<id>): los reels no siempre
// responden en video.php.
//
// Novedades de la 0.1.2 (el informe del teléfono dijo la verdad): al
// abrir el enlace compartido, Facebook respondió "HTTP 400": rechazo en
// la puerta, ni siquiera muro de sesión. Suele ser la CARA con que uno
// se presenta (los encabezados del navegador) o la galleta que falta.
// Ahora toda petición a Facebook sube por una ESCALERA de caras: la de
// Chrome (como antes), la de Chrome con una galleta de bienvenida
// (se visita primero la raíz de Facebook para que le den la galleta),
// la simple sin encabezados propios, y las versiones móviles (m.). El
// peldaño que funciona queda RECORDADO, y la próxima petición entra
// directo por él. El informe "debug" muestra la escalera completa con
// lo que respondió cada peldaño.
//
// Novedades de la 0.1.1 (primeras pruebas del teléfono): el Inicio sin
// páginas guardadas ya no lanza error (Kino muestra su aviso propio de
// "sin catálogos"); los enlaces se abren con margen dentro del presupuesto
// del buscador; si la página del enlace compartido no trae el vídeo, se
// rescata el id de la dirección final a la que redirige; el caminador del
// JSON lleva tope de profundidad (los árboles de Facebook son profundos);
// y "debug" hace una prueba EN VIVO del último enlace pegado, paso a
// paso, para saber qué le respondió Facebook al teléfono.
//
// Cómo funciona: Facebook entrega sus vídeos públicos como MP4 directo
// escondidos en la página, dentro de bloques JSON <script data-sjs>
// (el mismo que usa su web). Los enlaces de calidad alta están en
// browser_native_hd_url y los ligeros en browser_native_sd_url, con
// respaldo en playable_url y en el repartidor nuevo (progressive_urls).
// Esos enlaces van FIRMADOS y CADUCAN al rato: por eso se resuelven al
// momento de dar play, como hace TubeKino con YouTube.
//
// Qué trae la 0.1.0:
//  • Pega un enlace de Facebook en el buscador de Kino (fb.watch,
//    /watch/?v=, /videos/, /reel/, /share/v/...) y el vídeo sale directo.
//  • Escribe el nombre de una página (lo que va tras facebook.com/) y
//    salen sus vídeos.
//  • En Ajustes guardas hasta 6 páginas tuyas y cada una es una fila
//    del Inicio.
//
// Honestidad: Facebook cambia sus tripas cada cierto tiempo (los nombres
// de los campos ya cambiaron una vez); si un día un vídeo no sale, el
// plugin avisa con un mensaje claro en vez de quedarse mudo. La búsqueda
// general de Facebook pide iniciar sesión: por ahora se buscan enlaces
// pegados y páginas por nombre; el modo con tu cuenta (tu algoritmo, lo
// que sueles ver) llegará después con la ventanita de sesión.
//
// Truco de descarga: los MP4 de Facebook limitan la velocidad cuando se
// piden con el navegador normal; el reproductor los pide presentándose
// como "facebookexternalhit/1.1" (el rastreador de vistas previas del
// propio Facebook), que no está limitado.

const VERSION = "0.4.4";

// La cara con la que se piden las páginas (un Chrome de escritorio).
const UA_PAGINA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
// La cara con la que el reproductor pide los MP4 (sin límite de velocidad).
const UA_VIDEO = "facebookexternalhit/1.1";

// Diagnóstico de la última jugada (se ve buscando "debug").
let trazaBusqueda = "";
let trazaHome = "";
let trazaResolve = "";
let trazaError = "";
let trazaPaginas = "";
let trazaParati = "";

// Caché de los vídeos de cada página pedida (30 min): el Inicio y el
// "Ver más" de una misma fila no gastan dos descargas iguales.
var cachePag = {};

// ---------- «Descubre»: el catálogo de filas por tema ----------
// La experiencia de catálogo: filas fijas de páginas que publican
// vídeos cada día, elegidas por tema (las pidió el usuario: anime,
// doramas, películas, música, AMV y videojuegos). Los nombres son los
// que van tras facebook.com/. El teléfono es el juez: las que no
// traigan vídeos hoy no salen en la portada, y si alguna nunca trae,
// se cambia aquí abajo. No gastan ajustes: cada fila usa la caché de
// páginas de 30 min igual que las páginas tuyas.
const DESCUBRE = [
  { pag: "clipsAnimeLatino", fila: "Anime" },
  { pag: "DoramasCoreanosViki", fila: "Doramas" },
  { pag: "ViendoMovies", fila: "Películas" },
  { pag: "Videomusic.i", fila: "Música" },
  { pag: "AnimAMV168", fila: "AMV" },
  { pag: "meristation", fila: "Videojuegos" }
];

// ---------- el catálogo Descubre que sobrevive ----------

// Las filas Descubre que ya trajeron vídeos quedan GUARDADAS en el
// almacén del teléfono (3 h): la próxima visita nace llena aunque una
// página tarde o no conteste — la caché en memoria moría con la
// instancia del plugin (Kino la renueva al pasar por el reproductor)
// y el catálogo se vaciaba con ella.
function guardarDescubre(filasDatos) {
  const ligeras = [];
  for (let i = 0; i < filasDatos.length; i++) {
    ligeras.push({ slug: filasDatos[i].slug, fila: filasDatos[i].titulo, items: filasDatos[i].items.slice(0, 12) });
  }
  const datos = JSON.stringify({ t: Date.now(), filas: ligeras });
  try { kino.storage.set("fbDescubre", datos); return; } catch (e) { /* se recorta */ }
  try {
    const pocas = [];
    for (let i = 0; i < ligeras.length && i < 3; i++) {
      pocas.push({ slug: ligeras[i].slug, fila: ligeras[i].fila, items: ligeras[i].items.slice(0, 8) });
    }
    kino.storage.set("fbDescubre", JSON.stringify({ t: Date.now(), filas: pocas }));
  } catch (e2) { /* sin espacio: el catálogo vive solo esta visita */ }
}

// Las filas Descubre guardadas (null si no hay o si pasaron las 3 h;
// con toleraViejo sirve de respaldo aunque ya estén frías).
function descubreGuardado(toleraViejo) {
  try {
    const bruto = String(kino.storage.get("fbDescubre") || "");
    if (!bruto) return null;
    const datos = JSON.parse(bruto);
    if (!datos || !Array.isArray(datos.filas) || datos.filas.length === 0) return null;
    if (!toleraViejo && Date.now() - (datos.t || 0) > 10800000) return null;
    return datos;
  } catch (e) { return null; }
}

// Las filas guardadas convertidas en filas de Kino.
function filasDeGuardado(datos) {
  const filas = [];
  for (let i = 0; i < datos.filas.length; i++) {
    const f = datos.filas[i] || {};
    const items = Array.isArray(f.items) ? f.items : [];
    if (!f.slug || items.length === 0) continue;
    filas.push({
      id: "fila.desc." + String(f.slug).replace(/[^A-Za-z0-9._~-]/g, "-"),
      title: String(f.fila || f.slug),
      items: items,
      ref: "pg:" + f.slug,
      genre: "otros"
    });
  }
  return filas;
}

// Una promesa con tope de tiempo: si la página no contesta a tiempo, la
// fila se omite sin esperarla (las 6 van en paralelo, ninguna bloquea).
function conTope(promesa, ms) {
  return new Promise(function (resolver) {
    let listo = false;
    setTimeout(function () { if (!listo) { listo = true; resolver([]); } }, ms);
    Promise.resolve(promesa).then(
      function (v) { if (!listo) { listo = true; resolver(v); } },
      function () { if (!listo) { listo = true; resolver([]); } }
    );
  });
}

// ---------- la memoria del plugin: búsqueda local ----------

// Todo vídeo que pasa por FaceTrack (parati, páginas, enlaces, reels,
// «Ver más») queda recordado aquí: {id, ref, ti, ot, po, rm, t}. La
// búsqueda por palabras de Facebook está cerrada (sus resultados viven
// detrás de GraphQL con llaves que nacen de JavaScript, y el plugin no
// ejecuta JavaScript); la memoria es la búsqueda local: filtra por
// título lo que ya se vio. Se llena sola con el uso.
var memoriaLista = null;
var memoriaSucia = false;

// Texto normalizado para comparar: minúsculas, sin acentos, espacios
// simples. Así «Anime Fandub Latino» encuentra «anime fandub latíno».
function normTexto(t) {
  let s = String(t || "").toLowerCase();
  try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { /* sin normalize */ }
  return s.replace(/\s+/g, " ").trim();
}

// La memoria vive en el almacén del plugin (una sola clave, JSON).
function cargarMemoria() {
  if (memoriaLista) return memoriaLista;
  memoriaLista = [];
  try {
    const bruto = String(kino.storage.get("fbMemoria") || "");
    if (bruto) {
      const arr = JSON.parse(bruto);
      if (Array.isArray(arr)) memoriaLista = arr;
    }
  } catch (e) { memoriaLista = []; }
  return memoriaLista;
}

// Guarda la memoria. Si el almacén se llena, se recorta a los 40 más
// recientes y se reintenta una vez (lección de MangaTrack).
function guardarMemoria() {
  if (!memoriaSucia) return;
  try {
    kino.storage.set("fbMemoria", JSON.stringify(memoriaLista));
  } catch (e) {
    try {
      memoriaLista = memoriaLista.slice(-40);
      kino.storage.set("fbMemoria", JSON.stringify(memoriaLista));
    } catch (e2) { /* sin espacio: la memoria vive solo este uso */ }
  }
  memoriaSucia = false;
}

// Recuerda un vídeo (dedupe por id, tope 120). La primera vez que se
// ve queda su fecha; si vuelve a pasar, se refresca su ficha sin
// cambiar la fecha. Si la memoria falla, el vídeo se entrega igual:
// recordar nunca detiene nada.
function recordarItem(it) {
  if (!it || !it.id || String(it.ref || "").indexOf("v:") !== 0) return;
  cargarMemoria();
  const registro = {
    id: String(it.id).slice(0, 60),
    ref: String(it.ref).slice(0, 80),
    ti: String(it.title || "").slice(0, 140),
    ot: String(it.originalTitle || "").slice(0, 120),
    po: String(it.poster || "").slice(0, 300),
    rm: it.runtimeMinutes || 0,
    t: Date.now()
  };
  let hallado = false;
  for (let i = 0; i < memoriaLista.length; i++) {
    const r = memoriaLista[i];
    if (r && r.id === registro.id) {
      if (r.ti !== registro.ti || r.ot !== registro.ot || r.po !== registro.po || r.rm !== registro.rm) {
        memoriaLista[i] = { id: r.id, ref: registro.ref || r.ref, ti: registro.ti, ot: registro.ot, po: registro.po, rm: registro.rm, t: r.t || registro.t };
        memoriaSucia = true;
      }
      hallado = true;
      break;
    }
  }
  if (!hallado) {
    memoriaLista.push(registro);
    memoriaSucia = true;
  }
  while (memoriaLista.length > 120) { memoriaLista.shift(); memoriaSucia = true; }
  guardarMemoria();
}

// BÚSQUEDA LOCAL: filtra la memoria por título (normalizado). Primero
// pide TODAS las palabras de la búsqueda; si ninguna ficha las trae
// todas, conforma con las que tengan CUALQUIERA. Orden: lo visto más
// recientemente primero.
function memoriaBuscar(q, limite) {
  cargarMemoria();
  const palabras = normTexto(q).split(" ").filter(function (p) { return p.length > 1; });
  if (palabras.length === 0 || memoriaLista.length === 0) return [];
  const todas = [];
  const algunas = [];
  for (let i = 0; i < memoriaLista.length; i++) {
    const r = memoriaLista[i];
    if (!r || !r.ref) continue;
    const texto = normTexto(r.ti) + " " + normTexto(r.ot);
    let cuenta = 0;
    for (let p = 0; p < palabras.length; p++) {
      if (texto.indexOf(palabras[p]) >= 0) cuenta++;
    }
    if (cuenta === palabras.length) todas.push(r);
    else if (cuenta > 0) algunas.push(r);
  }
  const elegidos = todas.length > 0 ? todas : algunas;
  elegidos.sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
  const items = [];
  for (let i = 0; i < elegidos.length && items.length < limite; i++) {
    const r = elegidos[i];
    const it = { id: r.id, ref: r.ref, title: r.ti || "Video de Facebook", kind: "movie" };
    if (r.po) it.poster = r.po;
    if (r.ot) it.originalTitle = r.ot;
    it.overview = "Visto antes en FaceTrack · búsqueda local (memoria: " + memoriaLista.length + " vídeo(s))";
    if (r.rm) it.runtimeMinutes = r.rm;
    items.push(it);
  }
  return items;
}

// ---------- sesión: la ventanita de Kino (visualBrowser) ----------

// Las galletas de la cuenta, guardadas por Kino en tres ajustes password
// (la lista puede pasar de los 500 caracteres de uno solo: Kino la
// reparte y aquí se lee en orden, SIN separador). Vacías = sin sesión
// (o sesión cerrada con el botón de Ajustes).
function galletasSesion() {
  try {
    if (String(kino.storage.get("fbFuera") || "") === "1") return "";
    const trozos = [kino.config.get("fbCookie1"), kino.config.get("fbCookie2"), kino.config.get("fbCookie3")];
    let gal = "";
    for (let i = 0; i < trozos.length; i++) gal += String(trozos[i] || "").trim();
    return gal;
  } catch (e) { return ""; }
}

// ¿Hay sesión de Facebook? La definen dos galletas: c_user (quién es)
// y xs (la llave). Sin las dos, Facebook no reconoce a nadie.
function sesionActiva() {
  const gal = galletasSesion();
  return gal.indexOf("c_user=") >= 0 && gal.indexOf("xs=") >= 0;
}

// ¿Este Kino sabe abrir la ventanita de sesión? (Los Kinos anteriores a
// 0.9.81 no la conocen: queda el respaldo de pegar las cookies a mano.)
function hayVentanita() {
  try { return !!(kino.visualBrowser && kino.visualBrowser.available); } catch (e) { return false; }
}

// ---------- pedir páginas: la escalera contra el HTTP 400 ----------

// La cara de Chrome con la que se presentan las peticiones.
const ENCABEZADOS = {
  "User-Agent": UA_PAGINA,
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "es-ES,es;q=0.9,es-419;q=0.8,en;q=0.7"
};

// Una petición sola, con o sin cara propia.
async function pedirSimple(url, tope, tiempoMs, conEncabezados) {
  const opciones = { timeoutMs: tiempoMs || 9000, maxBytes: tope || 1200000 };
  // Con sesión, TODAS las peticiones viajan con las galletas de la
  // cuenta: es lo que Facebook quiere ver para contestar de verdad
  // (el riel Para ti, la búsqueda, las páginas completas).
  const gal = galletasSesion();
  if (gal) {
    opciones.headers = conEncabezados
      ? Object.assign({}, ENCABEZADOS, { "Cookie": gal })
      : { "Cookie": gal };
  } else if (conEncabezados) {
    opciones.headers = ENCABEZADOS;
  }
  const r = await kino.fetch(url, opciones);
  if (!r.ok) throw kino.error("unavailable", "HTTP " + r.status + " en " + url.slice(0, 90));
  return r;
}

// La dirección móvil equivalente (a veces responde donde www dice que no).
function versionMovil(url) {
  return String(url).replace("://www.facebook.com/", "://m.facebook.com/");
}

// Abre una página de Facebook subiendo por la escalera de caras hasta que
// una deje pasar. Devuelve { r, traza }: r es null si ninguna pudo, y la
// traza dice qué respondió cada peldaño (se ve en "debug"). Con
// reiniciar=true se ignora la cara recordada y se empieza desde abajo:
// a veces una cara abre la puerta pero entrega una página VACÍA (sin
// vídeo), y otra cara entrega la página buena.
async function abrirFacebook(url, tope, tiempoMs, sinMovil, reiniciar) {
  let via = "";
  try { via = reiniciar ? "" : String(kino.storage.get("fbVia") || ""); } catch (e) { /* sin almacén */ }
  const todas = [
    { nombre: "navegador", enc: true, calentar: false, movil: false },
    { nombre: "galletas", enc: true, calentar: true, movil: false },
    { nombre: "simple", enc: false, calentar: false, movil: false },
    { nombre: "m.navegador", enc: true, calentar: false, movil: true },
    { nombre: "m.simple", enc: false, calentar: false, movil: true }
  ];
  const variantes = [];
  for (let i = 0; i < todas.length; i++) {
    if (todas[i].movil && sinMovil) continue;
    if (todas[i].nombre === via && !reiniciar) variantes.unshift(todas[i]);
    else variantes.push(todas[i]);
  }
  const traza = [];
  for (let i = 0; i < variantes.length; i++) {
    const v = variantes[i];
    const destino = v.movil ? versionMovil(url) : url;
    try {
      if (v.calentar) {
        // La galleta de bienvenida: visitar la raíz para que le den una
        // galleta a la jarra antes de pedir el vídeo.
        try { await pedirSimple("https://www.facebook.com/", 20000, 5000, true); } catch (e) { /* la que se pueda */ }
      }
      const r = await pedirSimple(destino, tope, tiempoMs, v.enc);
      traza.push(v.nombre + ":" + r.status);
      if (r.ok) {
        try { kino.storage.set("fbVia", v.nombre); } catch (e) { /* sin almacén */ }
        return { r: r, traza: traza };
      }
    } catch (e) {
      const m = /HTTP (\d+)/.exec(String(e && e.message ? e.message : String(e)));
      traza.push(v.nombre + ":" + (m ? m[1] : "x"));
    }
  }
  return { r: null, traza: traza };
}

// ¿El HTML crudo trae señal de vídeo? (algún enlace de MP4 por cualquier
// rincón: playable_url, browser_native, progressive, hd_src del testigo)
function marcaVideo(html) {
  return typeof html === "string" && (
    html.indexOf("playable_url") >= 0 ||
    html.indexOf("browser_native_hd_url") >= 0 ||
    html.indexOf("browser_native_sd_url") >= 0 ||
    html.indexOf("progressive_url") >= 0 ||
    html.indexOf("hd_src") >= 0 ||
    html.indexOf("sd_src") >= 0);
}

// LA CAZA MAYOR: sube la escalera DESDE ABAJO (navegador, galletas,
// simple, móviles) y solo acepta una página que traiga señal de vídeo —
// una cara puede abrir la puerta y entregar la casa VACÍA; la caza sigue
// subiendo hasta la cara que entregue la casa buena. La cara que gana
// queda recordada (fbVia) para las siguientes. Devuelve
// { ok, cara, texto, traza }: ok=false si ninguna cara trajo vídeo.
async function cazarConVideo(url, tope, tiempoMs, traza) {
  const todas = [
    { nombre: "navegador", enc: true, calentar: false, movil: false },
    { nombre: "galletas", enc: true, calentar: true, movil: false },
    { nombre: "simple", enc: false, calentar: false, movil: false },
    { nombre: "m.navegador", enc: true, calentar: false, movil: true },
    { nombre: "m.simple", enc: false, calentar: false, movil: true }
  ];
  for (let i = 0; i < todas.length; i++) {
    const v = todas[i];
    const destino = v.movil ? versionMovil(url) : url;
    try {
      if (v.calentar) {
        try { await pedirSimple("https://www.facebook.com/", 20000, 5000, true); } catch (e) { /* la que se pueda */ }
      }
      const r = await pedirSimple(destino, tope, tiempoMs, v.enc);
      const texto = r.text();
      traza.push(v.nombre + ":" + r.status);
      if (r.ok && marcaVideo(texto)) {
        try { kino.storage.set("fbVia", v.nombre); } catch (e) { /* sin almacén */ }
        return { ok: true, cara: v.nombre, texto: texto, traza: traza };
      }
    } catch (e) {
      const m = /HTTP (\d+)/.exec(String(e && e.message ? e.message : String(e)));
      traza.push(v.nombre + ":" + (m ? m[1] : "x"));
    }
  }
  return { ok: false, traza: traza };
}

// La puerta trasera tahoe contesta "for (;;);{...}": se pela el prefijo
// y se viste de bloque data-sjs para que el cazador lo lea igual.
function pelarTahoe(url, texto) {
  if (String(url).indexOf("/tahoe/") < 0) return texto;
  const pos = texto.indexOf("{");
  if (pos > 0) return '<script type="application/json" data-sjs>' + texto.slice(pos) + "</script>";
  return texto;
}

// Quita el escape de un pedazo de cadena tal como viene en el JSON
// (https:\/\/, \u0025...). Si no se puede, al menos se desenreda lo común.
function soltar(s) {
  if (!s) return "";
  try { return JSON.parse('"' + s + '"'); } catch (e) { /* abajo */ }
  return String(s)
    .replace(/\\\//g, "/")
    .replace(/\\u([0-9a-fA-F]{4})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); });
}

// ---------- cazar vídeos en la página ----------

// Los bloques <script data-sjs>{...}</script> de Facebook: ahí vive el
// JSON con los vídeos (la misma ruta que sigue el extractor de yt-dlp,
// la referencia viva de Facebook).
function bloquesSjs(html) {
  const fuera = [];
  const rx = /<script[^>]*\bdata-sjs\b[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = rx.exec(html)) !== null) {
    const cuerpo = m[1].trim();
    if (cuerpo.length < 2 || cuerpo.charAt(0) !== "{") continue;
    try { fuera.push(JSON.parse(cuerpo)); } catch (e) { /* bloque roto: al siguiente */ }
  }
  return fuera;
}

// La llave que cierra la que abre en la posición ini: cuenta la profundidad
// y respeta las cadenas (para no confundirse con llaves dentro de textos).
function cierreDe(s, ini) {
  let prof = 0;
  let enCadena = "";
  for (let i = ini; i < s.length; i++) {
    const ch = s.charAt(i);
    if (enCadena) {
      if (ch === "\\") { i++; continue; }
      if (ch === enCadena) enCadena = "";
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") { enCadena = ch; continue; }
    if (ch === "{") prof++;
    else if (ch === "}") {
      prof--;
      if (prof === 0) return i;
    }
  }
  return -1;
}

// Un objeto JS (con claves sin comillas, comillas simples...) convertido a
// JSON. Si no se deja, devuelve null.
function jsonDeJs(s) {
  try { return JSON.parse(s); } catch (e) { /* a convertir */ }
  let t = String(s);
  t = t.replace(/'(?:[^'\\\n]|\\.)*'/g, function (x) { return '"' + x.slice(1, -1).replace(/"/g, '\\"') + '"'; });
  t = t.replace(/([{,]\s*)([A-Za-z_$][A-Za-z0-9_$]*)(\s*:)/g, '$1"$2"$3');
  t = t.replace(/,\s*([}\]])/g, "$1");
  try { return JSON.parse(t); } catch (e) { return null; }
}

// Los bloques JS que NO son data-sjs: handleServerJS, bigPipe.onPageletArrive
// y s.handle. Ahí vive el VideoConfig con los MP4 cuando la página viene
// "vacía" (el mismo respaldo que usa el extractor de yt-dlp).
function bloquesJs(html) {
  const fuera = [];
  const marcas = [
    /handleServerJS\s*\(\s*\{/g,
    /bigPipe\.onPageletArrive\s*\(\s*\{/g,
    /\bs\.handle\s*\(\s*\{/g
  ];
  for (let m = 0; m < marcas.length; m++) {
    marcas[m].lastIndex = 0;
    let hit;
    while ((hit = marcas[m].exec(html)) !== null) {
      const ini = html.indexOf("{", hit.index + hit[0].length - 1);
      if (ini < 0) break;
      const fin = cierreDe(html, ini);
      if (fin < 0 || fin - ini > 2000000) break;
      const obj = jsonDeJs(html.slice(ini, fin + 1));
      if (obj) fuera.push(obj);
      marcas[m].lastIndex = fin;
    }
  }
  return fuera;
}

// ¿Es este objeto un vídeo de Facebook?
function esVideo(n) {
  if (!n || typeof n !== "object" || Array.isArray(n)) return false;
  if (n.__typename === "Video") return true;
  // Algunas páginas traen el vídeo sin la etiqueta, pero con enlaces.
  // LOS REELS llegan así y SIN id: el id lo lleva el nodo papá, y el
  // caminador se lo presta — no se vuelve a exigir aquí. hd_src/sd_src
  // son los enlaces del reproductor público de incrustar (el testigo).
  if (n.browser_native_hd_url || n.browser_native_sd_url || n.playable_url ||
      n.progressive_urls || n.hd_src || n.sd_src) return true;
  return false;
}

// Camina el JSON en busca de vídeos (con tope de nodos y de profundidad:
// los árboles de Facebook son hondos, pero no hay vídeo a más de 200 pisos).
// ctxId es la cédula del nodo papá. ctxVideo es el vídeo papá SIN enlaces
// (el caso del reel): cuando un hijo suyo trae los enlaces, se los sube
// con la cédula del vídeo, no la de cualquier nodo del camino.
function caminar(nodo, fuera, cuenta, profundidad, ctxId, ctxVideo) {
  if (!nodo || typeof nodo !== "object" || cuenta.n > 250000) return;
  if (profundidad > 200) return;
  cuenta.n = cuenta.n + 1;
  if (Array.isArray(nodo)) {
    for (let i = 0; i < nodo.length; i++) caminar(nodo[i], fuera, cuenta, profundidad + 1, ctxId, ctxVideo);
    return;
  }
  let miId = "";
  if (typeof nodo.id === "string" || typeof nodo.id === "number") miId = String(nodo.id);
  if (!miId && (typeof nodo.videoId === "string" || typeof nodo.videoId === "number")) miId = String(nodo.videoId);
  let videoPapa = ctxVideo;
  if (esVideo(nodo)) {
    const u = urlsDeVideo(nodo);
    if (u.hd || u.sd) {
      if (ctxVideo) {
        // El vídeo del reel: el hijo trae los enlaces, el papá la cédula
        // y el título. Se hereda del papá lo que falte.
        nodo.__id = ctxVideo.__id || miId || ctxId || "";
        for (const k in ctxVideo) {
          if (k.charAt(0) === "_") continue;
          if (ctxVideo[k] !== undefined && ctxVideo[k] !== null &&
              (nodo[k] === undefined || nodo[k] === null)) nodo[k] = ctxVideo[k];
        }
      } else {
        nodo.__id = miId || ctxId || "";
      }
      fuera.push(nodo);
      videoPapa = null;
    } else {
      // Vídeo sin enlaces propios: sus hijos con enlaces le pertenecen.
      nodo.__id = miId || ctxId || "";
      fuera.push(nodo);
      videoPapa = nodo;
    }
  }
  for (const k in nodo) caminar(nodo[k], fuera, cuenta, profundidad + 1, miId || ctxId, videoPapa);
}

// Todos los vídeos de una página, sin repetir id. Si el mismo id aparece
// en dos nodos (el reel: el papá con la cédula, el hijo con los enlaces),
// gana el que trae los enlaces, heredando del otro lo que le falte.
// Se caminan los bloques data-sjs Y los bloques JS (handleServerJS y
// compañía), donde vive el VideoConfig cuando el data-sjs viene vacío.
function videosDeHtml(html) {
  const nodos = [];
  const cuenta = { n: 0 };
  const bloques = bloquesSjs(html).concat(bloquesJs(html));
  for (let i = 0; i < bloques.length; i++) caminar(bloques[i], nodos, cuenta, 0, "");
  const porId = {};
  const orden = [];
  for (let i = 0; i < nodos.length; i++) {
    let id = String(nodos[i].id || nodos[i].videoId || nodos[i].__id || "");
    const u = urlsDeVideo(nodos[i]);
    if (!id) {
      // Ni cédula propia ni prestada: se inventa una a partir del MP4,
      // solo para no repetir el mismo vídeo en la lista.
      const base = u.hd || u.sd || "";
      id = base ? "fb" + hashDe(base).slice(0, 12) : "";
    }
    if (!id) continue;
    if (!porId[id]) {
      porId[id] = { nodo: nodos[i], urls: u };
      orden.push(id);
    } else {
      const prev = porId[id];
      if ((!prev.urls.hd && !prev.urls.sd) && (u.hd || u.sd)) {
        const nuevo = nodos[i];
        for (const k in prev.nodo) {
          if (k.charAt(0) === "_") continue;
          if (prev.nodo[k] !== undefined && prev.nodo[k] !== null &&
              (nuevo[k] === undefined || nuevo[k] === null)) nuevo[k] = prev.nodo[k];
        }
        prev.nodo = nuevo;
        prev.urls = u;
      }
    }
  }
  const fuera = [];
  for (let i = 0; i < orden.length; i++) {
    const e = porId[orden[i]];
    e.nodo.__id = orden[i];
    fuera.push(e.nodo);
  }
  return fuera;
}

// Respaldo plano: si el JSON no se dejó leer, los enlaces también se
// encuentran a ojo en el HTML crudo. Las marcas a veces vienen
// doble-escapadas (\"playable_url\"): se des-escapa y se caza otra vez.
// v0.4.2 — LA CLASIFICACIÓN POR ETIQUETA (la receta Faceboost): Facebook
// sirve los vídeos como DASH (audio y video en fragmentos separados) MÁS
// un archivo «progressive» muxed que el player también pide; la etiqueta
// viaja en el parámetro efg (base64url) decodificado a JSON (vencode_tag)
// y en el parámetro tag. El progressive SIEMPRE gana.
const B64URL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64decUrl(s) {
  s = String(s).replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+\/]/g, "");
  let out = "", bits = 0, acc = 0;
  for (let i = 0; i < s.length; i++) {
    const v = B64URL.indexOf(s.charAt(i));
    if (v < 0) continue;
    acc = ((acc << 6) | v) & 0xffffff;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out += String.fromCharCode((acc >> bits) & 0xff);
      acc &= (1 << bits) - 1;
    }
  }
  return out;
}
function limpiarUrlCruda(u) {
  return String(u)
    .replace(/\\u002[fF]/g, "/")
    .replace(/\\\//g, "/")
    .replace(/\\u([0-9a-fA-F]{4})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); });
}
function claseDeMp4(u) {
  try {
    let tag = "", vtag = "";
    const qi = u.indexOf("?");
    if (qi >= 0) {
      const partes = u.slice(qi + 1).split("&");
      for (let i = 0; i < partes.length; i++) {
        const p = partes[i];
        const eq = p.indexOf("=");
        if (eq < 0) continue;
        const k = p.slice(0, eq);
        const v = p.slice(eq + 1);
        if (k === "tag") { try { tag = decodeURIComponent(v); } catch (e1) { tag = v; } }
        else if (k === "efg") {
          try {
            const j = JSON.parse(b64decUrl(v));
            vtag = String(j.vencode_tag || j.v_encode_tag || "");
          } catch (e2) { /* efg ilegible: queda la etiqueta del tag */ }
        }
      }
    }
    const s = (vtag + " " + tag).toLowerCase();
    if (s.indexOf("progressive") >= 0 || s.indexOf("sve_") >= 0 || s.indexOf("browser_native") >= 0) return "progressive";
    if (s.indexOf("_audio") >= 0 || s.indexOf("vbr3_audio") >= 0) return "audio";
    return "video";
  } catch (e) { return "unknown"; }
}

function urlsCrudas(html) {
  const fuera = { hd: "", sd: "" };
  const cazas = [html];
  try {
    cazas.push(html
      .replace(/\\"/g, '"')
      .replace(/\\\\u([0-9a-fA-F]{4})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); }));
  } catch (e) { /* se caza sobre el original */ }
  for (let c = 0; c < cazas.length; c++) {
    const rx = /"(browser_native_hd_url|browser_native_sd_url|playable_url_quality_hd|playable_url|hd_src|sd_src)":"((?:[^"\\]|\\.)*)"/g;
    let m;
    while ((m = rx.exec(cazas[c])) !== null) {
      const u = soltar(m[2]);
      if (!u || u.indexOf("http") !== 0) continue;
      if (/\.mpd(\?|$)/i.test(u) || /\.m3u8(\?|$)/i.test(u)) continue;
      if (m[1] === "browser_native_hd_url" || m[1] === "playable_url_quality_hd" || m[1] === "hd_src") {
        if (!fuera.hd) fuera.hd = u;
      } else {
        if (!fuera.sd) fuera.sd = u;
      }
    }
  }
  // v0.4.2 — LA CAZA CRUDA: si las etiquetas nombradas no vinieron,
  // se cazan TODOS los .mp4 de video de fbcdn en la página y gana el
  // «progressive» (muxed, audio+video) por su etiqueta; los fragmentos
  // de solo-audio se descartan.
  if (!fuera.hd && !fuera.sd) {
    const mp4s = [];
    const rx2 = /https?:(?:\\?\/){2}[^"'\s<>]*fbcdn[^"'\s<>]*\.mp4\?[^"'\s<>]*/g;
    for (let c = 0; c < cazas.length; c++) {
      let m2;
      while ((m2 = rx2.exec(cazas[c])) !== null) {
        const u2 = limpiarUrlCruda(m2[0]);
        if (u2 && u2.indexOf(".mp4?") > 0 && mp4s.indexOf(u2) < 0) mp4s.push(u2);
      }
    }
    let prog = "", otro = "";
    for (let i = 0; i < mp4s.length; i++) {
      const clase = claseDeMp4(mp4s[i]);
      if (clase === "progressive") { if (!prog) prog = mp4s[i]; }
      else if (clase !== "audio" && !otro) otro = mp4s[i];
    }
    if (prog) fuera.hd = prog;
    else if (otro) fuera.sd = otro;
  }
  return fuera;
}

// Los enlaces de un vídeo, en orden de calidad: el repartidor viejo
// (browser_native_* / playable_url) y el nuevo (progressive_urls).
function urlsDeVideo(v) {
  if (!v || typeof v !== "object") return { hd: "", sd: "" };
  const campo = function (k) {
    if (typeof v[k] === "string" && v[k]) return v[k];
    const legado = v.videoDeliveryLegacyFields;
    if (legado && typeof legado[k] === "string" && legado[k]) return legado[k];
    return "";
  };
  let hd = campo("browser_native_hd_url") || campo("playable_url_quality_hd") || campo("hd_src");
  let sd = campo("browser_native_sd_url") || campo("playable_url") || campo("sd_src");
  const frag = v.videoDeliveryResponseFragment && v.videoDeliveryResponseFragment.videoDeliveryResponseResult;
  const prog = frag && Array.isArray(frag.progressive_urls) ? frag.progressive_urls : [];
  for (let i = 0; i < prog.length; i++) {
    const p = prog[i] || {};
    const u = typeof p.progressive_url === "string" ? p.progressive_url : "";
    if (!u || u.indexOf("http") !== 0 || /\.mpd(\?|$)/i.test(u) || /\.m3u8(\?|$)/i.test(u)) continue;
    const cal = (p.metadata && typeof p.metadata.quality === "string" ? p.metadata.quality : "").toUpperCase();
    if (cal.indexOf("HD") >= 0 || cal.indexOf("1080") >= 0 || cal.indexOf("720") >= 0) {
      if (!hd) hd = u;
    } else {
      if (!sd) sd = u;
    }
  }
  if (hd && /\.mpd(\?|$)/i.test(hd)) hd = "";
  if (sd && /\.mpd(\?|$)/i.test(sd)) sd = "";
  return { hd: hd, sd: sd };
}

// ---------- datos bonitos de un vídeo ----------

function textoDe(x) {
  if (!x) return "";
  if (typeof x === "string") return x;
  if (typeof x.text === "string") return x.text;
  return "";
}

function tituloDe(v) {
  const cs = v.creation_story;
  const caminos = [
    v.name,
    v.savable_description,
    cs && cs.comet_sections && cs.comet_sections.message && cs.comet_sections.message.story && cs.comet_sections.message.story.message,
    v.message,
    cs && cs.message
  ];
  for (let i = 0; i < caminos.length; i++) {
    const t = textoDe(caminos[i]).trim();
    if (t) return t;
  }
  return "";
}

function duenoDe(v) {
  const cs = v.creation_story;
  const sfvc = cs && cs.short_form_video_context && cs.short_form_video_context.video_owner;
  return textoDe(v.owner && v.owner.name) || textoDe(sfvc && sfvc.name);
}

function posterDe(v) {
  const c1 = v.thumbnailImage && v.thumbnailImage.uri;
  const c2 = v.preferred_thumbnail && v.preferred_thumbnail.image && v.preferred_thumbnail.image.uri;
  if (typeof c1 === "string" && c1) return c1;
  if (typeof c2 === "string" && c2) return c2;
  return "";
}

function haceTexto(segundos) {
  if (!segundos || segundos <= 0) return "";
  const paso = Math.floor(Date.now() / 1000) - segundos;
  if (paso < 0) return "";
  if (paso < 3600) return "hace " + Math.max(1, Math.floor(paso / 60)) + " min";
  if (paso < 86400) return "hace " + Math.floor(paso / 3600) + " h";
  if (paso < 2592000) return "hace " + Math.floor(paso / 86400) + " días";
  return "hace " + Math.floor(paso / 2592000) + " meses";
}

// Un nodo de vídeo convertido en tarjeta de Kino.
function itemDeVideo(v, nombrePagina, posterRespaldo) {
  const id = String(v.id || v.videoId || v.__id || "");
  if (!id) return null;
  const urls = urlsDeVideo(v);
  // Sin enlaces solo se acepta si el nodo es un Video de verdad:
  // al reproducir se vuelve a pedir la página de todas formas.
  if (!urls.hd && !urls.sd && v.__typename !== "Video") return null;
  const titulo = tituloDe(v).trim();
  const dueno = (duenoDe(v) || nombrePagina || "").trim();
  const item = {
    id: "fbv." + id,
    ref: "v:" + id,
    title: (titulo || "Video de Facebook").slice(0, 140),
    kind: "movie"
  };
  const poster = posterDe(v) || posterRespaldo || "";
  if (poster) item.poster = poster;
  if (dueno) item.originalTitle = dueno.slice(0, 120);
  const partes = [];
  if (dueno) partes.push("Página: " + dueno);
  const hace = haceTexto(typeof v.creation_time === "number" ? v.creation_time : 0);
  if (hace) partes.push(hace);
  const desc = textoDe(v.savable_description).trim();
  if (desc && desc !== titulo) partes.push(desc);
  if (partes.length) item.overview = partes.join(" · ").slice(0, 300);
  const ms = typeof v.playable_duration_in_ms === "number" ? v.playable_duration_in_ms : 0;
  if (ms >= 60000) item.runtimeMinutes = Math.min(1000, Math.round(ms / 60000));
  if (typeof v.creation_time === "number" && v.creation_time > 0) {
    item.year = new Date(v.creation_time * 1000).getUTCFullYear();
  }
  // LA MEMORIA DEL PLUGIN: todo vídeo que pasa por aquí queda
  // recordado para la búsqueda local. Si la memoria falla, el vídeo
  // se entrega igual: recordar nunca detiene nada.
  try { recordarItem(item); } catch (e) { /* memoria rota: no detiene nada */ }
  return item;
}

// ---------- meta etiquetas (respaldo) ----------

function metaOg(html, propiedad) {
  const rx1 = new RegExp('<meta[^>]+property=["\']' + propiedad + '["\'][^>]+content=["\']([^"\']*)["\']', "i");
  const m1 = rx1.exec(html);
  if (m1) return soltar(m1[1]);
  const rx2 = new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]+property=["\']' + propiedad + '["\']', "i");
  const m2 = rx2.exec(html);
  return m2 ? soltar(m2[1]) : "";
}

// ---------- enlaces pegados ----------

// ¿Es esto un enlace de Facebook? Acepta con y sin https://.
function enlaceFacebook(q) {
  let s = String(q || "").trim();
  if (!s) return null;
  // El enlace puede venir rodeado de palabras: se saca de donde esté.
  const m = /https?:\/\/(?:www\.|m\.|web\.|mbasic\.)?(?:facebook\.com|fb\.watch|fb\.me)\/[^\s"'<>]+/i.exec(s);
  if (m) return m[0].replace(/[,.;:!?)»"']+$/, "");
  if (/^(?:www\.|m\.|web\.|mbasic\.)?(?:facebook\.com|fb\.watch|fb\.me)\//i.test(s)) return "https://" + s;
  return null;
}

// El id de vídeo escondido en una dirección de Facebook (si lo hay):
// watch/?v=..., video.php?v=..., /videos/<id>, /reel/<id>.
function idDeUrl(url) {
  const u = String(url || "");
  const rutas = [
    /[?&]v=([A-Za-z0-9_-]{5,40})/,
    /\/videos\/([A-Za-z0-9_-]{5,40})/,
    /\/reel\/([A-Za-z0-9_-]{5,40})/,
    /\/video\/([A-Za-z0-9_-]{5,40})/
  ];
  for (let i = 0; i < rutas.length; i++) {
    const m = rutas[i].exec(u);
    if (m) return m[1];
  }
  return "";
}

// ¿Pinta a muro de sesión la página que llegó?
function pintaMuro(html) {
  return html.indexOf("login_form") >= 0 || html.indexOf("Log into Facebook") >= 0 ||
    html.indexOf("Iniciar sesión en Facebook") >= 0;
}

// El ítem de un enlace pegado: se abre la página y se lee su vídeo.
async function itemDeEnlace(url) {
  trazaBusqueda = "enlace pegado: " + url.slice(0, 80);
  const t0 = Date.now();
  // El enlace se guarda ANTES de abrirlo: aunque falle, el informe
  // "debug" lo tiene para su prueba en vivo.
  try { kino.storage.set("fbUltimo", url); } catch (e) { /* sin almacén */ }
  const ab = await abrirFacebook(url, 1200000, 9000, false);
  if (!ab.r) {
    trazaError = "ninguna cara pudo abrir el enlace: " + ab.traza.join(", ");
    throw kino.error("not_found", "no se pudo abrir " + url.slice(0, 80), {
      userMessage: "Facebook no dejó abrir ese enlace desde la app. Prueba de nuevo en un rato; escribiendo debug sale el informe."
    });
  }
  let html = ab.r.text();
  let videos = videosDeHtml(html);
  let posterOg = metaOg(html, "og:image");
  trazaBusqueda = "enlace: escalera " + ab.traza.join(" → ") + " · " + html.length +
    " caracteres · " + videos.length + " vídeo(s) · muro: " + (pintaMuro(html) ? "sí" : "no");
  // La página abrió pero vino VACÍA de vídeo (el caso del reel): la caza
  // mayor en la dirección final, con todas las caras desde abajo.
  const idFinal0 = idDeUrl(ab.r.url || url);
  if (videos.length === 0 && idFinal0 && Date.now() - t0 < 9000) {
    const tra = [];
    const caza = await cazarConVideo("https://www.facebook.com/reel/" + encodeURIComponent(idFinal0), 1200000, 7000, tra);
    trazaBusqueda = trazaBusqueda + " ‖ caza: " + (caza.ok ? caza.cara + " trajo el vídeo" : tra.join(","));
    if (caza.ok) {
      html = caza.texto;
      videos = videosDeHtml(html);
      posterOg = posterOg || metaOg(html, "og:image");
    }
  }
  if (videos.length > 0) {
    const it = itemDeVideo(videos[0], "", posterOg);
    if (it) return [it];
  }
  // Los /share/ a veces redirigen a una dirección con el id: se rescata de ahí.
  const idFinal = idDeUrl(ab.r.url || url);
  const og = metaOg(html, "og:video:secure_url") || metaOg(html, "og:video:url") || metaOg(html, "og:video");
  const tituloOg = metaOg(html, "og:title") || "Video de Facebook";
  if (idFinal) {
    trazaBusqueda = trazaBusqueda + " → id rescatado de la dirección final";
    return [{
      id: "fbv." + idFinal,
      ref: "v:" + idFinal,
      title: tituloOg.slice(0, 140),
      kind: "movie",
      poster: posterOg || undefined,
      overview: "Enlace pegado · se resuelve al reproducir"
    }];
  }
  if (og) {
    return [{
      id: "fbv." + hashDe(og),
      ref: "u:" + url,
      title: tituloOg.slice(0, 140),
      kind: "movie",
      poster: posterOg || undefined,
      overview: "Enlace pegado · se resuelve al reproducir"
    }];
  }
  trazaError = "la página del enlace no trajo vídeo (" + html.length + " caracteres" +
    (pintaMuro(html) ? ", muro de sesión" : "") + ")";
  throw kino.error("not_found", "sin vídeo en " + url.slice(0, 90), {
    userMessage: "Ese enlace no trajo un vídeo: puede ser privado, haberse borrado o pedir iniciar sesión. Escribe debug para el informe."
  });
}

// ---------- páginas por nombre ----------

function slugDe(s) {
  let u = String(s || "").trim();
  if (!u) return "";
  let m = /^https?:\/\/[^\/]+\/([^\/?#]+)/i.exec(u);
  if (m) u = m[1];
  else {
    const m2 = /^(?:www\.|m\.|web\.)?facebook\.com\/([^\/?#]+)/i.exec(u);
    if (m2) u = m2[1];
  }
  u = u.replace(/\/+$/, "");
  if (!/^[A-Za-z0-9.\-_]{2,60}$/.test(u)) return "";
  // Direcciones que NO son páginas de nadie.
  if (/^(?:watch|reel|share|video|videos|story|stories|groups|marketplace|events|pages|login|profile|people|public|hashtag|search|gaming|reels)$/i.test(u)) return "";
  return u;
}

// Los vídeos de una página (con caché de 30 min). Si la pestaña de vídeos
// no trae nada, se prueba la raíz de la página: los vídeos de sus
// publicaciones también viven en el JSON.
async function videosDePagina(slug, planoMs, relevoMs) {
  // v0.4.4 — PRESUPUESTO EXPLÍCITO: el teléfono probó que el fetch
  // plano casi nunca trae vídeos y se comía el reloj (la traza
  // «oculto» del relevo nunca llegó a escribirse). Quien llama decide:
  // planoMs para el fetch plano (default 5000) y relevoMs para el
  // navegador oculto (default 9000; 0 = sin relevo, que es lo que el
  // Inicio necesita para no reventar el presupuesto de Kino).
  if (typeof planoMs !== "number" || !(planoMs > 0)) planoMs = 5000;
  if (typeof relevoMs !== "number" || !(relevoMs >= 0)) relevoMs = 9000;
  const c = cachePag[slug];
  if (c && Date.now() - c.t < 1800000) return c.nodos;
  let nodos = [];
  const urls = [
    "https://www.facebook.com/" + slug + "/videos/",
    "https://www.facebook.com/" + slug + "/"
  ];
  const inicio = Date.now();
  const visto = [];
  for (let i = 0; i < urls.length && nodos.length === 0; i++) {
    // El buscador tiene un presupuesto: si la primera dirección ya lo gastó,
    // no se espera a la segunda (mejor un aviso honesto que un timeout).
    if (i > 0 && Date.now() - inicio > planoMs * 0.6) break;
    const topeIntento = Math.min(9000, Math.max(1500, Math.round(planoMs - (Date.now() - inicio))));
    const ab = await abrirFacebook(urls[i], 1200000, topeIntento, false);
    const etiqueta = i === 0 ? "videos" : "raíz";
    if (ab.r) {
      const texto = ab.r.text();
      const hallados = videosDeHtml(texto);
      visto.push(etiqueta + " " + ab.traza.join(",") + "/" + Math.round(texto.length / 1000) + "k/V:" + hallados.length);
      if (hallados.length > 0) nodos = hallados;
    } else {
      visto.push(etiqueta + " ✗ " + ab.traza.join(","));
    }
  }
  // v0.4.3 — EL RELEVO DEL NAVEGADOR OCULTO (kino.browser.page): el HTML
  // plano de las páginas de Facebook ya no trae los vídeos (los arma
  // JavaScript después: el informe del teléfono contó 505 mil letras y
  // 0 vídeos). Si el fetch no trajo nada, la página se abre en la vista
  // web oculta de Kino — que SÍ ejecuta los scripts — con waitFor
  // esperando la señal de vídeo; ese HTML ya lleva los nodos. La llamada
  // solo procede cuando la persona está usando la app (regla de Kino) y
  // Kino recorta el tiempo al presupuesto que queda de la llamada.
  if (relevoMs > 0 && nodos.length === 0 && typeof kino.browser !== "undefined" && kino.browser && typeof kino.browser.page === "function") {
    try {
      const leida = await kino.browser.page(urls[0], {
        waitFor: "browser_native_(hd|sd)_url|playable_url|progressive_url",
        timeoutMs: relevoMs,
      });
      const textoB = leida && typeof leida.html === "string" ? leida.html : "";
      if (textoB) {
        const halladosB = videosDeHtml(textoB);
        visto.push("oculto " + Math.round(textoB.length / 1000) + "k/V:" + halladosB.length);
        if (halladosB.length > 0) nodos = halladosB;
      } else {
        visto.push("oculto sin HTML");
      }
    } catch (eB) {
      visto.push("oculto ✗ " + String((eB && eB.message) || eB).slice(0, 50));
    }
  }
  trazaPaginas = (slug + ": " + visto.join(" ‖ ")).slice(0, 200);
  // Los más nuevos primero cuando se sabe cuándo se publicaron.
  nodos.sort(function (a, b) {
    const ta = typeof a.creation_time === "number" ? a.creation_time : 0;
    const tb = typeof b.creation_time === "number" ? b.creation_time : 0;
    return tb - ta;
  });
  cachePag[slug] = { nodos: nodos, t: Date.now() };
  const claves = Object.keys(cachePag);
  if (claves.length > 8) {
    claves.sort(function (x, y) { return cachePag[x].t - cachePag[y].t; });
    while (claves.length > 8) delete cachePag[claves.shift()];
  }
  return nodos;
}

async function itemsDePagina(slug, limite, nombrePagina, planoMs, relevoMs) {
  const nodos = await videosDePagina(slug, planoMs, relevoMs);
  const items = [];
  for (let i = 0; i < nodos.length && items.length < limite; i++) {
    const it = itemDeVideo(nodos[i], nombrePagina, "");
    if (it) items.push(it);
  }
  return items;
}

// Las páginas guardadas en Ajustes: la lista «Tus páginas», donde cada
// entrada trae su página y, si quiere, el nombre de su fila. (Antes eran
// 12 casillas sueltas; Kino solo admite 12 ajustes con valor y las
// cookies necesitaban el espacio.)
function paginasGuardadas() {
  const fuera = [];
  let entradas = null;
  try { entradas = kino.config.get("misPaginas"); } catch (e) { entradas = null; }
  if (!Array.isArray(entradas)) return fuera;
  for (let i = 0; i < entradas.length; i++) {
    const e = entradas[i] || {};
    const bruto = String(e.pag || "").trim();
    if (!bruto) continue;
    const slug = slugDe(bruto);
    if (!slug) continue;
    fuera.push({ slug: slug, nombre: String(e.fila || "").trim() });
  }
  return fuera;
}

// ---------- «Para ti»: el riel del algoritmo (con sesión) ----------

// Los vídeos que el algoritmo de la cuenta trae: la página de watch,
// la de reels y la portada. EL ORDEN LO DECIDIÓ EL TELÉFONO: la
// captura de la 0.3.2 (16:04) contó la caza completa — reels viene
// mudo en todas las caras (358 mil letras y cero vídeos) y el que
// SIRVE el riel es la página de watch con cara de navegador:
// «watch: nav:200/487k/V:8». Así que watch va primero y la caza se
// acaba en el primer intento del común de las veces (unos segundos);
// lo demás queda de respaldo por si Facebook cambia de humor. Cada
// intento sigue quedando en la línea «Riel Para ti» del informe (un *
// significa que la página traía señal de vídeo que no se dejó leer).
// Con caché de 15 min. El orden de los VÍDEOS no se toca: es el del
// riel.
async function videosParaTi() {
  const c = cachePag["*parati"];
  if (c && Date.now() - c.t < 900000) return c.nodos;
  let nodos = [];
  const urls = [
    { nombre: "watch", url: "https://www.facebook.com/watch/" },
    { nombre: "reels", url: "https://www.facebook.com/reels/" },
    { nombre: "portada", url: "https://www.facebook.com/" }
  ];
  const caras = [
    { nombre: "nav", enc: true, movil: false },
    { nombre: "sim", enc: false, movil: false },
    { nombre: "m.nav", enc: true, movil: true },
    { nombre: "m.sim", enc: false, movil: true }
  ];
  const t0 = Date.now();
  const paso = [];
  let seAcabo = false;
  for (let u = 0; u < urls.length && !seAcabo && nodos.length === 0; u++) {
    paso.push(urls[u].nombre + ":");
    for (let f = 0; f < caras.length && nodos.length === 0; f++) {
      const restante = 7000 - (Date.now() - t0);
      if (restante < 1500) { paso.push("sin tiempo"); seAcabo = true; break; }
      const destino = caras[f].movil ? versionMovil(urls[u].url) : urls[u].url;
      try {
        const r = await pedirSimple(destino, 1200000, Math.min(4000, restante), caras[f].enc);
        const texto = r.text();
        const hallados = videosDeHtml(texto);
        paso.push(caras[f].nombre + ":" + r.status + "/" + Math.round(texto.length / 1000) + "k/V:" + hallados.length + (marcaVideo(texto) ? "*" : ""));
        if (hallados.length > 0) nodos = hallados;
      } catch (e) {
        const m = /HTTP (\d+)/.exec(String(e && e.message ? e.message : String(e)));
        paso.push(caras[f].nombre + ":" + (m ? m[1] : "x"));
      }
    }
  }
  trazaParati = paso.join(" ").slice(0, 260);
  try { kino.storage.set("fbTrazaParati", trazaParati); } catch (e) { /* sin almacén */ }
  cachePag["*parati"] = { nodos: nodos, t: Date.now() };
  return nodos;
}

async function itemsDeParaTi(limite) {
  const nodos = await videosParaTi();
  const items = [];
  for (let i = 0; i < nodos.length && items.length < limite; i++) {
    const it = itemDeVideo(nodos[i], "", "");
    if (it) items.push(it);
  }
  return items;
}

// ---------- búsqueda real y páginas seguidas (con sesión) ----------

// Las LLAVES de la puerta interna, cazadas del cascarón (0.2.5): el
// token fb_dtsg — que hoy firma como DTSGInitData, no solo con su
// nombre viejo DTSGInitialToken —, el lsd y los doc_id de las
// consultas embebidas. Las páginas de Facebook escapan sus comillas
// una y otra vez: se des-escapa en cascada y se caza en cada nivel.
function tokensDe(plano) {
  const fuera = { dtsg: "", lsd: "", docs: [] };
  const niveles = [plano];
  let s = plano;
  while (s.indexOf('\\"') >= 0 && niveles.length < 6) {
    s = s.split('\\"').join('"');
    niveles.push(s);
  }
  const vistos = {};
  for (let n = 0; n < niveles.length; n++) {
    const t = niveles[n];
    if (!fuera.dtsg) {
      const m = /"DTSG[A-Za-z]{0,24}",\[\],\{"token":"([^"]{5,200})"/.exec(t) ||
        /name="fb_dtsg"\s+value="([^"]{5,200})"/.exec(t) ||
        /"fb_dtsg":"([^"]{5,200})"/.exec(t);
      if (m) fuera.dtsg = m[1];
    }
    if (!fuera.lsd) {
      const m = /"LSD",\[\],\{"token":"([^"]{5,60})"/.exec(t) ||
        /name="lsd"\s+value="([^"]{5,60})"/.exec(t) ||
        /"lsd":"([^"]{5,60})"/.exec(t);
      if (m) fuera.lsd = m[1];
    }
    const rxD = /"doc_id"\s*:\s*\\?"(\d{8,25})/g;
    let mm;
    while ((mm = rxD.exec(t)) !== null) {
      if (!vistos[mm[1]]) { vistos[mm[1]] = true; fuera.docs.push(mm[1]); }
    }
  }
  return fuera;
}

// Las llaves de una página que sí abre con sesión: SOLO por www y con
// la cara de navegador primero (sin heredar caras m. que dejan
// cascarones vacíos), y caza lo que traiga.
async function llavesDe(url, tiempoMs) {
  const ab = await abrirFacebook(url, 1200000, tiempoMs, true, true);
  if (!ab.r) return { tokens: null, parte: "✗ " + ab.traza.join(",") };
  const html = ab.r.text();
  return { tokens: tokensDe(html.split('\\"').join('"')), parte: html.length + " car" };
}

// Busca las llaves donde sí hay sesión de verdad: la portada, la
// página del watch y (si hay) la primera página guardada. Para cuando
// el cascarón de búsqueda viene mudo. Devuelve las llaves completas
// (o tan completas como se pudo) y deja en la traza lo que halló cada
// fuente.
async function completarLlaves(tokens, partes, presupuesto) {
  if (!tokens) tokens = { dtsg: "", lsd: "", docs: [] };
  const fuentes = [["portada", "https://www.facebook.com/"], ["watch", "https://www.facebook.com/watch/"]];
  try {
    const pgs = paginasGuardadas();
    if (pgs.length > 0 && pgs[0].slug) {
      fuentes.push(["página @" + pgs[0].slug, "https://www.facebook.com/" + pgs[0].slug + "/videos/"]);
    }
  } catch (e) { /* sin páginas guardadas */ }
  for (let f = 0; f < fuentes.length; f++) {
    if ((tokens.dtsg && tokens.docs.length > 0) || Date.now() > presupuesto) break;
    const fr = await llavesDe(fuentes[f][1], 4000);
    if (!fr.tokens) { partes.push(fuentes[f][0] + " " + fr.parte); continue; }
    if (!tokens.dtsg) tokens.dtsg = fr.tokens.dtsg;
    if (!tokens.lsd) tokens.lsd = fr.tokens.lsd;
    for (let d = 0; d < fr.tokens.docs.length; d++) {
      if (tokens.docs.indexOf(fr.tokens.docs[d]) < 0) tokens.docs.push(fr.tokens.docs[d]);
    }
    partes.push(fuentes[f][0] + " " + fr.parte + " · dtsg:" + (tokens.dtsg ? "sí" : "no") + " · doc:" + tokens.docs.length);
  }
  return tokens;
}

// La respuesta de GraphQL es JSON (a veces con el prefijo "for (;;);"):
// se pela, se camina igual que un bloque de página y salen los vídeos.
function nodosDeTexto(texto) {
  let t = String(texto || "");
  const pos = t.indexOf("{");
  if (pos > 0) t = t.slice(pos);
  let obj = null;
  try { obj = JSON.parse(t); } catch (e) { return []; }
  const nodos = [];
  const cuenta = { n: 0 };
  caminar(obj, nodos, cuenta, 0, "");
  const porId = {};
  const orden = [];
  for (let i = 0; i < nodos.length; i++) {
    let id = String(nodos[i].id || nodos[i].videoId || nodos[i].__id || "");
    const u = urlsDeVideo(nodos[i]);
    if (!id) { const base = u.hd || u.sd || ""; id = base ? "fb" + hashDe(base).slice(0, 12) : ""; }
    if (!id) continue;
    if (!porId[id]) { porId[id] = { nodo: nodos[i], urls: u }; orden.push(id); }
  }
  const fuera = [];
  for (let j = 0; j < orden.length; j++) {
    const e = porId[orden[j]];
    e.nodo.__id = orden[j];
    fuera.push(e.nodo);
  }
  return fuera;
}

// LA PUERTA INTERNA: el POST a /api/graphql/ con las llaves del cascarón
// y las galletas de la sesión. Si Facebook acepta, la respuesta trae
// los resultados de verdad.
async function pedirGraphQL(q, docId, dtsg, lsd, vertical) {
  const gal = galletasSesion();
  const mc = /c_user=(\d+)/.exec(gal);
  const av = mc ? mc[1] : "";
  const variables = JSON.stringify({
    params: {
      serialized: "query:{" + q + "}|search_vertical:" + (vertical || ""),
      has_chrono_list: true, has_chrono_list_sorted: false, has_chrono_list_reverse: false,
      has_keyword: false, has_local_content: false, is_awaiting_vertical: false,
      is_awaiting_local_content: false, is_location_search: false, is_esh_filtered_search: false,
      query_source: null, scope: null, vertical: null
    },
    searchVertical: vertical || null,
    cursor: null,
    resultsIDS: []
  });
  const formulario = {
    av: av, __user: av, __a: "1", __comet_req: "7",
    fb_api_caller_class: "RelayModern",
    fb_api_req_friendly_name: "CometSearchRootContentContainerQuery",
    variables: variables,
    doc_id: String(docId),
    server_timestamps: "true",
    fb_dtsg: dtsg
  };
  if (lsd) formulario.lsd = lsd;
  const opciones = {
    method: "POST",
    headers: { "User-Agent": UA_PAGINA, "Content-Type": "application/x-www-form-urlencoded" },
    body: { form: formulario },
    timeoutMs: 4000,
    maxBytes: 1500000
  };
  if (gal) opciones.headers["Cookie"] = gal;
  try {
    const r = await kino.fetch("https://www.facebook.com/api/graphql/", opciones);
    if (!r.ok) return { nodos: [], parte: "graphql(doc:…" + String(docId).slice(-6) + ") HTTP " + r.status };
    const t = r.text();
    const nodos = nodosDeTexto(t);
    const conErr = t.indexOf('"errors"') >= 0 || t.indexOf("debug_info") >= 0;
    return { nodos: nodos, parte: "graphql(doc:…" + String(docId).slice(-6) + ") · " + t.length + " car · vídeos:" + nodos.length + (conErr ? " · CON ERRORES" : "") };
  } catch (e) {
    const m = /HTTP (\d+)/.exec(String(e && e.message ? e.message : String(e)));
    return { nodos: [], parte: "graphql(doc:…" + String(docId).slice(-6) + ") ✗ " + (m ? m[1] : "x") };
  }
}

// Con sesión, la búsqueda de Facebook... LA PUERTA INTERNA: los
// resultados se cargan por GraphQL, no en el HTML — las puertas
// entregan un cascarón (V:0, págs:0, contado en el teléfono). Pero el
// cascarón trae las LLAVES de la puerta interna: esta versión las caza
// y hace el POST con las galletas. Si no abre, quedan las puertas de
// Watch y móvil y el respaldo de páginas (los «username» del cascarón
// y el nombre de la búsqueda sin espacios).
async function itemsDeBusquedaReal(q, limite) {
  let nodos = [];
  const inicio = Date.now();
  const partes = [];
  const candidatos = {};
  // 1. EL CASCARÓN: sus llaves y las páginas que nombre.
  let tokens = null;
  {
    const ab = await abrirFacebook("https://www.facebook.com/search/top?q=" + encodeURIComponent(q), 1200000, 5000, false, true);
    if (ab.r) {
      const html = ab.r.text();
      const plano = html.split('\\"').join('"');
      const rxU = /"username":"([A-Za-z0-9.\-_]{2,60})"/g;
      let mu;
      while ((mu = rxU.exec(plano)) !== null) { if (!candidatos[mu[1]]) candidatos[mu[1]] = true; }
      tokens = tokensDe(plano);
      partes.push("www " + ab.traza.join("→") + " · " + html.length + " car · dtsg:" + (tokens.dtsg ? "sí" : "no") +
        " · lsd:" + (tokens.lsd ? "sí" : "no") + " · doc:" + tokens.docs.length +
        " · vídeos:" + videosDeHtml(html).length);
    } else {
      partes.push("www ✗ " + ab.traza.join(","));
    }
  }
  // 1b. Si el cascarón trajo las llaves incompletas, se buscan donde sí
  // hay sesión de verdad: la portada, el watch y (si hay) la primera
  // página guardada — esas páginas sí se abren enteras.
  if (!tokens || !tokens.dtsg || tokens.docs.length === 0) {
    tokens = await completarLlaves(tokens, partes, inicio + 7500);
  }
  // 2. LA PUERTA INTERNA: el POST con las llaves (hasta dos doc_id).
  if (tokens && tokens.dtsg && tokens.docs.length > 0) {
    const cuantos = Math.min(tokens.docs.length, 2);
    for (let g = 0; g < cuantos && nodos.length === 0; g++) {
      if (Date.now() - inicio > 11000) break;
      const gr = await pedirGraphQL(q, tokens.docs[g], tokens.dtsg, tokens.lsd, g === 0 ? "videos" : "");
      partes.push(gr.parte);
      if (gr.nodos.length > 0) nodos = gr.nodos;
    }
  } else if (tokens) {
    partes.push("graphql: sin llaves en ninguna fuente");
  }
  // 3. Las otras puertas (Watch y móvil), por si alguna aún responde.
  const puertas = [
    { nombre: "watch", url: "https://www.facebook.com/watch/search/?q=" + encodeURIComponent(q) },
    { nombre: "m.general", url: "https://m.facebook.com/search/top?q=" + encodeURIComponent(q) }
  ];
  for (let i = 0; i < puertas.length && nodos.length === 0; i++) {
    if (Date.now() - inicio > 9500) break;
    const ab = await abrirFacebook(puertas[i].url, 1200000, 4000, false, false);
    if (!ab.r) { partes.push(puertas[i].nombre + " ✗"); continue; }
    const n = videosDeHtml(ab.r.text());
    partes.push(puertas[i].nombre + " · vídeos:" + n.length);
    if (n.length > 0) nodos = n;
  }
  let items = [];
  for (let i = 0; i < nodos.length && items.length < limite; i++) {
    const it = itemDeVideo(nodos[i], "", "");
    if (it) items.push(it);
  }
  // EL RESPALDO: las páginas que nombró el cascarón (y el nombre de la
  // búsqueda sin espacios, por si es una página): sus vídeos sí vienen
  // renderizados en el HTML. (Si la rama de páginas ya probó ese nombre,
  // no se repite.)
  if (items.length === 0) {
    const nombres = Object.keys(candidatos);
    const sinEspacios = q.replace(/ /g, "");
    if (sinEspacios && !candidatos[sinEspacios] && /^[A-Za-z0-9.\-_]{2,60}$/.test(sinEspacios)) nombres.push(sinEspacios);
    for (let c = 0; c < nombres.length && c < 2 && Date.now() - inicio < 11500; c++) {
      const slug = slugDe(nombres[c]);
      if (!slug) continue;
      if (slug === q && trazaBusqueda.indexOf("página: ") === 0) continue;
      const ab = await abrirFacebook("https://www.facebook.com/" + slug + "/videos/", 1200000, 5000, false);
      if (!ab.r) continue;
      const n2 = videosDeHtml(ab.r.text());
      for (let i2 = 0; i2 < n2.length && items.length < limite; i2++) {
        const it = itemDeVideo(n2[i2], slug, "");
        if (it) items.push(it);
      }
      if (items.length > 0) {
        partes.push("respaldo: @" + slug + " → " + items.length + " vídeo(s)");
        try { cachePag[slug] = { nodos: n2, t: Date.now() }; } catch (e) { /* sin caché */ }
        break;
      }
    }
  }
  trazaBusqueda = ((trazaBusqueda && trazaBusqueda.indexOf("página: ") === 0 ? trazaBusqueda + " ‖ " : "") +
    "búsqueda real «" + q.slice(0, 30) + "» ‖ " + partes.join(" ‖ ")).slice(0, 460);
  return items;
}

// Los vídeos de las páginas que sigue la cuenta (experimental: esa
// puerta de Facebook cambia seguido; si un día no trae, se dice).
async function itemsDePaginasSeguidas(limite) {
  let nodos = [];
  const urls = [
    "https://www.facebook.com/pages/feed/",
    "https://www.facebook.com/pages/"
  ];
  const inicio = Date.now();
  for (let i = 0; i < urls.length && nodos.length === 0; i++) {
    if (i > 0 && Date.now() - inicio > 7000) break;
    const ab = await abrirFacebook(urls[i], 1200000, 8000, false);
    if (ab.r) nodos = videosDeHtml(ab.r.text());
  }
  trazaBusqueda = "páginas seguidas: " + nodos.length + " vídeo(s)";
  const items = [];
  for (let i = 0; i < nodos.length && items.length < limite; i++) {
    const it = itemDeVideo(nodos[i], "", "");
    if (it) items.push(it);
  }
  return items;
}

// ---------- el buscador de Kino ----------

export async function search(query) {
  const q = query && query.q ? String(query.q).trim() : "";
  if (!q) return [];

  // Informe técnico (como en TubeKino): escribir "debug" o "estado".
  const ql = q.toLowerCase();
  if (ql === "debug" || ql === "estado") return await informeDebug();

  // ¿Enlace pegado de Facebook?
  const enlace = enlaceFacebook(q);
  if (enlace) return await itemDeEnlace(enlace);

  // «Para ti»: el riel del algoritmo de la cuenta (pide sesión).
  if (ql === "para ti" || ql === "parati" || ql === "para-ti" || ql === "reels") {
    if (!sesionActiva()) {
      trazaBusqueda = "para ti sin sesión: rechazado";
      throw kino.error("auth_required", "para ti sin sesión", {
        userMessage: "El riel Para ti usa tu cuenta: inicia sesión en Ajustes del plugin (Iniciar sesión en Facebook) y escribe parati."
      });
    }
    trazaBusqueda = "para ti (con sesión)";
    let items;
    try {
      items = await itemsDeParaTi(30);
    } catch (e) {
      // El riel falló a medio camino (fetch, cara, parse): que quede
      // el rastro en «Último fallo» y un mensaje honesto — nunca el
      // genérico de Kino que no dice nada.
      const motivo = String((e && e.message) ? e.message : e).slice(0, 120);
      trazaError = "para ti: " + motivo;
      throw kino.error("unavailable", "para ti falló: " + motivo, {
        userMessage: "El riel Para ti falló al abrirse (" + motivo + "). Escribe debug: la línea «Último fallo» guarda la causa."
      });
    }
    if (items.length > 0) return items;
    trazaError = "para ti vacío (reels y watch sin vídeos)";
    throw kino.error("not_found", "para ti vacío", {
      userMessage: "El riel Para ti no trajo vídeos ahora mismo. Escribe debug para el informe."
    });
  }

  // Las páginas que sigue la cuenta (experimental).
  if (ql === "mis paginas" || ql === "mis páginas" || ql === "paginas") {
    if (!sesionActiva()) {
      trazaBusqueda = "mis páginas sin sesión: rechazado";
      throw kino.error("auth_required", "mis páginas sin sesión", {
        userMessage: "Mis páginas usa tu cuenta: inicia sesión en Ajustes del plugin y escribe mis paginas."
      });
    }
    const items = await itemsDePaginasSeguidas(30);
    if (items.length > 0) return items;
    throw kino.error("not_found", "páginas seguidas vacías", {
      userMessage: "No trajo vídeos de tus páginas ahora mismo (puerta experimental de Facebook). Escribe debug."
    });
  }


  // La última búsqueda queda guardada para el informe "debug".
  try { kino.storage.set("fbQ", q); } catch (e) { /* sin almacén */ }

  // ¿Nombre de una página? (los nombres de Facebook no llevan espacios)
  if (/^[A-Za-z0-9.\-_]{2,60}$/.test(q)) {
    trazaBusqueda = "página: " + q;
    // v0.4.4 — EL RELEVO EN PRIMERA FILA (lección del teléfono: el fetch
    // plano se comía el reloj y el navegador oculto nunca entraba): el
    // plano se recorta a 3.5 s y el navegador oculto recibe 9.5 s, con
    // cinta total de 13.5 s contra los ~15 s de Kino. Si ni así llega,
    // la memoria local responde.
    let items = [];
    try { items = (await conTope(itemsDePagina(q, 30, "", 3500, 9500), 13500)) || []; } catch (ePag) { items = []; }
    if (items.length > 0) return items;
    // La página no trajo vídeos: queda la búsqueda LOCAL en la
    // memoria (la puerta de palabras de Facebook está cerrada).
    const locales = memoriaBuscar(q, 30);
    if (locales.length > 0) return locales;
    throw kino.error("not_found", "página sin vídeos: " + q, {
      userMessage: "No encontré vídeos públicos de esa página (o no existe). El nombre es lo que va tras facebook.com/, sin espacios."
    });
  }

  // BÚSQUEDA LOCAL: la búsqueda por palabras de Facebook quedó cerrada
  // con evidencia (0.2.2–0.2.6): sus resultados solo viven detrás de
  // GraphQL con llaves que nacen de JavaScript, y el plugin no ejecuta
  // JavaScript. Lo que sí se puede: buscar ENTRE LO YA VISTO — la
  // memoria del plugin (parati, páginas, enlaces, reels).
  trazaBusqueda = "búsqueda local (memoria): «" + q.slice(0, 30) + "»";
  const locales = memoriaBuscar(q, 30);
  if (locales.length > 0) return locales;
  // LA PUERTA DE PÁGINAS: cualquier texto también puede ser el nombre
  // de una página (los nombres de Facebook no llevan espacios) —
  // «viajes extremos» → viajesextremos. Si la memoria no tenía nada,
  // se intenta la página antes de rendirse: es lo más cerca de
  // «buscar lo que quiera» que la puerta cerrada permite.
  const slugTexto = slugDe(q.replace(/ /g, ""));
  if (slugTexto) {
    trazaBusqueda = "página (por nombre): " + slugTexto + " ‖ " + trazaBusqueda;
    let itemsT = [];
    try { itemsT = (await conTope(itemsDePagina(slugTexto, 30, "", 3500, 9500), 13500)) || []; } catch (eT) { itemsT = []; }
    if (itemsT.length > 0) return itemsT;
  }
  const nMemoria = cargarMemoria().length;
  throw kino.error("not_found", "sin resultados locales: " + q.slice(0, 60), {
    userMessage: "La búsqueda por palabras de Facebook quedó cerrada (sus resultados viven detrás de una puerta que el plugin no abre). Esto sí funciona: escribir el nombre de una página SIN espacios (ej: videojuegos) trae sus vídeos; también pega enlaces o escribe parati. Miré además lo ya visto en el plugin: hay " + nMemoria + " vídeo(s) en la memoria, y se llena sola mientras usas parati, tus páginas y enlaces."
  });
}

// ---------- el Inicio ----------

export async function home() {
  const pags = paginasGuardadas();
  const conSesion = sesionActiva();
  // Sin páginas guardadas ya no se devuelve vacío: el catálogo
  // «Descubre» puede llenar la portada él solo, con o sin sesión.
  const inicio = Date.now();
  const filas = [];
  let ok = 0;
  let paraTi = false;
  // EL CATÁLOGO «DESCUBRE» EN PARALELO (lección de Loop: las filas de
  // una portada nunca se suman en fila india — seis páginas seguidas
  // detrás del riel se comían el presupuesto y el catálogo nacía
  // vacío, como contó la primera prueba). Si el almacén ya tiene
  // filas frescas (3 h), se usan esas y la portada nace llena.
  const guardado = descubreGuardado(false);
  const promesasDesc = [];
  if (!guardado) {
    const yaGuardada = {};
    for (let i = 0; i < pags.length; i++) yaGuardada[String(pags[i].slug).toLowerCase()] = true;
    const yaPedida = {};
    for (let d = 0; d < DESCUBRE.length; d++) {
      const slug = slugDe(DESCUBRE[d].pag);
      if (!slug || yaGuardada[slug.toLowerCase()] || yaPedida[slug.toLowerCase()]) continue;
      yaPedida[slug.toLowerCase()] = true;
      const titulo = DESCUBRE[d].fila || slug;
      // v0.4.4 — SIN relevo y plano de 5 s: una portada no puede pagar
      // 12 s de navegador oculto por fila (el Inicio de la 0.4.3
      // reventó el presupuesto justo por eso). El relevo queda para la
      // búsqueda y el «Ver más», que corren solos.
      promesasDesc.push(conTope(itemsDePagina(slug, 14, titulo, 5000, 0), 8000).then(function (items) {
        return { slug: slug, titulo: titulo, items: items };
      }));
    }
  }
  // Con sesión, el riel del algoritmo encabeza la portada.
  if (conSesion) {
    try {
      const items = await itemsDeParaTi(14);
      if (items.length > 0) {
        paraTi = true;
        filas.push({
          id: "fila.parati",
          title: "Para ti",
          items: items,
          ref: "pt:parati",
          genre: "otros"
        });
      }
    } catch (e) { /* fila omitida, lo demás sigue */ }
  }
  for (let i = 0; i < pags.length; i++) {
    // El Inicio tiene un presupuesto de tiempo: si ya va tarde, las filas
    // que falten se quedan para la próxima (la caché ayuda).
    if (Date.now() - inicio > 13000 && filas.length > 0) break;
    try {
      const items = await itemsDePagina(pags[i].slug, 14, pags[i].nombre, 5000, 0);
      if (items.length > 0) {
        ok = ok + 1;
        filas.push({
          id: "fila." + pags[i].slug.replace(/[^A-Za-z0-9._~-]/g, "-"),
          title: pags[i].nombre || pags[i].slug,
          items: items,
          ref: "pg:" + pags[i].slug,
          genre: "otros"
        });
      }
    } catch (e) { /* fila omitida, las demás siguen */ }
  }
  // EL CATÁLOGO «DESCUBRE»: filas de páginas que publican vídeos cada
  // día, elegidas por tema — se suman después de las páginas tuyas.
  // Con el almacén fresco salen directo; si no, se recogen las que
  // contestaron de las 6 pedidas EN PARALELO (las que no traen vídeos
  // hoy no salen: nada de filas vacías) y se guardan para que la
  // próxima visita nazca llena.
  let filasDesc = guardado ? filasDeGuardado(guardado) : [];
  let deCache = !!guardado;
  if (promesasDesc.length > 0) {
    const resultados = await Promise.all(promesasDesc);
    const datos = [];
    for (let i = 0; i < resultados.length; i++) {
      const r = resultados[i] || {};
      if (r.items && r.items.length > 0) datos.push({ slug: r.slug, titulo: r.titulo, items: r.items });
    }
    if (datos.length > 0) {
      guardarDescubre(datos);
      filasDesc = [];
      deCache = false;
      for (let i = 0; i < datos.length; i++) {
        filasDesc.push({
          id: "fila.desc." + datos[i].slug.replace(/[^A-Za-z0-9._~-]/g, "-"),
          title: datos[i].titulo,
          items: datos[i].items,
          ref: "pg:" + datos[i].slug,
          genre: "otros"
        });
      }
    } else {
      // Ninguna contestó: mejor las de hace rato que un catálogo vacío.
      const viejo = descubreGuardado(true);
      if (viejo) { filasDesc = filasDeGuardado(viejo); deCache = true; }
    }
  }
  for (let i = 0; i < filasDesc.length; i++) filas.push(filasDesc[i]);
  trazaHome = "portada: " + ok + "/" + pags.length + " páginas con vídeos" +
    (trazaPaginas ? " (" + trazaPaginas + ")" : "") + " · Descubre: " + filasDesc.length +
    "/" + DESCUBRE.length + " fila(s)" + (deCache ? " (del almacén)" : "") + " · Para ti: " +
    (paraTi ? "sí" : (conSesion ? "vacío" : "sin sesión"));
  // La traza del Inicio se guarda en el almacén: las trazas en memoria
  // mueren cuando Kino renueva la instancia (al reproducir) y el
  // informe perdía la verdad del catálogo justo cuando hacía falta.
  try { kino.storage.set("fbTrazaHome", trazaHome); } catch (e) { /* sin almacén */ }
  if (filas.length === 0) {
    throw kino.error("unavailable", "home sin filas", {
      userMessage: "Ni el riel Para ti, ni tus páginas, ni las filas Descubre trajeron vídeos ahora mismo. Escribe debug para el informe."
    });
  }
  return filas;
}

// ---------- Ver más de una fila ----------

export async function browse(ref, cursor) {
  ref = String(ref || "");
  if (ref.indexOf("pt:") === 0) {
    const nodos = await videosParaTi();
    const desde = cursor ? (parseInt(cursor, 10) || 0) : 0;
    const items = [];
    for (let i = desde; i < nodos.length && items.length < 15; i++) {
      const it = itemDeVideo(nodos[i], "", "");
      if (it) items.push(it);
    }
    const pagina = { items: items };
    if (items.length > 0 && desde + items.length < nodos.length) pagina.next = String(desde + items.length);
    return pagina;
  }
  if (ref.indexOf("pg:") === 0) {
    const slug = ref.slice(3);
    const nodos = await videosDePagina(slug);
    const desde = cursor ? (parseInt(cursor, 10) || 0) : 0;
    const items = [];
    for (let i = desde; i < nodos.length && items.length < 15; i++) {
      const it = itemDeVideo(nodos[i], "", "");
      if (it) items.push(it);
    }
    const pagina = { items: items };
    if (items.length > 0 && desde + items.length < nodos.length) {
      pagina.next = String(desde + items.length);
    }
    return pagina;
  }
  throw kino.error("not_found", "browse ref " + ref.slice(0, 60));
}

// ---------- reproducir: aquí se consiguen los MP4 ----------

function streamDe(hd, sd, nodo) {
  const stream = {
    url: hd || sd,
    mime: "video/mp4",
    headers: {
      "User-Agent": UA_VIDEO,
      "Referer": "https://www.facebook.com/"
    },
    expiresInSeconds: 1800,
    label: hd ? "HD" : "SD"
  };
  if (hd && sd && sd !== hd) {
    stream.alternatives = [{ url: sd, mime: "video/mp4", label: "SD" }];
  }
  const ms = nodo && typeof nodo.playable_duration_in_ms === "number" ? nodo.playable_duration_in_ms : 0;
  if (ms > 0) stream.durationMs = Math.round(ms);
  return stream;
}

// De una página de vídeo ya descargada: el stream listo para Kino.
function streamDeHtml(html, id) {
  const nodos = videosDeHtml(html);
  let nodo = null;
  if (id) {
    for (let j = 0; j < nodos.length; j++) {
      if (String(nodos[j].id || nodos[j].videoId || nodos[j].__id || "") === id) { nodo = nodos[j]; break; }
    }
    if (!nodo && nodos.length === 1) nodo = nodos[0];
  } else if (nodos.length > 0) {
    nodo = nodos[0];
  }
  let hd = "";
  let sd = "";
  if (nodo) {
    const u = urlsDeVideo(nodo);
    hd = u.hd;
    sd = u.sd;
  }
  const crudas = urlsCrudas(html);
  if (!hd && crudas.hd) hd = crudas.hd;
  if (!sd && crudas.sd) sd = crudas.sd;
  if (!hd && !sd) {
    // Última red: algunas páginas de vídeo lo anuncian en las meta etiquetas.
    const og = metaOg(html, "og:video:secure_url") || metaOg(html, "og:video:url") || metaOg(html, "og:video");
    if (og) hd = og;
  }
  if (!hd && !sd) throw kino.error("not_found", "página sin vídeo reproducible" + (id ? " " + id : ""));
  return streamDe(hd, sd, nodo);
}

export async function resolve(ref, options) {
  ref = String(ref || "");
  trazaResolve = "ref " + ref.slice(0, 70);
  trazaError = "";

  // Enlace completo guardado (cuando no había id numérico).
  if (ref.indexOf("u:") === 0) {
    const url = ref.slice(2);
    const ab = await abrirFacebook(url, 1800000, 9000, false);
    if (ab.r) {
      try {
        const s = streamDeHtml(ab.r.text(), null);
        trazaResolve = "enlace → MP4 " + (s.label || "") + " (" + ab.traza.join(" → ") + ")";
        return s;
      } catch (e) { /* al error honesto */ }
    }
    trazaError = "enlace sin vídeo reproducible (" + (ab.r ? ab.traza.join(", ") : "sin abrir") + ")";
    throw kino.error("not_found", "enlace sin vídeo reproducible", {
      userMessage: "Facebook no entregó este vídeo: puede ser privado, haberse borrado o pedir iniciar sesión."
    });
  }

  // id de vídeo: se pide la página canónica del vídeo y de ahí salen
  // los MP4 firmados (caducan: por eso se resuelve al reproducir).
  if (ref.indexOf("v:") === 0) {
    const id = ref.slice(2);
    const dirReel = "https://www.facebook.com/reel/" + id;
    const intentos = [
      // EL TESTIGO PRIMERO (0.4.2, el informe del teléfono lo sentenció:
      // reel directo 400/vacío, testigo 200 · 232200 car · MP4 sí): el
      // reproductor público de incrustar. Es el que usan las webs para
      // meter vídeos de Facebook SIN sesión; si él trae el MP4, el reel
      // se puede abrir aunque la página normal venga vacía.
      "https://www.facebook.com/plugins/video.php?href=" +
        encodeURIComponent(dirReel + "/") + "&show_text=false",
      dirReel,
      "https://www.facebook.com/video/embed?video_id=" + encodeURIComponent(id),
      "https://www.facebook.com/video/video.php?v=" + encodeURIComponent(id),
      "https://www.facebook.com/watch/?v=" + encodeURIComponent(id),
      "https://m.facebook.com/reel/" + encodeURIComponent(id),
      "https://m.facebook.com/watch/?v=" + encodeURIComponent(id) + "&_rnr",
      // La puerta trasera antigua: contesta en JSON cuando las páginas
      // de vídeo vienen vacías.
      "https://www.facebook.com/video/tahoe/async/" + encodeURIComponent(id) +
        "/?chain=true&isvideo=true&payloadtype=primary"
    ];
    const inicio = Date.now();
    const trazaIntentos = [];
    for (let i = 0; i < intentos.length; i++) {
      // Sin tiempo para más intentos: aviso honesto.
      if (i > 0 && Date.now() - inicio > 12000) break;
      const ab = await abrirFacebook(intentos[i], 1800000, 9000, true);
      trazaIntentos.push(ab.r ? ab.traza.join(",") : "(" + ab.traza.join(",") + ")");
      let s = null;
      if (ab.r) {
        const texto = pelarTahoe(intentos[i], ab.r.text());
        try { s = streamDeHtml(texto, id); } catch (e) { s = null; }
        // La página abrió pero vino VACÍA: la caza mayor en la misma
        // dirección, con todas las caras desde abajo. Solo en los tres
        // primeros peldaños (reel, testigo, embed), que son los que más
        // video traen — el resto de intentos es repetición.
        if (!s && i <= 2 && !marcaVideo(pelarTahoe(intentos[i], ab.r.text())) && Date.now() - inicio < 8000) {
          const tra = [];
          const caza = await cazarConVideo(intentos[i], 1800000, 7000, tra);
          trazaIntentos.push("caza(" + tra.join(",") + ")");
          if (caza.ok) {
            const texto2 = pelarTahoe(intentos[i], caza.texto);
            try { s = streamDeHtml(texto2, id); } catch (e2) { s = null; }
          }
        }
      }
      if (s) {
        trazaResolve = "v:" + id + " → MP4 " + (s.label || "") + " · intento " + (i + 1);
        return s;
      }
      trazaError = "página del vídeo sin MP4 (intento " + (i + 1) + ")";
    }
    throw kino.error("not_found", "Facebook no entregó el vídeo " + id + ": " + trazaIntentos.join(" | "), {
      userMessage: "Facebook no entregó este vídeo: puede ser privado, haberse borrado o pedir iniciar sesión. Escribe debug para el informe."
    });
  }

  throw kino.error("not_found", "ref no es un vídeo: " + ref.slice(0, 60));
}

// ---------- Ajustes ----------

export async function settingsStatus() {
  const n = paginasGuardadas().length;
  const texto = sesionActiva()
    ? "Sesión activa: Para ti, páginas completas y búsqueda local. "
    : "Sin sesión: enlaces, páginas públicas y búsqueda local (inicia sesión en Ajustes). ";
  return {
    estado: ("FaceTrack " + VERSION + ". " + texto + n + " página(s) guardadas.").slice(0, 200)
  };
}

// ---------- informe técnico (buscando "debug") ----------

// La prueba EN VIVO: abre el último enlace pegado y cuenta, paso a paso,
// qué le respondió Facebook — el informe que dice la verdad del teléfono.
async function informarEnVivo(url) {
  if (!url) return "EN VIVO: sin enlace previo (pega un enlace y vuelve a escribir debug)";
  const t0 = Date.now();
  const ab = await abrirFacebook(url, 1200000, 7000, false);
  if (!ab.r) return "EN VIVO " + url.slice(0, 50) + " → NINGUNA CARA: " + ab.traza.join(",");
  const html = ab.r.text();
  const final = String(ab.r.url || url);
  const idReel = idDeUrl(final);
  let paso = "EN VIVO " + ab.traza.join("→") + " · " + html.length + " car · vídeo en crudo: " +
    (marcaVideo(html) ? "sí" : "no") + " · vídeos: " + videosDeHtml(html).length +
    " · muro: " + (pintaMuro(html) ? "SÍ" : "no") + " · id: " + (idReel || "no");
  // El detective 2.0: si la página no trae vídeo, prueba el REEL DIRECTO
  // con todas las caras desde abajo y la PUERTA TRASERA tahoe. La captura
  // de este informe dice exactamente qué cara (si alguna) trae el vídeo.
  if (!marcaVideo(html) && idReel && Date.now() - t0 < 5000) {
    const tra = [];
    const caza = await cazarConVideo("https://www.facebook.com/reel/" + encodeURIComponent(idReel), 1200000, 7000, tra);
    paso = paso + " ‖ REEL directo: " + (caza.ok
      ? caza.cara + " · " + caza.texto.length + " car · vídeo SÍ"
      : tra.join(","));
  }
  // EL TESTIGO: el reproductor de incrustar contesta sin pedir sesión.
  // Si la página normal vino vacía, él es la pregunta clave — si el
  // testigo tampoco trae MP4, Facebook solo lo entrega con sesión.
  if (idReel && Date.now() - t0 < 8000) {
    try {
      const t = await abrirFacebook(
        "https://www.facebook.com/plugins/video.php?href=" +
          encodeURIComponent("https://www.facebook.com/reel/" + encodeURIComponent(idReel) + "/") +
          "&show_text=false", 600000, 6000, true, true);
      if (t.r) {
        const th = t.r.text();
        paso = paso + " ‖ TESTIGO: " + t.traza.join("→") + " · " + th.length +
          " car · MP4: " + (marcaVideo(th) ? "sí" : "no") +
          " · vídeos: " + videosDeHtml(th).length;
      } else {
        paso = paso + " ‖ TESTIGO: " + t.traza.join(",");
      }
    } catch (e) { paso = paso + " ‖ TESTIGO: x"; }
  }
  if (idReel && Date.now() - t0 < 11000) {
    try {
      const rT = await pedirSimple(
        "https://www.facebook.com/video/tahoe/async/" + encodeURIComponent(idReel) +
        "/?chain=true&isvideo=true&payloadtype=primary", 800000, 6000, false);
      const tT = rT.text();
      paso = paso + " ‖ TAHOE: " + tT.length + " car · vídeo: " + (marcaVideo(tT) ? "SÍ" : "no");
    } catch (e) {
      const m = /HTTP (\d+)/.exec(String(e && e.message ? e.message : String(e)));
      paso = paso + " ‖ TAHOE: " + (m ? m[1] : "x");
    }
  }
  return paso;
}

// La línea del informe que cuenta la verdad de la búsqueda: quedó
// CERRADA con evidencia del teléfono (0.2.2–0.2.6) — cascarones sin
// vídeos en todas las puertas de búsqueda, y ni token ni consulta en
// portada, watch ni páginas con sesión. Las llaves de GraphQL nacen
// de JavaScript, que el plugin no ejecuta: repetir la prueba muerta
// solo gastaba 13 s del informe. En su lugar: la MEMORIA (búsqueda
// local) y la explicación.
async function informarBusquedaViva() {
  const n = cargarMemoria().length;
  return ("BÚSQUEDA: cerrada con evidencia (0.2.2–0.2.6) — los resultados de Facebook viven " +
    "detrás de GraphQL con llaves que nacen de JavaScript, que el plugin no ejecuta. " +
    "En su lugar: búsqueda LOCAL en la memoria (" + n + " vídeo(s) recordados, se llena con " +
    "parati, tus páginas y enlaces) y la PUERTA DE PÁGINAS: cualquier texto se prueba " +
    "como nombre de página sin espacios (ej: videojuegos).").slice(0, 440);
}

async function informeDebug() {
  const pags = paginasGuardadas();
  let ultimo = "";
  try { ultimo = String(kino.storage.get("fbUltimo") || ""); } catch (e) { /* sin almacén */ }
  // Las trazas del Inicio y del riel también se leen del ALMACÉN: en
  // memoria mueren cuando Kino renueva la instancia (al reproducir), y
  // el informe perdía la verdad del catálogo justo cuando hacía falta.
  let trazaHomeGuardada = "";
  let trazaParatiGuardada = "";
  try { trazaHomeGuardada = String(kino.storage.get("fbTrazaHome") || ""); } catch (e) { /* sin almacén */ }
  try { trazaParatiGuardada = String(kino.storage.get("fbTrazaParati") || ""); } catch (e) { /* sin almacén */ }
  // PRIMERO las líneas que deciden el diagnóstico (sesión, búsquedas,
  // fallo, memoria): el tope de 900 caracteres corta lo ÚLTIMO, y si la
  // prueba en vivo (larga) va primero, se come la verdad — lección de
  // la 0.3.0 en el teléfono. La prueba en vivo va al final.
  const claves = [
    "FaceTrack " + VERSION + " — informe",
    "Sesión: " + (sesionActiva() ? "activa (c_user/xs)" : (galletasSesion() ? "galletas sin c_user/xs" : "sin sesión")) + " · ventanita: " + (hayVentanita() ? "sí" : "no"),
    "Páginas guardadas: " + pags.length + (pags.length ? " (" + pags.map(function (p) { return p.slug; }).join(", ") + ")" : ""),
    "Última búsqueda: " + (trazaBusqueda || "—"),
    "Último Inicio: " + (trazaHome || trazaHomeGuardada || "—"),
    "Riel Para ti: " + (trazaParati || trazaParatiGuardada || "—"),
    "Última reproducción: " + (trazaResolve || "—"),
    "Último fallo: " + (trazaError || "—"),
    "Caché de páginas: " + Object.keys(cachePag).length,
    "Memoria: " + cargarMemoria().length + " vídeo(s) para la búsqueda local"
  ];
  const vivo = await informarEnVivo(ultimo);
  const vivoBusca = await informarBusquedaViva();
  return [{
    id: "fbv.debug",
    ref: "debug",
    title: "FaceTrack — informe técnico",
    kind: "movie",
    overview: (claves.join(" · ") + " || " + vivo + " || " + vivoBusca).slice(0, 900)
  }];
}

// ---------- herramientas pequeñas ----------

function hashDe(s) {
  let h = 5381;
  const t = String(s || "");
  for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) & 0x7fffffff;
  return h.toString(36);
}


// ---------- Ajustes: la ventanita de sesión ----------

// Las galletas que definen una sesión de Facebook: c_user (quién es) y
// xs (la llave), y las acompañantes que le gustan a su antispam. Kino
// las reparte en tres ajustes porque la lista puede ser larga.
const GALLETAS_SESION = ["c_user", "xs", "datr", "sb", "fr", "wd", "locale", "m_user"];

export async function action(key) {
  if (key !== "entrar" && key !== "salir") return;
  if (key === "entrar") {
    if (!hayVentanita()) {
      return { message: "Este Kino no abre la ventanita de sesión: pega las cookies a mano en los campos de abajo." };
    }
    // Si la sesión se había cerrado, las galletas guardadas vuelven a
    // mandar (el botón reactiva; para borrarlas del todo, vaciar abajo).
    try { kino.storage.set("fbFuera", ""); } catch (e) { /* sin almacén */ }
    let r;
    try {
      r = await kino.visualBrowser.open({
        url: "https://www.facebook.com/login.php",
        title: "Facebook",
        doneWhen: { cookies: ["c_user", "xs"] },
        collect: {
          cookies: GALLETAS_SESION,
          storeAs: { setting: "fbCookie1", spill: ["fbCookie2", "fbCookie3"], format: "header" }
        },
        userAgent: "browser",
        timeoutMs: 600000
      });
    } catch (e) {
      const cod = String(e && e.code ? e.code : (e && e.message ? e.message : e));
      return { message: "La ventanita no pudo abrir: " + cod.slice(0, 100) };
    }
    if (r && r.status === "done" && r.stored) {
      return { message: "Sesión lista: el riel Para ti y las páginas completas ya están disponibles. La búsqueda por palabras es local (filtra lo ya visto en el plugin)." };
    }
    if (r && r.status === "timeout") {
      return { message: "Se acabó el tiempo de la ventana sin terminar el login. Inténtalo de nuevo." };
    }
    return { message: "No se inició sesión (se cerró la ventana antes de terminar)." };
  }
  // Salir: el plugin deja de usar las galletas guardadas. Para borrarlas
  // del todo (eso lo hace la persona), vaciar los campos de abajo.
  try { kino.storage.set("fbFuera", "1"); } catch (e) { /* sin almacén */ }
  return { message: "Sesión cerrada en FaceTrack. Para borrar las cookies del todo, vacía los tres campos de abajo." };
}

