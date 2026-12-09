# REGLAS NUEVAS DE KD (7 dic 2026) — leer antes de producir
Origen: primer comentario real (YouTube, video del genio, 6 dic): "El sonido muy bruto, la voz muy bajo, el contenido muy seco". Medido: los videos hasta v17 quedaban en -19 a -21 LUFS (plataformas ~-14) y los efectos sonaban más fuerte que la voz. KD aprobó corregirlo como regla fija:
1. AUDIO (ya está en `mix2.py` de v18, no hay que hacer nada extra): voz comprimida y siempre por encima de todo; efectos ~10 dB más bajos que en v17 (`SFXG = .3`), nunca más fuertes que la voz salvo el golpe del cuadro 0; música 15 % más baja bajo la voz; normalización final a -14 LUFS con picos bajo -1,5 dBTP (`loudnorm`). En el control, medir cada MP4 con `ffmpeg -i video.mp4 -af ebur128=peak=true -f null -` y confirmar entre -16 y -13 LUFS.
2. GUION MENOS SECO: máximo 3 consejos por video (en la cadena, 3 ciclos "Pero → Entonces", no 4), voz a ~1,15-1,2 y medio segundo de pausa antes del remate gracioso, todo en la voz de la narradora. NO uses diálogos entre personajes con voces distintas: KD vio la prueba del genio con diálogos (7 dic, motor/v18 `v14c`) y dijo "queda mal". Los personajes actúan; habla solo la narradora.
3. Pocos golpes fuertes: los efectos grandes (boom, stamp) solo en 2-3 momentos clave; en el resto, efectos suaves (pop, whoosh).

# Motor de videos AITalnt v9 (2 dic 2026)

Canvas 1080x1920 renderizado con Playwright a ffmpeg. Lo aprobó KD el 2 dic: cambios de plano/escenario + quiebre "SIGUE ESTE PERFIL" + cierre corto.

## Archivos
- `core.js`: dibujo base (animales `rabbit`/`bear` en gris/naranjo, fondos con patrón, título con contorno, tarjeta de tip, medidor, subtítulos palabra por palabra, cartel con logo, botones de comentario, panel final). `meter/tipCard/subtitles/commentButtons/endPanel` se difieren (`window.UIQ`) para dibujarse fuera de la cámara.
- `worlds.js`: mundos del 2 dic (`v1` trampolines gris vs naranjo; `v2` cadena Pero→Entonces con mensaje que crece). Cada mundo es `f(t, S)` + `f.sfx = [[t,'tipo'],...]`.
- `worlds_d.js`: **`makeCamWorld(cfg)`**: envuelve cualquier mundo base con (1) lista de planos `SH` [desde, cx, cy, zoom, giro, fondo, deriva, fn], con destello en cada corte, y (2) el quiebre: congela el mundo entre `TB` y `TB+DB`, tarjeta logo→"SIGUE ESTE PERFIL", protagonista a cámara, texto `back`. Ejemplo: `WORLDS.v2c`.
- `worlds_e.js`: mundo `v3` (cadena "buscar pega sin que el jefe se entere": zorro, jefe, perfil en el celular que crece, medidor de riesgo) y `v3c` con `makeCamWorld` (10 planos + golpes de zoom en cada "Pero" vía `cfg.punch`). Música `funk` en music2.py.
- `worlds_b.js`/`worlds_c.js`: primeras versiones (v1b quiebre, v1c quiebre+planos) del mismo patrón.
- `voice.py` (Kokoro por línea, `script.json`), `wh.py` (faster-whisper con tiempos por palabra), `mix2.py` + `music2.py` (música original nueva: `dembow` marimba y `lofi` rhodes; agregar estilos nuevos para no repetir), `mix.py` (de la skill).
- `render.mjs vID stills 1,2.5` → JPG de revisión; `render.mjs vID video` → `out/vID.mp4` (escribe `out/vID/sfx.json`; correr `mix2.py vID` entre un render de stills y el de video).

## Uso
1. Escribir guion en `script.json` (la línea del quiebre y el cierre corto "Búscanos como Ai Tálent." son líneas propias).
2. `python3 voice.py vX && python3 wh.py vX` → anotar `start` de la línea del quiebre (TB) y DB = start(línea siguiente) − TB.
3. Escribir el mundo base nuevo (en un archivo nuevo de mundos) y su versión con `makeCamWorld`. Agregar el archivo a `render.mjs`.
4. Stills → revisar → `mix2.py` → video.

