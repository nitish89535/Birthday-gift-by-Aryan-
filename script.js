(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');

  // Open Your Surprise -> scroll to the letter
  var openBtn = doc.getElementById('open');
  if (openBtn) openBtn.addEventListener('click', function () {
    var t = doc.getElementById('letter');
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Falling petals + sparkles (kept light for phones)
  var box = doc.getElementById('petals');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (box && !reduce) {
    var n = window.innerWidth < 600 ? 14 : 26;
    for (var i = 0; i < n; i++) {
      var p = doc.createElement('i');
      if (i % 3 === 0) p.className = 's';
      p.style.left = Math.random() * 100 + '%';
      p.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
      p.style.animationDuration = (9 + Math.random() * 12) + 's';
      p.style.animationDelay = (-Math.random() * 20) + 's';
      p.style.transform = 'scale(' + (0.6 + Math.random() * 0.8) + ')';
      box.appendChild(p);
    }
  }

  // Reveal on scroll
  var items = [].slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
  // safety net: never leave anything hidden
  setTimeout(function () { items.forEach(function (el) { el.classList.add('in'); }); }, 4000);

  // Side dots
  var secs = [].slice.call(doc.querySelectorAll('.screen'));
  var dots = doc.getElementById('dots');
  var btns = secs.map(function (s) {
    var b = doc.createElement('button');
    b.setAttribute('aria-label', s.getAttribute('data-title') || 'Section');
    b.addEventListener('click', function () { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    dots.appendChild(b);
    return b;
  });
  function mark() {
    var mid = window.scrollY + window.innerHeight * 0.4, cur = 0;
    secs.forEach(function (s, i) { if (s.offsetTop <= mid) cur = i; });
    btns.forEach(function (b, i) { b.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', mark, { passive: true });
  mark();

  // Only one video plays at a time
  var vids = [].slice.call(doc.querySelectorAll('video'));
  vids.forEach(function (v) {
    v.addEventListener('play', function () {
      vids.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });
})();
