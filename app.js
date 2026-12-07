/* نور غرف العمليات - تصميم وتطوير: محمد طه · جميع الحقوق محفوظة. Copyright (c) 2026 Mohamed Taha. All rights reserved. */
(function () {
  'use strict';
  var TOPIC_ALERT = 'orlight-a-72800b05abe8';
  var TOPIC_CONFIRM = 'orlight-c-0f26e3cb0e90';
  var KEY = 'or-lights.v1';
  var ICON = 'data:image/png;base64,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';
  var REMIND_H = 16, REMIND_M = 45;
  var DEFAULT_ROOMS = ['OR 1', 'OR 2', 'OR 3', 'OR 4', 'OR 5', 'OR 6', 'OR 7', 'OR 8'];
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }

  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s || !s.rooms) {
      s = { rooms: DEFAULT_ROOMS.map(function (n, i) { return { id: 'r' + (i + 1), name: n }; }), next: 9, days: {}, posted: null };
    }
    /* earlier default was 6 rooms: if untouched, grow to 8 */
    if (s.rooms.length === 6 && s.rooms.every(function (r, i) { return r.id === 'r' + (i + 1) && r.name === 'OR ' + (i + 1); })) {
      s.rooms.push({ id: 'r7', name: 'OR 7' }, { id: 'r8', name: 'OR 8' }); s.next = Math.max(s.next || 7, 9);
    }
    return s;
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function cairoNow() {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'long' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, h: +p.hour % 24, m: +p.minute, wd: p.weekday };
  }
  var DAYS = { Saturday: 'السبت', Sunday: 'الأحد', Monday: 'الاثنين', Tuesday: 'الثلاثاء', Wednesday: 'الأربعاء', Thursday: 'الخميس', Friday: 'الجمعة' };
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function day() {
    var d = cairoNow().date;
    if (!S.days[d]) { S.days = (function () { var o = {}; o[d] = { closed: [], skip: false }; return o; })(); }
    return S.days[d];
  }
  function remaining() {
    var dd = day();
    return S.rooms.filter(function (r) { return dd.closed.indexOf(r.id) < 0; });
  }
  function isDone() { var dd = day(); return dd.skip || (S.rooms.length > 0 && remaining().length === 0); }

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'onclick') e.onclick = attrs[k];
      else if (k === 'class') e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (kids == null ? [] : [].concat(kids)).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function toast(t) {
    var el = h('div', { class: 'toast' }, t); document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  /* ---- confirmation to the reminder service ---- */
  var syncMsg = '';
  function wantedState() { return isDone() ? 'closed' : 'open'; }
  function sync() {
    var d = cairoNow().date, want = wantedState();
    var p = S.posted;
    var need = want === 'closed' ? !(p && p.date === d && p.state === 'closed') : (p && p.date === d && p.state === 'closed');
    if (!need) return;
    var body = want + ' ' + d;
    syncMsg = 'بيتسجل…';
    fetch('https://ntfy.sh/' + TOPIC_CONFIRM, { method: 'POST', body: body })
      .then(function (r) {
        if (!r.ok) throw new Error('x');
        S.posted = { date: d, state: want }; save(); syncMsg = want === 'closed' ? 'اتسجل: التذكير وقف النهارده ✓' : 'رجع التذكير يشتغل'; render();
      })
      .catch(function () { syncMsg = 'مفيش نت دلوقتي، هيتسجل أول ما النت يرجع'; render(); });
  }

  /* ---- UI ---- */
  var editing = false;
  function pastTime() { var n = cairoNow(); return n.h > REMIND_H || (n.h === REMIND_H && n.m >= REMIND_M); }

  function statusCard() {
    var n = cairoNow(), dd = day(), rem = remaining();
    var dparts = n.date.split('-');
    var dateTxt = (DAYS[n.wd] || '') + ' ' + ar(+dparts[2]) + ' ' + MONTHS[+dparts[1] - 1];
    var cls, big, sub;
    if (dd.skip) { cls = 'ok'; big = 'مفيش عمليات النهارده ✓'; sub = 'التذكير موقوف لحد بكرة'; }
    else if (isDone()) { cls = 'ok'; big = 'كل الأنوار اتقفلت ✓'; sub = 'التذكير موقوف لحد بكرة'; }
    else if (pastTime()) { cls = 'late'; big = 'فاضل ' + ar(rem.length) + (rem.length === 1 ? ' غرفة' : rem.length === 2 ? ' غرفتين' : rem.length < 11 ? ' غرف' : ' غرفة'); sub = 'عدّى ٤:٤٥ م. قفل النور وأكّد.'; }
    else { cls = 'open'; big = 'فاضل ' + ar(rem.length) + (rem.length === 1 ? ' غرفة' : rem.length === 2 ? ' غرفتين' : rem.length < 11 ? ' غرف' : ' غرفة'); sub = 'التذكير الساعة ٤:٤٥ م'; }
    return h('div', { class: 'status ' + cls }, [
      h('div', { class: 'date' }, dateTxt),
      h('div', { class: 'big' }, big),
      h('div', { class: 'sub' }, sub),
      syncMsg ? h('div', { class: 'sub', style: 'margin-top:6px;font-size:12px' }, syncMsg) : null
    ]);
  }

  function roomsCard() {
    var dd = day();
    var grid = h('div', { class: editing ? '' : 'rooms' });
    S.rooms.forEach(function (r) {
      if (editing) {
        grid.appendChild(h('div', { class: 'edit-row', style: 'margin-top:8px' }, [
          h('button', { class: 'nmb', onclick: function () {
            var v = prompt('اسم الغرفة', r.name); if (v && v.trim()) { r.name = v.trim(); save(); render(); }
          } }, r.name + '  ✎'),
          h('button', { class: 'del', onclick: function () {
            if (!confirm('تمسح ' + r.name + '؟')) return;
            S.rooms = S.rooms.filter(function (x) { return x.id !== r.id; }); save(); sync(); render();
          } }, '🗑')
        ]));
      } else {
        var closed = dd.closed.indexOf(r.id) >= 0;
        grid.appendChild(h('button', { class: 'room' + (closed ? ' closed' : ''), onclick: function () {
          var i = dd.closed.indexOf(r.id);
          if (i >= 0) dd.closed.splice(i, 1); else dd.closed.push(r.id);
          dd.skip = false; save(); render(); sync();
        } }, [h('span', { class: 'ic' }, closed ? '✓' : '💡'), h('span', { class: 'nm' }, r.name)]));
      }
    });
    var kids = [h('h2', null, [h('span', null, 'الغرف'), h('button', { class: 'pill', style: 'border:0;font:inherit;cursor:pointer', onclick: function () { editing = !editing; render(); } }, editing ? 'تم' : 'تعديل')])];
    if (!editing) kids.push(h('div', { class: 'hint', style: 'margin:0 0 8px' }, 'اضغط على الغرفة لما تتأكد إن النور فيها اتقفل.'));
    kids.push(grid);
    if (editing) kids.push(h('button', { class: 'btn light small', onclick: function () {
      var v = prompt('اسم الغرفة الجديدة'); if (v && v.trim()) { S.rooms.push({ id: 'r' + (S.next++), name: v.trim() }); save(); render(); }
    } }, '+ إضافة غرفة'));
    if (!editing) {
      kids.push(h('button', { class: 'btn green', onclick: function () {
        var dd2 = day(); dd2.closed = S.rooms.map(function (r) { return r.id; }); dd2.skip = false; save(); render(); sync(); toast('تمام، كل الغرف اتقفلت ✓');
      } }, 'كل الأنوار اتقفلت ✓'));
      kids.push(h('button', { class: 'btn light small', onclick: function () {
        var dd2 = day(); dd2.skip = !dd2.skip; save(); render(); sync();
      } }, day().skip ? 'رجّع التذكير' : 'مفيش عمليات النهارده'));
    }
    return h('div', { class: 'card' }, kids);
  }

  function ics() {
    var times = ['164500', '170000', '171500', '173000', '174500', '180000'];
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//or-lights//AR', 'CALSCALE:GREGORIAN',
      'BEGIN:VTIMEZONE', 'TZID:Africa/Cairo',
      'BEGIN:STANDARD', 'DTSTART:19701030T000000', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0200', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1TH', 'END:STANDARD',
      'BEGIN:DAYLIGHT', 'DTSTART:19700430T000000', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0300', 'RRULE:FREQ=YEARLY;BYMONTH=4;BYDAY=-1FR', 'END:DAYLIGHT',
      'END:VTIMEZONE'];
    var n = cairoNow().date.replace(/-/g, '');
    times.forEach(function (t, i) {
      var end = t.slice(0, 2) + (t.slice(2, 4) === '00' ? '10' : String(+t.slice(2, 4) + 10)) + '00';
      L.push('BEGIN:VEVENT', 'UID:or-lights-' + i + '@mohamedtaha21292', 'DTSTAMP:' + n + 'T000000Z',
        'DTSTART;TZID=Africa/Cairo:' + n + 'T' + t, 'DTEND;TZID=Africa/Cairo:' + n + 'T' + end,
        'RRULE:FREQ=DAILY', 'SUMMARY:💡 اتأكد إن أنوار غرف العمليات اتقفلت',
        'DESCRIPTION:افتح تطبيق نور العمليات واضغط كل الأنوار اتقفلت',
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:نور غرف العمليات', 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.join('\r\n');
  }
  function downloadIcs() {
    var b = new Blob([ics()], { type: 'text/calendar' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = 'or-lights-reminder.ics';
    document.body.appendChild(a); a.click(); a.remove();
  }
  function testPush() {
    fetch('https://ntfy.sh/' + TOPIC_ALERT, { method: 'POST', body: 'تجربة: لو وصلك التنبيه ده يبقى كله شغال 👍' })
      .then(function (r) { toast(r.ok ? 'اتبعت تنبيه تجريبي، استنى ثواني' : 'مبعتش'); })
      .catch(function () { toast('مفيش نت'); });
  }

  function remindCard() {
    var link = 'ntfy://ntfy.sh/' + TOPIC_ALERT;
    return h('div', { class: 'card' }, [
      h('h2', null, [h('span', null, 'التذكير على الموبايل'), h('span', { class: 'pill' }, 'مجاني')]),
      h('div', { class: 'hint', style: 'margin:0' }, 'كل يوم ٤:٤٥ م بيجيلك تنبيه، وبيكرر كل ١٠ إلى ٢٠ دقيقة لحد ما تأكد (آخر تنبيه ٩ م). زرار «اتقفلت كلها» جوه التنبيه نفسه بيوقفه.'),
      h('div', { class: 'step' }, [h('div', { class: 'n' }, '١'), h('div', { class: 'tx' }, [
        h('b', null, 'نزّل تطبيق ntfy مرة واحدة'), ' (مجاني من Play Store، مفيش حساب ولا بطاقة).',
        h('a', { class: 'btn light small', href: 'https://play.google.com/store/apps/details?id=io.heckel.ntfy', target: '_blank', rel: 'noopener' }, 'فتح Play Store')])]),
      h('div', { class: 'step' }, [h('div', { class: 'n' }, '٢'), h('div', { class: 'tx' }, [
        h('b', null, 'اربط التنبيه'), ': اضغط الزرار وفي ntfy اضغط Subscribe.',
        h('a', { class: 'btn small', href: link }, 'ربط التنبيه بالتطبيق'),
        h('span', { class: 'hint' }, 'لو الزرار مفتحش ntfy: افتح التطبيق، علامة +، واكتب اسم الموضوع ده:'),
        h('span', { class: 'mono' }, TOPIC_ALERT)])]),
      h('div', { class: 'step' }, [h('div', { class: 'n' }, '٣'), h('div', { class: 'tx' }, [
        h('b', null, 'جرّب'), ': لازم يظهرلك تنبيه على الموبايل.',
        h('button', { class: 'btn light small', onclick: testPush }, 'ابعت تنبيه تجريبي')])]),
      h('div', { class: 'step' }, [h('div', { class: 'n' }, '٤'), h('div', { class: 'tx' }, [
        h('b', null, 'احتياطي من التقويم'), ': منبّهات بتشتغل حتى لو النت واقع (٤:٤٥ ثم كل ربع ساعة لحد ٦:٠٠). مش بتقف لما تأكد.',
        h('button', { class: 'btn light small', onclick: function () { downloadIcs(); toast('افتح الملف اللي نزل بالتقويم'); } }, 'تنزيل تذكير التقويم')])]),
      h('div', { class: 'hint' }, 'مهم على Samsung: Settings ← Apps ← ntfy ← Battery ← Unrestricted، عشان التنبيه ميتأخرش.')
    ]);
  }

  function render() {
    var root = document.getElementById('root'); root.textContent = '';
    root.appendChild(h('div', { class: 'app' }, [
      h('div', { class: 'banner' }, [h('img', { src: ICON, alt: '' }), h('div', null, [h('h1', null, 'نور غرف العمليات'), h('p', null, 'تأكيد قفل الأنوار آخر اليوم')])]),
      statusCard(), roomsCard(), remindCard(),
      h('div', { class: 'foot' }, 'تصميم وتطوير: محمد طه · جميع الحقوق محفوظة')
    ]));
  }

  /* nudge while the app is open and rooms are still open */
  setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    if (pastTime() && !isDone() && navigator.vibrate) navigator.vibrate([300, 150, 300]);
  }, 60000);
  setInterval(function () { if (document.visibilityState === 'visible' && !editing) render(); }, 30000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { render(); sync(); } });
  window.addEventListener('online', sync);
  render(); sync();
})();
