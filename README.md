# MBM Core Studio

Sitio de presentación del estudio. Una página, estática, sin dependencias externas.

## Qué es

Presentaciones digitales para museos: catálogos de colección que se consultan
desde el navegador, sin servidor que mantener ni costo mensual.

**En línea:** https://matiasbenavides-bot.github.io/mbmcore/

## Estructura

```
index.html          una sola página, 4 secciones
css/
  main.css          cadena de @import (un solo <link> en el HTML)
  tokens.css        paleta monocroma + escala fluida
  base.css          reset mínimo + @font-face
  hero.css          retícula, halo, horizonte, isotipo
  proyectos.css     las dos tarjetas de museos
  servicios.css     qué hago (sin precios)
  about.css         quién soy
  contacto.css      contacto + pie
  animaciones.css   reveal por scroll y efectos
  responsive.css    900px / 640px / 380px / print
js/
  app.js            reveal, contadores, cursor, anclas
assets/
  isotipo.svg       MBM blanco sobre negro
  fonts/            Cormorant Garamond variable (subset latín)
```

## Decisiones de diseño

**Marca.** `MBM` son las iniciales del autor, en orden M-B-M. No reflejar letras:
la versión anterior tenía una M espejada y se leía «MMB».

**Paleta monocroma.** Negro y blanco, sin color de acento. La jerarquía se
construye con peso tipográfico, escala y movimiento.

**Sin dependencias.** No usa frameworks, ni CDN, ni analytics, ni cookies.
La fuente va empaquetada en el repo.

**Accesibilidad.** Respeta `prefers-reduced-motion` y tiene red de seguridad:
si el JavaScript falla, el contenido se muestra igual (no queda en negro).

## Trabajos mostrados

- [Museo Paleontológico de Chile](https://matiasbenavides-bot.github.io/museo-paleontologico-chile/)
- [Museo de Minerales Descubiertos en Chile](https://matiasbenavides-bot.github.io/museo-minerales-chile/)

Ambos fueron trabajos voluntarios, sin pago.

## Contacto

matiasignaciobenavidesmarambio@gmail.com
