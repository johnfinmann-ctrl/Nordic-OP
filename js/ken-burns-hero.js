/* ==========================================================================
   NORDIC OPERATIONS — ken-burns-hero.js (V5.1)
   Forsidens hero: autentiske skærmbilleder i tynd guldramme, diskret
   Ken Burns-zoom, blød overgang, skift hvert 4. sekund.
   Kontroller (pause + prikker) ligger UNDER teksten – overlapper aldrig.
   Reduceret bevægelse: ingen autoplay, ingen zoom.
   window.NordicKenBurnsHero.render(mountId, cfg, root)
   cfg: { intervalMs, slides:[{image, alt, heading, sub, cta:{label,href}}], caption }
   ========================================================================== */
window.NordicKenBurnsHero = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  function render(mountId, cfg, root) {
    const mount = document.getElementById(mountId);
    if (!mount || !cfg || !(cfg.slides || []).length) return;
    const slides = cfg.slides, ms = cfg.intervalMs || 4000;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let active = 0, timer = null, paused = reduced;
    const kbEl = () => mount.querySelector('.kb');
    mount.innerHTML =
      '<div class="kb" role="region" aria-roledescription="karrusel" aria-label="Udvalgte budskaber">' +
        '<div class="kb-text">' +
          '<div class="kb-eyebrow">' + esc(cfg.eyebrow || 'Nordic Operations') + '</div>' +
          '<div class="kb-slides" aria-live="off">' + slides.map((s, i) =>
            '<div class="kb-slide' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '"' + (i === 0 ? '' : ' aria-hidden="true"') + '>' +
              '<' + (i === 0 ? 'h1' : 'h2') + ' class="kb-h">' + esc(s.heading) + '</' + (i === 0 ? 'h1' : 'h2') + '>' +
              (s.sub ? '<p class="kb-sub">' + esc(s.sub) + '</p>' : '') +
              (s.cta ? '<a class="btn btn-primary" tabindex="' + (i === 0 ? '0' : '-1') + '" href="' + root + esc(s.cta.href) + '">' + esc(s.cta.label) + '</a>' : '') +
            '</div>').join('') + '</div>' +
          '<div class="kb-controls">' +
            '<button type="button" class="kb-pause" aria-label="' + (paused ? 'Afspil' : 'Pause') + ' automatisk skift">' + (paused ? '▶' : '❚❚') + '</button>' +
            '<div class="kb-dots">' + slides.map((_, i) => '<button type="button" class="kb-dot' + (i === 0 ? ' is-active' : '') + '" data-dot="' + i + '" aria-label="Vis budskab ' + (i + 1) + ' af ' + slides.length + '"></button>').join('') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="kb-stage"><div class="kb-frame">' + slides.map((s, i) => s.type === 'devices' ?
          '<figure class="kb-fig kb-devs' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="img" aria-label="' + esc(s.alt || '') + '"><div class="kb-dv"><img class="kb-dv-pc" src="' + root + esc(s.devices.pc) + '" width="1224" height="720" alt="" decoding="async"><img class="kb-dv-ipad" src="' + root + esc(s.devices.ipad) + '" width="541" height="735" alt="" decoding="async"><img class="kb-dv-phone" src="' + root + esc(s.devices.mobile) + '" width="351" height="712" alt="" decoding="async"></div></figure>' :
          s.type === 'typography' && window.NordicImageTypography ?
          '<figure class="kb-fig kb-typo' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="img" aria-label="' + esc(s.alt || 'NORDIC') + '">' + window.NordicImageTypography.markup(Object.assign({}, s.typography, { static: reduced }), root, 'kb' + i, { noText: true }) + '</figure>' :
          '<figure class="kb-fig' + (i === 0 ? ' is-active' : '') + (s.fit === 'contain' ? ' kb-contain' : '') + '" data-i="' + i + '">' +
            (s.fit === 'contain' ? '<img class="kb-bg" src="' + root + esc(s.image) + '" alt="" aria-hidden="true">' : '') +
            '<img class="kb-img" src="' + root + esc(s.image) + '" width="' + (s.w || 1224) + '" height="' + (s.h || 720) + '" alt="' + esc(s.alt) + '"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">' +
          '</figure>').join('') + '</div>' +
          '<div class="kb-caption">' + esc(cfg.caption || '') + '</div></div>' +
      '</div>';
    const figs = mount.querySelectorAll('.kb-fig'), txt = mount.querySelectorAll('.kb-slide'), dots = mount.querySelectorAll('.kb-dot'), pbtn = mount.querySelector('.kb-pause');
    function show(n) {
      active = (n + slides.length) % slides.length;
      figs.forEach((f, i) => f.classList.toggle('is-active', i === active));
      txt.forEach((t, i) => { t.classList.toggle('is-active', i === active); t.setAttribute('aria-hidden', i === active ? 'false' : 'true'); const a = t.querySelector('a'); if (a) a.tabIndex = i === active ? 0 : -1; });
      dots.forEach((d, i) => { d.classList.toggle('is-active', i === active); if (i === active) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    }
    function start() { stop(); if (!paused) timer = setInterval(() => show(active + 1), ms); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    pbtn.addEventListener('click', () => { paused = !paused; pbtn.textContent = paused ? '▶' : '❚❚'; pbtn.setAttribute('aria-label', (paused ? 'Afspil' : 'Pause') + ' automatisk skift'); start(); });
    dots.forEach((d) => d.addEventListener('click', () => { show(+d.dataset.dot); start(); }));
    mount.addEventListener('focusin', stop); mount.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    function sync() { const k = kbEl(); if (k) k.classList.toggle('kb-paused', paused); }
    pbtn.addEventListener('click', sync); sync();
    start();
  }
  return { render };
})();
