/* Ihab Medhat Law Office — demo interactions */
(function () {
  'use strict';

  var OFFICE_WA = '201000000000';           // demo number (placeholder)
  var OFFICE_MAIL = 'info@ihabmedhat-law.example';

  /* ---------- language ---------- */
  var STORE_KEY = 'im-law-lang';

  function applyLang(lang) {
    var isEn = lang === 'en';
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
    var titleEn = document.body.getAttribute('data-title-en');
    if (titleEn) {
      if (!document.body.dataset.titleAr) document.body.dataset.titleAr = document.title;
      document.title = isEn ? titleEn : document.body.dataset.titleAr;
    }
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.textContent = isEn ? 'العربية' : 'EN';
      b.setAttribute('aria-label', isEn ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية');
    });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  var saved = 'ar';
  try { saved = localStorage.getItem(STORE_KEY) || 'ar'; } catch (e) {}
  applyLang(saved);

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(document.documentElement.lang === 'en' ? 'ar' : 'en');
    });
  });

  /* ---------- header ---------- */
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

(function () {
  'use strict';

  var OFFICE_WA = '201000000000';           // demo number (placeholder)
  var OFFICE_MAIL = 'info@ihabmedhat-law.example';
  var SB_URL = 'https://ekbnxydtjsjcfepfpgow.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVrYm54eWR0anNqY2ZlcGZwZ293Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1ODU1MjIsImV4cCI6MjExMjE2MTUyMn0.IfsAvWRBYaHqLuoGVpaJa62eHEz1lDFlq_07ckna5h0';

  /* ---------- language ---------- */
  var STORE_KEY = 'im-law-lang';

  function applyLang(lang) {
    var isEn = lang === 'en';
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
    var titleEn = document.body.getAttribute('data-title-en');
    if (titleEn) {
      if (!document.body.dataset.titleAr) document.body.dataset.titleAr = document.title;
      document.title = isEn ? titleEn : document.body.dataset.titleAr;
    }
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.textContent = isEn ? 'العربية' : 'EN';
      b.setAttribute('aria-label', isEn ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية');
    });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  var saved = 'ar';
  try { saved = localStorage.getItem(STORE_KEY) || 'ar'; } catch (e) {}
  applyLang(saved);

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(document.documentElement.lang === 'en' ? 'ar' : 'en');
    });
  });

  /* ---------- header ---------- */
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- faq ---------- */
  document.querySelectorAll('.faq__q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq__item');
      var ans = item.querySelector('.faq__a');
      var open = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq__a').style.maxHeight = '';
        other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- booking form ---------- */
  var form = document.getElementById('booking-form');
  if (form) {
    var dateInput = form.querySelector('#date');
    if (dateInput) {
      var t = new Date();
      var iso = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
      dateInput.min = iso;
    }

    var msg = document.getElementById('form-msg');
    var success = document.getElementById('booking-success');
    var summary = document.getElementById('booking-summary');
    var waLink = document.getElementById('send-wa');
    var mailLink = document.getElementById('send-mail');
    var refEl = document.getElementById('booking-ref');

    function makeRef() {
      var d = new Date();
      var ym = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0');
      var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      var tail = '';
      for (var i = 0; i < 4; i++) tail += abc.charAt(Math.floor(Math.random() * abc.length));
      return 'LM-' + ym + '-' + tail;
    }

    function saveRequest(payload) {
      return fetch(SB_URL + '/rest/v1/law_bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SB_KEY,
          Authorization: 'Bearer ' + SB_KEY,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('save');
        return true;
      }).catch(function () {
        return new Promise(function (res, rej) {
          setTimeout(function () {
            fetch(SB_URL + '/rest/v1/law_bookings', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                apikey: SB_KEY,
                Authorization: 'Bearer ' + SB_KEY,
                Prefer: 'return=minimal'
              },
              body: JSON.stringify(payload)
            }).then(function (r) { if (!r.ok) rej(new Error('save')); else res(true); })
              .catch(rej);
          }, 900);
        });
      });
    }

    function showError(text) {
      if (!msg) return;
      msg.textContent = text;
      msg.classList.add('show');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var isEn = document.documentElement.lang === 'en';
      var d = new FormData(form);
      var name = (d.get('name') || '').toString().trim();
      var phone = (d.get('phone') || '').toString().trim();
      var email = (d.get('email') || '').toString().trim();
      var matter = (d.get('matter') || '').toString().trim();
      var date = (d.get('date') || '').toString().trim();
      var slot = (d.get('slot') || '').toString().trim();
      var note = (d.get('message') || '').toString().trim();
      var consent = d.get('consent');

      if (msg) msg.classList.remove('show');
      if (name.length < 2) return showError(isEn ? 'Please write your full name.' : 'اكتب الاسم بالكامل من فضلك.');
      if (phone.replace(/\D/g, '').length < 8) return showError(isEn ? 'Please write a phone number we can reach you on.' : 'اكتب رقم هاتف صحيح يمكن التواصل عليه.');
      if (!matter) return showError(isEn ? 'Please choose the type of matter.' : 'اختر نوع الملف من فضلك.');
      if (!consent) return showError(isEn ? 'Please confirm you agree to be contacted about this request.' : 'لازم توافق على التواصل بخصوص الطلب.');

      var ref = makeRef();
      var lines = isEn
        ? ['Appointment request — Ihab Medhat Law Office',
           'Request no.: ' + ref,
           'Name: ' + name,
           'Phone: ' + phone,
           'Email: ' + (email || '-'),
           'Matter: ' + matter,
           'Preferred date: ' + (date || '-'),
           'Preferred time: ' + (slot || '-'),
           'Details: ' + (note || '-')]
        : ['طلب حجز استشارة — مكتب إيهاب مدحت للمحاماة',
           'رقم الطلب: ' + ref,
           'الاسم: ' + name,
           'الهاتف: ' + phone,
           'البريد: ' + (email || '-'),
           'نوع الملف: ' + matter,
           'التاريخ المفضل: ' + (date || '-'),
           'الفترة: ' + (slot || '-'),
           'التفاصيل: ' + (note || '-')];

      var body = lines.join('\n');
      if (summary) summary.textContent = body;
      if (waLink) waLink.href = 'https://wa.me/' + OFFICE_WA + '?text=' + encodeURIComponent(body);
      if (mailLink) mailLink.href = 'mailto:' + OFFICE_MAIL + '?subject=' + encodeURIComponent(isEn ? 'Appointment request' : 'طلب حجز استشارة') + '&body=' + encodeURIComponent(body);

      if (refEl) refEl.textContent = isEn ? ('Request no. ' + ref) : ('رقم الطلب ' + ref);
      saveRequest({
        ref: ref,
        name: name,
        phone: phone,
        email: email || null,
        matter: matter,
        preferred_date: date || null,
        slot: slot || null,
        note: note || null,
        lang: isEn ? 'en' : 'ar'
      }).then(function () {
        if (refEl) refEl.textContent = isEn
          ? ('Request no. ' + ref + ' — saved in the office record.')
          : ('رقم الطلب ' + ref + ' — تم حفظه في سجل المكتب.');
      }).catch(function () {
        if (refEl) refEl.textContent = isEn
          ? ('Request no. ' + ref + ' — not saved; send it on WhatsApp or by email.')
          : ('رقم الطلب ' + ref + ' — لم يُحفظ؛ أرسله على واتساب أو بالبريد.');
      });

      form.style.display = 'none';
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (waLink) window.open(waLink.href, '_blank', 'noopener');
      }
    });
  }

  /* ---------- client file lookup ---------- */
  var fileForm = document.getElementById('file-form');
  if (fileForm) {
    fileForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = (new FormData(fileForm).get('filecode') || '').toString().trim();
      if (code.length < 3) { code = '-'; }
      var isEn = document.documentElement.lang === 'en';
      var text = isEn
        ? 'Status request — file number: ' + code
        : 'استفسار عن حالة ملف — رقم الملف: ' + code;
      window.open('https://wa.me/' + OFFICE_WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
