// The two header gears turn with the scroll position, in opposite directions so the teeth mesh.
(function () {
  var w = document.querySelector('.logo .w');
  var m = document.querySelector('.logo .m');
  if (!w || !m) return;
  var DEG_PER_PX = 0.2;
  var ticking = false;
  function paint() {
    var y = window.scrollY || 0;
    w.style.transform = 'rotate(' + (180 + y * DEG_PER_PX) + 'deg)';
    m.style.transform = 'rotate(' + (180 - y * DEG_PER_PX) + 'deg)';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
  paint();
})();

// Parallax: the photo behind the skillset drifts more slowly than the page scrolls.
(function () {
  var bands = document.querySelectorAll('.parallax');
  if (!bands.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function paint() {
    bands.forEach(function (b) {
      var bg = b.querySelector('.pbg');
      if (!bg) return;
      var r = b.getBoundingClientRect();
      var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -0.3;
      var limit = r.height * 0.28;
      offset = Math.max(-limit, Math.min(limit, offset));
      bg.style.transform = 'translate3d(0,' + offset + 'px,0)';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
  window.addEventListener('resize', paint);
  paint();
})();


// Portrait parallax: the headshot drifts down slower than the page scrolls.
(function () {
  var photo = document.querySelector('.hero .photo');
  if (!photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function paint() {
    var hero = photo.parentNode;
    var h = hero.offsetHeight;
    var y = Math.max(0, Math.min(window.scrollY || 0, h));
    photo.style.transform = 'translate3d(0,' + (y * 0.25) + 'px,0)';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
  window.addEventListener('resize', paint);
  paint();
})();

// Centre the intro box on the seam between the hero and the bench photo.
(function () {
  var intro = document.querySelector('.intro');
  if (!intro) return;
  function place() {
    var panel = intro.querySelector('.panel');
    if (!panel) return;
    var half = Math.round(panel.offsetHeight / 2);
    intro.style.marginTop = (-half) + 'px';
    document.documentElement.style.setProperty('--intro-half', half + 'px');
  }
  window.addEventListener('resize', place);
  window.addEventListener('load', place);
  place();
})();

// Scroll-spy: on the home page the highlighted nav item follows the section in view.
(function () {
  var nav = document.querySelector('.site-header nav');
  if (!nav || !document.getElementById('professional')) return;
  var links = nav.querySelectorAll('a');
  var map = [];
  links.forEach(function (a) {
    var h = a.getAttribute('href');
    if (h === 'index.html' || h === './') map.push({ a: a, el: null });
    else if (h && h.charAt(0) === '#') {
      var el = document.querySelector(h);
      if (el) map.push({ a: a, el: el });
    }
  });
  var ticking = false;
  function paint() {
    var line = window.innerHeight * 0.4;
    var active = map[0];
    map.forEach(function (m) {
      var lead = (m.el && m.el.id === 'professional') ? (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--intro-half')) || 0) : 0;
      if (m.el && m.el.getBoundingClientRect().top - lead <= line) active = m;
    });
    if ((window.innerHeight + window.scrollY) >= document.body.scrollHeight - 4) active = map[map.length - 1];
    map.forEach(function (m) {
      if (m === active) m.a.setAttribute('aria-current', 'page');
      else m.a.removeAttribute('aria-current');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
  window.addEventListener('resize', paint);
  window.addEventListener('load', paint);
  paint();
})();

// On the home page, "Home" and the logo scroll to the top instead of reloading the page.
(function () {
  if (!document.getElementById('professional')) return;
  document.querySelectorAll('a[href="index.html"], a[href="./"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
  });
})();
