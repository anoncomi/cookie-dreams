/* =========================================================
   Cookie Dreams · datos de la tienda
   Nutrición: n = [proteína, grasa, grasa sat., carbohidratos,
   azúcares, fibra, sodio mg] por galleta. Las kcal se calculan.
   ========================================================= */

const BASE_ING_START = ['Harina de trigo', 'Mantequilla', 'Azúcar mascabado', 'Azúcar'];
const BASE_ING_END = ['Huevo', 'Extracto de vainilla', 'Polvo para hornear', 'Bicarbonato de sodio', 'Sal'];
const BASE_ALLERGENS = ['Trigo (gluten)', 'Leche', 'Huevo', 'Soya'];

const COOKIES = [
  { id: 'choco-chips', name: 'Choco Chips', price: 45, w: 115, cat: ['clasicas', 'chocolate'],
    desc: 'Chocolate semiamargo y chispas de chocolate.',
    bg: '#FBD9B8', dough: '#E7B07A', chip: '#5A2E22', top: 'chips', acc: ['#5A2E22', '#7B4636'],
    extra: ['Chocolate semiamargo', 'Chispas de chocolate'], allergens: [],
    n: [5, 23, 14, 62, 40, 2, 330] },
  { id: 'red-velvet', name: 'Red Velvet', price: 52, w: 125, cat: ['rellenas'],
    desc: 'Galleta de terciopelo rojo con relleno cremoso.',
    bg: '#F9C4CC', dough: '#B8404F', chip: '#FFFFFF', top: 'cream', acc: ['#FFF6F0', '#F4DCD6'],
    extra: ['Cacao en polvo', 'Colorante rojo', 'Queso crema', 'Chocolate blanco'], allergens: [],
    n: [5, 24, 15, 68, 46, 2, 350] },
  { id: 'cookies-cream', name: 'Cookies & Cream', price: 49, w: 125, cat: ['chocolate'],
    desc: 'Chocolate blanco y trocitos de galleta de cacao.',
    bg: '#E4DDF5', dough: '#EBD2B0', chip: '#3B2420', top: 'crumbs', acc: ['#3B2420', '#FFFFFF'],
    extra: ['Chocolate blanco', 'Galleta de cacao troceada', 'Cacao en polvo'], allergens: [],
    n: [5, 25, 15, 70, 48, 2, 340] },
  { id: 'lemon-cookie', name: 'Lemon Cookie', price: 45, w: 115, cat: ['frutales'],
    desc: 'Galleta de limón con glaseado.',
    bg: '#FFF1B8', dough: '#F2D77A', chip: '#FFFFFF', top: 'glaze', acc: ['#FFFDF2', '#F7E58F'],
    extra: ['Jugo y ralladura de limón', 'Azúcar glass', 'Glaseado de limón'], allergens: [],
    n: [4, 19, 12, 66, 46, 1, 300] },
  { id: 'birthday-cake', name: 'Birthday Cake', price: 49, w: 120, cat: ['clasicas'],
    desc: 'Vainilla, chispitas y betún.',
    bg: '#FFD9EA', dough: '#F1D7A8', chip: '#FFFFFF', top: 'sprinkles', acc: ['#F297AC', '#CDBBF3', '#BDE8D3', '#FFE6A0'],
    extra: ['Betún de vainilla', 'Chispas de colores', 'Chocolate blanco'], allergens: [],
    n: [4, 22, 13, 72, 52, 1, 320] },
  { id: 'double-chocolate', name: 'Double Chocolate', price: 49, w: 120, cat: ['chocolate'],
    desc: 'Doble chocolate con centro suave.',
    bg: '#E7CFC4', dough: '#6A3B2E', chip: '#2F1712', top: 'chips', acc: ['#2F1712', '#8C5543'],
    extra: ['Cacao en polvo', 'Chocolate semiamargo', 'Chispas de chocolate'], allergens: [],
    n: [6, 26, 16, 64, 42, 4, 360] },
  { id: 'pistache-dream', name: 'Pistache Dream', price: 55, w: 125, cat: ['rellenas', 'frutos'],
    desc: 'Pistache con relleno de crema.',
    bg: '#DDEFC8', dough: '#C9D79B', chip: '#7FA050', top: 'pistachio', acc: ['#7FA050', '#A9C47A', '#FFF6E6'],
    extra: ['Pistache', 'Crema de pistache', 'Chocolate blanco'], allergens: ['Frutos secos (pistache)'],
    n: [7, 27, 15, 62, 40, 3, 310] },
  { id: 'strawberry-cheesecake', name: 'Strawberry Cheesecake', price: 55, w: 130, cat: ['frutales', 'rellenas'],
    desc: 'Fresa y relleno sabor cheesecake.',
    bg: '#FFD3DC', dough: '#EFC9A3', chip: '#E0475F', top: 'strawberry', acc: ['#E0475F', '#FFF6F0', '#F9A5B5'],
    extra: ['Fresa', 'Queso crema', 'Galleta molida', 'Chocolate blanco'], allergens: [],
    n: [5, 24, 15, 70, 48, 2, 340] },
  { id: 'white-macadamia', name: 'White Macadamia', price: 52, w: 120, cat: ['chocolate', 'frutos'],
    desc: 'Chocolate blanco y nuez de macadamia.',
    bg: '#FFF0D0', dough: '#EDC890', chip: '#FFFFFF', top: 'nuts', acc: ['#FFFFFF', '#F6E3BC', '#D9B27A'],
    extra: ['Chocolate blanco', 'Nuez de macadamia'], allergens: ['Frutos secos (macadamia)'],
    n: [5, 28, 15, 60, 38, 2, 320] },
  { id: 'salted-caramel', name: 'Salted Caramel', price: 52, w: 125, cat: ['clasicas', 'rellenas'],
    desc: 'Caramelo suave con toque de sal.',
    bg: '#F8DDB5', dough: '#DDA165', chip: '#C07A2E', top: 'caramel', acc: ['#C07A2E', '#E3A04A', '#FFFFFF'],
    extra: ['Caramelo', 'Crema', 'Sal de grano'], allergens: [],
    n: [4, 24, 15, 72, 50, 2, 420] },
  { id: 'smores', name: "S'mores", price: 52, w: 130, cat: ['chocolate'],
    desc: 'Chocolate, malvavisco y galleta.',
    bg: '#F2D9CA', dough: '#D79F68', chip: '#4A2820', top: 'smores', acc: ['#FFFFFF', '#F3D9B0', '#4A2820'],
    extra: ['Chocolate de leche', 'Malvavisco', 'Galleta graham molida'], allergens: [],
    n: [5, 23, 14, 76, 54, 3, 340] },
  { id: 'dulce-de-leche', name: 'Dulce de Leche', price: 49, w: 125, cat: ['rellenas'],
    desc: 'Rellena de dulce de leche.',
    bg: '#F6D8B4', dough: '#E2B27E', chip: '#B5702F', top: 'swirl', acc: ['#B5702F', '#D18F45'],
    extra: ['Dulce de leche', 'Leche condensada'], allergens: [],
    n: [6, 23, 14, 71, 49, 1, 330] }
];

