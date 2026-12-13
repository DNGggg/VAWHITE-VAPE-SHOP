/* VAWHITE · WhatsApp interactivo.
   Botón flotante → panel que nace del botón (transform-origin abajo a la derecha), estado según el horario
   real de la tienda, temas rápidos, mensaje editable (incluye el carrito) y enlace wa.me funcional. */
(() => {
  'use strict';
  const VW = window.VW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = $('#wa-float'), panel = $('#wa-panel'), text = $('#wa-text'), go = $('#wa-go'), topics = $('#wa-topics');
  let lastTrigger = btn;

  /* ---------- Estado: abierto / fuera de horario (hora de Ecuador) ---------- */
  function status() {
    const H = VW.HOURS;
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: H.tz, weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
    const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find((p) => p.type === 'weekday').value);
    const hr = +parts.find((p) => p.type === 'hour').value % 24;
    const open = H.days.includes(wd) && hr >= H.open && hr < H.close;
    return { open, label: open ? 'En línea · respondemos en minutos' : `Fuera de horario · respondemos desde las ${H.open}:00` };
  }
  function paintStatus() {
    const st = status();
    btn.classList.toggle('is-online', st.open);
    panel.classList.toggle('is-online', st.open);
    $('#wa-status').textContent = st.label;
  }
  paintStatus(); setInterval(paintStatus, 60000);

  /* ---------- Mensajes por tema ---------- */
  const fmt = (n) => VW.fmt ? VW.fmt(n) : '$' + n.toFixed(2);
  function cartLines() {
    try {
      const raw = JSON.parse(localStorage.getItem('vw_cart') || '[]');
      return raw.map(([sku, q]) => { const p = VW.all.find((x) => x.sku === sku); return p ? `• ${q} × ${p.nombre} ${p.puffs / 1000}K (${fmt(p.precio * q)})` : ''; }).filter(Boolean);
    } catch { return []; }
  }
  const TOPICS = {
    producto: () => 'Hola VAWHITE, quiero consultar por un producto: ',
    carrito: () => {
      const l = cartLines();
      return l.length ? `Hola VAWHITE, quiero hacer este pedido:\n${l.join('\n')}\nSubtotal: ${fmt(VW.cart ? VW.cart.subtotal() : 0)}\nMi ciudad es: ` : 'Hola VAWHITE, quiero hacer un pedido. Me interesa: ';
    },
    pedido: () => 'Hola VAWHITE, quiero saber el estado de mi pedido número VW-',
    drop: () => 'Hola VAWHITE, quiero información sobre los Drop Points y mis créditos.',
    tienda: () => 'Hola VAWHITE, quiero retirar en la tienda de Riobamba. ¿Cuál es la dirección?',
  };
  let topic = 'producto';
  function setTopic(k, ctx) {
    topic = k;
    $$('[data-topic]', topics).forEach((b) => b.setAttribute('aria-pressed', b.dataset.topic === k));
    text.value = ctx || TOPICS[k]();
    updateLink();
  }
  function link() {
    const num = (VW.WHATSAPP || '').replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(text.value.trim())}`;
  }
  function updateLink() { go.href = link(); }
  topics.innerHTML = [['producto', 'Consultar producto'], ['carrito', 'Enviar mi carrito'], ['pedido', 'Estado de pedido'], ['drop', 'Drop Points'], ['tienda', 'Retiro en tienda']]
    .map(([k, l]) => `<button type="button" class="chip chip--sm" data-topic="${k}" aria-pressed="false">${l}</button>`).join('');
  topics.addEventListener('click', (e) => { const b = e.target.closest('[data-topic]'); if (b) { setTopic(b.dataset.topic); text.focus(); text.setSelectionRange(text.value.length, text.value.length); } });
  text.addEventListener('input', updateLink);
  go.addEventListener('click', (e) => {
    if (text.value.trim().length < 3) { e.preventDefault(); text.focus(); return; }
    VW.track && VW.track('whatsapp_click', { location: 'panel', topic });
    VW.track && VW.track('generate_lead', { method: 'whatsapp', topic });
    if (!VW.WHATSAPP) VW.toast && VW.toast('Elige el contacto de VAWHITE en WhatsApp (número pendiente)');
    go.classList.remove('is-sent'); void go.offsetWidth; go.classList.add('is-sent');
  });
  $('#wa-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text.value); VW.toast && VW.toast('Mensaje copiado'); } catch { VW.toast && VW.toast('No se pudo copiar'); }
  });
  $('#wa-number').textContent = VW.WHATSAPP ? '+' + VW.WHATSAPP : '[número PENDIENTE]';

  /* ---------- Abrir / cerrar ---------- */
  const isOpen = () => !panel.hidden && panel.classList.contains('is-open');
  function open(trigger) {
    if (VW.vapi && VW.vapi.isOpen()) VW.vapi.close(true);
    lastTrigger = trigger || btn;
    const ctxTopic = (VW.cart && VW.cart.count()) ? 'carrito' : 'producto';
    setTopic(ctxTopic);
    panel.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('is-open')));
    btn.setAttribute('aria-expanded', 'true'); btn.classList.add('is-active');
    setTimeout(() => $('[aria-pressed="true"]', topics).focus(), reduce ? 0 : 120);
    VW.track && VW.track('whatsapp_panel_open', { location: lastTrigger.dataset.wa || 'float' });
  }
  function close(silent) {
    if (panel.hidden) return;
    panel.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false'); btn.classList.remove('is-active');
    setTimeout(() => { if (!panel.classList.contains('is-open')) panel.hidden = true; }, reduce ? 0 : 180);
    if (!silent) lastTrigger.focus();
  }
  const toggle = (trigger) => (isOpen() ? close() : open(trigger));
  btn.addEventListener('click', (e) => { e.stopPropagation(); VW.track && VW.track('whatsapp_click', { location: 'float' }); toggle(btn); });
  $('#wa-close').addEventListener('click', () => close());
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
  document.addEventListener('pointerdown', (e) => { if (isOpen() && !panel.contains(e.target) && !e.target.closest('#wa-float,[data-wa]')) close(true); });

  VW.wa = { open, close, toggle, isOpen };
})();
