/* Shared motion runtime for the main site and all Emberlern courses. No dependencies.
   Styles and timing tokens: /brand/brand.css. Exposes window.DDMotion { celebrate, toast, shake, glide }. */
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
    // Inside an open pop-up, so the confetti falls in front of it.
    ((options && options.into) || document.body).appendChild(canvas);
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

  /* ---------- Filters: cards glide to their new places instead of jumping ---------- */

  // change() shows and hides the cards. Positions are read before and after it, so any filter can use this.
  function glide(cards, change) {
    if (calm || !cards.length) { change(); return; }
    var grid = cards[0].parentElement;
    function places() {
      var home = grid.getBoundingClientRect();
      return cards.map(function (card) {
        if (card.hidden) return null;
        var box = card.getBoundingClientRect();
        return { x: box.left - home.left, y: box.top - home.top };
      });
    }
    var before = places();
    cards.forEach(function (card) { if (card.ddGlide) card.ddGlide.cancel(); });
    change();
    places().forEach(function (now, i) {
      if (!now) return;
      var was = before[i], from;
      if (was) {
        if (Math.abs(was.x - now.x) < 1 && Math.abs(was.y - now.y) < 1) return;
        from = { translate: (was.x - now.x) + 'px ' + (was.y - now.y) + 'px' };
      } else {
        from = { opacity: 0, scale: 0.94 };
      }
      cards[i].ddGlide = cards[i].animate([from, was ? { translate: '0px 0px' } : { opacity: 1, scale: 1 }],
        { duration: was ? 520 : 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    });
  }

  window.DDMotion = { celebrate: celebrate, toast: toast, shake: shake, glide: glide };

  /* ---------- Entrances and counters ---------- */

  var ENTER = {
    wipe: '.story-photo-card, .service-media, .tr-photo, .faq-photo, .course-thumb, .card .cover',
    slide: '.mod, .q, .ex, .lesson-rail, .src-list a',
    settle: '.dl-card, .feat, .tr-mod, .tr-draw, .tr-card, .vision-tile, .track-stat',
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
        if (!belowFold(el) || el.closest('.reveal') || el.parentElement.classList.contains('dd-stack') || getComputedStyle(el).animationName !== 'none') return;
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

  /* ---------- Pointer: menu words roll up letter by letter ---------- */

  // Words are split on first hover, so links added later by auth.js work too.
  function setUpTextRoll() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.sh-links, .nav-links').forEach(function (menu) {
      menu.addEventListener('pointerover', function (e) {
        var link = e.target.closest('.sh-links > a, .nav-links > li > a, .nav-more-btn');
        if (!link || link.querySelector('.dd-roll')) return;
        var node = link.firstChild;
        if (!node || node.nodeType !== 3 || !node.textContent.trim()) return;
        var text = node.textContent.trim();
        var range = document.createRange();
        range.selectNodeContents(node);
        // <i>, not <span>: the Community button styles its own arrow through "span".
        var roll = document.createElement('i');
        roll.className = 'dd-roll';
        roll.setAttribute('aria-hidden', 'true');
        roll.style.width = range.getBoundingClientRect().width + 'px';
        Array.from(text).forEach(function (letter, i) {
          var part = document.createElement('i');
          part.textContent = letter;
          part.style.setProperty('--dd-i', i);
          roll.append(part);
        });
        // Screen readers get the whole word, not single letters.
        if (!link.hasAttribute('aria-label')) link.setAttribute('aria-label', text);
        node.replaceWith(roll);
        roll.getBoundingClientRect(); // start from the resting position
        roll.classList.add('is-ready');
      });
    });
  }

  /* ---------- Scroll: stacking cards and lit steps ---------- */

  var BAR = 92; // room for the menu bar above anything that sticks
  var clamp = function (n) { return Math.min(1, Math.max(0, n)); };

  // Runs measure() now and whenever sizes change, and update() at most once per frame while scrolling.
  function onScroll(measure, update) {
    var waiting = false;
    function request() {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () { waiting = false; update(); });
    }
    function refresh() { measure(); update(); }
    refresh();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', refresh);
    if (document.fonts) document.fonts.ready.then(refresh);
  }

  /* Each card slides over the one before it. If the tallest card does not fit the screen,
     the cards keep their normal layout, so nothing is ever cut off. */
  function setUpStacks() {
    document.querySelectorAll('.services-grid, #how .how').forEach(function (stack) {
      var cards = Array.from(stack.children);
      var PEEK = 14, height = 0, on = false;
      cards.forEach(function (card, i) { card.style.setProperty('--dd-top', BAR + i * PEEK + 'px'); });

      onScroll(function () {
        stack.classList.add('dd-stack');
        stack.style.removeProperty('--dd-h');
        height = Math.max.apply(null, cards.map(function (card) { return card.offsetHeight; }));
        on = BAR + PEEK * (cards.length - 1) + height + 16 <= root.clientHeight;
        stack.classList.toggle('dd-stack', on);
        if (on) stack.style.setProperty('--dd-h', height + 'px');
      }, function () {
        if (!on) return;
        var covered = 0;
        var tops = cards.map(function (card) { return card.getBoundingClientRect().top; });
        for (var i = cards.length - 1; i >= 0; i--) {
          cards[i].style.setProperty('--dd-scale', (1 - covered * 0.025).toFixed(4));
          covered += clamp(1 - (tops[i] - BAR - i * PEEK) / height);
        }
      });

      // Tabbing to a link on a covered card brings that card back to the front.
      stack.addEventListener('focusin', function (e) {
        if (!on || !e.target.matches(':focus-visible')) return;
        var i = cards.findIndex(function (card) { return card.contains(e.target); });
        var gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
        var top = stack.getBoundingClientRect().top + scrollY + i * (height + gap) - BAR - i * PEEK;
        window.scrollTo({ top: top, behavior: 'instant' });
      });
    });
  }

  /* Courses page: the heading holds still while the three steps light up in turn.
     On phones and short screens nothing is held; steps light up as they are reached. */
  function setUpSteps() {
    var grid = document.querySelector('.formats-sec .steps-grid');
    if (!grid) return;
    var steps = Array.from(grid.children);
    var wrap = document.createElement('div');
    var stage = document.createElement('div');
    var intro = document.createElement('div');
    wrap.className = 'dd-steps';
    stage.className = 'dd-steps-stage';
    grid.before(wrap);
    while (wrap.previousElementSibling) intro.prepend(wrap.previousElementSibling);
    stage.append(intro, grid);
    wrap.append(stage);

    var wide = window.matchMedia('(min-width: 961px)');
    var pinned = false, top = 0, travel = 0;
    onScroll(function () {
      wrap.classList.toggle('is-pinned', wide.matches);
      var room = root.clientHeight;
      pinned = wide.matches && BAR + stage.offsetHeight + 16 <= room;
      wrap.classList.toggle('is-pinned', pinned);
      if (!pinned) return;
      top = Math.max(BAR, (room - stage.offsetHeight) / 2);
      travel = room * 1.1;
      wrap.style.setProperty('--dd-top', top + 'px');
      wrap.style.setProperty('--dd-h', stage.offsetHeight + travel + 'px');
    }, function () {
      var now = 0, p;
      if (pinned) {
        p = clamp((top - wrap.getBoundingClientRect().top) / travel);
        now = Math.min(steps.length - 1, Math.floor(p * steps.length));
      } else if (steps[0].offsetTop === steps[steps.length - 1].offsetTop) {
        // Side by side: light them left to right as the row moves up the screen.
        p = clamp((innerHeight * 0.75 - grid.getBoundingClientRect().top) / (innerHeight * 0.5));
        now = Math.min(steps.length - 1, Math.floor(p * steps.length));
      } else {
        steps.forEach(function (step, i) { if (step.getBoundingClientRect().top < innerHeight * 0.55) now = i; });
      }
      steps.forEach(function (step, i) {
        step.classList.toggle('is-now', i === now);
        step.classList.toggle('is-done', i < now);
      });
    });
  }

  /* ---------- Certificate: tilts and catches the light under the pointer ---------- */

  function setUpShine() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.dd-shine').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var box = card.parentElement.getBoundingClientRect();
        var x = clamp((e.clientX - box.left) / box.width), y = clamp((e.clientY - box.top) / box.height);
        card.classList.add('is-lit');
        card.style.setProperty('--dd-ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
        card.style.setProperty('--dd-rx', ((0.5 - y) * 7).toFixed(2) + 'deg');
        card.style.setProperty('--dd-light', (x * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-lit');
        card.style.removeProperty('--dd-rx');
        card.style.removeProperty('--dd-ry');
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
    setUpTextRoll();
    setUpStacks();
    setUpSteps();
    setUpShine();
    if (!document.body.classList.contains('savanna-lms')) setUpEntrances();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