const ALL_COOKIES = () => COOKIES;

const FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'chocolate', label: 'Chocolate' },
  { id: 'frutales', label: 'Frutales' },
  { id: 'rellenas', label: 'Rellenas' },
  { id: 'frutos', label: 'Con frutos secos' },
  { id: 'clasicas', label: 'Clásicas' }
];

const BOXES = [
  { size: 3, name: 'Mini Box', price: 135, desc: '3 galletas a elegir. Para ti, o para quien te debe un favor.', color: '#CDBBF3' },
  { size: 6, name: 'Sweet Box', price: 275, desc: '6 galletas a elegir. Ideal para compartir en la oficina.', color: '#F9B9C7' },
  { size: 12, name: 'Party Box', price: 520, desc: '12 galletas a elegir. Cumpleaños, juntas, reuniones.', color: '#BDE8D3' }
];

/* Zonas de entrega */
const ZONES = [
  { id: 'pickup', label: 'Recolección en sucursal Obrador', cost: 0, time: 'Listo en 2 h', cities: [], note: 'Sin costo. Avisamos por WhatsApp cuando tu caja salga del horno.' },
  { id: 'local', label: 'Querétaro y zona metropolitana', cost: 49, time: 'Mismo día · 2 a 4 h', cities: ['Querétaro', 'El Marqués', 'Corregidora'], free: 450, note: 'Envío gratis desde $450.' },
  { id: 'bajio', label: 'Bajío y San Luis Potosí', cost: 89, time: 'Siguiente día', cities: ['Celaya', 'León', 'San Luis Potosí'], note: 'Salida por la mañana con caja térmica.' },
  { id: 'centro', label: 'Centro del país', cost: 99, time: '24 a 48 h', cities: ['CDMX', 'Pachuca'], note: 'Cobertura en CDMX y área conurbada.' },
  { id: 'nacional', label: 'Occidente', cost: 149, time: '48 a 72 h', cities: ['Guadalajara', 'Morelia'], note: 'Empaque reforzado y hielo gel.' }
];

