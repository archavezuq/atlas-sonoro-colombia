# Atlas Sonoro Colombia

Atlas didáctico que se lee y se escucha. Primer capítulo: instrumentos de viento de tres regiones (Caribe, Andes y Pacífico), con su contexto cultural, sus usos y un espacio para el audio de cada uno.

El contenido sale del artículo de Humberto Galindo Palma, *Los instrumentos de viento en Colombia: materialidad, usos y significados culturales en contextos regionales* (Banco de la República), y de las fuentes que ese artículo cita. Nació para el conversatorio "Entre vientos y sonidos" (Banco de la República, Armenia, 11 de diciembre de 2026).

## Cómo verla

Es un sitio estático, sin dependencias ni instalación.

- En local: abre `index.html` en el navegador.
- En GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Cómo agregar audios

1. Copia el archivo (MP3 o WAV) a la carpeta `audio/`.
2. En `data.js`, en el instrumento que corresponda, pon `audio: "audio/nombre.mp3"` y en `credit` la autoría o fuente.

Cada tarjeta también permite cargar un audio desde el navegador para probar; ese audio queda solo en ese navegador y no se publica.

Usa solo grabaciones propias o con permiso. En los instrumentos de pueblos indígenas, cita siempre la fuente y la comunidad.

## Estructura

- `index.html`: página.
- `style.css`: estilos (claro y oscuro).
- `data.js`: regiones, instrumentos y textos.
- `app.js`: pestañas, tarjetas y carga de audios.
- `audio/`: audios incluidos en el sitio.

## Pendiente

- Más capítulos: otros instrumentos de Colombia además de los aerófonos.
- Grabar o conseguir con permiso los audios.
- Llanos, Inírida, Guainía y Amazonía (las otras áreas de la cartografía del artículo).
