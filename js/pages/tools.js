/* Tools：匯率、天氣、記帳、行前清單、重要預約（🔒）、緊急聯絡、泰語小抄、資料備份 */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has, bi = U.bi;
  // [id, 英文名, 中文說明, icon, 顏色, 中文名, 英文說明]
  var LIST = [
    ['fx', 'Currency', '泰銖 ↔ 台幣換算', 'baht', '', '匯率換算', 'Baht ↔ NT$'],
    ['tdac', 'Arrival Card', '泰國電子入境卡 TDAC', 'note', 'yellow', '電子入境卡', 'Thailand Digital Arrival Card'],
    ['weather', 'Weather', '每日天氣預報', 'sun', 'yellow', '天氣', 'Daily forecast'],
    ['budget', 'Expenses', '旅途記帳', 'wallet', 'lav', '記帳', 'Track spending'],
    ['packing', 'Packing List', '要帶的東西', 'suitcase', '', '行前清單', 'What to bring'],
    ['bookings', 'My Bookings', '電子機票・票券・MyPass・保險', 'lock', 'lav', '重要預約', 'E-ticket · Ticket · MyPass · Insurance'],
    ['emergency', 'Emergency', '緊急電話・聯絡方式', 'sos', '', '緊急聯絡', 'Emergency numbers & contacts'],
    ['phrases', 'Thai Phrases', '常用泰語', 'chat', '', '泰語小抄', 'Handy Thai'],
    ['backup', 'Backup', '資料備份・換手機', 'backup', 'lav', '資料備份', 'Back up · Move to a new phone']
  ];

  // 標題用 LIST 的中／英文名；sub 可寫「English 中文」或留空（用 LIST 的說明）
  function head(title, sub) {
    var t = LIST.filter(function (x) { return x[1] === title; })[0];
    var h = title;   // 英文標題是裝飾，中文版也保留
    var d = has(sub) ? U.t(String(sub).replace(/<br>/g, ' ')) : (t ? U.L(t[2], t[6]) : '');
    return '<header class="page-head"><a class="tool-back" href="#/tools">' + ic('left', 16) + U.t('Tools 工具') + '</a><h1>' + esc(h) + '</h1>' + (d && d !== h ? '<span class="sub">' + esc(d) + '</span>' : '') + '</header>';
  }

  function hub() {
    return '<header class="page-head"><span class="tag">' + U.td('TRAVEL KIT · 旅行工具') + '</span><h1>Travel Tools</h1></header>' +
      '<div class="section">' + fxCard(true) + '</div>' +
      '<div class="section tool-grid">' + LIST.filter(function (t) { return t[0] !== 'fx'; }).map(function (t) {
        return '<a class="tool-card" href="#/tools/' + t[0] + '"><span class="ic-round ' + t[4] + '">' + ic(t[3], 19) + '</span><b>' + esc(U.L(t[5], t[1])) + '</b><span>' + esc(U.L(t[2], t[6])) + '</span></a>';
      }).join('') + '</div>';
  }

  /* ---------- 匯率 ---------- */
  function fxCard(compact) {
    var f = App.fx(), dir = S.get('fx.dir', 'thb'), amt = S.get('fx.amt', '100'), n = parseFloat(amt) || 0;
    var out = dir === 'thb' ? n * f.rate : n / f.rate;
    var src = f.source === 'auto' ? U.t('Live rate 即時匯率') + ' · ' + App.fmtTime(f.updatedAt) : (f.source === 'manual' ? U.t('Set by hand 手動設定') : U.t('Reference rate 參考匯率（2026/11）'));
    return '<article class="card card-pad form" style="gap:10px">' +
      '<div class="section-title" style="margin:0"><h2><span class="en-t">Currency</span> <span class="zh-sub">匯率換算</span></h2><button class="btn btn-sm" data-swap>' + ic('swap', 14) + U.t('Swap 對調') + '</button></div>' +
      '<label class="field"><span>' + (dir === 'thb' ? U.L('泰銖 THB ฿', 'Thai baht THB ฿') : U.L('台幣 TWD NT$', 'NT dollar TWD NT$')) + '</span><input class="big-input" id="fx-amt" type="number" inputmode="decimal" step="any" value="' + esc(amt) + '"></label>' +
      '<div class="quick-amt">' + [100, 500, 1000, 5000].map(function (v) { return '<button data-amt="' + v + '">' + v.toLocaleString() + '</button>'; }).join('') + '</div>' +
      '<div class="fx-result"><span class="small">' + '≈ ' + (dir === 'thb' ? U.L('台幣 TWD', 'NT dollar TWD') : U.L('泰銖 THB', 'Thai baht THB')) + '</span><b id="fx-out">' + Math.round(out).toLocaleString() + '</b></div>' +
      '<div class="tiny muted">1 THB ≈ ' + f.rate + ' TWD · ' + src + '</div>' +
      (compact ? '' : '<div class="btn-row"><button class="btn" data-fxrefresh>' + ic('refresh', 15) + U.t('Update 更新匯率') + '</button><button class="btn" data-fxmanual>' + ic('edit', 15) + U.t('Enter rate 手動輸入') + '</button></div>') +
      (compact ? '<a class="small" href="#/tools/fx">' + U.t('Update or enter rate 更新匯率・手動輸入') + ' ›</a>' : '') +
    '</article>';
  }


  /* ---------- 泰國電子入境卡 TDAC ---------- */
  function tdac() {
    var D = T.tdac;
    return head('Arrival Card', 'Thailand Digital Arrival Card 泰國電子入境卡 TDAC') +
      '<div class="section"><article class="card-dark tdac-hero"><span class="label">' + U.td('WHEN · 什麼時候填') + '</span>' +
        '<div class="tdac-when">' + bi(D.when.zh, D.when.en) + '</div>' +
        '<a class="btn btn-yellow btn-block" href="' + esc(D.url) + '" target="_blank" rel="noopener">' + ic('globe', 16) + U.t('Fill in the TDAC 前往填寫電子入境卡') + '</a>' +
        '<span class="tiny" style="opacity:.8;word-break:break-all">tdac.immigration.go.th</span></article></div>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">Have These Ready</span> <span class="zh-sub">填寫準備資料</span></h2></div>' +
        '<article class="card card-pad">' + D.prepare.map(function (x, i) {
          return '<div class="list-row"><span class="num">' + (i + 1) + '</span>' + bi(x.zh, x.en) + '</div>'; }).join('') + '</article></section>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">Copy for the Form</span> <span class="zh-sub">填表會用到</span></h2></div>' +
        '<article class="card card-pad"><dl class="kv">' + D.copy.map(function (c) {
          var p = c.label.split(' '), zh = p.pop();
          return '<dt>' + esc(U.isEn() ? p.join(' ') : zh) + '</dt><dd><span class="copy-val">' + esc(c.value) + '</span></dd>'; }).join('') + '</dl>' +
        '<div class="tiny muted" style="margin-top:8px">' + bi('護照號碼等個人資料請看自己的護照，不寫在這個公開網站上。', 'Use your own passport for personal details — they are not written on this public website.') + '</div></article></section>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">At Immigration</span> <span class="zh-sub">通關提醒</span></h2></div>' +
        '<article class="card card-pad tdac-tips">' + D.tips.map(function (x) {
          return '<div class="list-row"><span class="dot">●</span>' + bi(x.zh, x.en) + '</div>'; }).join('') + '</article></section>' +
      '<div class="section"><a class="btn btn-soft btn-block" href="#/tools/bookings">' + ic('lock', 16) + U.t('Save the QR code in My Bookings 把 QR Code 存到 My Bookings') + '</a></div>';
  }

  /* ---------- 天氣 ---------- */
  function weatherView() {
    var at = S.get('weather.fetchedAt', '');
    return head('Weather', U.t('Daily weather in Bangkok 每日天氣 · 曼谷')) + '<div class="section"><article class="card card-pad">' + T.days.map(function (d) {
      var w = App.weather(d);
      return '<div class="wx-row">' + ic(w.icon || 'sun', 24) + '<div style="flex:1"><b style="color:var(--purple)">Day ' + d.day + ' · ' + U.md(d.date) + ' ' + esc(U.L(d.weekday, d.wd)) + '</b><div class="tiny muted">' + esc(U.L(d.zh, d.en)) + '</div></div>' +
        '<div style="text-align:right"><b>' + esc(w.temp) + '</b><div class="tiny muted">' + esc(U.L(w.status, w.statusEn)) + (has(w.rain) ? '<br>' + U.t('Rain 降雨') + ' ' + esc(w.rain) : '') + '</div></div></div>';
    }).join('') + '</article><div class="tiny" style="margin:8px 2px 12px">' + bi('預報只有未來 16 天，還沒到的日子先顯示 12 月平均。' + (at ? '上次更新 ' + App.fmtTime(at) : ''), 'Forecasts cover the next 16 days only; other days show the December average.' + (at ? ' Last updated ' + App.fmtTime(at) : '')) + '</div>' +
      '<button class="btn btn-block" data-wxrefresh>' + ic('refresh', 16) + U.t('Update weather 更新天氣') + '</button></div>';
  }

  /* ---------- 記帳 ---------- */
  function budget() {
    var recs = S.get('budget', []), f = App.fx(), total = 0;
    recs.forEach(function (r) { total += r.currency === 'TWD' ? Number(r.amount) || 0 : (Number(r.amount) || 0) * f.rate; });
    return head('Expenses', 'Baht is converted to NT$ automatically<br>旅途記帳（泰銖會自動換算台幣）') +
      '<div class="section"><div class="stat-row"><div class="stat"><b>' + recs.length + '</b><span>' + U.t('Items 筆') + '</span></div><div class="stat" style="grid-column:span 2"><b>' + U.money(total, 'TWD') + '</b><span>' + U.t('Total (approx.) 合計（約）') + '</span></div></div></div>' +
      '<div class="section"><button class="btn btn-primary btn-block" data-addrec>' + ic('plus', 16) + U.t('Add expense 新增一筆') + '</button></div>' +
      '<div class="section"><article class="card card-pad">' + (recs.length ? recs.slice().reverse().map(function (r) {
        return '<button class="budget-row" data-rec="' + r.id + '"><span><b style="color:var(--purple)">' + esc(r.title) + '</b><br><span class="tiny muted">' + esc(r.date || '') + (r.who ? ' · ' + esc(r.who) : '') + '</span></span>' +
          '<span style="text-align:right"><b>' + U.money(r.amount, r.currency) + '</b>' + (r.currency === 'THB' ? '<br><span class="tiny muted">≈ ' + U.money(r.amount * f.rate, 'TWD') + '</span>' : '') + '</span></button>';
      }).join('') : '<div class="empty" style="border:0">' + U.t('No expenses yet 還沒有記錄') + '</div>') + '</article></div>';
  }
  function recForm(r) {
    var isNew = !r; r = r || { id: S.uid('rec'), title: '', amount: '', currency: 'THB', date: U.todayISO(), who: '', note: '' };
    U.form({ title: isNew ? U.t('Add expense 新增花費') : U.t('Edit expense 編輯花費'),
      fields: [
        { name: 'title', label: U.t('Item 項目'), value: r.title, required: true, placeholder: U.t('e.g. Thai massage 泰式按摩') },
        { name: 'amount', label: U.t('Amount 金額'), type: 'number', value: r.amount, required: true },
        { name: 'currency', label: U.t('Currency 幣別'), type: 'select', value: r.currency, options: [['THB', U.t('Thai baht THB 泰銖 THB')], ['TWD', U.t('NT dollar TWD 台幣 TWD')]] },
        { name: 'date', label: U.t('Date 日期'), type: 'date', value: r.date },
        { name: 'who', label: U.t('Paid by 誰付的'), value: r.who },
        { name: 'note', label: U.t('Note 備註'), type: 'textarea', value: r.note, rows: 2 }
      ],
      onSave: function (o) {
        var rec = Object.assign({}, r, o);
        S.update('budget', [], function (l) { var i = l.findIndex(function (x) { return x.id === rec.id; }); if (i >= 0) l[i] = rec; else l.push(rec); });
        U.toast(U.t('Saved 已儲存')); App.rerender();
      },
      onDelete: isNew ? null : function () { S.update('budget', [], function (l) { return l.filter(function (x) { return x.id !== r.id; }); }); U.toast(U.t('Deleted 已刪除')); App.rerender(); }
    });
  }

  /* ---------- 行前清單 ---------- */
  function packing() {
    var done = S.get('packing', {}), custom = S.get('packing.custom', []), all = T.packing.concat(custom);
    var n = all.filter(function (x) { return done[x.id]; }).length;
    return head('Packing List', '') +
      '<div class="section"><div class="section-title" style="margin-bottom:6px"><span class="small">' + n + ' / ' + all.length + ' ' + U.t('packed 已準備') + '</span></div><div class="progress"><i style="width:' + (all.length ? n / all.length * 100 : 0) + '%"></i></div></div>' +
      '<div class="section"><article class="card card-pad" style="padding-top:4px;padding-bottom:4px">' + all.map(function (x) {
        var on = !!done[x.id], mine = x.id.indexOf('c-') === 0;
        return '<div style="display:flex;align-items:center;gap:4px"><button class="check-item" data-pack="' + x.id + '" aria-pressed="' + on + '"><span class="check-box">' + ic('check', 14) + '</span>' +
          '<span><span class="txt">' + esc(U.L(x.t, x.en)) + '</span>' + ((has(x.note) || has(x.noteEn)) ? '<span class="tiny" style="display:block">' + bi(x.note, x.noteEn) + '</span>' : '') + '</span></button>' +
          (x.link ? '<a class="icon-btn" href="' + esc(x.link) + '" aria-label="' + U.t('How to 怎麼做：') + esc(x.t) + '">' + ic('right', 16) + '</a>' : '') +
          (mine ? '<button class="icon-btn" data-unpack="' + x.id + '" aria-label="' + U.t('Delete 刪除：') + esc(x.t) + '">' + ic('trash', 16) + '</button>' : '') + '</div>';
      }).join('') + '</article></div>' +
      '<div class="section"><button class="btn btn-block" data-addpack>' + ic('plus', 16) + U.t('Add item 新增項目') + '</button></div>';
  }

  /* ---------- 重要預約（🔒 只存在這支手機） ---------- */
  function bookings() {
    var PP = S.get('privPhotos', {});
    return head('My Bookings', 'Saved only on this phone, never uploaded<br>只存在這支手機，不會上傳到網路') +
      '<div class="section"><article class="card card-pad" style="padding-top:2px;padding-bottom:2px">' + T.privateFields.map(function (f) {
        var v = App.priv(f.key), ids = PP[f.key] || [];
        return '<div class="lock-item"><button class="lock-row" data-priv="' + esc(f.key) + '"><span style="display:flex;gap:10px;align-items:flex-start;min-width:0"><span style="color:var(--pink);margin-top:2px">' + ic('lock', 15) + '</span>' +
          '<span style="min-width:0"><b style="color:var(--purple);font-size:14px">' + esc(U.t(f.label)) + '</b>' + (v ? '<br><span class="v">' + esc(v) + '</span>' : '') + '</span></span>' +
          '<span class="fill">' + (v ? U.t('Edit 編輯') : (f.photo ? U.t('Type 輸入文字') : U.t('Tap to fill 點一下填入'))) + '</span></button>' +
          (f.photo ? '<div class="priv-photos">' + ids.map(function (id, i) {
              return '<button class="priv-thumb" data-pphoto="' + esc(f.key) + '" data-pidx="' + i + '" aria-label="' + U.t('View 放大') + ' ' + esc(U.t(f.label)) + ' ' + (i + 1) + '"><img data-photo="' + esc(id) + '" alt=""></button>'; }).join('') +
            '<label class="priv-add">' + ic('camera', 18) + '<span>' + (ids.length ? U.t('Add another 再加一張') : U.t('Upload photo 上傳照片')) + '</span><input type="file" accept="image/*" multiple class="sr-only" data-pupload="' + esc(f.key) + '"></label></div>' : '') +
        '</div>';
      }).join('') + '</article>' +
      '<div class="tiny" style="margin:8px 2px 0">' + bi('這個網站是公開的，所以這些資料不寫在網站裡，只存在你這支手機的瀏覽器。iPhone 的 Safari 和「加入主畫面」的圖示是分開存的，請從主畫面圖示打開再填。換手機用 Tools › Backup。', 'This website is public, so these details are not written on the site — they stay only in this phone’s browser. On iPhone, Safari and the home-screen icon save separately, so open the app from the home-screen icon before filling these in. Changing phones? Use Tools › Backup.') + '</div></div>';
  }

  /* 🔒 票券、MyPass 照片：放大看、刪除（Convention 頁的「我的票券」也會用到） */
  function showPrivPhotos(key, start) {
    var ids = S.get('privPhotos', {})[key] || []; if (!ids.length) return;
    var f = T.privateFields.filter(function (x) { return x.key === key; })[0] || { label: '' };
    var root = U.openSheet(f.label, ids.map(function (id, i) {
      return '<figure style="margin:0 0 14px" id="pp-' + i + '"><div class="lightbox"><img data-photo="' + esc(id) + '" alt="' + esc(f.label) + ' ' + (i + 1) + '"></div>' +
        '<div class="btn-row" style="margin-top:8px"><button class="btn btn-sm btn-danger" data-pdel="' + i + '">' + ic('trash', 14) + U.t('Delete this photo 刪除這張') + '</button></div></figure>';
    }).join(''), { wide: true });
    root.querySelectorAll('img[data-photo]').forEach(function (img) { S.getPhotoUrl(img.getAttribute('data-photo')).then(function (u) { if (u) img.src = u; }); });
    var tgt = root.querySelector('#pp-' + (start || 0)); if (tgt && start) setTimeout(function () { tgt.scrollIntoView(); }, 50);
    root.querySelectorAll('[data-pdel]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!confirm(U.t('Delete this photo? 確定要刪除這張照片嗎？'))) return;
        var id = ids[Number(b.dataset.pdel)];
        S.deletePhoto(id).then(function () {
          S.update('privPhotos', {}, function (p) { p[key] = (p[key] || []).filter(function (x) { return x !== id; }); if (!p[key].length) delete p[key]; });
          U.closeSheet(); U.toast(U.t('Deleted 已刪除')); App.rerender();
        });
      });
    });
  }
  /* 一鍵打開 MyPass（上車前給領隊掃）：有截圖就直接放大；只有文字就顯示代碼；都沒有就帶去 My Bookings 上傳 */
  function openPass() {
    if ((S.get('privPhotos', {}).mypass || []).length) return showPrivPhotos('mypass', 0);
    var code = App.priv('mypass');
    if (code) return U.openSheet('MyPass', '<div class="pass-code">' + esc(code).replace(/\n/g, '<br>') + '</div>', { wide: true });
    U.toast(U.t('Upload your MyPass first 請先上傳 MyPass 截圖'));
    location.hash = '#/tools/bookings';
  }
  window.PrivPhotos = { show: showPrivPhotos, openPass: openPass, has: function (key) { return !!(S.get('privPhotos', {})[key] || []).length; } };
  function uploadPriv(key, files) {
    files = Array.prototype.slice.call(files || []); if (!files.length) return;
    U.toast(U.t('Processing photo… 照片處理中…'));
    files.reduce(function (p, file) {
      return p.then(function () {
        return S.compressImage(file, 2000).then(function (blob) {   // 票券要看得清楚 QR Code，長邊保留 2000px
          var id = S.uid('pp');
          return S.putPhoto(id, blob).then(function () { S.update('privPhotos', {}, function (x) { (x[key] = x[key] || []).push(id); }); });
        });
      });
    }, Promise.resolve()).then(function () { U.toast(U.t('Saved on this phone 已儲存在這支手機')); App.rerender(); })
      .catch(function (e) { U.toast(U.t('Photo not saved 照片儲存失敗：') + e.message); App.rerender(); });
  }

  function privForm(key) {
    var f = T.privateFields.filter(function (x) { return x.key === key; })[0]; if (!f) return;
    U.form({ title: f.label, submitLabel: U.t('Save on this phone 儲存在這支手機'),
      fields: [{ name: 'v', label: f.label, type: f.type, value: App.priv(key), help: f.help || '' }],
      onSave: function (o) { App.setPriv(key, o.v); U.toast(o.v ? U.t('Saved 已儲存') : U.t('Cleared 已清除')); App.rerender(); } });
  }

  /* ---------- 緊急聯絡 ---------- */
  function emergency() {
    var H = T.hotel, dm = T.contacts.dmCallCenter;
    return head('Emergency', '') +
      '<div class="section call-grid">' +
        '<a class="call" href="tel:1155"><b>1155</b><span>' + U.t('Tourist Police 觀光警察（有英文）') + '</span></a>' +
        '<a class="call" href="tel:1669"><b>1669</b><span>' + U.t('Ambulance 救護車') + '</span></a>' +
        '<a class="call" href="tel:191"><b>191</b><span>' + U.t('Police 警察') + '</span></a>' +
        '<a class="call" href="tel:199"><b>199</b><span>' + U.t('Fire 消防') + '</span></a>' +
        '<a class="call" href="tel:' + esc(H.phone.replace(/\s/g, '')) + '"><b style="font-size:15px">' + esc(H.phone) + '</b><span>' + U.t('Mövenpick Hotel 飯店') + '</span></a>' +
        (dm ? '<a class="call" href="tel:' + esc(dm.replace(/\s/g, '')) + '"><b style="font-size:15px">' + esc(dm) + '</b><span>' + U.t('Convention Call Center 大會客服中心') + '</span></a>'
            : '<div class="call tbd-box"><b style="font-size:15px">' + U.t('TBA 待公布') + '</b><span>' + U.t('Convention Call Center 大會客服中心') + '</span></div>') +
      '</div>' +
      (dm ? '<div class="section"><article class="card card-pad small">' + bi(T.contacts.dmCallCenterHours.zh + '。有問題直接打電話，不用寄 email 等回覆；志工會幫你回答問題、聯絡需要的協助。歡迎包裡也有這支號碼。',
        T.contacts.dmCallCenterHours.en + '. Just call — no need to email and wait. A volunteer will answer your questions and connect you with help. The number is also in your Welcome Package.') + '</article></div>' : '') +
      '<div class="section"><a class="btn btn-primary btn-block" href="mailto:' + esc(T.contacts.reception) + '">' + ic('mail', 16) + U.t('Reception 接待委員會') + ' ' + esc(T.contacts.reception) + '</a></div>' +
      '<div class="section"><article class="card card-pad small"><span class="bi">' + (U.isEn() ? '<span class="bi-en" lang="en">Fill in your insurance and DPA card details in <a href="#/tools/bookings">My Bookings</a> first. Even on a green light, make sure cars have stopped before you cross.</span>' : '<span class="bi-zh">保險資料、DPA 卡請先在 <a href="#/tools/bookings">My Bookings</a> 填好。過馬路即使綠燈也要先確認車輛停下來。</span>') + '</span></article></div>';
  }

  /* ---------- 泰語小抄 ---------- */
  function phrases() {
    return head('Thai Phrases', 'Women end with kha, men with khrap<br>泰語小抄（女生句尾說 kha、男生說 khrap）') +
      '<div class="section"><article class="card card-pad" style="padding-top:2px;padding-bottom:2px">' + T.phrases.map(function (p) {
        return '<div class="phrase"><div class="phrase-text"><div class="th" lang="th">' + esc(p.th) + '</div><div class="rom">' + esc(p.rom) + '</div><div class="small">' + bi(p.zh, p.en) + '</div></div>' + sayBtns(p.th) + '</div>';
      }).join('') + '</article></div>' +
      '<p class="tiny muted" style="text-align:center;margin:4px 16px 0">' + esc(U.L('按 🔊 播放泰語發音（用手機內建的語音）', 'Tap 🔊 to hear it in Thai (uses your phone’s built-in voice)')) + '</p>';
  }

  // 「สวัสดีค่ะ / ครับ」拆成女生版、男生版兩個按鈕；其他句子一個按鈕
  function sayBtns(th) {
    var parts = String(th).split(' / ');
    if (parts.length === 2 && /ค่ะ$/.test(parts[0])) {
      var female = parts[0], male = parts[0].replace(/ค่ะ$/, 'ครับ');
      return '<div class="say-group">' +
        '<button type="button" class="say-btn say-pill" data-say="' + esc(female) + '" aria-label="' + esc(U.t('Play (women, kha) 播放（女生 kha）')) + '">' + ic('speaker', 16) + 'kha</button>' +
        '<button type="button" class="say-btn say-pill" data-say="' + esc(male) + '" aria-label="' + esc(U.t('Play (men, khrap) 播放（男生 khrap）')) + '">' + ic('speaker', 16) + 'khrap</button></div>';
    }
    return '<div class="say-group"><button type="button" class="say-btn" data-say="' + esc(th) + '" aria-label="' + esc(U.t('Play 播放')) + '">' + ic('speaker', 18) + '</button></div>';
  }

  // 用手機內建的語音朗讀泰文（Web Speech API）
  var synth = window.speechSynthesis;
  function thaiVoice() {
    if (!synth) return null;
    var v = synth.getVoices();
    return v.filter(function (x) { return /^th(-|_|$)/i.test(x.lang); })[0] || null;
  }
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', thaiVoice);
  function say(text, btn) {
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
      U.toast(U.t('This browser can’t play audio — open in Safari or Chrome 這個瀏覽器不支援朗讀，請改用 Safari 或 Chrome 開啟'));
      return;
    }
    var voices = synth.getVoices(), v = thaiVoice();
    if (voices.length && !v) U.toast(U.t('No Thai voice on this phone — trying anyway 手機沒有泰語語音，仍嘗試播放'));
    synth.cancel();
    document.querySelectorAll('.say-btn.playing').forEach(function (x) { x.classList.remove('playing'); });
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'th-TH'; if (v) u.voice = v;
    u.rate = 0.8;   // 稍慢，比較好跟著唸
    btn.classList.add('playing');
    u.onend = u.onerror = function () { btn.classList.remove('playing'); };
    synth.speak(u);
  }

  /* ---------- 資料備份 ---------- */
  function backup() {
    return head('Backup', '') +
      '<div class="section stack"><article class="card card-pad small">' + bi('打勾、記帳、日記、照片、🔒 資料都只存在這支手機，兩支手機不會自動同步。想給家人一份，或換手機時：先「匯出備份」，把檔案傳過去，再在另一支手機「匯入備份」。', 'Check marks, expenses, journals, photos and 🔒 details are saved only on this phone; phones do not sync. To give family a copy or change phones: tap “Export backup”, send the file, then “Import backup” on the other phone.') + '</article>' +
      '<button class="btn btn-primary btn-block" data-export="1">' + ic('backup', 16) + U.t('Export backup (with photos) 匯出備份（含照片）') + '</button>' +
      '<button class="btn btn-block" data-export="0">' + ic('backup', 16) + U.t('Export without photos (smaller) 匯出備份（不含照片）') + '</button>' +
      '<label class="btn btn-block" style="cursor:pointer">' + ic('up', 16) + U.t('Import backup 匯入備份') + '<input type="file" accept="application/json,.json" class="sr-only" data-import></label></div>';
  }

  var VIEWS = { fx: function () { return head('Currency', U.t('Thai baht ↔ Taiwan dollar 泰銖 ↔ 台幣')) + '<div class="section">' + fxCard(false) + '</div>'; },
    tdac: tdac, weather: weatherView, budget: budget, packing: packing, bookings: bookings, emergency: emergency, phrases: phrases, backup: backup };

  App.register('tools', {
    render: function (p) { return (VIEWS[p[0]] || hub)(); },
    bind: function (root) {
      var amt = root.querySelector('#fx-amt');
      if (amt) amt.addEventListener('input', function () {
        S.set('fx.amt', amt.value);
        var f = App.fx(), n = parseFloat(amt.value) || 0, dir = S.get('fx.dir', 'thb');
        root.querySelector('#fx-out').textContent = Math.round(dir === 'thb' ? n * f.rate : n / f.rate).toLocaleString();
      });
      root.querySelectorAll('img[data-photo]').forEach(function (img) { S.getPhotoUrl(img.getAttribute('data-photo')).then(function (u) { if (u) img.src = u; }).catch(function () {}); });
      root.querySelectorAll('input[data-pupload]').forEach(function (inp) {
        inp.addEventListener('change', function () { uploadPriv(inp.dataset.pupload, inp.files); inp.value = ''; });
      });
      var imp = root.querySelector('[data-import]');
      if (imp) imp.addEventListener('change', function () {
        var file = imp.files[0]; if (!file) return;
        file.text().then(function (t) { return S.importAll(JSON.parse(t)); })
          .then(function () { U.toast(U.t('Import done 匯入完成')); App.rerender(); })
          .catch(function (e) { U.toast(U.t('Import failed 匯入失敗：') + e.message); });
        imp.value = '';
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var d = b.dataset;
        if (d.say) { say(d.say, b); return; }
        if (b.hasAttribute('data-swap')) { S.set('fx.dir', S.get('fx.dir', 'thb') === 'thb' ? 'twd' : 'thb'); App.rerender(); }
        else if (d.amt) { S.set('fx.amt', d.amt); App.rerender(); }
        else if (b.hasAttribute('data-fxrefresh')) {
          U.toast(U.t('Updating… 更新中…'));
          App.fetchRate().then(function () { U.toast(U.t('Rate updated 匯率已更新')); App.rerender(); }).catch(function (er) { U.toast(er.message || U.t('Can’t update now 目前無法更新')); });
        }
        else if (b.hasAttribute('data-fxmanual')) {
          U.form({ title: 'Enter rate 手動輸入匯率', fields: [{ name: 'rate', label: U.L('1 泰銖 = ? 台幣', '1 THB = ? TWD'), type: 'number', value: App.fx().rate, required: true, help: 'e.g. the money changer’s rate. Tap “Update” later to go back to the live rate. 例如換匯所的牌價。之後按「更新匯率」會換回即時匯率。' }],
            onSave: function (o) { if (!(o.rate > 0)) { U.toast(U.t('Enter a number above 0 請輸入大於 0 的數字')); return false; } S.set('fx', { rate: o.rate, updatedAt: new Date().toISOString(), source: 'manual' }); U.toast(U.t('Saved 已儲存')); App.rerender(); } });
        }
        else if (b.hasAttribute('data-wxrefresh')) {
          U.toast(U.t('Updating… 更新中…'));
          App.fetchWeather().then(function (n) { U.toast(n ? 'Updated ' + n + ' ' + U.t('days 已更新') + ' ' + n + ' 天' : U.t('Trip dates not in the 16-day forecast yet 還不在預報範圍內')); App.rerender(); }).catch(function (er) { U.toast(er.message || U.t('Can’t update now 目前無法更新')); });
        }
        else if (b.hasAttribute('data-addrec')) recForm(null);
        else if (d.rec) recForm(S.get('budget', []).filter(function (r) { return r.id === d.rec; })[0]);
        else if (d.pack) { S.update('packing', {}, function (x) { x[d.pack] = !x[d.pack]; if (!x[d.pack]) delete x[d.pack]; }); App.rerender(); }
        else if (d.unpack) { S.update('packing.custom', [], function (l) { return l.filter(function (x) { return x.id !== d.unpack; }); }); App.rerender(); }
        else if (b.hasAttribute('data-addpack')) {
          U.form({ title: U.t('Add item 新增項目'), fields: [{ name: 't', label: U.t('Item 項目'), required: true }, { name: 'note', label: U.t('Note 備註') }],
            onSave: function (o) { S.update('packing.custom', [], function (l) { l.push({ id: S.uid('c'), t: o.t, note: o.note }); }); App.rerender(); } });
        }
        else if (d.priv) privForm(d.priv);
        else if (d.pphoto) showPrivPhotos(d.pphoto, Number(d.pidx));
        else if (d.export !== undefined) {
          U.toast(U.t('Preparing file… 準備檔案中…'));
          S.exportAll(d.export === '1').then(function (obj) {
            var blob = new Blob([JSON.stringify(obj)], { type: 'application/json' });
            var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
            a.download = 'bangkok-2026-backup-' + U.todayISO() + '.json'; document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
            U.toast(U.t('Backup downloaded 已下載備份檔'));
          });
        }
      });
    }
  });
})();
