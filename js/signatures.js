/* ==========================================================================
   NORDIC OPERATIONS — signatures.js  (V5.2, Nordic designbibliotek)
   Genanvendelige signaturkomponenter i HTML/CSS/SVG (ingen flade billeder):
   - Philosophy Signature   NordicSignatures.philosophy(mountId, cfg)
   - Future Ready Signature NordicSignatures.futureReady(mountId, cfg)
   cfg philosophy: { eyebrow, first, second, tags:[...] }
   cfg futureReady: { eyebrow, first, second, points:[...], label, note }
   Al tekst er rigtig HTML (læsbar for Google, skærmlæsere og kan oversættes).
   ========================================================================== */
window.NordicSignatures = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);

  // Tynd, asymmetrisk guldbølge (to fine linjer)
  const WAVE =
    '<svg class="ns-wave" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
    '<path d="M0 108 C 150 108, 250 36, 430 58 S 720 130, 930 76 S 1120 22, 1200 30" fill="none" stroke="#C9A768" stroke-width="1.4" vector-effect="non-scaling-stroke"/>' +
    '<path d="M0 122 C 170 122, 270 58, 450 78 S 740 140, 950 96 S 1130 44, 1200 52" fill="none" stroke="#C9A768" stroke-opacity=".35" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
    '</svg>';

  // Gyldne geometriske hjørner (SVG)
  const CORNER =
    '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="nsg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D5B475"/><stop offset="1" stop-color="#C9A768"/></linearGradient></defs>' +
    '<polygon points="200,0 70,0 200,130" fill="url(#nsg)" fill-opacity=".16"/>' +
    '<polygon points="200,0 120,0 200,80" fill="url(#nsg)" fill-opacity=".5"/>' +
    '<polyline points="200,40 160,40 160,0" fill="none" stroke="#C9A768" stroke-width="1.2"/>' +
    '<line x1="40" y1="0" x2="200" y2="160" stroke="#C9A768" stroke-opacity=".4" stroke-width="1"/>' +
    '</svg>';

  function philosophy(mountId, cfg) {
    const mount = document.getElementById(mountId); if (!mount || !cfg) return;
    mount.innerHTML =
      '<section class="ns ns-philosophy' + (cfg.compact ? ' ns-compact' : '') + '" aria-labelledby="' + mountId + '-h">' +
        '<div class="ns-inner">' +
          '<p class="ns-eyebrow">' + esc(cfg.eyebrow || 'Nordic Operations') + '</p>' +
          '<h2 id="' + mountId + '-h" class="ns-h"><span class="ns-first">' + esc(cfg.first) + '</span> <span class="ns-second">' + esc(cfg.second) + '</span></h2>' +
          WAVE +
          '<ul class="ns-tags">' + (cfg.tags || []).map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
        '</div>' +
      '</section>';
  }

  function futureReady(mountId, cfg) {
    const mount = document.getElementById(mountId); if (!mount || !cfg) return;
    mount.innerHTML =
      '<section class="ns ns-future" aria-labelledby="' + mountId + '-h">' +
        '<div class="ns-corner ns-corner-tr">' + CORNER + '</div>' +
        '<div class="ns-corner ns-corner-bl">' + CORNER + '</div>' +
        '<div class="ns-inner">' +
          '<p class="ns-eyebrow">' + esc(cfg.eyebrow || 'Nordic Operations') + '</p>' +
          '<h2 id="' + mountId + '-h" class="ns-h"><span class="ns-first">' + esc(cfg.first) + '</span> <span class="ns-second">' + esc(cfg.second) + '</span></h2>' +
          '<hr class="ns-rule">' +
          '<ul class="ns-points">' + (cfg.points || []).map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
          '<p class="ns-label">' + esc(cfg.label || 'Future Ready') + '</p>' +
          (cfg.note ? '<p class="ns-note">' + esc(cfg.note) + '</p>' : '') +
        '</div>' +
      '</section>';
  }
  function thinkNew(mountId, cfg) {
    const mount = document.getElementById(mountId); if (!mount || !cfg) return;
    mount.innerHTML =
      '<section class="ns ns-think" aria-labelledby="' + mountId + '-h">' +
        '<div class="ns-inner">' +
          '<p class="ns-eyebrow">' + esc(cfg.eyebrow || 'Nordic Operations') + '</p>' +
          '<h2 id="' + mountId + '-h" class="ns-h"><span class="ns-first">' + esc(cfg.line1) + '</span> <span class="ns-second">' + esc(cfg.line2) + '</span></h2>' +
          '<p class="ns-promise">' + esc(cfg.promise) + '</p>' +
          WAVE +
          '<ul class="ns-tags">' + (cfg.tags || []).map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
        '</div>' +
      '</section>';
  }
  return { philosophy, futureReady, thinkNew };
})();
