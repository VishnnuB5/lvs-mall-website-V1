/* LVS Mall website: clean addresses for homepage sections (lvsmall.com/visit, not lvsmall.com/#visit).
   The server (.htaccess) serves the homepage at /visit, /map and so on; this file scrolls to the right
   section and keeps "#" out of the address bar for every in-page link. No dependencies. */
(function () {
  'use strict';
  var SECTIONS = ['categories', 'amenities', 'directory', 'map', 'visit', 'faq'];

  function base() { return location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1); }
  function last(path) { return path.split('/').pop(); }
  function onHome() { return !!document.getElementById('directory') && !!document.getElementById('visit'); }

  // Scroll to an element (or the top of the page) and move keyboard focus there without a second jump.
  function jump(el, smooth) {
    var behavior = smooth ? 'smooth' : 'instant';
    if (!el) { window.scrollTo({ top: 0, behavior: behavior }); return; }
    el.scrollIntoView({ behavior: behavior });
    if (smooth) {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      try { el.focus({ preventScroll: true }); } catch (e) { /* older browsers */ }
    }
  }

  // Which homepage section a path points to: a section id, 'top' for the homepage itself, or '' for neither.
  function sectionOf(path) {
    var seg = last(path);
    if (seg === '' || seg === 'index.html') return 'top';
    return SECTIONS.indexOf(seg) > -1 ? seg : '';
  }
  function show(id, smooth) { jump(id === 'top' ? null : document.getElementById(id), smooth); }

  function start() {
    var home = onHome();
    if (home) {
      // Old links such as lvsmall.com/#visit: tidy the address to lvsmall.com/visit.
      var tidy = function () {
        var h = location.hash.slice(1);
        if (h && (h === 'top' || SECTIONS.indexOf(h) > -1)) {
          history.replaceState(null, '', base() + (h === 'top' ? '' : h));
          return h;
        }
        return '';
      };
      tidy();
      window.addEventListener('hashchange', function () { var h = tidy(); if (h) show(h, true); });
      var id = sectionOf(location.pathname);
      if (id && id !== 'top') {
        show(id, false);
        // Images and the mall map can change the page height while loading; settle on the section once done.
        window.addEventListener('load', function () { if (sectionOf(location.pathname) === id) show(id, false); });
      }
      window.addEventListener('popstate', function () { var s = sectionOf(location.pathname); if (s) show(s, false); });
    }

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      var href = a.getAttribute('href');

      // Same-page anchors (skip link, "On this page" lists): scroll without adding # to the address.
      if (href.charAt(0) === '#') {
        var t = document.getElementById(href.slice(1));
        if (t) { e.preventDefault(); jump(t, true); }
        return;
      }

      // Homepage section links while already on the homepage: update the address and scroll, no reload.
      if (!home) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.search || url.hash) return;
      var id = sectionOf(url.pathname);
      if (!id || url.pathname.slice(0, url.pathname.length - last(url.pathname).length) !== base()) return;
      e.preventDefault();
      var clean = base() + (id === 'top' ? '' : id);
      if (clean !== location.pathname) history.pushState(null, '', clean);
      show(id, true);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
