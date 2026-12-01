/* Transit：#/transit（住宿＋車站＋市區交通）、#/transit/flights（航班）——中英雙語 */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has, bi = U.bi;
  var H = T.hotel;

  function tabs(cur) {
    return '<div class="section"><div class="seg" role="tablist" aria-label="' + U.t('Transit tabs 交通分頁') + '">' +
      [['', 'Hotel & City', '住宿・市區'], ['flights', 'Flights', '航班']].map(function (t) {
        return '<button role="tab" aria-selected="' + (cur === t[0]) + '" data-go="transit' + (t[0] ? '/' + t[0] : '') + '">' + (U.isEn() ? t[1] : t[2]) + '</button>';
      }).join('') + '</div></div>';
  }

  function hotelCard() {
    var show = S.get('transit.driver', false);
    return '<section class="section"><div class="card-dark">' +
      '<span class="label">' + U.td('STAY · 住宿') + ' · ' + U.md(H.checkIn) + '–' + U.md(H.checkOut) + ' · ' + H.nights + ' ' + U.t('nights 晚') + '</span>' +
      '<h2 class="en-title" style="font-size:20px;margin-top:4px">' + esc(H.name) + '</h2>' +
      '<div class="tiny" style="opacity:.85">' + (U.isEn() ? '' : esc(H.zh) + ' · ') + esc(H.address) + '</div>' +
      '<div class="station-grid">' + H.stations.map(function (s) {
        return '<div><span class="l">' + s.line + '</span><span class="s">' + esc(s.name) + '</span><span class="e">' + esc(U.L(s.exit, s.exitEn)) + '</span></div>'; }).join('') + '</div>' +
      '<div class="btn-row" style="margin-top:12px"><button class="btn btn-ghost-light" data-driver aria-expanded="' + show + '">' + ic('chat', 16) + (show ? U.t('Hide 收起') : U.t('Show driver 給司機看')) + '</button>' +
        '<a class="btn btn-ghost-light" href="' + esc(U.mapsUrl(H.mapQuery)) + '" target="_blank" rel="noopener">' + ic('pin', 16) + U.t('Map 地圖') + '</a></div>' +
      (show ? '<div class="driver-card"><span class="tiny muted">' + U.t('Please take me to · 請帶我到') + '</span><span class="big">' + esc(H.name) + '</span>' +
        '<span class="small">' + esc(H.address) + '</span><span class="tiny muted">Sukhumvit Soi 15 · Tel ' + esc(H.phone) + '</span></div>' : '') +
    '</div></section>';
  }

  function row(en, zh, valHtml) { return '<dt>' + (U.isEn() ? en : zh) + '</dt><dd>' + valHtml + '</dd>'; }
  function hotelDetail() {
    return '<section class="section"><div class="section-title"><h2><span class="en-t">Stay Details</span> <span class="zh-sub">住宿資訊</span></h2></div>' +
      '<article class="card card-pad"><dl class="kv">' +
        row('Check-in', '入住', bi(U.md(H.checkIn) + '（日）' + H.checkInTime + ' 起', 'Sun ' + U.md(H.checkIn) + ', from ' + H.checkInTime)) +
        row('Check-out', '退房', bi(U.md(H.checkOut) + '（三）' + H.checkOutTime + ' 前', 'Wed ' + U.md(H.checkOut) + ', by ' + H.checkOutTime)) +
        row('Room', '房型', bi(H.room, H.roomEn)) +
        row('Breakfast', '早餐', bi(H.breakfast, H.breakfastEn)) +
        row('Rate', '房價', bi(H.rate, H.rateEn) + '<div class="tiny">' + bi(H.extraBed, H.extraBedEn) + '</div>') +
        row('Deposit', '訂金', bi(H.deposit, H.depositEn)) +
        row('Cancel', '取消', bi(H.cancel, H.cancelEn)) +
        row('Luggage', '行李', bi(H.luggage, H.luggageEn)) +
        row('To venue', '到會場', bi(H.toVenue, H.toVenueEn)) +
        row('Contact', '聯絡', '<a href="tel:' + esc(H.phone.replace(/\s/g, '')) + '">' + esc(H.phone) + '</a><br><a href="mailto:' + esc(H.email) + '" style="word-break:break-all">' + esc(H.email) + '</a>') +
      '</dl></article></section>' +
      '<section class="section"><div class="section-title"><h2><span class="en-t">Perks</span> <span class="zh-sub">住客福利</span></h2></div><div class="grid-2">' +
        H.perks.map(function (p, i) {
          return '<div class="info-tile"' + (i === 0 ? ' style="grid-column:span 2;background:var(--butter);border-color:var(--butter)"' : '') + '><b>' + esc(U.L(p.t, p.tEn)) + '</b>' + bi(p.d, p.dEn) + '</div>'; }).join('') +
      '</div></section>';
  }

  function modes() {
    var cur = S.get('transit.mode', 0), m = T.transit[cur] || T.transit[0];
    return '<section class="section"><div class="section-title"><h2><span class="en-t">Getting Around</span> <span class="zh-sub">市區交通</span></h2></div>' +
      '<div class="seg" role="tablist" aria-label="' + U.t('Transport 交通方式') + '">' + T.transit.map(function (t, i) {
        return '<button role="tab" aria-selected="' + (cur === i) + '" data-mode="' + i + '">' + esc(U.L(t.zh, t.en)) + '</button>'; }).join('') + '</div>' +
      '<div class="stack" style="margin-top:10px">' + m.cards.map(function (c) {
        return '<article class="card card-pad mode-card"><div class="section-title" style="margin-bottom:6px;align-items:flex-start"><h3>' + esc(U.t(c.title)) + '</h3><span class="tiny muted" style="text-align:right">' + esc(U.L(c.hours, c.hoursEn)) + '</span></div>' +
          c.lines.map(function (l) { return '<div class="list-row" style="padding:6px 0;border:0"><span class="dot">●</span>' + bi(l[0], l[1]) + '</div>'; }).join('') + '</article>';
      }).join('') + '</div>' +
      '<div class="tiny" style="margin:10px 2px 0">' + bi('資料來源：JW Hub「當地交通」。尖峰時段 7–9 點、17–19 點盡量避開。大會活動都有接駁車。',
        'Source: JW Hub “Local Transportation”. Try to avoid rush hours (7–9 AM, 5–7 PM). All convention activities have shuttle buses.') + '</div></section>';
  }

  function legs(f) {
    return f.legs.map(function (l, i) {
      return (i ? '<div style="text-align:center;margin:10px 0"><span class="transfer">' + esc(U.L(f.transfer, f.transferEn)) + '</span></div>' : '') +
        '<div class="leg"><div><div class="code">' + esc(l.from.code) + '</div><div class="t">' + esc(l.from.time) + '</div><div class="n">' + esc(U.L(l.from.name, l.from.en)) + '</div></div>' +
        '<div class="mid">' + esc(l.no) + '<span class="dash"></span>' + ic('plane', 14) + '</div>' +
        '<div class="end"><div class="code">' + esc(l.to.code) + '</div><div class="t">' + esc(l.to.time) + '</div><div class="n">' + esc(U.L(l.to.name, l.to.en)) + '</div></div></div>';
    }).join('');
  }
  // 什麼時候要到機場（和行程裡的「到機場」卡片同一筆資料）
  function airportTime(date) {
    var d = T.days[App.dayIndexByDate(date)], a = d && d.itinerary.filter(function (x) { return x.type === 'airport'; })[0];
    if (!a) return '';
    return '<div class="airport-time">' + ic('suitcase', 16) + '<span><b>' + (U.isEn() ? 'Be at the airport by ' + esc(a.time) : esc(a.time) + ' 前到機場') + '</b><br><span class="small">' + U.t('Suggested time 建議時間') + '</span></span></div>';
  }
  // 香港轉機怎麼走（同一張機票、行李直掛、不入境）
  function hkTransfer() {
    var H = T.flights.hkTransfer, o = T.flights.outbound, r = T.flights['return'];
    if (!H) return '';
    var time = function (f) { return '<div class="list-row"><span class="dot">●</span>' + bi(f.label.split(' ')[1] + '：' + f.transfer, f.label.split(' ')[0] + ': ' + f.transferEn) + '</div>'; };
    return '<section class="section" id="hk-transfer" style="scroll-margin-top:12px"><div class="section-title"><h2><span class="en-t">HK Transfer</span> <span class="zh-sub">香港轉機</span></h2></div>' +
      '<article class="card card-pad tdac-tips"><div class="small" style="margin:0 0 6px;color:var(--purple)"><b>' + U.t('Same ticket · Bags checked through · No immigration　同一張機票・行李直掛・不入境') + '</b></div>' +
      time(o) + time(r) +
      H.steps.map(function (x, i) { return '<div class="list-row"><span class="num">' + (i + 1) + '</span>' + bi(x.zh, x.en) + '</div>'; }).join('') +
      '<div class="list-row"><span class="dot">✕</span>' + bi(H.dont.zh, H.dont.en) + '</div></article></section>';
  }
  function flights() {
    var F = T.flights, e = App.priv('eticket');
    return [F.outbound, F['return']].map(function (f) {
      var d = T.days[App.dayIndexByDate(f.date)];
      return '<section class="section"><article class="ticket"><div class="ticket-band"><div style="display:flex;flex-direction:column"><span class="label">' + esc(U.isEn() ? f.label.split(' ')[0].toUpperCase() : f.label.split(' ')[1]) + '</span>' +
        '<span class="big">' + U.md(f.date) + ' ' + (d ? esc(U.L(d.weekday, d.wd)) : '') + '</span></div><span class="small">' + U.t('Cathay Pacific 國泰航空') + ' · ' + esc(f.duration) + '</span></div>' +
        '<div class="ticket-cut"></div><div class="ticket-body">' + airportTime(f.date) + legs(f) + '</div></article></section>';
    }).join('') + hkTransfer() +
    '<section class="section"><article class="card card-pad"><dl class="kv">' + row('Baggage', '行李', bi(F.baggage, F.baggageEn)) +
      row('E-ticket', '電子機票', e ? '<span style="white-space:pre-line">' + esc(e) + '</span>' : '<span class="tbd">' + U.t('Not filled in 還沒填') + '</span>') + '</dl>' +
      '<a class="btn btn-sm btn-soft" href="#/tools/bookings" style="margin-top:10px">' + ic('lock', 14) + U.t('Fill in at My Bookings 在 My Bookings 填寫') + '</a></article></section>' +
    '<section class="section"><article class="card card-pad"><b style="color:var(--purple)"><span class="en-t">Airport → Hotel</span> <span class="zh-sub" style="margin:0">機場到飯店</span></b>' +
      '<div class="small" style="margin:6px 0 0">' + bi('Airport Rail Link 到 Makkasan，步行到 MRT Phetchaburi，搭一站到 Sukhumvit（3 號出口）。或搭 Grab／計程車（走高速公路要付過路費）。',
        'Airport Rail Link to Makkasan, walk to MRT Phetchaburi, then one stop to Sukhumvit (Exit 3). Or take a Grab / taxi (expressway tolls extra).') +
      '<span class="tbd">' + U.t('TBC 待確認') + '</span></div></article></section>';
  }

  App.register('transit', {
    render: function (p) {
      var cur = p[0] === 'flights' ? 'flights' : '';
      return '<header class="page-head"><span class="tag">' + U.td('GETTING AROUND · 交通住宿') + '</span><h1>' + (cur ? 'Flights' : 'Stay &amp; Transit') + '</h1>' +
        '<span class="sub">' + (cur ? U.t('Cathay Pacific · via Hong Kong　國泰航空 · 香港轉機') : U.t('Hotel, nearest stations, getting around　飯店、最近車站、市區交通')) + '</span></header>' +
        tabs(cur) + (cur ? flights() : hotelCard() + hotelDetail() + modes());
    },
    bind: function (root, p) {
      // #/transit/flights/transfer：直接捲到「香港轉機」那一區
      if (p && p[0] === 'flights' && p[1] === 'transfer') {
        setTimeout(function () { var el = root.querySelector('#hk-transfer'); if (el) el.scrollIntoView({ block: 'start' }); }, 0);
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.go !== undefined) App.go(b.dataset.go);
        else if (b.hasAttribute('data-driver')) { S.set('transit.driver', !S.get('transit.driver', false)); App.rerender(); }
        else if (b.dataset.mode) { S.set('transit.mode', Number(b.dataset.mode)); App.rerender(); }
      });
    }
  });
})();
