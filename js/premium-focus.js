/* ==========================================================================
   NORDIC OPERATIONS PLATFORM — premium-focus.js  (Designmodul 8: Premium Focus)
   NordicPremiumFocus.render(mountId, options, root)
     options: { eyebrow, title, accent, columns, wide, items:[{ icon, tone, title, text, points[], chip, href, cta }] }
   NordicPremiumFocus.renderProductBenefits(mountId, products, options, root)
     — bygger "udvalgte produktfordele" udelukkende af produktregisterets egne felter.
   Ikoner har en konkret funktion: key (ejerskab), devices (hjemmeside+app),
   flow (arbejdsproces), nodes (automatisering), check (produktfordel).
   Al tekst via escapeHTML. Links kun til interne stier (ingen eksterne).
   ========================================================================== */
window.NordicPremiumFocus = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const ICONS = {
    key: '<svg ' + S + '><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M15.5 12v2"/></svg>',
    devices: '<svg ' + S + '><rect x="2.5" y="5" width="13" height="9" rx="1.2"/><path d="M1 17.5h16"/><rect x="17" y="9" width="4.5" height="9" rx="1"/></svg>',
    flow: '<svg ' + S + '><rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M6 9v4a2 2 0 0 0 2 2h7"/><path d="M13 13l2 2-2 2"/></svg>',
    nodes: '<svg ' + S + '><circle cx="12" cy="12" r="2.2"/><circle cx="5" cy="6" r="1.6"/><circle cx="19" cy="6" r="1.6"/><circle cx="5" cy="18" r="1.6"/><circle cx="19" cy="18" r="1.6"/><path d="M10.2 10.6L6.2 7M13.8 10.6L17.8 7M10.2 13.4L6.2 17M13.8 13.4L17.8 17"/></svg>',
    check: '<svg ' + S + '><circle cx="12" cy="12" r="8.5"/><path d="M8 12.5l2.7 2.7L16 9.6"/></svg>'
  };
  const TONES = { navy: 1, green: 1, petrol: 1 };
  function internal(h) { return typeof h === 'string' && /^(pages\/|index\.html)/.test(h) ? h : ''; }

  function card(it, root, i, compact) {
    const tone = TONES[it.tone] ? it.tone : ['navy', 'green', 'petrol'][i % 3];
    const href = internal(it.href);
    return '<article class="pf-card pf-card--' + tone + '"><div class="pf-inner">' +
      (compact ? '<div class="pf-row">' : '') +
      '<div class="pf-icon">' + (ICONS[it.icon] || ICONS.check) + '</div>' +
      (compact ? '<h3>' + esc(it.title) + '</h3></div>' : '') +
      (it.chip ? '<span class="pf-chip">' + esc(it.chip) + '</span>' : '') +
      (compact ? '' : '<h3>' + esc(it.title) + '</h3>') +
      (it.text ? '<p>' + esc(it.text) + '</p>' : '') +
      ((it.points || []).length ? '<ul class="pf-points">' + it.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '') +
      (href ? '<a class="pf-link" href="' + root + esc(href) + '">' + esc(it.cta || 'Læs mere') + '</a>' : '') +
      '</div></article>';
  }

  function render(mountId, o, root) {
    const mount = document.getElementById(mountId); if (!mount || !o || !(o.items || []).length) return;
    mount.innerHTML = '<div class="pf">' +
      (o.title ? '<div class="pf-head">' + (o.eyebrow ? '<div class="pf-eyebrow">' + esc(o.eyebrow) + '</div>' : '') +
        '<h2 class="pf-title">' + esc(o.title) + (o.accent ? ' <em>' + esc(o.accent) + '</em>' : '') + '</h2></div>' : '') +
      '<div class="pf-grid' + (o.wide ? ' pf-wide' : '') + (o.compact ? ' pf-compact' : '') + '"' + (o.compact ? ' role="region" aria-label="Kundens udbytte" tabindex="0"' : '') + ' style="--pf-cols:' + (o.wide ? 1 : Math.min(o.columns || o.items.length, 3)) + '">' +
      o.items.map((it, i) => card(it, root, i, !!o.compact)).join('') + '</div></div>';
  }

  function renderProductBenefits(mountId, products, o, root) {
    const items = (products || []).filter((p) => p.featured && (p.benefits || []).length).slice(0, o.max || 3).map((p, i) => ({
      icon: 'check', tone: ['navy', 'green', 'petrol'][i % 3], chip: p.statusLabel,
      title: p.name, text: p.benefits[0], href: 'pages/produkt.html?id=' + encodeURIComponent(p.id), cta: 'Se ' + p.name
    }));
    render(mountId, { eyebrow: o.eyebrow, title: o.title, accent: o.accent, columns: 3, items: items }, root);
  }

  return { render, renderProductBenefits, ICONS };
})();
