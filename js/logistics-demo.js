/* NORDIC OPERATIONS — Logistik-demo (V7.3): anonymiseret, kun demonstrationsdata fra config. © Nordic Operations */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function bars(rows) {
    var W = 420, H = 170, bw = 34, gap = 16, x0 = 14, max = Math.max.apply(null, rows.map((r) => r[1]));
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Søjlediagram med demonstrationsdata"><path d="M10 140H410" stroke="#C9A768" stroke-opacity=".35"/>';
    rows.forEach(function (r, i) {
      var h = Math.round(r[1] / max * 110), x = x0 + i * (bw + gap);
      out += '<rect x="' + x + '" y="' + (140 - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + (i === 4 ? '#D5B475' : '#C9A768') + '" fill-opacity="' + (i === 4 ? 1 : .7) + '"/><text x="' + (x + bw / 2) + '" y="158" text-anchor="middle" font-size="11" fill="#c9d6cf">' + esc(r[0]) + '</text>';
    });
    return out + '</svg>';
  }
  function rings(rows) {
    var out = '<svg viewBox="0 0 330 130" role="img" aria-label="Kapacitetsringe med demonstrationsdata">', R = 38, C = 2 * Math.PI * R;
    rows.forEach(function (r, i) {
      var cx = 55 + i * 110, d = C * r[1] / 100;
      out += '<circle cx="' + cx + '" cy="52" r="' + R + '" fill="none" stroke="#C9A768" stroke-opacity=".18" stroke-width="9"/><circle cx="' + cx + '" cy="52" r="' + R + '" fill="none" stroke="#D5B475" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + d.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 ' + cx + ' 52)"/>' +
        '<text x="' + cx + '" y="57" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">' + r[1] + '%</text><text x="' + cx + '" y="118" text-anchor="middle" font-size="11" fill="#c9d6cf">' + esc(r[0]) + '</text>';
    });
    return out + '</svg>';
  }
  function render(id, d) {
    var m = document.getElementById(id); if (!m || !d) return;
    m.innerHTML = '<div class="ld"><div class="ld-card"><h3>' + esc(d.flowTitle) + '</h3><div class="ld-kpis">' +
      d.kpis.map((k) => '<div class="ld-kpi"><b>' + esc(k[1]) + '</b><span>' + esc(k[0]) + '</span></div>').join('') + '</div>' + bars(d.flow) + '</div>' +
      '<div class="ld-card ld-card--cap"><h3>' + esc(d.capTitle) + '</h3>' + rings(d.cap) + '</div></div><p class="ld-note">' + esc(d.note) + '</p>';
  }
  window.NordicLogisticsDemo = { render: render };
})();
