/* Transit：#/transit（住宿＋車站＋市區交通）、#/transit/flights（航班） */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has;
  var H = T.hotel;

  function tabs(cur) {
    return '<div class="section"><div class="seg" role="tablist" aria-label="交通分頁">' +
      [['', 'Hotel & City', '住宿・市區'], ['flights', 'Flights', '航班']].map(function (t) {
        return '<button role="tab" aria-selected="' + (cur === t[0]) + '" data-go="transit' + (t[0] ? '/' + t[0] : '') + '">' + t[1] + '<small>' + t[2] + '</small></button>';
      }).join('') + '</div></div>';
  }

  function hotelCard() {
    var show = S.get('transit.driver', false);
    return '<section class="section"><div class="card-dark">' +
      '<span class="label">STAY · 住宿 · ' + U.md(H.checkIn) + '–' + U.md(H.checkOut) + '（' + H.nights + ' 晚）</span>' +
      '<h2 class="en-title" style="font-size:20px;margin-top:4px">' + esc(H.name) + '</h2>' +
      '<div class="tiny" style="opacity:.85">' + esc(H.zh) + ' · ' + esc(H.address) + '</div>' +
      '<div class="station-grid">' + H.stations.map(function (s) {
        return '<div><span class="l">' + s.line + '</span><span class="s">' + esc(s.name) + '</span><span class="e">' + esc(s.exit) + '</span></div>'; }).join('') + '</div>' +
      '<div class="btn-row" style="margin-top:12px"><button class="btn btn-ghost-light" data-driver aria-expanded="' + show + '">' + ic('chat', 16) + (show ? '收起' : '給司機看') + '</button>' +
        '<a class="btn btn-ghost-light" href="' + esc(U.mapsUrl(H.mapQuery)) + '" target="_blank" rel="noopener">' + ic('pin', 16) + 'Map</a></div>' +
      (show ? '<div class="driver-card"><span class="tiny muted">Please take me to · 請帶我到</span><span class="big">' + esc(H.name) + '</span>' +
        '<span class="small">' + esc(H.address) + '</span><span class="tiny muted">Sukhumvit Soi 15 · Tel ' + esc(H.phone) + '</span></div>' : '') +
    '</div></section>';
  }

  function hotelDetail() {
    return '<section class="section"><div class="section-title"><h2>Stay Details <span class="zh-sub">住宿資訊</span></h2></div>' +
      '<article class="card card-pad"><dl class="kv">' +
        '<dt>入住</dt><dd>' + U.md(H.checkIn) + '（日）' + esc(H.checkInTime) + ' 起</dd>' +
        '<dt>退房</dt><dd>' + U.md(H.checkOut) + '（三）' + esc(H.checkOutTime) + ' 前</dd>' +
        '<dt>房型</dt><dd>' + esc(H.room) + '</dd>' +
        '<dt>早餐</dt><dd>' + esc(H.breakfast) + '</dd>' +
        '<dt>房價</dt><dd>' + esc(H.rate) + '<br><span class="tiny muted">' + esc(H.extraBed) + '</span></dd>' +
        '<dt>訂金</dt><dd>' + esc(H.deposit) + '</dd>' +
        '<dt>取消</dt><dd>' + esc(H.cancel) + '</dd>' +
        '<dt>行李</dt><dd>' + esc(H.luggage) + '</dd>' +
        '<dt>到會場</dt><dd>' + esc(H.toVenue) + '</dd>' +
        '<dt>聯絡</dt><dd><a href="tel:' + esc(H.phone.replace(/\s/g, '')) + '">' + esc(H.phone) + '</a><br><a href="mailto:' + esc(H.email) + '" style="word-break:break-all">' + esc(H.email) + '</a></dd>' +
      '</dl></article></section>' +
      '<section class="section"><div class="section-title"><h2>Perks <span class="zh-sub">住客福利</span></h2></div><div class="grid-2">' +
        H.perks.map(function (p, i) {
          return '<div class="info-tile"' + (i === 0 ? ' style="grid-column:span 2;background:var(--butter);border-color:var(--butter)"' : '') + '><b>' + esc(p.t) + '</b><span>' + esc(p.d) + '</span></div>'; }).join('') +
      '</div></section>';
  }

  function modes() {
    var cur = S.get('transit.mode', 0), m = T.transit[cur] || T.transit[0];
    return '<section class="section"><div class="section-title"><h2>Getting Around <span class="zh-sub">市區交通</span></h2></div>' +
      '<div class="seg" role="tablist" aria-label="交通方式">' + T.transit.map(function (t, i) {
        return '<button role="tab" aria-selected="' + (cur === i) + '" data-mode="' + i + '">' + t.en + '<small>' + t.zh + '</small></button>'; }).join('') + '</div>' +
      '<div class="stack" style="margin-top:10px">' + m.cards.map(function (c) {
        return '<article class="card card-pad mode-card"><div class="section-title" style="margin-bottom:6px"><h3>' + esc(c.title) + '</h3><span class="tiny muted">' + esc(c.hours) + '</span></div>' +
          c.lines.map(function (l) { return '<div class="list-row" style="padding:5px 0;border:0"><span class="dot">●</span><span>' + esc(l) + '</span></div>'; }).join('') + '</article>';
      }).join('') + '</div>' +
      '<p class="tiny muted" style="margin:10px 2px 0">資料來源：JW Hub「當地交通」。尖峰時段 7–9 點、17–19 點盡量避開。大會活動都有接駁車。</p></section>';
  }

  function legs(f) {
    return f.legs.map(function (l, i) {
      return (i ? '<div style="text-align:center;margin:10px 0"><span class="transfer">' + esc(f.transfer) + ' · 行李直掛</span></div>' : '') +
        '<div class="leg"><div><div class="code">' + esc(l.from.code) + '</div><div class="t">' + esc(l.from.time) + '</div><div class="n">' + esc(l.from.name) + '</div></div>' +
        '<div class="mid">' + esc(l.no) + '<span class="dash"></span>' + ic('plane', 14) + '</div>' +
        '<div class="end"><div class="code">' + esc(l.to.code) + '</div><div class="t">' + esc(l.to.time) + '</div><div class="n">' + esc(l.to.name) + '</div></div></div>';
    }).join('');
  }
  function flights() {
    var F = T.flights, e = App.priv('eticket');
    return [F.outbound, F['return']].map(function (f) {
      var d = T.days[App.dayIndexByDate(f.date)];
      return '<section class="section"><article class="ticket"><div class="ticket-band"><div style="display:flex;flex-direction:column"><span class="label">' + esc(f.label.toUpperCase()) + '</span>' +
        '<span class="big">' + U.md(f.date) + ' ' + (d ? d.wd : '') + '</span></div><span class="small">Cathay Pacific · ' + esc(f.duration) + '</span></div>' +
        '<div class="ticket-cut"></div><div class="ticket-body">' + legs(f) + '</div></article></section>';
    }).join('') +
    '<section class="section"><article class="card card-pad"><dl class="kv"><dt>行李</dt><dd>' + esc(F.baggage) + '</dd>' +
      '<dt>電子機票</dt><dd>' + (e ? '<span style="white-space:pre-line">' + esc(e) + '</span>' : '<span class="tbd">還沒填</span>') + '</dd></dl>' +
      '<a class="btn btn-sm btn-soft" href="#/tools/bookings" style="margin-top:10px">' + ic('lock', 14) + '在 My Bookings 填寫</a></article></section>' +
    '<section class="section"><article class="card card-pad"><b style="color:var(--purple)">Airport → Hotel 機場到飯店</b>' +
      '<p class="small" style="margin:6px 0 0">Airport Rail Link 到 Makkasan，步行到 MRT Phetchaburi，搭一站到 Sukhumvit（3 號出口）。或搭 Grab／計程車（走高速公路要付過路費）。實際怎麼走<span class="tbd">待確認</span></p></article></section>';
  }

  App.register('transit', {
    render: function (p) {
      var cur = p[0] === 'flights' ? 'flights' : '';
      return '<header class="page-head"><span class="tag">GETTING AROUND · 交通住宿</span><h1>' + (cur ? 'Flights' : 'Stay & Transit') + '</h1>' +
        '<span class="sub">' + (cur ? '國泰航空 · 香港轉機' : '飯店、最近車站、市區交通') + '</span></header>' +
        tabs(cur) + (cur ? flights() : hotelCard() + hotelDetail() + modes());
    },
    bind: function (root) {
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.go !== undefined) App.go(b.dataset.go);
        else if (b.hasAttribute('data-driver')) { S.set('transit.driver', !S.get('transit.driver', false)); App.rerender(); }
        else if (b.dataset.mode) { S.set('transit.mode', Number(b.dataset.mode)); App.rerender(); }
      });
    }
  });
})();
