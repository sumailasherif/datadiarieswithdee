/* Data Diaries With Dee - accounts, progress and submissions (Supabase). 
   One file, no build step. Add <script src="/auth.js" defer></script> to any page.
   Until the two values below are filled in, the site behaves exactly as before (nothing is gated). */
(function () {
  'use strict';

  // ====== 1. SUPABASE CONFIG (Supabase > Project Settings > API). Both are PUBLIC values, safe in the browser.
  // Replace SUPABASE_URL and SUPABASE_ANON_KEY with your own project values if you switch Supabase projects.
  var CONFIG = {
    SUPABASE_URL: 'https://agudnmzrbvrqtpsxcugl.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFndWRubXpyYnZycXRwc3hjdWdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTExMDY2MzgsImV4cCI6MjEwNjY4MjYzOH0.0yA7CRGl1jLYa6Yf-FNZQDsufuzvkP7Ii-IUtlF6MZU', // anon public key, NEVER the service_role key
    GOOGLE_LOGIN: true,    // Google OAuth enabled on frontend; configure Google Client ID/Secret in Supabase Dashboard (see supabase/schema.sql)
    FREE_MODULES: 3,       // modules 1..N stay open to everyone; later modules and capstones need an account
    // Course IDs match the file names and routes from the main site:
    //   03 -> How to Be a Top-Notch Data Analyst (/course-03-module-01 .. -10, /course-03-capstone)
    //   01 -> The Assistant They Can't Replace (/course-01, /course-01-module-01 .. -10, /course-01-capstone)
    //   02 -> The Ticket That Doesn't Come Back (/course-02, /course-02-module-02 .. -10, /course-02-capstone)
    //   cyber -> Cyber Security Fundamentals (/course-cyber, /course-cyber-module-01, /course-cyber-capstone)
    COURSES: {
      '03':    { title: 'How to Be a Top-Notch Data Analyst', modules: 10, url: '/course-03-module-01' },
      '01':    { title: "The Assistant They Can't Replace",   modules: 10, url: '/course-01' },
      '02':    { title: "The Ticket That Doesn't Come Back",  modules: 10, url: '/course-02' },
      '04':    { title: 'AI for Business Operations',         modules: 8,  url: '/course-04' },
      'cyber': { title: 'Cyber Security Fundamentals',        modules: 8,  url: '/course-cyber' }
    },
    COURSE_ROUTES: {
      '01': ['/course-01', '/course-01-module-01', '/course-01-module-02', '/course-01-module-03', '/course-01-module-04', '/course-01-module-05', '/course-01-module-06', '/course-01-module-07', '/course-01-module-08', '/course-01-module-09', '/course-01-module-10', '/course-01-capstone'],
      '02': ['/course-02', '/course-02-module-02', '/course-02-module-03', '/course-02-module-04', '/course-02-module-05', '/course-02-module-06', '/course-02-module-07', '/course-02-module-08', '/course-02-module-09', '/course-02-module-10', '/course-02-capstone'],
      '03': ['/course-03-module-01', '/course-03-module-02', '/course-03-module-03', '/course-03-module-04', '/course-03-module-05', '/course-03-module-06', '/course-03-module-07', '/course-03-module-08', '/course-03-module-09', '/course-03-module-10', '/course-03-capstone'],
      '04': ['/course-04', '/course-04-module-01', '/course-04-capstone'],
      'cyber': ['/course-cyber', '/course-cyber-module-01', '/course-cyber-capstone']
    },
    COURSE_ALIASES: { '04': '02' }
  };
  // ======

  var configured = CONFIG.SUPABASE_URL.indexOf('http') === 0 && CONFIG.SUPABASE_ANON_KEY.length > 40;
  var path = location.pathname.replace(/\.html$/, '');
  var m = path.match(/\/course-([a-z0-9]+)-(?:module-(\d+)|(capstone))$/);
  var overviewMatch = !m ? path.match(/\/course-([a-z0-9]+)$/) : null;
  var rawCourse = m ? m[1] : (overviewMatch ? overviewMatch[1] : null);
  var normCourse = rawCourse && CONFIG.COURSE_ALIASES && CONFIG.COURSE_ALIASES[rawCourse] ? CONFIG.COURSE_ALIASES[rawCourse] : rawCourse;
  var page = m ? { course: normCourse, rawCourse: rawCourse, unit: m[3] ? 'capstone' : 'module-' + ('0' + parseInt(m[2], 10)).slice(-2),
                   num: m[3] ? 99 : parseInt(m[2], 10) } : null;
  var isCoursePage = !!(rawCourse && CONFIG.COURSE_ROUTES[rawCourse]);
  var gated = !!(page && page.num > CONFIG.FREE_MODULES);

  var css = '' +
    '.dd-gated body>*:not(#dd-gate):not(#dd-bar):not(#dd-focus-nav){display:none!important}' +
    '#dd-focus-nav{position:sticky;top:0;z-index:9998;background:rgba(6,10,36,.96);backdrop-filter:blur(14px);color:#f1f5ff;border-bottom:1px solid rgba(147,197,253,.18);font:500 13px/1.4 "Plus Jakarta Sans",Inter,system-ui,sans-serif;padding:10px clamp(14px,3vw,28px)}' +
    '#dd-focus-nav .dd-fn-inner{max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}' +
    '#dd-focus-nav .dd-fn-left{display:flex;align-items:center;gap:10px;min-width:0}' +
    '#dd-focus-nav .dd-fn-link{color:#bfdbfe;text-decoration:none;font-weight:600;white-space:nowrap;padding:5px 10px;border-radius:999px;border:1px solid rgba(147,197,253,.22);transition:background .18s,color .18s}' +
    '#dd-focus-nav .dd-fn-link:hover{background:rgba(255,255,255,.1);color:#fff}' +
    '#dd-focus-nav .dd-fn-title{color:#fff;font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:340px}' +
    '#dd-focus-nav .dd-fn-badge{font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.05em;text-transform:uppercase;color:#a5abff;background:rgba(27,35,230,.32);border:1px solid rgba(165,171,255,.32);padding:4px 9px;border-radius:999px;white-space:nowrap}' +
    '#dd-focus-nav .dd-fn-mid{flex:1;min-width:110px;max-width:220px;display:flex;align-items:center;gap:8px}' +
    '#dd-focus-nav .dd-fn-track{flex:1;height:6px;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden}' +
    '#dd-focus-nav .dd-fn-fill{height:100%;background:linear-gradient(90deg,#4f6bff,#93c5fd);border-radius:999px;transition:width .25s ease}' +
    '#dd-focus-nav .dd-fn-pct{font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;color:rgba(219,234,254,.78);white-space:nowrap}' +
    '#dd-focus-nav .dd-fn-right{display:flex;align-items:center;gap:7px;flex-wrap:wrap}' +
    '#dd-focus-nav .dd-fn-btn{color:#fff;text-decoration:none;font-weight:600;font-size:12.5px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);white-space:nowrap;transition:background .18s}' +
    '#dd-focus-nav .dd-fn-btn:hover{background:rgba(255,255,255,.18)}' +
    '#dd-focus-nav .dd-fn-btn.primary{background:#1b23e6;border-color:#4f6bff}' +
    '#dd-focus-nav .dd-fn-btn.primary:hover{background:#4f6bff}' +
    '@media(max-width:820px){#dd-focus-nav .dd-fn-mid,#dd-focus-nav .dd-fn-title{display:none}}' +
    '#dd-gate{max-width:520px;margin:12vh auto;padding:32px;border:1px solid rgba(27,35,230,.18);border-radius:16px;background:#ffffff;color:#1e293b;font:16px/1.6 "Plus Jakarta Sans",Inter,system-ui,sans-serif;text-align:center;box-shadow:0 20px 50px -24px rgba(7,16,51,.25)}' +
    '#dd-gate h2{font:800 1.55rem "Plus Jakarta Sans",Inter,system-ui,sans-serif;color:#071033;margin:0 0 10px}' +
    '.dd-btn{display:inline-block;border:0;border-radius:10px;background:#1b23e6;color:#fff;padding:11px 20px;font:700 14.5px "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}' +
    '.dd-btn.alt{background:transparent;color:#1b23e6;border:1px solid #1b23e6}' +
    '#dd-bar{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#071033;color:#f1f5ff;font:14px/1.4 "Plus Jakarta Sans",Inter,system-ui,sans-serif;padding:10px 16px;box-shadow:0 -4px 20px rgba(4,10,30,.35);border-top:1px solid rgba(147,197,253,.18)}' +
    '#dd-bar .row{max-width:860px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}' +
    '#dd-bar a{color:#93c5fd}' +
    '#dd-bar .dd-btn{padding:8px 14px;font-size:13.5px}' +
    '#dd-bar textarea{width:100%;min-height:120px;margin-top:10px;border-radius:10px;border:1px solid rgba(147,197,253,.28);background:#0c173d;color:#f1f5ff;padding:10px;font:15px/1.5 "Plus Jakarta Sans",Inter,system-ui,sans-serif}' +
    '#dd-panel{max-width:860px;margin:0 auto;display:none}#dd-panel.open{display:block}' +
    '.dd-pill{position:fixed;top:12px;right:12px;z-index:9999;background:#071033;color:#f1f5ff!important;border:1px solid rgba(147,197,253,.25);border-radius:999px;padding:8px 14px;font:600 13px "Plus Jakarta Sans",Inter,system-ui,sans-serif;text-decoration:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (configured && gated) document.documentElement.classList.add('dd-gated');
  var buf = page && configured ? 1 : 0; void buf;

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text; return e;
  }
  function safeNext(n) { return (n && n.charAt(0) === '/' && n.charAt(1) !== '/') ? n : '/account'; }

  var DD = { configured: configured, config: CONFIG, client: null, user: null, page: page };
  window.DD = DD;

  DD.ready = new Promise(function (resolve) {
    if (!configured) { resolve(DD); return; }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = function () {
      DD.client = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY,
        { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      DD.client.auth.getSession().then(function (r) {
        DD.user = r.data.session ? r.data.session.user : null; resolve(DD);
      });
    };
    s.onerror = function () { resolve(DD); };
    document.head.appendChild(s);
  });

  // ---- auth helpers used by login.html and account.html
  DD.signUp = function (email, pw) {
    return DD.client.auth.signUp({ email: email, password: pw, options: { emailRedirectTo: location.origin + '/account' } });
  };
  DD.signIn = function (email, pw) { return DD.client.auth.signInWithPassword({ email: email, password: pw }); };
  DD.signOut = function () { return DD.client.auth.signOut(); };
  DD.reset = function (email) { return DD.client.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/login' }); };
  DD.setPassword = function (pw) { return DD.client.auth.updateUser({ password: pw }); };
  DD.google = function (next) {
    return DD.client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + safeNext(next) } });
  };
  DD.safeNext = safeNext;
  DD.myProgress = function () { return DD.client.from('progress').select('course,unit,completed_at'); };
  DD.mySubmissions = function () { return DD.client.from('submissions').select('course,unit,content,updated_at').order('updated_at', { ascending: false }); };

  // ---- unified sticky Lesson / Module Focus Bar on all course-*.html pages
  function mountCourseFocusNav() {
    if (!isCoursePage || document.getElementById('dd-focus-nav')) return;
    var strip = document.body.firstElementChild;
    if (strip && strip.tagName === 'DIV' && /Emberlern/.test(strip.textContent) && strip.textContent.length < 140) {
      strip.style.display = 'none';
    }
    var routes = CONFIG.COURSE_ROUTES[rawCourse] || [];
    var idx = routes.indexOf(path);
    var courseMeta = CONFIG.COURSES[rawCourse] || CONFIG.COURSES[normCourse] || { title: 'Course' };
    var unitLabel = !page ? 'Overview' : (page.unit === 'capstone' ? 'Capstone' : 'Module ' + page.num);
    var pct = routes.length > 1 && idx >= 0 ? Math.round(((idx + 1) / routes.length) * 100) : 0;

    var nav = el('header', { id: 'dd-focus-nav', role: 'banner', 'aria-label': 'Course navigation' });
    var inner = el('div', { class: 'dd-fn-inner' });

    var left = el('div', { class: 'dd-fn-left' });
    left.appendChild(el('a', { class: 'dd-fn-link', href: '/emberlern' }, '\u2190 Portal'));
    left.appendChild(el('span', { class: 'dd-fn-title' }, courseMeta.title));
    left.appendChild(el('span', { class: 'dd-fn-badge' }, unitLabel));
    inner.appendChild(left);

    if (routes.length > 1 && idx >= 0) {
      var mid = el('div', { class: 'dd-fn-mid', 'aria-label': 'Course position' });
      var track = el('div', { class: 'dd-fn-track' });
      var fill = el('div', { class: 'dd-fn-fill', style: 'width:' + pct + '%' });
      track.appendChild(fill);
      mid.appendChild(track);
      mid.appendChild(el('span', { class: 'dd-fn-pct' }, (idx + 1) + '/' + routes.length));
      inner.appendChild(mid);
    }

    var right = el('div', { class: 'dd-fn-right' });
    if (idx > 0) {
      right.appendChild(el('a', { class: 'dd-fn-btn', href: routes[idx - 1] }, '\u2190 Prev'));
    }
    if (idx >= 0 && idx < routes.length - 1) {
      right.appendChild(el('a', { class: 'dd-fn-btn primary', href: routes[idx + 1] }, 'Next \u2192'));
    }
    right.appendChild(el('a', { id: 'dd-nav', class: 'dd-fn-btn', href: DD.user ? '/account' : '/login' }, DD.user ? 'My courses' : 'Sign in'));
    inner.appendChild(right);

    nav.appendChild(inner);
    document.body.insertBefore(nav, document.body.firstChild);
  }

  // ---- nav link ("Sign in" / "My courses")
  function addNavLink() {
    var label = DD.user ? 'My courses' : 'Sign in';
    var focusNavAuth = document.querySelector('#dd-focus-nav #dd-nav');
    if (focusNavAuth) {
      focusNavAuth.textContent = label;
      focusNavAuth.setAttribute('href', DD.user ? '/account' : '/login');
      return;
    }
    var topActions = document.querySelector('.top-actions');
    if (topActions) {
      var signInBtn = topActions.querySelector('.btn-signin');
      if (signInBtn && DD.user) {
        if (topActions.querySelector('a[href*="account"]')) {
          signInBtn.style.display = 'none';
        } else {
          signInBtn.textContent = 'My courses';
          signInBtn.setAttribute('href', '/account');
        }
      }
      return;
    }
    var ul = document.querySelector('ul.nav-links'), nav = document.querySelector('.nav-links');
    if (document.getElementById('dd-nav')) return;
    if (ul) { var li = el('li'); var a = el('a', { id: 'dd-nav', href: DD.user ? '/account' : '/login' }, label); li.appendChild(a); ul.insertBefore(li, ul.lastElementChild); return; }
    if (nav) { nav.appendChild(el('a', { id: 'dd-nav', href: DD.user ? '/account' : '/login' }, label)); return; }
    if (!/\/(login|account)$/.test(path)) document.body.appendChild(el('a', { id: 'dd-nav', class: 'dd-pill', href: DD.user ? '/account' : '/login' }, label));
  }

  // ---- gate + progress bar on course pages
  function showGate() {
    var g = el('div', { id: 'dd-gate' });
    g.appendChild(el('h2', {}, 'Create a free account to continue'));
    g.appendChild(el('p', {}, 'Create a free account (or sign in) to keep going, save your progress and submit your drill answers.'));
    var next = encodeURIComponent(location.pathname + location.search);
    var a = el('a', { class: 'dd-btn', href: '/login?next=' + next }, 'Sign in or create account');
    var wrap = el('p', { style: 'margin-top:18px' }); wrap.appendChild(a); g.appendChild(wrap);
    var b = el('p', { style: 'margin-top:14px;font-size:14px' }); b.appendChild(el('a', { href: '/emberlern' }, '\u2190 Back to courses')); g.appendChild(b);
    document.body.appendChild(g);
  }

  function showBar() {
    var isCap = page.unit === 'capstone';
    var bar = el('div', { id: 'dd-bar' });
    var row = el('div', { class: 'row' });
    var msg = el('span');
    row.appendChild(msg);
    var btns = el('span');
    row.appendChild(btns); bar.appendChild(row);
    document.body.appendChild(bar); document.body.style.paddingBottom = '70px';

    if (!DD.user) {
      msg.appendChild(document.createTextNode('Want to save your progress? '));
      msg.appendChild(el('a', { href: '/login?next=' + encodeURIComponent(location.pathname) }, 'Sign in free'));
      return;
    }
    var done = false;
    var doneBtn = el('button', { class: 'dd-btn', type: 'button' }, isCap ? 'Mark capstone complete' : 'Mark module complete');
    var subBtn = el('button', { class: 'dd-btn alt', type: 'button', style: 'margin-left:8px' }, isCap ? 'Submit capstone' : 'Submit drill answer');
    btns.appendChild(doneBtn); btns.appendChild(subBtn);
    msg.textContent = 'Signed in as ' + DD.user.email;
    var panel = el('div', { id: 'dd-panel' });
    var ta = el('textarea', { placeholder: isCap ? 'Paste your capstone work or a link to it' : 'Write your drill answers here. You can edit and resubmit any time.', maxlength: '20000' });
    var save = el('button', { class: 'dd-btn', type: 'button', style: 'margin-top:8px' }, 'Save');
    var note = el('span', { style: 'margin-left:10px' });
    panel.appendChild(ta); panel.appendChild(save); panel.appendChild(note); bar.appendChild(panel);

    function paint() { doneBtn.textContent = done ? '\u2713 Completed (tap to undo)' : (isCap ? 'Mark capstone complete' : 'Mark module complete'); }
    DD.client.from('progress').select('unit').eq('course', page.course).eq('unit', page.unit).then(function (r) {
      done = !!(r.data && r.data.length); paint();
    });
    DD.client.from('submissions').select('content').eq('course', page.course).eq('unit', page.unit).then(function (r) {
      if (r.data && r.data.length) ta.value = r.data[0].content;
    });
    doneBtn.onclick = function () {
      doneBtn.disabled = true;
      var q = done ? DD.client.from('progress').delete().eq('course', page.course).eq('unit', page.unit)
                   : DD.client.from('progress').upsert({ user_id: DD.user.id, course: page.course, unit: page.unit }, { onConflict: 'user_id,course,unit' });
      q.then(function (r) { doneBtn.disabled = false; if (!r.error) { done = !done; paint(); } else { msg.textContent = 'Could not save: ' + r.error.message; } });
    };
    subBtn.onclick = function () { panel.classList.toggle('open'); };
    save.onclick = function () {
      var text = ta.value.trim(); if (!text) { note.textContent = 'Write something first.'; return; }
      save.disabled = true; note.textContent = 'Saving...';
      DD.client.from('submissions').upsert({ user_id: DD.user.id, course: page.course, unit: page.unit, content: text, updated_at: new Date().toISOString() }, { onConflict: 'user_id,course,unit' })
        .then(function (r) { save.disabled = false; note.textContent = r.error ? 'Could not save: ' + r.error.message : 'Saved.'; });
    };
  }

  document.addEventListener('DOMContentLoaded', function () {
    mountCourseFocusNav();
    if (!configured) return;           // not set up yet: site unchanged
    DD.ready.then(function () {
      if (!DD.client) { document.documentElement.classList.remove('dd-gated'); return; }  // CDN blocked: fail open
      addNavLink();
      if (page) {
        if (gated && !DD.user) { showGate(); return; }
        document.documentElement.classList.remove('dd-gated');
        showBar();
      }
      DD.client.auth.onAuthStateChange(function (ev, s) { DD.user = s ? s.user : null; addNavLink(); });
    });
  });
})();
