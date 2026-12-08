/* NORDIC OPERATIONS — Sales Signature (V7.1)
   Eksklusiv, enkel signatur før kontaktsektionen. Al tekst fra config.salesSignature.
   Bølgen er dekorativ (aria-hidden). Respekterer prefers-reduced-motion. © Nordic Operations */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  // Asymmetrisk bølge: høj og bred til venstre, rolig og lav til højre.
  var WAVE =
    '<svg class="nss-wave" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="nss-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9A768" stop-opacity="0"/><stop offset=".18" stop-color="#C9A768"/><stop offset=".6" stop-color="#D5B475"/><stop offset="1" stop-color="#C9A768" stop-opacity=".15"/></linearGradient></defs>' +
    '<path class="nss-l nss-l1" d="M0 150 C 160 20, 300 20, 440 120 S 700 200, 860 140 S 1090 110, 1200 130" />' +
    '<path class="nss-l nss-l2" d="M0 170 C 170 50, 310 50, 450 140 S 710 214, 870 160 S 1100 135, 1200 150" />' +
    '<path class="nss-l nss-l3" d="M0 190 C 180 80, 320 80, 460 160 S 720 226, 880 180 S 1110 160, 1200 172" />' +
    '</svg>';
  function render(id, cfg) {
    var m = document.getElementById(id); if (!m || !cfg) return;
    m.innerHTML =
      '<div class="nss" role="group" aria-label="' + esc(cfg.brand) + '">' +
        '<p class="nss-brand">' + esc(cfg.brand) + '</p>' +
        '<h2 class="nss-h"><span>' + esc(cfg.line1) + '</span> <span class="nss-h2">' + esc(cfg.line2) + '</span></h2>' +
        WAVE +
        '<p class="nss-claim">' + esc(cfg.claim) + '</p>' +
        '<p class="nss-values">' + (cfg.values || []).map(esc).join(' <span aria-hidden="true">·</span> ') + '</p>' +
      '</div>';
  }
  window.NordicSalesSignature = { render: render };
})();
