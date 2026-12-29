/* Courses page hero: drops of liquid glass drift around the photo, join, split and bend
   the picture behind them. One drop follows the pointer. Drawn with WebGL, no dependencies.
   Without WebGL, or with reduced motion, the hero simply shows the plain photo. */
(function () {
  'use strict';

  var hero = document.querySelector('.welcome');
  var photo = hero && hero.querySelector('.welcome-photo img');
  if (!photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Resting places as a share of the photo: x, y, size, then how far and how fast each drifts.
  var DROPS = [
    { x: 0.00, y: 0.16, r: 0.115, dx: 0.05, dy: 0.10, s: 0.42 },
    { x: 0.05, y: 0.42, r: 0.060, dx: 0.06, dy: 0.13, s: 0.55 },
    { x: 0.03, y: 0.92, r: 0.130, dx: 0.09, dy: 0.05, s: 0.36 },
    { x: 0.27, y: 1.00, r: 0.070, dx: 0.12, dy: 0.04, s: 0.50 },
    { x: 0.98, y: 0.84, r: 0.125, dx: 0.05, dy: 0.10, s: 0.40 },
    { x: 0.93, y: 0.06, r: 0.080, dx: 0.10, dy: 0.05, s: 0.46 }
  ];
  var COUNT = DROPS.length + 2; // two more make the pointer's drop and its tail

  var VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FRAGMENT = [
    'precision highp float;',
    'uniform float uHeight,uScale,uTime;uniform vec4 uPhoto,uCrop;uniform vec3 uDrop[' + COUNT + '];uniform sampler2D uImg;',
    'const vec3 INK=vec3(.125,.161,.263),TERRACOTTA=vec3(.663,.388,.278),CLAY=vec3(.851,.647,.553);',
    // Distance to the joined drops: below zero is inside the glass
    'float field(vec2 p){float d=1e4;for(int i=0;i<' + COUNT + ';i++){',
    'float c=length(p-uDrop[i].xy)-uDrop[i].z;float h=max(46.-abs(d-c),0.)/46.;d=min(d,c)-h*h*11.5;}return d;}',
    'float frame(vec2 p){vec2 h=uPhoto.zw*.5;vec2 q=abs(p-uPhoto.xy-h)-h+24.;return length(max(q,0.))+min(max(q.x,q.y),0.)-24.;}',
    'vec3 behind(vec2 p){vec2 uv=uCrop.xy+(p-uPhoto.xy)/uPhoto.zw*uCrop.zw;',
    'return mix(texture2D(uImg,uv).rgb,INK,smoothstep(-.7,.7,frame(p)));}',
    'void main(){',
    'vec2 p=vec2(gl_FragCoord.x,uHeight-gl_FragCoord.y)/uScale;float d=field(p);',
    'if(d>40.){gl_FragColor=vec4(0.);return;}',
    'float shade=.26*exp(-max(d,0.)/10.)*smoothstep(40.,20.,d);',
    'if(d>1.){gl_FragColor=vec4(0.,0.,0.,shade);return;}',
    'vec2 n=normalize(vec2(field(p+vec2(1.,0.))-d,field(p+vec2(0.,1.))-d)+1e-5);',
    'float rim=clamp(1.+d/30.,0.,1.);float bend=rim*rim*rim;',
    'vec2 q=p-n*(bend*52.+4.*rim);',
    'vec3 c=vec3(behind(q-n*bend*5.).r,behind(q).g,behind(q+n*bend*5.).b);',
    // Over the flat Ink the glass carries a little ember colour, strongest near the photo
    'float open=smoothstep(-1.,1.,frame(q));float near=1.-smoothstep(20.,150.,frame(p));',
    'vec3 ember=mix(TERRACOTTA,CLAY,.5+.5*sin(p.x*.016+p.y*.022+uTime*.5));',
    'c=mix(c,ember,open*near*(.34+.46*bend));',
    'vec2 light=vec2(-.53,-.85);float face=dot(n,light);',
    'float edge=smoothstep(.62,1.,rim);',
    'c+=vec3(1.,.97,.92)*edge*(.5*pow(max(face,0.),3.)+.3*pow(max(-face,0.),4.));',
    'c+=vec3(1.,.97,.92)*smoothstep(2.4,.4,abs(d+1.4))*(.12+.3*abs(face))+.025;',
    'float a=smoothstep(.8,-.8,d);',
    'gl_FragColor=vec4(min(c,1.)*a,a+shade*(1.-a));}'
  ].join('\n');

  function begin() {
    var canvas = document.createElement('canvas');
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;

    function shader(type, code) {
      var s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      return s;
    }
    var program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (rule) {
      gl.texParameteri(gl.TEXTURE_2D, rule[0], rule[1]);
    });
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);

    var at = {};
    ['uHeight', 'uScale', 'uTime', 'uPhoto', 'uCrop', 'uDrop'].forEach(function (name) {
      at[name] = gl.getUniformLocation(program, name);
    });

    canvas.className = 'welcome-glass';
    canvas.setAttribute('aria-hidden', 'true');
    hero.append(canvas);

    var box = null, scale = Math.min(window.devicePixelRatio || 1, 1.5);

    // Layout offsets, not the on-screen box, so entrance animations do not shift the glass.
    function measure() {
      var x = 0, y = 0, el = photo;
      while (el && el !== hero) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
      box = { x: x, y: y, w: photo.offsetWidth, h: photo.offsetHeight };
      canvas.width = Math.round(hero.clientWidth * scale);
      canvas.height = Math.round(hero.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(at.uHeight, canvas.height);
      gl.uniform1f(at.uScale, scale);
      gl.uniform4f(at.uPhoto, box.x, box.y, box.w, box.h);
      // The same crop as object-fit: cover with object-position: 70% 50%
      var ratio = (box.w / box.h) / (photo.naturalWidth / photo.naturalHeight);
      var across = Math.min(1, ratio), down = Math.min(1, 1 / ratio);
      gl.uniform4f(at.uCrop, (1 - across) * 0.7, (1 - down) * 0.5, across, down);
    }

    var pointer = null, lead = null, tail = null;
    hero.addEventListener('pointermove', aim, { passive: true });
    hero.addEventListener('pointerdown', aim, { passive: true });
    hero.addEventListener('pointerleave', function () { pointer = null; });
    function aim(e) {
      var r = hero.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    var data = new Float32Array(COUNT * 3);
    function place(i, x, y, r) { data[i * 3] = x; data[i * 3 + 1] = y; data[i * 3 + 2] = r; }

    var clock = 0, last = 0, frame = 0, slow = 0, seen = 0;
    function draw(now) {
      frame = requestAnimationFrame(draw);
      var gap = last ? now - last : 16;
      last = now;
      var dt = Math.min(gap, 50) / 1000;
      clock += dt;

      // A slow computer gets a softer picture; if that is still too much, the glass holds still.
      seen++;
      if (gap > 45) slow++;
      if (seen === 90) {
        if (slow > 45) {
          if (scale <= 0.6) { stop(); io.disconnect(); return; }
          scale = scale > 1 ? 1 : 0.6;
          measure();
        }
        seen = slow = 0;
      }

      DROPS.forEach(function (d, i) {
        var t = clock * d.s + i * 2.1;
        place(i, box.x + (d.x + Math.sin(t) * d.dx) * box.w, box.y + (d.y + Math.cos(t * 0.83) * d.dy) * box.h,
          d.r * box.w * (1 + 0.07 * Math.sin(t * 1.7)));
      });
      var home = { x: box.x + (0.74 + Math.sin(clock * 0.37) * 0.16) * box.w, y: box.y + (0.99 + Math.cos(clock * 0.5) * 0.05) * box.h };
      var goal = pointer || home;
      lead = lead || home;
      tail = tail || home;
      var pull = 1 - Math.exp(-dt * (pointer ? 7 : 1.6)), drag = 1 - Math.exp(-dt * (pointer ? 3.6 : 1.2));
      lead = { x: lead.x + (goal.x - lead.x) * pull, y: lead.y + (goal.y - lead.y) * pull };
      tail = { x: tail.x + (lead.x - tail.x) * drag, y: tail.y + (lead.y - tail.y) * drag };
      place(COUNT - 2, lead.x, lead.y, box.w * 0.1);
      place(COUNT - 1, tail.x, tail.y, box.w * 0.055);

      gl.uniform1f(at.uTime, clock);
      gl.uniform3fv(at.uDrop, data);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function stop() { cancelAnimationFrame(frame); frame = 0; last = 0; }

    canvas.addEventListener('webglcontextlost', function () { stop(); io.disconnect(); canvas.remove(); });
    new ResizeObserver(measure).observe(hero);
    measure();
    var io = new IntersectionObserver(function (entries) {
      var on = entries[entries.length - 1].isIntersecting;
      if (on && !frame) frame = requestAnimationFrame(draw);
      if (!on) stop();
    });
    io.observe(hero);
    // Wait for the photo's own entrance to finish.
    setTimeout(function () { canvas.classList.add('is-in'); }, 700);
  }

  if (photo.complete && photo.naturalWidth) begin();
  else photo.addEventListener('load', begin, { once: true });
})();
