/* Full-screen infinity gallery. Photos sit in a repeating 3D space made of cubes; only the cubes
   around the viewer exist, so it never ends. Drawn on a 2D canvas: photos always face the viewer.
   The grid in gallery.html is the source of the pictures and the accessible view. */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var canvas = $('gp-canvas'), label = $('gp-label'), pauseBtn = $('gp-pause'), viewBtn = $('gp-view'), dialog = $('gp-dialog');
  var ctx = canvas.getContext && canvas.getContext('2d');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Session flyers first, then photos. The carousel's repeated copies are left out.
  var photos = Array.from(document.querySelectorAll('.ig-item:not([aria-hidden]), .gp-item')).map(function (button) {
    var img = button.querySelector('img');
    return {
      button: button,
      src: img.getAttribute('src'),
      alt: img.alt,
      ratio: img.getAttribute('width') / img.getAttribute('height'),
      tag: button.querySelector('.gp-tag, .ig-tag').textContent,
      title: button.querySelector('.gp-title, .ig-title').textContent,
      meta: button.querySelector('.gp-meta, .ig-meta').textContent
    };
  });

  /* ---------- Large view ---------- */
  var shown = 0;
  function show(i) {
    shown = (i + photos.length) % photos.length;
    var p = photos[shown], caption = $('gp-caption'), title = document.createElement('strong');
    $('gp-photo').src = p.src;
    $('gp-photo').alt = p.alt;
    title.textContent = p.title;
    caption.replaceChildren(title, p.tag + '. ' + p.meta);
    if (!dialog.open) dialog.showModal();
  }
  document.querySelector('.gp').addEventListener('click', function (e) {
    var button = e.target.closest('.gp-item, .ig-item');
    if (!button) return;
    var src = button.querySelector('img').getAttribute('src');
    show(photos.findIndex(function (p) { return p.src === src; }));
  });
  $('gp-prev').addEventListener('click', function () { show(shown - 1); });
  $('gp-next').addEventListener('click', function () { show(shown + 1); });
  $('gp-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(shown - 1);
    if (e.key === 'ArrowRight') show(shown + 1);
  });

  if (!ctx) { viewBtn.hidden = true; return; }

  // Floating view: photos and flyers take turns, so flyers never bunch together.
  var isFlyer = function (i) { return photos[i].button.matches('.ig-item'); };
  var order = photos.map(function (_, i) { return i; });
  var flyers = order.filter(isFlyer), others = order.filter(function (i) { return !isFlyer(i); });
  order = [];
  for (var n = 0; n < Math.max(flyers.length, others.length); n++) {
    if (n < others.length) order.push(others[n]);
    if (n < flyers.length) order.push(flyers[n]);
  }

  /* ---------- Pictures, prepared once with rounded corners in two sizes ---------- */
  function rounded(img, ratio, longest) {
    var c = document.createElement('canvas');
    c.width = Math.round(ratio >= 1 ? longest : longest * ratio);
    c.height = Math.round(ratio >= 1 ? longest / ratio : longest);
    var g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.beginPath();
    g.roundRect(0, 0, c.width, c.height, longest * 0.035);
    g.clip();
    g.drawImage(img, 0, 0, c.width, c.height);
    return c;
  }
  var loaded = false;
  function loadPictures() {
    if (loaded) return;
    loaded = true;
    photos.forEach(function (p) {
      var img = new Image();
      img.onload = function () {
        p.large = rounded(img, p.ratio, 720);
        p.small = rounded(img, p.ratio, 240);
        p.since = performance.now();
      };
      img.src = p.src;
    });
  }

  /* ---------- The repeating space ---------- */
  var CUBE = 108, NEAR = 6, FAR = 215, PER_CUBE = 6;
  var cubes = new Map();

  function noise(a, b, c, d) {
    var n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1440662683) + Math.imul(d, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }

  function cube(x, y, z) {
    var key = x + ',' + y + ',' + z, planes = cubes.get(key);
    if (planes) return planes;
    planes = [];
    // Steps chosen so that touching cubes never start on the same pictures.
    var first = x * 6 + y * 11 + z * 8;
    for (var i = 0; i < PER_CUBE; i++) {
      var pick = order[((first + i) % order.length + order.length) % order.length];
      var size = 21 + noise(x, y, z, i * 7 + 4) * 9;
      var ratio = photos[pick].ratio;
      planes.push({
        photo: pick,
        x: x * CUBE + (i % 3 - 1) * CUBE * 0.33 + (noise(x, y, z, i * 7 + 1) - 0.5) * CUBE * 0.12,
        y: y * CUBE + (i < 3 ? -0.25 : 0.25) * CUBE + (noise(x, y, z, i * 7 + 2) - 0.5) * CUBE * 0.18,
        z: z * CUBE + ([0, 3, 1, 4, 2, 5][i] / PER_CUBE - 0.4) * CUBE + (noise(x, y, z, i * 7 + 3) - 0.5) * 12,
        // Similar area for tall and wide pictures
        w: size * Math.sqrt(ratio), h: size / Math.sqrt(ratio),
        grow: 1
      });
    }
    cubes.set(key, planes);
    return planes;
  }

  function dropDistantCubes(cx, cy, cz) {
    if (cubes.size < 160) return;
    cubes.forEach(function (_, key) {
      var k = key.split(',');
      if (Math.abs(k[0] - cx) > 3 || Math.abs(k[1] - cy) > 3 || Math.abs(k[2] - cz) > 4) cubes.delete(key);
    });
  }

  /* ---------- Camera and drawing ---------- */
  var at = { x: 0, y: -18, z: -70 }, goal = { x: 0, y: -18, z: -50 };
  var W = 0, H = 0, focal = 0, dpr = 1;
  var visible = [], over = null, pointer = null, paused = false, held = {}, running = false, last = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    focal = Math.max(W * 0.62, H * 0.9);
  }
  function smooth(v, a, b) { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }

  function draw(now, dt) {
    var cx = Math.round(at.x / CUBE), cy = Math.round(at.y / CUBE), cz = Math.round(at.z / CUBE);
    dropDistantCubes(cx, cy, cz);
    visible.length = 0;
    for (var x = -2; x <= 2; x++) for (var y = -2; y <= 2; y++) for (var z = 0; z <= 2; z++) {
      cube(cx + x, cy + y, cz + z).forEach(function (p) {
        var depth = p.z - at.z;
        if (depth < NEAR || depth > FAR) return;
        var scale = focal / depth, sx = W / 2 + (p.x - at.x) * scale, sy = H / 2 + (p.y - at.y) * scale;
        var w = p.w * scale, h = p.h * scale;
        if (sx + w < 0 || sx - w > W || sy + h < 0 || sy - h > H) return;
        var away = Math.hypot(p.x - at.x, p.y - at.y, depth);
        var alpha = smooth(depth, NEAR, 30) * (1 - smooth(away, 115, 210));
        if (alpha > 0.02) visible.push({ plane: p, depth: depth, x: sx, y: sy, w: w, h: h, alpha: alpha });
      });
    }
    visible.sort(function (a, b) { return b.depth - a.depth; });

    findOver();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#060a3d';
    ctx.fillRect(0, 0, W, H);
    visible.forEach(function (v) {
      var photo = photos[v.plane.photo];
      var grow = v.plane.grow += ((v.plane === over ? 1.065 : 1) - v.plane.grow) * (calm ? 1 : 1 - Math.exp(-dt * 11));
      var w = v.w * grow, h = v.h * grow, x = v.x - w / 2, y = v.y - h / 2;
      if (!photo.large) {
        ctx.globalAlpha = v.alpha * 0.12;
        ctx.fillStyle = '#c9ccff';
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, w * 0.035);
        ctx.fill();
        return;
      }
      ctx.globalAlpha = v.alpha * Math.max(0, Math.min(1, (now - photo.since) / 400));
      ctx.drawImage(Math.max(w, h) * dpr > 240 ? photo.large : photo.small, x, y, w, h);
    });
  }

  function hit(px, py) {
    for (var i = visible.length - 1; i >= 0; i--) {
      var v = visible[i];
      if (v.alpha > 0.35 && Math.abs(px - v.x) < v.w / 2 && Math.abs(py - v.y) < v.h / 2) return v.plane;
    }
    return null;
  }

  function findOver() {
    var next = pointer && !drag && !dialog.open ? hit(pointer.x, pointer.y) : null;
    if (next !== over) {
      over = next;
      canvas.classList.toggle('is-over', !!over);
      label.classList.toggle('is-on', !!over);
      if (over) label.textContent = photos[over.photo].title;
    }
    if (over) {
      var lx = Math.min(pointer.x + 16, W - label.offsetWidth - 12), ly = Math.min(pointer.y + 20, H - label.offsetHeight - 12);
      label.style.transform = 'translate(' + lx + 'px,' + ly + 'px)';
    }
  }

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!dialog.open) {
      var step = 76 * dt;
      if (held.ArrowLeft || held.a) goal.x -= step;
      if (held.ArrowRight || held.d) goal.x += step;
      if (held.ArrowUp || held.w) goal.z += step;
      if (held.ArrowDown || held.s) goal.z -= step;
      if (!calm && !paused && !drag && !over) goal.z += 3.6 * dt;
    }
    var ease = calm ? 1 : 1 - Math.exp(-dt * 7.2);
    at.x += (goal.x - at.x) * ease; at.y += (goal.y - at.y) * ease; at.z += (goal.z - at.z) * ease;
    draw(now, dt);
  }

  /* ---------- Drag, pinch, wheel, keys ---------- */
  var touches = new Map(), drag = null, pinch = 0;
  function spread() {
    var p = Array.from(touches.values());
    return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
  }
  canvas.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    canvas.setPointerCapture(e.pointerId);
    if (touches.size === 2) { drag = null; pinch = spread(); return; }
    if (touches.size === 1) { drag = { x: e.clientX, y: e.clientY, moved: 0 }; canvas.classList.add('is-dragging'); }
  });
  canvas.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse') pointer = { x: e.clientX, y: e.clientY };
    if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 2) {
      var now = spread();
      goal.z += (now - pinch) * 0.3;
      pinch = now;
    } else if (drag) {
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y, unit = 75 / focal;
      drag.x = e.clientX; drag.y = e.clientY;
      drag.moved += Math.hypot(dx, dy);
      goal.x -= dx * unit; goal.y -= dy * unit;
    }
  });
  function release(e) {
    if (!touches.delete(e.pointerId)) return;
    var tapped = drag && drag.moved < 7 && e.type === 'pointerup';
    drag = null;
    canvas.classList.remove('is-dragging');
    if (!tapped) return;
    var plane = hit(e.clientX, e.clientY);
    if (plane) show(plane.photo);
  }
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', function () { pointer = null; });
  canvas.addEventListener('wheel', function (e) {
    e.preventDefault();
    var unit = e.deltaMode === 1 ? 16 : 1;
    goal.z -= Math.max(-240, Math.min(240, e.deltaY * unit)) * 0.14;
    goal.x += e.deltaX * unit * 0.12;
  }, { passive: false });
  window.addEventListener('keydown', function (e) {
    if (!running || dialog.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^Arrow/.test(e.key)) e.preventDefault();
    held[e.key.length === 1 ? e.key.toLowerCase() : e.key] = true;
  });
  window.addEventListener('keyup', function (e) { delete held[e.key.length === 1 ? e.key.toLowerCase() : e.key]; });
  window.addEventListener('blur', function () { held = {}; });

  /* ---------- Floating view or grid ---------- */
  function setSpace(on) {
    root.classList.toggle('is-space', on);
    viewBtn.textContent = on ? 'View as grid' : 'View floating gallery';
    window.scrollTo(0, 0);
    if (on) { loadPictures(); resize(); }
    if (on && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    running = on;
    if (!on) window.dispatchEvent(new Event('resize')); // the carousel measures itself once it is visible
  }
  function openLive() {
    if (running) setSpace(false);
    $('live-sessions').scrollIntoView();
  }
  $('gp-live').addEventListener('click', function () {
    if (location.hash === '#live-sessions') openLive();
    else location.hash = 'live-sessions';
  });
  window.addEventListener('hashchange', function () { if (location.hash === '#live-sessions') openLive(); });
  viewBtn.addEventListener('click', function () { setSpace(!running); });
  pauseBtn.addEventListener('click', function () {
    paused = !paused;
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
  });
  if (calm) pauseBtn.hidden = true;
  if (window.matchMedia('(pointer: coarse)').matches) $('gp-hint').textContent = 'Drag to look around. Pinch to move closer. Tap a picture to open it.';
  window.addEventListener('resize', function () { if (running) resize(); });

  setSpace(!calm && location.hash !== '#live-sessions');
  if (location.hash === '#live-sessions') openLive();

  // Used by the site checks.
  window.ddGallery = { at: at, goal: goal, cubes: cubes, visible: visible };
})();
