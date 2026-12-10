/* V7.4 — forside-hero: NORDIC med tre skiftende billeder i bogstaverne (rolig Ken Burns), OPERATIONS nedenunder.
   window.NordicHero.render(mountId, cfg, root) – cfg: { word, sub, line, cta:{label,href}, images:[{src,alt}] } */
window.NordicHero = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  function render(mountId, cfg, root) {
    const mount = document.getElementById(mountId);
    if (!mount || !cfg || !(cfg.images || []).length) return;
    const W = 1200, H = 400, X0 = 30, X1 = 1170, id = 'nh-' + mountId;
    const word = (cfg.word || 'NORDIC').toUpperCase();
    const font = 'font-family="Manrope, \'Arial Black\', Impact, sans-serif" font-weight="800" font-size="400" lengthAdjust="spacingAndGlyphs" textLength="' + (X1 - X0) + '" x="' + X0 + '" y="345"';
    const layers = cfg.images.map((im, i) => '<image class="nh-img nh-img--' + (i % 3) + '" href="' + root + esc(im.src) + '" x="0" y="0" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice"><title>' + esc(im.alt || '') + '</title></image>').join('');
    mount.innerHTML = '<div class="nh">' +
      '<h1 class="nh-sr">' + esc(cfg.h1 || 'Nordic Operations') + '</h1>' +
      '<svg class="nh-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(cfg.alt || word) + '" preserveAspectRatio="xMidYMid meet">' +
        '<defs><clipPath id="' + id + '-c"><text ' + font + '>' + esc(word) + '</text></clipPath></defs>' +
        '<text class="nh-ghost" ' + font + '>' + esc(word) + '</text>' +
        '<g clip-path="url(#' + id + '-c)"><rect width="' + W + '" height="' + H + '" fill="#0b2d36"/>' + layers + '</g>' +
        '<text class="nh-outline" ' + font + '>' + esc(word) + '</text></svg>' +
      '<div class="nh-op" aria-hidden="true">' + esc(cfg.sub || 'Operations') + '</div>' +
      '<p class="nh-line">' + esc(cfg.line || '') + '</p>' +
      (cfg.cta ? '<a class="btn btn-primary" href="' + root + esc(cfg.cta.href) + '">' + esc(cfg.cta.label) + '</a>' : '') +
    '</div>';
  }
  return { render };
})();
