/* VAWHITE · efectos (vapor, chispas), Navidad (nieve, luces, adornos, cuenta regresiva) y promos automáticas. */
(() => {
  'use strict';
  const VW = window.VW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* =====================================================================
     FX: un solo canvas fijo para vapor y chispas (sprites pre-renderizados)
     ===================================================================== */
  const cv = $('#fx'), cx = cv.getContext('2d');
  const sprite = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(225,252,255,.9)'); gr.addColorStop(.45, 'rgba(190,245,250,.35)'); gr.addColorStop(1, 'rgba(190,245,250,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c;
  })();
  const parts = [];
  const emitters = new Set();
  let running = false, last = 0;
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
  size(); addEventListener('resize', size, { passive: true });

  function puff(x, y, o = {}) {
    if (parts.length > 160) return;
    parts.push({ t: 'puff', x, y, vx: o.vx ?? (Math.random() - .5) * 14, vy: o.vy ?? -(18 + Math.random() * 22), r: o.r ?? 6, gr: o.gr ?? 26, life: 0, max: o.max ?? 1.6 + Math.random(), a: o.a ?? .5, ph: Math.random() * 6.28 });
    start();
  }
  const COLORS = ['#F4C95D', '#E63946', '#2D9A4E', '#8BF0FA', '#FFFFFF'];
  function burst(x, y, n = 24, festive = false) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260;
      parts.push({ t: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140, life: 0, max: .9 + Math.random() * .7, rot: Math.random() * 6, vr: (Math.random() - .5) * 14, s: 3 + Math.random() * 4, c: festive ? COLORS[i % COLORS.length] : (i % 2 ? '#8BF0FA' : '#2DD4BF'), star: festive && i % 3 === 0 });
    }
    start();
  }
  function fly(x, y, color) {
    if (reduce) return;
    const t = $('#vape-cta .vape-cta__device').getBoundingClientRect();
    parts.push({ t: 'fly', x0: x, y0: y, x1: t.left + t.width / 2, y1: t.top + t.height * .3, life: 0, max: .7, c: color });
    start();
  }
  function star(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5, rr = i % 2 ? r * .45 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
  }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    cx.clearRect(0, 0, cv.width, cv.height);
    if (!document.hidden) emitters.forEach((fn) => fn(dt));
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life += dt;
      if (p.life >= p.max) {
        if (p.t === 'fly') { for (let k = 0; k < 6; k++) puff(p.x1, p.y1, { vx: (Math.random() - .5) * 60, vy: -(20 + Math.random() * 40), r: 5, gr: 30, max: 1.1, a: .55 }); burst(p.x1, p.y1, 10); }
        parts.splice(i, 1); continue;
      }
      const k = p.life / p.max;
      if (p.t === 'puff') {
        p.x += (p.vx + Math.sin(p.life * 2.2 + p.ph) * 10) * dt; p.y += p.vy * dt; p.r += p.gr * dt; p.vy *= .995;
        cx.globalAlpha = Math.sin(Math.PI * Math.min(1, k * 1.2)) * p.a * (1 - k * .4);
        cx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      } else if (p.t === 'spark') {
        p.vy += 520 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        cx.globalAlpha = 1 - k; cx.fillStyle = p.c;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot);
        p.star ? star(cx, p.s * 1.4) : cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        cx.restore();
      } else if (p.t === 'fly') {
        const e = 1 - Math.pow(1 - k, 3); // ease-out cúbico
        const mx = (p.x0 + p.x1) / 2, my = Math.min(p.y0, p.y1) - 120;
        const x = (1 - e) * (1 - e) * p.x0 + 2 * (1 - e) * e * mx + e * e * p.x1;
        const y = (1 - e) * (1 - e) * p.y0 + 2 * (1 - e) * e * my + e * e * p.y1;
        cx.globalAlpha = 1; cx.fillStyle = p.c;
        cx.beginPath(); cx.arc(x, y, 9 - k * 4, 0, 6.283); cx.fill();
        cx.globalAlpha = .5; cx.drawImage(sprite, x - 18, y - 18, 36, 36);
        if (Math.random() < .5) puff(x, y, { vx: 0, vy: -10, r: 3, gr: 14, max: .6, a: .35 });
      }
    }
    cx.globalAlpha = 1;
    if (parts.length || emitters.size) requestAnimationFrame(frame); else running = false;
  }
  function start() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
  VW.fx = { puff, burst, fly, addEmitter: (fn) => { if (!reduce) { emitters.add(fn); start(); } }, removeEmitter: (fn) => emitters.delete(fn), reduce };

  /* ---------- Botón de pedido con forma de vape: humo continuo ---------- */
  const cta = $('#vape-cta');
  let ctaAcc = 0;
  VW.fx.addEmitter((dt) => {
    if (!VW.ready) return;
    ctaAcc += dt;
    const every = cta.matches(':hover,:focus-visible') ? .08 : .32;
    if (ctaAcc < every) return; ctaAcc = 0;
    const r = $('.vape-cta__device', cta).getBoundingClientRect();
    if (!r.width) return;
    puff(r.left + r.width / 2 + (Math.random() - .5) * 4, r.top + r.height * .04, { vx: (Math.random() - .5) * 12, vy: -(22 + Math.random() * 18), r: 4, gr: 22, max: 1.8 + Math.random(), a: .42 });
  });

  /* =====================================================================
     NAVIDAD
     ===================================================================== */
  // Luces: bombillos a lo largo del cable
  const lightsSvg = $('.xmas__lights'), path = $('.xmas__lights path'), bulbs = $('#bulbs');
  function buildLights() {
    const W = Math.max(320, lightsSvg.clientWidth), span = W < 600 ? 110 : 160, n = Math.ceil(W / span);
    lightsSvg.setAttribute('viewBox', `0 0 ${W} 60`);
    let d = 'M0 6';
    for (let i = 0; i < n; i++) { const x0 = (i * W) / n, x1 = ((i + 1) * W) / n; d += ` Q${(x0 + x1) / 2} 40 ${x1} 6`; }
    path.setAttribute('d', d);
    const L = path.getTotalLength(), per = W < 600 ? 3 : 4, count = n * per, cols = ['#E63946', '#F4C95D', '#2D9A4E', '#8BF0FA'];
    bulbs.innerHTML = Array.from({ length: count }, (_, i) => {
      const pt = path.getPointAtLength((i + .5) * (L / count));
      return `<g transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})"><rect x="-3" y="0" width="6" height="5" rx="1" fill="#4A4D52"/><ellipse class="bulb" cx="0" cy="12" rx="5" ry="8" fill="${cols[i % 4]}" style="--dl:${((i * 0.37) % 2).toFixed(2)}s;--t:${(1.1 + (i % 5) * .25).toFixed(2)}s;color:${cols[i % 4]}"/></g>`;
    }).join('');
  }
  if (lightsSvg) { buildLights(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildLights, 150); }, { passive: true }); }

  // Adornos colgantes: tintinean al pasar el cursor o al tocarlos
  $$('.orn').forEach((o) => {
    const jingle = () => { if (reduce) return; o.classList.remove('is-jingle'); void o.offsetWidth; o.classList.add('is-jingle'); const r = o.querySelector('i').getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 8, true); };
    o.addEventListener('pointerenter', jingle);
    o.addEventListener('click', jingle);
  });

  // Regalos: se abren con hover/foco; en táctil se abren solos al aparecer
  $$('.gift').forEach((g) => {
    const open = () => { if (!g.classList.contains('is-open')) { g.classList.add('is-open'); if (!reduce) { const r = $('.gift__box', g).getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .3, 14, true); } } };
    if (fine) { g.addEventListener('pointerenter', open); g.addEventListener('pointerleave', () => g.classList.remove('is-open')); }
    g.addEventListener('focusin', open);
    $('.gift__box', g).addEventListener('click', open);
  });
  if (!fine) {
    const gio = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { const g = en.target; setTimeout(() => g.classList.add('is-open'), 500 + [...g.parentNode.children].indexOf(g) * 250); gio.unobserve(g); }
    }), { threshold: .6 });
    $$('.gift').forEach((g) => gio.observe(g));
  }

  // Cuenta regresiva real a Navidad (fecha del calendario, no urgencia falsa)
  const cd = $('#countdown');
  const xmasDate = () => { const n = new Date(); let d = new Date(n.getFullYear(), 11, 25); if (n > new Date(n.getFullYear(), 11, 26)) d = new Date(n.getFullYear() + 1, 11, 25); return d; };
  let lastVals = {};
  function tick() {
    const diff = xmasDate() - new Date();
    if (diff <= 0) { cd.innerHTML = '<span class="countdown__label">¡Feliz Navidad!</span>'; return; }
    const v = { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
    for (const k in v) {
      const el = cd.querySelector(`[data-u="${k}"]`); if (!el) continue;
      const txt = String(v[k]).padStart(2, '0');
      if (lastVals[k] !== txt) { el.textContent = txt; if (lastVals[k] !== undefined && !reduce) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); } lastVals[k] = txt; }
    }
  }
  tick(); setInterval(tick, 1000);
  cd.setAttribute('aria-label', `Faltan ${Math.ceil((xmasDate() - new Date()) / 864e5)} días para Navidad`);

  // Nieve (canvas de la sección, solo cuando está visible)
  const sc = $('#snow'), sx = sc.getContext('2d');
  const flakes = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random(), r: .8 + Math.random() * 2.4, v: .02 + Math.random() * .05, sw: Math.random() * 6.28, a: .35 + Math.random() * .5 }));
  let snowOn = false, sLast = 0, wind = 0;
  const sSize = () => { sc.width = sc.clientWidth; sc.height = sc.clientHeight; };
  function snowDraw(t, dt) {
    sx.clearRect(0, 0, sc.width, sc.height);
    wind += ((Math.sin(t / 4000) * .02) - wind) * dt;
    for (const f of flakes) {
      f.y += f.v * dt * (1 + f.r * .2); f.sw += dt;
      if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
      const x = ((f.x + Math.sin(f.sw) * .006 + wind * f.y) % 1 + 1) % 1;
      sx.globalAlpha = f.a; sx.fillStyle = '#fff';
      sx.beginPath(); sx.arc(x * sc.width, f.y * sc.height, f.r, 0, 6.283); sx.fill();
    }
  }
  function snowLoop(now) { if (!snowOn) return; const dt = Math.min(.05, (now - sLast) / 1000 || 0); sLast = now; snowDraw(now, dt); requestAnimationFrame(snowLoop); }
  sSize(); addEventListener('resize', sSize, { passive: true });
  if (reduce) snowDraw(0, 0);
  else new IntersectionObserver(([en]) => { snowOn = en.isIntersecting; if (snowOn) { sLast = performance.now(); requestAnimationFrame(snowLoop); } }).observe($('#navidad'));

  /* =====================================================================
     PROMOS AUTOMÁTICAS (sin urgencia falsa; pausables; máx. 4 por sesión)
     ===================================================================== */
  const host = $('#promos');
  const PICON = {
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12M12 9C9 9 7 7.5 8 5.5S11 5 12 9Zm0 0c3 0 5-1.5 4-3.5S13 5 12 9Z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7Z"/></svg>',
    recycle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 19H4l3-5M17 19h3l-3-5M9 5l3-3 3 5M8.5 13 12 7l3.5 6M6 19h12"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
  };
  const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  let shown = +(ss.get('vw_promo_n') || 0), pIdx = shown % VW.promos.length, current = null, timer = null;
  const DURATION = 9000;
  const busy = () => document.body.classList.contains('gated') || document.body.style.overflow === 'hidden' || !$('#vapi-chat').hidden || !$('#cookie-banner').hidden;
  function showPromo() {
    if (ss.get('vw_promo_off') || shown >= 4 || current) return;
    if (busy() || document.hidden) { timer = setTimeout(showPromo, 5000); return; }
    const p = VW.promos[pIdx++ % VW.promos.length];
    shown++; ss.set('vw_promo_n', shown);
    const el = document.createElement('div');
    el.className = `promo promo--${p.icon}`;
    el.innerHTML = `
      <span class="promo__icon">${PICON[p.icon]}</span>
      <div class="promo__body"><p class="promo__title">${p.title}</p><p class="promo__text">${p.text}</p>
        <div class="promo__actions"><a class="promo__cta" href="${p.href}">${p.cta} →</a><button type="button" class="promo__off">No mostrar más</button></div></div>
      <button type="button" class="icon-btn promo__close" aria-label="Cerrar promoción"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <span class="promo__timer" aria-hidden="true"></span>`;
    host.appendChild(el);
    current = el;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    VW.track && VW.track('view_promotion', { promotion_id: p.id, promotion_name: p.title });
    let remaining = DURATION, startAt = performance.now(), hideT = setTimeout(hide, remaining);
    const pause = () => { clearTimeout(hideT); remaining -= performance.now() - startAt; el.classList.add('is-paused'); };
    const resume = () => { startAt = performance.now(); hideT = setTimeout(hide, remaining); el.classList.remove('is-paused'); };
    el.addEventListener('pointerenter', pause); el.addEventListener('pointerleave', resume);
    el.addEventListener('focusin', pause); el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) resume(); });
    function hide() {
      clearTimeout(hideT);
      el.classList.remove('is-in'); el.classList.add('is-out');
      setTimeout(() => { el.remove(); current = null; }, 260);
      if (!ss.get('vw_promo_off')) timer = setTimeout(showPromo, 26000);
    }
    $('.promo__close', el).addEventListener('click', hide);
    $('.promo__off', el).addEventListener('click', () => { ss.set('vw_promo_off', '1'); hide(); VW.toast && VW.toast('No mostraremos más promociones en esta visita'); });
    $('.promo__cta', el).addEventListener('click', () => { VW.track && VW.track('select_promotion', { promotion_id: p.id }); if (p.filter && VW.filter) VW.filter(p.filter); hide(); });
  }
  const startPromos = () => { timer = setTimeout(showPromo, 9000); };
  if (VW.ready) startPromos(); else document.addEventListener('vw:ready', startPromos, { once: true });
})();
