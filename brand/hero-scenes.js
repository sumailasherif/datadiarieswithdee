/* Home page hero background: three scenes built from small glass tiles, each holding a character.
   A growing chart, Africa from Accra, and a network of people. No loose numbers.
   Each scene holds for a few seconds, then its characters scramble into the next.
   Hidden on phones by CSS. Visitors who turn off animations see one still chart. */
(function () {
  'use strict';

  var canvas = document.getElementById('hero-wave');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var hero = canvas.closest('.hero');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var CELL = 15;      // size of one character, in px
  var HOLD = 9;       // seconds from the start of one scene to the start of the next
  var CHANGE = 1.8;   // seconds spent scrambling into the next scene
  var FRAME = 1000 / 30;

  var w = 0, h = 0, cols = 0, rows = 0;
  var area = { c: 0, r: 0 };  // open space beside (or above) the photo, where scenes are drawn
  var copy = null;            // the headline and buttons, where characters are dimmed
  var mouse = { x: -9999, y: -9999 };
  var now, next;              // one buffer for the current scene, one for the scene leaving

  var clamp = function (n) { return Math.min(1, Math.max(0, n)); };
  // The same cell always gets the same random number, so nothing flickers.
  function rand(a, b) {
    var n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function Buffer() { this.ch = new Array(cols * rows); this.v = new Float32Array(cols * rows); this.glass = new Uint8Array(cols * rows); }
  // glass: 1 sets the character in a glass tile
  Buffer.prototype.put = function (c, r, ch, v, glass) {
    c = Math.round(c); r = Math.round(r);
    if (c < 0 || r < 0 || c >= cols || r >= rows) return;
    this.ch[r * cols + c] = ch;
    this.v[r * cols + c] = v;
    this.glass[r * cols + c] = glass || 0;
  };
  Buffer.prototype.line = function (c1, r1, c2, r2, ch, v, part) {
    var steps = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1), 1);
    for (var i = 0; i <= steps * (part == null ? 1 : part); i++) {
      this.put(c1 + (c2 - c1) * i / steps, r1 + (r2 - r1) * i / steps, ch, v);
    }
  };
  // Every scene sits on the same faint waves, which ties them together.
  Buffer.prototype.waves = function (t) {
    this.glass.fill(0);
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x = c / cols, y = r / rows;
        var n = (Math.sin(x * 6.5 - t * 1.1 + Math.cos(y * 4.2 + t * 0.6)) + Math.cos(y * 5.8 + x * 3.4 - t * 0.9) + 2) / 4;
        this.ch[r * cols + c] = ' .\u00b7:-'[Math.floor(n * 4.99)];
        this.v[r * cols + c] = n * 0.26;
      }
    }
  };

  /* ---------- 1. Bars rise into a chart ---------- */
  var BARS = [0.2, 0.3, 0.25, 0.42, 0.38, 0.54, 0.62, 0.76, 0.9];
  function chart(b, s, t) {
    var grow = 1 - Math.pow(1 - clamp((s - 1) / 3.6), 3);
    var base = area.r - 2, step = (area.c - 3) / BARS.length, points = [];
    BARS.forEach(function (size, i) {
      var top = base - size * (area.r - 7) * grow, left = Math.round(2 + i * step), wide = Math.max(2, Math.round(step) - 2);
      for (var r = base; r > top; r--) {
        for (var c = left; c < left + wide; c++) b.put(c, r, r - 1 <= top ? '%' : '#', r - 1 <= top ? 1 : 0.72, 1);
      }
      points.push([left + wide / 2 - 0.5, top - 3]);
    });
    b.line(1, base + 1, area.c - 2, base + 1, '=', 0.6);
    var drawn = clamp((s - 3) / 2.6) * (points.length - 1);
    for (var i = 0; i < drawn; i++) {
      b.line(points[i][0], points[i][1], points[i + 1][0], points[i + 1][1], '*', 1, Math.min(1, drawn - i));
      b.put(points[i][0], points[i][1], '@', 1, 1);
    }
  }

  /* ---------- 2. Africa, with lines reaching out from Accra ---------- */
  // Rough outlines as longitude, latitude pairs
  var MAINLAND = [-5.9, 35.8, -2, 35.1, 3, 36.9, 10, 37.3, 11, 34, 15, 32.3, 19, 30.3, 21.5, 32.8, 25, 31.6, 30, 31.3, 32.5, 31.2, 34.2, 27.8, 35.6, 24, 37.2, 20.8, 38.5, 18, 39.8, 15, 43, 12, 44.5, 10.5, 51.2, 11.8, 50, 8, 47.5, 4.2, 43, 0, 40.5, -2.6, 39, -6, 40.6, -11, 40.5, -15.5, 36, -19, 35.4, -23.8, 32.8, -26, 32, -29, 28.5, -32.8, 25.5, -34, 20, -34.8, 18.3, -33.8, 17, -29.5, 14.6, -23, 11.8, -17.5, 13.7, -11, 12.2, -6, 9.2, -1.5, 9.7, 3.5, 7, 4.4, 4.5, 6.3, 1, 5.9, -2, 4.8, -7.5, 4.4, -11, 6.8, -13.5, 9.5, -16.7, 12.4, -17.4, 14.7, -16.3, 19, -17, 21.5, -14.5, 26, -10, 29.3, -9.6, 31.5, -6.5, 34];
  var MADAGASCAR = [49.3, -12, 50.4, -15.8, 47.2, -24.9, 44.2, -25, 43.4, -21.8, 44.4, -16.4];
  var CITIES = [[3.4, 6.5], [-17.4, 14.7], [31.2, 30], [36.8, -1.3], [28, -26.2], [38.7, 9], [13.2, -8.8], [-7.6, 33.6]];
  function inside(shape, x, y) {
    var hit = false;
    for (var i = 0, j = shape.length - 2; i < shape.length; j = i, i += 2) {
      if ((shape[i + 1] > y) !== (shape[j + 1] > y) &&
          x < (shape[j] - shape[i]) * (y - shape[i + 1]) / (shape[j + 1] - shape[i + 1]) + shape[i]) hit = !hit;
    }
    return hit;
  }
  function onLand(x, y) { return inside(MAINLAND, x, y) || inside(MADAGASCAR, x, y); }
  var map = null;  // 1 inland, 2 coast. Worked out once for each screen size.
  function africa(b, s, t) {
    var deg = Math.max(73 / (area.r - 3), 70 / (area.c - 2));  // degrees covered by one character
    var midC = area.c / 2, midR = (area.r - 1) / 2;
    var at = function (place) { return [midC + (place[0] - 17) / deg, midR - (place[1] - 1.2) / deg]; };
    var home = at([-0.2, 5.6]);
    if (!map) {
      map = new Uint8Array(area.r * area.c);
      for (var i = 0; i < map.length; i++) {
        var x = 17 + (i % area.c - midC) * deg, y = 1.2 - (Math.floor(i / area.c) - midR) * deg;
        if (onLand(x, y)) map[i] = onLand(x - deg, y) && onLand(x + deg, y) && onLand(x, y - deg) && onLand(x, y + deg) ? 1 : 2;
      }
    }
    for (var r = 0; r < area.r; r++) {
      for (var c = 0; c < area.c; c++) {
        var land = map[r * area.c + c];
        if (!land) continue;
        // The land appears outwards from Accra
        if (Math.hypot(c - home[0], r - home[1]) > s * 14) continue;
        var edge = land === 2;
        b.put(c, r, edge ? '#' : (rand(c, r) > 0.5 ? '+' : '='), edge ? 1 : 0.6, 1);
      }
    }
    CITIES.forEach(function (place, i) {
      var city = at(place), part = clamp((s - 2.2 - i * 0.35) / 1.1);
      if (!part) return;
      b.line(home[0], home[1], city[0], city[1], '\u00b7', 0.95, part);
      if (part < 1) return;
      b.put(city[0], city[1], 'O', 1.5, 1);
      var trip = (t * 0.45 + i * 0.37) % 1;
      b.put(home[0] + (city[0] - home[0]) * trip, home[1] + (city[1] - home[1]) * trip, '*', 1);
    });
    var pulse = (t * 0.8) % 1 * 4;
    for (var a = 0; a < 12; a++) b.put(home[0] + Math.cos(a * Math.PI / 6) * pulse, home[1] + Math.sin(a * Math.PI / 6) * pulse, '+', 2 - pulse / 2.5);
    for (var g = -1; g <= 1; g++) b.put(home[0] + g, home[1], g ? '#' : '@', 2.4, 1);  // over 1 stays bright behind the text
  }

  /* ---------- 3. People who meet, connect and grow ---------- */
  function network(b, s, t) {
    var count = Math.min(56, Math.round(cols / 2)), people = [];
    for (var i = 0; i < count; i++) {
      if (s < i * 0.09) break;
      people.push([
        ((i * 0.618) % 1) * (cols - 4) + 2 + Math.sin(t * 0.35 + i * 2.1) * 3,
        rand(i, 7) * (rows - 4) + 2 + Math.cos(t * 0.3 + i * 1.7) * 2
      ]);
    }
    people.forEach(function (p, i) {
      for (var j = 0; j < i; j++) {
        var far = Math.hypot(p[0] - people[j][0], p[1] - people[j][1]);
        if (far < 15) b.line(p[0], p[1], people[j][0], people[j][1], far < 9 ? '+' : '-', 0.8 - far * 0.025);
      }
    });
    people.forEach(function (p, i) {
      // Every third person is a larger group of four tiles
      var size = i % 3 ? 1 : 2, left = Math.round(p[0]), top = Math.round(p[1]);
      for (var k = 0; k < size * size; k++) b.put(left + k % size, top + Math.floor(k / size), '@', 1, 1);
    });
  }

  var SCENES = [chart, africa, network];
  function fill(buffer, index, s, t) {
    buffer.waves(t);
    SCENES[index % SCENES.length](buffer, s, t);
  }

  // Each character is drawn once per colour, then stamped, which is far quicker than drawing text.
  var stamps = {}, dpr = 1;
  function stamp(ch, bright, glass) {
    var key = ch + (bright ? 1 : 0) + (glass ? 'g' : '');
    if (stamps[key]) return stamps[key];
    var tile = document.createElement('canvas'), pen = tile.getContext('2d');
    tile.width = tile.height = CELL * dpr;
    pen.scale(dpr, dpr);
    if (glass) {
      // Light falls from the top left: a clear sheen, a soft body and a bright upper edge.
      var body = pen.createLinearGradient(0, 0, CELL, CELL);
      body.addColorStop(0, 'rgba(255, 255, 255, ' + (bright ? 0.62 : 0.42) + ')');
      body.addColorStop(0.45, 'rgba(201, 204, 255, ' + (bright ? 0.3 : 0.18) + ')');
      body.addColorStop(1, 'rgba(201, 204, 255, ' + (bright ? 0.44 : 0.28) + ')');
      var edge = pen.createLinearGradient(0, 0, CELL, CELL);
      edge.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      edge.addColorStop(0.5, 'rgba(255, 255, 255, 0.18)');
      edge.addColorStop(1, 'rgba(255, 255, 255, 0.45)');
      pen.beginPath();
      pen.roundRect(1, 1, CELL - 2, CELL - 2, 3.5);
      pen.fillStyle = body;
      pen.fill();
      pen.strokeStyle = edge;
      pen.lineWidth = 0.8;
      pen.stroke();
      pen.globalAlpha = 0.6;
    }
    pen.font = '600 ' + (glass ? 9 : 12) + 'px "JetBrains Mono", ui-monospace, monospace';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillStyle = bright ? '#f4f5ff' : '#c9ccff';
    pen.fillText(ch, CELL / 2, CELL / 2);
    return (stamps[key] = tile);
  }

  function measure() {
    var box = canvas.getBoundingClientRect();
    dpr = window.devicePixelRatio > 1 ? 2 : 1;
    w = box.width; h = box.height;
    if (!w || !h) return;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stamps = {};
    map = null;
    cols = Math.ceil(w / CELL);
    rows = Math.ceil(h / CELL);
    var photo = hero.querySelector('.hero-viewport').getBoundingClientRect();
    var beside = photo.left - box.left > w * 0.35;
    area.c = beside ? Math.floor((photo.left - box.left) / CELL) : cols;
    area.r = beside ? rows : Math.max(20, Math.floor((photo.top - box.top) / CELL));
    var words = hero.querySelector('.hero-left').getBoundingClientRect();
    copy = { left: words.left - box.left - 12, right: words.right - box.left + 12, top: words.top - box.top - 12, bottom: words.bottom - box.top + 12 };
    now = new Buffer();
    next = new Buffer();
  }

  function draw(t) {
    if (!cols || !w) return;
    var scene = Math.floor(t / HOLD), s = t - scene * HOLD;
    var changing = scene > 0 && s < CHANGE && !calm;
    fill(now, scene, s, t);
    if (changing) fill(next, scene - 1, s + HOLD, t);
    var sweep = s / CHANGE * 1.2;

    ctx.clearRect(0, 0, w, h);
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var i = r * cols + c, ch = now.ch[i], v = now.v[i], glass = now.glass[i];
        if (changing) {
          var turn = c / cols * 0.6 + rand(c, r) * 0.4;
          if (sweep < turn) { ch = next.ch[i]; v = next.v[i]; glass = next.glass[i]; }
          else if (sweep < turn + 0.18) { ch = '#%*+=:'[Math.floor(rand(c + Math.floor(t * 14), r) * 6)]; v = 0.5; }
        }
        if (ch === ' ') continue;
        var x = c * CELL + CELL / 2, y = r * CELL + CELL / 2;
        var near = 1 - Math.hypot(x - mouse.x, y - mouse.y) / 150;
        if (near > 0) v = Math.min(1, v + near * 0.4);
        var behind = x > copy.left && x < copy.right && y > copy.top && y < copy.bottom;
        ctx.globalAlpha = Math.min(1, v * (behind ? 0.26 : 0.85));
        ctx.drawImage(stamp(ch, v > 0.85, glass), c * CELL, r * CELL, CELL, CELL);
      }
    }
  }

  var visible = false, running = false, last = 0, clock = 0;
  function frame() {
    running = visible && !document.hidden;
    if (!running) return;
    requestAnimationFrame(frame);
    var time = performance.now(), gap = time - last;
    if (gap < FRAME - 2) return;
    last = time;
    // The clock stops while the hero is off screen, so scenes carry on where they left off.
    clock += Math.min(gap, 100) / 1000;
    draw(clock);
  }
  function wake() {
    if (calm || running || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  function refresh() { measure(); draw(calm ? HOLD - 0.1 : clock); }

  refresh();
  new ResizeObserver(refresh).observe(canvas);
  if (document.fonts) document.fonts.ready.then(refresh);
  new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  if (!calm) {
    hero.addEventListener('pointermove', function (e) {
      var box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
  }
})();
