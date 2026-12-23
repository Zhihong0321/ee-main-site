/* Counts taps on WhatsApp, phone and email links, with the page and where the visit started.
   No name, number or IP address is sent. Any problem here is ignored, so links always work. */
(function () {
  try {
    var KEY = 'eg_entry', entry = null;
    try { entry = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { /* storage blocked */ }
    if (!entry) {
      entry = { url: location.pathname + location.search, ref: document.referrer || '' };
      try { sessionStorage.setItem(KEY, JSON.stringify(entry)); } catch (e) { /* storage blocked */ }
    }
    document.addEventListener('click', function (ev) {
      try {
        var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
        if (!a) return;
        var h = a.getAttribute('href') || '';
        var kind = /^tel:/i.test(h) ? 'phone' : /^mailto:/i.test(h) ? 'email'
          : /(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b/i.test(h) ? 'whatsapp' : '';
        if (!kind) return;
        var body = JSON.stringify({ kind: kind, page: location.pathname, entryUrl: entry.url, entryReferer: entry.ref });
        if (!(navigator.sendBeacon && navigator.sendBeacon('/api/contact-click', body))) {
          fetch('/api/contact-click', { method: 'POST', body: body, keepalive: true }).catch(function () {});
        }
      } catch (e) { /* never block the link */ }
    }, true);
  } catch (e) { /* never break the page */ }
})();
