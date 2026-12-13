/* VAWHITE · interacciones principales (sin dependencias).
   Catálogo, ficha rápida, carrito, checkout, hero, cookies. Todo respeta prefers-reduced-motion. */
(() => {
  'use strict';
  const VW = window.VW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  /* ---------- Analítica: Consent Mode v2 ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  const track = (event, params = {}) => dataLayer.push({ event, ...params });
  VW.track = track;
  const cookie = {
    get: (k) => (document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')) || [])[1],
    set: (k, v, days) => { document.cookie = `${k}=${v}; max-age=${days * 86400}; path=/; SameSite=Lax`; },
  };

  const fmt = (n) => new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(n);
  VW.fmt = fmt;
  const K = (n) => `${n / 1000}K`;
  const bySku = (sku) => VW.all.find((p) => p.sku === sku);
  const ICON = {
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Z"/></svg>',
    bat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3M7 10v4M10.5 10v4"/></svg>',
    coil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12c2-5 4 5 6 0s4 5 6 0 4 5 4 0"/></svg>',
    nic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M9 15V9l6 6V9"/></svg>',
    usb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="7" y="3" width="10" height="7" rx="2"/><path d="M12 10v6M8 21h8l-1-5H9Z"/></svg>',
    screen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="3"/><path d="M8 9h8M8 13h5"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };

  /* ---------- Puerta de edad ---------- */
  const gate = $('#age-gate');
  const page = $('.page');
  let gateTrap;
  function openGate() {
    gate.hidden = false;
    document.body.classList.add('gated');
    page.inert = true;
    $('#age-yes').focus();
    gateTrap = trapFocus(gate);
  }
  function passGate() {
    cookie.set('vw_age', '1', 30);
    track('age_gate_pass');
    gate.classList.add('is-leaving');
    root.classList.remove('needs-gate');
    document.body.classList.remove('gated');
    page.inert = false;
    gateTrap && gateTrap();
    setTimeout(() => { gate.hidden = true; gate.classList.remove('is-leaving'); }, reduceMotion.matches ? 0 : 300);
    $('#contenido').focus({ preventScroll: true });
    boot();
  }
  $('#age-yes').addEventListener('click', passGate);
  $('#age-no').addEventListener('click', () => track('age_gate_fail'));

  function trapFocus(container) {
    const sel = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
    const onKey = (e) => {
      if (e.key !== 'Tab') return;
      const f = $$(sel, container).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    container.addEventListener('keydown', onKey);
    return () => container.removeEventListener('keydown', onKey);
  }

  /* ---------- Header + buscador ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const searchBtn = $('#search-btn'), searchPanel = $('#search-panel');
  const setSearch = (open) => {
    searchPanel.classList.toggle('is-open', open);
    searchBtn.setAttribute('aria-expanded', open);
    if (open) setTimeout(() => $('#q').focus(), 30);
  };
  searchBtn.addEventListener('click', () => setSearch(!searchPanel.classList.contains('is-open')));
  document.addEventListener('click', (e) => { if (!e.target.closest('.search-wrap')) setSearch(false); });
  searchPanel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setSearch(false); searchBtn.focus(); } });
  const doSearch = (q) => {
    q = q.trim();
    if (!q) return;
    track('search', { search_term: q });
    state.q = q.toLowerCase(); state.puffs = 'all'; state.flavor = 'all';
    renderCatalog();
    $('#catalogo').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  };
  $('#search-form').addEventListener('submit', (e) => { e.preventDefault(); doSearch($('#q').value); setSearch(false); });
  $('#menu-drawer form').addEventListener('submit', (e) => { e.preventDefault(); closeDrawer(true); doSearch($('#q-m').value); });

  /* ---------- Drawers ---------- */
  const backdrop = $('#backdrop');
  let openDrawerEl = null, lastFocus = null, releaseTrap = null;
  function openDrawer(el, trigger) {
    if (openDrawerEl) closeDrawer(true);
    lastFocus = trigger || document.activeElement;
    openDrawerEl = el;
    el.classList.add('is-open');
    backdrop.classList.add('is-open');
    $$('[aria-controls="' + el.id + '"]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
    document.body.style.overflow = 'hidden';
    releaseTrap = trapFocus(el);
    setTimeout(() => (el.querySelector('[data-close]') || el).focus(), 50);
  }
  function closeDrawer(silent) {
    if (!openDrawerEl) return;
    openDrawerEl.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    $$('[aria-controls="' + openDrawerEl.id + '"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    document.body.style.overflow = '';
    releaseTrap && releaseTrap();
    openDrawerEl = null;
    if (!silent && lastFocus) lastFocus.focus();
  }
  const openCart = (trigger) => { if (cartView === 'done') cartView = 'cart'; renderCart(); openDrawer($('#cart-drawer'), trigger); track('view_cart'); };
  $('#cart-btn').addEventListener('click', (e) => openCart(e.currentTarget));
  $('#vape-cta').addEventListener('click', (e) => openCart(e.currentTarget));
  $('#menu-btn').addEventListener('click', (e) => openDrawer($('#menu-drawer'), e.currentTarget));
  backdrop.addEventListener('click', () => closeDrawer());
  $$('[data-close]').forEach((b) => b.addEventListener('click', () => closeDrawer()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!qv.hidden) closeQV(); else closeDrawer(); } });
  $$('#menu-drawer a').forEach((a) => a.addEventListener('click', () => closeDrawer(true)));

  /* ---------- Catálogo ---------- */
  const state = { puffs: 'all', flavor: 'all', q: '' };
  const TIERS = Object.keys(VW.PRICE).map(Number);
  const FLAVORS = [['all', 'Todos los sabores'], ['frutal', 'Frutales'], ['mentolado', 'Mentolados'], ['hielo', 'Con hielo']];
  $('#filters').innerHTML = [['all', 'Todos'], ...TIERS.map((t) => [String(t), `${K(t)} puffs`])]
    .map(([v, l]) => `<button class="chip" type="button" data-puffs="${v}" aria-pressed="${v === 'all'}">${l}</button>`).join('');
  $('#flavors').innerHTML = FLAVORS.map(([v, l]) => `<button class="chip chip--sm" type="button" data-flavor="${v}" aria-pressed="${v === 'all'}">${l}</button>`).join('');

  const maxK = Math.max(...TIERS.map((t) => VW.PRICE[t] / (t / 1000)));
  $('#ladder').innerHTML = TIERS.map((t) => {
    const k = VW.PRICE[t] / (t / 1000);
    const best = Math.abs(k - VW.bestValue) < 0.001;
    return `<li class="${best ? 'is-best' : ''}"><button type="button" data-puffs-link="${t}" aria-label="Ver ${K(t)} puffs, ${fmt(VW.PRICE[t])}, ${fmt(k)} por cada 1.000 puffs">
      <span class="ladder__puffs">${K(t)}</span>
      <span class="ladder__price">${fmt(VW.PRICE[t])}</span>
      <span class="ladder__bar"><i style="--w:${(k / maxK).toFixed(3)}"></i></span>
      <span class="ladder__k">${fmt(k)} / 1.000 puffs${best ? ' · <b>mejor valor</b>' : ''}</span>
    </button></li>`;
  }).join('');

  const specRow = (p) => `
    <ul class="spec-chips" aria-label="Especificaciones">
      <li>${ICON.nic}<span>${p.nicotina.split(' ')[0]} mg</span></li>
      <li>${ICON.drop}<span>${p.ml} ml</span></li>
      <li>${ICON.bat}<span>${p.mah} mAh</span></li>
      <li>${ICON.coil}<span>${p.coil.replace(/ \d,\d Ω/, '')}</span></li>
    </ul>`;
  const meter = (p) => `<div class="meter" role="img" aria-label="${p.puffs.toLocaleString('es-EC')} puffs de 30.000 posibles"><span style="--w:${(p.puffs / 30000).toFixed(3)}"></span></div>`;

  function card(p) {
    const k = VW.perK(p);
    const best = Math.abs(k - VW.bestValue) < 0.001;
    return `
    <article class="card pcard reveal" data-sku="${p.sku}" style="--halo:${p.c1};--halo2:${p.c2}">
      <div class="pcard__badges"><span class="card__chip">${K(p.puffs)} puffs</span>${best ? '<span class="card__chip card__chip--best">Mejor valor</span>' : ''}${p.hielo === 'Alto' ? `<span class="card__chip card__chip--ice">${ICON.snow}Ice</span>` : ''}</div>
      <div class="pcard__art">${VW.art(p)}<span class="puff" aria-hidden="true"></span><span class="puff p2" aria-hidden="true"></span></div>
      <div class="pcard__info">
        <h3><a href="#catalogo" data-qv="${p.sku}">${esc(p.nombre)}</a></h3>
        <p class="notes">${p.notas.map(esc).join(' · ')}</p>
      </div>
      ${meter(p)}
      ${specRow(p)}
      <p class="card__warn"><span class="badge-18" aria-hidden="true">+18</span>Contiene nicotina, sustancia adictiva.</p>
      <div class="card__foot">
        <p class="price">${fmt(p.precio)}<small>${fmt(k)} por cada 1.000 puffs · IVA incl.</small></p>
        <button class="btn btn--primary btn--add" type="button" data-add="${p.sku}" aria-label="Agregar ${esc(p.nombre)} al carrito">${ICON.plus}<span>Agregar</span></button>
      </div>
    </article>`;
  }

  const grid = $('#grid');
  const filterStatus = $('#filter-status');
  let rio = null;
  function renderCatalog() {
    $$('#filters .chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.puffs === state.puffs));
    $$('#flavors .chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.flavor === state.flavor));
    const list = VW.products.filter((p) =>
      (state.puffs === 'all' || p.puffs === +state.puffs) &&
      (state.flavor === 'all' || (state.flavor === 'hielo' ? p.hielo === 'Alto' : p.perfil === state.flavor)) &&
      (!state.q || (p.nombre + ' ' + p.notas.join(' ') + ' ' + p.puffs).toLowerCase().includes(state.q)));
    grid.innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty"><p>No encontramos productos con ese filtro${state.q ? ` para «${esc(state.q)}»` : ''}.</p><button class="btn btn--secondary" type="button" data-reset>Ver todo</button></div>`;
    $$('.reveal', grid).forEach((el, i) => { el.style.setProperty('--d', `${Math.min(i, 6) * 45}ms`); rio ? rio.observe(el) : el.classList.add('is-in'); });
    filterStatus.textContent = `${list.length} productos mostrados`;
    track('view_item_list', { item_list_id: 'catalogo', items: list.map((p) => ({ item_id: p.sku, price: p.precio })) });
  }
  document.addEventListener('click', (e) => {
    const pb = e.target.closest('[data-puffs]'); if (pb) { state.puffs = pb.dataset.puffs; state.q = ''; renderCatalog(); }
    const fb = e.target.closest('[data-flavor]'); if (fb) { state.flavor = fb.dataset.flavor; renderCatalog(); }
    const pl = e.target.closest('[data-puffs-link],[data-filter-link]');
    if (pl) { state.puffs = pl.dataset.puffsLink || pl.dataset.filterLink; state.flavor = 'all'; state.q = ''; renderCatalog(); if (pl.dataset.puffsLink) $('#grid').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' }); }
    const fl = e.target.closest('[data-flavor-link]'); if (fl) { state.flavor = fl.dataset.flavorLink; state.puffs = 'all'; renderCatalog(); }
    if (e.target.closest('[data-reset]')) { Object.assign(state, { puffs: 'all', flavor: 'all', q: '' }); renderCatalog(); }
  });
  VW.filter = (puffs) => { state.puffs = String(puffs); state.flavor = 'all'; state.q = ''; renderCatalog(); };

  /* ---------- Ficha rápida ---------- */
  const qv = $('#quickview');
  let qvTrap, qvReturn;
  function openQV(sku, trigger) {
    const p = bySku(sku); if (!p) return;
    const k = VW.perK(p);
    qvReturn = trigger || document.activeElement;
    $('#qv-body').innerHTML = `
      <div class="qv__art" style="--halo:${p.c1};--halo2:${p.c2}">${VW.art(p, { k: 'qv' })}</div>
      <div class="qv__info">
        <span class="eyebrow">${p.xmas ? 'Edición Navidad' : 'Desechable'} · ${K(p.puffs)} puffs</span>
        <h2 id="qv-title">${esc(p.nombre)}</h2>
        <p class="notes">${p.notas.map(esc).join(' · ')}</p>
        <p class="qv__price">${fmt(p.precio)} <small>IVA incluido · ${fmt(k)} por cada 1.000 puffs</small></p>
        ${meter(p)}
        <dl class="qv__specs">
          <div>${ICON.drop}<dt>Puffs aprox.</dt><dd>${p.puffs.toLocaleString('es-EC')}</dd></div>
          <div>${ICON.nic}<dt>Nicotina</dt><dd>${p.nicotina}</dd></div>
          <div>${ICON.drop}<dt>E-liquid</dt><dd>${p.ml} ml</dd></div>
          <div>${ICON.bat}<dt>Batería</dt><dd>${p.mah} mAh · recargable</dd></div>
          <div>${ICON.coil}<dt>Resistencia</dt><dd>${p.coil}</dd></div>
          <div>${ICON.usb}<dt>Carga</dt><dd>USB-C</dd></div>
          <div>${ICON.screen}<dt>Pantalla</dt><dd>${p.screen ? 'Batería y líquido' : 'No'}</dd></div>
          <div>${ICON.snow}<dt>Frescor</dt><dd>${p.hielo}</dd></div>
        </dl>
        <p class="qv__ref">Especificaciones de referencia; se confirman con la ficha del fabricante. Reciclable en Drop Points.</p>
        <p class="card__warn"><span class="badge-18" aria-hidden="true">+18</span>Este producto contiene nicotina, una sustancia adictiva.</p>
        <button class="btn btn--primary" type="button" data-add="${p.sku}" data-from-qv>Agregar al carrito · ${fmt(p.precio)} ${ICON.arrow}</button>
      </div>`;
    qv.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => qv.classList.add('is-open')));
    document.body.style.overflow = 'hidden';
    $('main').inert = true;
    qvTrap = trapFocus(qv);
    $('.qv__close', qv).focus();
    track('view_item', { currency: 'USD', value: p.precio, items: [{ item_id: p.sku, item_name: p.nombre, price: p.precio }] });
  }
  function closeQV() {
    qv.classList.remove('is-open');
    $('main').inert = false;
    document.body.style.overflow = '';
    qvTrap && qvTrap();
    setTimeout(() => { if (!qv.classList.contains('is-open')) qv.hidden = true; }, reduceMotion.matches ? 0 : 220);
    qvReturn && qvReturn.focus && qvReturn.focus();
  }
  qv.addEventListener('click', (e) => { if (e.target === qv || e.target.closest('[data-qv-close]')) closeQV(); });

  /* ---------- Carrito + checkout ---------- */
  const cart = new Map(store.get('vw_cart', []).filter(([s]) => bySku(s)));
  let cartView = 'cart';
  const live = $('#live');
  const toast = $('#toast');
  let toastTimer;
  function showToast(msg) {
    $('span', toast).textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }
  VW.toast = showToast;
  const count = () => [...cart.values()].reduce((a, b) => a + b, 0);
  const subtotal = () => [...cart].reduce((t, [s, q]) => t + bySku(s).precio * q, 0);
  const shipFor = (prov, mode) => mode === 'retiro' ? 0 : subtotal() >= VW.FREE_SHIP ? 0 : prov ? VW.REGION[prov] : null;

  function syncBadges() {
    const c = count();
    const badge = $('#cart-count'), b2 = $('#vape-cta-count');
    badge.textContent = b2.textContent = c;
    badge.dataset.empty = b2.dataset.empty = c === 0;
    $('#vape-cta-total').textContent = c ? `· ${fmt(subtotal())}` : '';
    document.body.classList.toggle('has-cart', c > 0);
  }
  function freeShipBar() {
    const st = subtotal(), left = Math.max(0, VW.FREE_SHIP - st), pct = Math.min(100, (st / VW.FREE_SHIP) * 100);
    return `<div class="ship-bar">
      <p>${left > 0 ? `Te faltan <b>${fmt(left)}</b> para envío gratis` : '<b>¡Tienes envío gratis!</b>'} <span class="pending">[umbral de prueba · confirmar]</span></p>
      <div class="progress"><span style="--p:${(pct / 100).toFixed(3)}"></span></div></div>`;
  }
  function renderCart() {
    store.set('vw_cart', [...cart]);
    syncBadges();
    const body = $('#cart-body'), foot = $('#cart-foot');
    $('#cart-back').hidden = cartView !== 'checkout';
    $('#cart-title').textContent = { cart: 'Tu carrito', checkout: 'Datos del pedido', done: 'Pedido registrado' }[cartView];
    if (cartView === 'done') return;
    if (cartView === 'checkout') return renderCheckout(body, foot);
    if (!count()) {
      body.innerHTML = `<div class="cart-empty"><div class="cart-empty__art">${VW.art(VW.products[10], { k: 'empty', alt: '' })}</div><p>Tu carrito está vacío.</p><a class="btn btn--secondary" href="#catalogo" data-close-link>Ver catálogo</a></div>`;
      $('[data-close-link]', body).addEventListener('click', () => closeDrawer(true));
      foot.innerHTML = '';
      return;
    }
    track('free_shipping_progress', { remaining_value: +Math.max(0, VW.FREE_SHIP - subtotal()).toFixed(2) });
    body.innerHTML = freeShipBar() + `<ul class="cart-items">${[...cart].map(([sku, q]) => {
      const p = bySku(sku);
      return `<li class="cart-item" style="--halo:${p.c1}"><div class="cart-item__art">${VW.art(p, { k: 'c', alt: '' })}</div>
        <div><h3>${esc(p.nombre)}</h3><p>${K(p.puffs)} puffs · ${fmt(p.precio)}</p></div>
        <div class="qty" role="group" aria-label="Cantidad de ${esc(p.nombre)}">
          <button type="button" data-dec="${sku}" aria-label="Quitar uno">−</button><output>${q}</output><button type="button" data-inc="${sku}" aria-label="Agregar uno">+</button>
        </div></li>`;
    }).join('')}</ul>`;
    const st = subtotal();
    foot.innerHTML = `
      <div class="summary-row"><span>Subtotal (IVA ${VW.IVA * 100} % incluido)</span><span>${fmt(st)}</span></div>
      <div class="summary-row"><span>Envío</span><span>${st >= VW.FREE_SHIP ? 'Gratis' : 'Desde $4,00 · según provincia'}</span></div>
      <button class="btn btn--primary" type="button" id="to-checkout">Continuar con el pedido ${ICON.arrow}</button>`;
    $('#to-checkout').addEventListener('click', () => {
      cartView = 'checkout'; renderCart(); $('#co-name').focus();
      track('begin_checkout', { currency: 'USD', value: st });
    });
  }
  $('#cart-back').addEventListener('click', () => { cartView = 'cart'; renderCart(); $('#cart-drawer [data-close]').focus(); });

  const PROVS = Object.keys(VW.REGION).sort((a, b) => a.localeCompare(b, 'es'));
  let co = store.get('vw_checkout', {});
  function fld(id, label, type, ac, extra = '') {
    const key = { 'co-name': 'name', 'co-tel': 'tel', 'co-city': 'city', 'co-addr': 'addr' }[id];
    const val = key && co[key] ? ` value="${esc(co[key])}"` : '';
    return `<div class="field"><label for="${id}">${label}</label><input class="input" id="${id}" name="${id}" type="${type}" autocomplete="${ac}" ${extra}${val} aria-describedby="${id}-err"><span class="err" id="${id}-err"></span></div>`;
  }
  function renderCheckout(body, foot) {
    body.innerHTML = `
    <form class="co" id="co" novalidate>
      <fieldset><legend>Contacto</legend>
        ${fld('co-name', 'Nombre y apellido', 'text', 'name')}
        ${fld('co-tel', 'Celular', 'tel', 'tel', 'inputmode="tel" placeholder="09XXXXXXXX"')}
        ${fld('co-id', 'Cédula (se verifica en la entrega)', 'text', 'off', 'inputmode="numeric" maxlength="10"')}
      </fieldset>
      <fieldset><legend>Entrega</legend>
        <div class="seg">
          <label><input type="radio" name="mode" value="envio" ${co.mode !== 'retiro' ? 'checked' : ''}><span>Envío a domicilio</span></label>
          <label><input type="radio" name="mode" value="retiro" ${co.mode === 'retiro' ? 'checked' : ''}><span>Retiro en tienda</span></label>
        </div>
        <div class="co-ship" ${co.mode === 'retiro' ? 'hidden' : ''}>
          <div class="field"><label for="co-prov">Provincia</label>
            <select class="input" id="co-prov" name="prov" autocomplete="address-level1" aria-describedby="co-prov-err"><option value="">Elige tu provincia</option>${PROVS.map((p) => `<option ${co.prov === p ? 'selected' : ''}>${p}</option>`).join('')}</select>
            <span class="err" id="co-prov-err"></span></div>
          ${fld('co-city', 'Ciudad', 'text', 'address-level2')}
          ${fld('co-addr', 'Dirección y referencia', 'text', 'street-address')}
        </div>
      </fieldset>
      <fieldset><legend>Verificación de edad</legend>
        ${fld('co-birth', 'Fecha de nacimiento', 'date', 'bday')}
        <label class="check"><input type="checkbox" id="co-adult" ${co.adult ? 'checked' : ''} aria-describedby="co-adult-err"><span>Declaro que soy mayor de 18 años y que presentaré mi cédula al recibir el pedido.</span></label>
        <span class="err" id="co-adult-err"></span>
      </fieldset>
      <fieldset><legend>Pago</legend>
        <div class="seg seg--col">
          <label><input type="radio" name="pay" value="transferencia" ${co.pay !== 'efectivo' ? 'checked' : ''}><span>Transferencia bancaria</span></label>
          <label><input type="radio" name="pay" value="efectivo" ${co.pay === 'efectivo' ? 'checked' : ''}><span>Efectivo al retirar o contra entrega <small class="pending">[confirmar]</small></span></label>
          <label class="is-disabled"><input type="radio" name="pay" value="tarjeta" disabled><span>Tarjeta · pasarela pendiente de aprobación</span></label>
        </div>
        <label class="check"><input type="checkbox" id="co-terms" aria-describedby="co-terms-err"><span>Acepto los términos y la política de privacidad (LOPDP).</span></label>
        <span class="err" id="co-terms-err"></span>
      </fieldset>
    </form>`;
    const form = $('#co');
    const refresh = () => {
      const mode = form.mode.value;
      $('.co-ship', form).hidden = mode === 'retiro';
      const ship = shipFor(form.prov.value, mode);
      const st = subtotal();
      const total = st + (ship || 0);
      foot.innerHTML = `
        <div class="summary-row"><span>Subtotal</span><span>${fmt(st)}</span></div>
        <div class="summary-row"><span>Envío ${mode === 'retiro' ? '(retiro)' : form.prov.value ? '(' + esc(form.prov.value) + ')' : ''}</span><span>${ship === 0 ? 'Gratis' : ship == null ? (form.prov.value ? 'No disponible' : 'Elige provincia') : fmt(ship)}</span></div>
        <div class="summary-row summary-row--total"><span>Total</span><span>${fmt(total)}</span></div>
        <p class="summary-note">Incluye IVA ${VW.IVA * 100} % (${fmt(total - total / (1 + VW.IVA))}) <span class="pending">[verificar vigente]</span>. Tarifas de envío de prueba <span class="pending">[confirmar]</span>.</p>
        <button class="btn btn--primary" type="submit" form="co">Confirmar pedido ${ICON.arrow}</button>`;
    };
    form.addEventListener('input', (e) => {
      const er = e.target.id && $('#' + e.target.id + '-err'); if (er) { er.textContent = ''; e.target.removeAttribute('aria-invalid'); }
      co = { name: form['co-name'].value, tel: form['co-tel'].value, prov: form.prov.value, city: form['co-city'].value, addr: form['co-addr'].value, mode: form.mode.value, pay: form.pay.value, adult: form['co-adult'].checked };
      store.set('vw_checkout', co);
      refresh();
    });
    form.addEventListener('change', (e) => {
      if (e.target.name === 'prov' || e.target.name === 'mode') track('add_shipping_info', { shipping_tier: form.mode.value });
      if (e.target.name === 'pay') track('add_payment_info', { payment_type: form.pay.value });
    });
    form.addEventListener('submit', (e) => { e.preventDefault(); submitOrder(form); });
    refresh();
  }
  function age(dateStr) {
    const d = new Date(dateStr + 'T12:00:00'); if (isNaN(d)) return -1;
    const n = new Date(); let a = n.getFullYear() - d.getFullYear();
    if (n.getMonth() < d.getMonth() || (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())) a--;
    return a;
  }
  function submitOrder(form) {
    const errs = {};
    const v = (id) => form[id].value.trim();
    if (v('co-name').length < 3) errs['co-name'] = 'Escribe tu nombre y apellido.';
    if (!/^0?9\d{8}$/.test(v('co-tel').replace(/\s/g, ''))) errs['co-tel'] = 'Escribe un celular de Ecuador, por ejemplo 0991234567.';
    if (!/^\d{10}$/.test(v('co-id'))) errs['co-id'] = 'La cédula tiene 10 dígitos.';
    if (form.mode.value === 'envio') {
      if (!form.prov.value) errs['co-prov'] = 'Elige una provincia.';
      else if (VW.REGION[form.prov.value] == null && subtotal() < VW.FREE_SHIP) errs['co-prov'] = 'Por ahora no enviamos a esta provincia. Escríbenos por WhatsApp.';
      if (v('co-city').length < 2) errs['co-city'] = 'Escribe tu ciudad.';
      if (v('co-addr').length < 6) errs['co-addr'] = 'Escribe la dirección con una referencia.';
    }
    const a = age(form['co-birth'].value);
    if (a < 0) errs['co-birth'] = 'Escribe tu fecha de nacimiento.';
    else if (a < 18) errs['co-birth'] = 'Solo vendemos a mayores de 18 años.';
    if (!form['co-adult'].checked) errs['co-adult'] = 'Debes declarar que eres mayor de edad.';
    if (!form['co-terms'].checked) errs['co-terms'] = 'Acepta los términos para continuar.';
    $$('.err', form).forEach((el) => { el.textContent = ''; });
    $$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));
    const ids = Object.keys(errs);
    ids.forEach((id) => { $('#' + id + '-err').textContent = errs[id]; const f = $('#' + id); f && f.setAttribute('aria-invalid', 'true'); });
    if (ids.length) { live.textContent = `Revisa ${ids.length} ${ids.length === 1 ? 'campo' : 'campos'} del formulario.`; $('#' + ids[0]).focus(); return; }

    // ⚠ Prototipo: en producción se valida en el servidor y el pedido se confirma por webhook de la pasarela.
    const id = 'VW-' + Date.now().toString(36).toUpperCase().slice(-6);
    const ship = shipFor(form.prov.value, form.mode.value) || 0;
    const total = subtotal() + ship;
    const lines = [...cart].map(([s, q]) => `• ${q} × ${bySku(s).nombre} ${K(bySku(s).puffs)} (${fmt(bySku(s).precio * q)})`).join('\n');
    const msg = `Hola VAWHITE, quiero confirmar mi pedido ${id}:\n${lines}\nEnvío: ${ship ? fmt(ship) : 'Gratis/retiro'}\nTotal: ${fmt(total)}\nEntrega: ${form.mode.value === 'retiro' ? 'Retiro en tienda' : `${v('co-city')}, ${form.prov.value}`}\nPago: ${form.pay.value}`;
    track('generate_lead', { currency: 'USD', value: total, order_ref: id });
    cartView = 'done'; renderCart();
    $('#cart-body').innerHTML = `
      <div class="done">
        <div class="done__check" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="none" stroke="#2DD4BF" stroke-width="2.5"/><path d="m15 27 7 7 15-16" fill="none" stroke="#8BF0FA" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <h3 tabindex="-1">¡Pedido ${id} listo para confirmar!</h3>
        <p>Total: <b>${fmt(total)}</b>. Un asesor confirmará el pago y la entrega. Ten tu cédula a mano.</p>
        <pre class="done__msg">${esc(msg)}</pre>
        <p class="summary-note">Prototipo: el pedido aún no se guarda en un servidor. Número de WhatsApp <span class="pending">[PENDIENTE]</span>.</p>
      </div>`;
    $('#cart-foot').innerHTML = `
      <a class="btn btn--primary" href="https://wa.me/${(VW.WHATSAPP || '').replace(/\D/g, '')}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" data-wa="checkout">Enviar pedido por WhatsApp ${ICON.arrow}</a>
      <button class="btn btn--secondary" type="button" id="co-copy">Copiar resumen</button>`;
    $('#co-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(msg); showToast('Resumen copiado'); } catch { showToast('No se pudo copiar'); } });
    cart.clear(); store.set('vw_cart', []); syncBadges();
    $('#cart-body .done h3').focus();
    VW.fx && VW.fx.burst(innerWidth / 2, innerHeight / 3, 40);
  }

  function addToCart(sku, srcEl) {
    cart.set(sku, (cart.get(sku) || 0) + 1);
    if (cartView === 'done') cartView = 'cart';
    renderCart();
    const p = bySku(sku);
    live.textContent = `${p.nombre} agregado al carrito. ${count()} productos, ${fmt(subtotal())}.`;
    showToast(`${p.nombre} agregado`);
    ['#cart-count', '#vape-cta-count'].forEach((s) => { const b = $(s); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    const cta = $('#vape-cta'); cta.classList.remove('is-hit'); void cta.offsetWidth; cta.classList.add('is-hit');
    if (srcEl && VW.fx) { const r = srcEl.getBoundingClientRect(); VW.fx.fly(r.left + r.width / 2, r.top + r.height / 2, p.c1); if (p.xmas) VW.fx.burst(r.left + r.width / 2, r.top, 18, true); }
    VW.vapi && VW.vapi.react('happy');
    track('add_to_cart', { currency: 'USD', value: p.precio, items: [{ item_id: sku, item_name: p.nombre, price: p.precio, quantity: 1 }] });
  }
  VW.cart = { add: addToCart, open: () => openCart($('#vape-cta')), count, subtotal, openQV: (s) => openQV(s), bySku };

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add, add); if (add.hasAttribute('data-from-qv')) closeQV(); return; }
    const q = e.target.closest('[data-qv]'); if (q) { e.preventDefault(); openQV(q.dataset.qv, q); track('select_item', { items: [{ item_id: q.dataset.qv }] }); return; }
    const art = e.target.closest('.pcard__art'); if (art) { const c = art.closest('[data-sku]'); openQV(c.dataset.sku, $('[data-qv]', c)); return; }
    const inc = e.target.closest('[data-inc]'); if (inc) { cart.set(inc.dataset.inc, cart.get(inc.dataset.inc) + 1); renderCart(); return; }
    const dec = e.target.closest('[data-dec]');
    if (dec) {
      const s = dec.dataset.dec, n = cart.get(s) - 1;
      n > 0 ? cart.set(s, n) : (cart.delete(s), track('remove_from_cart', { items: [{ item_id: s }] }));
      renderCart(); $('#cart-drawer').focus(); return;
    }
    const wa = e.target.closest('[data-wa]');
    if (wa) { track('whatsapp_click', { location: wa.dataset.wa }); if (wa.getAttribute('href') === '#' && VW.wa) { e.preventDefault(); VW.wa.toggle(wa); } }
  });

  /* ---------- Carrusel de lanzamientos ---------- */
  const launches = [...VW.products.filter((p) => p.puffs >= 20000), ...VW.premium.slice(0, 2)];
  const vp = $('#carousel-viewport'), dots = $('#carousel-dots');
  vp.innerHTML = launches.map((p, i) => `
    <div class="slide" style="--halo:${p.c1}" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${launches.length}: ${esc(p.nombre)}">
      <div class="slide__copy">
        <span class="eyebrow">${p.xmas ? 'Edición Navidad' : 'Nuevo'} · ${K(p.puffs)} puffs</span>
        <h3>${esc(p.nombre)}</h3>
        <p style="color:var(--text-muted)">${p.notas.map(esc).join(' · ')}. ${p.coil}, pantalla de batería y líquido, carga USB-C.</p>
        <ul class="specs">
          <li><span>Puffs</span><b>${p.puffs.toLocaleString('es-EC')}</b></li>
          <li><span>Batería</span><b>${p.mah} mAh</b></li>
          <li><span>Por 1.000</span><b>${fmt(VW.perK(p))}</b></li>
        </ul>
        <div class="slide__cta">
          <button class="btn btn--primary" type="button" data-add="${p.sku}">Agregar · ${fmt(p.precio)}</button>
          <button class="btn btn--secondary" type="button" data-qv="${p.sku}">Ver ficha</button>
        </div>
      </div>
      <div class="slide__art">${VW.art(p, { k: 's' })}</div>
    </div>`).join('');
  dots.innerHTML = launches.map((p, i) => `<button class="dot" type="button" aria-label="Ir a ${esc(p.nombre)}" ${i === 0 ? 'aria-current="true"' : ''}></button>`).join('');
  const slides = $$('.slide', vp);
  slides[0].classList.add('is-active');
  let idx = 0, autoplay = !reduceMotion.matches, hoverPause = false;
  const goTo = (i) => { idx = (i + slides.length) % slides.length; vp.scrollTo({ left: slides[idx].offsetLeft - vp.offsetLeft, behavior: reduceMotion.matches ? 'auto' : 'smooth' }); };
  const cio = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting && en.intersectionRatio > .6) {
      idx = slides.indexOf(en.target);
      slides.forEach((s, j) => s.classList.toggle('is-active', j === idx));
      $$('.dot', dots).forEach((d, j) => j === idx ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
    }
  }), { root: vp, threshold: [.6] });
  slides.forEach((s) => cio.observe(s));
  $$('.dot', dots).forEach((d, i) => d.addEventListener('click', () => goTo(i)));
  $('#carousel-prev').addEventListener('click', () => goTo(idx - 1));
  $('#carousel-next').addEventListener('click', () => goTo(idx + 1));
  const playBtn = $('#carousel-play');
  const syncPlay = () => {
    playBtn.setAttribute('aria-pressed', !autoplay);
    playBtn.setAttribute('aria-label', autoplay ? 'Pausar carrusel' : 'Reproducir carrusel');
    playBtn.innerHTML = autoplay
      ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="6" width="3.5" height="12" rx="1"/><rect x="13.5" y="6" width="3.5" height="12" rx="1"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  };
  playBtn.addEventListener('click', () => { autoplay = !autoplay; syncPlay(); });
  syncPlay();
  const carousel = $('#carousel');
  ['mouseenter', 'focusin'].forEach((ev) => carousel.addEventListener(ev, () => (hoverPause = true)));
  ['mouseleave', 'focusout'].forEach((ev) => carousel.addEventListener(ev, () => (hoverPause = false)));
  setInterval(() => { if (autoplay && !hoverPause && !document.hidden && !document.body.classList.contains('gated')) goTo(idx + 1); }, 6000);
  vp.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') goTo(idx + 1); if (e.key === 'ArrowLeft') goTo(idx - 1); });

  /* ---------- Edición Navidad (render; animaciones en season.js) ---------- */
  $('#xmas-grid').innerHTML = VW.premium.map((p, i) => `
    <article class="gift reveal" data-sku="${p.sku}" style="--halo:${p.c1};--halo2:${p.c2};--d:${i * 70}ms;--tilt:${[-2, 1.5, -1, 2][i]}deg">
      <div class="gift__box">
        <div class="gift__art">${VW.art(p, { k: 'x' })}</div>
        <div class="gift__wrap" aria-hidden="true"><span class="gift__rib-v"></span><span class="gift__rib-h"></span><span class="gift__bow"><i></i><i></i></span><span class="gift__tag">Ábreme</span></div>
      </div>
      <div class="gift__info">
        <span class="card__chip card__chip--gold">${K(p.puffs)} puffs · Premium</span>
        <h3><a href="#navidad" data-qv="${p.sku}">${esc(p.nombre)}</a></h3>
        <p class="notes">${p.notas.map(esc).join(' · ')}</p>
        ${specRow(p)}
        <div class="card__foot">
          <p class="price">${fmt(p.precio)}<small>${fmt(VW.perK(p))} por 1.000 puffs</small></p>
          <button class="btn btn--gold" type="button" data-add="${p.sku}" aria-label="Agregar ${esc(p.nombre)} al carrito">${ICON.plus}<span>Agregar</span></button>
        </div>
      </div>
    </article>`).join('');

  /* ---------- Marquee ---------- */
  $('#marquee-pause').addEventListener('click', (e) => {
    const m = $('#marquee'), paused = m.classList.toggle('is-paused');
    e.currentTarget.setAttribute('aria-pressed', paused);
    e.currentTarget.setAttribute('aria-label', paused ? 'Reanudar cinta de beneficios' : 'Pausar cinta de beneficios');
  });

  /* ---------- Revelado ---------- */
  rio = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => rio.observe(el));

  if (fine.matches) {
    $$('.value').forEach((v) => v.addEventListener('pointermove', (e) => {
      const r = v.getBoundingClientRect();
      v.style.setProperty('--mx', `${e.clientX - r.left}px`);
      v.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  /* ---------- Reseñas (solo reales; sin testimonios inventados) ---------- */
  const reviews = store.get('vw_reviews', []);
  let VERIFIED = []; // reseñas reales: data/reviews.json (ver data/README-resenas.md)
  function renderReviews() {
    const n = VERIFIED.length;
    const avg = n ? VERIFIED.reduce((a, r) => a + r.stars, 0) / n : 0;
    $('#rev-score').innerHTML = n
      ? `<b>${avg.toFixed(1).replace('.', ',')}</b><span class="stars" style="--v:${avg}" aria-hidden="true"></span><small>${n} reseñas verificadas</small>`
      : `<span class="stars" style="--v:0" aria-hidden="true"></span><small>Aún sin reseñas verificadas</small>`;
    const real = VERIFIED.map((r, i) => {
      const p = r.product && bySku(r.product);
      return `
      <article class="review review--real reveal" style="--d:${Math.min(i, 5) * 60}ms">
        <span class="stars" style="--v:${+r.stars || 0}" role="img" aria-label="${+r.stars || 0} de 5 estrellas"></span>
        <p>${esc(r.text)}</p>
        ${p ? `<button type="button" class="review__product" data-qv="${p.sku}"><span class="review__thumb">${VW.art(p, { k: 'rv' + i, alt: '' })}</span>${esc(p.nombre)} · ${K(p.puffs)}</button>` : ''}
        <footer><span class="review__avatar" aria-hidden="true">${esc((r.name || '?').trim().charAt(0).toUpperCase())}</span><span><b>${esc(r.name || 'Cliente')}</b>${r.city ? ' · ' + esc(r.city) : ''}<br><small>${r.date ? esc(new Date(r.date + 'T12:00:00').toLocaleDateString('es-EC', { day: 'numeric', month: 'short', year: 'numeric' })) + ' · ' : ''}${r.verified ? 'Compra verificada' : 'Opinión sobre el catálogo'}${r.source ? ' · ' + esc(r.source) : ''}</small></span></footer>
      </article>`;
    }).join('');
    const mine = reviews.map((r) => `
      <article class="review review--pending">
        <span class="stars" style="--v:${r.stars}" role="img" aria-label="${r.stars} de 5 estrellas"></span>
        <p>${esc(r.text)}</p>
        <footer><b>${esc(r.name)}</b><span>Pendiente de verificación</span></footer>
      </article>`).join('');
    const demo = [1, 2, 3].map((i) => `
      <article class="review review--demo reveal" style="--d:${i * 60}ms" aria-label="Espacio reservado para una reseña verificada">
        <span class="review__demo">Espacio reservado</span>
        <span class="stars" style="--v:5" aria-hidden="true"></span>
        <p>Aquí se mostrará la opinión de un comprador verificado sobre sabor, duración y entrega, publicada tras recibir su pedido.</p>
        <footer><span class="review__avatar" aria-hidden="true"></span><span>Comprador verificado · ciudad</span></footer>
      </article>`).join('');
    $('#reviews').innerHTML = mine + real + (VERIFIED.length ? '' : demo);
    $$('#reviews .reveal').forEach((el) => rio.observe(el));
  }
  $('#rev-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget, errs = {};
    if (f.name.value.trim().length < 1) errs['rv-name'] = 'Escribe tu nombre o inicial.';
    if (f.order.value.trim().length < 4) errs['rv-order'] = 'Escribe tu número de pedido (por ejemplo VW-AB12CD).';
    if (f.text.value.trim().length < 10) errs['rv-text'] = 'Cuéntanos un poco más (mínimo 10 caracteres).';
    $$('.err', f).forEach((el) => (el.textContent = ''));
    Object.entries(errs).forEach(([id, m]) => ($('#' + id + '-err').textContent = m));
    if (Object.keys(errs).length) { $('#' + Object.keys(errs)[0]).focus(); return; }
    reviews.unshift({ name: f.name.value.trim().slice(0, 40), stars: +f.stars.value, text: f.text.value.trim().slice(0, 400) });
    store.set('vw_reviews', reviews.slice(0, 5));
    f.reset(); renderReviews();
    live.textContent = 'Gracias. Tu reseña se publicará cuando verifiquemos la compra.';
    showToast('Reseña enviada a verificación');
  });

  /* ---------- HERO: niebla + volutas de vapor que salen de la gota ---------- */
  const canvas = $('#fog'), ctx = canvas.getContext('2d');
  const mediaBtn = $('#media-toggle');
  const mono = $('.hero__mono');
  const conn = navigator.connection || {};
  const lowData = conn.saveData || /(^|-)?(2g|3g)$/.test(conn.effectiveType || '');
  let running = false, raf = 0, userPaused = false, visible = true, last = 0, elapsed = 0;
  const fog = Array.from({ length: 16 }, (_, i) => ({
    x: Math.random(), y: .3 + Math.random() * .65, r: .16 + Math.random() * .3,
    vx: (.004 + Math.random() * .01) * (i % 2 ? 1 : -1), a: .04 + Math.random() * .07, depth: .4 + Math.random() * .8,
    c: i % 5 === 0 ? '139,240,250' : i % 6 === 0 ? '45,212,191' : '205,222,228', ph: Math.random() * 6.28,
  }));
  const wisps = [], rings = [];
  let ringT = 3;
  const motes = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), s: .6 + Math.random() * 1.4, v: .004 + Math.random() * .01, ph: Math.random() * 6.28 }));
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let drop = { x: 0, y: 0, u: 1 };
  function sizeCanvas() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(canvas.clientWidth * dpr * .6);
    canvas.height = Math.round(canvas.clientHeight * dpr * .6);
    const r = mono.getBoundingClientRect(), c = canvas.getBoundingClientRect();
    const sx = canvas.width / (c.width || 1), sy = canvas.height / (c.height || 1);
    drop = { x: (r.left - c.left + r.width * .5) * sx, y: (r.top - c.top + r.height * .25) * sy, u: r.width * sx / 100 };
  }
  function draw(t, dt) {
    const w = canvas.width, h = canvas.height, s = t / 1000;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of fog) {
      const x = ((p.x + p.vx * s) % 1.4 + 1.4) % 1.4 - .2 + pointer.x * .02 * p.depth;
      const y = p.y + Math.sin(s * .25 + p.ph) * .03 + pointer.y * .015 * p.depth;
      const r = p.r * Math.max(w, h) * (1 + Math.sin(s * .2 + p.ph) * .08);
      const g = ctx.createRadialGradient(x * w, y * h, 0, x * w, y * h, r);
      g.addColorStop(0, `rgba(${p.c},${p.a})`); g.addColorStop(1, `rgba(${p.c},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    // volutas: nacen en la gota del monograma y suben ondulando
    const dx = drop.x - pointer.x * 14 * (w / canvas.clientWidth), dy = drop.y - pointer.y * 10 * (h / canvas.clientHeight);
    if (s > 2.2 && wisps.length < 28 && Math.random() < dt * 8) wisps.push({ x: dx, y: dy, vx: (Math.random() - .5) * 10, vy: -(16 + Math.random() * 18) * drop.u, r: drop.u * 2, life: 0, max: 3.5 + Math.random() * 2.5, ph: Math.random() * 6.28 });
    for (let i = wisps.length - 1; i >= 0; i--) {
      const p = wisps[i];
      p.life += dt;
      if (p.life > p.max) { wisps.splice(i, 1); continue; }
      const k = p.life / p.max;
      p.x += (p.vx + Math.sin(p.life * 1.6 + p.ph) * 12 * drop.u) * dt;
      p.y += p.vy * dt;
      p.r += drop.u * 3.4 * dt;
      const a = Math.sin(Math.PI * k) * .17;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(190,248,252,${a})`); g.addColorStop(1, 'rgba(190,248,252,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    for (const m of motes) {
      const y = ((m.y - m.v * s) % 1 + 1) % 1;
      const x = m.x + Math.sin(s * .5 + m.ph) * .01 + pointer.x * .03;
      ctx.fillStyle = `rgba(139,240,250,${.18 + Math.sin(s * 2 + m.ph) * .12})`;
      ctx.fillRect(x * w, y * h, m.s, m.s);
    }
    const lx = (Math.sin(s * .35) * .5 + .5) * .5 + .45;
    const lg = ctx.createRadialGradient(lx * w, .42 * h, 0, lx * w, .42 * h, w * .24);
    lg.addColorStop(0, 'rgba(139,240,250,.11)'); lg.addColorStop(1, 'rgba(139,240,250,0)');
    ctx.fillStyle = lg; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    mono.style.transform = `translate3d(${pointer.x * -14}px, ${pointer.y * -10}px, 0) rotate(${pointer.x * -1.2}deg)`;
    for (let i = 0; i < floatEls.length; i++) { const d = FLOATS[i][3]; floatEls[i].style.transform = `translate3d(${(pointer.x * -40 * d).toFixed(1)}px, ${(pointer.y * -30 * d).toFixed(1)}px, 0)`; }
    // Anillos de vapor: de vez en cuando sale un aro desde la gota
    if (s > 3 && (ringT -= dt) <= 0) { ringT = 2.6 + Math.random() * 2.4; rings.push({ x: dx, y: dy, r: drop.u * 2.5, life: 0, max: 3.2 }); }
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.life += dt; if (r.life > r.max) { rings.splice(i, 1); continue; }
      const k = r.life / r.max, e = 1 - Math.pow(1 - k, 3);
      ctx.strokeStyle = `rgba(200,248,252,${(1 - k) * .35})`; ctx.lineWidth = Math.max(1, drop.u * 1.6 * (1 - k * .6));
      ctx.beginPath(); ctx.ellipse(r.x + Math.sin(k * 4) * drop.u * 3, r.y - e * drop.u * 60, r.r + e * drop.u * 14, (r.r + e * drop.u * 14) * .34, 0, 0, 6.283); ctx.stroke();
    }
  }
  function loop(now) { const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; elapsed += dt * 1000; draw(elapsed, dt); raf = requestAnimationFrame(loop); }
  function play() { if (running || userPaused || !visible || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function setMediaUI(paused) {
    mediaBtn.setAttribute('aria-pressed', paused);
    $('.i-pause', mediaBtn).hidden = paused; $('.i-play', mediaBtn).hidden = !paused;
    $('span', mediaBtn).textContent = paused ? 'Reproducir animación' : 'Pausar animación';
    mono.style.setProperty('--ps', paused ? 'paused' : 'running');
    document.body.classList.toggle('hero-paused', paused);
    try { paused ? mono.pauseAnimations() : mono.unpauseAnimations(); } catch {}
  }
  // Mini vapes flotando en el fondo del hero (profundidad = tamaño + desenfoque + parallax)
  const floats = $('#hero-floats');
  const FLOATS = [['DES-30K-02', 74, 18, 1.0, 0], ['DES-5K-01', 58, 70, .55, 1], ['NAV-30K-01', 86, 74, .75, 2], ['DES-10K-01', 52, 14, .45, 3]];
  floats.innerHTML = FLOATS.map(([sku, x, y, d, i]) => `<div class="hero__float" style="--x:${x}%;--y:${y}%;--d:${d};--i:${i}"><div class="hero__float-in">${VW.art(bySku(sku), { k: 'hf' + i, alt: '' })}</div></div>`).join('');
  const floatEls = $$('.hero__float', floats);
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return; heroStarted = true;
    sizeCanvas(); draw(0, 0);
    if (reduceMotion.matches || lowData) { userPaused = true; setMediaUI(true); return; }
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? play() : stop(); }).observe($('.hero'));
    if (fine.matches) $('.hero').addEventListener('pointermove', (e) => { pointer.tx = e.clientX / innerWidth - .5; pointer.ty = e.clientY / innerHeight - .5; });
    (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(play);
  }
  mediaBtn.addEventListener('click', () => {
    userPaused = !userPaused; setMediaUI(userPaused);
    userPaused ? stop() : play();
    track(userPaused ? 'hero_video_pause' : 'hero_video_play', { percent_viewed: Math.round((elapsed / 12000 % 1) * 100) });
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  addEventListener('resize', () => { sizeCanvas(); if (!running) draw(elapsed, 0); }, { passive: true });

  /* ---------- Cookies ---------- */
  const banner = $('#cookie-banner');
  const setDockOffset = () => root.style.setProperty('--wa-offset', banner.hidden ? '0px' : `${banner.offsetHeight + 12}px`);
  function maybeShowCookies(force) {
    if (!force && cookie.get('vw_consent')) return;
    banner.hidden = false; requestAnimationFrame(setDockOffset);
  }
  $$('[data-consent]', banner).forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.consent;
    cookie.set('vw_consent', v, 180);
    gtag('consent', 'update', { analytics_storage: v, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    banner.classList.add('is-leaving');
    setTimeout(() => { banner.hidden = true; banner.classList.remove('is-leaving'); setDockOffset(); }, 300);
  }));
  $('#cookie-settings').addEventListener('click', (e) => { e.preventDefault(); maybeShowCookies(true); });
  addEventListener('resize', setDockOffset, { passive: true });

  /* ---------- Arranque ---------- */
  renderCatalog();
  renderCart();
  renderReviews();
  fetch('data/reviews.json', { cache: 'no-cache' }).then((r) => r.ok ? r.json() : []).then((list) => {
    if (!Array.isArray(list)) return;
    VERIFIED = list.filter((r) => r && r.text && r.stars >= 1 && r.stars <= 5);
    if (VERIFIED.length) renderReviews();
  }).catch(() => {});
  function boot() {
    startHero();
    maybeShowCookies();
    VW.ready = true;
    document.dispatchEvent(new CustomEvent('vw:ready'));
  }
  if (cookie.get('vw_age') === '1') { root.classList.remove('needs-gate'); setTimeout(boot); }
  else openGate();
})();
