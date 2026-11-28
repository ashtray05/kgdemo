/* Home page: featured themes, past setups, promises, FAQ */
document.addEventListener('kg:ready', () => {
  const { $, esc, money, imgBox } = window.KG;
  const D = window.KG_DATA;
  const kit = id => D.kits.find(k => k.id === id);

  const featured = [kit('y2k-baddie'), kit('monochrome'), kit('mamma-mia'), Object.assign({}, D.customKit, { tier: 'custom' })];
  $('#featured').innerHTML = featured.map(k => {
    const href = k.id === 'custom' ? 'build.html' : 'catalogue.html#' + k.id;
    return `<a class="pcard reveal" href="${href}" style="--ka:${k.accent || '#C9187A'};text-decoration:none;color:inherit">
      <div class="pcard-media">${imgBox(k, 'tall')}${k.bestseller ? '<span class="bestseller-badge">Bestseller</span>' : ''}</div>
      <div class="pcard-body"><span class="tag ${k.tier}">${k.tier === 'custom' ? 'Build your own' : k.tier}</span><h3>${esc(k.name)}</h3><p>${esc(k.short)}</p>
      <div class="pcard-foot"><span class="price"><small>From</small> ${money(k.price)}</span><span class="btn btn-sm">${k.id === 'custom' ? 'Design' : 'View'}</span></div></div></a>`;
  }).join('');

  $('#pastSetups').innerHTML = `<div class="theme-carousel reveal">
      <button class="carousel-arrow prev" type="button" aria-label="Previous setup">←</button>
      <div class="theme-track">${D.gallery.map(g => `<figure class="gitem">${imgBox(g, 'tall')}<figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}
        <a class="gitem cta-tile" href="build.html"><span class="big" aria-hidden="true">🎈</span><strong>Your party next?</strong><span class="btn btn-sm">Build your kit</span></a></div>
      <button class="carousel-arrow next" type="button" aria-label="Next setup">→</button>
    </div>`;
  const wrap = $('#pastSetups .theme-carousel'), track = $('#pastSetups .theme-track');
  const arrows = () => wrap.classList.toggle('no-scroll', track.scrollWidth <= track.clientWidth + 4);
  const scrollTheme = d => { const c = track.querySelector('.gitem'); track.scrollBy({ left: d * ((c ? c.getBoundingClientRect().width : 280) + 14), behavior: 'smooth' }); };
  $('#pastSetups .carousel-arrow.prev').addEventListener('click', () => scrollTheme(-1));
  $('#pastSetups .carousel-arrow.next').addEventListener('click', () => scrollTheme(1));
  arrows(); addEventListener('resize', arrows);

  const promises = [
    { icon: 'box', title: 'Thoughtfully packed', text: 'Every order is prepared as a complete, coordinated kit so you can spend less time sourcing.' },
    { icon: 'chat', title: 'Friendly personal help', text: 'Unsure what to choose? Message us on WhatsApp and we’ll help you find the right fit.' },
    { icon: 'cam', title: 'Made for the photos', text: 'From playful birthdays to polished corporate events, we plan each setup with the final look in mind.' }
  ];
  const ic = { box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>', chat: '<path d="M21 12a8 8 0 0 1-11.600 7.100L4 20.500l1.300-4.600A8 8 0 1 1 21 12z"/>', cam: '<path d="M4 8h3l1.500-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>' };
  $('#reviews').innerHTML = promises.map(p => `<div class="review reveal"><div class="trust-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic[p.icon]}</svg></div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('');

  const customerWrap = $('#customerReviews');
  const reviewLightbox = $('#reviewLightbox');
  const reviewLightboxImage = $('#reviewLightboxImage');
  if (customerWrap) {
    customerWrap.innerHTML = D.reviewGallery.map((review, i) => `<figure class="review-photo-card reveal"><button class="review-photo-open" type="button" data-review-image="${esc(review.image)}" data-review-alt="Full-resolution customer review ${i + 1}" aria-label="View full-resolution customer review ${i + 1}"><img src="${esc(review.image)}" alt="Customer review ${i + 1}" loading="lazy" decoding="async"></button><figcaption>Customer review</figcaption></figure>`).join('');
    if (reviewLightbox && reviewLightboxImage) {
      customerWrap.addEventListener('click', event => {
        const button = event.target.closest('[data-review-image]');
        if (!button) return;
        reviewLightboxImage.src = button.dataset.reviewImage;
        reviewLightboxImage.alt = button.dataset.reviewAlt;
        reviewLightbox.showModal();
      });
      $('[data-review-close]', reviewLightbox).addEventListener('click', () => reviewLightbox.close());
      reviewLightbox.addEventListener('click', event => {
        if (event.target === reviewLightbox) reviewLightbox.close();
      });
      reviewLightbox.addEventListener('close', () => reviewLightboxImage.removeAttribute('src'));
    }
  }

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const open = item.classList.toggle('open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  const els = document.querySelectorAll('.reveal:not(.in)');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .08 });
    els.forEach(e => io.observe(e));
  } else els.forEach(e => e.classList.add('in'));
});
