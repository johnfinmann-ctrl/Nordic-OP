/* NORDIC OPERATIONS — Competence Showroom (V7.2)
   Seks kompetenceflader med ensartede, originale linjeillustrationer (ikke fotos).
   Hvis config angiver et autentisk/licenseret branchebillede (item.image), vises det i stedet.
   Ingen produktdetaljer vises. © Nordic Operations */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  var S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    web: '<rect x="8" y="14" width="64" height="44" rx="5"/><path d="M8 26h64"/><circle cx="16" cy="20" r="1.4"/><circle cx="22" cy="20" r="1.4"/><path d="M18 36h24M18 44h16M52 34h12v14H52z"/>',
    app: '<rect x="24" y="6" width="32" height="64" rx="7"/><path d="M36 12h8"/><rect x="31" y="22" width="8" height="8" rx="2"/><rect x="42" y="22" width="8" height="8" rx="2"/><rect x="31" y="33" width="8" height="8" rx="2"/><rect x="42" y="33" width="8" height="8" rx="2"/><path d="M33 56h14"/>',
    ai: '<circle cx="40" cy="40" r="7"/><circle cx="14" cy="22" r="4"/><circle cx="66" cy="22" r="4"/><circle cx="14" cy="58" r="4"/><circle cx="66" cy="58" r="4"/><path d="M17 25l17 11M63 25L46 36M17 55l17-11M63 55L46 44"/>',
    logistics: '<path d="M6 54V22h40v32M46 34h14l10 12v8H46"/><circle cx="20" cy="58" r="6"/><circle cx="58" cy="58" r="6"/><path d="M6 54h8M26 54h26M64 54h6"/>',
    safety: '<path d="M40 8l26 10v18c0 17-11 28-26 34C25 64 14 53 14 36V18z"/><path d="M28 38l9 9 16-18"/>',
    tools: '<path d="M14 62l26-26"/><path d="M46 14a14 14 0 0 0-13 19L12 54a6 6 0 0 0 8 8l21-21a14 14 0 0 0 19-13l-9 9-9-3-3-9z"/>',
    dash: '<rect x="8" y="10" width="64" height="52" rx="5"/><path d="M20 52V38M32 52V28M44 52V34M56 52V22"/>',
    doc: '<path d="M20 8h28l14 14v46H20z"/><path d="M48 8v14h14M28 36h26M28 46h26M28 56h16"/>',
    automation: '<circle cx="40" cy="40" r="11"/><path d="M40 8v10M40 62v10M8 40h10M62 40h10M17 17l7 7M56 56l7 7M63 17l-7 7M24 56l-7 7"/><circle cx="40" cy="40" r="3"/>'
  };
  function render(id, cfg, root) {
    var m = document.getElementById(id); if (!m || !cfg) return;
    m.innerHTML = '<div class="nc-grid' + ((cfg.items || []).length === 5 ? ' nc-grid--five' : '') + '">' + (cfg.items || []).map(function (it) {
      var vis = it.image
        ? '<span class="nc-photo"><img src="' + root + esc(it.image) + '" alt="' + esc(it.imageAlt || '') + '" loading="lazy" decoding="async"></span>'
        : '<span class="nc-ico"><svg viewBox="0 0 80 76" aria-hidden="true" focusable="false" ' + S + '>' + (ICON[it.icon] || '') + '</svg></span>';
      var chip = it.statusLabel ? '<span class="nc-chip" data-s="' + esc(it.status) + '">' + esc(it.statusLabel) + '</span>' : '';
      var more = it.href ? '<a class="nc-more" href="' + root + esc(it.href) + '">Se området →</a>' : '';
      return '<article class="nc-tile">' + vis + '<h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p>' + chip + more + '</article>';
    }).join('') + '</div>' + (cfg.legend ? '<p class="nc-legend">' + esc(cfg.legend) + '</p>' : '');
  }
  function icon(n) { return '<svg viewBox="0 0 80 76" aria-hidden="true" focusable="false" ' + S + '>' + (ICON[n] || '') + '</svg>'; }
  window.NordicCompetences = { render: render, icon: icon };
})();
