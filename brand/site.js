/* Main site behaviour: phone menu for the information pages, infinity galleries,
   and keyboard access for clickable image cards. No dependencies. */
(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Videos load from YouTube only when the visitor presses play. Without this script
     the card is an ordinary link to the video. */
  function setUpVideos() {
    document.querySelectorAll('[data-video]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var holder = document.createElement('div');
        holder.className = 'vid-frame';
        var player = document.createElement('iframe');
        player.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&rel=0';
        player.title = link.getAttribute('aria-label').replace('Play video: ', '');
        player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        player.allowFullscreen = true;
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        holder.appendChild(player);
        link.replaceWith(holder);
        player.focus();
      });
    });
  }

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
    var originals = Array.from(track.children);
    var total = originals.length;
    var counter = gallery.querySelector('.ig-controls span');

    function copy(item) {
      var clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.tabIndex = -1;
      return clone;
    }
    track.prepend.apply(track, originals.map(copy));
    track.append.apply(track, originals.map(copy));
    var all = Array.from(track.children);

    function setWidth() { return originals[0].offsetLeft - all[0].offsetLeft; }
    function offsetFor(i) { return all[i].offsetLeft + all[i].offsetWidth / 2 - track.clientWidth / 2; }
    function current() {
      var step = all[1].offsetLeft - all[0].offsetLeft;
      return Math.max(0, Math.min(all.length - 1, Math.round((track.scrollLeft - offsetFor(0)) / step)));
    }
    function jump(left) { track.scrollTo({ left: left, behavior: 'instant' }); }
    function recentre() {
      var i = current();
      if (i < total) jump(track.scrollLeft + setWidth());
      else if (i >= total * 2) jump(track.scrollLeft - setWidth());
    }
    function showCount() { if (track.clientWidth) counter.textContent = (current() % total) + 1 + ' of ' + total; }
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
      showCount();
      clearTimeout(idle);
      idle = setTimeout(function () { if (!dragging) recentre(); }, 160);
    }, { passive: true });

    /* Mouse drag. Touch and trackpads already scroll natively. */
    var dragging = false, moved = false, startX = 0, startLeft = 0;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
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

    jump(offsetFor(total));
    showCount();
    window.addEventListener('resize', function () { if (track.clientWidth) jump(offsetFor(total + (current() % total))); });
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
    document.querySelectorAll('.ig').forEach(setUpGallery);
    setUpImageCards();
    setUpVideos();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
