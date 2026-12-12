/* Ihab Medhat Law Office — office panel */
(function () {
  'use strict';

  var SB_URL = 'https://ekbnxydtjsjcfepfpgow.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVrYm54eWR0anNqY2ZlcGZwZ293Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1ODU1MjIsImV4cCI6MjExMjE2MTUyMn0.IfsAvWRBYaHqLuoGVpaJa62eHEz1lDFlq_07ckna5h0';
  var LANG_KEY = 'im-law-lang';
  var SESS_KEY = 'im-law-admin';

  var STATUSES = ['new', 'contacted', 'scheduled', 'closed'];
  var LABEL = {
    ar: { new: 'جديد', contacted: 'تم التواصل', scheduled: 'موعد محدد', closed: 'مغلق' },
    en: { new: 'New', contacted: 'Contacted', scheduled: 'Appointment set', closed: 'Closed' }
  };
  var T = {
    ar: {
      signin: 'دخول', signing: 'جارٍ الدخول…', wrong: 'البريد أو كلمة المرور غير صحيحة.',
      net: 'تعذّر الاتصال. تحقق من الشبكة وحاول مرة أخرى.',
      loading: 'جارٍ تحميل الطلبات…', loadfail: 'تعذّر تحميل الطلبات. أعد المحاولة.',
      count: function (n, total) { return n === total ? ('إجمالي الطلبات: ' + total) : ('المعروض: ' + n + ' من ' + total); },
      empty: 'لا توجد طلبات مطابقة.', none: 'لا توجد طلبات بعد.',
      name: 'الاسم', phone: 'الهاتف', email: 'البريد', matter: 'نوع الملف',
      date: 'التاريخ المفضل', slot: 'الفترة', status: 'الحالة', note: 'التفاصيل',
      wa: 'مراسلة العميل على واتساب', updated: 'تم تحديث الحالة.', updfail: 'تعذّر تحديث الحالة.',
      dash: '—', saved: 'محفوظ', noNote: 'لا توجد تفاصيل إضافية.'
    },
    en: {
      signin: 'Sign in', signing: 'Signing in…', wrong: 'Wrong email or password.',
      net: 'Could not connect. Check the network and try again.',
      loading: 'Loading requests…', loadfail: 'Could not load the requests. Try again.',
      count: function (n, total) { return n === total ? ('Requests: ' + total) : ('Showing ' + n + ' of ' + total); },
      empty: 'No matching requests.', none: 'No requests yet.',
      name: 'Name', phone: 'Phone', email: 'Email', matter: 'Matter',
      date: 'Preferred date', slot: 'Time', status: 'Status', note: 'Details',
      wa: 'Message the client on WhatsApp', updated: 'Status updated.', updfail: 'Could not update the status.',
      dash: '—', saved: 'Saved', noNote: 'No extra details.'
    }
  };

  /* ---------- language ---------- */
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function t() { return T[lang()]; }

  function applyLang(code) {
    var isEn = code === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ar';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
      el.innerHTML = isEn ? el.dataset.en : el.dataset.ar;
    });
    document.querySelectorAll('[data-en-ph]').forEach(function (el) {
      if (el.dataset.arPh === undefined) el.dataset.arPh = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', isEn ? el.dataset.enPh : el.dataset.arPh);
    });
    document.querySelectorAll('[data-en-label]').forEach(function (el) {
      if (el.dataset.arLabel === undefined) el.dataset.arLabel = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', isEn ? el.dataset.enLabel : el.dataset.arLabel);
    });
    var lb = document.getElementById('lang-btn');
    if (lb) {
      lb.textContent = isEn ? 'العربية' : 'EN';
      lb.setAttribute('aria-label', isEn ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية');
    }
    document.title = isEn ? 'Office panel | Ihab Medhat Law Office' : 'لوحة الطلبات | مكتب إيهاب مدحت للمحاماة';
    try { localStorage.setItem(LANG_KEY, code); } catch (e) {}
    if (typeof state !== 'undefined' && state && state.rows) render();
  }

  var savedLang = 'ar';
  try { savedLang = localStorage.getItem(LANG_KEY) || 'ar'; } catch (e) {}
  applyLang(savedLang);

  document.getElementById('lang-btn').addEventListener('click', function () {
    applyLang(lang() === 'en' ? 'ar' : 'en');
  });

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function digits(v) { return String(v || '').replace(/\D/g, ''); }
  function fmtDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleString(lang() === 'en' ? 'en-GB' : 'ar-EG', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return iso; }
  }
  function fmtDay(d) {
    if (!d) return '';
    try {
      return new Date(d + 'T00:00:00').toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG', {
        weekday: 'short', day: '2-digit', month: 'short', year: 'numeric'
      });
    } catch (e) { return d; }
  }
  function msg(el, text, ok) {
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('ok', !!ok);
    el.classList.add('show');
  }
  function clearMsg(el) { if (el) { el.textContent = ''; el.classList.remove('show', 'ok'); } }

  var state = { sess: null, rows: null, error: '' };

  /* ---------- session ---------- */
  function saveSess(s) {
    state.sess = s;
    try { localStorage.setItem(SESS_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function dropSess() {
    state.sess = null;
    state.rows = null;
    try { localStorage.removeItem(SESS_KEY); } catch (e) {}
  }
  function readSess() {
    try {
      var raw = localStorage.getItem(SESS_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.access_token) return null;
      return s;
    } catch (e) { return null; }
  }
  function valid(s) { return s && s.expires_at && s.expires_at - 60000 > Date.now(); }

  function authHeaders() {
    return { apikey: SB_KEY, Authorization: 'Bearer ' + (state.sess ? state.sess.access_token : SB_KEY) };
  }

  function signIn(email, password) {
    return fetch(SB_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error_description || j.msg || j.error || 'auth');
        return j;
      });
    }).then(function (j) {
      saveSess({
        access_token: j.access_token,
        refresh_token: j.refresh_token,
        expires_at: Date.now() + (j.expires_in || 3600) * 1000,
        email: (j.user && j.user.email) || email
      });
    });
  }

  function refreshSession() {
    if (!state.sess || !state.sess.refresh_token) return Promise.reject(new Error('no refresh'));
    return fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
      body: JSON.stringify({ refresh_token: state.sess.refresh_token })
    }).then(function (r) {
      if (!r.ok) throw new Error('refresh');
      return r.json();
    }).then(function (j) {
      saveSess({
        access_token: j.access_token,
        refresh_token: j.refresh_token || state.sess.refresh_token,
        expires_at: Date.now() + (j.expires_in || 3600) * 1000,
        email: (j.user && j.user.email) || state.sess.email
      });
    });
  }

  /* ---------- api ---------- */
  function load() {
    return fetch(SB_URL + '/rest/v1/law_bookings?select=*&order=created_at.desc&limit=300', {
      headers: authHeaders()
    }).then(function (r) {
      if (r.status === 401) { dropSess(); showAuth(); throw new Error('auth'); }
      if (!r.ok) throw new Error('load');
      return r.json();
    });
  }

  function updateStatus(row, status) {
    return fetch(SB_URL + '/rest/v1/law_bookings?id=eq.' + encodeURIComponent(row.id), {
      method: 'PATCH',
      headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=representation' }, authHeaders()),
      body: JSON.stringify({ status: status, updated_at: new Date().toISOString() })
    }).then(function (r) {
      if (!r.ok) throw new Error('patch');
      return r.json();
    }).then(function (rows) {
      row.status = (rows && rows[0] && rows[0].status) || status;
      row.updated_at = (rows && rows[0] && rows[0].updated_at) || row.updated_at;
    });
  }

  /* ---------- views ---------- */
  var authView = document.getElementById('auth-view');
  var dashView = document.getElementById('dash-view');
  var signoutBtn = document.getElementById('signout');

  function showAuth() {
    authView.hidden = false;
    dashView.hidden = true;
    signoutBtn.hidden = true;
    state.rows = null;
  }

  function showDash() {
    authView.hidden = true;
    dashView.hidden = false;
    signoutBtn.hidden = false;
  }

  function render() {
    if (!state.rows) return;
    var tt = t();
    var q = (document.getElementById('q').value || '').trim().toLowerCase();
    var f = document.getElementById('status-filter').value;
    var rows = state.rows.filter(function (r) {
      if (f && r.status !== f) return false;
      if (!q) return true;
      var hay = [r.ref, r.name, r.phone, r.email, r.matter].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var list = document.getElementById('list');
    var empty = document.getElementById('empty');
    var count = document.getElementById('count');
    count.textContent = state.rows.length ? tt.count(rows.length, state.rows.length) : '';

    if (!rows.length) {
      list.innerHTML = '';
      empty.hidden = false;
      empty.textContent = state.rows.length ? tt.empty : tt.none;
      return;
    }
    empty.hidden = true;

    list.innerHTML = rows.map(function (r) {
      var st = STATUSES.indexOf(r.status) === -1 ? 'new' : r.status;
      var opts = STATUSES.map(function (s) {
        return '<option value="' + s + '"' + (s === st ? ' selected' : '') + '>' + esc(LABEL[lang()][s]) + '</option>';
      }).join('');
      var ph = digits(r.phone);
      var wa = ph ? '<a class="req__wa" href="https://wa.me/' + esc(ph) + '" target="_blank" rel="noopener">' + esc(tt.wa) + '</a>' : '';
      var mail = r.email ? '<a href="mailto:' + esc(r.email) + '">' + esc(r.email) + '</a>' : esc(tt.dash);
      var tel = ph ? '<a href="tel:+' + esc(ph) + '" dir="ltr">' + esc(r.phone) + '</a>' : esc(tt.dash);
      return '' +
        '<article class="req" data-id="' + esc(r.id) + '">' +
          '<div class="req__head">' +
            '<div class="req__ref" dir="ltr">' + esc(r.ref) + '</div>' +
            '<div class="req__meta">' + esc(fmtDate(r.created_at)) + '</div>' +
          '</div>' +
          '<div class="req__name">' + esc(r.name || tt.dash) + '</div>' +
          '<div class="req__grid">' +
            '<div><b>' + esc(tt.phone) + '</b>' + tel + '</div>' +
            '<div><b>' + esc(tt.email) + '</b>' + mail + '</div>' +
            '<div><b>' + esc(tt.matter) + '</b>' + esc(r.matter || tt.dash) + '</div>' +
            '<div><b>' + esc(tt.date) + '</b>' + esc(fmtDay(r.preferred_date) || tt.dash) + '</div>' +
            '<div><b>' + esc(tt.slot) + '</b>' + esc(r.slot || tt.dash) + '</div>' +
          '</div>' +
          (r.note ? '<div class="req__note">' + esc(r.note) + '</div>' : '') +
          '<div class="req__foot">' +
            '<div class="req__status">' +
              '<span class="badge badge--' + st + '">' + esc(LABEL[lang()][st]) + '</span>' +
              '<select aria-label="' + esc(tt.status) + '">' + opts + '</select>' +
            '</div>' +
            wa +
          '</div>' +
        '</article>';
    }).join('');

    list.querySelectorAll('.req select').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var card = sel.closest('.req');
        var id = card.getAttribute('data-id');
        var row = state.rows.filter(function (x) { return x.id === id; })[0];
        if (!row) return;
        sel.disabled = true;
        updateStatus(row, sel.value).then(function () {
          sel.disabled = false;
          var badge = card.querySelector('.badge');
          badge.className = 'badge badge--' + row.status;
          badge.textContent = LABEL[lang()][row.status];
          msg(document.getElementById('dash-msg'), t().updated, true);
          setTimeout(function () { clearMsg(document.getElementById('dash-msg')); }, 2500);
        }).catch(function () {
          sel.disabled = false;
          sel.value = row.status;
          msg(document.getElementById('dash-msg'), t().updfail);
        });
      });
    });
  }

  /* ---------- wiring ---------- */
  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var email = (f.email.value || '').trim();
    var pass = f.password.value || '';
    var box = document.getElementById('auth-msg');
    var btn = f.querySelector('button[type="submit"]');
    clearMsg(box);
    if (!email || !pass) { msg(box, t().wrong); return; }
    btn.disabled = true;
    btn.textContent = t().signing;
    signIn(email, pass).then(function () {
      f.password.value = '';
      btn.disabled = false;
      btn.textContent = t().signin;
      start();
    }).catch(function (err) {
      btn.disabled = false;
      btn.textContent = t().signin;
      msg(box, /invalid|credentials|grant|auth/i.test(String(err && err.message)) ? t().wrong : t().net);
    });
  });

  document.getElementById('signout').addEventListener('click', function () {
    dropSess();
    showAuth();
  });

  document.getElementById('q').addEventListener('input', render);
  document.getElementById('status-filter').addEventListener('change', render);
  document.getElementById('refresh').addEventListener('click', function () { fetchRows(); });

  function fetchRows() {
    var box = document.getElementById('dash-msg');
    clearMsg(box);
    return load().then(function (rows) {
      state.rows = rows;
      render();
    }).catch(function (err) {
      if (err && err.message === 'auth') { msg(document.getElementById('auth-msg'), t().wrong); return; }
      msg(box, t().loadfail);
    });
  }

  function start() {
    showDash();
    document.getElementById('count').textContent = t().loading;
    fetchRows();
  }

  function boot() {
    var s = readSess();
    if (s && valid(s)) {
      state.sess = s;
      start();
    } else if (s && s.refresh_token) {
      state.sess = s;
      refreshSession().then(start).catch(function () { dropSess(); showAuth(); });
    } else {
      dropSess();
      showAuth();
    }
  }

  boot();
})();
