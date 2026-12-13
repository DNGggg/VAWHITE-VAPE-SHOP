/* VAPI · asistente de VAWHITE.
   - Vuela despacio por el marco de la pantalla soltando vapor; se detiene al pasar el cursor o con foco.
   - Con prefers-reduced-motion, o si el usuario lo fija, se queda quieto junto al botón de WhatsApp.
   - Chat por reglas (sin servidor): recomienda por sabor y puffs, precios, envíos, pagos, Drop Points, edad.
   - Nunca hace afirmaciones de salud ni atiende a menores. */
(() => {
  'use strict';
  const VW = window.VW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => VW.fmt ? VW.fmt(n) : '$' + n.toFixed(2);
  const K = (n) => `${n / 1000}K`;

  const bot = $('#vapi'), chat = $('#vapi-chat'), log = $('#chat-log'), input = $('#chat-input'), quick = $('#chat-quick');
  const pinBtn = $('#vapi-fly');
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  /* =====================================================================
     VUELO
     ===================================================================== */
  let pinned = reduce || store.get('vw_vapi_pinned') === '1';
  let pos = { x: -100, y: -100 }, s = 0, speed = 0, hover = false, open = false, last = 0, t = 0, pathPts = [], pathLen = 0, segLens = [];
  let routes = {}, route = 'frame', lap = 0;
  const SIZE = () => bot.offsetWidth || 64;

  function chaikin(pts, it = 3) {
    for (let k = 0; k < it; k++) {
      const out = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        out.push({ x: a.x * .75 + b.x * .25, y: a.y * .75 + b.y * .25 }, { x: a.x * .25 + b.x * .75, y: a.y * .25 + b.y * .75 });
      }
      pts = out;
    }
    return pts;
  }
  function buildPath() {
    const W = innerWidth, H = innerHeight, z = SIZE(), m = W < 600 ? 8 : 18;
    const hb = $('#header').getBoundingClientRect().bottom + 8;
    const dock = $('.dock').getBoundingClientRect();
    const right = W - z - m, bottom = H - z - m;
    const dockTop = Math.max(hb + 60, dock.top - z - 12), dockLeft = Math.max(m + 120, dock.left - z - 14);
    // Marco de la pantalla, rodeando el dock de abajo a la derecha
    // Ruta 1: el marco de la pantalla, rodeando el dock de abajo a la derecha
    const frame = [{ x: m, y: hb }, { x: right, y: hb }, { x: right, y: dockTop }, { x: dockLeft, y: dockTop + 30 }, { x: dockLeft, y: bottom }, { x: m, y: bottom }];
    // Ruta 2: recorrido por toda la pantalla (cruza el centro en ocho y vuelve al marco)
    const Wc = W - z, Hc = H - z;
    const tour = [{ x: m, y: hb }, { x: Wc * .42, y: hb + (Hc - hb) * .28 }, { x: Wc * .78, y: hb + 10 }, { x: right, y: (hb + dockTop) / 2 }, { x: Wc * .6, y: Hc * .72 }, { x: Wc * .3, y: Hc * .45 }, { x: m + 20, y: Hc * .62 }, { x: Wc * .18, y: bottom }, { x: m, y: (hb + bottom) / 2 }];
    for (const [k, poly] of [['frame', frame], ['tour', tour]]) {
      const pts = chaikin(poly);
      const lens = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(q.x - p.x, q.y - p.y); });
      routes[k] = { pts, lens, len: lens.reduce((a, b) => a + b, 0) };
    }
    useRoute(route);
  }
  function useRoute(k) { route = k; ({ pts: pathPts, lens: segLens, len: pathLen } = routes[k]); }
  function pointAt(d) {
    d = ((d % pathLen) + pathLen) % pathLen;
    for (let i = 0; i < pathPts.length; i++) {
      if (d <= segLens[i]) { const p = pathPts[i], q = pathPts[(i + 1) % pathPts.length], k = d / (segLens[i] || 1); return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k, dx: q.x - p.x }; }
      d -= segLens[i];
    }
    return pathPts[0];
  }
  function dockPoint() {
    const wa = $('.wa-float').getBoundingClientRect(), z = SIZE();
    return { x: wa.left + wa.width / 2 - z / 2, y: wa.top - z - 14 };
  }
  let lean = 0, bubbleT = 0;
  const eyes = $('.vapi__eyes', bot), gaze = { x: 0, y: 0 }, look = { x: 0, y: 0, has: false };
  addEventListener('pointermove', (e) => { look.x = e.clientX; look.y = e.clientY; look.has = true; }, { passive: true });
  document.addEventListener('pointerleave', () => { look.has = false; });
  // Parpadeo: intervalo aleatorio y a veces doble (como una persona); WAAPI = compositor
  function blink() {
    if (!reduce) {
      const twice = Math.random() < .25;
      $$('.vapi__eye', bot).forEach((el) => el.animate(
        twice ? [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: .2 }, { transform: 'scaleY(1)', offset: .45 }, { transform: 'scaleY(.1)', offset: .65 }, { transform: 'scaleY(1)' }]
              : [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: .45 }, { transform: 'scaleY(1)' }],
        { duration: twice ? 380 : 170, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }));
    }
    setTimeout(blink, 2200 + Math.random() * 4200);
  }
  let talkT;
  function talk(ms) {
    bot.classList.add('is-talking');
    clearTimeout(talkT); talkT = setTimeout(() => bot.classList.remove('is-talking'), Math.min(2600, Math.max(600, ms)));
  }
  let happyT;
  function react(kind = 'happy') {
    if (kind !== 'happy') return;
    bot.classList.add('is-happy');
    if (!reduce) $('.vapi__body', bot).animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-7px) rotate(-6deg)', offset: .4 }, { transform: 'translateY(0)' }], { duration: 520, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    clearTimeout(happyT); happyT = setTimeout(() => bot.classList.remove('is-happy'), 1500);
    if (!open) say('¡Buena elección!');
  }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; t += dt;
    const docked = pinned || open;
    let target, dx = 0;
    if (docked) {
      target = dockPoint();
    } else {
      const want = hover ? 0 : (innerWidth < 600 ? 26 : 42); // px/s: vuelo lento
      speed += (want - speed) * Math.min(1, dt * 2.5);
      s += speed * dt;
      if (s >= pathLen) { s -= pathLen; lap++; useRoute(lap % 2 ? 'tour' : 'frame'); }
      const p = pointAt(s); target = p; dx = p.dx;
    }
    const k = docked ? Math.min(1, dt * 4) : Math.min(1, dt * 6);
    pos.x += (target.x - pos.x) * k; pos.y += (target.y - pos.y) * k;
    lean += ((docked ? 0 : Math.sign(dx) * Math.min(1, speed / 40) * 9) - lean) * Math.min(1, dt * 3);
    const bob = Math.sin(t * 2.1) * (docked ? 3 : 6);
    // Mirada: sigue al cursor (o mira hacia donde vuela), con suavizado tipo resorte
    const cxB = pos.x + 32, cyB = pos.y + 36;
    let lx = look.has ? look.x - cxB : dx * 40, ly = look.has ? look.y - cyB : 0;
    const dist = Math.hypot(lx, ly) || 1, reach = Math.min(1, dist / 160);
    gaze.x += ((lx / dist) * 2.6 * reach - gaze.x) * Math.min(1, dt * 8);
    gaze.y += ((ly / dist) * 2.0 * reach - gaze.y) * Math.min(1, dt * 8);
    eyes.setAttribute('transform', `translate(${gaze.x.toFixed(2)} ${gaze.y.toFixed(2)})`);
    bot.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${(pos.y + bob).toFixed(1)}px, 0) rotate(${lean.toFixed(2)}deg)`;
    // Burbuja de saludo de vez en cuando
    bubbleT += dt;
    const left = pos.x > innerWidth / 2; if (left !== bot.classList.contains('is-left')) bot.classList.toggle('is-left', left);
    if (!open && bubbleT > 38) { bubbleT = 0; say(); }
    requestAnimationFrame(frame);
  }
  // Vapor que suelta VAPI mientras vuela
  let acc = 0;
  const emit = (dt) => {
    if (!VW.ready || bot.hidden) return;
    acc += dt;
    const every = (pinned || open) ? .7 : .14;
    if (acc < every) return; acc = 0;
    const r = bot.getBoundingClientRect();
    VW.fx.puff(r.left + r.width / 2 - lean * 1.2 + (Math.random() - .5) * 8, r.bottom - r.height * .12, { vx: -lean * 3 + (Math.random() - .5) * 12, vy: 10 + Math.random() * 14, r: 4, gr: 20, max: 1.6 + Math.random() * .8, a: .38 });
  };
  const BUBBLES = ['¿Te ayudo a elegir sabor?', 'Pregúntame por los 30K', 'Hola, soy VAPI', '¿Buscas la edición Navidad?'];
  let bi = 0;
  function say(txt) {
    let b = $('.vapi__bubble', bot);
    if (!b) { b = document.createElement('span'); b.className = 'vapi__bubble'; b.setAttribute('aria-hidden', 'true'); bot.appendChild(b); }
    b.textContent = txt || BUBBLES[bi++ % BUBBLES.length];
    bot.classList.toggle('is-left', pos.x > innerWidth / 2);
    b.classList.remove('is-on'); void b.offsetWidth; b.classList.add('is-on');
    talk(b.textContent.length * 55);
    bot.setAttribute('aria-label', 'VAPI: ' + b.textContent + ' Abrir chat de ayuda'); // el nombre incluye el texto visible (WCAG 2.5.3)
    clearTimeout(say.t); say.t = setTimeout(() => { b.classList.remove('is-on'); bot.setAttribute('aria-label', 'VAPI: abrir chat de ayuda'); }, 3800);
  }

  function setPinned(v) {
    pinned = v; store.set('vw_vapi_pinned', v ? '1' : '0');
    pinBtn.setAttribute('aria-pressed', v);
    $('.visually-hidden', pinBtn).textContent = v ? 'Dejar que VAPI vuele' : 'Fijar a VAPI (dejar de volar)';
    bot.classList.toggle('is-docked', v);
  }
  bot.addEventListener('pointerenter', () => { hover = true; });
  bot.addEventListener('pointerleave', () => { hover = false; });
  bot.addEventListener('focus', () => { hover = true; });
  bot.addEventListener('blur', () => { hover = false; });
  pinBtn.addEventListener('click', () => { setPinned(!pinned); if (!pinned && reduce) VW.toast && VW.toast('Tu sistema pide menos movimiento: VAPI se queda quieto'); });

  function startFlight() {
    bot.hidden = false;
    buildPath();
    const d = dockPoint(); pos = pinned ? d : { ...pointAt(0) };
    setPinned(pinned);
    addEventListener('resize', buildPath, { passive: true });
    last = performance.now(); requestAnimationFrame(frame);
    VW.fx.addEmitter(emit);
    setTimeout(() => say('Hola, soy VAPI. ¿Te ayudo?'), 2500);
    setTimeout(blink, 1800);
  }

  /* =====================================================================
     CHAT
     ===================================================================== */
  function openChat() {
    if (VW.wa && VW.wa.isOpen()) VW.wa.close(true);
    open = true; chat.hidden = false;
    requestAnimationFrame(() => chat.classList.add('is-open'));
    bot.setAttribute('aria-expanded', 'true'); bot.classList.add('is-chatting');
    if (!log.children.length) greet();
    setTimeout(() => input.focus(), 60);
    VW.track && VW.track('vapi_open');
  }
  function closeChat(silent) {
    open = false; chat.classList.remove('is-open');
    bot.setAttribute('aria-expanded', 'false'); bot.classList.remove('is-chatting');
    setTimeout(() => { if (!open) chat.hidden = true; }, 220);
    if (silent !== true) bot.focus();
  }
  bot.addEventListener('click', () => (open ? closeChat() : openChat()));
  VW.vapi = { close: closeChat, isOpen: () => open, react, say };
  $('#vapi-close').addEventListener('click', closeChat);
  chat.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); closeChat(); } });

  const scrollEnd = () => { log.scrollTop = log.scrollHeight; };
  function addMsg(html, who = 'bot') {
    const li = document.createElement('li');
    li.className = `msg msg--${who}`;
    li.innerHTML = who === 'bot' ? `<span class="visually-hidden">VAPI: </span>${html}` : `<span class="visually-hidden">Tú: </span>${html}`;
    log.appendChild(li); scrollEnd();
    return li;
  }
  function typing() {
    const li = document.createElement('li');
    li.className = 'msg msg--bot msg--typing'; li.setAttribute('aria-hidden', 'true');
    li.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(li); scrollEnd();
    return li;
  }
  function setQuick(opts) {
    quick.innerHTML = opts.map((o) => `<button type="button" class="chip chip--sm" data-say="${esc(o)}">${esc(o)}</button>`).join('');
  }
  quick.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) handle(b.dataset.say); });
  function reply(html, opts) {
    const tp = typing();
    talk(900);
    setTimeout(() => { tp.remove(); addMsg(html); if (opts) setQuick(opts); talk(html.replace(/<[^>]+>/g, '').length * 25); }, reduce ? 150 : 450 + Math.random() * 400);
  }
  const mini = (p) => `
    <div class="mini" style="--halo:${p.c1}">
      <div class="mini__art">${VW.art(p, { k: 'chat' + Math.random().toString(36).slice(2, 6), alt: '' })}</div>
      <div class="mini__info"><b>${esc(p.nombre)}</b><span>${K(p.puffs)} puffs · ${fmt(p.precio)}</span>
        <div class="mini__actions"><button type="button" class="mini__add" data-add="${p.sku}">Agregar</button><button type="button" class="mini__more" data-qv="${p.sku}">Ficha</button></div></div>
    </div>`;
  const list = (ps) => `<div class="minis">${ps.map(mini).join('')}</div>`;
  const MAIN = ['Recomiéndame un vape', 'Precios por puffs', 'Edición Navidad', 'Envíos', 'Drop Points'];

  function greet() {
    addMsg('¡Hola! Soy <b>VAPI</b>, el asistente de VAWHITE. Te ayudo a elegir sabor y puffs, ver precios o armar tu pedido. Atendemos solo a mayores de 18 años.');
    setQuick(MAIN);
  }

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,]/g, ' ').trim();
  let flow = null; // asistente de recomendación: { step, flavor }

  function puffsFrom(t) {
    const m = t.match(/(\d{1,2})\s*(k|mil)\b/) || t.match(/\b(5000|7000|8000|10000|20000|30000)\b/);
    if (!m) return null;
    const n = m[2] ? +m[1] * 1000 : +m[1];
    return VW.PRICE[n] ? n : null;
  }
  const FLAV = ['sandia', 'uva', 'fresa', 'mora', 'mango', 'durazno', 'limon', 'menta', 'cereza', 'manzana', 'canela', 'arandano', 'tropical', 'frutos', 'bosque', 'polar'];

  function handle(raw) {
    const text = raw.trim(); if (!text) return;
    addMsg(esc(text), 'user');
    quick.innerHTML = '';
    const t = norm(text);
    VW.track && VW.track('vapi_message', { length: text.length });

    // 1) Seguridad: menores y salud
    if (/\b(soy menor|tengo (1[0-7]|doce|trece|catorce|quince|dieciseis|diecisiete)( anos)?|colegio|escuela)\b/.test(t)) {
      return reply('Lo siento, la venta de productos con nicotina a menores de 18 años está prohibida en Ecuador, así que no puedo ayudarte con compras. Si tienes dudas sobre la nicotina, habla con un adulto de confianza o con un profesional de la salud.', []);
    }
    if (/(dejar de fumar|deja de fumar|salud|saludable|sano|cancer|pulmon|embaraz|dano|danino|inofensivo|seguro para)/.test(t)) {
      return reply('No puedo darte consejos de salud. Lo que sí te digo: estos productos contienen <b>nicotina, una sustancia adictiva</b>, y no están pensados para dejar de fumar. Si quieres dejar el tabaco o tienes dudas médicas, consulta con un profesional de la salud.', MAIN);
    }

    // 2) Flujo de recomendación
    if (flow) {
      if (flow.step === 'flavor') {
        flow.flavor = /menta|mentol|fresc/.test(t) ? 'mentolado' : /hielo|ice|helad/.test(t) ? 'hielo' : /fruta|frutal|dulce/.test(t) ? 'frutal' : 'cualquiera';
        flow.step = 'dur';
        return reply('¿Cuánto quieres que te dure, más o menos? La duración real depende de cuánto lo uses.', ['Algo corto (5K–8K)', 'Intermedio (10K)', 'Lo máximo (20K–30K)']);
      }
      if (flow.step === 'dur') {
        const range = /corto|5k|7k|8k|poco/.test(t) ? [5000, 8000] : /intermedio|10k|medio/.test(t) ? [10000, 10000] : [20000, 30000];
        const pool = [...VW.products, ...VW.premium].filter((p) => p.puffs >= range[0] && p.puffs <= range[1] &&
          (flow.flavor === 'cualquiera' || (flow.flavor === 'hielo' ? p.hielo === 'Alto' : p.perfil === flow.flavor)));
        flow = null;
        const pick = (pool.length ? pool : VW.products.filter((p) => p.puffs >= range[0] && p.puffs <= range[1])).sort((a, b) => VW.perK(a) - VW.perK(b)).slice(0, 3);
        VW.track && VW.track('vapi_recommend', { items: pick.map((p) => p.sku).join(',') });
        return reply(`Estas son mis recomendaciones, ordenadas por lo que rinde cada dólar:${list(pick)}`, ['Precios por puffs', 'Ver mi carrito', 'Otra recomendación']);
      }
    }

    // 3) Intenciones
    if (/recomien|recomend|cual (me )?(compro|elijo|llevo)|no se cual|ayudame a elegir|otra recomendacion|que me sugieres/.test(t)) {
      flow = { step: 'flavor' };
      return reply('¡Vamos! ¿Qué tipo de sabor te gusta más?', ['Frutal', 'Mentolado', 'Con hielo', 'Me da igual']);
    }
    const n = puffsFrom(t);
    if (n) {
      const ps = VW.all.filter((p) => p.puffs === n);
      return reply(`Los de <b>${K(n)} puffs</b> cuestan <b>${fmt(VW.PRICE[n])}</b> con IVA (${fmt(VW.PRICE[n] / (n / 1000))} por cada 1.000 puffs):${list(ps)}`, ['Precios por puffs', 'Recomiéndame un vape']);
    }
    if (/precio|cuanto (cuesta|vale|sale)|valor|costo|barato|economico|puffs/.test(t)) {
      const rows = Object.keys(VW.PRICE).map(Number).map((p) => `<li><b>${K(p)}</b> · ${fmt(VW.PRICE[p])} <small>(${fmt(VW.PRICE[p] / (p / 1000))} / 1.000)</small></li>`).join('');
      return reply(`Precio final con IVA según los puffs:<ul class="msg__list">${rows}</ul>El de 30K es el que más rinde por dólar.`, ['30K puffs', '10K puffs', 'Recomiéndame un vape']);
    }
    if (/navidad|navideno|premium|regalo|edicion|temporada|limitad/.test(t)) {
      return reply(`La <b>Edición Navidad</b> viene en 20K y 30K, con envoltura de regalo:${list(VW.premium)}`, ['Envíos', 'Ver mi carrito']);
    }
    const fl = FLAV.find((f) => t.includes(f));
    if (fl || /sabor|sabores/.test(t)) {
      const ps = fl ? VW.all.filter((p) => norm(p.nombre + ' ' + p.notas.join(' ')).includes(fl)) : [];
      if (ps.length) return reply(`Esto encontré con <b>${esc(fl)}</b>:${list(ps.slice(0, 4))}`, ['Recomiéndame un vape', 'Precios por puffs']);
      return reply('Tenemos sabores <b>frutales</b> (sandía, uva, fresa, mango, mora…), <b>mentolados</b> (menta, limón menta) y versiones <b>con hielo</b>. ¿Cuál te llama?', ['Frutal', 'Mentolado', 'Con hielo', 'Edición Navidad']);
    }
    if (/^(frutal|mentolado|con hielo)$/.test(t)) {
      const key = t === 'con hielo' ? 'hielo' : t;
      const ps = VW.all.filter((p) => key === 'hielo' ? p.hielo === 'Alto' : p.perfil === key).slice(0, 4);
      return reply(`Algunos ${esc(t)}:${list(ps)}`, ['Recomiéndame un vape', 'Precios por puffs']);
    }
    if (/envio|envios|delivery|courier|llega|provincia|domicilio|despacho|cuanto tarda/.test(t)) {
      return reply(`Enviamos a todo Ecuador. Tarifas de prueba (por confirmar): <b>Chimborazo $4</b>, <b>Sierra $6</b>, <b>Costa $7</b>, <b>Amazonía $8</b>. Envío gratis desde <b>${fmt(VW.FREE_SHIP)}</b> (condición de prueba). Al recibir, el courier pide tu cédula para confirmar que eres mayor de edad. También puedes retirar en la tienda de Riobamba.`, ['Pagos', 'Ver mi carrito']);
    }
    if (/pago|pagar|transferencia|tarjeta|efectivo|contra entrega|datafast/.test(t)) {
      return reply('Por ahora: <b>transferencia bancaria</b> o <b>efectivo</b> al retirar o contra entrega (por confirmar). El pago con tarjeta se activará cuando la pasarela apruebe la categoría.', ['Ver mi carrito', 'Envíos']);
    }
    if (/drop|recicl|credito|puntos|anfora|reciclaje/.test(t)) {
      return reply('Con <b>Drop Points</b> llevas tus desechables usados a un ánfora autorizada, sumas créditos en tu cuenta y desbloqueas recompensas como merch y preventas. Las ubicaciones y los niveles se publican pronto.', ['Edición Navidad', 'Precios por puffs']);
    }
    if (/horario|direccion|tienda|donde (estan|queda)|ubicacion|riobamba|local/.test(t)) {
      return reply('Nuestra tienda está en <b>Riobamba</b>, de lunes a sábado de 10:00 a 19:00 (por confirmar). La dirección exacta se publica pronto. Para retirar necesitas tu cédula.', ['Envíos', 'Hablar con un asesor']);
    }
    if (/edad|cedula|verific|mayor de edad|18/.test(t)) {
      return reply('Verificamos la edad tres veces: al entrar al sitio, en el checkout (fecha de nacimiento y declaración) y en la entrega, con la cédula de quien recibe.', MAIN);
    }
    if (/nicotina|mg|miligramo|fuerte|suave/.test(t)) {
      return reply('Los desechables de referencia tienen <b>50 mg/ml (5 %) de sales de nicotina</b>, dato que se confirma con cada fabricante. Recuerda: la nicotina es una sustancia adictiva.', ['Precios por puffs', 'Recomiéndame un vape']);
    }
    if (/bateria|recarga|cargar|usb|pantalla|dura|duracion|resistencia|mesh/.test(t)) {
      return reply('Todos son <b>recargables por USB-C</b>. Desde 20K tienen <b>pantalla de batería y líquido</b> y doble resistencia mesh. Cuánto duran depende de tu uso: los puffs son una cifra aproximada del fabricante.', ['20K puffs', '30K puffs']);
    }
    if (/carrito|pedido|comprar|checkout|finalizar|ver mi carrito/.test(t)) {
      const c = VW.cart.count();
      if (!c) return reply('Tu carrito está vacío. ¿Te recomiendo algo?', ['Recomiéndame un vape', 'Edición Navidad']);
      setTimeout(() => { closeChat(); VW.cart.open(); }, reduce ? 200 : 900);
      return reply(`Tienes <b>${c}</b> ${c === 1 ? 'producto' : 'productos'} por <b>${fmt(VW.cart.subtotal())}</b>. Te abro el carrito…`);
    }
    if (/asesor|humano|persona|whatsapp|llamar|contacto|hablar/.test(t)) {
      return reply('Te paso con un asesor por WhatsApp. El número se publica pronto; mientras, puedo ayudarte aquí mismo.', MAIN);
    }
    if (/gracias|genial|perfecto|listo|ok\b|vale/.test(t)) return reply('¡Con gusto! Aquí estaré flotando por si me necesitas.', MAIN);
    if (/^(hola|buenas|buenos|hey|que tal|saludos)/.test(t)) return reply('¡Hola! ¿Qué buscas hoy?', MAIN);
    return reply('Mmm, no estoy seguro de haber entendido. Puedo ayudarte con sabores, precios por puffs, la edición Navidad, envíos, pagos o Drop Points.', MAIN);
  }
  $('#chat-form').addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; handle(v); });
  log.addEventListener('click', (e) => { if (e.target.closest('[data-add]')) reply('¡Listo, agregado! ¿Algo más?', ['Ver mi carrito', 'Recomiéndame un vape']); });

  bot.hidden = true;
  if (VW.ready) startFlight(); else document.addEventListener('vw:ready', startFlight, { once: true });
})();
