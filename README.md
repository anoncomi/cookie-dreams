# Cookie Dreams · prototipo de tienda

Prototipo **no funcional** de una tienda de galletas ficticia. Simula todo el flujo (catálogo, caja personalizada, carrito, pago y seguimiento), pero no cobra ni envía nada. Todo es HTML, CSS y JavaScript: no necesita servidor.

## Ver en tu computadora
Abre `index.html` en el navegador. (Las tipografías se cargan de Google Fonts, así que necesitas internet.)

## Publicar en GitHub Pages
1. Crea un repositorio y sube todo el contenido de esta carpeta a la raíz.
2. En el repositorio: **Settings → Pages → Build and deployment**.
3. Elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En un minuto o dos tendrás la página en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Dónde cambiar cosas
- `js/data.js`: sabores, precios, nutrición, historia, zonas de entrega, textos legales, preguntas frecuentes.
- `css/styles.css`: colores (variables al inicio), tipografías y animaciones.
- `img/`: fotos. Mira `IMAGENES.md`.
- `assets/logo.svg`: logotipo.

## Notas
- El código de descuento de ejemplo es `DULCE10`.
- La tabla nutrimental se calcula sola a partir de proteínas, grasas y carbohidratos de cada sabor; los sellos de "exceso" se calculan con esos mismos valores.
- Los datos de tarjeta del pago simulado nunca se guardan.
- Todos los datos (precios, ubicación, contacto, nutrición) son ficticios.
