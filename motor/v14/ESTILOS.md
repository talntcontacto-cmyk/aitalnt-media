# ACTUALIZACIÓN 5 DIC, NOCHE: KD RECHAZÓ TODAS LAS CAPAS DE ESTILO
KD vio 4 pruebas (imprenta, variedades, stickers y pixel) y las rechazó todas. No usar look.js, hanazi.js, style_sticker.js ni style_pixel.js. Lo que KD pidió: "historias más locas" y "look más pro". Ver el prompt de la tarea (CAMBIO DEL 5 DIC, NOCHE). Lo de abajo queda solo como registro; las "Técnicas que van en TODOS los estilos" siguen siendo válidas como guía de look pro.

# Catálogo de estilos visuales AITalnt (desde el 6 dic 2026)

KD (5 dic): "usa las skills para que los videos sean diferentes y más creativos; analiza cuáles son las mejores, implementa videos nuevos y vamos probando dentro de la semana". Fuentes revisadas (solo inspiración; código propio): lemo-opuscar (código MIT, prompts STYLE.md CC BY-NC → NO copiar prompts), mg-styles-15 (MIT), ClaudeAnimationBase (MIT; no usar a Clawd), opus-video-prompts (sin licencia → solo ideas), awesome-opus5-5-videos y awesome-claude-5-5-videos (colecciones; solo ideas).

Cada video usa UN estilo del catálogo (encima del mundo/mecánica propia del video) y no repite el estilo del video anterior. Ningún estilo cambia las reglas fijas de KD (portada con título grande, quiebre corto, logo, cierre corto, voces, subtítulos legibles).

| ID | Estilo | Estado | Rasgos para implementar en canvas 2D |
|---|---|---|---|
| S0 | Base AITalnt (motor v12) | probado | Anton, tarjetas blancas, fondos con patrón, destello blanco en los cortes |
| S1 | Variedades (hanazi.js, `HZ=1`) | implementado, en prueba (KD vio la prueba el 5 dic) | Subtítulos Fredoka multicapa con rebote; stickers de emoción en cada golpe: explosión, ???, sudor, destellos, sello |
| S2 | Stickers recortados (style_sticker.js, `STK=1`) | RECHAZADO por KD el 5 dic (vio la prueba): NO usar | — |
| S3 | Videojuego pixel (style_pixel.js, `PIX=1`) | RECHAZADO por KD el 5 dic (vio la prueba): NO usar | — |
| S4 | Recortes de papel / pop-up | por implementar | Capas de papel con borde irregular y sombra suave que se levantan (escala Y 0→1 desde la base, como libro pop-up); textura de papel; personajes con contorno de tijera; transición = página que se da vuelta |
| S5 | Concurso de TV | por implementar | Escenario con luces que giran, marcador grande, "¡CORRECTO!"/"¡INCORRECTO!" con chicharra, el gris y el de color como concursantes en atriles; confeti; subtítulos en franja inferior tipo zócalo |
| S6 | Pizarra / dibujo a mano | por implementar | Fondo blanco o pizarra, trazos que se dibujan (lineDash animado), mano que dibuja, línea que "hierve" (cambia cada 2 cuadros), color solo en lo importante |
| — | Imprenta / tinta corrida (look.js) | RECHAZADO por KD el 5 dic | no usar |

Rechazados por KD (no usar nunca, aunque el prompt de la tarea los mencione como opción): imprenta/tinta corrida (look.js), stickers recortados (S2, style_sticker.js) y videojuego pixel (S3, style_pixel.js). Estilos disponibles para estrenar: S4 recortes de papel/pop-up, S5 concurso de TV, S6 pizarra. KD rechazó 3 de 4 pruebas el 5 dic: antes de publicar un estilo nuevo, muéstraselo en la entrega como prueba (MP4 aparte, sin programarlo) y publica ese día con el estilo base o con Variedades.

Técnicas que van en TODOS los estilos (sacadas de los repos, para la retención):
1. Gancho al ritmo: la primera palabra del título o de la voz cae en el cuadro 0 sobre un tiempo fuerte de la música; el primer corte cae en un tiempo fuerte.
2. Personaje en plena acción en el cuadro 0, en plano medio o primer plano, con reacción exagerada (ojos primero, sacudida, "!" o "?").
3. Principios de animación: anticipación antes de cada salto, aplastar y estirar, arcos, aceleración y frenado (nunca lineal), los dos personajes nunca en espejo.
4. Transición propia del estilo en cada corte (barrido, iris sobre el personaje, página, sticker) en vez del destello blanco genérico; corte seco solo como golpe.
5. Una cosa a la vez: 0,4-0,6 s para cada reacción clave; contador o barra que hace esperar el remate.
6. Final que empalma con el inicio (mismo encuadre o mismo objeto) para que se vuelva a ver.
7. Evitar el aspecto de plantilla: nada de partículas por todos lados, neón, destellos de lente ni rebotes exagerados.
8. Revisión: renderizar primero los 3 s iniciales y mirar 12-24 cuadros seguidos antes del render completo.
