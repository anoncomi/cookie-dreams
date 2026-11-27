# Guía de imágenes (generadas con IA)

El sitio funciona sin fotos: cada espacio muestra una galleta ilustrada y, debajo, el nombre del archivo que falta.
Cuando pongas una foto en la carpeta `img/` con **ese mismo nombre**, reemplaza la ilustración sola. No hay que tocar código.

## Estilo común (pégalo al final de TODOS los prompts)

> fotografía editorial de producto de repostería, fondo liso color crema hueso, superficie rosa pastel mate, luz suave de ventana desde la izquierda con sombras largas y difusas, lente 85 mm f/2.8, poca profundidad de campo, colores pastel cálidos (rosa, crema, lila, menta), migajas reales y relleno imperfecto, sin texto, sin logotipos, sin manos, sin personas

Consejos para que no parezca stock:
- Genera primero `hero.jpg` y úsala como **imagen de referencia de estilo** en las demás (misma superficie, mismo fondo, misma luz).
- Siempre un detalle imperfecto: un mordisco, migajas, relleno que escurre.
- Evita: texto dentro de la imagen, manos deformes, brillo plástico, fondos saturados.
- Pide un poco de espacio libre alrededor del sujeto: el sitio recorta las fotos en círculos, cuadros y la forma ondulada del logo.

## Archivos

| Archivo | Tamaño | Dónde se ve | Sujeto del prompt (antes del estilo común) |
|---|---|---|---|
| `hero.jpg` | 1600×1600 | Portada, dentro de la insignia ondulada | Galleta gigante partida a la mitad, relleno de queso crema escurriendo, otra galleta entera detrás, vista 3/4, centrada |
| `historia.jpg` | 1200×1200 | Nosotros | Charola de horno con galletas recién sacadas sobre papel encerado, una espátula, harina espolvoreada, vista cenital |
| `anatomia.jpg` | 1200×1200 | Ingredientes ("Por dentro de una galleta") | Una galleta rellena cortada por la mitad, se ven la masa, el relleno cremoso y el topping, vista 3/4. Composición: masa arriba a la izquierda, topping arriba a la derecha, relleno al centro, base abajo a la izquierda |
| `empaque.jpg` | 1200×1200 | Calidad y empaque | Caja de cartón rosa pastel abierta con 6 galletas separadas por papel encerado, etiqueta en blanco al frente, listón lila, vista cenital 45° |
| `cocina.jpg` | 1920×960 (2:1) | Cómo las hacemos | Cocina de repostería luminosa: horno de convección, batidora, báscula digital, charolas y rejillas, mesa de acero, azulejos claros |
| `cookie-<id>.jpg` | 1000×1000 | Menú, caja, carrito | Una galleta por sabor (ver abajo), vista 3/4, sobre la superficie rosa, con migajas alrededor |

## Galletas (`cookie-<id>.jpg`)

| Archivo | Sujeto |
|---|---|
| `cookie-choco-chips.jpg` | Galleta gruesa con chispas y trozos de chocolate semiamargo, centro suave |
| `cookie-red-velvet.jpg` | Galleta roja de terciopelo con remolino de queso crema blanco |
| `cookie-cookies-cream.jpg` | Galleta de chocolate blanco con trozos de galleta de cacao |
| `cookie-lemon-cookie.jpg` | Galleta amarilla suave con glaseado de limón y ralladura |
| `cookie-birthday-cake.jpg` | Galleta de vainilla con betún rosa y chispas de colores |
| `cookie-double-chocolate.jpg` | Galleta oscura de doble chocolate con centro derretido |
| `cookie-pistache-dream.jpg` | Galleta verde pistache con crema de pistache y trozos de pistache |
| `cookie-strawberry-cheesecake.jpg` | Galleta con fresa fresca y relleno de cheesecake |
| `cookie-white-macadamia.jpg` | Galleta dorada con chocolate blanco y nueces de macadamia |
| `cookie-salted-caramel.jpg` | Galleta con hilos de caramelo y cristales de sal |
| `cookie-smores.jpg` | Galleta con malvavisco tostado, chocolate y galleta graham |
| `cookie-dulce-de-leche.jpg` | Galleta partida con dulce de leche escurriendo |

## Puntos interactivos

Los puntos "+" de `anatomia.jpg`, `empaque.jpg` y `cocina.jpg` están en posiciones fijas (en porcentaje).
Si tu composición queda distinta, se mueven en `js/data.js`, en las listas `ANATOMY_SPOTS`, `PACK_SPOTS` y `SHOP_SPOTS` (valores `x` e `y`).
