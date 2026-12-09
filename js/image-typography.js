/* ==========================================================================
   NORDIC OPERATIONS — image-typography.js (V5.5 demo)
   Nordic "Image Typography": ordet NORDIC i store, kraftige bogstaver med
   autentiske projektbilleder inde i bogstaverne. Bogstaverne står stille;
   kun billederne bevæger sig diskret. Statisk visning kan altid vælges, og
   reduceret bevægelse giver statisk visning som standard.
   Ren HTML/CSS/SVG. Intet opdigtet: billeder kommer fra cfg.images.
   window.NordicImageTypography.markup(cfg, root, uid) / render(mountId, cfg, root)
   cfg: { word, images:[{src,alt,w,h}], slogan, promise, static, ariaLabel }
   ========================================================================== */
window.NordicImageTypography = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  const W = 1200, H = 400, X0 = 30, X1 = 1170;

  function markup(cfg, root, uid, opts) {
    opts = opts || {};
    const word = (cfg.word || 'NORDIC').toUpperCase();
    const imgs = (cfg.images || []).filter((i) => i && i.src);
    const id = 'it-' + uid;
    const label = cfg.ariaLabel || (word + ' – ' + (cfg.slogan || ''));
    const seg = (X1 - X0) / Math.max(imgs.length, 1);
    const font = 'font-family="Manrope, \'Arial Black\', Impact, sans-serif" font-weight="800" font-size="400" lengthAdjust="spacingAndGlyphs" textLength="' + (X1 - X0) + '" x="' + X0 + '" y="345"';
    const layers = imgs.map((im, i) =>
      '<image class="it-img it-img--' + (i % 3) + '" href="' + root + esc(im.src) + '" x="' + Math.round(X0 + i * seg - 10) + '" y="10" width="' + Math.round(seg + 20) + '" height="360" preserveAspectRatio="xMidYMin slice"><title>' + esc(im.alt || '') + '</title></image>'
    ).join('');
    return '<div class="it' + (cfg.static ? ' is-static' : '') + '" id="' + id + '">' +
      '<svg class="it-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet">' +
        '<defs><clipPath id="' + id + '-c"><text ' + font + '>' + esc(word) + '</text></clipPath>' +
        '<linearGradient id="' + id + '-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#112E27" stop-opacity=".05"/><stop offset="1" stop-color="#112E27" stop-opacity=".45"/></linearGradient></defs>' +
        '<text class="it-ghost" ' + font + '>' + esc(word) + '</text>' +
        '<g clip-path="url(#' + id + '-c)"><rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0b2d36"/>' + layers +
          '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="url(#' + id + '-g)"/></g>' +
        '<text class="it-outline" ' + font + '>' + esc(word) + '</text>' +
      '</svg>' +
      (opts.noText ? '' :
        '<p class="it-slogan">' + esc(cfg.slogan || '') + '</p>' +
        (cfg.promise ? '<p class="it-promise">' + esc(cfg.promise) + '</p>' : '')) +
    '</div>';
  }

  function render(mountId, cfg, root) {
    const mount = document.getElementById(mountId);
    if (!mount || !cfg || !(cfg.images || []).length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = Object.assign({}, cfg, { static: cfg.static || reduced });
    mount.innerHTML = '<div class="it-wrap">' + markup(c, root, mountId) +
      (reduced ? '' : '<button type="button" class="it-toggle" aria-pressed="' + (c.static ? 'true' : 'false') + '">Statisk visning</button>') + '</div>';
    const btn = mount.querySelector('.it-toggle'), box = mount.querySelector('.it');
    if (btn) btn.addEventListener('click', () => { const s = box.classList.toggle('is-static'); btn.setAttribute('aria-pressed', String(s)); });
  }
  return { markup, render };
})();
