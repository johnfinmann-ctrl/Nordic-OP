/* NORDIC OPERATIONS V7.0 — audience.js: målgruppesider (Golf · Foreninger · Virksomheder).
   Kort, visuelt og uden at afsløre produktdetaljer. Al tekst fra config.audiences[key]. */
window.NordicAudience = (function () {
  const esc = (s) => window.NordicPlatform.escapeHTML(s);
  function render(key, config, root) {
    const a = (config.audiences || {})[key]; const mount = document.getElementById('aud'); if (!a || !mount) return;
    const mail = config.demoMailto, talk = (config.homeContact.secondary || {}).href;
    mount.innerHTML =
      '<section class="hero av-hero"><div class="container"><div class="eyebrow">' + esc(a.eyebrow) + '</div><h1>' + esc(a.h1) + '</h1><p class="lead">' + esc(a.lead) + '</p>' +
        '<div class="btn-row"><a class="btn btn-primary" href="' + esc(mail) + '">' + esc(a.ctaLabel || 'Book en demonstration') + '</a></div></div></section>' +
      (a.demo ? '<section class="av-sec" style="padding-top:0"><div class="container"><h2 class="av-h">' + esc(a.demo.heading) + '</h2><div id="aud-demo"></div></div></section>' : '') +
      (a.competences ? '<section class="av-sec" style="padding-top:0"><div class="container"><h2 class="av-h">' + esc(a.competences.heading) + '</h2><div id="aud-comp"></div></div></section>' : '') +
      (a.showcase ? '<section class="av-sec" style="padding-top:0"><div class="container"><div id="aud-showcase"></div></div></section>' : '') +
      (a.caps.length ? '<section class="av-sec" style="padding-top:0"><div class="container"><div class="av-caps">' +
        a.caps.map((c) => '<div class="av-cap"><h3>' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p></div>').join('') + '</div></div></section>' : '') +
      (a.productCards ? '<section class="section-warm av-sec"><div class="container"><h2 class="av-h">' + esc(a.productsHeading) + '</h2><div class="av-prods">' +
        a.productCards.map((p) => '<article class="av-prod"><h3>' + esc(p.name) + '</h3>' + (p.status ? '<span class="nc-chip" data-s="prototype">' + esc(p.status) + '</span>' : '') + '<p>' + esc(p.message) + '</p><p class="av-gain">' + esc(p.gain) + '</p><a class="btn btn-secondary" href="' + esc(p.href) + '">' + esc(p.cta) + '</a></article>').join('') +
        '</div>' + (a.areaLink ? '<p style="text-align:center"><a class="btn btn-primary" href="' + root + esc(a.areaLink.href) + '">' + esc(a.areaLink.label) + '</a></p>' : '') + (a.note ? '<p class="av-note">' + esc(a.note) + '</p>' : '') + '<p class="av-conf">' + esc(config.confidentialNote) + '</p></div></section>' :
      '<section class="section-warm av-sec"><div class="container"><h2 class="av-h">' + esc(a.refHeading) + '</h2>' +
        (a.note ? '<p class="av-note">' + esc(a.note) + '</p>' : '') + '<div id="aud-proj"></div>' +
        '<p class="av-conf">' + esc(config.confidentialNote) + '</p></div></section>') +
      '<section class="av-sec text-center"><div class="container"><h2 class="av-h">' + esc(config.homeContact.heading) + '</h2><p>' + esc(config.homeContact.text) + '</p>' +
        '<div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="' + esc(mail) + '">Book en demonstration</a>' +
        '<a class="btn btn-secondary" href="' + esc(talk) + '">Lad os tale om din idé</a></div></div></section>';
    if (a.demo && window.NordicLogisticsDemo) NordicLogisticsDemo.render('aud-demo', a.demo);
    if (a.competences && window.NordicCompetences) NordicCompetences.render('aud-comp', a.competences, root);
    if (window.NordicPortfolio) {
      if (!a.productCards) NordicPortfolio.renderProjectCards('aud-proj', a.projects, root);
      if (a.showcase) NordicPortfolio.renderDeviceShowcase('aud-showcase', Object.assign({}, config.deviceShowcase, { projectIds: ['kystforeningen-djursland'] }), root);
    }
  }
  return { render };
})();
