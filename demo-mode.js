/* Stands in for the accounts service when nobody signs in: always while ACCOUNTS is false in auth.js,
   and during a demo when it is true. auth.js loads this file. Everything stays in this browser. */
(function () {
  'use strict';
  var local = window.DD && window.DD.local;
  var DATA = local ? 'ddd_local_data' : 'ddd_demo_data', FILES = local ? 'ddd-local-files' : 'ddd-demo-files';

  function read() {
    try { return JSON.parse(localStorage.getItem(DATA)) || {}; } catch (e) { return {}; }
  }

  // The few database calls the site makes: select, upsert and delete, filtered with eq.
  function table(name) {
    var action = 'select', given = null, filters = [], single = false;
    var matches = function (row) { return filters.every(function (f) { return row[f[0]] === f[1]; }); };
    function run() {
      var all = read(), rows = all[name] || [], out;
      if (action === 'upsert') {
        var old = rows.filter(function (r) { return r.course === given.course && r.unit === given.unit; })[0];
        var row = Object.assign({ completed_at: new Date().toISOString() }, old, given);
        rows = rows.filter(function (r) { return r !== old; }).concat(row);
        out = [row];
      } else if (action === 'delete') {
        rows = rows.filter(function (r) { return !matches(r); });
        out = [];
      } else {
        out = rows.filter(matches);
      }
      if (action !== 'select') {
        all[name] = rows;
        try { localStorage.setItem(DATA, JSON.stringify(all)); }
        catch (e) { return { data: null, error: { message: 'This browser could not save it.' } }; }
      }
      return { data: single ? out[0] || null : out, error: null };
    }
    var q = {
      select: function () { return q; },
      order: function () { return q; },
      eq: function (field, value) { filters.push([field, value]); return q; },
      upsert: function (row) { action = 'upsert'; given = row; return q; },
      delete: function () { action = 'delete'; return q; },
      single: function () { single = true; return q; },
      maybeSingle: function () { single = true; return q; },
      then: function (ok, bad) { return Promise.resolve().then(run).then(ok, bad); }
    };
    return q;
  }

  var address = function (path) { return '/demo-files/' + encodeURIComponent(path); };
  var openFiles = function () { return caches.open(FILES); };
  var failed = function () { return { data: null, error: { message: 'This browser could not open the file.' } }; };
  var bucket = {
    upload: function (path, file) {
      return openFiles().then(function (c) { return c.put(address(path), new Response(file)); })
        .then(function () { return { data: { path: path }, error: null }; }).catch(failed);
    },
    remove: function (paths) {
      return openFiles().then(function (c) { return Promise.all(paths.map(function (p) { return c.delete(address(p)); })); })
        .then(function () { return { data: [], error: null }; }).catch(failed);
    },
    createSignedUrl: function (path, seconds, options) {
      return openFiles().then(function (c) { return c.match(address(path)); }).then(function (r) { return r.blob(); })
        .then(function (blob) {
          // Start the download here so the file keeps its name. The page then has nowhere to go.
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = typeof options.download === 'string' ? options.download : 'file';
          a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
          return { data: { signedUrl: 'javascript:void 0' }, error: null };
        }).catch(failed);
    }
  };

  // Ending the demo clears everything it saved. Real course progress has other keys and is kept.
  function end() {
    Object.keys(localStorage).forEach(function (k) {
      if (/^ddd_demo_|^ddd_lms_course_v2:demo:/.test(k)) localStorage.removeItem(k);
    });
    var clear = window.caches ? caches.delete(FILES).catch(function () {}) : Promise.resolve();
    return clear.then(function () { return { error: null }; });
  }

  window.ddDemoClient = {
    from: table,
    storage: { from: function () { return bucket; } },
    auth: { signOut: end, onAuthStateChange: function () {} }
  };
})();