const SLOTS = ['10:00 – 12:00', '12:00 – 14:00', '14:00 – 16:00', '16:00 – 18:00'];

const PROMO = { code: 'DULCE10', pct: 10, label: 'Primera compra: 10 % de descuento' };

/* Mapa estilizado (coordenadas en un lienzo 640×440) */
const MAP_NODES = [
  { name: 'Querétaro', x: 320, y: 230, zone: 'local', hub: true },
  { name: 'Celaya', x: 250, y: 288, zone: 'bajio', t: '1 h' },
  { name: 'León', x: 196, y: 168, zone: 'bajio', t: '2 h' },
  { name: 'San Luis Potosí', x: 366, y: 96, zone: 'bajio', t: '2.5 h' },
  { name: 'CDMX', x: 392, y: 328, zone: 'centro', t: '3 h' },
  { name: 'Pachuca', x: 442, y: 262, zone: 'centro', t: '3 h' },
  { name: 'Morelia', x: 240, y: 346, zone: 'nacional', t: '4 h' },
  { name: 'Guadalajara', x: 104, y: 262, zone: 'nacional', t: '5 h' }
];

const SOURCING = [
  { name: 'Harina de trigo', from: 'Bajío, Guanajuato', km: '~90', why: 'Molino regional, harina fresca cada semana.', color: '#F6E3BC' },
  { name: 'Mantequilla y queso crema', from: 'Cuenca lechera de Querétaro', km: '~65', why: 'Lácteos de granjas cercanas. Llegan en menos de 24 h.', color: '#FFF3C4' },
  { name: 'Huevo', from: 'Granja local, Querétaro', km: '~40', why: 'Gallinas en libre pastoreo. Entrega dos veces por semana.', color: '#FBE3C0' },
  { name: 'Vainilla', from: 'Papantla, Veracruz', km: '~430', why: 'Extracto de vainilla mexicana, sin saborizantes artificiales.', color: '#EADBC6' },
  { name: 'Cacao y chocolate', from: 'Tabasco y Chiapas', km: '~1,000', why: 'Cacao fino de aroma. Lo mezclamos en casa.', color: '#D9B9A8' },
  { name: 'Fresa', from: 'Irapuato, Guanajuato', km: '~120', why: 'Fruta de temporada. Fuera de temporada usamos fresa liofilizada.', color: '#FFC9D3' },
  { name: 'Limón', from: 'Colima', km: '~600', why: 'Limón mexicano de piel fina; la ralladura va fresca.', color: '#EAF5B8' },
  { name: 'Macadamia', from: 'Nayarit', km: '~750', why: 'Nuez de cosecha nacional, tostada en casa.', color: '#F3E2C2' },
  { name: 'Pistache', from: 'Importado', km: 'Importado', why: 'Aún no se produce a escala en México. Lo traemos de proveedores certificados.', color: '#D5E8B8' },
  { name: 'Sal de grano', from: 'Colima', km: '~600', why: 'Sal marina sin refinar para el caramelo y las bases.', color: '#EDEDED' }
];

