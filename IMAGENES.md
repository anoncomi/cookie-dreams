# Guía de imágenes

Los prompts completos para Google Flow están en el documento "Cookie Dreams · Prompts de imágenes (Google Flow)".
El sitio funciona sin fotos: cada espacio muestra una ilustración y, si existe un archivo en `img/` con el nombre exacto, lo reemplaza solo.

| Archivo | Proporción | Tamaño final | Dónde se ve |
|---|---|---|---|
| `hero.jpg` | 1:1 | 1600×1600 | Portada |
| `historia.jpg` | 1:1 | 1400×1400 | Nosotros |
| `cocina.jpg` | 4:3 | 1600×1200 | Cómo las hacemos |
| `anatomia.jpg` | 1:1 | 1400×1400 | Ingredientes |
| `empaque.jpg` | 1:1 | 1400×1400 | Ingredientes |
| `cookie-<id>.jpg` ×12 | 1:1 | 1000×1000 | Menú, carrito, nutrición |

Ids: choco-chips, red-velvet, cookies-cream, lemon-cookie, birthday-cake, double-chocolate, pistache-dream, strawberry-cheesecake, white-macadamia, salted-caramel, smores, dulce-de-leche.

Se quedan como ilustración: galletas de "Paquetes y promociones", espacios de "Personaliza tu caja", íconos de los pasos y galletas flotantes de la portada.

## Puntos "+"
Están en `js/data.js` (`ANATOMY_SPOTS`, `PACK_SPOTS`, `SHOP_SPOTS`, valores `x` e `y` en %). Si tu foto queda distinta, muévelos ahí.
