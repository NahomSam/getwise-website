// GetWise Tutoring — dynamic enhancements; site works without JS. gw-anim
(function () {
  document.documentElement.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky header shadow on scroll
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll-reveal with stagger within groups
  var targets = document.querySelectorAll(
    '.section h2, .section-intro, .card, .steps li, .testimonial, details, .contact-actions, .contact-note'
  );
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('reveal', 'in'); });
  } else {
    var groups = {};
    targets.forEach(function (el) {
      el.classList.add('reveal');
      var parent = el.parentElement;
      var key = parent ? (parent.className || parent.tagName) : 'x';
      groups[key] = (groups[key] || 0) + 1;
      el.style.transitionDelay = Math.min((groups[key] - 1) * 90, 360) + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  // Smooth FAQ accordion (native <details>, animated height)
  document.querySelectorAll('details').forEach(function (det) {
    var summary = det.querySelector('summary');
    var body = det.querySelector('p');
    if (!summary || !body || reduced) return;
    body.classList.add('faq-body');
    summary.addEventListener('click', function (e) {
      e.preventDefault();
      if (det.open) {
        body.style.height = body.scrollHeight + 'px';
        requestAnimationFrame(function () {
          body.style.transition = 'height .35s ease, opacity .35s ease';
          body.style.height = '0px';
          body.style.opacity = '0';
        });
        setTimeout(function () {
          det.open = false;
          body.style.cssText = '';
        }, 360);
      } else {
        det.open = true;
        var h = body.scrollHeight;
        body.style.height = '0px';
        body.style.opacity = '0';
        requestAnimationFrame(function () {
          body.style.transition = 'height .35s ease, opacity .35s ease';
          body.style.height = h + 'px';
          body.style.opacity = '1';
        });
        setTimeout(function () { body.style.cssText = ''; }, 380);
      }
    });
  });
})();
