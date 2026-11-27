/* =========================================================
   Cookie Dreams · interacciones
   Todo ocurre en el navegador: no se envía ni se cobra nada.
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = (n) => '$' + Number(n).toLocaleString('es-MX');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Utilidades de dibujo ---------- */
  function hash(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let s = seed >>> 0;
    return () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shade(hex, a) {
    const n = parseInt(hex.slice(1), 16); const c = (v) => clamp(v, 0, 255);
    return '#' + [c((n >> 16) + a), c(((n >> 8) & 255) + a), c((n & 255) + a)].map((v) => v.toString(16).padStart(2, '0')).join('');
  }
  function blob(cx, cy, r, n, v, R) {
    const pts = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const rr = r * (1 + (R() - 0.5) * v); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const f = (p) => p[0].toFixed(1) + ',' + p[1].toFixed(1);
    let d = 'M' + f(mid(pts[n - 1], pts[0]));
    for (let i = 0; i < n; i++) d += 'Q' + f(pts[i]) + ' ' + f(mid(pts[i], pts[(i + 1) % n]));
    return d + 'Z';
  }
  function scatter(R, n, fn, rad) {
    let o = ''; rad = rad || 54;
    for (let i = 0; i < n; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * rad; o += fn(100 + Math.cos(a) * r, 94 + Math.sin(a) * r, i); }
    return o;
  }

  /* Galleta ilustrada: sirve de imagen mientras no existan las fotos */
  const innerCache = {};
  function cookieInner(c) {
    if (innerCache[c.id]) return innerCache[c.id];
    const R = rng(hash(c.id)); const d = c.dough; const e = shade(d, -30); const l = shade(d, 22); const A = c.acc;
    let s = '<ellipse cx="100" cy="174" rx="68" ry="9" fill="rgba(111,64,59,.18)"/>';
    s += `<path d="${blob(100, 100, 85, 12, .1, R)}" fill="${e}"/>`;
    s += `<path d="${blob(100, 94, 80, 12, .1, R)}" fill="${d}"/>`;
    s += `<path d="M38 84Q48 54 84 42" stroke="${l}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>`;
    const swirl = (col, w) => `<path d="M100 56Q146 62 138 100Q130 138 96 134Q60 128 64 96Q68 66 100 72Q122 76 120 98" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    switch (c.top) {
      case 'chips':
        s += scatter(R, 9, (x, y, i) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${8 + R() * 4}" ry="${6 + R() * 3}" transform="rotate(${(R() * 180) | 0} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${A[i % 2]}"/><ellipse cx="${(x - 2).toFixed(1)}" cy="${(y - 2).toFixed(1)}" rx="2.4" ry="1.6" fill="rgba(255,255,255,.35)"/>`); break;
      case 'cream':
        s += swirl(A[0], 15) + swirl(A[1], 4) + scatter(R, 6, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${shade(d, -40)}"/>`, 60); break;
      case 'crumbs':
        s += scatter(R, 9, (x, y, i) => `<path d="M${x - 8} ${y}l7-7 9 3 3 9-8 6z" fill="${A[i % 2]}"/>`); break;
      case 'glaze':
        s += `<path d="${blob(100, 94, 62, 10, .12, R)}" fill="${A[0]}"/>` + `<path d="M60 84q20-14 38 0t42-6" stroke="${A[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>` + scatter(R, 8, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="${A[1]}"/>`, 46); break;
      case 'sprinkles':
        s += `<path d="${blob(100, 94, 66, 10, .14, R)}" fill="#FFE9EF"/>` + scatter(R, 18, (x, y, i) => `<rect x="${(x - 7).toFixed(1)}" y="${(y - 2.2).toFixed(1)}" width="14" height="4.4" rx="2.2" transform="rotate(${(R() * 180) | 0} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${A[i % A.length]}"/>`, 50); break;
      case 'pistachio':
        s += swirl(A[2], 13) + scatter(R, 9, (x, y, i) => `<rect x="${(x - 5).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="10" height="8" rx="3" transform="rotate(${(R() * 180) | 0} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${A[i % 2]}"/>`, 56); break;
      case 'strawberry':
        s += `<path d="${blob(100, 94, 64, 10, .12, R)}" fill="#FFE3E9"/>` + scatter(R, 6, (x, y) => `<path d="M${x} ${y + 9}c-12-7-11-18-1-18 4 0 1 3 1 3s-3-3 1-3c10 0 11 11-1 18z" fill="${A[0]}"/>`, 48) + scatter(R, 7, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${A[1]}"/>`, 56); break;
      case 'nuts':
        s += scatter(R, 8, (x, y, i) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="6.5" transform="rotate(${(R() * 180) | 0} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${A[1 + (i % 2)]}"/>`) + scatter(R, 5, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${A[0]}"/>`, 56); break;
      case 'caramel':
        s += `<path d="M52 78q22 14 44-2t48 4M54 108q24 14 44-2t46 4" stroke="${A[0]}" stroke-width="9" fill="none" stroke-linecap="round"/>` + scatter(R, 8, (x, y) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="4" height="4" rx="1" fill="#fff"/>`); break;
      case 'smores':
        s += scatter(R, 3, (x, y) => `<path d="M${x - 11} ${y - 9}h22v18h-22z" fill="${A[2]}" transform="rotate(${(R() * 40 - 20) | 0} ${x} ${y})"/>`, 38) + scatter(R, 4, (x, y) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="10" fill="${A[0]}"/><path d="M${x - 11} ${y - 4}q11-9 22 0" stroke="${A[1]}" stroke-width="4" fill="none" stroke-linecap="round"/>`, 40); break;
      case 'swirl':
        s += swirl(A[0], 14) + swirl(A[1], 4); break;
      default: break;
    }
    return (innerCache[c.id] = s);
  }
  const cookieSVG = (c) => `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(c.name)}" xmlns="http://www.w3.org/2000/svg">${cookieInner(c)}</svg>`;

  /* Íconos de los pasos del proceso */
  const IC = (body) => `<svg viewBox="0 0 64 64" fill="none" stroke="#6F403B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    scale: IC('<rect x="8" y="26" width="48" height="26" rx="8" fill="#fff"/><path d="M18 26a14 14 0 0 1 28 0" fill="#FDD3DB"/><path class="nd" d="M32 26l5-8"/><circle class="dotp" cx="32" cy="40" r="3" fill="#F297AC"/>'),
    whisk: IC('<path d="M32 6v18"/><path d="M32 24c-14 4-14 30 0 34 14-4 14-30 0-34z" fill="#fff"/><path d="M32 24c-6 8-6 24 0 34M32 24c6 8 6 24 0 34" stroke="#F297AC"/>'),
    bowl: IC('<path d="M8 28h48c0 16-10 26-24 26S8 44 8 28z" fill="#CDBBF3"/><path d="M14 28c2-8 8-12 18-12s16 4 18 12" fill="#FDEDE4"/><path class="spoon" d="M46 12l10-6"/>'),
    snow: IC('<path d="M32 6v52M9.5 19l45 26M9.5 45l45-26" stroke="#7B5FC6"/><path d="M26 10l6 5 6-5M26 54l6-5 6 5" stroke="#7B5FC6"/>'),
    scoop: IC('<path d="M14 30a18 18 0 0 1 36 0z" fill="#E7B07A"/><path d="M14 30h36l-4 6H18z" fill="#fff"/><path d="M32 36v20"/><circle cx="24" cy="22" r="2.5" fill="#5A2E22"/><circle cx="37" cy="19" r="2.5" fill="#5A2E22"/>'),
    oven: IC('<rect x="8" y="10" width="48" height="46" rx="8" fill="#fff"/><rect class="win" x="15" y="26" width="34" height="22" rx="5" fill="#FBBFCB"/><circle class="knob k1" cx="18" cy="18" r="2.5" fill="#F297AC"/><circle class="knob k2" cx="28" cy="18" r="2.5" fill="#F297AC"/><path class="heat" d="M22 36c4-5 8 5 12 0s6-2 8 0" stroke="#fff"/>'),
    rack: IC('<rect x="8" y="22" width="48" height="26" rx="4" fill="#fff"/><path d="M8 30h48M8 40h48M20 22v26M32 22v26M44 22v26"/><circle class="ck1" cx="22" cy="17" r="7" fill="#E7B07A"/><circle class="ck2" cx="40" cy="17" r="7" fill="#EBD2B0"/>'),
    box: IC('<path d="M8 24h48l-4 28H12z" fill="#F9B9C7"/><rect class="lid" x="6" y="14" width="52" height="12" rx="5" fill="#fff"/><path d="M32 14v38" stroke="#CDBBF3"/><path class="heart" d="M32 40c-6-4-8-8-5-10 2-1 4 0 5 2 1-2 3-3 5-2 3 2 1 6-5 10z" fill="#6F403B" stroke="none"/>'),
    truck: IC('<rect x="4" y="16" width="34" height="26" rx="5" fill="#fff"/><path d="M38 24h12l8 10v8H38z" fill="#BDE8D3"/><circle cx="16" cy="46" r="6" fill="#F297AC"/><circle cx="48" cy="46" r="6" fill="#F297AC"/><path d="M12 28h16" stroke="#F297AC"/><path class="spd" d="M0 24h-6M2 32h-8" stroke="#CDBBF3"/>')
  };

  /* Imágenes de relleno de las figuras grandes */
  function figureArt(kind) {
    const by = (id) => ALL_COOKIES().find((c) => c.id === id);
    const g = (id, x, y, sc, rot) => `<g transform="translate(${x} ${y}) scale(${sc}) rotate(${rot || 0} 100 100)">${cookieInner(by(id))}</g>`;
    const cls = ' class="full"';
    switch (kind) {
      case 'hero':
        return `<svg${cls} viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${g('red-velvet', 40, 90, 1.45, -12)}${g('pistache-dream', 170, 10, 0.95, 14)}${g('birthday-cake', 195, 195, 0.9, 6)}</svg>`;
      case 'story':
        return `<svg${cls} viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${g('choco-chips', 50, 50, 1.5, -8)}${g('lemon-cookie', 205, 205, 0.95, 12)}</svg>`;
      case 'anat':
        return `<svg${cls} viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${g('dulce-de-leche', 40, 30, 1.6, -10)}<path d="M160 330c40-30 90-30 130 0" stroke="#F297AC" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
      case 'pack':
        return `<svg${cls} viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect x="70" y="170" width="260" height="170" rx="22" fill="#F9B9C7"/><rect x="56" y="130" width="288" height="62" rx="20" fill="#FDEDE4" stroke="#6F403B" stroke-width="5"/><path d="M200 130v210" stroke="#CDBBF3" stroke-width="16"/><rect x="146" y="218" width="108" height="64" rx="14" fill="#fff" stroke="#6F403B" stroke-width="4"/><path d="M200 268c-18-12-24-22-15-28 6-3 11 0 15 6 4-6 9-9 15-6 9 6 3 16-15 28z" fill="#6F403B"/></svg>`;
      case 'shop':
        return `<svg${cls} viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" style="width:70%">${['oven', 'whisk', 'scale'].map((k, n) => `<g transform="translate(${[10, 150, 270][n]} 40) scale(2.1)" fill="none" stroke="#6F403B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[k].replace(/<\/?svg[^>]*>/g, '')}</g>`).join('')}</svg>`;
      default: return '';
    }
  }

  /* ---------- Rutas de imágenes (fotos de IA) ---------- */
  const imgTag = (src, alt) => `<img src="${src}" alt="${esc(alt || '')}" loading="lazy" onerror="this.remove()">`;
  const cookieImg = (c) => `img/cookie-${c.id}.jpg`;

  /* ---------- Sabor de la semana ---------- */
  const now = new Date();
  const weekNo = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / 604800000);
  const WEEK_COOKIE = COOKIES[weekNo % COOKIES.length];
  const CATALOG = COOKIES;
  const byId = (id) => ALL_COOKIES().find((c) => c.id === id);

  function weeklyLeft() {
    const d = new Date(); const end = new Date(d); end.setDate(d.getDate() + ((7 - d.getDay()) % 7)); end.setHours(23, 59, 59, 0);
    const ms = Math.max(0, end - d); const days = Math.floor(ms / 864e5); const hrs = Math.floor((ms % 864e5) / 36e5);
    return days > 0 ? `Destacada hasta el domingo · quedan ${days} d ${hrs} h` : `Último día · quedan ${hrs} h`;
  }

  /* ---------- Nutrición ---------- */
  const VD = { p: 50, f: 78, s: 20, cb: 275, su: 50, fi: 28, na: 2300 };
  function calc(c) {
    const [p, f, s, cb, su, fi, na] = c.n;
    return { p, f, s, cb, su, fi, na, w: c.w, kcal: Math.round((4 * p + 9 * f + 4 * cb) / 5) * 5 };
  }
  const per100 = (v, w) => Math.round((v * 100 / w) * 10) / 10;
  const pct = (v, ref) => Math.round(v * 100 / ref);
  function sealsFor(c) {
    const m = calc(c); const out = [];
    if ((m.kcal * 100) / m.w >= 275) out.push(['EXCESO', 'CALORÍAS']);
    if ((m.su * 4) / m.kcal >= 0.10) out.push(['EXCESO', 'AZÚCARES']);
    if ((m.s * 9) / m.kcal >= 0.10) out.push(['EXCESO', 'GRASAS SATURADAS']);
    return out;
  }
  const ingredientsOf = (c) => BASE_ING_START.concat(c.extra, BASE_ING_END);
  const allergensOf = (c) => BASE_ALLERGENS.concat(c.allergens);
  const isFilled = (c) => c.cat.includes('rellenas');

  function labelHTML(c) {
    const m = calc(c); const w = m.w; const r = (v, u, dec) => (dec ? v.toFixed(dec) : v) + ' ' + u;
    const row = (name, v, u, ref, sub) => `<tr class="${sub ? 'ind' : ''}"><td>${name}</td><td>${r(v, u)}</td><td>${r(per100(v, w), u)}</td><td>${ref ? pct(v, ref) + ' %' : ''}</td></tr>`;
    return `<div class="label">
      <h5>Información nutrimental</h5>
      <div class="port">Tamaño de porción: 1 galleta (${w} g)<br>Porciones por envase: 1</div>
      <table>
        <thead><tr><th></th><th>Por galleta</th><th>Por 100 g</th><th>% VD*</th></tr></thead>
        <tbody>
          <tr><td>Contenido energético</td><td>${m.kcal} kcal</td><td>${Math.round((m.kcal * 100) / w)} kcal</td><td>${pct(m.kcal, 2000)} %</td></tr>
          ${row('Proteínas', m.p, 'g', VD.p)}
          ${row('Grasas totales', m.f, 'g', VD.f)}
          ${row('Grasas saturadas', m.s, 'g', VD.s, true)}
          <tr class="ind"><td>Grasas trans</td><td>0 g</td><td>0 g</td><td></td></tr>
          ${row('Carbohidratos', m.cb, 'g', VD.cb)}
          ${row('Azúcares', m.su, 'g', VD.su, true)}
          ${row('Fibra dietética', m.fi, 'g', VD.fi, true)}
          ${row('Sodio', m.na, 'mg', VD.na)}
        </tbody>
      </table>
      <p class="fine">*Porcentaje de valores diarios con base en una dieta de 2,000 kcal. Valores aproximados.</p>
    </div>`;
  }

  function nutriHTML(c, withTitle) {
    const seals = sealsFor(c);
    const fresh = isFilled(c) ? '48 horas, en refrigeración' : '3 días a temperatura ambiente';
    return `<div class="nutri-stage" style="--cbg:${c.bg}">
      ${labelHTML(c)}
      <div class="nutri-info">
        <div class="nutri-head">
          <div class="art"><div class="ph-art" style="background:none">${cookieSVG(c)}</div>${imgTag(cookieImg(c), c.name)}</div>
          <div>
            ${withTitle ? `<h2>${esc(c.name)}</h2>` : `<h3>${esc(c.name)}</h3>`}
            <p>${esc(c.desc)}</p>
            <p><b class="price">${money(c.price)}</b> · ${c.w} g netos</p>
          </div>
        </div>
        <div><h4>Ingredientes</h4><p>${ingredientsOf(c).join(', ')}.</p></div>
        <div><h4>Alérgenos</h4><div class="tags">${allergensOf(c).map((a) => `<span class="warn">Contiene ${esc(a.toLowerCase())}</span>`).join('')}<span>Puede contener trazas de frutos secos</span></div></div>
        ${seals.length ? `<div><h4>Sellos de advertencia</h4><div class="seals">${seals.map((s) => `<div class="seal"><span><b>${s[0]}</b>${s[1]}</span></div>`).join('')}</div></div>` : ''}
        <div><h4>Contenido neto y conservación</h4><p>1 pieza de ${c.w} g. Consumo preferente: ${fresh}. Guárdala en un recipiente cerrado, lejos del sol y de la humedad.</p></div>
        <button class="btn btn-primary" data-add="${c.id}" style="justify-self:start">Agregar al carrito · ${money(c.price)}</button>
      </div>
    </div>`;
  }

  /* ---------- Carrito ---------- */
  const KEY = 'cd-cart-v2';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* sin almacenamiento */ } };
  const ship = { zone: 'local' };
  try { const z = localStorage.getItem('cd-zone'); if (z && ZONES.some((x) => x.id === z)) ship.zone = z; } catch (e) { /* sin almacenamiento */ }
  let promoOn = false;

  function totals() {
    const sub = cart.reduce((a, l) => a + l.price * l.qty, 0);
    const disc = promoOn ? Math.round((sub * PROMO.pct) / 100) : 0;
    const z = ZONES.find((x) => x.id === ship.zone);
    let sh = z.cost;
    if (z.free && sub - disc >= z.free) sh = 0;
    if (!cart.length) sh = 0;
    return { sub, disc, sh, tot: sub - disc + sh, z };
  }
  const cartCount = () => cart.reduce((a, l) => a + (l.type === 'box' ? 1 : 1) * l.qty, 0);

  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').appendChild(t);
    setTimeout(() => t.remove(), 3300);
  }
  function burst(el) {
    if (reduceMotion || !el) return;
    const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ['#F297AC', '#CDBBF3', '#BDE8D3', '#FFE6A0', '#6F403B'];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('i'); s.className = 'sprinkle'; s.style.background = cols[i % cols.length];
      s.style.left = cx + 'px'; s.style.top = cy + 'px'; document.body.appendChild(s);
      const a = (i / 16) * Math.PI * 2 + Math.random() * 0.4; const dist = 50 + Math.random() * 60;
      const rot = Math.random() * 360;
      s.animate([{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * dist - 3}px,${Math.sin(a) * dist + 30}px) rotate(${rot}deg)`, opacity: 0 }], { duration: 750 + Math.random() * 250, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => s.remove();
    }
  }
  function bump() { const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }

  function addCookie(id, qty, srcEl) {
    const c = byId(id); if (!c) return; qty = qty || 1;
    const key = 'c:' + id; const ex = cart.find((l) => l.key === key);
    if (ex) ex.qty += qty; else cart.push({ key, type: 'cookie', id, name: c.name, price: c.price, qty });
    afterAdd(srcEl, `${c.name} al carrito`);
  }
  function addBox(size, items, note, srcEl) {
    const b = BOXES.find((x) => x.size === size);
    cart.push({ key: 'b:' + Date.now(), type: 'box', size, name: b.name, price: b.price, qty: 1, items, note });
    afterAdd(srcEl, `${b.name} al carrito`);
  }
  function afterAdd(el, msg) { save(); renderCart(); burst(el); bump(); toast(msg); }

  function renderCart() {
    $('#cartCount').textContent = cartCount();
    const body = $('#cartBody'); const foot = $('#cartFoot');
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><svg viewBox="0 0 200 200" aria-hidden="true">${cookieInner(COOKIES[0])}</svg><h3>Tu carrito está vacío</h3><p>Agrega galletas del menú o arma una caja a tu gusto.</p><a class="btn btn-primary" href="index.html#menu" data-close-drawer>Ver el menú</a></div>`;
      foot.innerHTML = ''; foot.hidden = true; return;
    }
    foot.hidden = false;
    body.innerHTML = cart.map((l) => {
      let art, sub = '';
      if (l.type === 'cookie') { const c = byId(l.id); art = `<div class="art" style="--cbg:${c.bg}">${cookieSVG(c)}${imgTag(cookieImg(c), '')}</div>`; sub = `${money(l.price)} c/u`; }
      else {
        const first = byId(l.items[0].id); art = `<div class="art" style="--cbg:${BOXES.find((b) => b.size === l.size).color}">${cookieSVG(first)}</div>`;
        sub = l.items.map((i) => `${i.qty}× ${byId(i.id).name}`).join(', ') + (l.note ? `. Tarjeta: “${l.note}”` : '');
      }
      return `<div class="line" data-key="${l.key}">${art}<div><h4>${esc(l.name)}</h4><small>${esc(sub)}</small><div class="stepper" style="margin-top:6px"><button data-q="-1" aria-label="Quitar uno">−</button><output>${l.qty}</output><button data-q="1" aria-label="Agregar uno">+</button></div></div><div class="amt">${money(l.price * l.qty)}<br><button class="rm" data-rm>Quitar</button></div></div>`;
    }).join('');
    const t = totals();
    foot.innerHTML = `
      <div class="ship-pick"><label class="field" style="margin:0"><span>Entrega</span>
        <select id="shipSel">${ZONES.map((z) => `<option value="${z.id}" ${z.id === ship.zone ? 'selected' : ''}>${esc(z.label)} · ${z.cost ? money(z.cost) : 'Gratis'}</option>`).join('')}</select></label></div>
      <div class="promo-row"><input id="promoIn" placeholder="Código de descuento" value="${promoOn ? PROMO.code : ''}" aria-label="Código de descuento" autocomplete="off"><button id="promoBtn">Aplicar</button></div>
      ${promoOn ? `<p class="promo-ok">${PROMO.label}</p>` : '<p class="small" style="margin:-6px 0 10px">Prueba con <b>DULCE10</b>.</p>'}
      <div class="sum">
        <div><span>Subtotal</span><span>${money(t.sub)}</span></div>
        ${t.disc ? `<div class="disc"><span>Descuento</span><span>−${money(t.disc)}</span></div>` : ''}
        <div><span>Envío (${esc(t.z.time)})</span><span>${t.sh ? money(t.sh) : 'Gratis'}</span></div>
        <div class="tot"><span>Total</span><span>${money(t.tot)} MXN</span></div>
      </div>
      <button class="btn btn-primary btn-block" id="goCheckout">Finalizar pedido</button>`;
  }

  /* Drawer */
  let lastFocus = null;
  function openDrawer() { lastFocus = document.activeElement; $('#drawer').classList.add('on'); $('#overlay').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('#drawerClose').focus(); }
  function closeDrawer() { $('#drawer').classList.remove('on'); $('#overlay').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }

  /* ---------- Catálogo ---------- */
  function cardHTML(c) {
    const m = calc(c);
    return `<article class="cc tilt" data-id="${c.id}" data-cat="${c.cat.join(' ')}" style="--cbg:${c.bg}">
      <div class="cc-media">
        ${c.id === WEEK_COOKIE.id ? '<span class="badge">Esta semana</span>' : ''}
        <div class="ph-art">${cookieSVG(c)}<span class="ph-name">img/cookie-${c.id}.jpg</span></div>
        ${imgTag(cookieImg(c), c.name)}
        <div class="cc-info">
          <h4>Lleva</h4>
          <p>${c.extra.join(', ')}.</p>
          <p><span class="kcal">${m.kcal} kcal</span> · ${c.w} g</p>
          <p class="small">Contiene trigo, leche, huevo, soya${c.allergens.length ? ' y ' + c.allergens.map((a) => a.replace(/Frutos secos \((.*)\)/, '$1').toLowerCase()).join(', ') : ''}.</p>
        </div>
        <button class="cc-plus" aria-expanded="false" aria-label="Ver ingredientes de ${esc(c.name)}">+</button>
      </div>
      <div class="cc-body"><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p></div>
      <div class="cc-foot"><span class="price">${money(c.price)}</span><button class="btn btn-primary cc-add" data-add="${c.id}">Agregar</button></div>
      <button class="btn-link cc-link" data-nutri="${c.id}">Ver ingredientes y nutrición</button>
    </article>`;
  }
  function renderCatalog() {
    $('#catalog').innerHTML = CATALOG.map(cardHTML).join('');
    $('#filters').innerHTML = FILTERS.map((f, i) => `<button class="chip" data-f="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`).join('');
  }

  /* ---------- Cajas y constructor ---------- */
  let bsize = 6; let bitems = {};
  const bcount = () => Object.values(bitems).reduce((a, b) => a + b, 0);
  function renderBoxes() {
    $('#boxes').innerHTML = BOXES.map((b) => {
      const minis = Array.from({ length: b.size }, (_, i) => cookieSVG(CATALOG[(i * 5 + b.size) % CATALOG.length])).join('');
      return `<article class="box-card" style="--c:${b.color}"><span class="num" aria-hidden="true">${b.size}</span><h3>${b.name}</h3><p>${b.desc}</p><div class="box-mini" aria-hidden="true">${minis}</div><div class="row"><span class="price">${money(b.price)} <small>MXN</small></span><button class="btn btn-primary" data-box="${b.size}">Armar esta caja</button></div></article>`;
    }).join('');
  }
  function renderBuilder() {
    const b = BOXES.find((x) => x.size === bsize);
    $('#sizeTabs').innerHTML = BOXES.map((x) => `<button class="size-tab" role="tab" data-size="${x.size}" aria-selected="${x.size === bsize}"><b>${x.size}</b><span>${money(x.price)}</span></button>`).join('');
    const flat = []; Object.entries(bitems).forEach(([id, q]) => { for (let i = 0; i < q; i++) flat.push(id); });
    const vis = $('#boxVis'); vis.style.setProperty('--cols', bsize === 12 ? 4 : 3); vis.style.setProperty('--boxc', b.color);
    vis.innerHTML = Array.from({ length: bsize }, (_, i) => flat[i] ? `<div class="slot"><div style="display:contents">${cookieSVG(byId(flat[i]))}</div><button data-rmslot="${flat[i]}" aria-label="Quitar ${esc(byId(flat[i]).name)}"></button></div>` : '<div class="slot"></div>').join('');
    const n = flat.length; $('#boxCount').textContent = `${n} de ${bsize}`;
    const indiv = flat.reduce((a, id) => a + byId(id).price, 0);
    $('#boxSave').textContent = n === bsize ? (indiv > b.price ? `Ahorras ${money(indiv - b.price)}` : 'Caja completa') : `Faltan ${bsize - n}`;
    $('#boxPrice').textContent = money(b.price); $('#boxAdd').disabled = n !== bsize;
    $('#picker').innerHTML = CATALOG.map((c) => { const q = bitems[c.id] || 0;
      return `<div class="pick"><div class="pick-art" style="--cbg:${c.bg}">${cookieSVG(c)}${imgTag(cookieImg(c), '')}</div><div><h4>${esc(c.name)}</h4><small>${c.id === WEEK_COOKIE.id ? 'Esta semana · ' : ''}${money(c.price)}</small></div><div class="stepper"><button data-pm="-1" data-id="${c.id}" aria-label="Quitar ${esc(c.name)}" ${q ? '' : 'disabled'}>−</button><output>${q}</output><button data-pm="1" data-id="${c.id}" aria-label="Agregar ${esc(c.name)}" ${n >= bsize ? 'disabled' : ''}>+</button></div></div>`; }).join('');
  }
  function setBoxSize(size) {
    bsize = size; let extra = bcount() - bsize;
    const ids = Object.keys(bitems).reverse();
    for (const id of ids) { while (extra > 0 && bitems[id] > 0) { bitems[id]--; extra--; } if (!bitems[id]) delete bitems[id]; }
    renderBuilder();
  }

  /* ---------- Nosotros ---------- */
  const fill = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  function renderAbout() {
    fill('#timeline', HISTORY.map((h) => `<li class="tl"><span class="yr">${h.y}</span><h4>${esc(h.t)}</h4><p>${esc(h.d)}</p></li>`).join(''));
    fill('#values', VALUES.map((v) => `<button class="val" type="button" aria-expanded="false"><h4>${v.t}</h4><p>${v.d}</p></button>`).join(''));
    fill('#goals', GOALS.map((g) => `<div class="goal"><strong data-count="${g.n}">0</strong><span>${g.l}</span></div>`).join(''));
    fill('#quality', QUALITY.map((q) => `<button class="flip" type="button"><div class="flip-in"><div class="flip-f"><h3>${q.t}</h3><span>Toca para leer más</span></div><div class="flip-b">${q.d}</div></div></button>`).join(''));
    fill('#storageList', STORAGE_TIPS.map((t) => `<li>${t}</li>`).join(''));
  }

  function renderSteps() {
    const cols = ['#FFE6A0', '#F9C4CC', '#E9E0FA', '#CFEBDC'];
    fill('#steps', PROCESS.map((s, i) => `<article class="step" style="--c:${cols[i % 4]}"><span class="n">${i + 1}</span><div class="ico ic-${s.icon}">${ICONS[s.icon]}</div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><div class="chips">${s.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div></article>`).join(''));
  }
  function renderSourcing() {
    const box = $('#sourcing'); if (!box) return;
    box.innerHTML = SOURCING.map((x) => `<details class="src tilt" open><summary><span class="sw" style="--c:${x.color}"></span><span class="src-t"><h3>${esc(x.name)}</h3><span class="from">${esc(x.from)}</span></span><span class="km">${/\d/.test(x.km) ? x.km + ' km' : x.km}</span></summary><p>${esc(x.why)}</p></details>`).join('');
    // en celular cada ingrediente es un desplegable; en pantallas grandes todo queda abierto
    const mq = window.matchMedia('(max-width: 700px)');
    const sync = () => $$('.src', box).forEach((d) => { d.open = !mq.matches; });
    sync(); (mq.addEventListener ? mq.addEventListener('change', sync) : mq.addListener(sync));
    box.addEventListener('click', (e) => { const sm = e.target.closest('summary'); if (sm && !mq.matches) e.preventDefault(); });
  }

  /* ---------- Entregas y mapa ---------- */
  function renderZones() {
    const box = $('#zones'); if (!box) return;
    box.innerHTML = ZONES.map((z) => `<button class="zone" role="radio" data-zone="${z.id}" aria-checked="${z.id === ship.zone}"><h3>${esc(z.label)}</h3><span class="cost">${z.cost ? money(z.cost) : 'Gratis'}</span><p>${esc(z.note)}</p><span class="time">${esc(z.time)}</span></button>`).join('');
  }
  function renderMap() {
    const box = $('#map'); if (!box) return;
    const hub = MAP_NODES[0];
    let s = `<svg viewBox="0 0 640 440" role="img" aria-label="Mapa de entregas desde Querétaro"><rect width="640" height="440" rx="22" fill="#FDEDE4"/>`;
    [{ r: 120, l: '30 min' }, { r: 235, l: '1 h' }].forEach((o) => { s += `<circle class="ring" cx="${hub.x}" cy="${hub.y}" r="${o.r}"/>`; });
    s += `<text x="${hub.x + 84}" y="${hub.y - 90}" font-family="Fredoka" font-size="11" fill="#b98c85">30 min</text><text x="${hub.x + 166}" y="${hub.y - 168}" font-family="Fredoka" font-size="11" fill="#b98c85">1 h</text>`;
    MAP_NODES.slice(1).forEach((n) => { s += `<path class="route" d="M${hub.x} ${hub.y}L${n.x} ${n.y}"/>`; });
    MAP_NODES.forEach((n) => {
      s += `<g class="node ${n.hub ? 'hub' : ''}" data-zone="${n.zone}" data-name="${esc(n.name)}" tabindex="0" role="button" aria-label="${esc(n.name)}">`;
      if (n.hub) s += `<circle class="pulse" cx="${n.x}" cy="${n.y}" r="14"/>`;
      s += `<circle class="dot" cx="${n.x}" cy="${n.y}" r="${n.hub ? 13 : 8}"/>`;
      if (n.hub) s += `<path d="M${n.x} ${n.y + 5}c-9-6-12-11-8-14 3-2 6 0 8 3 2-3 5-5 8-3 4 3 1 8-8 14z" fill="#FDEDE4"/><text x="${n.x}" y="${n.y - 24}" text-anchor="middle">Sucursal Álamos · Querétaro</text>`;
      else s += `<text x="${n.x}" y="${n.y - 14}" text-anchor="middle">${esc(n.name)}</text><text class="t" x="${n.x}" y="${n.y + 24}" text-anchor="middle">${n.t}</text>`;
      s += '</g>';
    });
    box.innerHTML = s + '</svg>';
    markMap();
  }
  function markMap() {
    $$('#map .node').forEach((n) => { const on = n.dataset.zone === ship.zone; n.classList.toggle('on', on); n.classList.toggle('dim', ship.zone !== 'pickup' && !on && !n.classList.contains('hub')); });
  }
  function setZone(id) {
    ship.zone = id; try { localStorage.setItem('cd-zone', id); } catch (e) { /* sin almacenamiento */ }
    renderZones(); markMap(); renderCart();
    const z = ZONES.find((x) => x.id === id); const hint = $('#mapHint');
    if (hint) hint.textContent = id === 'pickup' ? 'Recoges en la Sucursal Álamos, en Querétaro.' : `${z.label}: ${z.cost ? money(z.cost) : 'gratis'} · ${z.time}`;
  }

  function renderFaq() {
    fill('#faq', FAQ.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join(''));
  }

  /* ---------- Cuadro de información sobre imágenes ---------- */
  let pop = null; let popBtn = null;
  function closePop() { if (!pop) return; pop.hidden = true; if (popBtn) popBtn.setAttribute('aria-expanded', 'false'); popBtn = null; }
  function initFigure(fig, spots) {
    // la máscara festoneada va en un contenedor para que los puntos no se recorten
    if (fig.classList.contains('scallop')) {
      const clip = document.createElement('div'); clip.className = 'ph-clip scallop';
      $$(':scope > .ph-art, :scope > img', fig).forEach((n) => clip.appendChild(n)); fig.prepend(clip);
    } else if (fig.classList.contains('rect')) {
      const clip = document.createElement('div'); clip.className = 'ph-clip';
      $$(':scope > .ph-art, :scope > img', fig).forEach((n) => clip.appendChild(n)); fig.prepend(clip);
    }
    spots.forEach((s) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'hs'; b.textContent = '+';
      b.style.left = s.x + '%'; b.style.top = s.y + '%'; b.setAttribute('aria-label', s.t); b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        if (popBtn === b) { closePop(); return; }
        closePop(); popBtn = b; b.setAttribute('aria-expanded', 'true');
        $('#popT').textContent = s.t; $('#popD').textContent = s.d; fig.appendChild(pop); pop.hidden = false;
        const fr = fig.getBoundingClientRect(); const px = (s.x / 100) * fr.width; const py = (s.y / 100) * fr.height;
        const pw = Math.min(300, fr.width - 24); pop.style.width = pw + 'px'; const ph = pop.offsetHeight;
        let left = px + 30; if (left + pw > fr.width - 12) left = px - 30 - pw;
        pop.style.left = clamp(left, 12, fr.width - pw - 12) + 'px'; pop.style.top = clamp(py - ph / 2, 12, Math.max(12, fr.height - ph - 12)) + 'px';
      });
      fig.appendChild(b);
    });
  }

  /* ---------- Diálogos ---------- */
  function openNutri(id) { const c = byId(id); $('#dlgNutriBody').innerHTML = nutriHTML(c, true); $('#dlgNutri').showModal(); }
  function openLegal(k) { const l = LEGAL[k]; $('#dlgLegalBody').innerHTML = `<h2>${l.t}</h2>${l.p.map((p) => p.startsWith('## ') ? `<h3 class="legal-h">${esc(p.slice(3))}</h3>` : `<p>${esc(p)}</p>`).join('')}`; $('#dlgLegal').showModal(); }

  /* ---------- Checkout simulado ---------- */
  const form = { name: '', phone: '', email: '', mode: 'delivery', street: '', colony: '', zip: '', ref: '', date: '', slot: SLOTS[0], pay: 'credito', card: '', cname: '', exp: '', cvv: '' };
  let ckStep = 1; let ckTimer = null; let lastOrder = null;

  function dateOptions() {
    const z = ship.zone; const d = new Date(); const h = d.getHours();
    let off = z === 'local' ? (h < 14 ? 0 : 1) : z === 'pickup' ? (h < 17 ? 0 : 1) : z === 'municipios' ? (h < 12 ? 0 : 1) : 1;
    const out = []; const cur = new Date(d); cur.setDate(cur.getDate() + off);
    while (out.length < 5) { if (cur.getDay() !== 0) out.push(new Date(cur)); cur.setDate(cur.getDate() + 1); }
    return out.map((x) => ({ v: x.toISOString().slice(0, 10), l: x.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }) }));
  }
  function summaryHTML(o) {
    const t = o ? o.t : totals(); const items = o ? o.cart : cart;
    return `<div class="ck-box ck-sum"><h3>Tu pedido</h3>${items.map((l) => `<div class="line"><div><h4>${l.qty}× ${esc(l.name)}</h4><small>${l.type === 'box' ? esc(l.items.map((i) => `${i.qty}× ${byId(i.id).name}`).join(', ')) : ''}</small></div><div class="amt">${money(l.price * l.qty)}</div></div>`).join('')}
      <div class="sum" style="margin-top:12px"><div><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.disc ? `<div class="disc"><span>Descuento</span><span>−${money(t.disc)}</span></div>` : ''}<div><span>Envío</span><span>${t.sh ? money(t.sh) : 'Gratis'}</span></div><div class="tot"><span>Total</span><span>${money(t.tot)} MXN</span></div></div></div>`;
  }
  const stepsBar = (n) => `<div class="steps-ck">${['Entrega', 'Pago', 'Confirmación'].map((s, i) => `<span class="ck-step ${i + 1 === n ? 'on' : i + 1 < n ? 'done' : ''}">${s}</span>`).join('')}</div>`;

  function renderCheckout() {
    const body = $('#checkoutBody'); clearInterval(ckTimer);
    if (ckStep === 1) {
      const delivery = form.mode === 'delivery'; const opts = dateOptions();
      if (!opts.find((o) => o.v === form.date)) form.date = opts[0].v;
      const zonesDel = ZONES.filter((z) => z.id !== 'pickup');
      body.innerHTML = `${stepsBar(1)}<h2>Entrega</h2><div class="ck-grid"><div>
        <div class="ck-box"><h3>Tus datos</h3>
          <label class="field"><span>Nombre</span><input id="f-name" value="${esc(form.name)}" autocomplete="off"><span class="msg"></span></label>
          <div class="row2"><label class="field"><span>Teléfono</span><input id="f-phone" inputmode="tel" value="${esc(form.phone)}" autocomplete="off"><span class="msg"></span></label>
          <label class="field"><span>Correo</span><input id="f-email" type="email" value="${esc(form.email)}" autocomplete="off"><span class="msg"></span></label></div>
        </div>
        <div class="ck-box" style="margin-top:16px"><h3>¿Cómo la recibes?</h3>
          <div class="seg" role="radiogroup"><button type="button" role="radio" data-mode="delivery" aria-checked="${delivery}">A domicilio</button><button type="button" role="radio" data-mode="pickup" aria-checked="${!delivery}">Recojo en sucursal</button></div>
          ${delivery ? `<label class="field"><span>Zona</span><select id="f-zone">${zonesDel.map((z) => `<option value="${z.id}" ${z.id === ship.zone ? 'selected' : ''}>${esc(z.label)} · ${money(z.cost)} · ${esc(z.time)}</option>`).join('')}</select></label>
            <label class="field"><span>Calle y número</span><input id="f-street" value="${esc(form.street)}" autocomplete="off"><span class="msg"></span></label>
            <div class="row2"><label class="field"><span>Colonia</span><input id="f-colony" value="${esc(form.colony)}" autocomplete="off"><span class="msg"></span></label><label class="field"><span>Código postal</span><input id="f-zip" inputmode="numeric" maxlength="5" value="${esc(form.zip)}" autocomplete="off"><span class="msg"></span></label></div>
            <label class="field"><span>Referencias (opcional)</span><input id="f-ref" value="${esc(form.ref)}" autocomplete="off"></label>`
          : `<div class="notice"><b>Sucursal Álamos</b><br>Álamos 3ra Sección, Querétaro, Qro. Lunes a sábado, 10:00 a 19:00.</div>`}
          <div class="row2"><label class="field"><span>${delivery ? 'Fecha de entrega' : 'Fecha de recolección'}</span><select id="f-date">${opts.map((o) => `<option value="${o.v}" ${o.v === form.date ? 'selected' : ''}>${o.l}</option>`).join('')}</select></label>
          <label class="field"><span>Horario</span><select id="f-slot">${SLOTS.map((s) => `<option ${s === form.slot ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
        </div>
        <div class="ck-actions"><button class="btn-link" data-close>Volver al carrito</button><button class="btn btn-primary" id="ckNext">Continuar al pago</button></div>
      </div>${summaryHTML()}</div>`;
    } else if (ckStep === 2) {
      const t = totals();
      const tabs = [['credito', 'Tarjeta de crédito'], ['debito', 'Tarjeta de débito'], ['transfer', 'Transferencia'], ['wallet', 'Billetera digital']];
      const isCard = form.pay === 'credito' || form.pay === 'debito';
      body.innerHTML = `${stepsBar(2)}<h2>Pago</h2><div class="ck-grid"><div class="ck-box">
        <div class="notice"><b>Proyecto académico.</b> No se procesa ningún pago. No escribas datos reales de tarjetas.</div>
        <div class="pay-tabs" role="tablist">${tabs.map((p) => `<button class="chip" role="tab" data-pay="${p[0]}" aria-selected="${form.pay === p[0]}">${p[1]}</button>`).join('')}</div>
        ${isCard ? `<div class="fake-card"><div class="row"><span>${form.pay === 'credito' ? 'Crédito' : 'Débito'}</span><span>Cookie Dreams</span></div><div class="num" id="cv-num">${esc(form.card || '•••• •••• •••• ••••')}</div><div class="row"><span id="cv-name">${esc(form.cname || 'NOMBRE APELLIDO')}</span><span id="cv-exp">${esc(form.exp || 'MM/AA')}</span></div></div>
          <label class="field"><span>Número de tarjeta</span><input id="p-card" inputmode="numeric" maxlength="19" value="${esc(form.card)}" autocomplete="off" placeholder="0000 0000 0000 0000"><span class="msg"></span></label>
          <label class="field"><span>Nombre en la tarjeta</span><input id="p-name" value="${esc(form.cname)}" autocomplete="off"><span class="msg"></span></label>
          <div class="row2"><label class="field"><span>Vencimiento</span><input id="p-exp" inputmode="numeric" maxlength="5" placeholder="MM/AA" value="${esc(form.exp)}" autocomplete="off"><span class="msg"></span></label><label class="field"><span>CVV</span><input id="p-cvv" inputmode="numeric" maxlength="3" value="${esc(form.cvv)}" autocomplete="off"><span class="msg"></span></label></div>
          <button class="btn-link" id="fillTest" type="button">Rellenar con datos de prueba</button>`
        : form.pay === 'transfer' ? `<div class="bank"><p><b>Banco:</b> Banco Ejemplo</p><p><b>CLABE:</b> 000 000 0000000000 0</p><p><b>Beneficiario:</b> Cookie Dreams</p><p><b>Importe:</b> ${money(t.tot)} MXN</p></div><p class="small">Usa tu número de pedido como concepto. Preparamos tu pedido al confirmar el pago.</p>`
        : `<div class="bank"><p><b>Billetera digital</b></p><p>Al continuar, te llevamos a tu billetera digital para autorizar el pago de <b>${money(t.tot)} MXN</b>.</p></div>`}
        <div class="ck-actions"><button class="btn-link" id="ckBack">Atrás</button><button class="btn btn-primary" id="ckPay">Pagar ${money(t.tot)}</button></div>
      </div>${summaryHTML()}</div>`;
    } else {
      const o = lastOrder; const del = o.mode === 'delivery';
      const stages = [['Pedido recibido', 'Ya lo tenemos y empezamos a prepararlo.'], ['Horneando', 'Tus galletas están en el horno.'], ['Empacando', 'Papel, caja y etiqueta con tu lote.'], [del ? 'En camino' : 'Listo para recoger', del ? 'Va hacia tu dirección.' : 'Te esperamos en la sucursal.'], [del ? 'Entregado' : 'Recogido', '¡Que las disfrutes!']];
      body.innerHTML = `${stepsBar(3)}<div class="done-head"><div class="check"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#6F403B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2>¡Pedido confirmado!</h2><span class="order-no">${o.no}</span><p style="margin-top:10px">${del ? 'Entrega' : 'Recolección'}: ${esc(o.dateL)}, de ${esc(o.slot)}.</p></div>
        <div class="ck-grid"><div class="ck-box"><h3>Seguimiento del pedido</h3><div class="track" id="track">${stages.map((s, i) => `<div class="trk" data-i="${i}"><div class="dot">${i + 1}</div><div><h4>${s[0]}</h4><p>${s[1]}</p></div></div>`).join('')}</div><p class="small">Simulación: el seguimiento avanza solo.</p></div>
        <div>${summaryHTML(o)}<div class="ck-actions" style="margin-top:16px"><button class="btn btn-primary" id="ckFinish">Seguir pidiendo</button></div></div></div>`;
      let k = 0; const paint = () => { $$('#track .trk').forEach((el, i) => { el.classList.toggle('done', i < k); el.classList.toggle('now', i === k && k < stages.length - 1); if (k >= stages.length - 1 && i === stages.length - 1) el.classList.add('done'); }); };
      paint(); ckTimer = setInterval(() => { if (k < stages.length - 1) { k++; paint(); } else clearInterval(ckTimer); }, reduceMotion ? 800 : 2600);
    }
  }
  const setErr = (el, msg) => { el.classList.toggle('err', !!msg); const m = el.parentElement.querySelector('.msg'); if (m) m.textContent = msg || ''; return !msg; };
  function readStep1() {
    form.name = $('#f-name').value.trim(); form.phone = $('#f-phone').value.trim(); form.email = $('#f-email').value.trim();
    form.date = $('#f-date').value; form.slot = $('#f-slot').value;
    if (form.mode === 'delivery') { form.street = $('#f-street').value.trim(); form.colony = $('#f-colony').value.trim(); form.zip = $('#f-zip').value.trim(); form.ref = $('#f-ref').value.trim(); }
  }
  function validStep1() {
    readStep1(); let ok = true;
    ok = setErr($('#f-name'), form.name ? '' : 'Escribe tu nombre.') && ok;
    ok = setErr($('#f-phone'), form.phone.replace(/\D/g, '').length >= 10 ? '' : 'Escribe un teléfono de 10 dígitos.') && ok;
    ok = setErr($('#f-email'), /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Escribe un correo válido.') && ok;
    if (form.mode === 'delivery') {
      ok = setErr($('#f-street'), form.street ? '' : 'Escribe calle y número.') && ok;
      ok = setErr($('#f-colony'), form.colony ? '' : 'Escribe la colonia.') && ok;
      ok = setErr($('#f-zip'), /^\d{5}$/.test(form.zip) ? '' : 'Son 5 dígitos.') && ok;
    }
    return ok;
  }
  function validStep2() {
    if (form.pay !== 'credito' && form.pay !== 'debito') return true;
    form.card = $('#p-card').value; form.cname = $('#p-name').value.trim(); form.exp = $('#p-exp').value; form.cvv = $('#p-cvv').value;
    let ok = true;
    ok = setErr($('#p-card'), form.card.replace(/\D/g, '').length === 16 ? '' : 'Son 16 dígitos.') && ok;
    ok = setErr($('#p-name'), form.cname ? '' : 'Escribe el nombre.') && ok;
    ok = setErr($('#p-exp'), /^\d{2}\/\d{2}$/.test(form.exp) ? '' : 'Usa el formato MM/AA.') && ok;
    ok = setErr($('#p-cvv'), /^\d{3}$/.test(form.cvv) ? '' : 'Son 3 dígitos.') && ok;
    return ok;
  }
  function openCheckout() {
    if (!cart.length) { toast('Tu carrito está vacío'); return; }
    closeDrawer(); ckStep = 1; form.mode = ship.zone === 'pickup' ? 'pickup' : 'delivery';
    if (form.mode === 'delivery' && ship.zone === 'pickup') ship.zone = 'local';
    renderCheckout(); $('#dlgCheckout').showModal();
  }
  function finishOrder() {
    const t = totals(); const opts = dateOptions(); const dl = (opts.find((o) => o.v === form.date) || opts[0]).l;
    lastOrder = { no: 'CD-' + String(Math.floor(10000 + Math.random() * 89999)), mode: form.mode, dateL: dl, slot: form.slot, total: t.tot, t, cart: JSON.parse(JSON.stringify(cart)) };
    cart = []; promoOn = false; save(); renderCart();
    // los datos de la tarjeta nunca se guardan
    form.card = ''; form.cname = ''; form.exp = ''; form.cvv = '';
    ckStep = 3; renderCheckout();
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const add = t.closest('[data-add]'); if (add) { addCookie(add.dataset.add, 1, add); return; }
    const nut = t.closest('[data-nutri]'); if (nut) { openNutri(nut.dataset.nutri); return; }
    const plus = t.closest('.cc-plus'); if (plus) { const card = plus.closest('.cc'); const open = card.classList.toggle('open'); plus.setAttribute('aria-expanded', open); return; }
    const flt = t.closest('[data-f]'); if (flt) {
      $$('#filters .chip').forEach((c) => c.setAttribute('aria-pressed', c === flt));
      $$('#catalog .cc').forEach((c) => c.classList.toggle('hide', flt.dataset.f !== 'todas' && !c.dataset.cat.split(' ').includes(flt.dataset.f))); return; }
    const bx = t.closest('[data-box]'); if (bx) { setBoxSize(+bx.dataset.box); $('#personaliza').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
    const sz = t.closest('[data-size]'); if (sz) { setBoxSize(+sz.dataset.size); return; }
    const pm = t.closest('[data-pm]'); if (pm) { const id = pm.dataset.id; const d = +pm.dataset.pm;
      if (d > 0 && bcount() >= bsize) return; bitems[id] = Math.max(0, (bitems[id] || 0) + d); if (!bitems[id]) delete bitems[id]; renderBuilder(); return; }
    const rs = t.closest('[data-rmslot]'); if (rs) { const id = rs.dataset.rmslot; bitems[id]--; if (!bitems[id]) delete bitems[id]; renderBuilder(); return; }
    const npk = t.closest('[data-npick]'); if (npk) { renderNutriSection(npk.dataset.npick); return; }
    const zn = t.closest('.zone'); if (zn) { setZone(zn.dataset.zone); return; }
    const node = t.closest('#map .node'); if (node) { const z = node.dataset.zone; setZone(z); const zz = ZONES.find((x) => x.id === z); $('#mapHint').textContent = `${node.dataset.name}: ${zz.label} · ${money(zz.cost)} · ${zz.time}`; return; }
    const val = t.closest('.val'); if (val) { const o = val.classList.toggle('open'); val.setAttribute('aria-expanded', o); return; }
    const fl = t.closest('.flip'); if (fl) { fl.classList.toggle('open'); return; }
    const lg = t.closest('[data-legal]'); if (lg) { openLegal(lg.dataset.legal); return; }
    if (t.closest('[data-close]')) { const d = t.closest('dialog'); if (d) d.close(); return; }
    if (t.closest('[data-close-drawer]')) { closeDrawer(); return; }
    if (t.closest('.pop-x')) { closePop(); return; }
    if (t.matches('dialog.dlg')) { t.close(); return; }
    // carrito
    if (t.closest('#cartBtn')) { openDrawer(); return; }
    if (t.closest('#drawerClose') || t.id === 'overlay') { closeDrawer(); return; }
    const ln = t.closest('.line[data-key]');
    if (ln && t.closest('[data-q]')) { const l = cart.find((x) => x.key === ln.dataset.key); l.qty += +t.closest('[data-q]').dataset.q; if (l.qty <= 0) cart = cart.filter((x) => x !== l); save(); renderCart(); return; }
    if (ln && t.closest('[data-rm]')) { cart = cart.filter((x) => x.key !== ln.dataset.key); save(); renderCart(); return; }
    if (t.id === 'promoBtn') { const v = $('#promoIn').value.trim().toUpperCase(); if (v === PROMO.code) { promoOn = true; toast('Código aplicado'); } else { promoOn = false; toast(v ? 'Ese código no existe' : 'Escribe un código'); } renderCart(); return; }
    if (t.id === 'goCheckout') { openCheckout(); return; }
    // checkout
    const mode = t.closest('[data-mode]'); if (mode) { readStep1(); form.mode = mode.dataset.mode; ship.zone = form.mode === 'pickup' ? 'pickup' : (ship.zone === 'pickup' ? 'local' : ship.zone); renderCheckout(); renderZones(); markMap(); renderCart(); return; }
    const pay = t.closest('[data-pay]'); if (pay) { if ($('#p-card')) { form.card = $('#p-card').value; form.cname = $('#p-name').value; form.exp = $('#p-exp').value; } form.pay = pay.dataset.pay; renderCheckout(); return; }
    if (t.id === 'ckNext') { if (validStep1()) { ckStep = 2; renderCheckout(); } return; }
    if (t.id === 'ckBack') { ckStep = 1; renderCheckout(); return; }
    if (t.id === 'fillTest') { form.card = '4000 0000 0000 0000'; form.cname = 'ANA PRUEBA'; form.exp = '12/30'; form.cvv = '123'; renderCheckout(); return; }
    if (t.id === 'ckPay') { if (!validStep2()) return; t.disabled = true; t.textContent = 'Procesando…'; setTimeout(finishOrder, reduceMotion ? 100 : 1400); return; }
    if (t.id === 'ckFinish') { $('#dlgCheckout').close(); toast('¡Gracias por tu pedido!'); return; }
    // clic fuera de cuadros informativos
    if (!t.closest('.pop') && !t.closest('.hs')) closePop();
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'shipSel') setZone(e.target.value);
    if (e.target.id === 'f-zone') { readStep1(); setZone(e.target.value); renderCheckout(); }
    if (e.target.id === 'f-date' || e.target.id === 'f-slot') readStep1();
  });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'p-card') { t.value = t.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); $('#cv-num').textContent = t.value || '•••• •••• •••• ••••'; }
    if (t.id === 'p-name') $('#cv-name').textContent = t.value.toUpperCase() || 'NOMBRE APELLIDO';
    if (t.id === 'p-exp') { let v = t.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); t.value = v; $('#cv-exp').textContent = v || 'MM/AA'; }
    if (t.id === 'p-cvv' || t.id === 'f-zip') t.value = t.value.replace(/\D/g, '');
    if (t.classList.contains('err')) setErr(t, '');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closePop(); if ($('#drawer').classList.contains('on')) closeDrawer(); if ($('#nav').classList.contains('open')) toggleNav(false); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('#map .node')) { e.preventDefault(); e.target.closest('#map .node').dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });

  /* Inclinación + brillo en tarjetas */
  if (canHover && !reduceMotion) {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('.tilt'); if (!el || e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%'); el.classList.add('tilting');
    });
    document.addEventListener('pointerout', (e) => {
      const el = e.target.closest && e.target.closest('.tilt'); if (!el) return;
      if (e.relatedTarget && el.contains(e.relatedTarget)) return;
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.classList.remove('tilting');
    });
  }

  /* ---------- Sección de nutrición ---------- */
  function renderNutriSection(id) {
    const pick = $('#nutriPick'); if (!pick) return;
    const c = byId(id) || CATALOG[0];
    if (!pick.children.length) pick.innerHTML = CATALOG.map((x) => `<button class="chip" role="tab" data-npick="${x.id}" aria-selected="false">${esc(x.name)}</button>`).join('');
    $$('.chip', pick).forEach((b) => b.setAttribute('aria-selected', b.dataset.npick === c.id));
    const sel = $(`.chip[data-npick="${c.id}"]`, pick);
    if (sel && pick.clientWidth) pick.scrollTo({ left: sel.offsetLeft - (pick.clientWidth - sel.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    $('#nutriStage').outerHTML = nutriHTML(c, false).replace('class="nutri-stage"', 'class="nutri-stage" id="nutriStage"');
  }
  function initPickArrows() {
    const pick = $('#nutriPick'); const prev = $('#pickPrev'); const next = $('#pickNext'); if (!pick) return;
    const upd = () => { prev.disabled = pick.scrollLeft < 4; next.disabled = pick.scrollLeft > pick.scrollWidth - pick.clientWidth - 4; };
    const go = (d) => pick.scrollBy({ left: d * pick.clientWidth * 0.7, behavior: reduceMotion ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    pick.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }

  /* ---------- Letras que suben una por una ---------- */
  function splitLetters(h1) {
    let i = 0;
    Array.from(h1.childNodes).forEach((n) => {
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        Array.from(tok).forEach((ch) => { const l = document.createElement('span'); l.className = 'l'; l.textContent = ch; l.style.setProperty('--i', i++); w.appendChild(l); });
        frag.appendChild(w);
      });
      n.replaceWith(frag);
    });
  }

  /* ---------- Portada (solo en inicio) ---------- */
  function initHero() {
    const hero = $('.hero'); if (!hero) return;
    // sabor de la semana
    $('#weeklyArt').innerHTML = cookieSVG(WEEK_COOKIE); $('#weeklyName').textContent = WEEK_COOKIE.name; $('#weeklyLeft').textContent = weeklyLeft();
    $('#weeklyChip').addEventListener('click', () => { const card = $(`.cc[data-id="${WEEK_COOKIE.id}"]`); $('#menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); setTimeout(() => card.classList.add('open'), 500); });
    // galletas ilustradas que flotan alrededor de la foto
    const fl = $$('.float'); const picks = ['choco-chips', 'strawberry-cheesecake', 'salted-caramel', 'pistache-dream', 'birthday-cake', 'red-velvet'];
    fl.forEach((f, k) => { f.innerHTML = cookieSVG(byId(picks[k % picks.length])); });
    if (canHover && !reduceMotion) {
      hero.addEventListener('pointermove', (e) => {
        const r = e.currentTarget.getBoundingClientRect(); const mx = (e.clientX - r.left) / r.width - 0.5; const my = (e.clientY - r.top) / r.height - 0.5;
        fl.forEach((f) => { const d = +f.dataset.depth; f.style.transform = `translate(${(mx * d).toFixed(1)}px,${(my * d).toFixed(1)}px)`; });
      });
    }
    // órbita: galletitas y chispas que giran alrededor de la foto
    const orbit = $('.orbit');
    if (orbit) {
      const cols = ['#F297AC', '#CDBBF3', '#BDE8D3', '#FFE6A0', '#6F403B'];
      const minis = ['lemon-cookie', 'double-chocolate', 'dulce-de-leche'];
      let h = ''; const N = 14;
      for (let k = 0; k < N; k++) {
        const a = (k / N) * Math.PI * 2; const x = 50 + Math.cos(a) * 50; const y = 50 + Math.sin(a) * 50;
        if (k % 5 === 2) h += `<span class="orb orb-ck" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%">${cookieSVG(byId(minis[(k / 5) | 0]))}</span>`;
        else h += `<span class="orb orb-sp" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--c:${cols[k % cols.length]};--r:${(k * 47) % 180}deg"></span>`;
      }
      orbit.innerHTML = h;
    }
    // chispas del fondo con movimiento suave
    const cols = ['#F297AC', '#CDBBF3', '#BDE8D3', '#FFE6A0'];
    $('.hero-sprinkles').innerHTML = Array.from({ length: 24 }, (_, k) => { const R = rng(k * 97 + 13); return `<i style="left:${(R() * 100).toFixed(1)}%;top:${(R() * 100).toFixed(1)}%;background:${cols[k % 4]};--r:${(R() * 180) | 0}deg;animation-duration:${(5 + R() * 5).toFixed(1)}s;animation-delay:-${(R() * 8).toFixed(1)}s"></i>`; }).join('');
  }
  function initPageHero() {
    $$('.pf[data-cookie]').forEach((f) => { f.innerHTML = cookieSVG(byId(f.dataset.cookie)); });
    $$('.xc-art[data-cookie]').forEach((f) => { f.innerHTML = cookieSVG(byId(f.dataset.cookie)); });
  }

  /* ---------- Navegación ---------- */
  function toggleNav(open) {
    const nav = $('#nav'); const b = $('#burger'); nav.classList.toggle('open', open); b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); document.body.style.overflow = open ? 'hidden' : '';
  }
  function initNav() {
    $('#burger').addEventListener('click', () => toggleNav(!$('#nav').classList.contains('open')));
    $$('#nav a').forEach((a) => a.addEventListener('click', () => toggleNav(false)));
    const hdr = $('.site-header'); const page = document.body.dataset.page || 'inicio';
    const ids = ['menu', 'cajas', 'personaliza'];
    const group = { personaliza: 'cajas' };
    let tick = false;
    const onScroll = () => {
      tick = false; hdr.classList.toggle('scrolled', window.scrollY > 10);
      if (page !== 'inicio') return;
      let cur = '';
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 140) cur = group[id] || id; });
      $$('#nav a[data-key]').forEach((a) => a.classList.toggle('active', a.dataset.key === cur));
    };
    window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  }

  /* ---------- Carrusel de pasos ---------- */
  function initSteps() {
    const st = $('#steps'); const bar = $('#stepsBar'); if (!st) return;
    const upd = () => { const max = st.scrollWidth - st.clientWidth; const p = max > 0 ? st.scrollLeft / max : 1; bar.style.width = (12 + p * 88) + '%'; };
    st.addEventListener('scroll', upd, { passive: true }); upd();
    const step = () => (st.querySelector('.step').offsetWidth + 22);
    $('#stepNext').addEventListener('click', () => st.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    $('#stepPrev').addEventListener('click', () => st.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    st.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') $('#stepNext').click(); if (e.key === 'ArrowLeft') $('#stepPrev').click(); });
    let down = false, sx = 0, sl = 0, moved = false;
    st.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = st.scrollLeft; });
    window.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; st.classList.add('drag'); } st.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', () => { if (!down) return; down = false; st.classList.remove('drag'); });
  }

  /* ---------- Contadores ---------- */
  function initCounters() {
    const run = (el) => {
      const target = +el.dataset.count; if (reduceMotion) { el.textContent = target; return; }
      const t0 = performance.now(); const dur = 1100;
      const f = (t) => { const p = clamp((t - t0) / dur, 0, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
    };
    if (!('IntersectionObserver' in window)) { $$('[data-count]').forEach((el) => { el.textContent = el.dataset.count; }); return; }
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.6 });
    $$('[data-count]').forEach((el) => io.observe(el));
  }

  /* ---------- Arranque ---------- */
  const has = (sel) => !!document.querySelector(sel);
  function init() {
    pop = $('#pop');
    ['dlgNutri', 'dlgCheckout'].forEach((id) => $('#' + id).addEventListener('close', () => { clearInterval(ckTimer); }));
    // marcadores de las figuras de relleno
    $$('.ph[data-art]').forEach((fig) => {
      const art = $('.ph-art', fig); const img = $('img', fig); const kind = fig.dataset.art;
      art.innerHTML = figureArt(kind) + (img ? `<span class="ph-name">${img.getAttribute('src')}</span>` : '');
    });
    if (has('#catalog')) renderCatalog();
    if (has('#boxes')) renderBoxes();
    if (has('#picker')) renderBuilder();
    renderAbout(); renderSteps(); renderSourcing(); renderNutriSection(COOKIES[0].id); renderZones(); renderMap(); renderFaq(); renderCart();
    [['#figAnat', ANATOMY_SPOTS], ['#figPack', PACK_SPOTS], ['#figShop', SHOP_SPOTS]].forEach(([sel, spots]) => { const f = $(sel); if (f) initFigure(f, spots); });
    $$('h1.wob').forEach(splitLetters);
    initHero(); initPageHero(); initNav(); initSteps(); initCounters(); initPickArrows();
    const cf = $('#contactForm'); if (cf) cf.addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); toast('Mensaje enviado. ¡Gracias!'); });
    if (has('#boxAdd')) {
      $('#boxAdd').addEventListener('click', (e) => {
        const items = Object.entries(bitems).map(([id, qty]) => ({ id, qty })); addBox(bsize, items, $('#boxNote').value.trim(), e.currentTarget);
        bitems = {}; $('#boxNote').value = ''; renderBuilder();
      });
      $('#boxClear').addEventListener('click', () => { bitems = {}; renderBuilder(); });
      $('#boxRandom').addEventListener('click', () => { let guard = 60; while (bcount() < bsize && guard--) { const c = CATALOG[Math.floor(Math.random() * CATALOG.length)]; bitems[c.id] = (bitems[c.id] || 0) + 1; } renderBuilder(); });
    }
    setInterval(() => { const el = $('#weeklyLeft'); if (el) el.textContent = weeklyLeft(); }, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
