/* Data Diaries With Dee - accounts, progress and submissions (Supabase). 
   One file, no build step. Add <script src="/auth.js" defer></script> to any page.
   Until the two values below are filled in, the site behaves exactly as before (nothing is gated). */
(function () {
  'use strict';

  // Shared motion layer. Pages that already include it are skipped.
  if (!document.querySelector('script[src="/brand/motion.js"]')) {
    var motion = document.createElement('script');
    motion.src = '/brand/motion.js';
    document.head.appendChild(motion);
  }

  // ====== 1. SUPABASE CONFIG (Supabase > Project Settings > API). Both are PUBLIC values, safe in the browser.
  // Replace SUPABASE_URL and SUPABASE_ANON_KEY with your own project values if you switch Supabase projects.
  var CONFIG = {
    SUPABASE_URL: 'https://agudnmzrbvrqtpsxcugl.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFndWRubXpyYnZycXRwc3hjdWdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTExMDY2MzgsImV4cCI6MjEwNjY4MjYzOH0.0yA7CRGl1jLYa6Yf-FNZQDsufuzvkP7Ii-IUtlF6MZU', // anon public key, NEVER the service_role key
    ACCOUNTS: false,       // THE SWITCH FOR SIGN-IN. false = nobody signs in: progress, files and certificates stay in the visitor's browser.
                           // Set to true only when the Supabase project works (docs/BACKEND-GUIDE.md, Step 3)
    GOOGLE_LOGIN: true,    // Google OAuth enabled on frontend; configure Google Client ID/Secret in Supabase Dashboard (see supabase/schema.sql)
    DEMO: true,            // demo pass at /login?demo: a name, no account, everything open. Set to false to switch it off
    FREE_MODULES: 3,       // modules 1..N stay open to everyone; later modules and capstones need an account
    // Course IDs match the file names and routes from the main site:
    //   03 -> How to Be a Top-Notch Data Analyst (/course-03-module-01 .. -10, /course-03-capstone)
    //   01 -> The Assistant They Can't Replace (/course-01, /course-01-module-01 .. -10, /course-01-capstone)
    //   02 -> The Ticket That Doesn't Come Back (/course-02, /course-02-module-02 .. -10, /course-02-capstone)
    //   cyber -> Cyber Security Fundamentals (/course-cyber, /course-cyber-module-01 .. -08, /course-cyber-capstone)
    //   writing -> Technical Writing for Data Learners (/course-writing, /course-writing-module-01, /course-writing-capstone)
    //   health -> AI in Health (/course-health, /course-health-module-01 .. -05, /course-health-capstone)
    //   ai -> AI for Business Operations (/course-ai, /course-ai-module-01 .. -08, /course-ai-capstone)
    COURSES: {
      '03':    { title: 'How to Be a Top-Notch Data Analyst', modules: 10, url: '/course-03' },
      '01':    { title: "The Assistant They Can't Replace",   modules: 10, url: '/course-01' },
      '02':    { title: "The Ticket That Doesn't Come Back",  modules: 10, url: '/course-02' },
      '04':    { title: "The Ticket That Doesn't Come Back",  modules: 10,  url: '/course-04' },
      'cyber': { title: 'Cyber Security Fundamentals',        modules: 8,  url: '/course-cyber' },
      'writing': { title: 'Technical Writing for Data Learners', modules: 1, url: '/course-writing' },
      'health': { title: 'AI in Health', modules: 5, url: '/course-health' },
      'ai': { title: 'AI for Business Operations', modules: 8, url: '/course-ai' }
    },
    COURSE_ROUTES: {
      '01': ['/course-01', '/course-01-module-01', '/course-01-module-02', '/course-01-module-03', '/course-01-module-04', '/course-01-module-05', '/course-01-module-06', '/course-01-module-07', '/course-01-module-08', '/course-01-module-09', '/course-01-module-10', '/course-01-capstone'],
      '02': ['/course-02', '/course-02-module-02', '/course-02-module-03', '/course-02-module-04', '/course-02-module-05', '/course-02-module-06', '/course-02-module-07', '/course-02-module-08', '/course-02-module-09', '/course-02-module-10', '/course-02-capstone'],
      '03': ['/course-03', '/course-03-module-01', '/course-03-module-02', '/course-03-module-03', '/course-03-module-04', '/course-03-module-05', '/course-03-module-06', '/course-03-module-07', '/course-03-module-08', '/course-03-module-09', '/course-03-module-10', '/course-03-capstone'],
      '04': ['/course-04', '/course-04-module-01', '/course-04-capstone'],
      'cyber': ['/course-cyber', '/course-cyber-module-01', '/course-cyber-module-02', '/course-cyber-module-03', '/course-cyber-module-04', '/course-cyber-module-05', '/course-cyber-module-06', '/course-cyber-module-07', '/course-cyber-module-08', '/course-cyber-capstone'],
      'writing': ['/course-writing', '/course-writing-module-01', '/course-writing-capstone'],
      'health': ['/course-health', '/course-health-module-01', '/course-health-module-02', '/course-health-module-03', '/course-health-module-04', '/course-health-module-05', '/course-health-capstone'],
      'ai': ['/course-ai', '/course-ai-module-01', '/course-ai-module-02', '/course-ai-module-03', '/course-ai-module-04', '/course-ai-module-05', '/course-ai-module-06', '/course-ai-module-07', '/course-ai-module-08', '/course-ai-capstone']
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
  var gated = !window.DD_LOCKS_OFF && !!(page && page.num > CONFIG.FREE_MODULES);

  var css = '' +
    '.dd-gated body>*:not(#dd-gate):not(#dd-bar):not(#dd-focus-nav){display:none!important}' +
    '#dd-focus-nav{position:sticky;top:0;z-index:9998;background:var(--brand-ink,#202943);backdrop-filter:blur(14px);color:#ffffff;border-bottom:1px solid rgba(255,255,255,.18);font:500 14.5px/1.4 "Plus Jakarta Sans",Inter,system-ui,sans-serif;padding:10px clamp(14px,3vw,28px)}' +
    '#dd-focus-nav .dd-fn-inner{max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}' +
    '#dd-focus-nav .dd-fn-left{display:flex;align-items:center;gap:10px;min-width:0}' +
    '#dd-focus-nav .dd-fn-home{display:inline-flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;border-radius:12px;background:#fff;color:var(--brand-ink,#202943)}' +
    '#dd-focus-nav .dd-fn-home:hover{background:var(--brand-soft-accent,#d9a58d)}' +
    '#dd-focus-nav .dd-fn-home svg{width:25px;height:25px}' +
    '#dd-focus-nav .dd-fn-badge{font:700 16px/1.2 "Plus Jakarta Sans",Inter,system-ui,sans-serif;color:#fff;background:#047857;padding:8px 16px;border-radius:999px;white-space:nowrap}' +
    '#dd-focus-nav .dd-fn-mid{flex:1;min-width:110px;max-width:220px;display:flex;align-items:center;gap:8px}' +
    '#dd-focus-nav .dd-fn-track{flex:1;height:6px;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden}' +
    '#dd-focus-nav .dd-fn-fill{height:100%;background:var(--brand-action,#a96347);border-radius:999px;transition:width .25s ease}' +
    '#dd-focus-nav .dd-fn-pct{font:600 13px/1 "JetBrains Mono",ui-monospace,monospace;color:rgba(255,255,255,.78);white-space:nowrap}' +
    '#dd-focus-nav .dd-fn-right{display:flex;align-items:center;gap:7px;flex-wrap:wrap}' +
    '#dd-focus-nav .dd-fn-btn{color:#fff;text-decoration:none;font-weight:600;font-size:15px;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);white-space:nowrap;transition:background .18s}' +
    '#dd-focus-nav .dd-fn-btn:hover{background:rgba(255,255,255,.18)}' +
    '#dd-focus-nav .dd-fn-btn.primary{background:var(--brand-action,#a96347);border-color:var(--brand-action,#a96347)}' +
    '#dd-focus-nav .dd-fn-btn.primary:hover{filter:brightness(1.12)}' +
    '@media(max-width:820px){#dd-focus-nav .dd-fn-mid{display:none}}' +
    '/* ---- ALX-inspired Brand-Blue Step-by-Step LMS Shell ---- */' +
    'body.dd-lms-active nav.toc,body.dd-lms-active footer.foot{display:none!important}' +
    'body.dd-lms-active.dd-lms-compact-head header.head{display:none!important}' +
    '#dd-lms-shell{max-width:1240px;margin:24px auto 48px;padding:0 clamp(14px,3vw,28px);display:grid;grid-template-columns:290px minmax(0,1fr);gap:28px;align-items:start;font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif}' +
    '#dd-lms-side{position:sticky;top:74px;display:flex;flex-direction:column;gap:12px}' +
    '#dd-lms-mod-select{width:100%;padding:11px 14px;border-radius:10px;border:1px solid var(--brand-rule,#e5e1da);background:#fff;color:var(--brand-ink,#202943);font:600 14.5px/1.3 "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(6,10,36,.04)}' +
    '#dd-lms-mod-select:focus{outline:2px solid var(--brand-action,#a96347);outline-offset:1px}' +
    '.dd-lms-outline{background:#fff;border:1px solid var(--brand-rule,#e5e1da);border-radius:12px;overflow:hidden;box-shadow:0 6px 22px rgba(6,10,36,.05)}' +
    '.dd-lms-outline-head{padding:13px 16px;background:var(--brand-ground,#f5f2ec);border-bottom:1px solid var(--brand-rule,#e5e1da);font:700 14.5px/1.3 "Plus Jakarta Sans",Inter,system-ui,sans-serif;color:var(--brand-ink,#202943);display:flex;align-items:center;justify-content:space-between;cursor:pointer}' +
    '.dd-lms-outline-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}' +
    '.dd-lms-outline-item{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:12px 15px;border:0;border-bottom:1px solid var(--brand-rule,#e5e1da);background:#fff;color:var(--brand-ink,#202943);font:500 14.5px/1.4 "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer;transition:background .16s,color .16s}' +
    '.dd-lms-outline-item:last-child{border-bottom:0}' +
    '.dd-lms-outline-item:hover{background:var(--brand-ground,#f5f2ec);color:#96523a}' +
    '.dd-lms-outline-item.is-active{background:var(--brand-action,#a96347);color:#fff;font-weight:700}' +
    '.dd-lms-outline-item .dd-lms-ic{flex-shrink:0;width:18px;height:18px;border-radius:50%;display:inline-grid;place-items:center;font-size:13px;font-weight:800;margin-top:1px;border:1.5px solid var(--brand-rule,#e5e1da);color:transparent}' +
    '.dd-lms-outline-item.is-done .dd-lms-ic{background:#047857;border-color:#047857;color:#fff}' +
    '.dd-lms-outline-item.is-active .dd-lms-ic{background:rgba(255,255,255,.22);border-color:#fff;color:#fff}' +
    '#dd-lms-main{min-width:0}' +
    '#dd-lms-stage{background:#fff;border:1px solid var(--brand-rule,#e5e1da);border-radius:16px;padding:clamp(20px,3vw,36px);box-shadow:0 8px 28px rgba(6,10,36,.05)}' +
    '#dd-lms-stage section.lesson,#dd-lms-stage section.drill-sec{display:none!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important}' +
    '#dd-lms-stage section.lesson.dd-step-active,#dd-lms-stage section.drill-sec.dd-step-active{display:block!important}' +
    '#dd-lms-stage .col{max-width:100%!important;padding:0!important;margin:0!important}' +
    '#dd-lms-pager{margin-top:24px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}' +
    '.dd-pager-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;border:1px solid var(--brand-rule,#e5e1da);background:#fff;color:var(--brand-ink,#202943);font:700 14px/1.2 "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none;box-shadow:0 2px 8px rgba(6,10,36,.05);transition:background .18s,border-color .18s,transform .15s}' +
    '.dd-pager-btn:hover{background:var(--brand-ground,#f5f2ec);border-color:var(--brand-action,#a96347);color:var(--brand-action,#a96347)}' +
    '.dd-pager-btn.next{background:var(--brand-action,#a96347);border-color:var(--brand-action,#a96347);color:#fff;box-shadow:0 8px 20px rgba(32,41,67,.24)}' +
    '.dd-pager-btn.next:hover{background:var(--brand-action-hover,#96523a);color:#fff;transform:translateY(-1px)}' +
    '.dd-pager-btn:disabled{opacity:.42;cursor:not-allowed;transform:none}' +
    '.dd-pager-status{font:600 14px/1 "JetBrains Mono",ui-monospace,monospace;color:var(--brand-quiet,#41495b)}' +
    '@media(max-width:960px){#dd-lms-shell{grid-template-columns:1fr;gap:16px}#dd-lms-side{position:static}.dd-lms-outline.is-collapsed .dd-lms-outline-list{display:none}}' +
    '#dd-gate{max-width:520px;margin:12vh auto;padding:32px;border:1px solid rgba(32,41,67,.18);border-radius:16px;background:#ffffff;color:var(--brand-ink,#202943);font:16px/1.6 "Plus Jakarta Sans",Inter,system-ui,sans-serif;text-align:center;box-shadow:0 20px 50px -24px rgba(7,16,51,.25)}' +
    '#dd-gate h2{font:800 1.55rem "Plus Jakarta Sans",Inter,system-ui,sans-serif;color:var(--brand-ink,#202943);margin:0 0 10px}' +
    '.dd-btn{display:inline-block;border:0;border-radius:10px;background:var(--brand-action,#a96347);color:#fff;padding:11px 20px;font:700 14.5px "Plus Jakarta Sans",Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}' +
    '.dd-btn[hidden]{display:none}' +
    '.dd-btn.alt{background:transparent;color:var(--brand-action,#a96347);border:1px solid var(--brand-action,#a96347)}' +
    '#dd-bar{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:var(--brand-ink,#202943);color:#ffffff;font:14px/1.4 "Plus Jakarta Sans",Inter,system-ui,sans-serif;padding:10px 16px;box-shadow:0 -4px 20px rgba(4,10,30,.35);border-top:1px solid rgba(255,255,255,.18)}' +
    '#dd-bar .row{max-width:860px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}' +
    '#dd-bar a{color:var(--brand-soft-accent,#d9a58d)}' +
    '#dd-bar .dd-btn{padding:8px 14px;font-size:14.5px}' +
    '#dd-bar textarea{width:100%;min-height:120px;margin-top:10px;border-radius:10px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:#ffffff;padding:10px;font:15px/1.5 "Plus Jakarta Sans",Inter,system-ui,sans-serif}' +
    '#dd-panel{max-width:860px;margin:0 auto;display:none}#dd-panel.open{display:block}' +
    '.dd-pill{position:fixed;top:12px;right:12px;z-index:9999;background:var(--brand-ink,#202943);color:#ffffff!important;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:8px 14px;font:600 14.5px "Plus Jakarta Sans",Inter,system-ui,sans-serif;text-decoration:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (configured && gated) document.documentElement.classList.add('dd-gated');
  var buf = page && configured ? 1 : 0; void buf;

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text; return e;
  }
  // Only addresses on this site. "/\\other.com" looks local but browsers read it as another site.
  function safeNext(n) {
    try {
      if (n && n.charAt(0) === '/' && new URL(n, location.origin).origin === location.origin) return n;
    } catch (e) { /* not an address */ }
    return '/account';
  }

  // Demo pass: { name } while a demo is running, otherwise null. lms/runtime/course-sync.js reads the same key.
  var DEMO_KEY = 'ddd_demo_pass', demo = null;
  var local = !CONFIG.ACCOUNTS;
  try {
    if (local && localStorage.getItem(DEMO_KEY)) { // a demo left over from before: carry on without it
      localStorage.removeItem(DEMO_KEY);
      location.reload();
    }
    if (!CONFIG.DEMO) localStorage.removeItem(DEMO_KEY);
    demo = JSON.parse(localStorage.getItem(DEMO_KEY));
    if (!demo || !demo.name) demo = null;
  } catch (e) { demo = null; }

  var DD = { configured: configured, config: CONFIG, client: null, user: null, page: page, demo: demo, local: local };
  window.DD = DD;

  DD.ready = new Promise(function (resolve) {
    if (!configured) { resolve(DD); return; }
    var s = document.createElement('script');
    if (demo || local) {
      s.src = '/demo-mode.js';
      s.onload = function () {
        DD.client = window.ddDemoClient;
        DD.user = local ? { id: 'local', email: '', user_metadata: {} } : { id: 'demo', email: 'demo pass', user_metadata: { full_name: demo.name } };
        resolve(DD);
      };
      s.onerror = function () { resolve(DD); };
      document.head.appendChild(s);
      return;
    }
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

  DD.startDemo = function (name) { localStorage.setItem(DEMO_KEY, JSON.stringify({ name: name })); };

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
  // Without accounts, progress is what this browser has marked as complete. Same keys as lms/runtime/course-sync.js.
  function browserProgress() {
    var seen = {};
    Object.keys(CONFIG.COURSES).forEach(function (k) {
      var saved = {};
      try { saved = JSON.parse(localStorage.getItem('ddd_lms_course_v2:course-' + k)) || {}; } catch (e) { /* nothing saved */ }
      (saved.completedModules || []).forEach(function (id) {
        var unit = (id.match(/(module-\d+|capstone|welcome)$/) || [])[1], course = CONFIG.COURSE_ALIASES[k] || k;
        if (unit) seen[course + ' ' + unit] = { course: course, unit: unit, completed_at: saved.updatedAt };
      });
    });
    return { data: Object.keys(seen).map(function (k) { return seen[k]; }), error: null };
  }
  DD.myProgress = function () { return local ? Promise.resolve(browserProgress()) : DD.client.from('progress').select('course,unit,completed_at'); };
  // Saves this page's module as done. "Mark as complete" (lms/runtime/course-outline.js) calls it.
  // Gives { skipped: true } when there is no account to save to.
  var welcome = path.match(/\/course-([a-z0-9]+)-welcome$/);
  var unitHere = page || (welcome ? { course: CONFIG.COURSE_ALIASES[welcome[1]] || welcome[1], unit: 'welcome' } : null);
  DD.saveModuleDone = function () {
    if (local || !unitHere || !DD.client || !DD.user) return Promise.resolve({ skipped: true });
    var tooSlow = new Promise(function (resolve) {
      setTimeout(function () { resolve({ error: { message: 'The connection is too slow.' } }); }, 10000);
    });
    var save = DD.client.from('progress')
      .upsert({ user_id: DD.user.id, course: unitHere.course, unit: unitHere.unit }, { onConflict: 'user_id,course,unit' })
      .then(function (r) { return r; }, function (e) { return { error: e }; });
    return Promise.race([save, tooSlow]).then(function (r) {
      window.dispatchEvent(new CustomEvent('dd:progress-saved', { detail: { ok: !r.error } }));
      return r;
    });
  };
  // Has this page's module been marked complete in this browser? Same key as lms/runtime/course-sync.js.
  function isDoneHere() {
    try {
      var home = path === '/course-04-module-01' ? '02' : rawCourse; // Module 01 of course 02 has an old address
      var saved = JSON.parse(localStorage.getItem('ddd_lms_course_v2:' + (demo ? 'demo:' : '') + 'course-' + home));
      return saved.completedModules.indexOf(path.slice(1)) !== -1;
    } catch (e) { return false; }
  }
  DD.mySubmissions = function () {
    var list = function (fields) { return DD.client.from('submissions').select(fields).order('updated_at', { ascending: false }); };
    var basic = 'course,unit,content,updated_at';
    return list(basic + ',file_path,file_name,submitted_at').then(function (r) { return r.error && r.error.code === '42703' ? list(basic) : r; });
  };

  // ---- milestone file uploads (needs section 4 of supabase/schema.sql)
  var BUCKET = 'milestone-files';
  var FILE_FIELDS = 'content,file_path,file_name,file_size,submitted_at';
  function findSubmission(fields) {
    return DD.client.from('submissions').select(fields).eq('course', page.course).eq('unit', page.unit).maybeSingle();
  }
  function saveFileDetails(details) {
    return DD.client.from('submissions')
      .upsert(Object.assign({ user_id: DD.user.id, course: page.course, unit: page.unit, updated_at: new Date().toISOString() }, details), { onConflict: 'user_id,course,unit' })
      .select(FILE_FIELDS).single();
  }
  DD.getSubmission = function () {
    return findSubmission(FILE_FIELDS).then(function (r) {
      // 42703: the file columns do not exist yet, because section 4 has not been run.
      if (!r.error || r.error.code !== '42703') return r;
      return findSubmission('content').then(function (t) { return { data: t.data, error: r.error, notSetUp: true }; });
    });
  };
  // One file for each milestone. The old file goes only after the new one is saved.
  DD.submitFile = function (file) {
    var type = file.name.split('.').pop().toLowerCase();
    var filePath = DD.user.id + '/' + page.course + '-' + page.unit + '/submission.' + type;
    var oldPath = null;
    return findSubmission(FILE_FIELDS).then(function (r) {
      if (r.error) return r;
      oldPath = r.data && r.data.file_path;
      return DD.client.storage.from(BUCKET).upload(filePath, file, { upsert: true, cacheControl: '0' }).then(function (up) {
        if (up.error) return { error: up.error };
        return saveFileDetails({ file_path: filePath, file_name: file.name.slice(0, 200), file_size: file.size, submitted_at: new Date().toISOString() });
      });
    }).then(function (r) {
      if (r.error || !oldPath || oldPath === filePath) return r;
      return DD.client.storage.from(BUCKET).remove([oldPath]).then(function () { return r; }, function () { return r; });
    });
  };
  DD.removeFile = function (record) {
    return DD.client.storage.from(BUCKET).remove([record.file_path]).then(function (r) {
      if (r.error) return { error: r.error };
      return saveFileDetails({ file_path: null, file_name: null, file_size: null, submitted_at: null });
    });
  };
  DD.downloadSubmission = function (record) {
    return DD.client.storage.from(BUCKET).createSignedUrl(record.file_path, 60, { download: record.file_name || true })
      .then(function (r) { return r.error ? { error: r.error } : { url: r.data.signedUrl }; });
  };

  // ---- unified sticky Lesson / Module Focus Bar on all course-*.html pages
  function mountCourseFocusNav() {
    if (!isCoursePage || document.getElementById('dd-focus-nav') || document.body.dataset.customLms === 'true') return;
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
    var home = el('a', { class: 'dd-fn-home', href: '/courses', 'aria-label': 'Home: all courses', title: 'Home' });
    home.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h4.7v-5.5h3.6V20h4.7V9.8"/></svg>';
    left.appendChild(home);
    left.appendChild(el('span', { class: 'dd-fn-badge' }, unitLabel));
    inner.appendChild(left);

    if (routes.length > 1 && idx > 0) {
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
      right.appendChild(el('a', { class: 'dd-fn-btn primary', href: idx === 0 ? routes[0] + '-welcome' : routes[idx + 1] }, 'Next \u2192'));
    }
    right.appendChild(el('a', { id: 'dd-nav', class: 'dd-fn-btn', href: local || DD.user ? '/account' : '/login' }, local || DD.user ? 'My courses' : 'Sign in'));
    inner.appendChild(right);

    nav.appendChild(inner);
    document.body.insertBefore(nav, document.body.firstChild);
  }

  // ---- step-by-step LMS lesson player (sidebar + Back/Next, no giant scroll)
  function mountLmsLessonPlayer() {
    if (!page || !isCoursePage || document.getElementById('dd-lms-shell') || document.body.dataset.customLms === 'true') return;
    var sections = Array.prototype.slice.call(document.querySelectorAll('section.lesson, section.drill-sec'));
    if (sections.length < 2) return;

    document.body.classList.add('dd-lms-active');
    var routes = CONFIG.COURSE_ROUTES[rawCourse] || [];
    var routeIdx = routes.indexOf(path);
    var storageKey = 'dd_lms_done_' + rawCourse + '_' + page.unit;
    var doneSet = {};
    try { doneSet = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch (e) { doneSet = {}; }

    function saveDone() {
      try { localStorage.setItem(storageKey, JSON.stringify(doneSet)); } catch (e) {}
    }

    function routeLabel(r) {
      if (/-capstone$/.test(r)) return 'Capstone Project';
      var mm = r.match(/-module-(\d+)$/);
      if (mm) return 'Module ' + parseInt(mm[1], 10);
      return 'Course Overview';
    }

    var shell = el('div', { id: 'dd-lms-shell' });
    var side = el('aside', { id: 'dd-lms-side', 'aria-label': 'Module lessons' });

    // Module Switcher dropdown (like ALX top-left dropdown)
    if (routes.length > 1) {
      var sel = el('select', { id: 'dd-lms-mod-select', 'aria-label': 'Switch module' });
      routes.forEach(function (r) {
        var opt = el('option', { value: r }, routeLabel(r));
        if (r === path) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.onchange = function () { location.href = sel.value; };
      side.appendChild(sel);
    }

    // Lesson Outline Card
    var outline = el('div', { class: 'dd-lms-outline' });
    if (window.innerWidth <= 960) outline.classList.add('is-collapsed');
    var headTitle = page.unit === 'capstone' ? 'Capstone Steps' : ('Module ' + page.num + ' Lessons');
    var oHead = el('div', { class: 'dd-lms-outline-head' });
    var oHeadText = el('span', {}, headTitle);
    var oChevron = el('span', {}, window.innerWidth <= 960 ? '\u25BE' : '\u25B4');
    oHead.appendChild(oHeadText);
    oHead.appendChild(oChevron);
    oHead.onclick = function () {
      var collapsed = outline.classList.toggle('is-collapsed');
      oChevron.textContent = collapsed ? '\u25BE' : '\u25B4';
    };
    outline.appendChild(oHead);

    var oList = el('div', { class: 'dd-lms-outline-list', role: 'tablist' });
    var stepItems = [];

    sections.forEach(function (sec, i) {
      var h2 = sec.querySelector('h2');
      var numEl = sec.querySelector('.lesson-num b');
      var title = h2 ? h2.textContent.trim() : (numEl ? numEl.textContent.trim() : ('Step ' + (i + 1)));
      var btn = el('button', { type: 'button', class: 'dd-lms-outline-item', role: 'tab' });
      var labelSpan = el('span', {}, title);
      var ic = el('span', { class: 'dd-lms-ic', 'aria-hidden': 'true' }, '\u2713');
      btn.appendChild(labelSpan);
      btn.appendChild(ic);
      btn.onclick = function () { showStep(i, true); };
      oList.appendChild(btn);
      stepItems.push({ sec: sec, btn: btn, title: title });
    });

    outline.appendChild(oList);
    side.appendChild(outline);

    // Main Lesson Stage + Bottom Back / Next Pager
    var main = el('div', { id: 'dd-lms-main' });
    var stage = el('div', { id: 'dd-lms-stage' });
    var insertBeforeNode = sections[0];
    insertBeforeNode.parentNode.insertBefore(shell, insertBeforeNode);

    sections.forEach(function (sec) { stage.appendChild(sec); });

    var pager = el('div', { id: 'dd-lms-pager' });
    var backBtn = el('button', { type: 'button', class: 'dd-pager-btn back' }, '\u00AB Back');
    var statusTxt = el('span', { class: 'dd-pager-status' });
    var nextBtn = el('button', { type: 'button', class: 'dd-pager-btn next' }, 'Next \u00BB');
    pager.appendChild(backBtn);
    pager.appendChild(statusTxt);
    pager.appendChild(nextBtn);

    main.appendChild(stage);
    main.appendChild(pager);
    shell.appendChild(side);
    shell.appendChild(main);

    var current = 0;
    if (location.hash) {
      var targetId = location.hash.slice(1);
      for (var k = 0; k < sections.length; k++) {
        if (sections[k].id === targetId) { current = k; break; }
      }
    }

    function updateTopProgress() {
      var doneCount = 0;
      for (var j = 0; j < sections.length; j++) if (doneSet[j]) doneCount++;
      var pct = Math.round((doneCount / sections.length) * 100);
      var fill = document.querySelector('#dd-focus-nav .dd-fn-fill');
      var pctEl = document.querySelector('#dd-focus-nav .dd-fn-pct');
      if (fill) fill.style.width = pct + '%';
      if (pctEl) pctEl.textContent = pct + '%';
    }

    function showStep(idx, scrollTop) {
      current = Math.max(0, Math.min(sections.length - 1, idx));
      doneSet[current] = true;
      saveDone();

      document.body.classList.toggle('dd-lms-compact-head', current > 0);

      stepItems.forEach(function (item, i) {
        var active = i === current;
        item.sec.classList.toggle('dd-step-active', active);
        item.btn.classList.toggle('is-active', active);
        item.btn.classList.toggle('is-done', !!doneSet[i]);
        item.btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      statusTxt.textContent = 'Lesson ' + (current + 1) + ' of ' + sections.length;

      if (current === 0) {
        if (routeIdx > 0) {
          backBtn.disabled = false;
          backBtn.textContent = '\u00AB Prev Module';
        } else {
          backBtn.disabled = true;
          backBtn.textContent = '\u00AB Back';
        }
      } else {
        backBtn.disabled = false;
        backBtn.textContent = '\u00AB Back';
      }

      if (current === sections.length - 1) {
        if (routeIdx >= 0 && routeIdx < routes.length - 1) {
          nextBtn.disabled = false;
          nextBtn.textContent = routeLabel(routes[routeIdx + 1]) + ' \u00BB';
        } else {
          nextBtn.disabled = false;
          nextBtn.textContent = 'Back to Portal \u00BB';
        }
      } else {
        nextBtn.disabled = false;
        nextBtn.textContent = 'Next \u00BB';
      }

      updateTopProgress();

      if (sections[current].id && history.replaceState) {
        try { history.replaceState(null, '', '#' + sections[current].id); } catch (e) {}
      }
      if (scrollTop) {
        var navEl = document.getElementById('dd-focus-nav');
        var offset = navEl ? navEl.offsetHeight + 12 : 64;
        var y = shell.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }

    backBtn.onclick = function () {
      if (current > 0) { showStep(current - 1, true); }
      else if (routeIdx > 0) { location.href = routes[routeIdx - 1]; }
    };
    nextBtn.onclick = function () {
      doneSet[current] = true;
      saveDone();
      if (current < sections.length - 1) { showStep(current + 1, true); }
      else if (routeIdx >= 0 && routeIdx < routes.length - 1) { location.href = routes[routeIdx + 1]; }
      else { location.href = '/courses'; }
    };

    showStep(current, false);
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
    // Visitors who are not signed in get no "Sign in" in the home menu bar. Signed-in learners get "My courses".
    if (ul && (local || !DD.user)) return;
    if (ul) { var li = el('li'); var a = el('a', { id: 'dd-nav', href: DD.user ? '/account' : '/login' }, label); li.appendChild(a); ul.insertBefore(li, ul.lastElementChild); return; }
    if (nav) { nav.appendChild(el('a', { id: 'dd-nav', href: DD.user ? '/account' : '/login' }, label)); return; }
    if (!/\/(login|account|certificate)$/.test(path)) document.body.appendChild(el('a', { id: 'dd-nav', class: 'dd-pill', href: DD.user ? '/account' : '/login' }, label));
  }

  // ---- gate + progress bar on course pages
  function showGate() {
    var g = el('div', { id: 'dd-gate' });
    g.appendChild(el('h2', {}, 'Create a free account to continue'));
    g.appendChild(el('p', {}, 'Create a free account (or sign in) to keep going, save your progress and submit your drill answers.'));
    var next = encodeURIComponent(location.pathname + location.search);
    var a = el('a', { class: 'dd-btn', href: '/login?next=' + next }, 'Sign in or create account');
    var wrap = el('p', { style: 'margin-top:18px' }); wrap.appendChild(a); g.appendChild(wrap);
    var b = el('p', { style: 'margin-top:14px;font-size:14px' }); b.appendChild(el('a', { href: '/courses' }, '\u2190 Back to courses')); g.appendChild(b);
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
    // "Mark as complete" on the page saves the module. This button is only for one that did not reach the account.
    var doneBtn = el('button', { class: 'dd-btn', type: 'button', hidden: '' }, 'Save to my account');
    var subBtn = el('button', { class: 'dd-btn alt', type: 'button', style: 'margin-left:8px' }, isCap ? 'Submit capstone' : 'Submit drill answer');
    btns.appendChild(doneBtn); btns.appendChild(subBtn);
    msg.textContent = local ? 'Your work is saved in this browser' : 'Signed in as ' + DD.user.email;
    if (local) subBtn.textContent = 'Write my answer';
    var panel = el('div', { id: 'dd-panel' });
    var ta = el('textarea', { placeholder: isCap ? 'Paste your capstone work or a link to it' : 'Write your drill answers here. You can edit and resubmit any time.', maxlength: '20000' });
    var save = el('button', { class: 'dd-btn', type: 'button', style: 'margin-top:8px' }, 'Save');
    var note = el('span', { style: 'margin-left:10px' });
    panel.appendChild(ta); panel.appendChild(save); panel.appendChild(note); bar.appendChild(panel);

    function paint(saved) {
      if (local) return;
      doneBtn.hidden = saved || !isDoneHere();
      msg.textContent = saved ? '\u2713 ' + (isCap ? 'Capstone' : 'Module') + ' saved to your account'
        : doneBtn.hidden ? 'Signed in as ' + DD.user.email : 'Finished here, but not saved to your account yet';
    }
    window.addEventListener('dd:progress-saved', function (e) { paint(e.detail.ok); });
    DD.client.from('progress').select('unit').eq('course', page.course).eq('unit', page.unit).then(function (r) {
      if (!r.error) paint(r.data.length > 0);
    });
    DD.client.from('submissions').select('content').eq('course', page.course).eq('unit', page.unit).then(function (r) {
      if (r.data && r.data.length) ta.value = r.data[0].content;
    });
    doneBtn.onclick = function () {
      doneBtn.disabled = true;
      DD.saveModuleDone().then(function (r) {
        doneBtn.disabled = false;
        if (r.error) msg.textContent = 'Could not save. Check your connection and try again.';
      });
    };
    subBtn.onclick = function () { panel.classList.toggle('open'); };
    save.onclick = function () {
      var text = ta.value.trim(); if (!text) { note.textContent = 'Write something first.'; return; }
      save.disabled = true; note.textContent = 'Saving...';
      DD.client.from('submissions').upsert({ user_id: DD.user.id, course: page.course, unit: page.unit, content: text, updated_at: new Date().toISOString() }, { onConflict: 'user_id,course,unit' })
        .then(function (r) { save.disabled = false; note.textContent = r.error ? 'Could not save: ' + r.error.message : 'Saved.';
          if (!r.error) window.dispatchEvent(new Event('dd:submission-saved')); });
    };
  }

  document.addEventListener('DOMContentLoaded', function () {
    mountCourseFocusNav();
    mountLmsLessonPlayer();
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
