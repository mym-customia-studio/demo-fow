# Pendientes — Demo FOW

## Fotos (bajar de Instagram/web de FOW y soltar en assets/img/ con estos nombres exactos)
El sitio las levanta solo al recargar; donde falte una, queda el fondo de color con la etiqueta punteada.

| Archivo | Qué va |
|---|---|
| hero-vinedo.jpg | Finca/viñedo amplio, horizontal (portada) |
| fabricio.jpg | Fabricio con copa o en la bodega |
| anforas.jpg | Vasijas / ánforas (cuanto más oscura, mejor) |
| vinedo-maiten.jpg | La finca desde el aire (la de su página Hotel) |
| resto-plato.jpg / resto-postre.jpg / resto-tabla.jpg | Platos |
| resto-brindis.jpg / resto-salon.jpg / resto-jardin.jpg / resto-noche.jpg | Restaurante |
| hotel-finca.jpg / hotel-hab.jpg / hotel-laguna.jpg / hotel-desayuno.jpg / hotel-estar.jpg / hotel-galeria.jpg / hotel-piscina.jpg | Hotel |
| empresas-brindis.jpg | Brindis de grupo (página Empresas) |
| contacto-copas.jpg | Copas + estuche FOW |
| vino-efusivo.jpg / vino-rose.jpg / vino-castizo.jpg / vino-cfranc.jpg / vino-blend.jpg / vino-terroir.jpg / vino-discontinuo.jpg / vino-optimo.jpg / vino-espumante.jpg | Botellas |

Antes de deployar: convertir todo a WebP (~80), hero ≤180 KB, resto ≤120 KB,
ancho máx 1600px hero / 1200px resto, y actualizar las referencias a .webp.

## Notas
- OJO preloads de fuentes: el index precarga dos woff2 de Google Fonts con URL
  versionada (Archivo v25 y Fraunces v38). Si Google rota la versión, el preload
  apunta a un archivo viejo y desperdicia una descarga sin romper nada — re-verificar
  las URLs (pidiendo el CSS de fonts.googleapis.com con UA de Chrome) después de
  cada re-medición o cada tanto.
- "Ver la carta" en Restaurante es un ancla muerta a propósito (se muestra en la reunión).
- Selector ES/PT/EN es visual, no traduce (demo).
- Todos los textos salen de la web actual de FOW, adaptados mínimamente.
- Teléfonos y mail: los de su página Contacto (turismo@fowines.com, 260 450-8311 / 260 460-6882).
