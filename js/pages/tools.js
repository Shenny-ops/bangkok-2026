/* Tools：匯率、天氣、記帳、行前清單、重要預約（🔒）、緊急聯絡、泰語小抄、資料備份 */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has;
  var LIST = [
    ['fx', 'Currency', '泰銖 ↔ 台幣換算', 'baht', ''],
    ['weather', 'Weather', '每日天氣預報', 'sun', 'yellow'],
    ['budget', 'Expenses', '旅途記帳', 'wallet', 'lav'],
    ['packing', 'Packing List', '行前清單', 'suitcase', ''],
    ['bookings', 'My Bookings', '電子機票・票券・MyPass・保險', 'lock', 'lav'],
    ['emergency', 'Emergency', '緊急電話・聯絡', 'sos', 'yellow'],
    ['phrases', 'Thai Phrases', '泰語小抄', 'chat', ''],
    ['backup', 'Backup', '資料備份・換手機', 'backup', 'lav']
  ];

  function head(title, zh) {
    return '<header class="page-head"><a class="tool-back" href="#/tools">' + ic('left', 16) + 'Tools</a><h1>' + title + '</h1><span class="sub">' + zh + '</span></header>';
  }

  function hub() {
    return '<header class="page-head"><span class="tag">TRAVEL KIT · 旅行工具</span><h1>Travel Tools</h1></header>' +
      '<div class="section">' + fxCard(true) + '</div>' +
      '<div class="section tool-grid">' + LIST.filter(function (t) { return t[0] !== 'fx'; }).map(function (t) {
        return '<a class="tool-card" href="#/tools/' + t[0] + '"><span class="ic-round ' + t[4] + '">' + ic(t[3], 19) + '</span><b>' + t[1] + '</b><span>' + t[2] + '</span></a>';
      }).join('') + '</div>';
  }

  /* ---------- 匯率 ---------- */
  function fxCard(compact) {
    var f = App.fx(), dir = S.get('fx.dir', 'thb'), amt = S.get('fx.amt', '100'), n = parseFloat(amt) || 0;
    var out = dir === 'thb' ? n * f.rate : n / f.rate;
    var src = f.source === 'auto' ? '即時匯率 · ' + App.fmtTime(f.updatedAt) : (f.source === 'manual' ? '手動設定' : '參考匯率（2026/11）');
    return '<article class="card card-pad form" style="gap:10px">' +
      '<div class="section-title" style="margin:0"><h2>Currency <span class="zh-sub">匯率換算</span></h2><button class="btn btn-sm" data-swap>' + ic('swap', 14) + '對調</button></div>' +
      '<label class="field"><span>' + (dir === 'thb' ? '泰銖 THB ฿' : '台幣 TWD NT$') + '</span><input class="big-input" id="fx-amt" type="number" inputmode="decimal" step="any" value="' + esc(amt) + '"></label>' +
      '<div class="quick-amt">' + [100, 500, 1000, 5000].map(function (v) { return '<button data-amt="' + v + '">' + v.toLocaleString() + '</button>'; }).join('') + '</div>' +
      '<div class="fx-result"><span class="small">' + (dir === 'thb' ? '≈ 台幣 TWD' : '≈ 泰銖 THB') + '</span><b id="fx-out">' + Math.round(out).toLocaleString() + '</b></div>' +
      '<div class="tiny muted">1 THB ≈ ' + f.rate + ' TWD · ' + src + '</div>' +
      (compact ? '' : '<div class="btn-row"><button class="btn" data-fxrefresh>' + ic('refresh', 15) + '更新匯率</button><button class="btn" data-fxmanual>' + ic('edit', 15) + '手動輸入</button></div>') +
      (compact ? '<a class="small" href="#/tools/fx">更新匯率・手動輸入 ›</a>' : '') +
    '</article>';
  }

  /* ---------- 天氣 ---------- */
  function weatherView() {
    var at = S.get('weather.fetchedAt', '');
    return head('Weather', '每日天氣 · 曼谷') + '<div class="section"><article class="card card-pad">' + T.days.map(function (d) {
      var w = App.weather(d);
      return '<div class="wx-row">' + ic(w.icon || 'sun', 24) + '<div style="flex:1"><b style="color:var(--purple)">Day ' + d.day + ' · ' + U.md(d.date) + ' ' + d.wd + '</b><div class="tiny muted">' + esc(d.en) + '</div></div>' +
        '<div style="text-align:right"><b>' + esc(w.temp) + '</b><div class="tiny muted">' + esc(w.status) + (has(w.rain) ? ' · 降雨 ' + esc(w.rain) : '') + '</div></div></div>';
    }).join('') + '</article><p class="tiny muted">預報只有未來 16 天，還沒到的日子先顯示 12 月平均。' + (at ? '上次更新 ' + App.fmtTime(at) : '') + '</p>' +
      '<button class="btn btn-block" data-wxrefresh>' + ic('refresh', 16) + '更新天氣</button></div>';
  }

  /* ---------- 記帳 ---------- */
  function budget() {
    var recs = S.get('budget', []), f = App.fx(), total = 0;
    recs.forEach(function (r) { total += r.currency === 'TWD' ? Number(r.amount) || 0 : (Number(r.amount) || 0) * f.rate; });
    return head('Expenses', '旅途記帳（泰銖會自動換算台幣）') +
      '<div class="section"><div class="stat-row"><div class="stat"><b>' + recs.length + '</b><span>筆</span></div><div class="stat" style="grid-column:span 2"><b>' + U.money(total, 'TWD') + '</b><span>合計（約）</span></div></div></div>' +
      '<div class="section"><button class="btn btn-primary btn-block" data-addrec>' + ic('plus', 16) + '新增一筆</button></div>' +
      '<div class="section"><article class="card card-pad">' + (recs.length ? recs.slice().reverse().map(function (r) {
        return '<button class="budget-row" data-rec="' + r.id + '"><span><b style="color:var(--purple)">' + esc(r.title) + '</b><br><span class="tiny muted">' + esc(r.date || '') + (r.who ? ' · ' + esc(r.who) : '') + '</span></span>' +
          '<span style="text-align:right"><b>' + U.money(r.amount, r.currency) + '</b>' + (r.currency === 'THB' ? '<br><span class="tiny muted">≈ ' + U.money(r.amount * f.rate, 'TWD') + '</span>' : '') + '</span></button>';
      }).join('') : '<div class="empty" style="border:0">還沒有記錄</div>') + '</article></div>';
  }
  function recForm(r) {
    var isNew = !r; r = r || { id: S.uid('rec'), title: '', amount: '', currency: 'THB', date: U.todayISO(), who: '', note: '' };
    U.form({ title: isNew ? '新增花費' : '編輯花費',
      fields: [
        { name: 'title', label: '項目', value: r.title, required: true, placeholder: '例如：泰式按摩' },
        { name: 'amount', label: '金額', type: 'number', value: r.amount, required: true },
        { name: 'currency', label: '幣別', type: 'select', value: r.currency, options: [['THB', '泰銖 THB'], ['TWD', '台幣 TWD']] },
        { name: 'date', label: '日期', type: 'date', value: r.date },
        { name: 'who', label: '誰付的', value: r.who },
        { name: 'note', label: '備註', type: 'textarea', value: r.note, rows: 2 }
      ],
      onSave: function (o) {
        var rec = Object.assign({}, r, o);
        S.update('budget', [], function (l) { var i = l.findIndex(function (x) { return x.id === rec.id; }); if (i >= 0) l[i] = rec; else l.push(rec); });
        U.toast('已儲存'); App.rerender();
      },
      onDelete: isNew ? null : function () { S.update('budget', [], function (l) { return l.filter(function (x) { return x.id !== r.id; }); }); U.toast('已刪除'); App.rerender(); }
    });
  }

  /* ---------- 行前清單 ---------- */
  function packing() {
    var done = S.get('packing', {}), custom = S.get('packing.custom', []), all = T.packing.concat(custom);
    var n = all.filter(function (x) { return done[x.id]; }).length;
    return head('Packing List', '行前清單') +
      '<div class="section"><div class="section-title" style="margin-bottom:6px"><span class="small">' + n + ' / ' + all.length + ' 已準備</span></div><div class="progress"><i style="width:' + (all.length ? n / all.length * 100 : 0) + '%"></i></div></div>' +
      '<div class="section"><article class="card card-pad" style="padding-top:4px;padding-bottom:4px">' + all.map(function (x) {
        var on = !!done[x.id], mine = x.id.indexOf('c-') === 0;
        return '<div style="display:flex;align-items:center;gap:4px"><button class="check-item" data-pack="' + x.id + '" aria-pressed="' + on + '"><span class="check-box">' + ic('check', 14) + '</span>' +
          '<span><span class="txt">' + esc(x.t) + '</span>' + (has(x.note) ? '<br><span class="tiny muted">' + esc(x.note) + '</span>' : '') + '</span></button>' +
          (mine ? '<button class="icon-btn" data-unpack="' + x.id + '" aria-label="刪除：' + esc(x.t) + '">' + ic('trash', 16) + '</button>' : '') + '</div>';
      }).join('') + '</article></div>' +
      '<div class="section"><button class="btn btn-block" data-addpack>' + ic('plus', 16) + '新增項目</button></div>';
  }

  /* ---------- 重要預約（🔒 只存在這支手機） ---------- */
  function bookings() {
    var PP = S.get('privPhotos', {});
    return head('My Bookings', '只存在這支手機，不會上傳到網路') +
      '<div class="section"><article class="card card-pad" style="padding-top:2px;padding-bottom:2px">' + T.privateFields.map(function (f) {
        var v = App.priv(f.key), ids = PP[f.key] || [];
        return '<div class="lock-item"><button class="lock-row" data-priv="' + esc(f.key) + '"><span style="display:flex;gap:10px;align-items:flex-start;min-width:0"><span style="color:var(--pink);margin-top:2px">' + ic('lock', 15) + '</span>' +
          '<span style="min-width:0"><b style="color:var(--purple);font-size:14px">' + esc(f.label) + '</b>' + (v ? '<br><span class="v">' + esc(v) + '</span>' : '') + '</span></span>' +
          '<span class="fill">' + (v ? '編輯' : (f.photo ? '輸入文字' : '點一下填入')) + '</span></button>' +
          (f.photo ? '<div class="priv-photos">' + ids.map(function (id, i) {
              return '<button class="priv-thumb" data-pphoto="' + esc(f.key) + '" data-pidx="' + i + '" aria-label="放大' + esc(f.label) + '照片 ' + (i + 1) + '"><img data-photo="' + esc(id) + '" alt=""></button>'; }).join('') +
            '<label class="priv-add">' + ic('camera', 18) + '<span>' + (ids.length ? '再加一張' : '上傳照片') + '</span><input type="file" accept="image/*" multiple class="sr-only" data-pupload="' + esc(f.key) + '"></label></div>' : '') +
        '</div>';
      }).join('') + '</article>' +
      '<p class="tiny muted">這個網站是公開的，所以這些資料不寫在網站裡，只存在你這支手機的瀏覽器。iPhone 的 Safari 和「加入主畫面」的圖示是分開存的，請從主畫面圖示打開再填。換手機用 Tools › Backup。</p></div>';
  }

  /* 🔒 票券、MyPass 照片：放大看、刪除（Convention 頁的「我的票券」也會用到） */
  function showPrivPhotos(key, start) {
    var ids = S.get('privPhotos', {})[key] || []; if (!ids.length) return;
    var f = T.privateFields.filter(function (x) { return x.key === key; })[0] || { label: '' };
    var root = U.openSheet(f.label, ids.map(function (id, i) {
      return '<figure style="margin:0 0 14px" id="pp-' + i + '"><div class="lightbox"><img data-photo="' + esc(id) + '" alt="' + esc(f.label) + ' ' + (i + 1) + '"></div>' +
        '<div class="btn-row" style="margin-top:8px"><button class="btn btn-sm btn-danger" data-pdel="' + i + '">' + ic('trash', 14) + '刪除這張</button></div></figure>';
    }).join(''), { wide: true });
    root.querySelectorAll('img[data-photo]').forEach(function (img) { S.getPhotoUrl(img.getAttribute('data-photo')).then(function (u) { if (u) img.src = u; }); });
    var tgt = root.querySelector('#pp-' + (start || 0)); if (tgt && start) setTimeout(function () { tgt.scrollIntoView(); }, 50);
    root.querySelectorAll('[data-pdel]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!confirm('確定要刪除這張照片嗎？')) return;
        var id = ids[Number(b.dataset.pdel)];
        S.deletePhoto(id).then(function () {
          S.update('privPhotos', {}, function (p) { p[key] = (p[key] || []).filter(function (x) { return x !== id; }); if (!p[key].length) delete p[key]; });
          U.closeSheet(); U.toast('已刪除'); App.rerender();
        });
      });
    });
  }
  window.PrivPhotos = { show: showPrivPhotos, has: function (key) { return !!(S.get('privPhotos', {})[key] || []).length; } };
  function uploadPriv(key, files) {
    files = Array.prototype.slice.call(files || []); if (!files.length) return;
    U.toast('照片處理中…');
    files.reduce(function (p, file) {
      return p.then(function () {
        return S.compressImage(file, 2000).then(function (blob) {   // 票券要看得清楚 QR Code，長邊保留 2000px
          var id = S.uid('pp');
          return S.putPhoto(id, blob).then(function () { S.update('privPhotos', {}, function (x) { (x[key] = x[key] || []).push(id); }); });
        });
      });
    }, Promise.resolve()).then(function () { U.toast('已儲存在這支手機'); App.rerender(); })
      .catch(function (e) { U.toast('照片儲存失敗：' + e.message); App.rerender(); });
  }

  function privForm(key) {
    var f = T.privateFields.filter(function (x) { return x.key === key; })[0]; if (!f) return;
    U.form({ title: f.label, submitLabel: '儲存在這支手機',
      fields: [{ name: 'v', label: f.label, type: f.type, value: App.priv(key), help: f.help || '' }],
      onSave: function (o) { App.setPriv(key, o.v); U.toast(o.v ? '已儲存' : '已清除'); App.rerender(); } });
  }

  /* ---------- 緊急聯絡 ---------- */
  function emergency() {
    var H = T.hotel, dm = T.contacts.dmCallCenter;
    return head('Emergency', '緊急電話・聯絡') +
      '<div class="section call-grid">' +
        '<a class="call" href="tel:1155"><b>1155</b><span>Tourist Police 觀光警察（有英文）</span></a>' +
        '<a class="call" href="tel:1669"><b>1669</b><span>Ambulance 救護車</span></a>' +
        '<a class="call" href="tel:191"><b>191</b><span>Police 警察</span></a>' +
        '<a class="call" href="tel:199"><b>199</b><span>Fire 消防</span></a>' +
        '<a class="call" href="tel:' + esc(H.phone.replace(/\s/g, '')) + '"><b style="font-size:15px">' + esc(H.phone) + '</b><span>Mövenpick 飯店</span></a>' +
        (dm ? '<a class="call" href="tel:' + esc(dm.replace(/\s/g, '')) + '"><b style="font-size:15px">' + esc(dm) + '</b><span>DM Call Center 聯絡中心</span></a>'
            : '<div class="call tbd-box"><b style="font-size:15px">待公布</b><span>DM Call Center 聯絡中心</span></div>') +
      '</div>' +
      '<div class="section"><a class="btn btn-primary btn-block" href="mailto:' + esc(T.contacts.reception) + '">' + ic('mail', 16) + '接待委員會 ' + esc(T.contacts.reception) + '</a></div>' +
      '<div class="section"><article class="card card-pad small">保險資料、DPA 卡請先在 <a href="#/tools/bookings">My Bookings</a> 填好。過馬路即使綠燈也要先確認車輛停下來。</article></div>';
  }

  /* ---------- 泰語小抄 ---------- */
  function phrases() {
    return head('Thai Phrases', '泰語小抄（女生句尾說 kha、男生說 khrap）') +
      '<div class="section"><article class="card card-pad" style="padding-top:2px;padding-bottom:2px">' + T.phrases.map(function (p) {
        return '<div class="phrase"><div class="th" lang="th">' + esc(p.th) + '</div><div class="rom">' + esc(p.rom) + '</div><div class="small">' + esc(p.zh) + '</div></div>';
      }).join('') + '</article></div>';
  }

  /* ---------- 資料備份 ---------- */
  function backup() {
    return head('Backup', '資料備份・換手機') +
      '<div class="section stack"><article class="card card-pad small">打勾、記帳、日記、照片、🔒 資料都只存在這支手機，兩支手機不會自動同步。想給家人一份，或換手機時：先「匯出備份」，把檔案傳過去，再在另一支手機「匯入備份」。</article>' +
      '<button class="btn btn-primary btn-block" data-export="1">' + ic('backup', 16) + '匯出備份（含照片）</button>' +
      '<button class="btn btn-block" data-export="0">' + ic('backup', 16) + '匯出備份（不含照片，檔案較小）</button>' +
      '<label class="btn btn-block" style="cursor:pointer">' + ic('up', 16) + '匯入備份<input type="file" accept="application/json,.json" class="sr-only" data-import></label></div>';
  }

  var VIEWS = { fx: function () { return head('Currency', '泰銖 ↔ 台幣') + '<div class="section">' + fxCard(false) + '</div>'; },
    weather: weatherView, budget: budget, packing: packing, bookings: bookings, emergency: emergency, phrases: phrases, backup: backup };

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
          .then(function () { U.toast('匯入完成'); App.rerender(); })
          .catch(function (e) { U.toast('匯入失敗：' + e.message); });
        imp.value = '';
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var d = b.dataset;
        if (b.hasAttribute('data-swap')) { S.set('fx.dir', S.get('fx.dir', 'thb') === 'thb' ? 'twd' : 'thb'); App.rerender(); }
        else if (d.amt) { S.set('fx.amt', d.amt); App.rerender(); }
        else if (b.hasAttribute('data-fxrefresh')) {
          U.toast('更新中…');
          App.fetchRate().then(function () { U.toast('匯率已更新'); App.rerender(); }).catch(function (er) { U.toast(er.message || '目前無法更新'); });
        }
        else if (b.hasAttribute('data-fxmanual')) {
          U.form({ title: '手動輸入匯率', fields: [{ name: 'rate', label: '1 泰銖 = ? 台幣', type: 'number', value: App.fx().rate, required: true, help: '例如換匯所的牌價。之後按「更新匯率」會換回即時匯率。' }],
            onSave: function (o) { if (!(o.rate > 0)) { U.toast('請輸入大於 0 的數字'); return false; } S.set('fx', { rate: o.rate, updatedAt: new Date().toISOString(), source: 'manual' }); U.toast('已儲存'); App.rerender(); } });
        }
        else if (b.hasAttribute('data-wxrefresh')) {
          U.toast('更新中…');
          App.fetchWeather().then(function (n) { U.toast(n ? '已更新 ' + n + ' 天' : '旅行日期還不在 16 天預報範圍內'); App.rerender(); }).catch(function (er) { U.toast(er.message || '目前無法更新'); });
        }
        else if (b.hasAttribute('data-addrec')) recForm(null);
        else if (d.rec) recForm(S.get('budget', []).filter(function (r) { return r.id === d.rec; })[0]);
        else if (d.pack) { S.update('packing', {}, function (x) { x[d.pack] = !x[d.pack]; if (!x[d.pack]) delete x[d.pack]; }); App.rerender(); }
        else if (d.unpack) { S.update('packing.custom', [], function (l) { return l.filter(function (x) { return x.id !== d.unpack; }); }); App.rerender(); }
        else if (b.hasAttribute('data-addpack')) {
          U.form({ title: '新增項目', fields: [{ name: 't', label: '項目', required: true }, { name: 'note', label: '備註' }],
            onSave: function (o) { S.update('packing.custom', [], function (l) { l.push({ id: S.uid('c'), t: o.t, note: o.note }); }); App.rerender(); } });
        }
        else if (d.priv) privForm(d.priv);
        else if (d.pphoto) showPrivPhotos(d.pphoto, Number(d.pidx));
        else if (d.export !== undefined) {
          U.toast('準備檔案中…');
          S.exportAll(d.export === '1').then(function (obj) {
            var blob = new Blob([JSON.stringify(obj)], { type: 'application/json' });
            var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
            a.download = 'bangkok-2026-backup-' + U.todayISO() + '.json'; document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
            U.toast('已下載備份檔');
          });
        }
      });
    }
  });
})();