const PROCESS = [
  { t: 'Pesamos todo', d: 'Cada ingrediente se pesa al gramo en báscula digital. La mantequilla se trabaja a 18 °C, ni fría ni derretida.', chips: ['Báscula digital', '18 °C'], icon: 'scale' },
  { t: 'Cremamos', d: 'Batimos mantequilla y azúcares 6 minutos, hasta que la mezcla queda clara y aireada.', chips: ['Batidora', '6 min'], icon: 'whisk' },
  { t: 'Mezclamos la masa', d: 'Entran huevo, vainilla, harina, polvo para hornear y sal. Se mezcla lo justo: si se trabaja de más, la galleta sale dura.', chips: ['Tazones', 'Espátulas'], icon: 'bowl' },
  { t: 'Reposo en frío', d: 'La masa descansa 24 horas a 4 °C. Se hidrata y el sabor se redondea.', chips: ['24 h', '4 °C'], icon: 'snow' },
  { t: 'Porcionamos y rellenamos', d: 'Bolas de 140 g. Las rellenas llevan 25 g de relleno escondido en el centro.', chips: ['140 g de masa', '25 g de relleno'], icon: 'scoop' },
  { t: 'Horneamos', d: 'A 180 °C durante 11 a 13 minutos. Salen cuando el centro aún se ve suave.', chips: ['Horno', '180 °C', '12 min'], icon: 'oven' },
  { t: 'Enfriamos y decoramos', d: 'Reposan 20 minutos en rejilla. Después van el glaseado, el drizzle y los toppings.', chips: ['Rejillas', '20 min'], icon: 'rack' },
  { t: 'Empacamos y etiquetamos', d: 'Papel grado alimenticio, caja y etiqueta con sabor, alérgenos, lote y fecha.', chips: ['Selladora', 'Lote y fecha'], icon: 'box' },
  { t: 'Llega a tu puerta', d: 'Se hornea el día de tu entrega, para que la galleta llegue suave.', chips: ['Mismo día en Querétaro'], icon: 'truck' }
];

const HISTORY = [
  { y: '2024', t: 'Nace la idea', d: 'Una pregunta sencilla: ¿por qué casi nadie vende galletas grandes, rellenas y con sabores originales en México?' },
  { y: '2025', t: '40 recetas, 12 favoritas', d: 'Probamos decenas de masas. Nos quedamos con las doce que la gente pedía repetir.' },
  { y: '2025', t: 'Abre la sucursal Obrador', d: 'Un espacio pequeño en la colonia Obrador, en Querétaro, con horno de convección y lotes chicos, para hornear con cuidado.' },
  { y: '2026', t: 'Abre la tienda en línea', d: 'Cualquiera elige sus sabores, arma su caja y recibe o recoge. Cada semana, un sabor nuevo.' }
];

const VALUES = [
  { t: 'Calidad', d: 'Usamos ingredientes de buena calidad, siempre.' },
  { t: 'Creatividad', d: 'Creamos sabores y combinaciones diferentes.' },
  { t: 'Responsabilidad', d: 'Cumplimos con los pedidos y las entregas.' },
  { t: 'Honestidad', d: 'Precios e información claros, sin letra chiquita.' },
  { t: 'Atención al cliente', d: 'Brindamos un servicio amable, antes y después.' },
  { t: 'Innovación', d: 'Incorporamos nuevos sabores y promociones.' }
];

const GOALS = [
  { n: 12, l: 'sabores diferentes en el menú' },
  { n: 1, l: 'sabor nuevo cada mes' },
  { n: 3, l: 'tamaños de caja, con promociones' },
  { n: 5, l: 'cajas para ganar una galleta de regalo' }
];

const QUALITY = [
  { t: 'Ingredientes frescos', d: 'Lácteos y huevo de granjas cercanas, con entrega frecuente. Nada de lotes que duermen semanas.' },
  { t: 'Higiene en todo el proceso', d: 'Superficies lavables, utensilios limpios y recipientes cerrados para preparación, almacenamiento y empaque.' },
  { t: 'Lotes pequeños', d: 'Hornear poco y seguido nos permite revisar cada charola: peso, color y textura.' },
  { t: 'Información clara', d: 'Cada galleta tiene ingredientes, alérgenos y tabla nutrimental a la vista. No prometemos lo que no podemos comprobar.' }
];

const STORAGE_TIPS = [
  'Guarda las galletas en un recipiente cerrado, lejos de la humedad y del sol directo.',
  'Las galletas sin relleno cremoso aguantan 3 días a temperatura ambiente.',
  'Las rellenas (queso crema, crema de pistache, dulce de leche) se refrigeran y se consumen en 48 horas.',
  'Para revivirlas: 10 segundos en microondas o 4 minutos en horno a 150 °C.',
  'Cada etiqueta lleva lote y fecha de elaboración.'
];

const PACK_SPOTS = [
  { x: 28, y: 40, t: 'Caja de cartón', d: 'Cartón apto para contacto con alimentos, resistente y reciclable cuando es posible.' },
  { x: 62, y: 28, t: 'Papel grado alimenticio', d: 'Separa y protege cada galleta, para que el relleno no manche a la vecina.' },
  { x: 46, y: 66, t: 'Etiqueta personalizada', d: 'Logotipo, nombre del sabor, ingredientes, alérgenos, lote y fecha.' },
  { x: 78, y: 62, t: 'Sello de cierre', d: 'Cierra la caja y confirma que nadie la abrió en el camino.' },
  { x: 16, y: 74, t: 'Cajas de 1, 3, 6 y 12', d: 'Individual, Mini, Sweet y Party. Para pedidos familiares y regalos.' }
];

