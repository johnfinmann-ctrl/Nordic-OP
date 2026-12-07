/* ==========================================================================
   NORDIC OPERATIONS — solution-circle.js (V5.5 demo)
   Interactive Solution Circle: fire kategorier i en SVG-ring. Valg viser
   beskrivelse, relevante produkter og referenceprojekter (hentes fra
   data/products.json og data/portfolio.json; skjulte/hold-projekter vises ikke).
   Tastatur: Tab til ringen, piletaster skifter, Enter/mellemrum vælger.
   window.NordicSolutionCircle.render(mountId, cfg, root)
   ========================================================================== */
window.NordicSolutionCircle = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  const C = 200, R1 = 176, R0 = 92, GAP = 3;
  const pt = (r, a) => [C + r * Math.cos(a * Math.PI / 180), C + r * Math.sin(a * Math.PI / 180)];
  function seg(a0, a1) {
    const o0 = pt(R1, a0 + GAP), o1 = pt(R1, a1 - GAP), i1 = pt(R0, a1 - GAP / 1.6), i0 = pt(R0, a0 + GAP / 1.6);
    return 'M' + o0 + ' A' + R1 + ' ' + R1 + ' 0 0 1 ' + o1 + ' L' + i1 + ' A' + R0 + ' ' + R0 + ' 0 0 0 ' + i0 + ' Z';
  }
  const STATUS = { live: 'I drift', pilot: 'Pilot', development: 'Under udvikling' };

  function render(mountId, cfg, root) {
    const mount = document.getElementById(mountId);
    if (!mount || !cfg || !(cfg.categories || []).length) return;
    const cats = cfg.categories, n = cats.length, span = 360 / n;
    Promise.all([window.NordicDataSource.getProducts(root), window.NordicDataSource.getPortfolio(root)]).then((res) => {
      const prods = (res[0] && res[0].products) || res[0] || [];
      const projs = ((res[1] && res[1].projects) || []).filter((p) => p.visibility === 'public');
      const statusTypes = (res[1] && res[1].statusTypes) || {};
      mount.innerHTML = '<div class="sc" aria-label="' + esc(cfg.ariaLabel || 'Vælg løsningsområde') + '">' +
        '<div class="sc-ring"><svg viewBox="0 0 400 400" role="tablist" aria-orientation="horizontal" aria-label="Løsningsområder">' +
          '<circle cx="200" cy="200" r="184" class="sc-halo"/>' +
          cats.map((c, i) => {
            const a0 = -90 + i * span, a1 = a0 + span, mid = (a0 + a1) / 2, lp = pt((R0 + R1) / 2, mid);
            return '<g class="sc-seg" role="tab" id="sc-tab-' + esc(c.id) + '" aria-selected="false" aria-controls="sc-panel" tabindex="-1" data-i="' + i + '">' +
              '<path d="' + seg(a0, a1) + '"/><text x="' + lp[0].toFixed(1) + '" y="' + lp[1].toFixed(1) + '" text-anchor="middle" dominant-baseline="middle">' + esc(c.label) + '</text></g>';
          }).join('') +
          '<circle cx="200" cy="200" r="80" class="sc-core"/><text x="200" y="196" text-anchor="middle" class="sc-core-t">NORDIC</text><text x="200" y="218" text-anchor="middle" class="sc-core-s">Operations</text>' +
        '</svg></div>' +
        '<div class="sc-panel" id="sc-panel" role="tabpanel" tabindex="0" aria-live="polite"></div></div>';
      const segs = mount.querySelectorAll('.sc-seg'), panel = mount.querySelector('#sc-panel');
      function list(items, kind) {
        if (!items.length) return '<p class="sc-empty">' + (kind === 'prod' ? 'Ingen produkter at vise endnu.' : 'Der er endnu ikke et offentligt referenceprojekt i dette område.') + '</p>';
        return '<ul class="sc-list">' + items.join('') + '</ul>';
      }
      function select(i, focus) {
        const c = cats[i];
        segs.forEach((g, k) => { const on = k === i; g.classList.toggle('is-active', on); g.setAttribute('aria-selected', String(on)); g.tabIndex = on ? 0 : -1; });
        if (focus) segs[i].focus();
        const P = (c.products || []).map((id) => prods.find((x) => x.id === id)).filter(Boolean).map((p) =>
          '<li><a href="' + root + 'pages/produkt.html?id=' + encodeURIComponent(p.id) + '"><strong>' + esc(p.name) + '</strong><span>' + esc(p.tagline || '') + '</span></a>' +
          (p.status && p.status !== 'live' ? '<em class="sc-st">' + esc(STATUS[p.status] || p.status) + '</em>' : '') + '</li>');
        const J = (c.projects || []).map((id) => projs.find((x) => x.id === id)).filter(Boolean).map((p) =>
          '<li><a href="' + root + 'pages/projekt.html?id=' + encodeURIComponent(p.id) + '"><strong>' + esc(p.name) + '</strong><span>' + esc(p.category || '') + '</span></a>' +
          '<em class="sc-st">' + esc((statusTypes[p.status] || {}).label || '') + '</em></li>');
        panel.setAttribute('aria-labelledby', 'sc-tab-' + c.id);
        panel.innerHTML = '<h2 class="sc-h">' + esc(c.title) + '</h2><p class="sc-d">' + esc(c.description) + '</p>' +
          '<div class="sc-cols"><div><h3>Relevante produkter</h3>' + list(P, 'prod') + '</div><div><h3>Referenceprojekter</h3>' + list(J, 'proj') + '</div></div>' +
          (c.href ? '<a class="btn btn-primary sc-more" href="' + root + esc(c.href) + '">' + esc(c.cta || 'Læs mere') + '</a>' : '');
      }
      segs.forEach((g, i) => {
        g.addEventListener('click', () => select(i));
        g.addEventListener('keydown', (e) => {
          const k = e.key;
          if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select((i + 1) % n, true); }
          else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select((i - 1 + n) % n, true); }
          else if (k === 'Home') { e.preventDefault(); select(0, true); }
          else if (k === 'End') { e.preventDefault(); select(n - 1, true); }
          else if (k === 'Enter' || k === ' ') { e.preventDefault(); select(i); }
        });
      });
      select(0);
    });
  }
  return { render };
})();
