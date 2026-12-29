/* Main site behaviour: phone menu for the information pages, infinity galleries,
   and keyboard access for clickable image cards. No dependencies. */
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

  function start() {
    setUpMenu();
    document.querySelectorAll('[data-impact]').forEach(setUpImpact);
    document.querySelectorAll('.ig').forEach(function (g) { if (!g.closest('[data-impact]')) setUpGallery(g); });
    setUpImageCards();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