const ANATOMY_SPOTS = [
  { x: 30, y: 30, t: 'Masa de mantequilla', d: 'Mantequilla, azúcar mascabado y 24 horas de reposo. Suave por dentro, borde ligeramente dorado.' },
  { x: 66, y: 34, t: 'Topping', d: 'Chocolate, fruta, nuez o glaseado, según el sabor. Se coloca cuando la galleta sale del horno.' },
  { x: 52, y: 58, t: 'Relleno', d: 'Hasta 25 g de relleno cremoso en el centro: queso crema, pistache, dulce de leche o caramelo.' },
  { x: 24, y: 74, t: 'Base', d: 'La base se dora un poco más y le da el contraste crujiente al centro suave.' }
];

const SHOP_SPOTS = [
  { x: 18, y: 34, t: 'Batidora eléctrica', d: 'Mezcla los ingredientes y airea la mantequilla.' },
  { x: 48, y: 24, t: 'Horno', d: 'Hornea las galletas a 180 °C, de forma pareja.' },
  { x: 76, y: 38, t: 'Báscula digital', d: 'Mide cada ingrediente. Así todas las galletas pesan lo mismo.' },
  { x: 30, y: 66, t: 'Charolas y rejillas', d: 'Las charolas hornean, las rejillas enfrían sin que la base se humedezca.' },
  { x: 62, y: 70, t: 'Selladora', d: 'Cierra los empaques individuales.' },
  { x: 86, y: 70, t: 'Superficies lavables', d: 'Mesas de acero y recipientes cerrados para almacenar ingredientes.' }
];

const FAQ = [
  { q: '¿Con cuánta anticipación debo pedir?', a: 'Para Querétaro, pide antes de las 14:00 y recibes el mismo día. Para otras ciudades, pide con 24 a 72 horas, según la zona.' },
  { q: '¿Puedo combinar sabores en una caja?', a: 'Sí. En "Personaliza tu caja" eliges cualquier mezcla, incluso repetir sabores.' },
  { q: '¿Tienen opciones sin gluten o sin huevo?', a: 'Todavía no. Nuestra cocina maneja trigo, leche, huevo, soya y frutos secos, así que no podemos prometer ausencia de alérgenos.' },
  { q: '¿Cuánto duran las galletas?', a: 'Entre 2 y 3 días, según el sabor. Cada etiqueta indica la fecha de consumo preferente.' },
  { q: '¿Hacen empaques personalizados para regalo?', a: 'Sí. Puedes agregar un mensaje al armar tu caja y lo imprimimos en una tarjeta.' },
  { q: '¿Qué pasa si mi pedido llega dañado?', a: 'Escríbenos por WhatsApp con una foto en las siguientes 24 horas y lo resolvemos con reposición o reembolso.' }
];

