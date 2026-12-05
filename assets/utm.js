(function () {
  var page = (location.pathname.replace(/^\/+|\/+$/g, '') || 'home').replace(/\//g, '-');
  function tag(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var u;
    try { u = new URL(a.href); } catch (x) { return; }
    var h = u.hostname.toLowerCase();
    var ours = h === 'solymix.com' || h === 'www.solymix.com';
    var out = /(^|\.)etsy\.com$/.test(h) || /(^|\.)payhip\.com$/.test(h) || /\.solymix\.com$/.test(h);
    if (ours || !out || u.searchParams.has('utm_source')) return;
    u.searchParams.set('utm_source', 'solymix');
    u.searchParams.set('utm_medium', 'site');
    u.searchParams.set('utm_campaign', page);
    a.href = u.toString();
  }
  ['click', 'auxclick', 'contextmenu'].forEach(function (t) {
    document.addEventListener(t, tag, true);
  });
})();