## v10 (3 dic 2026)
- `core.js`: nuevo animal `cat` (michi: orejas en punta, bigotes, cola).
- `worlds_f.js`: mundo `v4` "¿Cuánto tiempo piensas quedarte?" (E-30, michis gris vs naranjo, **tren de juguete**: el gris lleva un vagón "1 AÑO Y ME VOY" y su tren no sale; el naranjo suma 3 vagones = 3 partes de la respuesta; jefa de estación con paleta SIGA/ALTO) y `v4c` con `makeCamWorld` (11 planos, golpes de zoom en cada "Pero").
- `music2.py`: nueva `cumbia` (güiro, bajo tónica-quinta, tumbadora, acordeón sintetizado). `mix2.py`: efectos `clank` (enganche) y `choo` (silbato).
- `render.mjs` carga `worlds_f.js`.

## v11 (4 dic 2026) — quiebre corto sin congelar + golpe en el cuadro 0
- `worlds_d.js` / `makeCamWorld`: **`freeze: false`** → el mundo y la cámara siguen corriendo durante el quiebre (sin oscurecer, sin ícono de PAUSA). `TB` = inicio de la línea del quiebre, `DB` = su duración; los tiempos del mundo base son los reales (no se restan). Tarjeta chica (×0,66) en `cardY` (560 por defecto) que da vuelta del logo a "SIGUE ESTE PERFIL" con golpe de sonido, y el protagonista naranjo asoma desde la esquina inferior derecha (`kind`, `scarf`). Los subtítulos de la línea del quiebre se ven normales.
- `cfg.bgPunch: [t,...]` → golpe de zoom SOLO del fondo (sirve en el gancho, porque el título debe quedar quieto). `cfg.punch` sigue moviendo la cámara.
- `core.js`: animales nuevos `penguin` (pico, guata blanca, patas; `scarf: true` para el de bufanda) y `dog` (orejas caídas, cola que se mueve).
- `worlds_g.js`: `v5`/`v5c` "¿Tienes otras entrevistas en curso?" (E-30, pingüinos, **cohete por etapas**: VERDAD → SIN NOMBRES → POR QUÉ AQUÍ, el del gris explota) y `v6`/`v6c` cadena "licencia clase B en el CV" (E-31, perro en auto frente a un **peaje del aviso** que se abre cuando el CV calza; el CV crece arriba). Ambos con `freeze: false`.
- `music2.py`: `synthwave` (100 bpm, Mi menor) y `bossa` (124 bpm, guitarra de nailon). `mix2.py`: efectos `launch`, `boom`, `sputter`, `engine`, `screech`, `honk`, `scan`.
- `tv.py voz velocidad "frase" ...` prueba frases sueltas con Kokoro + whisper (para detectar sílabas cortadas). `sheet.sh vid "t1,t2" salida.jpg` arma la hoja de contacto de stills.
- Ojo con los subtítulos (fijos en y=1040 de pantalla): calcula con `y_pantalla = 960 + (y_mundo - cy) * z` que ninguna etiqueta del mundo caiga en la banda 988-1092 en cada plano.
- v11b (4 dic, tarde): KD pidió portadas más variadas. `core.js` suma paletas de personaje `cream`, `choco`, `green`, `blue`, `pink`, `yellow` y `purple` (además de gray y orange). `makeCamWorld` acepta `cfg.col` para el color del protagonista que asoma en el quiebre. El B del 4 dic se re-renderizó con portada roja con rayos, perro crema y auto turquesa.

## v12 (5 dic 2026)
- `worlds_h.js`: `v7`/`v7c` cadena "prueba para la casa" (E-31, oso **amarillo**, **reloj de arena gigante** que cae en el cuadro 0 y se vacía más rápido en el "Pero" del perfeccionismo + **correo de entrega** que suma filas; el correo sube fuera de cuadro en los "Pero" y vuelve con la fila nueva) y `v8`/`v8c` "¿Qué opinas de tu jefe anterior?" (E-30, conejos gris vs **azul**, **pista de bolos**: la bola del gris se va a la canaleta; el azul bota 4 + 3 + 3 palitroques, un tiro por parte de la respuesta, y el marcador crece). Portadas: rosado con rayas diagonales (B) y verde lima cuadriculado con título en franja blanca (A).
- `music2.py`: `house` (122 bpm, piano m9 a contratiempo) y `ska` (152 bpm, skank + bajo caminante + metales). `mix2.py`: efectos `strike`, `roll`, `gutter`, `sand`.
- `render.mjs` carga `worlds_h.js`.

