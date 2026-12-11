(function () {
  // Header: the utility row slides away and the bar turns solid once the page scrolls.
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
  }

  // Mobile menu: close after choosing a link, on Escape, or on a click outside it.
  var menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.open = false; });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
    document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  // Sections, cards and steps reveal as they scroll into view; items in a group follow one another.
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    group.querySelectorAll(':scope > [data-reveal]').forEach(function (el, i) {
      el.style.setProperty('--rd', (i * 110) + 'ms');
    });
  });
  var watched = document.querySelectorAll('[data-reveal], [data-watch]');
  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); reveal.unobserve(entry.target); }
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
    watched.forEach(function (el) { reveal.observe(el); });
  } else {
    watched.forEach(function (el) { el.classList.add('is-in'); });
  }

  var explorer = document.querySelector('.explorer');
  var drawing = explorer && explorer.querySelector('.drawing');

  // The drawing inks itself in the first time it scrolls into view.
  if (explorer) {
    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { explorer.classList.add('is-visible'); seen.disconnect(); }
      }, {threshold: 0.25});
      seen.observe(explorer);
    } else {
      explorer.classList.add('is-visible');
    }
  }

  // Phones: the drawing scrolls sideways and starts on the building.
  var figure = explorer && explorer.querySelector('.explorer-drawing');
  var phone = window.matchMedia ? window.matchMedia('(max-width: 759px)') : {matches: false};
  if (figure && phone.matches && drawing) {
    var unit = drawing.getBoundingClientRect().width / drawing.viewBox.baseVal.width;
    var inset = parseFloat(getComputedStyle(figure).paddingLeft) || 0;
    figure.scrollLeft = inset + 910 * unit - figure.clientWidth / 2;   // 910: the building's centre line
  }

  // Explorer: pointing at or choosing a service lights up where it sits in the building.
  if (explorer && drawing) {
    var parts = {
      roads: '.road, [data-dim=roads] .dim',
      buildings: '.layer-structure .cut:not(.road):not(.ground), [data-dim=buildings] .dim',
      it: '.room-office .it',
      furniture: '.room-office .furn',
      medical: '.room-medical path',
      labs: '.room-labs path',
      av: '.room-av path',
      web: '.room-web path',
      cctv: '.room-cctv path',
      machinery: '.machine'
    };
    // Turnkey covers everything in the drawing.
    parts.turnkey = Object.keys(parts).map(function (k) { return parts[k]; }).join(', ');
    var buttons = explorer.querySelectorAll('.legend button');
    var pinned = null;

    var light = function (area) {
      explorer.querySelectorAll('.is-lit').forEach(function (el) { el.classList.remove('is-lit'); });
      if (!area || !parts[area]) return;
      drawing.querySelectorAll(parts[area]).forEach(function (el) { el.classList.add('is-lit'); });
      explorer.querySelectorAll('[data-area="' + area + '"]').forEach(function (el) { el.classList.add('is-lit'); });
    };
    // On phones, glide the drawing so the chosen part is in view.
    var glideTo = function (area) {
      if (!phone.matches || !figure || !area) return;
      var lit = drawing.querySelectorAll(parts[area]);
      if (!lit.length) return;
      var lo = Infinity, hi = -Infinity;
      lit.forEach(function (el) { var box = el.getBBox(); lo = Math.min(lo, box.x); hi = Math.max(hi, box.x + box.width); });
      var scale = drawing.getBoundingClientRect().width / drawing.viewBox.baseVal.width;
      var pad = parseFloat(getComputedStyle(figure).paddingLeft) || 0;
      figure.scrollTo({left: pad + (lo + hi) / 2 * scale - figure.clientWidth / 2, behavior: 'smooth'});
    };
    var pin = function (area) {
      pinned = pinned === area ? null : area;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.area === pinned)); });
      light(pinned);
      glideTo(pinned);
    };
    var rest = function () { light(pinned); };

    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('mouseenter', function () { light(b.dataset.area); });
      b.addEventListener('focus', function () { light(b.dataset.area); });
      b.addEventListener('mouseleave', rest);
      b.addEventListener('blur', rest);
      b.addEventListener('click', function () { pin(b.dataset.area); });
    });
    drawing.querySelectorAll('.tag').forEach(function (tag) {
      var area = tag.getAttribute('data-area');
      tag.addEventListener('mouseenter', function () { light(area); });
      tag.addEventListener('mouseleave', rest);
      tag.addEventListener('click', function () { pin(area); });
    });
  }

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
