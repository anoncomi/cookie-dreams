# Cookie Dreams · prototipo de tienda

Prototipo **no funcional** de una tienda de galletas ficticia. Simula todo el flujo (catálogo, caja personalizada, carrito, pago y seguimiento), pero no cobra ni envía nada. Todo es HTML, CSS y JavaScript: no necesita servidor.

## Ver en tu computadora
Abre `index.html` en el navegador (las demás páginas se abren desde el menú). (Las tipografías se cargan de Google Fonts, así que necesitas internet.)

## Publicar en GitHub Pages
1. Crea un repositorio y sube todo el contenido de esta carpeta a la raíz.
2. En el repositorio: **Settings → Pages → Build and deployment**.
3. Elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En un minuto o dos tendrás la página en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Páginas
- `index.html`: inicio y todo lo de pedidos (menú, cajas, personaliza tu caja, carrito).
- `nosotros.html`, `proceso.html`, `ingredientes.html`, `entregas.html`, `contacto.html`.
- `js/shell.js`: encabezado, menú, pie de página, carrito y diálogos compartidos. Para cambiar un enlace del menú, edita `NAV` ahí.

## Dónde cambiar cosas
- `js/data.js`: sabores, precios, nutrición, historia, zonas de entrega y mapa, textos legales, preguntas frecuentes.
- `css/styles.css`: colores (variables al inicio), tipografías y animaciones.
- `img/`: fotos. Mira `IMAGENES.md`.
- `assets/logo.svg`: logotipo.

## Notas
- El código de descuento de ejemplo es `DULCE10`.
- La tabla nutrimental se calcula sola a partir de proteínas, grasas y carbohidratos de cada sabor; los sellos de "exceso" se calculan con esos mismos valores.
- Los datos de tarjeta del pago simulado nunca se guardan.
- Todos los datos (precios, ubicación, contacto, nutrición) son ficticios.
