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
