/* =========================================================
   核心：頁面切換（hash 路由）、旅程共用邏輯
   網址格式：#/home、#/convention、#/explore、#/transit、#/tools/fx、#/memories/day/3
   ========================================================= */
window.App = (function () {
  'use strict';
  var T = window.TRIP, S = window.Store, U = window.UI;
  var pages = {};
  var current = { name: '', params: [] };

  function register(name, page) { pages[name] = page; }

  function parseHash() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean).map(decodeURIComponent);
    var name = parts[0] && pages[parts[0]] ? parts[0] : 'home';
    return { name: name, params: parts.slice(1) };
  }

  function render(keepScroll) {
    var r = parseHash(), page = pages[r.name], root = document.getElementById('main');
    var changed = r.name !== current.name || r.params.join('/') !== current.params.join('/');
    var y = window.scrollY;
    current = r;
    try {
      root.innerHTML = langBar() + '<div class="page page-' + r.name + '">' + page.render(r.params) + '</div>';
      if (page.bind) page.bind(root.querySelector('.page'), r.params);  // 綁在新產生的 .page 上，事件不會重複
    } catch (e) {
      console.error(e);
      root.innerHTML = '<div class="section" style="padding-top:40px"><div class="empty">' + U.t('This page can’t be shown. Please reload. 這一頁暫時無法顯示，請重新整理。') + '<br><small>' + U.esc(e.message) + '</small></div></div>';
    }
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === r.name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (keepScroll || !changed) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }
  function rerender() { render(true); }

  /* ---------- 中文／English 切換（每頁最上面）---------- */
  function langBar() {
    var en = U.isEn();
    return '<div class="lang-bar"><div class="lang-switch" role="group" aria-label="Language 語言">' +
      '<button type="button" data-lang-set="zh" aria-pressed="' + !en + '">中文</button>' +
      '<button type="button" data-lang-set="en" aria-pressed="' + en + '" lang="en">EN</button></div></div>';
  }
  function navLabels() {
    document.querySelectorAll('[data-nav] .nl').forEach(function (s) { s.textContent = s.getAttribute(U.isEn() ? 'data-en' : 'data-zh'); });
    var nav = document.querySelector('.bottom-nav'); if (nav) nav.setAttribute('aria-label', U.t('Main menu 主選單'));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang-set]');
    if (!b) return;
    U.setLang(b.getAttribute('data-lang-set')); navLabels(); rerender();
  });
  function go(path) { if (location.hash === '#/' + path) rerender(); else location.hash = '#/' + path; }

  /* ---------- 日期 ---------- */
  function dayIndexByDate(iso) {
    for (var i = 0; i < T.days.length; i++) if (T.days[i].date === iso) return i;
    return -1;
  }
  function tripStatus() {
    var t = U.todayISO();
    return t < T.startDate ? 'before' : (t > T.endDate ? 'after' : 'during');
  }
  // 出發前 → Day 1；旅行中 → 今天；結束後 → 最後一天
  function defaultDayIndex() {
    var s = tripStatus();
    if (s === 'before') return 0;
    if (s === 'after') return T.days.length - 1;
    var i = dayIndexByDate(U.todayISO()); return i < 0 ? 0 : i;
  }
  // 手動選的日期：同一天內重新整理會保留；隔天自動回到預設
  function selectedDay() {
    var s = S.get('home.selected', null);
    if (s && s.savedOn === U.todayISO() && T.days[s.index]) return s.index;
    return defaultDayIndex();
  }
  function selectDay(i) { S.set('home.selected', { index: i, savedOn: U.todayISO() }); }
  function isToday(day) { return day.date === U.todayISO(); }
  function daysUntilStart() {
    var a = new Date(U.todayISO() + 'T00:00:00'), b = new Date(T.startDate + 'T00:00:00');
    return Math.round((b - a) / 864e5);
  }

  /* ---------- 行程完成狀態 ---------- */
  function isDone(id) { return !!S.get('done', {})[id]; }
  function toggleDone(id) { return S.update('done', {}, function (d) { d[id] = !d[id]; if (!d[id]) delete d[id]; })[id]; }
  /* ---------- 自訂今日行程（新增／刪除／排序／編輯，只存在這支手機）----------
     itin[日期] = { order:[id...], hidden:{id:true}, edits:{id:{...}}, custom:[{id,time,zh,en,note,place}] }
     data.js 的原始行程不會被改；之後 data.js 更新，新增的項目會自動出現 */
  function itinAll() { return S.get('itin', {}); }
  function itinOf(date) { var c = itinAll()[date] || {}; return { order: c.order || [], hidden: c.hidden || {}, edits: c.edits || {}, custom: c.custom || [] }; }
  function saveItin(date, fn) {
    S.update('itin', {}, function (all) {
      var c = itinOf(date); fn(c);
      if (!c.order.length && !c.custom.length && !Object.keys(c.hidden).length && !Object.keys(c.edits).length) delete all[date];
      else all[date] = c;
    });
  }
  function dayItems(day) {
    var c = itinOf(day.date);
    var list = day.itinerary.filter(function (it) { return !c.hidden[it.id]; }).map(function (it) {
      var e = c.edits[it.id]; if (!e) return it;
      var o = {}; Object.keys(it).forEach(function (k) { o[k] = it[k]; }); Object.keys(e).forEach(function (k) { o[k] = e[k]; }); o.edited = true; return o;
    }).concat(c.custom.map(function (x) { var o = {}; Object.keys(x).forEach(function (k) { o[k] = x[k]; }); o.custom = true; return o; }));
    if (!c.order.length) return list;
    var pos = {}; c.order.forEach(function (id, i) { pos[id] = i; });
    // 沒排過序的（例如 data.js 之後新增的）維持在原本相對位置
    return list.map(function (it, i) { return { it: it, k: pos[it.id] !== undefined ? pos[it.id] : (i - 0.5) }; })
      .sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.it; });
  }
  function isCustomized(day) { var c = itinAll()[day.date]; return !!c; }
  function moveItem(day, id, dir) {
    var ids = dayItems(day).map(function (x) { return x.id; }), i = ids.indexOf(id), j = i + dir;
    if (i < 0 || j < 0 || j >= ids.length) return false;
    ids[i] = ids[j]; ids[j] = id;
    saveItin(day.date, function (c) { c.order = ids; });
    return true;
  }
  function removeItem(day, id) {
    saveItin(day.date, function (c) {
      var n = c.custom.length;
      c.custom = c.custom.filter(function (x) { return x.id !== id; });
      if (c.custom.length === n) { c.hidden[id] = true; delete c.edits[id]; }
      c.order = c.order.filter(function (x) { return x !== id; });
    });
    S.update('done', {}, function (d) { delete d[id]; });
  }
  // 新增：有時間就依時間插到適當位置，沒時間放最後
  function addItem(day, data) {
    var item = { id: S.uid('c'), time: data.time || '', type: 'free', zh: data.zh, en: data.en || '', note: data.note || '', place: data.place || '' };
    var ids = dayItems(day).map(function (x) { return x.id; }), items = dayItems(day), at = ids.length, t = U.toMinutes(item.time);
    if (t !== null) {   // 插在第一個時間比它晚的行程前面
      for (var i = 0; i < items.length; i++) { var m = U.toMinutes(items[i].time); if (m !== null && m > t) { at = i; break; } }
    }
    ids.splice(at, 0, item.id);
    saveItin(day.date, function (c) { c.custom.push(item); c.order = ids; });
    return item;
  }
  function editItem(day, id, data) {
    saveItin(day.date, function (c) {
      var cu = c.custom.filter(function (x) { return x.id === id; })[0];
      if (cu) { cu.time = data.time; cu.zh = data.zh; cu.en = data.en; cu.note = data.note; cu.place = data.place; return; }
      var orig = day.itinerary.filter(function (x) { return x.id === id; })[0] || {}, e = {};
      ['time', 'zh', 'en', 'note'].forEach(function (k) { if ((orig[k] || '') !== data[k]) e[k] = data[k]; });
      if ((orig.note || '') !== data.note) e.noteEn = '';   // 改了中文備註，舊的英文備註就不顯示
      if (data.place !== placeQuery(orig)) e.place = data.place;
      if (Object.keys(e).length) c.edits[id] = e; else delete c.edits[id];
    });
  }
  function resetDay(day) {
    var c = itinOf(day.date);
    S.update('done', {}, function (d) { c.custom.forEach(function (x) { delete d[x.id]; }); });
    S.update('itin', {}, function (all) { delete all[day.date]; });
  }

  function dayProgress(day) {
    var items = dayItems(day), n = items.length, done = items.filter(function (it) { return isDone(it.id); }).length;
    return { done: done, total: n, complete: n > 0 && done === n };
  }
  // 下一站：今天 → 第一個還沒按完成的；其他天 → 當日第一站
  function nextStop(day) {
    var items = dayItems(day);
    if (!items.length) return null;
    if (!isToday(day)) return { item: items[0], index: 0, label: U.t('First stop 當日第一站'), late: false };
    for (var i = 0; i < items.length; i++) {
      if (!isDone(items[i].id)) {
        var t = U.toMinutes(items[i].time);
        var late = t !== null && U.nowMinutes() > t + 90;   // 超過 90 分鐘只提醒，不自動跳過
        var anyDone = items.some(function (x) { return isDone(x.id); });
        return { item: items[i], index: i, label: anyDone ? U.t('Next stop 下一站') : U.t('First stop 今日第一站'), late: late };
      }
    }
    return { item: null, index: -1, label: U.t('All done 今日行程完成'), late: false };
  }

  /* ---------- 地點 ---------- */
  var AIRPORT = 'Suvarnabhumi Airport';
  function placeQuery(it) {
    if (it && !it.place && it.maps && it.maps.length) return it.maps[0].q;   // 多個地點：導航到第一站
    if (!it || !it.place) return '';
    if (it.place === 'hotel') return T.hotel.mapQuery;
    if (it.place === 'venue') return T.venue.mapQuery;
    if (it.place === 'BKK') return AIRPORT;
    if (it.place === 'TPE') return 'Taoyuan International Airport Terminal 1';
    return it.place;
  }
  // place 也可以直接貼 Google 地圖網址（例如 maps.app.goo.gl 分享連結）
  function isUrl(q) { return /^https?:\/\//i.test(q); }
  function mapUrl(it) { var q = placeQuery(it); return q ? (isUrl(q) ? q : U.mapsUrl(q)) : ''; }
  function navUrl(it) { var q = placeQuery(it); return q ? (isUrl(q) ? q : U.dirUrl(q)) : ''; }

  /* ---------- 私人資訊（只存在這支手機） ---------- */
  function priv(key) { return S.get('private', {})[key] || ''; }
  function setPriv(key, val) { S.update('private', {}, function (p) { if (val) p[key] = val; else delete p[key]; }); }

  /* ---------- 天氣（Open-Meteo，免金鑰，只有未來 16 天） ---------- */
  var WMO = {
    0: ['晴', 'sun', 'Sunny'], 1: ['晴時多雲', 'partly', 'Mostly sunny'], 2: ['多雲', 'partly', 'Partly cloudy'], 3: ['陰', 'cloud', 'Cloudy'], 45: ['霧', 'cloud', 'Fog'], 48: ['霧', 'cloud', 'Fog'],
    51: ['毛毛雨', 'rain', 'Drizzle'], 53: ['毛毛雨', 'rain', 'Drizzle'], 55: ['毛毛雨', 'rain', 'Drizzle'], 61: ['小雨', 'rain', 'Light rain'], 63: ['雨', 'rain', 'Rain'], 65: ['大雨', 'rain', 'Heavy rain'],
    80: ['陣雨', 'rain', 'Showers'], 81: ['陣雨', 'rain', 'Showers'], 82: ['大陣雨', 'rain', 'Heavy showers'], 95: ['雷雨', 'rain', 'Thunderstorm'], 96: ['雷雨', 'rain', 'Thunderstorm'], 99: ['雷雨', 'rain', 'Thunderstorm']
  };
  // 還沒有預報時：12 月曼谷平均（來自旅遊檢查清單）
  var CLIMATE = { status: '12 月平均', statusEn: 'Dec avg.', icon: 'sun', temp: '20–30°', rain: '', source: 'climate' };
  function weather(day) {
    var w = S.get('weather', {})[day.date];
    if (!w) return Object.assign({}, CLIMATE);
    if (!w.statusEn) { for (var k in WMO) if (WMO[k][0] === w.status) { w = Object.assign({}, w, { statusEn: WMO[k][2] }); break; } }
    return w;
  }
  function saveWeather(date, w) { S.update('weather', {}, function (all) { all[date] = w; }); }
  function fetchWeather() {
    var L = T.weatherLocation;
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + L.latitude + '&longitude=' + L.longitude +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=' + encodeURIComponent(L.timezone) + '&forecast_days=16';
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(U.t('Weather service unavailable 天氣服務暫時無法使用')); return r.json(); }).then(function (j) {
      var d = j.daily, n = 0, now = new Date().toISOString();
      d.time.forEach(function (date, i) {
        if (dayIndexByDate(date) < 0) return;
        var m = WMO[d.weather_code[i]] || ['—', 'cloud', ''];
        saveWeather(date, { status: m[0], statusEn: m[2], icon: m[1], temp: Math.round(d.temperature_2m_min[i]) + '–' + Math.round(d.temperature_2m_max[i]) + '°',
          rain: d.precipitation_probability_max[i] == null ? '' : d.precipitation_probability_max[i] + '%', source: 'auto', updatedAt: now });
        n++;
      });
      S.set('weather.fetchedAt', now);
      return n;
    });
  }
  function inForecastRange() {
    var start = new Date(T.startDate + 'T00:00:00'); start.setDate(start.getDate() - 15);
    var s = start.getFullYear() + '-' + String(start.getMonth() + 1).padStart(2, '0') + '-' + String(start.getDate()).padStart(2, '0');
    var t = U.todayISO();
    return t >= s && t <= T.endDate;
  }

  /* ---------- 匯率（open.er-api.com，免金鑰） ---------- */
  var DEFAULT_RATE = 0.96;   // 2026/11 參考值：1 THB ≈ 0.96 TWD；有網路會自動更新
  function fx() {
    var f = S.get('fx', { rate: '', updatedAt: '', source: '' });
    return Number(f.rate) > 0 ? f : { rate: DEFAULT_RATE, updatedAt: '', source: 'default' };
  }
  function fetchRate() {
    return fetch('https://open.er-api.com/v6/latest/THB').then(function (r) { if (!r.ok) throw new Error(U.t('Rate service unavailable 匯率服務暫時無法使用')); return r.json(); })
      .then(function (j) {
        var rate = j && j.rates && j.rates.TWD; if (!rate) throw new Error('取不到台幣匯率');
        var v = { rate: Number(rate.toFixed(4)), updatedAt: new Date().toISOString(), source: 'auto' };
        S.set('fx', v); return v;
      });
  }

  /* ---------- 印章：當天行程全部完成，或手動蓋章 ---------- */
  function stampOn(i) {
    var manual = S.get('stamps', {});
    if (manual[i] === false) return false;
    return !!manual[i] || dayProgress(T.days[i]).complete;
  }

  function fmtTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  /* ---------- 背景自動更新天氣、匯率 ---------- */
  function hoursSince(iso) { return iso ? (Date.now() - new Date(iso).getTime()) / 36e5 : Infinity; }
  function safeRerender() {
    var a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;   // 正在打字時不重畫
    if (!document.getElementById('sheet').hidden) return;
    rerender();
  }
  function autoRefresh() {
    if (navigator.onLine === false) return;
    var jobs = [];
    if (inForecastRange() && hoursSince(S.get('weather.fetchedAt', '')) > 3) jobs.push(fetchWeather());
    var f = S.get('fx', {});
    if (f.source !== 'manual' && hoursSince(f.updatedAt) > 6) jobs.push(fetchRate());
    if (!jobs.length) return;
    Promise.all(jobs.map(function (p) { return p.catch(function () {}); })).then(safeRerender);
  }

  function start() {
    U.applyLang(); navLabels();
    window.addEventListener('hashchange', function () { U.closeSheet(); render(false); });
    if (!location.hash) history.replaceState(null, '', '#/home');
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (a.getAttribute('href') !== location.hash) return;
        e.preventDefault(); U.closeSheet();
        var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
      });
    });
    render(false);
    autoRefresh();
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') autoRefresh(); });
    window.addEventListener('online', autoRefresh);
    if (S.persistPhotos) S.persistPhotos();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      var hadController = !!navigator.serviceWorker.controller, reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController || reloaded) return;
        reloaded = true; location.reload();
      });
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () {});
        document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
      }).catch(function () {});
    }
  }

  return {
    register: register, start: start, rerender: rerender, go: go,
    selectedDay: selectedDay, selectDay: selectDay, isToday: isToday, tripStatus: tripStatus, dayIndexByDate: dayIndexByDate, daysUntilStart: daysUntilStart,
    isDone: isDone, toggleDone: toggleDone, dayProgress: dayProgress, nextStop: nextStop,
    dayItems: dayItems, isCustomized: isCustomized, moveItem: moveItem, removeItem: removeItem, addItem: addItem, editItem: editItem, resetDay: resetDay,
    placeQuery: placeQuery, mapUrl: mapUrl, navUrl: navUrl,
    priv: priv, setPriv: setPriv, weather: weather, fetchWeather: fetchWeather,
    fx: fx, fetchRate: fetchRate, stampOn: stampOn, fmtTime: fmtTime
  };
})();
