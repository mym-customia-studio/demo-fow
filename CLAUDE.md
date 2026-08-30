# CLAUDE.md — Demo FOW

## Qué es esto
Demo comercial de MyM CustomIA Studio para FOW (bodega boutique, San Rafael):
sitio estático de 8 páginas para mostrarle al cliente cómo sería su web nueva.
Se va a medir EN VIVO con PageSpeed Insights delante del cliente, comparándola
contra su web actual (68 móvil, accesibilidad 80, navegación agéntica 1/2).
La demo tiene que ganarle en TODO: si un cambio arriesga eso, no se hace.

## Reparto de roles (estricto)
- Claude (chat de Maxi) diseña: toda decisión visual llega como orden escrita.
- CC (vos) SOLO escribís el código de lo pedido. Sin QA, sin capturas, sin
  servidores de prueba, sin "mejoras" no pedidas. Si algo de la orden es
  imposible o contradictorio, frená y avisá en una línea.
- Maxi hace el QA a mano y decide.

## Objetivos de medición (no negociables)
- PageSpeed móvil y PC ≥ 95. Accesibilidad ≥ 95. Navegación agéntica 2/2.
- Página < 1 MB con imágenes. Solo transform/opacity en animaciones.
- Sin frameworks, sin librerías, sin build. HTML/CSS/JS puro.

## Reglas permanentes para el score
1. Rendimiento: imágenes WebP con width/height explícitos; hero con preload y
   fetchpriority="high"; lazy en todo lo bajo el pliegue; fuentes con
   display=swap y preconnect; JS con defer; nada de animar filter, box-shadow
   ni background-position.
2. Accesibilidad: contraste AA siempre (texto turquesa = #20736E, nunca
   #2E9A93 sobre blanco); alt descriptivo en toda imagen; un solo h1 por
   página y jerarquía sin saltos; focus visible; targets táctiles ≥44px;
   prefers-reduced-motion respetado.
3. Navegación agéntica y semántica: <header>/<nav>/<main>/<footer> reales;
   TODO el contenido presente en el HTML (nada que solo exista tras un clic
   de JS); textos de enlace descriptivos (nunca "click acá"); título y
   meta description únicos por página; los datos clave (dirección, teléfono,
   horarios) como texto plano en el HTML. El noindex se mantiene (es una demo)
   pero la estructura se hace como si fuera a indexarse.
4. Móvil y PC son la misma prioridad: todo cambio debe funcionar a 360, 390,
   768, 1366 y 1920 sin scroll horizontal del documento.

## Sistema de diseño (no desviarse)
- Fondo blanco + fondo animado .fondo (blobs turquesa suaves).
- Tipos: Bodoni Moda (títulos, peso 400/500 — es la familia del logo FOW) +
  Archivo (texto/UI). Etiquetas uppercase con tracking .3em.
- Paleta: tinta #14201F · turquesa decorativo #2E9A93 · turquesa de texto y
  botones #20736E (hover #17554F) · vino #7A2E43 solo en cursivas de títulos ·
  sección oscura #171014 con ámbar #C99A55 (no tocarla).
- Textos del cliente: vienen de la web real de FOW; no inventar datos, no
  "mejorar" copy sin orden.

## Estado
- Hecho: estructura 8 páginas, paleta turquesa, fondo animado, ronda de
  contraste AA, restos de crema vieja limpiados.
- En curso: pulido sección por sección de la home (vamos por el header).
- Pendiente: fotos reales en assets/img (ver PENDIENTES.md) → conversión WebP,
  Lighthouse final, repo público demo-fow, deploy Vercel CLI (mym-demo-fow).
