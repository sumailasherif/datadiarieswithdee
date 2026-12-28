/* Shared motion runtime for the main site and all Emberlern courses. No dependencies.
   Styles and timing tokens: /brand/brand.css. Exposes window.DDMotion { celebrate, toast, shake }. */
(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Feedback: toast, shake, confetti ---------- */

  function toast(text) {
    var stack = document.querySelector('.dd-toasts');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'dd-toasts';
      stack.setAttribute('role', 'status');
      document.body.appendChild(stack);
    }
    var el = document.createElement('div');
    el.className = 'dd-toast';
    el.textContent = text;
    stack.appendChild(el);
    if (!calm) {
      el.animate(
        [{ opacity: 0, translate: '0 16px', scale: 0.96 }, { opacity: 1, translate: '0 0', scale: 1 }],
        { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }
    setTimeout(function () {
      if (calm) { el.remove(); return; }
      el.animate([{ opacity: 1 }, { opacity: 0, translate: '0 8px' }], { duration: 200, fill: 'forwards' })
        .onfinish = function () { el.remove(); };
    }, 4500);
  }

  function shake(el) {
    if (calm || !el) return;
    el.classList.remove('dd-shake');
    void el.offsetWidth;
    el.classList.add('dd-shake');
  }

  function celebrate(options) {
    if (calm) return;
    var small = options && options.small;
    var x = options && options.x != null ? options.x : innerWidth / 2;
    var y = options && options.y != null ? options.y : innerHeight * 0.4;
    var css = getComputedStyle(root);
    var colours = ['--brand-action', '--brand-soft-accent', '--brand-ink', '--brand-rule'].map(function (name) {
      return css.getPropertyValue(name).trim();
    });
    var canvas = document.createElement('canvas');
    var ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
    var life = small ? 700 : 2200;
    var bits = Array.from({ length: small ? 16 : 120 }, function (_, i) {
      var angle = small ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
      var speed = (small ? 90 : 260) + Math.random() * (small ? 110 : 520);
      return {
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        size: (small ? 4 : 6) + Math.random() * 5, spin: (Math.random() - 0.5) * 12, colour: colours[i % colours.length]
      };
    });
    var start = performance.now();
    (function frame(now) {
      var elapsed = Math.max(0, now - start);
      if (elapsed >= life) { canvas.remove(); return; }
      var t = elapsed / 1000;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalAlpha = Math.min(1, (life - elapsed) / (life * 0.35));
      bits.forEach(function (b) {
        ctx.save();
        ctx.translate(x + b.vx * t, y + b.vy * t + (small ? 120 : 420) * t * t);
        ctx.rotate(b.spin * t);
        ctx.fillStyle = b.colour;
        ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size * 0.6);
        ctx.restore();
      });
      requestAnimationFrame(frame);
    })(start);
  }

  window.DDMotion = { celebrate: celebrate, toast: toast, shake: shake };

  /* ---------- Entrances and counters ---------- */

  var ENTER = {
    wipe: '.story-photo-card, .service-media, .faq-photo, .course-thumb, .card .cover',
    slide: '.mod, .q, .ex, .lesson-rail, .src-list a',
    settle: '.dl-card, .feat, .vision-tile, .track-stat',
    rise: '.qa-block, .dec, .bar-row'
  };
  var COUNT = '.track-stat strong, .proof-big-stat, .tile b, .spec b';

  function belowFold(el) {
    var box = el.getBoundingClientRect();
    return box.height > 0 && box.top > innerHeight * 0.92;
  }

  function splitWords(heading) {
    var index = 0;
    (function walk(node) {
      Array.from(node.childNodes).forEach(function (child) {
        if (child.nodeType === 1) { walk(child); return; }
        if (child.nodeType !== 3 || !child.textContent.trim()) return;
        var out = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { out.append(part); return; }
          var word = document.createElement('span');
          var inner = document.createElement('span');
          word.className = 'dd-word';
          inner.textContent = part;
          inner.style.setProperty('--dd-w', Math.min(index++, 14));
          word.append(inner);
          out.append(word);
        });
        child.replaceWith(out);
      });
    })(heading);
    heading.classList.add('dd-split');
  }

  function countUp(el) {
    var node = el.firstChild;
    var match = node && node.nodeType === 3 && node.textContent.match(/^(\s*~?)(\d+)([\s\S]*)$/);
    if (!match) return;
    var original = node.textContent;
    var target = +match[2];
    var start = performance.now();
    (function tick(now) {
      var p = Math.min(1, Math.max(0, now - start) / 1100);
      node.textContent = p < 1 ? match[1] + Math.round(target * (1 - Math.pow(1 - p, 4))) + match[3] : original;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  function setUpEntrances() {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        seen.unobserve(entry.target);
        entry.target.classList.add('is-in');
        // Hand transitions back to the element's own hover styles once it has arrived.
        setTimeout(function () { entry.target.classList.remove('dd-enter'); }, 1200);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    Object.keys(ENTER).forEach(function (kind) {
      document.querySelectorAll(ENTER[kind]).forEach(function (el) {
        if (!belowFold(el) || el.closest('.reveal') || getComputedStyle(el).animationName !== 'none') return;
        var siblings = Array.from(el.parentElement.children);
        el.dataset.enter = kind;
        el.style.setProperty('--dd-i', Math.min(siblings.indexOf(el), 5));
        el.classList.add('dd-enter');
        seen.observe(el);
      });
    });

    document.querySelectorAll('section h2').forEach(function (heading) {
      if (!belowFold(heading) || heading.closest('.reveal, a, summary') || heading.querySelector('a, button, svg')) return;
      if (/text/.test(getComputedStyle(heading).webkitBackgroundClip)) return;
      splitWords(heading);
      seen.observe(heading);
    });

    var counted = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counted.unobserve(entry.target);
        countUp(entry.target);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(COUNT).forEach(function (el) { counted.observe(el); });
  }

  /* ---------- Pointer: magnetic main buttons ---------- */

  function setUpMagnetic() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.hero .btn-primary, .hero-page .btn-primary, .cta-section .btn-primary, .welcome .btn-white, .final .btn').forEach(function (btn) {
      btn.classList.add('dd-magnetic');
      btn.addEventListener('pointermove', function (e) {
        var box = btn.getBoundingClientRect();
        btn.classList.add('is-tracking');
        btn.style.setProperty('--dd-x', ((e.clientX - box.left - box.width / 2) * 0.16).toFixed(1) + 'px');
        btn.style.setProperty('--dd-y', ((e.clientY - box.top - box.height / 2) * 0.24).toFixed(1) + 'px');
      });
      btn.addEventListener('pointerleave', function () {
        btn.classList.remove('is-tracking');
        btn.style.removeProperty('--dd-x');
        btn.style.removeProperty('--dd-y');
      });
    });
  }

  /* ---------- Shared element: course cover grows into the course header ---------- */

  function courseHeader() {
    return document.querySelector('body[data-course] .masthead, body[data-course]:not(.savanna-lms) header.head');
  }

  function setUpCourseTransition() {
    var header = courseHeader();
    if (header) header.style.viewTransitionName = 'dd-course';
    document.addEventListener('click', function (e) {
      var link = e.target.closest && e.target.closest('a[href*="course-"]');
      if (!link || link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var card = link.closest('article, .card, .course-card');
      var cover = card && card.querySelector('.cover, .course-thumb');
      if (cover) cover.style.viewTransitionName = 'dd-course';
    });
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      document.querySelectorAll('.cover, .course-thumb').forEach(function (el) { el.style.viewTransitionName = ''; });
    });
  }

  function drawConnectedLine() {
    var header = courseHeader();
    if (!header) return;
    header.classList.add('dd-line-host');
    header.insertAdjacentHTML('beforeend',
      '<svg class="dd-line" viewBox="0 0 380 120" aria-hidden="true">' +
      '<path pathLength="1" d="M12 100H120L170 50H240L276 18H368"/>' +
      '<rect x="4" y="92" width="16" height="16"/><rect x="360" y="10" width="16" height="16"/></svg>');
  }

  /* ---------- Courses platform: animate only what changed after a redraw ---------- */

  // Animations only, no added elements: the runtime redraws this markup on every click.
  function revealLesson() {
    var title = document.querySelector('.lms-editorial-h1');
    if (title) {
      title.animate([
        { clipPath: 'inset(-10% 0 110% 0)', translate: '0 45%' },
        { clipPath: 'inset(-10% 0 -20% 0)', translate: '0 0' }
      ], { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
    document.querySelectorAll('.lms-reading-column img').forEach(function (img) {
      if (belowFold(img)) return;
      img.animate([
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0 0 0 0)' }
      ], { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    });
  }

  function setUpLms() {
    if (!document.body.classList.contains('savanna-lms')) return;
    var lastLesson = null;
    var lastBar = null;
    var lastWidth = null;
    function sync() {
      var title = document.querySelector('.lms-lesson-item[aria-current="page"]');
      var lesson = title && title.getAttribute('data-select-lesson');
      if (lesson) {
        document.body.classList.toggle('dd-same-lesson', lesson === lastLesson);
        if (lesson !== lastLesson && !calm) revealLesson();
        lastLesson = lesson;
      }
      var bar = document.querySelector('.lms-topbar .lms-progress-fill');
      if (bar && bar !== lastBar) {
        var width = bar.style.width;
        if (!calm && width !== (lastWidth || '0%')) {
          bar.animate([{ width: lastWidth || '0%' }, { width: width }], { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
        }
        lastBar = bar;
        lastWidth = width;
      }
    }
    new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
    sync();
  }

  /* ---------- Smooth wheel scrolling, one switch for every page ---------- */

  function setUpGlide() {
    // Touch screens and pages that handle the wheel themselves keep native scrolling.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || root.hasAttribute('data-no-glide')) return;
    var script = document.createElement('script');
    script.src = '/brand/lenis.min.js';
    script.onload = function () {
      var glide = new window.Lenis({
        autoRaf: true,
        duration: 1.05,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        // Sideways swipes belong to the galleries.
        virtualScroll: function (e) { return Math.abs(e.deltaX) <= Math.abs(e.deltaY); },
        // Side lists, menus, text boxes and pop-ups scroll themselves.
        prevent: function (el) {
          if (el === document.body) return false;
          if (el.localName === 'dialog') return true;
          return el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY);
        }
      });
      // A click, key press or Back button may move the page itself, so end any glide first.
      function settle() { if (glide.isScrolling === 'smooth') glide.reset(); }
      window.addEventListener('pointerdown', settle, true);
      window.addEventListener('keydown', settle, true);
      window.addEventListener('popstate', settle);
    };
    document.head.appendChild(script);
  }

  function setUpFormErrors() {
    var msg = document.getElementById('msg');
    if (!msg) return;
    new MutationObserver(function () {
      if (msg.classList.contains('err')) shake(msg);
    }).observe(msg, { childList: true });
  }

  function start() {
    drawConnectedLine();
    setUpLms();
    setUpFormErrors();
    if (calm) return;
    setUpGlide();
    setUpCourseTransition();
    setUpMagnetic();
    if (!document.body.classList.contains('savanna-lms')) setUpEntrances();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
