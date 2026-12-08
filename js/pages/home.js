/* Itinerary：當日主題＋天氣 → 日期列 → Travel Info（可收合）→（Day 1：入境卡提醒）→ 下一站 → 今日行程 → 航班/住宿
   所有說明都是中英雙語（U.bi）：中文一行、英文一行 */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has, bi = U.bi;
  var editing = false;   // 今日行程「編輯模式」：顯示上移／下移／編輯／刪除、新增
  var TYPE_ICON = { airport: 'suitcase', flight: 'plane', bus: 'bus', event: 'hall', free: 'compass', hotel: 'home' };

  function dayHead(day) {
    var w = App.weather(day);
    return '<header class="day-head"><div class="grow"><span class="hand">Day ' + day.day + ' · ' + esc(U.L(day.weekday, day.wd)) + '</span><h1>' + esc(day.en) + '</h1>' + (U.isEn() ? '' : '<span class="zh">' + esc(day.zh) + '</span>') +
        (U.isEn() && day.official && day.official !== day.en ? '<span class="official" lang="en">' + esc(day.official) + '</span>' : '') +
        '<span class="tiny muted">' + U.dotDate(day.date) + (U.isEn() ? ' · ' + esc(day.wd) : '（' + esc(day.weekday) + '）') + '</span></div>' +
      '<a class="weather-mini" href="#/tools/weather" aria-label="Weather 天氣：' + esc(w.status + ' ' + w.temp) + '">' + ic(w.icon || 'sun', 20) +
        '<span>' + esc(U.L(w.status, w.statusEn)) + '</span>' + '<b>' + esc(w.temp) + '</b>' +
        (has(w.rain) ? '<span>' + U.t('Rain 降雨') + ' ' + esc(w.rain) + '</span>' : '') + '</a></header>';
  }

  function dateStrip(sel) {
    var today = U.todayISO();
    return '<nav class="date-strip" aria-label="Choose a day 選擇日期">' + T.days.map(function (d, i) {
      var isT = d.date === today;
      return '<button class="date-chip' + (isT ? ' today' : '') + (/^Convention/.test(d.en) ? ' conv' : '') + '" data-day="' + i + '" aria-pressed="' + (i === sel) + '" aria-label="Day ' + d.day + '，' + U.md(d.date) + ' ' + d.weekday + (isT ? '（Today 今天）' : '') + '">' +
        '<span class="d">DAY ' + d.day + '</span><span class="m">' + U.md(d.date) + '</span><span class="w">' + esc(U.L(d.weekday, d.wd)) + '</span></button>';
    }).join('') + '</nav>';
  }

  // Day 1：出發前提醒填電子入境卡
  function tdacCard(day) {
    if (day.day !== 1) return '';
    return '<section class="section"><a class="tdac-banner" href="#/tools/tdac">' +
      '<span class="grow"><span class="tag" style="font-size:10px">' + U.td('BEFORE YOU FLY · 出發前') + '</span>' +
        '<b>' + U.t('Thailand Digital Arrival Card 填寫泰國電子入境卡 TDAC') + '</b></span>' +
      ic('right', 18) + '</a></section>';
  }

  function nextStopCard(day) {
    var ns = App.nextStop(day);
    if (!ns) return '';
    if (!ns.item) return '<section class="next-stop card-dark done"><div class="ns-main"><span class="label">' + U.td('ALL DONE · 今日完成') + '</span>' +
      '<div class="name">' + U.t('All done for today! 今天的行程都完成了！') + '</div><div class="en">' + U.t('Your stamp is unlocked — write about today. 印章已解鎖，去寫寫今天吧') + '</div></div>' +
      '<div class="ns-actions">' + '<button class="ns-btn pass" data-pass aria-label="' + U.t('Show MyPass 打開 MyPass') + '">' + ic('lock', 16) + '<span>Pass</span></button>' +'<a class="ns-btn" href="#/memories/day/' + day.day + '">' + ic('note', 16) + '<span>' + U.t('Journal 寫日記') + '</span></a></div></section>';
    var it = ns.item, nav = App.navUrl(it), code = it.code || '';
    return '<section class="next-stop card-dark" aria-label="' + esc(ns.label) + '"><div class="ns-main">' +
      '<span class="label">NEXT · ' + esc(ns.label) + (has(it.time) ? ' · ' + esc(it.time) : '') + '</span>' +
      '<div class="name">' + esc(U.L(it.zh, it.en)) + '</div>' + (code ? '<div class="en">' + U.t('Group code 團體代碼') + ' ' + esc(code) + '</div>' : '') +
      (ns.late ? '<div class="warn">' + U.t('Past the planned time — tap Done when finished. 已過預定時間，完成了記得按完成') + '</div>' : '') + '</div>' +
      '<div class="ns-actions">' +
        '<button class="ns-btn pass" data-pass aria-label="' + U.t('Show MyPass 打開 MyPass') + '">' + ic('lock', 16) + '<span>Pass</span></button>' +
        (nav ? '<a class="ns-btn" href="' + esc(nav) + '" target="_blank" rel="noopener" aria-label="' + U.t('Directions 導航到') + ' ' + esc(it.zh) + '">' + ic('nav', 16) + '<span>' + U.t('Map 導航') + '</span></a>' : '') +
        (App.isToday(day) ? '<button class="ns-btn light" data-done="' + it.id + '" aria-label="' + U.t('Done 完成：') + esc(it.zh) + '">' + ic('check', 16) + '<span>' + U.t('Done 完成') + '</span></button>' : '') +
      '</div></section>';
  }

  // 行程說明（data.js 的 guide）：點開才顯示，卡片平常保持精簡
  function guide(it) {
    if (!it.guide || !it.guide.length) return '';
    return '<details class="tl-guide"><summary>' + ic('info', 14) + '<span>' + U.t('Tour guide 行程說明') + '</span>' + ic('chevron', 16) + '</summary>' +
      it.guide.map(function (g) {
        return '<div class="g-sec' + (g.warn ? ' warn' : '') + '"><b class="g-title">' + esc(U.L(g.zh, g.en)) + '</b><ul>' +
          g.items.map(function (x) { return '<li>' + bi(x[0], x[1]) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</details>';
  }

  function item(it, i, ns, day, total) {
    var done = App.isDone(it.id), isNext = ns && ns.item && ns.item.id === it.id && App.isToday(day);
    var code = it.code || '', map = it.maps ? '' : App.mapUrl(it);   // 有 maps（多個地點）就各自一顆地圖鈕
    return '<li class="tl-item' + (done ? ' is-done' : '') + (isNext ? ' is-next' : '') + (it.type === 'airport' ? ' is-airport' : '') + '">' +
      '<div class="tl-rail"><span class="tl-time">' + (has(it.time) ? esc(it.time) : '<span class="ic-round" style="width:28px;height:28px">' + ic(TYPE_ICON[it.type] || 'pin', 14) + '</span>') + '</span><span class="tl-line"></span></div>' +
      '<article class="tl-card"><div class="tl-top"><div class="tl-main">' +
        (it.type === 'airport' ? '<span class="air-tag">' + ic('suitcase', 12) + U.td('AT THE AIRPORT · 到機場') + '</span>' : '') +
        (it.walk ? '<span class="air-tag walk-tag">' + ic('walk', 12) + esc(U.L(it.walk.zh, it.walk.en)) + '</span>' : '') +
        '<span class="tl-name">' + esc(U.L(it.zh, it.en)) + '</span></div>' +
        '<button class="check-btn" data-done="' + it.id + '" aria-pressed="' + done + '" aria-label="' + (done ? U.t('Undo 取消完成：') : U.t('Mark done 標記完成：')) + esc(it.zh) + '">' + ic('check', 16) + '</button></div>' +
        (it.custom ? '<span class="pill lav added-pill">' + ic('plus', 12) + U.t('Added 自己加的') + '</span>' : (it.edited ? '<span class="pill lav added-pill">' + ic('edit', 12) + U.t('Edited 已修改') + '</span>' : '')) +
        ((has(it.note) || has(it.noteEn)) ? '<div class="tl-note">' + bi(it.note, it.noteEn) + '</div>' : '') +
        guide(it) +
        ((code || it.tbd || it.suggest || map || it.maps || it.link || it.type === 'bus') ? '<div class="tl-foot">' +
          (it.type === 'bus' ? '<button class="pass-chip" data-pass>' + ic('lock', 13) + 'MyPass</button>' : '') +
          (code ? '<span class="lock-chip filled">' + ic('bus', 13) + U.t('Group code 團體代碼') + ' ' + esc(code) + '</span>' : '') +
          (it.suggest ? '<span class="pill yellow">' + U.t('Suggested time 建議時間') + '</span>' : '') +
          (it.tbd ? '<span class="tbd">' + U.t('TBC 待確認') + '</span>' : '') +
          (it.link ? '<a class="map-link" href="' + esc(it.link.href) + '">' + ic('note', 13) + esc(U.L(it.link.zh, it.link.en)) + '</a>' : '') +
          (it.maps ? it.maps.map(function (m) { return '<a class="map-link" href="' + esc(U.mapsUrl(m.q)) + '" target="_blank" rel="noopener">' + ic('pin', 13) + esc(U.L(m.zh, m.en)) + '</a>'; }).join('') : '') +
          (map ? '<a class="map-link" href="' + esc(map) + '" target="_blank" rel="noopener">' + ic('pin', 13) + U.t('Map 地圖') + '</a>' : '') +
        '</div>' : '') +
        (editing ? '<div class="tl-edit">' +
          '<button class="tl-ebtn" data-move="-1" data-id="' + it.id + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="' + U.t('Move up 上移：') + esc(it.zh) + '">' + ic('up', 16) + '<span>' + U.t('Up 上移') + '</span></button>' +
          '<button class="tl-ebtn" data-move="1" data-id="' + it.id + '"' + (i === total - 1 ? ' disabled' : '') + ' aria-label="' + U.t('Move down 下移：') + esc(it.zh) + '">' + ic('up', 16, 'flip') + '<span>' + U.t('Down 下移') + '</span></button>' +
          '<button class="tl-ebtn" data-edit="' + it.id + '" aria-label="' + U.t('Edit 編輯：') + esc(it.zh) + '">' + ic('edit', 16) + '<span>' + U.t('Edit 編輯') + '</span></button>' +
          '<button class="tl-ebtn danger" data-del="' + it.id + '" aria-label="' + U.t('Delete 刪除：') + esc(it.zh) + '">' + ic('trash', 16) + '<span>' + U.t('Delete 刪除') + '</span></button>' +
        '</div>' : '') +
      '</article></li>';
  }

  function planSection(day, ns) {
    var p = App.dayProgress(day), items = App.dayItems(day), custom = App.isCustomized(day);
    return '<section class="section plan' + (editing ? ' is-editing' : '') + '"><div class="section-title"><h2><span class="en-t">Today\'s Plan</span> <span class="zh-sub">今日行程</span></h2>' +
        '<span class="plan-meta"><span class="tiny muted">' + p.done + ' / ' + p.total + ' ' + U.t('Done 完成') + '</span>' +
        '<button class="btn btn-sm' + (editing ? ' btn-primary' : '') + '" data-editmode aria-pressed="' + editing + '">' + ic(editing ? 'check' : 'edit', 14) + (editing ? U.t('Finish 完成') : U.t('Edit 編輯')) + '</button></span></div>' +
      (editing ? '<p class="tiny muted edit-hint">' + bi('可以新增、刪除、上下移動或修改卡片。只存在這支手機，不會影響其他人。', 'Add, delete, move or edit stops. Saved on this phone only.') + '</p>' : '') +
      (items.length ? '<ol class="timeline">' + items.map(function (it, i) { return item(it, i, ns, day, items.length); }).join('') + '</ol>'
        : '<div class="empty">' + U.t('No stops yet 還沒有行程') + '</div>') +
      (editing ? '<div class="plan-actions"><button class="btn btn-soft btn-block add-stop" data-add>' + ic('plus', 16) + U.t('Add a stop 新增行程') + '</button>' +
        (custom ? '<button class="btn btn-sm btn-danger" data-reset>' + ic('refresh', 14) + U.t('Reset this day 還原原本行程') + '</button>' : '') + '</div>' : '') +
    '</section>';
  }

  function stopForm(day, it) {
    var isNew = !it;
    U.form({
      title: isNew ? U.t('Add a stop 新增行程') : U.t('Edit stop 編輯行程'),
      fields: [
        { name: 'time', label: U.t('Time 時間（可空白）'), type: 'time', value: it ? it.time : '' },
        { name: 'zh', label: U.t('Name 名稱（中文）'), required: true, value: it ? it.zh : '', placeholder: '例如：洽圖洽週末市集' },
        { name: 'en', label: U.t('English name 英文名稱'), value: it ? it.en : '', placeholder: 'e.g. Chatuchak Weekend Market' },
        { name: 'place', label: U.t('Place for Google Maps 地圖搜尋地點'), value: it ? App.placeQuery(it) : '', placeholder: 'e.g. Chatuchak Market Bangkok', help: '填了才會出現 Map 按鈕 · Fill in to show a Map button' },
        { name: 'note', label: U.t('Note 備註'), type: 'textarea', rows: 2, value: it ? it.note : '' }
      ],
      submitLabel: isNew ? U.t('Add 新增') : U.t('Save 儲存'),
      onSave: function (v) {
        if (isNew) { App.addItem(day, v); U.toast(U.t('Added 已新增')); }
        else { App.editItem(day, it.id, v); U.toast(U.t('Saved 已儲存')); }
        App.rerender();
      },
      onDelete: isNew ? null : function () { App.removeItem(day, it.id); U.toast(U.t('Deleted 已刪除')); App.rerender(); },
      deleteConfirm: U.t('Delete this stop? 確定要刪除這個行程嗎？')
    });
  }

  function legsHtml(f) {
    return '<div class="flight-mini">' + f.legs.map(function (l, i) {
      return (i ? '<span class="transfer">' + esc(U.L(f.transfer, f.transferEn)) + '</span>' : '') +
        '<div class="leg"><div><div class="code">' + esc(l.from.code) + '</div><div class="t">' + esc(l.from.time) + '</div><div class="n">' + esc(U.L(l.from.name, l.from.en)) + '</div></div>' +
        '<div class="mid">' + esc(l.no) + '<span class="dash"></span>' + ic('plane', 14) + '</div>' +
        '<div class="end"><div class="code">' + esc(l.to.code) + '</div><div class="t">' + esc(l.to.time) + '</div><div class="n">' + esc(U.L(l.to.name, l.to.en)) + '</div></div></div>';
    }).join('') + '</div>';
  }
  function flightCard(day) {
    var f = day.date === T.flights.outbound.date ? T.flights.outbound : (day.date === T.flights['return'].date ? T.flights['return'] : null);
    if (!f) return '';
    return '<section class="section"><div class="section-title"><h2><span class="en-t">Flight</span> <span class="zh-sub">' + esc(f.label.split(' ')[1]) + '航班</span></h2><a class="small" href="#/transit/flights">' + U.t('Details 詳細') + '</a></div>' +
      '<article class="card card-pad">' + legsHtml(f) + '<div class="tiny" style="margin:10px 0 0">' + bi(T.flights.baggage, T.flights.baggageEn) + '</div>' +
      '<a class="btn btn-sm btn-soft" href="#/transit/flights/transfer" style="margin-top:10px">' + ic('plane', 14) + U.t('How to transfer in Hong Kong 香港怎麼轉機') + '</a></article></section>';
  }

  function stayCard(day) {
    if (day.date >= T.hotel.checkOut) return '';
    var h = T.hotel, c = h.cover;
    return '<section class="section">' +
      (c ? '<button class="stay-cover" data-hphoto="-1" aria-label="View photo 放大照片：' + esc(c.en) + '"><img src="' + esc(c.src) + '" alt="' + esc(c.en) + '" loading="lazy"><span class="cap"><b>' + esc(c.en) + '</b>' + (U.isEn() ? '' : '<span>' + esc(c.zh) + '</span>') + '</span></button>' : '') +
      '<article class="card card-pad stay-card' + (c ? ' with-cover' : '') + '"><span class="ic-round">' + ic('home', 20) + '</span>' +
      '<div style="flex:1;min-width:0"><span class="tag" style="font-size:10px">' + U.td('TONIGHT · 今晚住宿') + '</span><div style="font-weight:700;color:var(--purple);line-height:1.35;margin-top:4px">' + esc(h.name) + '</div>' +
      '<div class="tiny">' + bi(h.breakfast + ' · MRT Sukhumvit 3 號出口', h.breakfastEn + ' · MRT Sukhumvit Exit 3') + '</div></div>' +
      '<a class="map-link" href="' + esc(U.mapsUrl(h.mapQuery)) + '" target="_blank" rel="noopener" aria-label="' + U.t('Hotel map 飯店地圖') + '">' + ic('pin', 14) + U.t('Map 地圖') + '</a></article>' +
      (h.photos && h.photos.length ? '<div class="section-title" style="margin:14px 0 8px"><h3 class="gal-title"><span class="en-t">Inside the Hotel</span> <span class="zh-sub">飯店設施</span></h3><span class="tiny muted">' + U.t('Swipe 左右滑動') + ' →</span></div>' +
        '<div class="h-gallery" role="list">' + h.photos.map(function (p, i) {
          return '<button class="h-slide" role="listitem" data-hphoto="' + i + '" aria-label="' + U.t('View photo 放大照片：') + esc(p.en) + '"><span class="ph"><img src="' + esc(p.src) + '" alt="' + esc(p.en) + '" loading="lazy"></span>' +
            '<span class="txt"><b>' + esc(U.L(p.zh, p.en)) + '</b>' + bi(p.d, p.dEn) + '</span></button>';
        }).join('') + '</div>' : '') +
    '</section>';
  }

  function showHotelPhoto(i) {
    var h = T.hotel, p = i < 0 ? h.cover : h.photos[i];
    if (!p) return;
    U.openSheet(U.L(p.zh, p.en), '<div class="lightbox"><img src="' + esc(p.src) + '" alt="' + esc(p.en) + '"></div>' +
      ((p.d || p.dEn) ? '<div class="small" style="margin-top:10px">' + bi(p.d, p.dEn) + '</div>' : ''), { wide: true });
  }

  function travelInfo() {
    var open = S.get('home.infoOpen', false);
    var L = [['#/transit/flights', 'plane', 'Flights', '航班資訊'], ['#/transit', 'home', 'Hotel', '住宿・車站'],
      ['#/tools/tdac', 'note', 'Arrival Card', '電子入境卡 TDAC'], ['#/tools/bookings', 'lock', 'My Bookings', '重要預約'],
      ['#/tools/packing', 'suitcase', 'Packing List', '行前清單'], ['#/tools/emergency', 'sos', 'Emergency', '緊急聯絡']];
    return '<section class="collapse"><button data-info aria-expanded="' + open + '" aria-controls="travel-info">' +
        '<span class="collapse-title">' + ic('info', 18) + '<span class="en-t">Travel Info</span> <span class="zh-sub">旅遊資訊</span></span>' + ic('chevron', 18) + '</button>' +
      (open ? '<div class="quick-grid collapse-body" id="travel-info">' +
        L.map(function (l) { return '<a class="quick-link" href="' + l[0] + '">' + ic(l[1], 18) + '<span>' + (U.isEn() ? l[2] : l[3]) + '</span></a>'; }).join('') + '</div>' : '') +
    '</section>';
  }

  App.register('home', {
    render: function () {
      var sel = App.selectedDay(), day = T.days[sel], ns = App.nextStop(day);
      return dayHead(day) + dateStrip(sel) + travelInfo() + tdacCard(day) +
        nextStopCard(day) + planSection(day, ns) +
        flightCard(day) + stayCard(day);
    },
    bind: function (root) {
      var strip = root.querySelector('.date-strip'), on = strip && strip.querySelector('[aria-pressed="true"]');
      if (on) strip.scrollLeft = Math.max(0, on.offsetLeft - strip.clientWidth / 2 + on.clientWidth / 2);
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-pass')) PrivPhotos.openPass();
        else if (b.dataset.day) { App.selectDay(Number(b.dataset.day)); App.rerender(); }
        else if (b.dataset.done) {
          var now = App.toggleDone(b.dataset.done);
          var day = T.days[App.selectedDay()];
          if (now && App.dayProgress(day).complete) U.toast('Day ' + day.day + ' ' + U.t('done! 完成！印章已解鎖'));
          App.rerender();
        }
        else if (b.dataset.hphoto !== undefined) showHotelPhoto(Number(b.dataset.hphoto));
        else if (b.hasAttribute('data-editmode')) { editing = !editing; App.rerender(); }
        else if (b.dataset.move) { App.moveItem(T.days[App.selectedDay()], b.dataset.id, Number(b.dataset.move)); App.rerender(); }
        else if (b.dataset.edit) {
          var d1 = T.days[App.selectedDay()], found = App.dayItems(d1).filter(function (x) { return x.id === b.dataset.edit; })[0];
          if (found) stopForm(d1, found);
        }
        else if (b.dataset.del) {
          var d2 = T.days[App.selectedDay()], it2 = App.dayItems(d2).filter(function (x) { return x.id === b.dataset.del; })[0];
          if (it2 && confirm(U.isEn() ? 'Delete “' + (it2.en || it2.zh) + '”?' : '確定要刪除「' + it2.zh + '」嗎？')) { App.removeItem(d2, it2.id); U.toast('Deleted 已刪除'); App.rerender(); }
        }
        else if (b.hasAttribute('data-add')) stopForm(T.days[App.selectedDay()], null);
        else if (b.hasAttribute('data-reset')) {
          if (confirm(U.t('Reset this day to the original plan? Your added stops will be removed. 確定要還原這天的原本行程嗎？自己新增的卡片會被刪除。'))) { App.resetDay(T.days[App.selectedDay()]); U.toast(U.t('Reset 已還原')); App.rerender(); }
        }
        else if (b.hasAttribute('data-info')) { S.set('home.infoOpen', !S.get('home.infoOpen', false)); App.rerender(); }
      });
    }
  });
})();
