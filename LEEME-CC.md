# Handoff para Claude Code (Cursor)

Sitio estático puro: 8 páginas HTML + assets/css/estilos.css + assets/js/main.js.
Sin frameworks, sin build. Fuentes: Bodoni Moda + Archivo (Google Fonts).

## Reglas duras (no romper)
- Regla de desempate: entre verse lindo y ser liviano, gana liviano.
- Solo transform/opacity en animaciones. prefers-reduced-motion ya respetado (mantener).
- <meta name="robots" content="noindex"> en todas las páginas (mantener).
- Página total < 1 MB con imágenes. Meta: PageSpeed móvil 95+.
- No inventar datos de FOW: los textos vienen de su web actual.

## Al recibir las fotos
1. Convertir a WebP según PENDIENTES.md y renombrar referencias data-img a .webp.
2. Hero: <link rel="preload"> + fetchpriority alta; el resto lazy (el JS ya carga por probe;
   evaluar pasar las fotos above-the-fold a <img> reales con width/height).

## Verificación
npx serve  →  npx lighthouse http://localhost:3000 --preset=perf --form-factor=mobile
Iterar hasta ≥95. Verificar sin scroll horizontal a 390 y 360 px.

## Deploy
Repo público mym-customia-studio/demo-fow (README ya incluido).
Vercel CLI: npx vercel --prod, proyecto "mym-demo-fow". NO conectar la integración de GitHub.
Después del deploy: correr PageSpeed Insights real sobre la URL y guardar captura.
