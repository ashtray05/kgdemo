/* ============================================================
   BUILD YOUR OWN KIT — options, rules, live SVG preview, price
   ============================================================ */
document.addEventListener('kg:ready', () => {
  const { $, $$, esc, money, toast, cart } = window.KG;
  const B = window.KG_DATA.builder, CFG = window.KG_CONFIG.builder, ADDONS = window.KG_DATA.addons.filter(a => a.builder), PAID_ADDONS = ADDONS.filter(a => a.price > 0);
  const BUNDLE = B.bundleSize, MAX_BUNDLES = B.totalBundles;

  const emptyState = () => ({ metallic: {}, latex: {}, foil: {}, hbd: null, numColor: null, numCount: 2, num1: null, num2: null, streamer: false, streamerColor: null, fairy: {}, addons: {} });
  const requestedEditKey = new URLSearchParams(location.search).get('edit');
  const editingItem = requestedEditKey && cart.items.find(item => item.key === requestedEditKey && item.id === 'custom');
  const editingKey = editingItem && editingItem.builderState ? requestedEditKey : null;
  if (requestedEditKey && !editingItem) toast('This custom kit is no longer in your cart.');
  else if (editingItem && !editingItem.builderState) toast('This saved kit cannot be restored; a new kit will be added instead.');
  const state = editingKey ? JSON.parse(JSON.stringify(editingItem.builderState)) : emptyState();
  state.fairy = state.fairy || {};
  state.addons = state.addons || {};
  B.fairy.forEach(o => { if (state.fairy[o.id] > 1) state.fairy[o.id] = 1; });
  if (state.numCount == null) state.numCount = state.numColor ? (state.num2 ? 2 : 1) : 2;
  if (state.streamer && !state.streamerColor) state.streamerColor = B.streamer.colors[0].id;
  const count = o => Object.keys(o).length;
  const bundles = () => count(state.metallic) + count(state.latex);
  const fairyTotal = () => Object.values(state.fairy).reduce((a, b) => a + b, 0);
  const find = (arr, id) => arr.find(x => x.id === id);

  /* ---------- colour helpers ---------- */
  function mix(hex, t, toBlack) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const tr = toBlack ? 0 : 255;
    r = Math.round(r + (tr - r) * t); g = Math.round(g + (tr - g) * t); b = Math.round(b + (tr - b) * t);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- balloon slots (stable positions) ---------- */
  const rows = [{ y: 202, n: 7, x0: 116, x1: 284, r: 21 }, { y: 230, n: 9, x0: 98, x1: 302, r: 23 }, { y: 257, n: 9, x0: 86, x1: 314, r: 24 }];
  const slots = []; const rand = rng(42);
  rows.forEach((row, ri) => { for (let i = 0; i < row.n; i++) slots.push({ x: row.x0 + (row.x1 - row.x0) * i / (row.n - 1) + (rand() - .5) * 8, y: row.y + (rand() - .5) * 6, r: row.r + (rand() - .5) * 3, row: ri }); });
  const order = Array.from({ length: slots.length }, (_, k) => (k * 7) % slots.length);

  /* ---------- SVG preview ---------- */
  function preview() {
    const defs = {}; let out = '';
    const grad = color => {
      const id = 'g' + color.slice(1);
      if (!defs[id]) defs[id] = `<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${mix(color, .55)}"/><stop offset=".55" stop-color="${color}"/><stop offset="1" stop-color="${mix(color, .25, true)}"/></radialGradient>`;
      return id;
    };
    const lgrad = color => {
      const id = 'l' + color.slice(1);
      if (!defs[id]) defs[id] = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(color, .55)}"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="${mix(color, .3, true)}"/></linearGradient>`;
      return id;
    };

    // wall + floor
    out += `<rect width="400" height="320" fill="url(#wall)"/>`;
    out += `<g opacity=".5">${Array.from({ length: 18 }, (_, i) => `<circle cx="${(i * 53) % 400}" cy="${(i * 37) % 200 + 20}" r="1.6" fill="#fff"/>`).join('')}</g>`;

    // holographic streamer curtain
    if (state.streamer) {
      const r = rng(7), color = find(B.streamer.colors, state.streamerColor).color;
      let s = `<rect x="64" y="20" width="272" height="6" rx="3" fill="url(#holo)" stroke="#9aa" stroke-opacity=".4"/>`;
      for (let x = 66; x < 336; x += 5) {
        const len = 120 + r() * 70, end = 26 + len;
        s += `<line x1="${x}" y1="26" x2="${x}" y2="${end}" stroke="${color}" stroke-width="3.2" stroke-linecap="round" opacity="${.7 + r() * .3}"/><line x1="${x}" y1="26" x2="${x}" y2="${end}" stroke="url(#holo)" stroke-width="1" stroke-linecap="round" opacity=".8"/>`;
      }
      out += s;
    }

    // fairy lights
    const fl = Object.keys(state.fairy).filter(k => state.fairy[k] > 0);
    if (fl.length) {
      const cols = [];
      fl.forEach(id => { const o = find(B.fairy, id); for (let i = 0; i < state.fairy[id]; i++) cols.push(o.colors); });
      let pts = ''; for (let x = 6; x <= 394; x += 4) pts += `${x},${(18 + 7 * Math.sin(x / 17)).toFixed(1)} `;
      out += `<polyline points="${pts}" fill="none" stroke="#6b6b6b" stroke-width="1.2"/>`;
      let bi = 0;
      for (let x = 16; x < 390; x += 26) {
        const y = 18 + 7 * Math.sin(x / 17); const set = cols[x < 200 ? 0 : (cols[1] ? 1 : 0)]; const c = set[bi++ % set.length];
        out += `<circle cx="${x}" cy="${y + 7}" r="8" fill="${c}" opacity=".28"/><circle cx="${x}" cy="${y + 6}" r="3.6" fill="${c}" stroke="#fff" stroke-opacity=".7"/>`;
      }
    }

    // floor
    out += `<rect y="270" width="400" height="50" fill="#F6C6E0"/><rect y="270" width="400" height="3" fill="#EDA9CF"/>`;

    // banner
    if (state.hbd) {
      const c = find(B.hbd, state.hbd).color, gid = lgrad(c);
      out += `<path id="bc" d="M40 58 Q200 100 360 58" fill="none" stroke="#7a7a7a" stroke-width="1" stroke-dasharray="2 2"/>
      <text font-family="Outfit, 'Arial Rounded MT Bold', Arial, sans-serif" font-weight="700" font-size="28" letter-spacing="2" fill="url(#${gid})" stroke="${mix(c, .5, true)}" stroke-width="1.2" paint-order="stroke"><textPath href="#bc" startOffset="50%" text-anchor="middle">HAPPY BIRTHDAY</textPath></text>`;
    }

    // foil balloons
    const foils = Object.keys(state.foil);
    foils.forEach((id, i) => {
      const f = find(B.foil, id), cx = foils.length === 1 ? 200 : (i === 0 ? 150 : 250), cy = 140 + (i ? -8 : 4), s = 25, gid = grad(f.color);
      out += `<line x1="${cx}" y1="${cy + s}" x2="${cx + (i ? -12 : 10)}" y2="205" stroke="#8a8a8a" stroke-width="1"/>`;
      if (f.shape === 'star') {
        const pts = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? s * .52 : s * 1.2; return (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1); }).join(' ');
        out += `<polygon points="${pts}" fill="url(#${gid})" stroke="${mix(f.color, .4, true)}" stroke-width="1.5" stroke-linejoin="round"/>`;
      } else {
        out += `<path transform="translate(${cx} ${cy}) scale(${s / 20})" d="M0 -6 C-18 -26 -34 -2 0 22 C34 -2 18 -26 0 -6 Z" fill="url(#${gid})" stroke="${mix(f.color, .4, true)}" stroke-width="1.6"/>`;
      }
      out += `<ellipse cx="${cx - 9}" cy="${cy - 8}" rx="4" ry="7" fill="#fff" opacity=".55" transform="rotate(-30 ${cx - 9} ${cy - 8})"/>`;
    });

    // balloon cluster
    const list = [];
    Object.keys(state.metallic).forEach(id => { const c = find(B.metallic, id).color; for (let i = 0; i < BUNDLE; i++) list.push(c); });
    Object.keys(state.latex).forEach(id => { const c = find(B.latex, id).color; for (let i = 0; i < BUNDLE; i++) list.push(c); });
    // interleave colours so the cluster looks mixed
    const byColor = {}; list.forEach(c => (byColor[c] = byColor[c] || []).push(c));
    const mixed = []; const keys = Object.keys(byColor);
    while (mixed.length < list.length) keys.forEach(k => { if (byColor[k].length) mixed.push(byColor[k].pop()); });

    let balloons = '';
    if (!mixed.length) {
      order.slice(0, 9).map(k => slots[k]).sort((a, b) => a.y - b.y).forEach(s => balloons += `<ellipse cx="${s.x}" cy="${s.y}" rx="${s.r}" ry="${s.r * 1.08}" fill="#fff" fill-opacity=".5" stroke="#E58BBE" stroke-width="2" stroke-dasharray="5 4"/>`);
      balloons += `<text x="200" y="236" text-anchor="middle" font-family="Manrope, Arial" font-weight="800" font-size="13" fill="#C9187A">Pick your balloons ↓</text>`;
    } else {
      mixed.slice(0, order.length).map((c, k) => Object.assign({ c }, slots[order[k]])).sort((a, b) => a.y - b.y).forEach(s => {
        balloons += `<ellipse cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" rx="${s.r.toFixed(1)}" ry="${(s.r * 1.08).toFixed(1)}" fill="url(#${grad(s.c)})" stroke="${mix(s.c, .5, true)}" stroke-opacity=".4"/>` +
          `<ellipse cx="${(s.x - s.r * .36).toFixed(1)}" cy="${(s.y - s.r * .42).toFixed(1)}" rx="${(s.r * .2).toFixed(1)}" ry="${(s.r * .3).toFixed(1)}" fill="#fff" opacity=".5" transform="rotate(-28 ${(s.x - s.r * .36).toFixed(1)} ${(s.y - s.r * .42).toFixed(1)})"/>`;
      });
    }
    out += balloons;

    // Number balloons sit in front of the rest of the setup.
    if (state.numColor) {
      const c = find(B.numbers.colors, state.numColor).color, gid = lgrad(c);
      const t = (x, d) => `<text x="${x}" y="268" text-anchor="middle" font-family="Outfit, 'Arial Rounded MT Bold', Arial, sans-serif" font-weight="700" font-size="150" fill="url(#${gid})" stroke="${mix(c, .45, true)}" stroke-width="3" paint-order="stroke" ${d ? '' : 'opacity=".35" stroke-dasharray="6 5"'}>${d || '?'}</text>`;
      out += state.numCount === 1 ? t(200, state.num1) : t(52, state.num1) + t(348, state.num2);
    }

    const defsStr = Object.values(defs).join('');
    return `<svg viewBox="0 0 400 320" role="img" aria-label="Live preview of your custom party kit" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEAF4"/><stop offset="1" stop-color="#F9D4E8"/></linearGradient>
        <linearGradient id="holo" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="340" y2="0"><stop offset="0" stop-color="#ff9ad5"/><stop offset=".25" stop-color="#9ee7ff"/><stop offset=".5" stop-color="#fff3a8"/><stop offset=".75" stop-color="#d9b8ff"/><stop offset="1" stop-color="#ff9ad5"/></linearGradient>
        ${defsStr}
      </defs>${out}</svg>`;
  }

  /* ---------- price + validation ---------- */
  function price() {
    let p = CFG.basePrice;
    if (state.numColor) p += B.numbers.price;
    if (state.streamer) p += B.streamer.price;
    Object.keys(state.addons).forEach(id => { p += find(ADDONS, id).price; });
    return p;
  }
  function check() {
    const n = bundles();
    if (CFG.requireFullBalloons ? n !== MAX_BUNDLES : n < 1) return { ok: false, msg: CFG.requireFullBalloons ? `Pick ${MAX_BUNDLES - n} more balloon bundle${MAX_BUNDLES - n > 1 ? 's' : ''} (${n}/${MAX_BUNDLES})` : 'Pick at least 1 balloon bundle', step: 'step-balloons' };
    if (state.numColor && (!state.num1 || (state.numCount === 2 && !state.num2))) return { ok: false, msg: state.numCount === 1 ? 'Choose a number digit' : 'Choose both number digits', step: 'step-numbers' };
    return { ok: true };
  }

  /* ---------- UI ---------- */
  const chip = (grp, o, pressed, extra) => `<button type="button" class="chip" data-grp="${grp}" data-id="${o.id}" aria-pressed="${pressed}"><span class="dot" style="background:${o.color || (o.colors && o.colors[0]) || '#ddd'}"></span>${esc(o.name)}${extra || ''}</button>`;
  const step = (id, n, title, help, body, pill) => `<section class="bstep" id="${id}"><header><span class="n">${n}</span><h3>${title}</h3>${pill ? `<span class="pill-count" id="${id}-pill"></span>` : ''}</header><p class="help">${help}</p>${body}</section>`;

  function build() {
    const addonRow = (a, checked = false) => `<label class="opt-row"><input type="checkbox" data-addon="${a.id}" ${checked ? 'checked' : ''}>${a.image ? `<img class="addon-thumb" src="${esc(a.image)}" alt="">` : `<span class="addon-thumb addon-emoji" aria-hidden="true">${a.emoji}</span>`}<span class="nm">${esc(a.name)}<small>${esc(a.note || '')}</small></span><span class="pr">${a.price ? '+' + money(a.price) : 'Free'}</span></label>`;
    const previousFreeAddons = editingKey ? ADDONS.filter(a => a.price === 0 && state.addons[a.id]) : [];
    const addonRows = PAID_ADDONS.map(a => addonRow(a)).join('') +
      (previousFreeAddons.length ? `<div class="group-title">Previously selected free extras</div>${previousFreeAddons.map(a => addonRow(a, true)).join('')}` : '');
    const steps = [
      step('step-balloons', 1, 'Balloons', `Each colour comes in a bundle of ${BUNDLE}. Choose up to ${MAX_BUNDLES} bundles in total (${MAX_BUNDLES * BUNDLE} balloons), with at most ${B.metallicMax} metallic.`,
        `<div class="group-title">Metallic bundles (max ${B.metallicMax})</div><div class="chips" id="g-metallic">${B.metallic.map(o => chip('metallic', o, false)).join('')}</div>
         <div class="group-title">Classic &amp; macaron pastel bundles</div><div class="chips" id="g-latex">${B.latex.map(o => chip('latex', o, false)).join('')}</div>`, true),
      step('step-foil', 2, 'Foil balloons', `Add up to ${B.foilMax} foil balloons (optional).`, `<div class="chips" id="g-foil">${B.foil.map(o => chip('foil', o, false)).join('')}</div>`, true),
      step('step-hbd', 3, "'Happy Birthday' banner", 'Choose a colour for the foil letter banner (optional).',
        `<div class="chips">${B.hbd.map(o => chip('hbd', o, false)).join('')}<button type="button" class="chip" data-grp="hbd" data-id="" aria-pressed="true">No thanks</button></div>`),
      step('step-numbers', 4, 'Number balloons', `${B.numbers.sizeLabel}. For ages 1-9, choose 1 number (optional).`,
        `<div class="chips">${B.numbers.colors.map(o => chip('numColor', o, false, `<span class="p">+${money(B.numbers.price)}</span>`)).join('')}<button type="button" class="chip" data-grp="numColor" data-id="" aria-pressed="true">No thanks</button></div>
         <div id="digits" hidden><div class="group-title">How many numbers?</div><div class="chips"><button type="button" class="chip" data-grp="numCount" data-id="1" aria-pressed="false">1 number</button><button type="button" class="chip" data-grp="numCount" data-id="2" aria-pressed="true">2 numbers</button></div>
         <div class="group-title">First number</div><div class="chips">${B.numbers.digits.map(d => `<button type="button" class="chip digit" data-grp="num1" data-id="${d}" aria-pressed="false">${d}</button>`).join('')}</div>
         <div id="secondNumber"><div class="group-title">Second number</div><div class="chips">${B.numbers.digits.map(d => `<button type="button" class="chip digit" data-grp="num2" data-id="${d}" aria-pressed="false">${d}</button>`).join('')}</div></div></div>`),
      step('step-streamer', 5, 'Holographic streamer backdrop', `${B.streamer.note}. Choose a colour for your setup.`,
        `<div class="chips">${B.streamer.colors.map(o => chip('streamer', o, false)).join('')}<button type="button" class="chip" data-grp="streamer" data-id="" aria-pressed="true">No thanks</button></div>`),
      step('step-fairy', 6, 'Fairy lights', `Pick up to ${B.fairyMax} pcs in total, one per style. <strong>FREE for a limited time!</strong>`,
        B.fairy.map(o => `<div class="stepper-row"><span class="nm">${esc(o.name)} <small>(1pc)</small></span><div class="qty"><button type="button" data-fl="-1" data-id="${o.id}" aria-label="Fewer ${esc(o.name)}">−</button><output id="fq-${o.id}">0</output><button type="button" data-fl="1" data-id="${o.id}" aria-label="More ${esc(o.name)}">+</button></div></div>`).join(''), true),
      step('step-addons', 7, 'Extras', 'Choose any paid extras you like.', addonRows)
    ];
    $('#steps').innerHTML = steps.join('');
  }

  function sync() {
    // chip pressed states + caps
    const nb = bundles(), nm = count(state.metallic);
    $$('[data-grp]').forEach(b => {
      const g = b.dataset.grp, id = b.dataset.id; let on = false;
      if (g === 'metallic' || g === 'latex' || g === 'foil') on = !!state[g][id];
      else if (g === 'hbd') on = (state.hbd || '') === id;
      else if (g === 'numColor') on = (state.numColor || '') === id;
      else if (g === 'numCount') on = String(state.numCount) === id;
      else if (g === 'num1' || g === 'num2') on = state[g] === id;
      else if (g === 'streamer') on = (state.streamerColor || '') === id;
      b.setAttribute('aria-pressed', on);
      if (g === 'metallic') b.disabled = !on && (nm >= B.metallicMax || nb >= MAX_BUNDLES);
      if (g === 'latex') b.disabled = !on && nb >= MAX_BUNDLES;
      if (g === 'foil') b.disabled = !on && count(state.foil) >= B.foilMax;
    });
    $('#digits').hidden = !state.numColor;
    $('#secondNumber').hidden = !state.numColor || state.numCount !== 2;

    const pill = $('#step-balloons-pill'); pill.textContent = `${nb}/${MAX_BUNDLES} bundles · ${nb * BUNDLE} pcs`; pill.classList.toggle('full', nb === MAX_BUNDLES);
    const fp = $('#step-foil-pill'); fp.textContent = `${count(state.foil)}/${B.foilMax}`;
    const lp = $('#step-fairy-pill'); lp.textContent = `${fairyTotal()}/${B.fairyMax}`;
    B.fairy.forEach(o => {
      const selected = state.fairy[o.id] || 0;
      $('#fq-' + o.id).textContent = selected;
      $(`[data-fl="1"][data-id="${o.id}"]`).disabled = selected >= 1 || fairyTotal() >= B.fairyMax;
      $(`[data-fl="-1"][data-id="${o.id}"]`).disabled = !(state.fairy[o.id] > 0);
    });
    $$('[data-addon]').forEach(input => { input.checked = !!state.addons[input.dataset.addon]; });

    $('#previewBox').innerHTML = preview();

    // summary + extras
    const parts = [];
    if (nb) parts.push(`${nb * BUNDLE} balloons`);
    if (count(state.foil)) parts.push(`${count(state.foil)} foil`);
    if (state.hbd) parts.push('HBD banner');
    if (state.numColor) parts.push(`number ${state.numCount === 1 ? state.num1 || '?' : `${state.num1 || '?'}${state.num2 || '?'}`}`);
    if (state.streamer) parts.push(`streamers (${find(B.streamer.colors, state.streamerColor).name})`);
    $('#sumLine').textContent = parts.length ? parts.join(' · ') : 'Start choosing to build your kit';
    const extras = [];
    B.fairy.forEach(o => { if (state.fairy[o.id]) extras.push(`💡 ${state.fairy[o.id]}× ${o.name} lights`); });
    Object.keys(state.addons).forEach(id => { const a = find(ADDONS, id); extras.push(`${a.emoji} ${a.name}`); });
    $('#extrasRow').innerHTML = extras.map(e => `<span>${esc(e)}</span>`).join('');

    // bar
    const c = check();
    $('#barPrice').textContent = money(price());
    $('#barNote').textContent = c.ok ? 'Looking good! Ready to add to cart.' : c.msg;
    $('#addKit').disabled = !c.ok;
  }

  function toggleIn(group, id, max) {
    if (state[group][id]) delete state[group][id]; else state[group][id] = true;
  }

  function onClick(e) {
    const b = e.target.closest('[data-grp]');
    if (b && !b.disabled) {
      const g = b.dataset.grp, id = b.dataset.id;
      if (g === 'metallic' || g === 'latex' || g === 'foil') toggleIn(g, id);
      else if (g === 'hbd') state.hbd = id || null;
      else if (g === 'numColor') { state.numColor = id || null; if (!id) { state.num1 = state.num2 = null; } }
      else if (g === 'numCount') { state.numCount = Number(id); if (state.numCount === 1) state.num2 = null; }
      else if (g === 'num1' || g === 'num2') state[g] = id;
      else if (g === 'streamer') { state.streamerColor = id || null; state.streamer = !!id; }
      sync(); return;
    }
    const f = e.target.closest('[data-fl]');
    if (f && !f.disabled) {
      const id = f.dataset.id, d = Number(f.dataset.fl); const v = (state.fairy[id] || 0) + d;
      if (v <= 0) delete state.fairy[id]; else if (v <= 1 && fairyTotal() + d <= B.fairyMax) state.fairy[id] = v;
      sync();
    }
  }
  function onChange(e) {
    const a = e.target.closest('[data-addon]'); if (!a) return;
    if (a.checked) state.addons[a.dataset.addon] = true; else delete state.addons[a.dataset.addon];
    sync();
  }

  function addToCart() {
    const c = check();
    if (!c.ok) { $('#' + c.step).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const names = (grp, arr) => Object.keys(grp).map(id => find(arr, id).name);
    const meta = [];
    if (count(state.metallic)) meta.push(`Metallic (${count(state.metallic) * BUNDLE}pcs): ${names(state.metallic, B.metallic).join(', ')}`);
    if (count(state.latex)) meta.push(`Classic/pastel (${count(state.latex) * BUNDLE}pcs): ${names(state.latex, B.latex).join(', ')}`);
    if (count(state.foil)) meta.push('Foil: ' + names(state.foil, B.foil).join(', '));
    if (state.hbd) meta.push(`'Happy Birthday' banner: ${find(B.hbd, state.hbd).name}`);
    if (state.numColor) meta.push(`Number balloons (${find(B.numbers.colors, state.numColor).name}): ${state.numCount === 1 ? state.num1 : `${state.num1}${state.num2}`}`);
    if (state.streamer) meta.push(`Holographic streamer backdrop (${find(B.streamer.colors, state.streamerColor).name})`);
    const fl = B.fairy.filter(o => state.fairy[o.id]).map(o => `${state.fairy[o.id]}× ${o.name}`);
    if (fl.length) meta.push('Fairy lights: ' + fl.join(', '));
    const ad = Object.keys(state.addons).map(id => find(ADDONS, id).name);
    if (ad.length) meta.push('Extras: ' + ad.join(', '));
    const allColors = [...Object.keys(state.metallic).map(i => find(B.metallic, i).color), ...Object.keys(state.latex).map(i => find(B.latex, i).color)];
    const item = { key: editingKey || 'custom-' + Date.now(), id: 'custom', name: 'Custom Kit', price: price(), emoji: '✨', colors: [allColors[0] || '#EE3B8B', allColors[1] || '#00C2CC'], meta, builderState: JSON.parse(JSON.stringify(state)) };
    if (editingKey) {
      if (!cart.update(editingKey, item)) return;
    } else cart.add(item);
    cart.open();
  }

  function reset() {
    state.metallic = {}; state.latex = {}; state.foil = {}; state.hbd = null; state.numColor = null; state.numCount = 2; state.num1 = state.num2 = null; state.streamer = false; state.streamerColor = null; state.fairy = {}; state.addons = {};
    $$('[data-addon]').forEach(c => c.checked = false); sync();
  }

  build();
  const prog = $('#progress'), groups = { 'step-balloons': 'step-balloons', 'step-foil': 'step-foil', 'step-hbd': 'step-foil', 'step-numbers': 'step-foil', 'step-streamer': 'step-fairy', 'step-fairy': 'step-fairy', 'step-addons': 'step-fairy' };
  prog.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) $('#' + b.dataset.go).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const g = groups[en.target.id]; $$('[data-go]', prog).forEach(x => x.classList.toggle('active', x.dataset.go === g)); } }), { rootMargin: '-35% 0px -55% 0px' });
    Object.keys(groups).forEach(id => io.observe($('#' + id)));
  }
  $('#steps').addEventListener('click', onClick);
  $('#steps').addEventListener('change', onChange);
  $('#addKit').addEventListener('click', addToCart);
  $('#resetKit').addEventListener('click', reset);
  sync();
});
