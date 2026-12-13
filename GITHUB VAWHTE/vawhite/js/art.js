/* VAWHITE · ilustraciones SVG generadas por código para cada vape.
   Dispositivos genéricos (sin marcas de terceros) + frutas/ingredientes del sabor. */
(() => {
  // Iconos dibujados en una caja de 40×40
  const I = {
    watermelon: `<path d="M1 14a19 19 0 0 0 38 0Z" fill="#2E7D32"/><path d="M4 14a16 16 0 0 0 32 0Z" fill="#E9F5DB"/><path d="M6.5 14a13.5 13.5 0 0 0 27 0Z" fill="#FF4D6D"/><g fill="#1B1B1B"><ellipse cx="13" cy="19" rx="1.2" ry="1.8"/><ellipse cx="20" cy="22" rx="1.2" ry="1.8"/><ellipse cx="27" cy="19" rx="1.2" ry="1.8"/><ellipse cx="17" cy="16.5" rx="1" ry="1.5"/><ellipse cx="23.5" cy="16.5" rx="1" ry="1.5"/></g>`,
    strawberry: `<path d="M20 38C7 31 4 17 10 12c4-3 16-3 20 0 6 5 3 19-10 26Z" fill="#E63946"/><g fill="#FFE8A3"><ellipse cx="14" cy="18" rx=".9" ry="1.3"/><ellipse cx="20" cy="17" rx=".9" ry="1.3"/><ellipse cx="26" cy="18" rx=".9" ry="1.3"/><ellipse cx="17" cy="24" rx=".9" ry="1.3"/><ellipse cx="23" cy="24" rx=".9" ry="1.3"/><ellipse cx="20" cy="30" rx=".9" ry="1.3"/></g><path d="M10 12 15 6l5 4 5-4 5 6-6-1-4 3-4-3Z" fill="#2D9A4E"/>`,
    grape: `<path d="M20 2v7" stroke="#6B4226" stroke-width="2" stroke-linecap="round"/><path d="M21 6c5-4 11-2 11 2-5 1-8 0-11-2Z" fill="#52B788"/><g fill="#8E44EC"><circle cx="13" cy="14" r="5"/><circle cx="22" cy="14" r="5"/><circle cx="30" cy="15" r="4.4"/><circle cx="17" cy="22" r="5"/><circle cx="26" cy="22" r="5"/><circle cx="21" cy="30" r="5"/></g><g fill="#fff" opacity=".35"><circle cx="11.5" cy="12.5" r="1.4"/><circle cx="20.5" cy="12.5" r="1.4"/><circle cx="15.5" cy="20.5" r="1.4"/><circle cx="24.5" cy="20.5" r="1.4"/><circle cx="19.5" cy="28.5" r="1.4"/></g>`,
    blueberry: `<g fill="#3A56D4"><circle cx="14" cy="24" r="9"/><circle cx="27" cy="18" r="8"/></g><g fill="#1E2A78"><path d="m14 18 1.5 2 2.5-.5-1.5 2 1 2.3-2.4-.8-2 1.6.2-2.5-2.2-1.4 2.5-.5Z" transform="translate(0 -1)"/><path d="m27 13 1.3 1.7 2.1-.4-1.2 1.7.8 2-2-.7-1.7 1.3.1-2.1-1.8-1.2 2.1-.4Z"/></g><g fill="#fff" opacity=".3"><circle cx="10.5" cy="21" r="2"/><circle cx="24" cy="15" r="1.8"/></g>`,
    mango: `<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD166"/><stop offset="1" stop-color="#F77F00"/></linearGradient></defs><ellipse cx="20" cy="23" rx="13" ry="15" transform="rotate(-25 20 23)" fill="url(#mg)"/><path d="M24 8c4-6 11-5 13-3-4 4-9 5-13 3Z" fill="#52B788"/><ellipse cx="14" cy="18" rx="3" ry="5" transform="rotate(-25 14 18)" fill="#fff" opacity=".25"/>`,
    peach: `<circle cx="20" cy="23" r="14" fill="#FFAD8A"/><path d="M20 10c-4 6-4 20 0 27" stroke="#F4845F" stroke-width="1.8" fill="none"/><path d="M21 9c3-6 10-6 12-4-4 4-8 5-12 4Z" fill="#52B788"/><circle cx="13" cy="18" r="4" fill="#fff" opacity=".22"/>`,
    lemon: `<path d="M3 21c4-11 30-11 34 0-4 11-30 11-34 0Z" fill="#FFE066"/><path d="M3 21c-1 0-2-1-2 0s1 0 2 0Zm34 0c1 0 2-1 2 0s-1 0-2 0Z" fill="#F4C430"/><ellipse cx="14" cy="17" rx="6" ry="2.5" fill="#fff" opacity=".3"/>`,
    mint: `<path d="M20 37C5 29 5 10 20 3c15 7 15 26 0 34Z" fill="#52B788"/><path d="M20 6v30M20 14l-6-4M20 14l6-4M20 22l-7-4M20 22l7-4M20 30l-6-3M20 30l6-3" stroke="#2D6A4F" stroke-width="1.3" stroke-linecap="round" fill="none"/>`,
    ice: `<rect x="7" y="7" width="26" height="26" rx="6" transform="rotate(12 20 20)" fill="#CFF6FB" fill-opacity=".75" stroke="#fff" stroke-opacity=".9" stroke-width="1.2"/><path d="M13 14l6-2" stroke="#fff" stroke-width="2.2" stroke-linecap="round" transform="rotate(12 20 20)"/>`,
    cherry: `<path d="M12 26C14 14 20 6 28 3M28 26C27 16 28 8 28 3" stroke="#3A5A40" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M28 3c4-1 9 1 9 4-4 1-7 0-9-4Z" fill="#52B788"/><circle cx="12" cy="29" r="8" fill="#C1121F"/><circle cx="28" cy="29" r="8" fill="#9D0208"/><circle cx="9.5" cy="26.5" r="2" fill="#fff" opacity=".35"/><circle cx="25.5" cy="26.5" r="2" fill="#fff" opacity=".3"/>`,
    apple: `<path d="M20 12c-6-4-16-2-16 10 0 9 7 16 11 16 2 0 3-1 5-1s3 1 5 1c4 0 11-7 11-16 0-12-10-14-16-10Z" fill="#E5383B"/><path d="M20 12c0-4 1-7 3-9" stroke="#6B4226" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M22 8c4-5 10-4 12-2-4 4-8 4-12 2Z" fill="#52B788"/><ellipse cx="12" cy="20" rx="3" ry="5" fill="#fff" opacity=".25"/>`,
    cinnamon: `<g transform="rotate(-30 20 20)"><rect x="4" y="13" width="32" height="7" rx="3.5" fill="#A0522D"/><rect x="4" y="21" width="32" height="7" rx="3.5" fill="#8B4513"/><circle cx="6" cy="16.5" r="3" fill="none" stroke="#D2A679" stroke-width="1"/><circle cx="6" cy="24.5" r="3" fill="none" stroke="#D2A679" stroke-width="1"/></g>`,
    pine: `<path d="M4 30 36 12" stroke="#6B4226" stroke-width="1.8" stroke-linecap="round"/><g stroke="#2D6A4F" stroke-width="1.6" stroke-linecap="round"><path d="M10 27l-3-7M10 27l7 1M16 23l-3-7M16 23l7 1M22 20l-3-7M22 20l7 1M28 16l-3-6M28 16l6 1"/></g><g fill="#fff"><circle cx="7" cy="19" r="1.2"/><circle cx="19" cy="14" r="1.2"/><circle cx="30" cy="9" r="1.2"/></g>`,
  };
  const SLOTS = [[8, 150, 1.55, -12], [130, 28, 1.25, 14], [138, 168, 1.0, 8]];

  function device(p, id) {
    const s = p.shape;
    const B = { pen: [80, 46, 40, 160, 20], box: [68, 58, 64, 150, 18], led: [66, 54, 68, 156, 20], screen: [60, 52, 80, 158, 22], pro: [56, 46, 88, 168, 26] }[s];
    const [x, y, w, h, r] = B;
    const cx = x + w / 2;
    const mw = s === 'pen' ? 22 : 30;
    let out = '';
    // boquilla
    out += `<path d="M${cx - mw / 2} ${y + 6} L${cx - mw / 2 + 4} ${y - 22} Q${cx} ${y - 28} ${cx + mw / 2 - 4} ${y - 22} L${cx + mw / 2} ${y + 6} Z" fill="#141518"/>`;
    out += `<rect x="${cx - 6}" y="${y - 24}" width="12" height="3" rx="1.5" fill="#000" opacity=".6"/>`;
    // cuerpo
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#b${id})"/>`;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#s${id})"/>`;
    out += `<rect x="${x + 7}" y="${y + 12}" width="${Math.max(6, w * 0.1)}" height="${h - 40}" rx="4" fill="#fff" opacity=".28"/>`;
    // envoltura navideña
    if (p.xmas) {
      out += `<rect x="${cx - 6}" y="${y}" width="12" height="${h}" fill="#F4C95D"/><rect x="${cx - 6}" y="${y}" width="3" height="${h}" fill="#fff" opacity=".35"/>`;
      out += `<rect x="${x}" y="${y + h - 46}" width="${w}" height="10" fill="#F4C95D"/>`;
      out += `<g transform="translate(${cx} ${y + h - 41})"><path d="M0 0C-18-16-26-2-14 4Z" fill="#E9B949"/><path d="M0 0C18-16 26-2 14 4Z" fill="#E9B949"/><path d="M0 0-8 16M0 0 8 16" stroke="#E9B949" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="#F4C95D"/></g>`;
    }
    // ventana de líquido
    if (s === 'box' || s === 'led' || s === 'pro') {
      const wy = y + h - 58, ww = s === 'pro' ? 14 : 10;
      out += `<rect x="${x + w - ww - 9}" y="${wy}" width="${ww}" height="40" rx="${ww / 2}" fill="#0B0B0C" opacity=".55"/><rect x="${x + w - ww - 9}" y="${wy + 14}" width="${ww}" height="26" rx="${ww / 2}" fill="${p.c2}" opacity=".9"/>`;
    }
    if (s === 'led') out += `<circle cx="${cx}" cy="${y + h - 24}" r="9" fill="none" stroke="#8BF0FA" stroke-width="2.2"/><circle cx="${cx}" cy="${y + h - 24}" r="13" fill="#8BF0FA" opacity=".18"/>`;
    if (p.screen) {
      const sw = w - 26, sx = x + 13, sy = y + 54, sh = 52;
      out += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="9" fill="#06070A"/><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="9" fill="none" stroke="#fff" stroke-opacity=".12"/>`;
      out += `<text x="${sx + sw / 2}" y="${sy + 27}" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="17" fill="#8BF0FA">${p.puffs / 1000}K</text>`;
      out += `<rect x="${sx + 8}" y="${sy + 36}" width="${sw - 16}" height="4" rx="2" fill="#1F2937"/><rect x="${sx + 8}" y="${sy + 36}" width="${(sw - 16) * 0.86}" height="4" rx="2" fill="#2DD4BF"/>`;
      out += `<rect x="${sx + 8}" y="${sy + 43}" width="${sw - 16}" height="4" rx="2" fill="#1F2937"/><rect x="${sx + 8}" y="${sy + 43}" width="${(sw - 16) * 0.7}" height="4" rx="2" fill="${p.c1}"/>`;
    }
    if (s === 'pro') out += `<circle cx="${cx}" cy="${y + 132}" r="10" fill="#0B0B0C" opacity=".45"/><circle cx="${cx}" cy="${y + 132}" r="6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><path d="M${cx} ${y + 124}v4" stroke="#fff" stroke-width="1.5"/>`;
    // rejilla inferior
    out += `<rect x="${cx - 10}" y="${y + h - 8}" width="20" height="2.4" rx="1.2" fill="#000" opacity=".35"/>`;
    // etiqueta de puffs vertical para modelos sin pantalla
    if (!p.screen) out += `<text x="${cx}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="${s === 'pen' ? 12 : 15}" fill="#fff" opacity=".9" transform="rotate(-90 ${cx} ${y + h / 2})">${p.puffs / 1000}K PUFFS</text>`;
    return out;
  }

  function snow(id) {
    const pts = [[22, 40], [178, 70], [30, 110], [170, 210], [60, 22], [150, 130], [16, 200]];
    return pts.map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(${0.6 + (i % 3) * 0.2})" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"><path d="M0-6v12M-5.2-3l10.4 6M-5.2 3l10.4-6"/></g>`).join('');
  }

  window.VW = window.VW || {};
  window.VW.art = function (p, opts = {}) {
    const id = p.sku.replace(/\W/g, '') + (opts.k || '');
    const icons = p.icons.map((k, i) => {
      const [x, y, sc, rot] = SLOTS[i];
      return `<g transform="translate(${x} ${y}) rotate(${rot} 20 20) scale(${sc})" class="fruit f${i}">${I[k].replace(/id="mg"/g, `id="mg${id}"`).replace(/url\(#mg\)/g, `url(#mg${id})`)}</g>`;
    }).join('');
    return `<svg viewBox="0 0 200 240" role="img" aria-label="${opts.alt || `Ilustración: vape desechable ${p.nombre}, ${p.puffs.toLocaleString('es-EC')} puffs`}" class="vape-art">
<defs>
<radialGradient id="h${id}" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="${p.c1}" stop-opacity=".55"/><stop offset=".6" stop-color="${p.c2}" stop-opacity=".12"/><stop offset="1" stop-color="${p.c2}" stop-opacity="0"/></radialGradient>
<linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></linearGradient>
<linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
</defs>
<ellipse cx="100" cy="128" rx="98" ry="110" fill="url(#h${id})"/>
${p.xmas ? snow(id) : ''}
<g class="fruits">${icons}</g>
<ellipse cx="100" cy="226" rx="44" ry="6" fill="#000" opacity=".45"/>
<g class="device">${device(p, id)}</g>
</svg>`;
  };
})();
