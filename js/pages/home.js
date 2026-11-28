/* Itinerary：當日主題＋天氣 → 日期列 → Travel Info（可收合）→ 下一站 → 今日行程 → 航班/住宿 */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has;
  var TYPE_ICON = { flight: 'plane', bus: 'bus', event: 'hall', free: 'compass', hotel: 'home' };

  function dayHead(day) {
    var w = App.weather(day);
    return '<header class="day-head"><div class="grow"><span class="hand">Day ' + day.day + ' · ' + day.wd + '</span><h1>' + esc(day.en) + '</h1><span class="zh">' + esc(day.zh) + '</span>' +
        '<span class="tiny muted">' + U.dotDate(day.date) + '（' + esc(day.weekday) + '）</span></div>' +
      '<a class="weather-mini" href="#/tools/weather" aria-label="天氣：' + esc(w.status + ' ' + w.temp) + '">' + ic(w.icon || 'sun', 20) +
        '<span>' + esc(w.status) + '</span><b>' + esc(w.temp) + '</b>' + (has(w.rain) ? '<span>降雨 ' + esc(w.rain) + '</span>' : '') + '</a></header>';
  }

  function dateStrip(sel) {
    var today = U.todayISO();
    return '<nav class="date-strip" aria-label="選擇日期">' + T.days.map(function (d, i) {
      var isT = d.date === today;
      return '<button class="date-chip' + (isT ? ' today' : '') + '" data-day="' + i + '" aria-pressed="' + (i === sel) + '" aria-label="Day ' + d.day + '，' + U.md(d.date) + ' ' + d.weekday + (isT ? '（今天）' : '') + '">' +
        '<span class="d">DAY ' + d.day + '</span><span class="m">' + U.md(d.date) + '</span><span class="w">' + d.wd + '</span></button>';
    }).join('') + '</nav>';
  }

  function nextStopCard(day) {
    var ns = App.nextStop(day);
    if (!ns) return '';
    if (!ns.item) return '<section class="next-stop card-dark done"><div class="ns-main"><span class="label">ALL DONE · 今日完成</span>' +
      '<div class="name">今天的行程都完成了！</div><div class="en">印章已解鎖，去寫寫今天吧</div></div>' +
      '<div class="ns-actions"><a class="ns-btn" href="#/memories/day/' + day.day + '">' + ic('note', 16) + '<span>日記</span></a></div></section>';
    var it = ns.item, nav = App.navUrl(it), code = it.lock ? App.priv(it.lock) : '';
    return '<section class="next-stop card-dark" aria-label="' + esc(ns.label) + '"><div class="ns-main">' +
      '<span class="label">NEXT · ' + esc(ns.label) + (has(it.time) ? ' · ' + esc(it.time) : '') + '</span>' +
      '<div class="name">' + esc(it.zh) + '</div><div class="en">' + esc(it.en) + (code ? ' · 車次 ' + esc(code) : '') + '</div>' +
      (ns.late ? '<div class="warn">已過預定時間，完成了記得按完成</div>' : '') + '</div>' +
      '<div class="ns-actions">' +
        (nav ? '<a class="ns-btn" href="' + esc(nav) + '" target="_blank" rel="noopener" aria-label="導航到 ' + esc(it.zh) + '">' + ic('nav', 16) + '<span>Map</span></a>' : '') +
        (App.isToday(day) ? '<button class="ns-btn light" data-done="' + it.id + '" aria-label="完成：' + esc(it.zh) + '">' + ic('check', 16) + '<span>Done</span></button>' : '') +
      '</div></section>';
  }

  function item(it, i, ns, day) {
    var done = App.isDone(it.id), isNext = ns && ns.item && ns.item.id === it.id && App.isToday(day);
    var code = it.lock ? App.priv(it.lock) : '', map = App.mapUrl(it);
    return '<li class="tl-item' + (done ? ' is-done' : '') + (isNext ? ' is-next' : '') + '">' +
      '<div class="tl-rail"><span class="tl-time">' + (has(it.time) ? esc(it.time) : '<span class="ic-round" style="width:28px;height:28px">' + ic(TYPE_ICON[it.type] || 'pin', 14) + '</span>') + '</span><span class="tl-line"></span></div>' +
      '<article class="tl-card"><div class="tl-top"><div class="tl-main"><span class="tl-name">' + esc(it.zh) + '</span><span class="tl-en">' + esc(it.en) + '</span></div>' +
        '<button class="check-btn" data-done="' + it.id + '" aria-pressed="' + done + '" aria-label="' + (done ? '取消完成：' : '標記完成：') + esc(it.zh) + '">' + ic('check', 16) + '</button></div>' +
        (has(it.note) ? '<p class="tl-note">' + esc(it.note) + '</p>' : '') +
        ((it.lock || it.tbd || map) ? '<div class="tl-foot">' +
          (it.lock ? '<button class="lock-chip' + (code ? ' filled' : '') + '" data-lock="' + esc(it.lock) + '">' + ic('lock', 13) + (code ? '車次 ' + esc(code) : '填入車次代碼') + '</button>' : '') +
          (it.tbd ? '<span class="tbd">待確認</span>' : '') +
          (map ? '<a class="map-link" href="' + esc(map) + '" target="_blank" rel="noopener">' + ic('pin', 13) + 'Map</a>' : '') +
        '</div>' : '') +
      '</article></li>';
  }

  function legsHtml(f) {
    return '<div class="flight-mini">' + f.legs.map(function (l, i) {
      return (i ? '<span class="transfer">' + esc(f.transfer) + '</span>' : '') +
        '<div class="leg"><div><div class="code">' + esc(l.from.code) + '</div><div class="t">' + esc(l.from.time) + '</div><div class="n">' + esc(l.from.name) + '</div></div>' +
        '<div class="mid">' + esc(l.no) + '<span class="dash"></span>' + ic('plane', 14) + '</div>' +
        '<div class="end"><div class="code">' + esc(l.to.code) + '</div><div class="t">' + esc(l.to.time) + '</div><div class="n">' + esc(l.to.name) + '</div></div></div>';
    }).join('') + '</div>';
  }
  function flightCard(day) {
    var f = day.date === T.flights.outbound.date ? T.flights.outbound : (day.date === T.flights['return'].date ? T.flights['return'] : null);
    if (!f) return '';
    return '<section class="section"><div class="section-title"><h2>Flight <span class="zh-sub">' + esc(f.label.split(' ')[1]) + '航班</span></h2><a class="small" href="#/transit/flights">詳細</a></div>' +
      '<article class="card card-pad">' + legsHtml(f) + '<p class="tiny muted" style="margin:10px 0 0">' + esc(T.flights.baggage) + '</p></article></section>';
  }

  function stayCard(day) {
    if (day.date >= T.hotel.checkOut) return '';
    var h = T.hotel;
    return '<section class="section"><article class="card card-pad stay-card"><span class="ic-round">' + ic('home', 20) + '</span>' +
      '<div style="flex:1;min-width:0"><span class="tag" style="font-size:10px">TONIGHT · 今晚住宿</span><div style="font-weight:700;color:var(--purple);line-height:1.35;margin-top:4px">' + esc(h.name) + '</div>' +
      '<div class="tiny muted">' + esc(h.breakfast) + ' · MRT Sukhumvit 3 號出口</div></div>' +
      '<a class="map-link" href="' + esc(U.mapsUrl(h.mapQuery)) + '" target="_blank" rel="noopener" aria-label="飯店地圖">' + ic('pin', 14) + 'Map</a></article></section>';
  }

  function travelInfo() {
    var open = S.get('home.infoOpen', false);
    var L = [['#/transit/flights', 'plane', 'Flights', '航班資訊'], ['#/transit', 'home', 'Hotel', '住宿・車站'],
      ['#/tools/bookings', 'lock', 'My Bookings', '重要預約'], ['#/tools/emergency', 'sos', 'Emergency', '緊急聯絡']];
    return '<section class="collapse"><button data-info aria-expanded="' + open + '" aria-controls="travel-info">' +
        '<span class="collapse-title">' + ic('info', 18) + 'Travel Info <span class="zh-sub">旅遊資訊</span></span>' + ic('chevron', 18) + '</button>' +
      (open ? '<div class="quick-grid collapse-body" id="travel-info">' +
        L.map(function (l) { return '<a class="quick-link" href="' + l[0] + '">' + ic(l[1], 18) + '<span>' + l[2] + '<small>' + l[3] + '</small></span></a>'; }).join('') + '</div>' : '') +
    '</section>';
  }

  function lockForm(key) {
    var f = T.privateFields.filter(function (x) { return x.key === key; })[0] || { key: key, label: '車次代碼', type: 'text' };
    U.form({ title: f.label, submitLabel: '儲存在這支手機',
      fields: [{ name: 'v', label: f.label, type: f.type, value: App.priv(key), placeholder: '例如 MyPass 上的活動小組代碼', help: '只存在這支手機，不會上傳。' }],
      onSave: function (o) { App.setPriv(key, o.v); U.toast(o.v ? '已儲存' : '已清除'); App.rerender(); } });
  }

  App.register('home', {
    render: function () {
      var sel = App.selectedDay(), day = T.days[sel], ns = App.nextStop(day), p = App.dayProgress(day);
      return dayHead(day) + dateStrip(sel) + travelInfo() +
        nextStopCard(day) +
        '<section class="section"><div class="section-title"><h2>Today\'s Plan <span class="zh-sub">今日行程</span></h2><span class="tiny muted">' + p.done + ' / ' + p.total + ' 完成</span></div>' +
          '<ol class="timeline">' + day.itinerary.map(function (it, i) { return item(it, i, ns, day); }).join('') + '</ol></section>' +
        flightCard(day) + stayCard(day);
    },
    bind: function (root) {
      var strip = root.querySelector('.date-strip'), on = strip && strip.querySelector('[aria-pressed="true"]');
      if (on) strip.scrollLeft = Math.max(0, on.offsetLeft - strip.clientWidth / 2 + on.clientWidth / 2);
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.day) { App.selectDay(Number(b.dataset.day)); App.rerender(); }
        else if (b.dataset.done) {
          var now = App.toggleDone(b.dataset.done);
          var day = T.days[App.selectedDay()];
          if (now && App.dayProgress(day).complete) U.toast('Day ' + day.day + ' 完成！印章已解鎖');
          App.rerender();
        }
        else if (b.dataset.lock) lockForm(b.dataset.lock);
        else if (b.hasAttribute('data-info')) { S.set('home.infoOpen', !S.get('home.infoOpen', false)); App.rerender(); }
      });
    }
  });
})();
