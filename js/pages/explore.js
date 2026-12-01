/* Explore：曼谷散策，分類篩選、♡ 想去、✓ 去過 */
(function () {
  'use strict';
  var T = TRIP, U = UI, S = Store, ic = U.icon, esc = U.esc, has = U.has, bi = U.bi;
  var CATS = [['all', 'All 全部'], ['saved', '♡ Saved 想去'], ['cafe', 'Café 咖啡'], ['shop', 'Shopping 購物'], ['culture', 'Culture 藝文'], ['eat', 'Eat & Relax 吃・按摩'], ['sky', 'Rooftop 夜景']];
  var LABEL = { cafe: 'CAFÉ', shop: 'SHOPPING', culture: 'CULTURE', eat: 'EAT & RELAX', sky: 'ROOFTOP' };

  function fav() { return S.get('explore.fav', {}); }
  function visited() { return S.get('explore.visited', {}); }

  var NOTE = { area: 'Nearby 周邊街景', illus: 'Sample photo 示意照' };
  /* 照片：Wikimedia Commons 自由授權圖，載入失敗時改顯示分類色塊 */
  function photo(p) {
    if (!p.photo) return '<div class="place-photo empty-photo" aria-hidden="true"><span>' + LABEL[p.cat] + '</span></div>';
    var file = encodeURIComponent(p.photo);
    return '<figure class="place-photo">' +
      '<img src="https://commons.wikimedia.org/wiki/Special:FilePath/' + file + '?width=800" alt="' + esc(p.name) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'empty-photo\');this.remove()">' +
      (p.photoType ? '<span class="photo-note">' + NOTE[p.photoType] + '</span>' : '') +
      '<a class="photo-credit" href="https://commons.wikimedia.org/wiki/File:' + file + '" target="_blank" rel="noopener">Photo · Wikimedia Commons</a>' +
    '</figure>';
  }

  /* 詳細內容（彈出視窗用） */
  function detail(p) {
    var f = !!fav()[p.id], v = !!visited()[p.id];
    return '<article class="place has-photo place-detail">' + photo(p) + '<div class="place-body">' +
      '<div class="place-top"><div style="min-width:0;display:flex;flex-direction:column"><span class="cat">' + LABEL[p.cat] + '</span><span class="name">' + esc(p.name) + '</span><span class="zh">' + esc(p.zh) + '</span></div>' +
        '<button class="fav-btn" data-fav="' + p.id + '" aria-pressed="' + f + '" aria-label="' + (f ? 'Remove from Saved 從想去清單移除' : 'Save 加入想去清單') + '：' + esc(p.name) + '">' + ic('heart', 19) + '</button></div>' +
      (has(p.desc) ? '<div class="desc">' + bi(p.desc, p.descEn) + '</div>' : '') +
      (p.go ? '<div class="go-box"><span class="go-label">' + ic('bus', 14) + 'How to get there 怎麼去</span><b>' + esc(p.go.route) + (p.go.routeEn ? '<span class="route-en" lang="en">' + esc(p.go.routeEn) + '</span>' : '') + '</b>' + bi(p.go.tip, p.go.tipEn) + '</div>' : '') +
      ((has(p.hours) || has(p.price)) ? '<div class="meta">' + (has(p.hours) ? '<span class="pill lav">' + esc(p.hours) + '</span>' + (p.hoursEn && p.hoursEn !== p.hours ? '<span class="pill lav" lang="en">' + esc(p.hoursEn) + '</span>' : '') : '') + (has(p.price) ? '<span class="pill yellow">' + esc(p.priceEn ? p.priceEn + ' ' + p.price : p.price) + '</span>' : '') + '</div>' : '') +
      '<div class="btn-row" style="margin-top:4px"><a class="btn btn-sm btn-soft" href="' + esc(p.map) + '" target="_blank" rel="noopener">' + ic('pin', 14) + 'Google Maps</a>' +
        '<button class="btn btn-sm" data-visit="' + p.id + '" aria-pressed="' + v + '">' + ic('check', 14) + (v ? 'Visited 去過了' : 'Mark visited 標記去過') + '</button></div>' +
    '</div></article>';
  }

  /* 小卡：一排兩張，點卡片開詳細 */
  function mini(p) {
    var f = !!fav()[p.id], v = !!visited()[p.id];
    var img = p.photo
      ? '<img src="https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(p.photo) + '?width=480" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'empty-photo\');this.remove()">'
      : '';
    return '<article class="mini-card' + (v ? ' is-visited' : '') + '">' +
      '<button class="mini-open" data-open="' + p.id + '" aria-label="' + esc(p.name + ' ' + p.zh) + '：Details 看詳細">' +
        '<span class="mini-photo' + (p.photo ? '' : ' empty-photo') + '">' + img +
          (v ? '<span class="mini-visited">' + ic('check', 12) + 'Visited 去過</span>' : '') +
          (p.photoType ? '<span class="mini-note">' + NOTE[p.photoType] + '</span>' : '') + '</span>' +
        '<span class="mini-body"><span class="cat">' + LABEL[p.cat] + '</span>' +
          '<span class="name">' + esc(p.name) + '</span><span class="zh">' + esc(p.zh) + '</span>' +
          (has(p.go && p.go.route) ? '<span class="mini-route">' + ic('bus', 12) + '<span>' + esc(p.go.routeEn ? p.go.route.split(' · ')[0] : p.go.route) + '</span></span>' : '') +
        '</span></button>' +
      '<button class="fav-btn mini-fav" data-fav="' + p.id + '" aria-pressed="' + f + '" aria-label="' + (f ? 'Remove from Saved 從想去清單移除' : 'Save 加入想去清單') + '：' + esc(p.name) + '">' + ic('heart', 16) + '</button>' +
    '</article>';
  }

  function toggle(key, id) { S.update(key, {}, function (f) { f[id] = !f[id]; if (!f[id]) delete f[id]; }); }

  function openDetail(id) {
    var p = T.places.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var root = U.openSheet('Place details 地點介紹', detail(p), { wide: true });
    var body = root.querySelector('.sheet-body');
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.fav) toggle('explore.fav', b.dataset.fav);
      else if (b.dataset.visit) toggle('explore.visited', b.dataset.visit);
      else return;
      body.innerHTML = detail(p);
      App.rerender();
    });
  }

  App.register('explore', {
    render: function () {
      var cat = S.get('explore.cat', 'all'), F = fav();
      var list = T.places.filter(function (p) { return cat === 'all' || (cat === 'saved' ? F[p.id] : p.cat === cat); });
      return '<header class="page-head"><span class="tag">BANGKOK WALKS · 曼谷散策</span><h1>Explore Bangkok</h1>' +
          '<span class="sub">Pick a place for the free day or an evening after the convention.<br>自由活動日、大會後的晚上，挑一個去走走</span></header>' +
        '<div class="section" style="margin-bottom:12px"><div class="go-start">' + ic('home', 16) + '<span class="bi"><span class="bi-zh">從飯店出發：走路約 10 分，或搭飯店免費嘟嘟車到 <b>BTS Asoke</b>／<b>MRT Sukhumvit</b>（兩站相通）。BTS 用現金或 Rabbit 卡，MRT 可直接刷信用卡。</span><span class="bi-en" lang="en">From the hotel: walk about 10 min, or take the free hotel tuk-tuk to <b>BTS Asoke</b> / <b>MRT Sukhumvit</b> (connected). BTS takes cash or a Rabbit card; MRT takes credit cards at the gate.</span></span></div></div>' +
        '<div class="section" style="margin-bottom:12px"><div class="chips" role="group" aria-label="Category 分類">' + CATS.map(function (c) {
          var n = c[0] === 'saved' ? Object.keys(F).length : 0;
          return '<button class="chip" data-cat="' + c[0] + '" aria-pressed="' + (cat === c[0]) + '">' + c[1] + (n ? ' · ' + n : '') + '</button>'; }).join('') + '</div></div>' +
        '<p class="mini-hint">Tap a card for details · 點卡片看交通和營業時間</p>' +
        '<div class="section">' + (list.length ? '<div class="mini-grid">' + list.map(mini).join('') + '</div>' :
          '<div class="empty">' + (cat === 'saved' ? 'Nothing saved yet. Tap ♡ on a card to add it.<br>還沒有想去的地方。按卡片右上角的 ♡ 加進來。' : 'No places here yet 這個分類還沒有地點') + '</div>') + '</div>';
    },
    bind: function (root) {
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.cat) { S.set('explore.cat', b.dataset.cat); App.rerender(); }
        else if (b.dataset.open) openDetail(b.dataset.open);
        else if (b.dataset.fav) { toggle('explore.fav', b.dataset.fav); App.rerender(); }
      });
    }
  });
})();
