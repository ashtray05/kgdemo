/* Catalogue: tabs, kit cards, themed kit sheet with photo carousel, add-ons */
document.addEventListener('kg:ready', () => {
  const { $, $$, esc, money, imgBox, openModal, closeModal, cart, carousel, ICON } = window.KG;
  const D = window.KG_DATA;

  const TABS = [['all', 'All'], ['standard', 'Standard'], ['premium', 'Premium'], ['custom', 'Custom'], ['addons', 'Add-ons']];
  let current = TABS.some(t => t[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'all';
  const priceTag = p => p === 0 ? 'Free' : '+' + money(p);
  const photoCount = k => (k.photos && k.photos.length ? k.photos.length : 1);
  const camera = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.500-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>';

  function kitCard(k) {
    const photos = k.photos && k.photos.length ? k.photos : [{ src: k.image, caption: k.name }];
    const firstPhoto = Object.assign({}, k, { image: photos[0].src, name: `${k.name}: ${photos[0].caption}` });
    return `<article class="pcard" data-kit="${k.id}" data-photo-index="0" style="--ka:${k.accent || '#C9187A'}">
      <div class="pcard-media kit-card-gallery">
        <button class="pcard-photo-open" data-open aria-label="View ${esc(k.name)}">${imgBox(firstPhoto, 'tall')}</button>
        ${k.bestseller ? '<span class="bestseller-badge">Bestseller</span>' : ''}
        ${photos.length > 1 ? `<div class="kit-card-controls"><button class="kit-card-arrow prev" type="button" data-card-slide="-1" aria-label="Previous ${esc(k.name)} photo">‹</button><span class="photo-count">${camera}<span data-photo-count>1/${photoCount(k)}</span></span><button class="kit-card-arrow next" type="button" data-card-slide="1" aria-label="Next ${esc(k.name)} photo">›</button></div>` : ''}
      </div>
      <div class="pcard-body"><span class="tag ${k.tier}">${k.tier}</span><h3>${esc(k.name)}</h3><p>${esc(k.short)}</p>
        <div class="pcard-foot"><span class="price"><small>From</small> ${money(k.price)}</span><button class="btn btn-sm" data-open>View kit</button></div></div></article>`;
  }
  function customCard() {
    const k = D.customKit;
    return `<article class="pcard"><a class="pcard-media" href="build.html" style="display:block" aria-label="Design your custom kit">${imgBox(k, 'tall')}</a>
      <div class="pcard-body"><span class="tag custom">Custom</span><h3>${esc(k.name)}</h3><p>${esc(k.short)}</p>
        <div class="pcard-foot"><span class="price"><small>From</small> ${money(k.price)}</span><a class="btn btn-sm btn-teal" href="build.html">Design it</a></div></div></article>`;
  }
  function addonCard(a) {
    return `<div class="addon-card" data-addon="${a.id}"><div class="em" aria-hidden="true">${a.emoji}</div>
      <div class="info"><h3>${esc(a.name)}</h3><small>${esc(a.note || '')}</small></div>
      <div style="text-align:right"><div class="price">${a.price === 0 ? 'Free' : money(a.price)}</div><button class="btn btn-sm btn-sun" data-add>Add</button></div></div>`;
  }

  function render() {
    const show = id => current === 'all' || current === id;
    let html = '';
    if (show('standard')) html += `<section class="cat-section" id="standard"><h2>Standard Kits <small>From ${money(28)}</small></h2><p class="sub">Everything you need for a gorgeous backdrop, in a theme you'll love.</p><div class="cat-grid">${D.kits.filter(k => k.tier === 'standard').map(kitCard).join('')}</div></section>`;
    if (show('premium')) html += `<section class="cat-section" id="premium"><h2>Premium Kits <small>From ${money(32)}</small></h2><p class="sub">Extra sparkle with foil accents and bigger themes.</p><div class="cat-grid">${D.kits.filter(k => k.tier === 'premium').map(kitCard).join('')}</div></section>`;
    if (show('custom')) html += `<section class="cat-section" id="custom"><h2>Custom Kit <small>From ${money(D.customKit.price)}</small></h2><p class="sub">Can't picture how it'll look? Build your kit here and see your setup come to life as you go!</p><div class="cat-grid">${customCard()}<article class="pcard"><div class="pcard-media">${imgBox({ name: 'Custom Corporate / School Event + Set Up', emoji: '🏢', colors: ['#17C3CC', '#F0409A'] }, 'tall')}</div><div class="pcard-body"><span class="tag custom">Set-up from $150</span><h3>Custom Corporate / School Event + Set Up</h3><p>Limited availability. Tell us more and arrange a tailored setup and quotation via WhatsApp.</p><div class="pcard-foot"><span></span><a class="btn btn-sm btn-teal" href="${window.KG.waLink('Hi Kits & Giggles! I would like a quote for a Custom Corporate / School Event + Set Up.')}" target="_blank" rel="noopener">Tell us more, get a quote</a></div></div></article></div></section>`;
    if (show('addons')) html += `<section class="cat-section" id="addons"><h2>Add-ons</h2><p class="sub">Little extras that make the party. You'll also be offered these when you pick a kit.</p><div class="addon-grid">${D.addons.map(addonCard).join('')}</div></section>`;
    $('#catalogue').innerHTML = html;
  }

  function renderTabs() {
    $('#tabs').innerHTML = TABS.map(t => `<button class="tab" role="tab" aria-selected="${t[0] === current}" data-tab="${t[0]}">${t[1]}</button>`).join('');
    const sel = $('.tab[aria-selected="true"]', $('#tabs')); if (sel && sel.scrollIntoView) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    current = b.dataset.tab; history.replaceState(null, '', current === 'all' ? location.pathname : '#' + current);
    renderTabs(); render(); window.scrollTo({ top: $('#tabs').offsetTop - 70, behavior: 'smooth' });
  });

  $('#catalogue').addEventListener('click', e => {
    const slide = e.target.closest('[data-card-slide]');
    if (slide) {
      const card = slide.closest('[data-kit]');
      const k = D.kits.find(item => item.id === card.dataset.kit);
      const photos = k.photos && k.photos.length ? k.photos : [{ src: k.image, caption: k.name }];
      const index = (Number(card.dataset.photoIndex) + Number(slide.dataset.cardSlide) + photos.length) % photos.length;
      card.dataset.photoIndex = index;
      const image = $('.pcard-photo-open img', card);
      image.src = photos[index].src;
      image.alt = `${k.name}: ${photos[index].caption}`;
      $('[data-photo-count]', card).textContent = `${index + 1}/${photos.length}`;
      return;
    }
    const open = e.target.closest('[data-open]');
    if (open) { openKit(open.closest('[data-kit]').dataset.kit); return; }
    const add = e.target.closest('[data-add]');
    if (add) {
      const a = D.addons.find(x => x.id === add.closest('[data-addon]').dataset.addon);
      cart.add({ id: 'addon-' + a.id, name: a.name, price: a.price, emoji: a.emoji, colors: ['#FBE3B8', '#F49AC1'], meta: a.note ? [a.note] : [] });
    }
  });

  /* ---------- theme carousel slides ---------- */
  function slides(k) {
    const out = [];
    if (k.photos && k.photos.length) k.photos.forEach((p, i) => out.push(`<figure class="kc-slide photo"><img src="${esc(p.src)}" alt="${esc(k.name + ': ' + p.caption)}" ${i ? 'loading="lazy"' : ''} decoding="async"><figcaption>${esc(p.caption)}</figcaption></figure>`));
    else out.push(`<figure class="kc-slide photo">${imgBox(k, 'fill')}</figure>`);

    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Theme palette</h3>
      <div class="swatches">${(k.palette || []).map(p => `<span class="sw"><i style="background:${p[1]}"></i>${esc(p[0])}</span>`).join('')}</div>
      <p>${esc(k.short)} ${esc(k.desc)}</p></div></figure>`);

    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Before you start</h3>
      <h4>In the box</h4><ul class="mini-list">${k.inclusions.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
      <h4>Bring along</h4><ul class="mini-list plain"><li>Scissors</li><li>A balloon pump (or add one below)</li><li>A clear wall or backdrop area</li></ul></div></figure>`);

    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Set up in four steps</h3>
      <ol class="step-list"><li>Hang the foil curtain with the glue dots.</li><li>Inflate the balloons and tie them with ribbon.</li><li>Stick the banner and balloons on the wall.</li><li>Style the floor cluster, then take the photos.</li></ol>
      <p class="fine">A full set-up guide is included in every kit.</p></div></figure>`);

    const picks = ['balloon-pump', 'fairy-lights', 'holographic-lights'].map(id => D.addons.find(a => a.id === id)).filter(Boolean);
    out.push(`<figure class="kc-slide info"><div class="info-card"><h3>Goes well with</h3>
      <ul class="addon-mini">${picks.map(a => `<li><span aria-hidden="true">${a.emoji}</span><span>${esc(a.name)}<small>${esc(a.note || '')}</small></span><b>${priceTag(a.price)}</b></li>`).join('')}</ul>
      <p class="fine">Tick any extras on the right to add them.</p></div></figure>`);
    return out.join('');
  }

  const chevron = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

  function openKit(id) {
    const k = D.kits.find(x => x.id === id); if (!k) return;
    let qty = 1;
    const sheet = openModal(`
      <div class="kit-layout">
        <div class="kit-gallery kc" data-carousel>
          <div class="kc-track" tabindex="0" role="region" aria-label="${esc(k.name)} photos and details">${slides(k)}</div>
          <button class="kc-arrow prev" type="button" aria-label="Previous">${chevron('M15 5l-7 7 7 7')}</button>
          <button class="kc-arrow next" type="button" aria-label="Next">${chevron('M9 5l7 7-7 7')}</button>
          <div class="kc-bar"><div class="kc-dots"></div><span class="kc-count"></span></div>
        </div>
        <div class="kit-info">
          <div class="sheet-body">
            <span class="tag ${k.tier}">${k.tier} kit</span>
            <h2>${esc(k.name)}</h2>
            <p class="price kit-price">${money(k.price)}</p>
            <p>${esc(k.desc)}</p>
            <h3>What's inside</h3>
            <ul class="check-list">${k.inclusions.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
            <h3>Add something extra</h3>
            ${D.addons.map(a => `<label class="opt-row"><input type="checkbox" value="${a.id}">${a.image ? `<img class="addon-thumb" src="${esc(a.image)}" alt="">` : `<span class="addon-thumb addon-emoji" aria-hidden="true">${a.emoji}</span>`}<span class="nm">${esc(a.name)}<small>${esc(a.note || '')}</small></span><span class="pr">${priceTag(a.price)}</span></label>`).join('')}
          </div>
          <div class="sheet-foot">
            <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><output id="kq">1</output><button data-q="1" aria-label="Increase">+</button></div>
            <button class="btn" id="kitAdd">Add to cart</button>
          </div>
        </div>
      </div>`, 'kit-sheet');
    sheet.style.setProperty('--k1', k.colors[0]); sheet.style.setProperty('--k2', k.colors[1]); sheet.style.setProperty('--ka', k.accent || '#C9187A');
    carousel($('[data-carousel]', sheet));

    const checks = () => $$('input[type=checkbox]:checked', sheet).map(c => D.addons.find(a => a.id === c.value));
    const total = () => k.price + checks().reduce((s, a) => s + a.price, 0);
    const refresh = () => { $('#kq', sheet).textContent = qty; $('#kitAdd', sheet).textContent = 'Add to cart · ' + money(total() * qty); };
    refresh();
    sheet.addEventListener('change', refresh);
    $$('[data-q]', sheet).forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(20, qty + Number(b.dataset.q))); refresh(); }));
    $('#kitAdd', sheet).addEventListener('click', () => {
      const ex = checks();
      cart.add({ id: k.id, name: k.name, price: total(), qty, emoji: k.emoji, colors: k.colors, meta: ex.length ? ['Add-ons: ' + ex.map(a => a.name).join(', ')] : [] });
      closeModal();
    });
  }

  renderTabs(); render();
  const hashKit = D.kits.find(k => k.id === location.hash.slice(1)); if (hashKit) openKit(hashKit.id);
});