## v13 (5 dic 2026, noche) — capas de ESTILO sobre cualquier mundo
- `core.js`: `subtitles()` delega en `window.SUBSTYLE(t, words, y)` si existe (para cambiar el estilo de subtítulos sin tocar los mundos).
- `engine.html`: fuente **Fredoka 700** (`npm i @fontsource/fredoka`).
- `render.mjs`: variables de entorno `HZ=1` (estilo variedades) y `LOOK=1` (imprenta; **KD lo rechazó el 5 dic, no usar**). `sfx.json` toma los efectos del estilo (correr un render de stills con la misma variable ANTES de `mix2.py`).
- `hanazi.js` (estilo "programa de variedades", inspirado en el estilo 15 de mg-styles-15, MIT): subtítulos en Fredoka con relleno saturado + borde blanco + borde de color + sombra, entrada 0,55 → 1,15 → 1 en 6 cuadros con 1 cuadro de desfase por palabra, vaivén; stickers de emoción por tiempos: `boom` (explosión con líneas radiales y texto), `qqq` (???), `sweat` (gotas), `aside` (texto chico inclinado), `yay` (texto con degradado + destellos), `stamp` (sello). Los tiempos se definen por video en el archivo de mundos: `window.HZCUES = { vXc: [[desde, hasta, 'boom', x, y, radio, 'TEXTO'], ...] }` (coordenadas de pantalla; fuera de la banda de subtítulos 988-1092 y de la tarjeta de tip 130-284).
- Ver `ESTILOS.md`: catálogo de estilos para rotar.

## v14 (5 dic 2026, noche) — estilo S2 stickers
- `style_sticker.js` (`STK=1`): el mundo se dibuja sin fondo, se recorta como sticker (sombra dura + borde blanco de 9 px en 8 direcciones) y se compone sobre papel liso del color del plano con papel picado; subtítulos como etiquetas adhesivas que se pegan con rebote; en cada corte, un sticker gigante de color cruza en diagonal (reemplaza el destello blanco). Funciona con cualquier mundo hecho con `makeCamWorld` (hooks `window.STK.compose/cut` en `worlds_d.js`).

## v15 (5 dic 2026, noche) — estilo S3 videojuego pixel
- `style_pixel.js` (`PIX=1`; fuente Press Start 2P, `npm i @fontsource/press-start-2p`): el mundo se reduce a bloques de 6 px, se posteriza con tramado ordenado y se agranda sin suavizado, con líneas de pantalla suaves; transición de mosaico en cada corte (bloques de 36 → 6 px); subtítulos en caja de diálogo de RPG que se escribe palabra por palabra; popups de juego por tiempos en `PCUES` ("MISS!", "STRIKE! +4", "NIVEL SUPERADO") con sonido de subir de nivel. Hook `window.PIX.compose` en `worlds_d.js`.

## v16 (5 dic 2026, noche) — "historia más loca + look más pro" (KD rechazó todas las capas de estilo)
- `worlds_i.js`: `v9`/`v9c` prueba "¿Cómo manejas las críticas?": programa de cocina, cada crítica es un pastel que lanza la jurado; el gris michi se lo devuelve en la cara, el verde lo recibe, pregunta y transforma el pastel-informe de 12 pisos en una tajada de 1 página; el CV queda bajo una campana de vidrio donde rebotan los pasteles. Look pro: paleta fija (petróleo, crema, coral, dorado), fondos lisos (patrón `'none'`) con conos de luz de estudio, piso con degradado, sombras de contacto, viñeta fija (empujada al inicio de `window.UIQ`), sin medidor ni tarjetas de tip (máximo 2 textos además de subtítulos).
- `core.js`: expresiones nuevas en `animal()`: `angry` (cejas), `joy` (ojos cerrados felices), `tears` (lágrimas), `cream` (pastel en la cara con chorreo).
- `worlds_d.js`: `cfg.trans = 'swipe'` (+ `transCol`, `transCol2`) → transición de barrido con franjas en cada corte en vez del destello blanco.
- `music2.py`: `swing` (132 bpm, contrabajo caminante, escobillas, piano stride, vientos con sordina).
- `render.mjs`: `hanazi.js` solo se carga con `HZ=1` (antes cambiaba los subtítulos de todos los videos). No activar LOOK, HZ, STK ni PIX (rechazados por KD).
- **APROBADO POR KD (5 dic, noche): "Quedó bueno".** La prueba v9c (`¿Cómo manejas las críticas?`, programa de cocina con pasteles) es la referencia de historia loca + look pro para los videos siguientes. No se publicó; el tema "¿Cómo manejas las críticas?" sigue disponible (si se usa, se puede publicar este mismo MP4: 2026-12-05 prueba, en el historial de la conversación, o re-renderizar `v9c` con el motor v16).

