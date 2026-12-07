/* Memories：旅行印章、每日日記、拍立得照片牆、旅程回顧
   照片存在手機的 IndexedDB（壓縮到長邊 1600px），日記存在 localStorage */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has;
  var MOODS = ['Happy 開心', 'Touched 感動', 'Encouraged 被鼓勵', 'Relaxed 放鬆', 'Tired but happy 累但滿足', 'Yummy 好吃'];   // 存原字串，顯示時才選語言

  function photos() { return S.get('photos', []); }
  function journal(n) { return S.get('journal', {})[n] || {}; }
  function saveJournal(n, patch) { S.update('journal', {}, function (j) { j[n] = Object.assign({}, j[n] || {}, patch, { updatedAt: new Date().toISOString() }); }); }
  // 心情可複選：存成陣列 moods；舊資料的單一 mood 字串也會讀進來
  function moodsOf(j) { return Array.isArray(j.moods) ? j.moods : (has(j.mood) ? [j.mood] : []); }
  function moodText(j) { return moodsOf(j).map(function (m) { return U.t(m); }).join(U.isEn ? (U.isEn() ? ', ' : '、') : '、'); }
  function hasJournal(n) { var j = journal(n); return ['text', 'favPlace', 'memorable', 'food', 'friends'].some(function (k) { return has(j[k]); }); }
  function stampCount() { return T.days.filter(function (d, i) { return App.stampOn(i); }).length; }

  function polaroid(p) {
    var d = T.days[p.day - 1];
    var cap = has(p.caption) ? p.caption : ('Day ' + p.day + (has(p.place) ? ' · ' + p.place : ''));
    return '<button class="polaroid" data-photo-open="' + p.id + '" aria-label="' + U.t('View photo 放大照片：') + esc(cap) + '">' +
      '<div class="ph"><img data-photo="' + p.id + '" alt="' + esc(cap) + '" loading="lazy"></div>' +
      '<figcaption>' + esc(cap) + '<br><span style="font-size:14px;color:var(--muted)">' + (d ? U.md(d.date) : '') + '</span></figcaption></button>';
  }
  function loadImages(root) {
    root.querySelectorAll('img[data-photo]').forEach(function (img) {
      S.getPhotoUrl(img.getAttribute('data-photo')).then(function (u) { if (u) img.src = u; }).catch(function () {});
    });
  }
  function stampBtn(i, extra) {
    var d = T.days[i], on = App.stampOn(i);
    return '<button class="stamp' + (on ? ' on' : '') + '" data-stamp="' + i + '" aria-pressed="' + on + '"' + (extra || '') +
      ' aria-label="Day ' + d.day + ' ' + U.t('stamp 印章') + '：' + esc(U.L(d.stamp, d.stampEn)) + '（' + (on ? U.t('unlocked 已解鎖') : U.t('locked 未解鎖')) + '）' + '"><span class="t">DAY ' + d.day + '</span><span class="n">' + esc(U.L(d.stamp, d.stampEn)) + '</span></button>';
  }

  function hub() {
    var ph = photos(), sel = T.days[App.selectedDay()].day;
    var journals = T.days.filter(function (d) { return hasJournal(d.day); }).length;
    return '<header class="page-head"><span class="tag">' + U.td('MEMORIES · 旅行回憶') + '</span><h1>Our Bangkok Story</h1>' +
        '<span class="sub">' + (U.isEn() ? T.days.length + ' Days in Bangkok · ' : '曼谷 ' + T.days.length + ' 天 · ') + U.dotDate(T.startDate) + ' – ' + U.md(T.endDate).replace('/', '.') + '</span></header>' +
      '<div class="section"><div class="stat-row"><div class="stat"><b>' + ph.length + '</b><span>' + U.t('Photos 照片') + '</span></div>' +
        '<div class="stat"><b>' + journals + '/' + T.days.length + '</b><span>' + U.t('Journal 日記') + '</span></div><div class="stat"><b>' + stampCount() + '/' + T.days.length + '</b><span>' + U.t('Stamps 印章') + '</span></div></div></div>' +
      '<section class="section"><article class="card card-pad"><div class="section-title"><h2 style="font-size:18px"><span class="en-t">Stamps</span> <span class="zh-sub">旅行印章</span></h2></div>' +
        '<div class="tiny muted" style="margin:-4px 0 10px">' + U.bi('當天行程全部按「完成」就會自動蓋章，也可以點印章手動蓋。', 'Mark every stop of the day as Done to get the stamp, or tap a stamp to add it yourself.') + '</div>' +
        '<div class="stamps">' + T.days.map(function (d, i) { return stampBtn(i); }).join('') + '</div></article></section>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">Daily Journal</span> <span class="zh-sub">每日回憶</span></h2><a class="small" href="#/memories/recap">' + U.t('Trip Recap 旅程回顧') + ' ›</a></div><div class="day-list">' +
        T.days.map(function (d) {
          var n = ph.filter(function (p) { return p.day === d.day; }).length, j = journal(d.day);
          return '<a class="day-card" href="#/memories/day/' + d.day + '"><span class="hand" style="font-size:18px">Day ' + d.day + ' · ' + U.md(d.date) + '</span>' +
            '<b>' + esc(U.L(d.zh, d.en)) + '</b><span class="tiny muted">' + n + ' ' + U.t('photos 張照片') + (hasJournal(d.day) ? ' · ' + U.t('Journal ✓ 已寫日記 ✓') : '') + (moodsOf(j).length ? ' · ' + esc(moodText(j)) : '') + '</span></a>';
        }).join('') + '</div></section>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">Photo Wall</span> <span class="zh-sub">照片牆</span></h2>' +
        '<label class="btn btn-sm btn-soft" style="cursor:pointer">' + ic('plus', 14) + U.t('Add photos 新增照片') + '<input type="file" accept="image/*" multiple class="sr-only" data-upload="' + sel + '"></label></div>' +
        (ph.length ? '<div class="polaroids">' + ph.map(polaroid).join('') + '</div>' : '<div class="empty">' + (U.isEn() ? 'No photos yet. New photos go to the day selected in Itinerary (Day ' + sel + '); you can change it later.' : '還沒有照片。新增的照片會放在「行程」目前選的那一天（Day ' + sel + '），之後可以改。') + '</div>') +
        '<p class="tiny muted" style="margin:10px 2px 0">' + ic('lock', 12) + ' ' + (U.isEn() ? 'Photos and journals stay only on this phone. Please wait until the week-long program is over before sharing convention photos publicly. Remember to export a backup in <a href="#/tools/backup">Tools › Backup</a>.' : '照片和日記只存在這支手機。大會相關照片請等節目結束一週後再公開分享。記得到<a href="#/tools/backup">工具 › 資料備份</a>匯出備份。') + '</p></section>';
  }

  function dayPage(n) {
    var d = T.days[n - 1]; if (!d) return hub();
    var j = journal(n), ph = photos().filter(function (p) { return p.day === n; }), on = App.stampOn(n - 1), prog = App.dayProgress(d);
    function field(key, label, ph2, rows) {
      return '<label class="field"><span>' + label + '</span>' + (rows ? '<textarea data-j="' + key + '" rows="' + rows + '" placeholder="' + esc(ph2) + '">' + esc(j[key] || '') + '</textarea>'
        : '<input data-j="' + key + '" value="' + esc(j[key] || '') + '" placeholder="' + esc(ph2) + '">') + '</label>';
    }
    return '<header class="page-head"><a class="tool-back" href="#/memories">' + ic('left', 16) + U.t('Memories 回憶') + '</a>' +
        '<span class="hand">Day ' + d.day + ' · ' + U.dotDate(d.date) + ' · ' + esc(U.L(d.weekday, d.wd)) + '</span><h1 style="font-size:26px">' + esc(d.en) + '</h1>' + (U.isEn() ? '' : '<span class="sub">' + esc(d.zh) + '</span>') + '</header>' +
      '<div class="section" style="display:flex;align-items:center;gap:12px">' + stampBtn(n - 1, ' style="width:76px;flex:none"') +
        '<span class="small muted">' + (on ? U.t('Today’s stamp is unlocked! 今日印章已解鎖！') : (U.isEn() ? prog.done + '/' + prog.total + ' done — finish all stops to get the stamp, or tap it.' : '行程完成 ' + prog.done + '/' + prog.total + '，全部完成就會自動蓋章；也可以點印章手動蓋。')) + '</span></div>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">Photos</span> <span class="zh-sub">今日照片</span></h2>' +
        '<label class="btn btn-sm btn-soft" style="cursor:pointer">' + ic('camera', 14) + U.t('Add photos 新增照片') + '<input type="file" accept="image/*" multiple class="sr-only" data-upload="' + n + '"></label></div>' +
        (ph.length ? '<div class="polaroids">' + ph.map(polaroid).join('') + '</div>' : '<div class="empty">' + U.t('No photos for this day yet 還沒有這一天的照片') + '</div>') + '</section>' +
      '<section class="section"><article class="card card-pad form">' +
        '<div class="field"><span>' + U.t('Mood 今日心情') + ' <span class="tiny muted">· ' + U.t('Pick any 可複選') + '</span></span><div class="chips" style="margin:0;padding:2px 0 4px;flex-wrap:wrap;overflow:visible">' + MOODS.map(function (m) {
          return '<button class="chip" data-mood="' + esc(m) + '" aria-pressed="' + (moodsOf(j).indexOf(m) > -1) + '">' + esc(U.t(m)) + '</button>'; }).join('') + '</div></div>' +
        field('text', U.t('Journal 今日日記'), U.t('Write about today… 寫下今天的故事…'), 6) +
        field('memorable', U.t('Highlight 最難忘的事'), U.t('e.g. a small gift from a Thai sister 例如：一位泰國姊妹送的小禮物'), 2) +
        field('friends', U.t('New friends 認識的新朋友'), U.t('Name, nickname, where from 名字、綽號、從哪裡來'), 2) +
        field('favPlace', U.t('Favorite place 最喜歡的地方'), '') +
        field('food', U.t('Food 吃到的美食'), '') +
        '<span class="tiny muted" id="j-saved">' + (j.updatedAt ? U.t('Saved automatically 已自動儲存') + ' · ' + App.fmtTime(j.updatedAt) : U.t('Saves automatically as you type 輸入後會自動儲存')) + '</span>' +
      '</article></section>' +
      '<div class="section btn-row">' +
        (n > 1 ? '<a class="btn" href="#/memories/day/' + (n - 1) + '">' + ic('left', 16) + 'Day ' + (n - 1) + '</a>' : '') +
        (n < T.days.length ? '<a class="btn" href="#/memories/day/' + (n + 1) + '">Day ' + (n + 1) + ic('right', 16) + '</a>' : '') + '</div>';
  }

  function recap() {
    var ph = photos(), status = App.tripStatus();
    function pick(k) { return T.days.map(function (d) { var j = journal(d.day); return has(j[k]) ? '<li><b>Day ' + d.day + '</b> ' + esc(j[k]) + '</li>' : ''; }).join(''); }
    return '<header class="page-head"><a class="tool-back" href="#/memories">' + ic('left', 16) + U.t('Memories 回憶') + '</a><h1>Trip Recap</h1><span class="sub">' + (U.isEn() ? T.days.length + '-day trip recap' : T.days.length + ' 天旅程回顧') + '</span></header>' +
      (status !== 'after' ? '<div class="section"><div class="empty" style="text-align:left">' + U.t('The trip isn’t over yet — this is a preview so far. 旅程還沒結束，這是目前為止的預覽。') + '</div></div>' : '') +
      '<div class="section"><div class="stat-row"><div class="stat"><b>' + ph.length + '</b><span>' + U.t('Photos 張照片') + '</span></div><div class="stat"><b>' + stampCount() + '</b><span>' + U.t('Stamps 枚印章') + '</span></div>' +
        '<div class="stat"><b>' + T.days.filter(function (d) { return hasJournal(d.day); }).length + '</b><span>' + U.t('Journals 篇日記') + '</span></div></div></div>' +
      '<section class="section"><article class="card card-pad">' + T.days.map(function (d, i) {
        var dp = ph.filter(function (p) { return p.day === d.day; }).slice(0, 3), j = journal(d.day);
        return '<div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid var(--lavender)"><div class="stamp' + (App.stampOn(i) ? ' on' : '') + '" aria-hidden="true" style="width:54px;flex:none"><span class="t">DAY ' + d.day + '</span><span class="n" style="font-size:10.5px">' + esc(U.L(d.stamp, d.stampEn)) + '</span></div>' +
          '<div style="min-width:0"><b style="color:var(--purple)">' + esc(U.L(d.zh, d.en)) + '</b> <span class="tiny muted">' + U.md(d.date) + '</span>' +
          (has(j.memorable) ? '<div class="small" style="color:var(--pink-ink)">' + esc(j.memorable) + '</div>' : '') +
          (dp.length ? '<div style="display:flex;gap:6px;margin-top:6px">' + dp.map(function (p) { return '<img data-photo="' + p.id + '" alt="" style="width:60px;height:60px;object-fit:cover;border-radius:8px;background:var(--lavender)">'; }).join('') + '</div>' : '') +
          '</div></div>';
      }).join('') + '</article></section>' +
      '<section class="section"><article class="card card-pad"><h3>' + U.t('Highlights 最難忘的事') + '</h3><ul class="small" style="padding-left:18px">' + (pick('memorable') || '<li class="muted">' + U.t('Nothing yet 還沒寫') + '</li>') + '</ul>' +
        '<h3>' + U.t('New Friends 認識的新朋友') + '</h3><ul class="small" style="padding-left:18px">' + (pick('friends') || '<li class="muted">' + U.t('Nothing yet 還沒寫') + '</li>') + '</ul>' +
        '<h3>' + U.t('Favorite Places 最喜歡的地方') + '</h3><ul class="small" style="padding-left:18px;margin-bottom:0">' + (pick('favPlace') || '<li class="muted">' + U.t('Nothing yet 還沒寫') + '</li>') + '</ul></article></section>';
  }

  function upload(files, day) {
    files = Array.prototype.slice.call(files || []);
    if (!files.length) return;
    U.toast(U.t('Processing photos… 照片處理中…'));
    var done = 0;
    files.reduce(function (p, f) {
      return p.then(function () {
        return S.compressImage(f).then(function (blob) {
          var id = S.uid('ph');
          return S.putPhoto(id, blob).then(function () {
            S.update('photos', [], function (l) { l.push({ id: id, day: day, caption: '', place: '', createdAt: new Date().toISOString() }); });
            done++;
          });
        });
      });
    }, Promise.resolve()).then(function () { U.toast('Added ' + done + ' ' + U.t('photos 已新增') + ' ' + done + ' 張照片'); App.rerender(); })
      .catch(function (e) { U.toast(U.t('Photo not saved 照片儲存失敗：') + e.message); App.rerender(); });
  }

  function openPhoto(id) {
    var list = photos(), i = list.findIndex(function (p) { return p.id === id; }), p = list[i]; if (!p) return;
    var root = U.openSheet('Day ' + p.day + ' ' + U.t('Photo 照片'),
      '<div class="lightbox"><img id="lb-img" alt=""></div>' +
      '<form class="form" style="margin-top:12px" id="ph-form">' +
        '<label class="field"><span>' + U.t('Caption 一句話') + '</span><input name="caption" value="' + esc(p.caption) + '" placeholder="' + U.t('Write a line… 寫一句話…') + '"></label>' +
        '<label class="field"><span>' + U.t('Place 地點') + '</span><input name="place" value="' + esc(p.place) + '"></label>' +
        '<label class="field"><span>' + U.t('Day 日期') + '</span><select name="day">' + T.days.map(function (d) { return '<option value="' + d.day + '"' + (d.day === p.day ? ' selected' : '') + '>Day ' + d.day + '（' + U.md(d.date) + '）</option>'; }).join('') + '</select></label>' +
        '<div class="form-actions"><button type="button" class="btn btn-danger" data-delphoto>' + ic('trash', 16) + U.t('Delete 刪除') + '</button><button class="btn btn-primary" type="submit">' + U.t('Save 儲存') + '</button></div>' +
      '</form>', { wide: true });
    S.getPhotoUrl(id).then(function (u) { var im = root.querySelector('#lb-img'); if (im && u) { im.src = u; im.alt = p.caption || ''; } });
    var form = root.querySelector('#ph-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      S.update('photos', [], function (l) { l.forEach(function (x) { if (x.id === id) { x.caption = form.elements.caption.value.trim(); x.place = form.elements.place.value.trim(); x.day = Number(form.elements.day.value); } }); });
      U.closeSheet(); App.rerender();
    });
    root.querySelector('[data-delphoto]').addEventListener('click', function () {
      if (!confirm(U.t('Delete this photo? This can’t be undone. 確定要刪除這張照片嗎？刪除後無法復原。'))) return;
      S.deletePhoto(id).then(function () { S.update('photos', [], function (l) { return l.filter(function (x) { return x.id !== id; }); }); U.closeSheet(); App.rerender(); U.toast(U.t('Deleted 已刪除')); });
    });
  }

  var saveTimer;
  App.register('memories', {
    render: function (p) {
      if (p[0] === 'day') return dayPage(Number(p[1]) || 1);
      if (p[0] === 'recap') return recap();
      return hub();
    },
    bind: function (root, p) {
      loadImages(root);
      root.querySelectorAll('input[data-upload]').forEach(function (inp) {
        inp.addEventListener('change', function () { upload(inp.files, Number(inp.dataset.upload)); inp.value = ''; });
      });
      var dayN = p[0] === 'day' ? Number(p[1]) || 1 : 0;
      root.querySelectorAll('[data-j]').forEach(function (el) {
        el.addEventListener('input', function () {
          clearTimeout(saveTimer);
          saveTimer = setTimeout(function () {
            var patch = {}; patch[el.dataset.j] = el.value; saveJournal(dayN, patch);
            var s = root.querySelector('#j-saved'); if (s) s.textContent = U.t('Saved automatically 已自動儲存') + ' · ' + App.fmtTime(new Date().toISOString());
          }, 500);
        });
      });
      function flush() {
        clearTimeout(saveTimer);
        if (!dayN) return;
        var patch = {}; root.querySelectorAll('[data-j]').forEach(function (el) { patch[el.dataset.j] = el.value; });
        if (Object.keys(patch).length) saveJournal(dayN, patch);
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.stamp !== undefined || b.dataset.mood) flush();
        if (b.dataset.stamp !== undefined) {
          var i = Number(b.dataset.stamp), on = App.stampOn(i);
          S.update('stamps', {}, function (s) { s[i] = !on; });
          U.toast(on ? U.t('Stamp removed 已收回印章') : 'Day ' + (i + 1) + ' ' + U.t('stamped! 印章蓋好了！')); App.rerender();
        }
        else if (b.dataset.mood) {
          var cur = moodsOf(journal(dayN)).slice(), k = cur.indexOf(b.dataset.mood);
          if (k > -1) cur.splice(k, 1); else cur.push(b.dataset.mood);
          cur.sort(function (a, c) { return MOODS.indexOf(a) - MOODS.indexOf(c); });
          saveJournal(dayN, { moods: cur, mood: '' }); App.rerender();
        }
        else if (b.dataset.photoOpen) openPhoto(b.dataset.photoOpen);
      });
    }
  });
})();
