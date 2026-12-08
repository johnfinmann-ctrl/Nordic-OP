/* ==========================================================================
   NORDIC OPERATIONS PLATFORM — portfolio.js  (V4.2)
   NordicPortfolio: Device Showcase + projektkort + projektliste + projektside.
   Al tekst/data kommer fra data/portfolio.json og data/config.json.
   Kun projekter med visibility:'public' vises. Skærmbilleder er valgfrie: uden
   skærmbillede vises en geometrisk farveflade (aldrig et opdigtet skærmbillede).
   Demoer og piloter markeres tydeligt. Al tekst via escapeHTML; eksterne links
   kun hvis de starter med https://.
   ========================================================================== */
window.NordicPortfolio = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  const WAVE = '<svg class="np-wave" viewBox="0 0 600 28" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14 C 50 0, 100 28, 150 14 S 250 0, 300 14 S 400 28, 450 14 S 550 0, 600 14" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
  const TONES = { navy: ['#0c2038', '#15304d', '#21495f'], green: ['#0b2b22', '#12463a', '#1b6b57'], petrol: ['#0b2d36', '#11505e', '#1a7a8c'] };

  let dataPromise = null;
  function load(root) {
    if (!dataPromise) dataPromise = window.NordicDataSource.getPortfolio(root).catch((e) => { console.error('[NordicPortfolio]', e); return { projects: [], statusTypes: {} }; });
    return dataPromise;
  }
  function hasShot(p) { const s = p.screenshots || {}; return !!(s.pc || s.ipad || s.mobile); }
  function isPublic(p) { return p.visibility === 'public'; }
  function statusInfo(data, p) { return (data.statusTypes || {})[p.status] || { label: '', note: '' }; }
  function chip(data, p) { return '<span class="np-chip np-chip--' + esc(p.status) + '">' + esc(statusInfo(data, p).label) + '</span>'; }
  function safeExternal(u) { return typeof u === 'string' && /^https:\/\//.test(u) ? u : ''; }
  function mainShot(p) { const s = p.screenshots || {}; return s.pc || s.ipad || s.mobile; }
  function alt(p, dev) { return 'Skærmbillede af ' + p.name + ' på ' + dev; }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

  // Geometrisk farveflade (ingen tekst, ingen skærmbillede-efterligning).
  function geo(p) {
    const t = TONES[p.tone] || TONES.navy, v = hash(p.id) % 3;
    const shapes = [
      '<polygon points="0,250 0,120 190,170 130,250" fill="' + t[1] + '" opacity=".75"/><polygon points="400,0 400,150 250,90 300,0" fill="' + t[2] + '" opacity=".55"/><circle cx="300" cy="170" r="46" fill="none" stroke="#c9a84c" stroke-opacity=".55"/>',
      '<polygon points="0,0 210,0 120,250 0,250" fill="' + t[1] + '" opacity=".7"/><polygon points="400,250 400,110 260,250" fill="' + t[2] + '" opacity=".6"/><rect x="250" y="40" width="90" height="90" rx="22" fill="none" stroke="#c9a84c" stroke-opacity=".5"/>',
      '<polygon points="0,250 400,70 400,250" fill="' + t[1] + '" opacity=".7"/><polygon points="0,0 160,0 0,110" fill="' + t[2] + '" opacity=".6"/><circle cx="90" cy="150" r="34" fill="none" stroke="#c9a84c" stroke-opacity=".55"/>'
    ][v];
    return '<div class="np-geo" style="background:linear-gradient(150deg,' + t[0] + ',#070d18)"><svg class="np-geo-svg" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + shapes +
      '<path d="M0 205 C 60 185, 110 225, 170 205 S 280 185, 340 205 S 390 215, 400 205" fill="none" stroke="#c9a84c" stroke-opacity=".5" stroke-width="1"/></svg>' +
      '<span class="np-geo-cat">' + esc(p.category) + '</span></div>';
  }
  function demoBadge(p) { return p.status === 'demo' ? '<span class="np-demo-badge">Demo</span>' : ''; }
  function media(p, root) {
    return hasShot(p)
      ? '<img src="' + root + esc(mainShot(p)) + '" width="1224" height="720" alt="' + esc(alt(p, 'computer')) + '" loading="lazy" decoding="async">'
      : geo(p);
  }

  function devices(p, root) {
    const s = p.screenshots || {};
    return '<div class="np-stage">' +
      (s.pc ? '<div class="np-dev np-laptop"><img src="' + root + esc(s.pc) + '" width="1224" height="720" alt="' + esc(alt(p, 'computer')) + '" loading="lazy" decoding="async"></div>' : '') +
      (s.ipad ? '<div class="np-dev np-ipad"><img src="' + root + esc(s.ipad) + '" width="541" height="735" alt="' + esc(alt(p, 'iPad')) + '" loading="lazy" decoding="async"></div>' : '') +
      (s.mobile ? '<div class="np-dev np-phone"><img src="' + root + esc(s.mobile) + '" width="351" height="712" alt="' + esc(alt(p, 'mobil')) + '" loading="lazy" decoding="async"></div>' : '') +
      '</div>';
  }

  function reveal() {
    const els = document.querySelectorAll('.np-reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('np-in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('np-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }

  function renderDeviceShowcase(mountId, cfg, root) {
    const mount = document.getElementById(mountId); if (!mount || !cfg) return;
    return load(root).then((data) => {
      // V5.5: alle offentlige projekter med autentiske skærmbilleder indgår; kun hvis flere findes, skifter de synkront.
      let list = (data.projects || []).filter((p) => isPublic(p) && hasShot(p));
      if (cfg.projectIds) list = cfg.projectIds.map((id) => list.find((p) => p.id === id)).filter(Boolean);
      else if (cfg.projectId) list = list.sort((a, b) => (b.id === cfg.projectId) - (a.id === cfg.projectId));
      if (!list.length) { mount.innerHTML = ''; return; }
      const n = list.length, multi = n > 1;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const stack = (dev, cls, w, h, label) => {
        if (!list.some((p) => (p.screenshots || {})[dev])) return '';
        return '<div class="np-dev ' + cls + '"><div class="np-layers">' + list.map((p, i) => {
          const src = (p.screenshots || {})[dev];
          return src ? '<img class="np-layer' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" src="' + root + esc(src) + '" width="' + w + '" height="' + h + '" alt="' + esc(i === 0 ? alt(p, label) : '') + '"' + (i === 0 ? '' : ' aria-hidden="true" loading="lazy"') + ' decoding="async">' : '<span class="np-layer" data-i="' + i + '"></span>';
        }).join('') + '</div></div>';
      };
      mount.innerHTML = '<div class="np np-showcase">' +
        '<div><div class="np-eyebrow">' + esc(cfg.eyebrow) + '</div>' +
        '<h2>' + (cfg.heading ? esc(cfg.heading) : esc(cfg.headingPlain) + '<br><span class="np-accent">' + esc(cfg.headingAccent) + '</span>') + '</h2>' +
        '<p>' + esc(cfg.text) + '</p>' +
        '<a class="btn btn-primary" href="' + root + esc(cfg.cta.href) + '">' + esc(cfg.cta.label) + '</a></div>' +
        '<div class="np-md" role="region" aria-roledescription="karrusel" aria-label="Projekter på computer, tablet og mobil">' +
          '<div class="np-stage">' + stack('pc', 'np-laptop', 1224, 720, 'computer') + stack('ipad', 'np-ipad', 541, 735, 'iPad') + stack('mobile', 'np-phone', 351, 712, 'mobil') + '</div>' +
          '<div class="np-md-bar"><div class="np-md-info"><span class="np-md-name"></span> <span class="np-md-chip"></span>' +
            '<a class="np-md-link"></a></div>' +
            (multi ? '<div class="np-md-ctl"><button type="button" class="np-md-btn" data-d="-1" aria-label="Forrige projekt">‹</button><button type="button" class="np-md-btn np-md-pause" aria-label="Pause automatisk skift">' + (reduced ? '▶' : '❚❚') + '</button><button type="button" class="np-md-btn" data-d="1" aria-label="Næste projekt">›</button>' +
              '<span class="np-md-dots">' + list.map((p, i) => '<button type="button" class="np-md-dot" data-i="' + i + '" aria-label="Vis ' + esc(p.name) + '"></button>').join('') + '</span></div>' : '') +
          '</div>' +
          '<div class="np-caption np-md-note"></div><div class="np-sr" aria-live="polite"></div></div></div>';
      const root_ = mount.querySelector('.np-md'), name = root_.querySelector('.np-md-name'), chipEl = root_.querySelector('.np-md-chip'), link = root_.querySelector('.np-md-link'), note = root_.querySelector('.np-md-note'), sr = root_.querySelector('.np-sr');
      let cur = 0, timer = null, paused = reduced || !multi;
      function show(k) {
        cur = (k + n) % n; const p = list[cur];
        root_.querySelectorAll('.np-layer').forEach((el) => el.classList.toggle('is-active', +el.dataset.i === cur));
        root_.querySelectorAll('.np-md-dot').forEach((d) => { const on = +d.dataset.i === cur; d.classList.toggle('is-active', on); if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
        name.textContent = p.name; chipEl.className = 'np-chip np-chip--' + p.status + ' np-md-chip'; chipEl.textContent = statusInfo(data, p).label;
        link.textContent = 'Se casen: ' + p.name + ' →'; link.href = root + 'pages/projekt.html?id=' + encodeURIComponent(p.id);
        note.textContent = p.screenshotNote || '';
        sr.textContent = multi ? 'Viser ' + p.name + ' (' + (cur + 1) + ' af ' + n + ')' : '';
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      function start() { stop(); if (!paused && multi) timer = setInterval(() => show(cur + 1), cfg.intervalMs || 5000); }
      root_.querySelectorAll('.np-md-btn[data-d]').forEach((b) => b.addEventListener('click', () => { show(cur + (+b.dataset.d)); start(); }));
      root_.querySelectorAll('.np-md-dot').forEach((d) => d.addEventListener('click', () => { show(+d.dataset.i); start(); }));
      const pb = root_.querySelector('.np-md-pause');
      if (pb) pb.addEventListener('click', () => { paused = !paused; pb.textContent = paused ? '▶' : '❚❚'; pb.setAttribute('aria-label', (paused ? 'Afspil' : 'Pause') + ' automatisk skift'); start(); });
      root_.addEventListener('focusin', stop); root_.addEventListener('focusout', start);
      root_.addEventListener('keydown', (e) => { if (!multi) return; if (e.key === 'ArrowRight') { show(cur + 1); start(); } else if (e.key === 'ArrowLeft') { show(cur - 1); start(); } });
      document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
      show(0); start();
    });
  }

  // V6.0: kompakt kort – (ægte skærmbillede) + navn + én kort beskrivelse + én handling. Ingen generiske grafiske flader.
  function card(data, p, root) {
    const shot = hasShot(p);
    return '<article class="np-card np-card--compact' + (shot ? ' has-shot' : '') + '">' +
      (shot ? '<a class="np-cc-thumb" tabindex="-1" aria-hidden="true" href="' + root + 'pages/projekt.html?id=' + encodeURIComponent(p.id) + '"><img src="' + root + esc(mainShot(p)) + '" width="1224" height="720" alt="" loading="lazy" decoding="async"></a>' : '') +
      '<div class="np-cc-body"><div class="np-cc-top"><h3>' + esc(p.name) + '</h3>' + chip(data, p) + '</div>' +
      '<p>' + esc(p.summary) + '</p>' +
      '<a class="np-cc-link" href="' + root + 'pages/projekt.html?id=' + encodeURIComponent(p.id) + '" aria-label="Se projektet ' + esc(p.name) + '">Se projektet <span aria-hidden="true">→</span></a></div></article>';
  }

  function renderHomeProjects(mountId, cfg, root) {
    const mount = document.getElementById(mountId); if (!mount || !cfg) return;
    return load(root).then((data) => {
      const all = (data.projects || []).filter(isPublic), max = cfg.max || 3;
      const picked = (cfg.featured || []).map((id) => all.find((p) => p.id === id)).filter(Boolean);
      all.forEach((p) => { if (picked.length < max && picked.indexOf(p) < 0) picked.push(p); });
      mount.innerHTML = '<div class="np"><div class="np-headrow"><div class="np-head"><h2>' + esc(cfg.heading) + '</h2></div>' +
        '<a class="np-more" href="' + root + esc(cfg.moreHref) + '">' + esc(cfg.moreLabel) + ' <span aria-hidden="true">→</span></a></div>' +
        '<div class="np-cards np-cards--home" role="region" aria-label="Udvalgte projekter – stryg for flere" tabindex="0">' + picked.slice(0, max).map((p) => card(data, p, root)).join('') + '</div></div>';
      reveal();
    });
  }

  function renderProjectCards(mountId, ids, root) {
    const mount = document.getElementById(mountId); if (!mount) return Promise.resolve();
    return load(root).then((data) => {
      const all = (data.projects || []).filter(isPublic);
      const picked = (ids || []).map((id) => all.find((p) => p.id === id)).filter(Boolean);
      mount.innerHTML = picked.length ? '<div class="np"><div class="np-cards np-cards--list">' + picked.map((p) => card(data, p, root)).join('') + '</div></div>' : '';
    });
  }

  function renderList(mountId, root) {
    const mount = document.getElementById(mountId); if (!mount) return;
    return load(root).then((data) => {
      const pub = (data.projects || []).filter(isPublic);
      const legend = Object.keys(data.statusTypes || {}).filter((k) => pub.some((p) => p.status === k)).map((k) => '<div><strong>' + esc(data.statusTypes[k].label) + '</strong>' + esc(data.statusTypes[k].note) + '</div>').join('');
      const heads = { customer: 'Kundeløsninger i drift', pilot: 'Pilotprojekter under afprøvning', demo: 'Demonstrationer af, hvad vi kan bygge' };
      const groups = ['customer', 'pilot', 'demo'].map((k) => {
        const items = pub.filter((p) => p.status === k); if (!items.length) return '';
        const rows = [].map((p) => {
          const ext = safeExternal(p.url);
          return '<article class="np-row np-reveal"><div class="np-row-media">' + media(p, root) + '</div><div>' + chip(data, p) + '<p class="np-card-name">' + esc(p.name) + '</p><h3 class="np-row-h">' + esc(p.headline || p.name) + '</h3><p>' + esc(p.summary) + '</p>' +
            '<div class="btn-row"><a class="btn btn-primary" href="' + root + 'pages/projekt.html?id=' + encodeURIComponent(p.id) + '">Læs om projektet</a>' + (ext ? '<a class="btn btn-secondary" href="' + esc(ext) + '" target="_blank" rel="noopener">Åbn live løsning</a>' : '') + '</div></div></article>';
        }).join('');
        const cards = items.map((p) => card(data, p, root)).join('');
        return '<section class="np-group"><h2 class="np-group-h">' + esc(heads[k]) + '</h2>' + WAVE + '<div class="np-rows">' + rows + '</div>' + (cards ? '<div class="np-cards np-cards--list">' + cards + '</div>' : '') + '</section>';
      }).join('');
      mount.innerHTML = '<div class="np"><div class="np-legend">' + legend + '</div>' + (groups || '<p>Der er endnu ingen projekter at vise.</p>') + '</div>';
      reveal();
    });
  }

  function dkDate(iso) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); if (!m) return iso || ''; const mn = ['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december']; return parseInt(m[3], 10) + '. ' + mn[parseInt(m[2], 10) - 1] + ' ' + m[1]; }
  function block(title, inner) { return '<div class="np-block np-reveal"><h2>' + esc(title) + '</h2>' + inner + '</div>'; }

  function renderDetail(mountId, root) {
    const mount = document.getElementById(mountId); if (!mount) return;
    const id = new URLSearchParams(location.search).get('id');
    return load(root).then((data) => {
      const p = (data.projects || []).find((x) => x.id === id);
      if (!p || !isPublic(p)) {
        document.title = 'Projekt ikke fundet | Nordic Operations';
        mount.innerHTML = '<section class="hero"><div class="container"><h1>Projektet findes ikke</h1><p class="lead">Se alle projekter i oversigten.</p><a class="btn btn-primary" href="' + root + 'pages/projekter.html">Se projekter</a></div></section>';
        return;
      }
      document.title = p.name + ' | Projekter | Nordic Operations';
      let cn=document.querySelector('link[rel="canonical"]'); if(cn) cn.setAttribute('href', cn.getAttribute('href') + '?id=' + encodeURIComponent(p.id));
      const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', p.name + ': ' + p.summary);
      const ext = safeExternal(p.url); const st = statusInfo(data, p);
      const visual = hasShot(p) ? devices(p, root) + '<div class="np-caption">' + esc(p.screenshotNote || '') + '</div>' : '';
      const blocks = [
        p.challenge ? block('Udfordringen', '<p>' + esc(p.challenge) + '</p>') : '',
        p.built ? block('Det vi har udviklet', '<p>' + esc(p.built) + '</p>') : '',
        p.value ? block('Værdien', '<p>' + esc(p.value) + '</p>') : '',
        (p.features || []).length ? block('Funktioner', '<ul>' + p.features.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul>') : '',
        block('Projektets status', '<p><strong>' + esc(st.label) + '.</strong> ' + esc(p.statusText || st.note) + '</p><p class="muted">Status kontrolleret ' + esc(dkDate(p.statusChecked)) + '.</p>')
      ].join('');
      mount.innerHTML = '<section class="hero"><div class="container np"><div class="np-detail-head' + (hasShot(p) ? '' : ' np-detail-head--solo') + '"><div>' + chip(data, p) +
        '<p class="np-card-name">' + esc(p.name) + '</p><h1>' + esc(p.headline || p.name) + '</h1><p class="lead">' + esc(p.summary) + '</p><div class="btn-row">' +
        (ext ? '<a class="btn btn-primary" href="' + esc(ext) + '" target="_blank" rel="noopener">Åbn live løsning</a>' : '') +
        '<a class="btn btn-secondary" href="' + root + 'pages/projekter.html">Alle projekter</a></div></div><div>' + visual + '</div></div>' +
        WAVE + '<div class="np-blocks">' + blocks + '</div>' +
        '<div class="np-demo np-reveal"><div><h2>Se en demonstration</h2><p>Vi viser løsningen og taler om, hvad den kan gøre for jer.</p></div>' +
        '<a class="btn btn-primary" href="' + root + 'pages/kontakt.html">' + esc((p.demo && p.demo.label) || 'Book en demonstration') + '</a></div></div></section>';
      reveal();
    });
  }

  return { renderDeviceShowcase, renderProjectCards, renderHomeProjects, renderList, renderDetail, _isPublic: isPublic };
})();