## v17 (6 dic 2026) — 2 videos nuevos con historia loca + look pro (sobre la base aprobada v16)
- `worlds_j.js`:
  - `v10`/`v10c` "¿Te ascendieron? Así va en tu CV" (nivel 1 → 5, zorros gris vs **morado**). Premisa: **tu experiencia va al gimnasio**. Cada nivel le suma un disco a la barra del morado (con anticipación, aplastar/estirar y sacudida) y una línea a su CV en la pizarra del gimnasio (resaltada al aparecer); el piso se triza en el nivel 4, el gris sale volando y queda sentado en el disco gigante en el nivel 5, y en el remate la barra del gris "no pesa" y se lo lleva flotando como globo ("Misma pega, distinto peso"). Portada carbón con franja mostaza diagonal. Cartel con el logo en la pared desde el 49 %.
  - `v11`/`v11c` cadena "Te ofrecen la pega: qué revisar antes de aceptar" (pingüino **rosado**). Premisa: **la oferta es un genio de la lámpara con letra chica**. El título es un pergamino que, al terminar el gancho, se enrolla y vuela a ser el pergamino de la oferta (empalme de forma); cada "Entonces" suma un ✓ y el contador REVISADO n/4; la letra chica es un asterisco-monstruo que se encoge con la lupa; el genio silba cuando falta el contrato; un calendario "LUNES" cae y pasa 30 hojas; el cuadro con el logo cae a la pared a los 11 s; en el remate el genio vuelve a la lámpara y el pingüino la tapa con un corcho ("Decides tú").
- `core.js`: `animal()` suma `buff` (brazos con bíceps, 0-1), `band` (cintillo de color), `surprise` (cejas altas + boca en O) y `proud` (párpados a media asta).
- `worlds_d.js`: `cfg.trans = 'swipe2'` → la cortina entra 0,14 s antes del corte y sale 0,22 s después (el plano nuevo se revela en movimiento, sin cuadro tapado al empezar). `'swipe'` sigue igual para los videos anteriores.
- `music2.py`: `boombap` (88 bpm, bombo pesado, vinilo, stabs de piano menor) y `tango` (116 bpm, marcato en 4, bandoneón sintetizado con trémolo, arrastres, pizzicato). `mix2.py` los asigna a `v10c` y `v11c`.
- `render.mjs` carga `worlds_j.js` y ya no carga `look.js` (capa rechazada).


## v18 (7 dic 2026) — audio limpio (ver REGLAS NUEVAS arriba)
- `mix2.py`: `compress()` (compresor de voz 3:1 con ganancia de compensación), `SFXG = .3`, música ×0,85, y `loudnorm()` (limitador + ffmpeg loudnorm en dos pasadas a -14 LUFS / -1,5 dBTP) sobre `out/<id>/mix.wav`.
- Prueba: el video del genio (6 dic) pasó de -20,9 LUFS a -15,3 LUFS, con la voz de -22,5 a -14,8 dB RMS y el golpe inicial de -17,5 a -12,6 dB RMS (ahora casi al nivel de la voz en vez de 5 dB por encima).
- `worlds_k.js` (`v12c`, "¿Cómo te enteraste de este puesto?", 12,8 s, prueba para Facebook) y `worlds_l.js` (`v13c`, "Presentando AITalnt", 14,4 s, video de marca) — hechos a pedido de KD el 6 dic, subidos por él a mano a Facebook. Ojo: el tema "¿Cómo te enteraste de este puesto?" quedó usado en Facebook.

## v19 (9 dic 2026) — "¿Por qué te interesa este rubro?" (semana de descanso: 1 video)
- `worlds_m.js`: `v16`/`v16c` (gris vs **amarillo**, perritos). Premisa: **la entrevista es una cita romántica con EL RUBRO** (edificio con cara, corbatín, mejillas y ventanas que se vuelven corazones). El gris responde "por la plata": su silla es un resorte y sale volando; queda persiguiendo por el cielo un cartel "OFERTA MEJOR" que nunca alcanza (y en el remate sigue volando junto a la luna). El amarillo llega con 3 regalos = 3 partes de la respuesta: ramo HISTORIA, bombones PRUEBA (con diploma) y anillo APORTE. Look: restaurante de noche (vino + guirnalda de ampolletas + luz de vela), cielo nocturno como segunda locación (x 1600-2800 del mundo), viñeta, `trans: 'swipe2'`. Portada: marquesina con ampolletas, título "¿POR QUÉ TE INTERESA / ESTE RUBRO?" en rosado. Narradora sola (Alex), sin diálogos.
- `music2.py`: `chacha` (chachachá 118 bpm: cencerro, güiro en el 4, tumbao, congas, montuno de piano eléctrico). `mix2.py`: efectos `spring` (resorte) y `chime` (campanitas), y asigna `chacha` a `v16c`.
- `render.mjs` carga `worlds_m.js`.
