/* Convention：票券 → 三天上車時間 → 午餐菜單 → FM 傳譯、大會歌曲 → 貼心提醒（全部中英雙語） */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has, bi = U.bi;
  var V = T.venue;

  function ticket() {
    var url = App.priv('ticketUrl'), hasPhoto = window.PrivPhotos && PrivPhotos.has('ticketUrl');
    return '<section class="section"><article class="ticket">' +
      '<div class="ticket-band"><div style="display:flex;flex-direction:column"><span class="label">' + U.td('ADMISSION · 入場票券') + '</span><span class="big">' + esc(V.dates) + '</span>' + (U.isEn() ? '' : '<span class="tiny" style="opacity:.85">12/11（五）– 12/13（日）</span>') + '</div><span class="big">' + esc(V.time) + '</span></div>' +
      '<div class="ticket-cut"></div><div class="ticket-body">' +
        '<div style="display:flex;gap:10px;align-items:flex-start"><span class="ic-round" style="width:34px;height:34px">' + ic('pin', 16) + '</span>' +
        '<div><b style="color:var(--purple)">' + esc(U.L(V.zh, V.name)) + '</b><div class="tiny muted">' + esc(V.address) + '</div></div></div>' +
        '<div class="btn-row">' +
          (hasPhoto ? '<button class="btn btn-soft" data-ticketphoto>' + ic('lock', 15) + U.t('My Ticket 我的票券') + '</button>'
            : url ? '<a class="btn btn-soft" href="' + esc(url) + '" target="_blank" rel="noopener">' + ic('lock', 15) + U.t('My Ticket 我的票券') + '</a>'
            : '<a class="btn btn-soft" href="#/tools/bookings">' + ic('lock', 15) + U.t('Add Ticket 加入票券') + '</a>') +
          '<a class="btn btn-primary" href="' + esc(U.mapsUrl(V.mapQuery)) + '" target="_blank" rel="noopener">' + ic('pin', 15) + U.t('Map 地圖') + '</a></div>' +
      '</div></article></section>';
  }

  function schedule() {
    var days = T.days.filter(function (d) { return /^Convention/.test(d.en); });
    return '<section class="section"><div class="section-title"><h2><span class="en-t">Shuttle</span> <span class="zh-sub">三天接駁</span></h2></div><div class="card card-pad">' +
      days.map(function (d) {
        var pick = d.itinerary[0], back = d.itinerary.filter(function (x) { return x.en === 'Depart for hotel'; })[0];
        var code = pick.code || '';
        return '<div class="list-row" style="align-items:flex-start"><b style="color:var(--purple);width:64px;flex:none">' + U.md(d.date) + ' ' + esc(U.L(d.weekday.replace('週', ''), d.wd)) + '</b>' +
          '<span style="flex:1">' + bi(esc(pick.time) + ' 飯店上車 · ' + (back ? back.time : '') + ' 會場回程', pick.time + ' pick-up at hotel · ' + (back ? back.time : '') + ' bus back') +
          (code ? '<span class="tiny muted">' + U.t('Group code 團體代碼') + ' ' + esc(code) + '</span>' : '') + '</span></div>';
      }).join('') + '<div class="tiny" style="margin:6px 0 0">' +
      bi('都在 Mövenpick 大廳上車。JW Hub 行程寫到 19:59，實際回到飯店的時間以現場為準。', 'All pick-ups are at the Mövenpick lobby. JW Hub lists each day until 7:59 PM; the actual return time depends on the day.') + '</div></div></section>';
  }

  function lunch() {
    var d = S.get('conv.lunchDay', 0), k = S.get('conv.lunchKind', 'std'), L = T.convention.lunch[d], list = L[k], zh = L[k + 'Zh'] || [];
    return '<section class="section"><div class="section-title"><h2><span class="en-t">Lunch Menu</span> <span class="zh-sub">三天午餐菜單</span></h2></div>' +
      '<div class="seg" role="tablist" aria-label="' + U.t('Convention day 大會第幾天') + '">' + [0, 1, 2].map(function (i) {
        return '<button role="tab" aria-selected="' + (d === i) + '" data-lday="' + i + '">' + U.t('Day 第') + (U.isEn() ? ' ' : '') + (i + 1) + (U.isEn() ? '' : '天') + '<small>12/' + (11 + i) + '</small></button>'; }).join('') + '</div>' +
      '<div class="chips" style="margin-top:10px;margin-bottom:4px">' + [['std', U.t('Standard 一般')], ['veg', U.t('Vegetarian 素食')]].map(function (x) {
        return '<button class="chip" aria-pressed="' + (k === x[0]) + '" data-lkind="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="card card-pad">' + list.map(function (n, i) { return '<div class="list-row"><span class="dot">●</span>' + bi(zh[i], n) + '</div>'; }).join('') +
      '<div class="tiny" style="margin:8px 0 0">' + bi('全部無麩質。用歡迎包裡的餐券領取，攤位服務到 13:00。對食材有疑問可以問 Food Information 志願人員。',
        'All meals are gluten-free. Use the meal ticket in your welcome pack; stalls serve until 1:00 PM. Ask a Food Information volunteer about ingredients.') + '</div></div></section>';
  }

  function infoTiles() {
    return '<section class="section"><div class="grid-2">' +
      '<div class="info-tile"><span class="ic-round">' + ic('headphones', 18) + '</span><b>' + U.t('FM Interpretation 英文即時傳譯') + '</b>' +
        bi('88–107 MHz。自備 FM 收音機和耳機，頻率之後公布。', '88–107 MHz. Bring your own FM radio and earphones; the frequency will be announced.') + '</div>' +
      '<div class="info-tile"><span class="ic-round yellow">' + ic('music', 18) + '</span><b>' + U.t('A Smile Is a Gift 大會特別歌曲〈微笑，送給彼此的禮物〉') + '</b>' +
        bi('每天聽一聽、練一練（JW Hub 最新消息）。', 'The special convention song. Listen and practice a little each day (JW Hub news).') + '</div>' +
      '</div></section>';
  }

  function tips() {
    var open = S.get('conv.tip', 0);
    return '<section class="section"><div class="section-title"><h2><span class="en-t">Good to Know</span> <span class="zh-sub">貼心提醒</span></h2></div>' +
      T.convention.tips.map(function (t, i) {
        var o = open === i;
        return '<div class="acc"><button data-tip="' + i + '" aria-expanded="' + o + '" aria-controls="tip-' + i + '"><span><b>' + esc(U.L(t.zh, t.en)) + '</b></span>' + ic('chevron', 18) + '</button>' +
          (o ? '<div class="acc-body" id="tip-' + i + '">' + bi(t.body, t.bodyEn, 'div') + '</div>' : '') + '</div>';
      }).join('') + '</section>';
  }

  App.register('convention', {
    render: function () {
      return '<header class="page-head"><span class="tag">' + U.td('THE CONVENTION · 國際大會') + '</span><h1>Highlights in the Land of Smiles</h1>' +
        '<span class="sub">' + (U.isEn() ? 'Fri 11 – Sun 13 Dec' : '在微笑之國的亮點　12/11（五）– 12/13（日）') + '</span></header>' +
        ticket() + schedule() + lunch() + infoTiles() + tips();
    },
    bind: function (root) {
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.lday) { S.set('conv.lunchDay', Number(b.dataset.lday)); App.rerender(); }
        else if (b.dataset.lkind) { S.set('conv.lunchKind', b.dataset.lkind); App.rerender(); }
        else if (b.dataset.tip) { var i = Number(b.dataset.tip); S.set('conv.tip', S.get('conv.tip', 0) === i ? -1 : i); App.rerender(); }
        else if (b.hasAttribute('data-ticketphoto')) PrivPhotos.show('ticketUrl', 0);
      });
    }
  });
})();
