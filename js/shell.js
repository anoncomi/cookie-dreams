/* =========================================================
   Cookie Dreams · estructura compartida
   Barra de promociones, encabezado, pie de página, carrito y
   diálogos viven aquí para no repetirlos en cada página.
   Para agregar o cambiar un enlace del menú, edita NAV.
   ========================================================= */
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'inicio';

  // [clave, texto, enlace]
  var NAV = [
    ['menu', 'Menú', 'index.html#menu'],
    ['cajas', 'Cajas', 'index.html#cajas'],
    ['nosotros', 'Nosotros', 'nosotros.html'],
    ['proceso', 'Cómo las hacemos', 'proceso.html'],
    ['ingredientes', 'Ingredientes', 'ingredientes.html'],
    ['entregas', 'Entregas', 'entregas.html'],
    ['contacto', 'Contacto', 'contacto.html']
  ];

  var promo = [
    'Primera compra: 10 % con el código <b>DULCE10</b>',
    'Un sabor destacado cada semana',
    'Mismo día en Querétaro si pides antes de las 14:00'
  ];
  var promoRow = promo.map(function (t) { return '<span>' + t + '</span><span class="dot"></span>'; }).join('');

  var navHTML = NAV.map(function (n) {
    var on = n[0] === page;
    return '<a href="' + n[2] + '" data-key="' + n[0] + '"' + (on ? ' class="active" aria-current="page"' : '') + '>' + n[1] + '</a>';
  }).join('');

  var TOP =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<clipPath id="scallop" clipPathUnits="objectBoundingBox"><path transform="scale(0.0014085) translate(-55 -20)" d="M314.47,683.68C287.975,680.856 258.198,699.712 222.669,682.161C187.012,664.547 186.664,626.937 173.055,609.842C156.016,588.441 113.21,594.157 93.841,556.32C79.391,528.092 81.483,504.827 89.257,479.425C98.88,447.977 92.231,447.056 75.067,424.834C38.081,376.95 60.266,324.126 87.145,302.071C124.29,271.593 102.642,261.802 106.321,224.483C112.679,159.974 161.05,154.128 181.578,147.763C210.602,138.765 205.662,116.005 222.986,94.885C255.645,55.071 293.673,69.847 311.534,71.042C344.535,73.25 351.76,39.356 392.566,32.923C441.769,25.167 466.805,58.703 475.678,65.243C497.282,81.164 536.057,57.332 570.193,81.916C603.122,105.631 595.694,126.813 611.649,141.333C629.352,157.442 668.234,150.611 690.127,194.686C714.653,244.058 675.953,266.893 715.07,299.98C755.587,334.25 757.985,384.911 731.14,423.251C713.093,449.028 713.475,451.326 722.405,481.528C748.525,569.873 671.613,591.077 668.412,592.24C622.288,608.999 641.957,628.393 617.047,660.161C582.019,704.833 528.902,686.195 522.42,684.872C484.641,677.159 478.051,698.672 449.268,715.095C431.975,724.961 404.177,728.675 386.45,724.712C346.107,715.695 345.311,691.075 314.47,683.68Z"/></clipPath>' +
    '</defs></svg>' +
    '<a class="skip" href="#main">Saltar al contenido</a>' +
    '<div class="promo-bar" id="promoBar"><div class="promo-track" aria-label="Primera compra con 10 % de descuento con el código DULCE10">' + promoRow + promoRow + '</div></div>' +
    '<header class="site-header" id="top">' +
    '<a class="brand" href="index.html" aria-label="Cookie Dreams, inicio"><img src="assets/logo.svg" alt="" width="56" height="52"><span class="brand-name">Cookie Dreams</span></a>' +
    '<nav class="nav" id="nav" aria-label="Principal">' + navHTML + '</nav>' +
    '<div class="header-actions">' +
    '<button class="cart-btn" id="cartBtn" aria-label="Abrir carrito"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg><span class="cart-count" id="cartCount">0</span></button>' +
    '<button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>' +
    '</div></header>';

  var footerLinks = [
    ['Menú', 'index.html#menu'], ['Cajas y promociones', 'index.html#cajas'], ['Personaliza tu caja', 'index.html#personaliza'],
    ['Nosotros', 'nosotros.html'], ['Cómo las hacemos', 'proceso.html'], ['Ingredientes', 'ingredientes.html'], ['Entregas', 'entregas.html'], ['Contacto', 'contacto.html']
  ].map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('');

  var BOTTOM =
    '<footer class="footer"><div class="footer-in">' +
    '<div class="footer-brand"><img src="assets/logo.svg" alt="Cookie Dreams" width="120" height="113"><div><p class="tag">Un antojo, un sueño dulce.</p><p class="small">Sucursal Álamos · Álamos 3ra Sección, Querétaro, Qro.<br>Lunes a sábado, de 10:00 a 19:00.</p><p class="small">Proyecto académico. Marca, productos y datos ficticios.</p></div></div>' +
    '<div><h2 class="foot-h">Explora</h2><ul class="foot-links">' + footerLinks + '</ul></div>' +
    '<div><h2 class="foot-h">Legal</h2><ul class="legal-links">' +
    '<li><button data-legal="privacidad">Aviso de privacidad</button></li>' +
    '<li><button data-legal="terminos">Términos y condiciones</button></li>' +
    '<li><button data-legal="cambios">Cambios y cancelaciones</button></li>' +
    '<li><button data-legal="envios">Envíos y devoluciones</button></li></ul></div>' +
    '</div></footer>' +
    '<div class="overlay" id="overlay"></div>' +
    '<aside class="drawer" id="drawer" aria-label="Carrito" aria-hidden="true"><div class="drawer-head"><h2>Tu carrito</h2><button class="round-btn" id="drawerClose" aria-label="Cerrar carrito">✕</button></div><div class="drawer-body" id="cartBody"></div><div class="drawer-foot" id="cartFoot"></div></aside>' +
    '<dialog class="dlg" id="dlgNutri" aria-label="Información del sabor"><div class="dlg-in"><button class="dlg-x round-btn" data-close aria-label="Cerrar">✕</button><div id="dlgNutriBody"></div></div></dialog>' +
    '<dialog class="dlg" id="dlgLegal" aria-label="Información legal"><div class="dlg-in"><button class="dlg-x round-btn" data-close aria-label="Cerrar">✕</button><div id="dlgLegalBody"></div></div></dialog>' +
    '<dialog class="dlg dlg-wide" id="dlgCheckout" aria-label="Finalizar pedido"><div class="dlg-in"><button class="dlg-x round-btn" data-close aria-label="Cerrar">✕</button><div id="checkoutBody"></div></div></dialog>' +
    '<div class="pop" id="pop" role="dialog" aria-live="polite" hidden><button class="pop-x" aria-label="Cerrar">✕</button><h4 id="popT"></h4><p id="popD"></p></div>' +
    '<div class="toasts" id="toasts" aria-live="polite"></div>';

  document.body.insertAdjacentHTML('afterbegin', TOP);
  document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main');
    if (main) main.insertAdjacentHTML('afterend', BOTTOM); else document.body.insertAdjacentHTML('beforeend', BOTTOM);
  });
})();