const LEGAL = {
  privacidad: { t: 'Aviso de privacidad', p: [
    'Última actualización: noviembre de 2026.',
    '## Responsable',
    'Cookie Dreams, con domicilio en Querétaro, Querétaro, México, es responsable del tratamiento de tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.',
    '## Datos que recabamos',
    'Para procesar tu pedido te pedimos nombre, teléfono, correo electrónico, dirección de entrega y los detalles de tu compra. Los datos de pago los procesa un proveedor externo; Cookie Dreams no conserva números completos de tarjeta.',
    '## Para qué los usamos',
    'Usamos tus datos para preparar y entregar tu pedido, confirmarlo y darle seguimiento, resolver dudas o aclaraciones y, si lo autorizas, enviarte promociones y novedades del menú.',
    '## Con quién los compartimos',
    'No vendemos tus datos. Solo los compartimos con quienes participan en tu pedido, como el servicio de reparto y el procesador de pagos, y únicamente en lo necesario para cumplirlo.',
    '## Tus derechos',
    'Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso (derechos ARCO), y retirar tu consentimiento en cualquier momento. Escríbenos a hola@cookiedreams.example e indica tu nombre y el derecho que quieres ejercer. Respondemos en un máximo de 20 días hábiles.',
    '## Almacenamiento en tu navegador',
    'Este sitio guarda tu carrito en el almacenamiento local de tu navegador para que no lo pierdas al recargar la página. No usamos este almacenamiento para rastrearte.',
    '## Cambios a este aviso',
    'Si el aviso cambia, publicaremos la nueva versión en esta página.' ] },
  terminos: { t: 'Términos y condiciones', p: [
    'Última actualización: noviembre de 2026.',
    '## Uso del sitio',
    'Al navegar o comprar en este sitio aceptas estos términos. Si no estás de acuerdo con ellos, te pedimos no usarlo.',
    '## Productos y precios',
    'Los precios están en pesos mexicanos (MXN). Pueden cambiar sin previo aviso, pero el precio que ves al confirmar tu pedido es el que se te cobra. Las fotografías son ilustrativas y cada galleta se elabora a mano, por lo que puede haber pequeñas diferencias de forma y color.',
    '## Pedidos y disponibilidad',
    'Tu pedido queda confirmado cuando recibes el número de pedido. Los sabores están sujetos a disponibilidad. Si algún sabor no puede prepararse, te avisamos para cambiarlo o reembolsarte.',
    '## Pagos',
    'Aceptamos tarjeta de crédito, tarjeta de débito, transferencia y billetera digital. Los pagos por transferencia deben confirmarse antes de preparar el pedido.',
    '## Alérgenos',
    'Nuestros productos contienen trigo (gluten), leche, huevo y soya, y se elaboran en una cocina donde también se manejan frutos secos. Consulta siempre la etiqueta y la ficha de cada sabor antes de comprar.',
    '## Propiedad intelectual',
    'El nombre, el logotipo, las imágenes, las recetas y los textos de este sitio pertenecen a Cookie Dreams. No pueden copiarse ni usarse sin autorización por escrito.',
    '## Responsabilidad',
    'Cookie Dreams no se hace responsable por retrasos causados por fuerza mayor, datos de entrega incorrectos o consumo del producto fuera de las condiciones de conservación indicadas.',
    '## Legislación aplicable',
    'Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se someten a los tribunales competentes de Querétaro, Querétaro.' ] },
  cambios: { t: 'Cambios y cancelaciones', p: [
    'Última actualización: noviembre de 2026.',
    '## Cancelaciones',
    'Puedes cancelar tu pedido sin costo hasta 2 horas antes de la hora de entrega o recolección que elegiste. Después de ese momento ya estará en preparación y no podremos cancelarlo. El reembolso se hace al mismo método de pago en un plazo de 5 a 10 días hábiles.',
    '## Cambios en tu pedido',
    'Puedes cambiar sabores, fecha, horario o dirección hasta 2 horas antes de la entrega. Escríbenos por WhatsApp con tu número de pedido.',
    '## Producto dañado o incorrecto',
    'Si tu pedido llega dañado o no es el que pediste, avísanos dentro de las 24 horas siguientes con una foto del producto y de la caja. Te enviamos una reposición o te reembolsamos, lo que prefieras.',
    '## Devoluciones',
    'Como las galletas son un producto perecedero, no aceptamos devoluciones por gusto o cambio de opinión.' ] },
  envios: { t: 'Envíos y devoluciones', p: [
    'Última actualización: noviembre de 2026.',
    '## Cobertura y costos',
    'Querétaro y zona metropolitana: $49, entrega el mismo día en 2 a 4 horas (gratis desde $450). Bajío y San Luis Potosí: $89, al siguiente día. Centro del país: $99, en 24 a 48 horas. Occidente: $149, en 48 a 72 horas. Recolección en sucursal Obrador: sin costo.',
    '## Horarios',
    'Entregamos de lunes a sábado en ventanas de 2 horas que eliges al pagar. Para entrega el mismo día en Querétaro, haz tu pedido antes de las 14:00.',
    '## Al recibir tu pedido',
    'Alguien debe estar disponible para recibirlo. Si no hay nadie, intentamos una segunda entrega sin costo; si tampoco es posible, coordinamos contigo una nueva entrega, que puede tener costo adicional.',
    '## Seguimiento',
    'Con tu número de pedido puedes ver en qué etapa va: recibido, horneando, empacando y en camino.',
    '## Devoluciones',
    'Solo aplican por daños durante el transporte o por error en el pedido. Consulta la sección de cambios y cancelaciones.' ] }
};
