/* Main site behaviour: phone menu for the information pages, infinity galleries,
   footer ripples and keyboard access for clickable image cards. No dependencies. */
(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setUpMenu() {
    var header = document.querySelector('.sh');
    if (!header) return;
    var toggle = header.querySelector('.sh-toggle');
    function set(open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    }
    toggle.addEventListener('click', function () { set(!header.classList.contains('is-open')); });
    header.addEventListener('click', function (e) { if (e.target.closest('.sh-links a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) { set(false); toggle.focus(); }
    });
  }

  /* The items are copied once on each side. When scrolling stops outside the original set,
     the track moves by exactly one set, so the visitor never reaches an end. */
  function setUpGallery(gallery) {
    var track = gallery.querySelector('.ig-track');
    var counter = gallery.querySelector('.ig-controls span');
    var originals, total, all, loops;

    function copy(item) {
      var clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.tabIndex = -1;
      return clone;
    }
    /* Shows these items. A set that fits on the screen stays still, so no card is seen twice. */
    function fill(items) {
      originals = items;
      total = items.length;
      track.replaceChildren.apply(track, items);
      gallery.classList.remove('is-still');
      loops = total > 1 && items[total - 1].offsetLeft + items[total - 1].offsetWidth > track.clientWidth;
      gallery.classList.toggle('is-still', !loops);
      if (loops) {
        track.prepend.apply(track, items.map(copy));
        track.append.apply(track, items.map(copy));
      }
      all = Array.from(track.children);
      if (loops) jump(offsetFor(total));
      showCount();
    }

    function setWidth() { return originals[0].offsetLeft - all[0].offsetLeft; }
    function offsetFor(i) { return all[i].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft); }
    function current() {
      var step = all[1].offsetLeft - all[0].offsetLeft;
      return Math.max(0, Math.min(all.length - 1, Math.round((track.scrollLeft - offsetFor(0)) / step)));
    }
    function jump(left) { track.scrollTo({ left: left, behavior: 'instant' }); }
    function recentre() {
      if (!loops) return;
      var i = current();
      if (i < total) jump(track.scrollLeft + setWidth());
      else if (i >= total * 2) jump(track.scrollLeft - setWidth());
    }
    function showCount() { if (loops && track.clientWidth) counter.textContent = (current() % total) + 1 + ' of ' + total; }
    function go(step) {
      recentre();
      track.scrollTo({ left: offsetFor(current() + step), behavior: calm ? 'instant' : 'smooth' });
    }

    gallery.querySelector('[data-ig="prev"]').addEventListener('click', function () { go(-1); });
    gallery.querySelector('[data-ig="next"]').addEventListener('click', function () { go(1); });
    track.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1);
    });

    var idle;
    track.addEventListener('scroll', function () {
      if (!loops) return;
      showCount();
      clearTimeout(idle);
      idle = setTimeout(function () { if (!dragging) recentre(); }, 160);
    }, { passive: true });

    /* Mouse drag. Touch and trackpads already scroll natively. */
    var dragging = false, moved = false, startX = 0, startLeft = 0;
    track.addEventListener('pointerdown', function (e) {
      if (!loops || e.pointerType !== 'mouse' || e.button !== 0) return;
      dragging = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      if (!moved && Math.abs(e.clientX - startX) < 6) return;
      moved = true;
      track.classList.add('is-dragging');
      track.scrollLeft = startLeft - (e.clientX - startX);
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false;
      if (!moved) return;
      var target = offsetFor(current());
      track.scrollTo({ left: target, behavior: calm ? 'instant' : 'smooth' });
      setTimeout(function () { track.classList.remove('is-dragging'); }, 350);
    });
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });
    track.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);

    fill(Array.from(track.children));
    var width = track.clientWidth;
    window.addEventListener('resize', function () {
      if (!track.clientWidth || track.clientWidth === width) return;
      width = track.clientWidth;
      var at = loops ? current() % total : 0;
      fill(originals);
      if (loops) jump(offsetFor(total + at));
    });
    return fill;
  }

  /* "Our impact": buttons that show one kind of work at a time, in a carousel or a grid.
     Menu links such as /#mentorship open the matching set. */
  var LINKS = { workshops: 'webinars', 'live-sessions': 'webinars', speaking: 'events', gallery: 'all', impact: 'all' };
  function setUpImpact(box) {
    var buttons = Array.from(box.querySelectorAll('[data-show]'));
    var small = box.querySelector('.im-tabs--small');
    var blurb = box.querySelector('.im-blurb');
    var items = Array.from(box.querySelectorAll('[data-group]'));
    var carousel = box.querySelector('.ig');
    var fill = carousel && setUpGallery(carousel);

    function show(name) {
      var people = name === 'mentors' || name === 'mentees';
      buttons.forEach(function (b) {
        var on = b.dataset.show === name || (people && b.dataset.show === 'mentorship');
        b.setAttribute('aria-pressed', String(on));
        if (on && b.dataset.blurb) blurb.textContent = b.dataset.blurb;
      });
      small.hidden = !people && name !== 'mentorship';
      var chosen = items.filter(function (i) { return name === 'all' || i.dataset.group.split(' ').includes(name); });
      if (fill) fill(chosen);
      else items.forEach(function (i) { i.parentElement.hidden = !chosen.includes(i); });
    }
    function follow(hash) {
      var name = hash.slice(1);
      name = LINKS[name] || name;
      if (buttons.some(function (b) { return b.dataset.show === name; })) show(name);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-show]');
      if (b) show(b.dataset.show);
    });
    // A link to the set that is already in the address does not fire "hashchange", so clicks count too.
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href*="#"]');
      if (link && link.pathname === location.pathname) follow(link.hash);
    });
    window.addEventListener('hashchange', function () { follow(location.hash); });
    follow(location.hash);
  }

  function setUpImageCards() {
    document.querySelectorAll('[onclick^="openLightbox"]:not(button)').forEach(function (card) {
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
      });
    });
  }

  /* ---------- Footer pond: moving, clicking or tapping makes ripples; a drop falls now and then ---------- */

  function setUpPond(footer) {
    // Large footers use a coarser grid to stay light on older computers.
    var CELL = footer.clientWidth * footer.clientHeight > 7e5 ? 4 : 3, STEP = 1000 / 60, DROP_EVERY = 3400;
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    var light = getComputedStyle(footer).getPropertyValue('--pond').trim().split(/\s+/).map(Number);
    var w = 0, h = 0, now, before, image;
    canvas.className = 'pond';
    canvas.setAttribute('aria-hidden', 'true');
    footer.prepend(canvas);

    function measure() {
      var nw = Math.ceil(footer.clientWidth / CELL), nh = Math.ceil(footer.clientHeight / CELL);
      if ((nw === w && nh === h) || nw < 3 || nh < 3) return;
      w = canvas.width = nw;
      h = canvas.height = nh;
      now = new Float32Array(w * h);
      before = new Float32Array(w * h);
      image = ctx.createImageData(w, h);
    }
    function drop(x, y, size, force) {
      if (!w) return;
      var cx = x / CELL, cy = y / CELL, reach = Math.ceil(size * 2.5);
      for (var j = Math.max(1, Math.floor(cy - reach)); j <= Math.min(h - 2, cy + reach); j++) {
        for (var i = Math.max(1, Math.floor(cx - reach)); i <= Math.min(w - 2, cx + reach); i++) {
          var d2 = (i - cx) * (i - cx) + (j - cy) * (j - cy);
          now[j * w + i] -= force * Math.exp(-d2 / (size * size));
        }
      }
    }
    // A drop bobs three times as it sinks, which sends out a set of thin rings.
    var bobs = [];
    function splash(x, y, force) { bobs.push({ x: x, y: y, force: force, age: 0 }); }
    function bob() {
      bobs = bobs.filter(function (b) {
        drop(b.x, b.y, 2, b.force * Math.sin(b.age * Math.PI / 9) * (1 - b.age / 54));
        return ++b.age < 54;
      });
    }
    function step() {
      bob();
      for (var j = 1; j < h - 1; j++) {
        for (var i = j * w + 1, end = i + w - 2; i < end; i++) {
          before[i] = (now[i] * 2 - before[i] + 0.22 * (now[i - 1] + now[i + 1] + now[i - w] + now[i + w] - 4 * now[i])) * 0.985;
        }
      }
      var swap = now; now = before; before = swap;
    }
    function paint() {
      var px = image.data;
      for (var j = 1; j < h - 1; j++) {
        for (var i = j * w + 1, end = i + w - 2; i < end; i++) {
          var slope = now[i - 1] - now[i + 1] + now[i - w] - now[i + w], k = i * 4;
          var bright = slope > 0;
          px[k] = bright ? light[0] : 0;
          px[k + 1] = bright ? light[1] : 0;
          px[k + 2] = bright ? light[2] : 0;
          px[k + 3] = (bright ? 80 : 62) * (1 - Math.exp(-Math.abs(slope) * 1.5));
        }
      }
      ctx.putImageData(image, 0, 0);
    }

    var frame = 0, last = 0, owed = 0, next = 500;
    function run(time) {
      frame = requestAnimationFrame(run);
      if (!w) return;
      var gap = last ? Math.min(time - last, 50) : STEP;
      last = time;
      next -= gap;
      if (next < 0) {
        next = DROP_EVERY * (0.7 + Math.random() * 0.6);
        splash(footer.clientWidth * (0.08 + Math.random() * 0.84), footer.clientHeight * (0.12 + Math.random() * 0.7), 0.34);
      }
      owed += gap;
      if (owed < STEP) return;
      while (owed >= STEP) { step(); owed -= STEP; }
      paint();
    }

    var lastX = 0, lastY = 0;
    function trail(x, y, force) { drop(x, y, 2, force); }
    function place(e, make, force) {
      var box = footer.getBoundingClientRect();
      lastX = e.clientX;
      lastY = e.clientY;
      make(e.clientX - box.left, e.clientY - box.top, force);
    }
    // Listeners only draw: links and the contact form work as before.
    footer.addEventListener('pointermove', function (e) {
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) > 22) place(e, trail, 0.55);
    }, { passive: true });
    footer.addEventListener('pointerdown', function (e) { place(e, splash, 0.5); }, { passive: true });

    new ResizeObserver(measure).observe(footer);
    measure();
    new IntersectionObserver(function (entries) {
      var on = entries[entries.length - 1].isIntersecting;
      if (on && !frame) { last = 0; frame = requestAnimationFrame(run); }
      if (!on) { cancelAnimationFrame(frame); frame = 0; }
    }).observe(footer);
  }

  function start() {
    setUpMenu();
    document.querySelectorAll('[data-impact]').forEach(setUpImpact);
    document.querySelectorAll('.ig').forEach(function (g) { if (!g.closest('[data-impact]')) setUpGallery(g); });
    setUpImageCards();
    if (!calm) document.querySelectorAll('footer.sf, footer.site-footer').forEach(setUpPond);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
