/* =========================================================
   Bangkok 2026 · 泰國國際大會 —— 所有行程資料都在這個檔案
   ---------------------------------------------------------
   ✏️ 怎麼改：
   - 文字直接改引號裡面的字。
   - 沒有的資料留空字串 ''，畫面會自動顯示「待補」。
   - 改完記得把 sw.js 第一行的版本數字加 1，手機才會拿到新版。
   🔒 私人資訊（電子機票號碼、票券連結、MyPass 代碼、保險）不要寫在這裡！
      這個網站是公開的。請在網站「Tools › My Bookings」填寫，只存在手機裡。
   ========================================================= */
window.TRIP = {
  id: 'bangkok-2026',
  title: 'Bangkok 2026',
  tagline: 'THAILAND · TROPICAL JOURNEY',
  zhTitle: '國際大會 · 微笑之國',
  startDate: '2026-12-06',
  endDate: '2026-12-16',
  weatherLocation: { latitude: 13.7425, longitude: 100.5585, timezone: 'Asia/Bangkok' },  // 飯店附近

  /* ---------- 航班 ---------- */
  flights: {
    baggage: '託運行李 每人 1 件 × 23 kg，香港轉機行李直掛',
    outbound: {
      date: '2026-12-06', label: 'Depart 去程', duration: '6h 55m',
      legs: [
        { no: 'CX489', airline: 'Cathay Pacific', from: { code: 'TPE', name: '桃園機場 第一航廈', time: '10:45' }, to: { code: 'HKG', name: '香港機場 T1', time: '13:00' } },
        { no: 'CX751', airline: 'Cathay Pacific', from: { code: 'HKG', name: '香港機場 T1', time: '14:30' }, to: { code: 'BKK', name: '蘇凡納布機場', time: '16:40' } }
      ],
      transfer: '香港轉機 1h 30m'
    },
    'return': {
      date: '2026-12-16', label: 'Return 回程', duration: '7h 35m',
      legs: [
        { no: 'CX750', airline: 'Cathay Pacific', from: { code: 'BKK', name: '蘇凡納布機場', time: '11:40' }, to: { code: 'HKG', name: '香港機場 T1', time: '15:30' } },
        { no: 'CX402', airline: 'Cathay Pacific', from: { code: 'HKG', name: '香港機場 T1', time: '18:35' }, to: { code: 'TPE', name: '桃園機場 第一航廈', time: '20:15' } }
      ],
      transfer: '香港轉機 3h 05m'
    }
  },

  /* ---------- 住宿 ---------- */
  hotel: {
    name: 'Mövenpick Hotel Sukhumvit 15 Bangkok',
    zh: '瑞享酒店',
    address: '47 Sukhumvit Rd, Khwaeng Khlong Toei Nuea, Watthana, Bangkok 10110',
    phone: '+66 2 119 3100',
    email: 'Hotel.Sukhumvit15@movenpick.com',
    checkIn: '2026-12-06', checkOut: '2026-12-16',
    breakfast: '含早餐（Lelawadee Restaurant 自助早餐）',
    toVenue: '到會場開車約 20 分鐘（3.2 公里）',
    checkInTime: '14:00', checkOutTime: '12:00',
    nights: 10,
    room: 'Superior Room × 1 · 3 人一房',
    rate: 'THB 4,000／房／晚（含稅，大會團體價）',
    extraBed: '加床 THB 1,000／晚',
    deposit: '訂房時先付一晚訂金；房費和其他費用自付',
    cancel: '入住前 2 天以前可取消；之後取消或未入住，收一晚房費',
    luggage: '提早到或晚走：可以寄放行李，照常使用飯店設施',
    perks: [
      { t: '免費嘟嘟車（飯店 ↔ 捷運站）', d: '到 BTS Asoke、MRT Sukhumvit、Terminal 21。不含機場接送（機場接送要另外付費、向飯店預約）' },
      { t: 'Chocolate Hour', d: '每天 16:00–17:00 · Lelawadee Restaurant' },
      { t: '每天 4 瓶礦泉水', d: '放在房間' },
      { t: '泳池、健身房', d: '免費使用；頂樓有 Rainforest Bar' },
      { t: '餐飲 8 折', d: '飯店所有餐廳' },
      { t: '洗衣 8 折', d: '乾洗除外，當下結帳' },
      { t: 'Wi-Fi、迎賓飲料', d: '全館免費' }
    ],
    mapQuery: 'Mövenpick Hotel Sukhumvit 15 Bangkok',
    stations: [
      { line: 'MRT', name: 'Sukhumvit', exit: '3 號出口' },
      { line: 'BTS', name: 'Nana', exit: '3 號出口' },
      { line: 'BTS', name: 'Asoke', exit: '5 號出口' }
    ]
  },

  /* ---------- 大會會場 ---------- */
  venue: {
    name: 'Queen Sirikit National Convention Center',
    zh: '詩麗吉王后國家會議中心',
    address: '60 Ratchadaphisek Rd., Khlong Toei, Bangkok',
    dates: 'Fri 11 – Sun 13 Dec', time: '08:00–17:00',
    mapQuery: 'Queen Sirikit National Convention Center'
  },

  contacts: {
    reception: 'IC232TH@jwevent.org',      // 接待委員會
    dmCallCenter: ''                         // DM 聯絡中心：官方公布後填上電話
  },

  /* ---------- 每日行程 ----------
     time：'HH:MM'（下一站會參考）；type：flight / bus / event / free / hotel
     code：活動小組代碼（MyPass、JW Hub 上的代碼，可公開）
     回程分兩項：回程上車（離開活動地點的時間）、抵達飯店（JW Hub「我的旅程」上的結束時間）
     place：'hotel' / 'venue' / 'BKK'，或直接寫 Google Maps 搜尋字 */
  days: [
    { day: 1, date: '2026-12-06', wd: 'Sun', weekday: '週日', en: 'Arrival Day', zh: '抵達曼谷', stamp: '抵達',
      itinerary: [
        { id: 'd1-1', time: '10:45', type: 'flight', en: 'TPE → HKG · CX489', zh: '桃園出發', note: '第一航廈。行李直掛到曼谷。' },
        { id: 'd1-2', time: '14:30', type: 'flight', en: 'HKG → BKK · CX751', zh: '香港轉機', note: '13:00 抵達香港，轉機 1h 30m。' },
        { id: 'd1-3', time: '16:40', type: 'flight', en: 'Arrive in Bangkok', zh: '抵達蘇凡納布機場', note: '電子入境卡 TDAC 要在抵達前 72 小時內填好，入境時出示 QR Code。', place: 'BKK' },
        { id: 'd1-4', time: '', type: 'hotel', en: 'Airport → Hotel', zh: '機場前往飯店', note: '交通方式待確認：Airport Rail Link 到 Makkasan，步行到 MRT Phetchaburi 再搭到 Sukhumvit；或搭 Grab／計程車。', tbd: true, place: 'hotel' },
        { id: 'd1-5', time: '', type: 'hotel', en: 'Check-in', zh: '入住 Mövenpick', note: '14:00 起可入住，含早餐。每天 16:00–17:00 有 Chocolate Hour。', place: 'hotel' }
      ] },
    { day: 2, date: '2026-12-07', wd: 'Mon', weekday: '週一', en: 'Bethel Tour', zh: '泰國伯特利：小小分部，大大愛心', stamp: '伯特利',
      itinerary: [
        { id: 'd2-1', time: '11:30', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'BET-7-MPK-3-G', place: 'hotel' },
        { id: 'd2-2', time: '', type: 'event', en: 'Bethel Tour', zh: '參觀泰國分部', note: '會走很多路（室內、戶外、草地、碎石路），穿舒適步行鞋，不穿高跟鞋。服裝端莊得體。' },
        { id: 'd2-3', time: '17:00', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：泰國伯特利' },
        { id: 'd2-3-arr', time: '18:00', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '' }
      ] },
    { day: 3, date: '2026-12-08', wd: 'Tue', weekday: '週二', en: 'Free Day', zh: '自由活動日', stamp: '自由日',
      itinerary: [
        { id: 'd3-2', time: '10:00', type: 'free', en: 'Mall time', zh: '逛商場（約 10 點開門）', note: '中午最熱，商場最涼快。地點可到 Explore 頁挑。' },
        { id: 'd3-3', time: '', type: 'free', en: 'Thai massage', zh: '午後泰式按摩', note: '' },
        { id: 'd3-4', time: '', type: 'free', en: 'Night market', zh: '晚上逛夜市', note: '' }
      ] },
    { day: 4, date: '2026-12-09', wd: 'Wed', weekday: '週三', en: 'Kanchanaburi', zh: '北碧府——茉莉之城！', stamp: '北碧',
      itinerary: [
        { id: 'd4-1', time: '07:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'KAN-9-MPK-1', place: 'hotel' },
        { id: 'd4-2', time: '', type: 'event', en: 'Day trip', zh: '北碧府一日行程', note: '' },
        { id: 'd4-3', time: '16:00', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：北碧府' },
        { id: 'd4-3-arr', time: '18:59', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '' }
      ] },
    { day: 5, date: '2026-12-10', wd: 'Thu', weekday: '週四', en: 'Friendship Sharing', zh: '友誼交流', stamp: '友誼',
      itinerary: [
        { id: 'd5-1', time: '07:30', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）。搭接駁車或 BTS 到指定的王國聚會所。', code: 'FS-10-MPK-K6-3', place: 'hotel' },
        { id: 'd5-2', time: '', type: 'event', en: 'Field service', zh: '和泰國會眾一起傳道', note: '傳道後回王國聚會所吃簡單午餐、交流。帶傘遮陽，穿透氣的棉麻衣物。' },
        { id: 'd5-3', time: '14:00', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：王國聚會所' },
        { id: 'd5-3-arr', time: '15:15', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '' }
      ] },
    { day: 6, date: '2026-12-11', wd: 'Fri', weekday: '週五', en: 'Convention · Day 1', zh: '國際大會——在微笑之國的亮點！', stamp: '大會一',
      itinerary: [
        { id: 'd6-1', time: '08:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'IC-11-MPK-7', place: 'hotel' },
        { id: 'd6-2', time: '', type: 'event', en: 'Convention program', zh: '大會節目', note: '英文即時傳譯用 FM（88–107 MHz），記得帶收音機和耳機。', place: 'venue' },
        { id: 'd6-3', time: '', type: 'event', en: 'Lunch box', zh: '午餐便當（攤位服務到 13:00）', note: '用歡迎包裡的餐券領取，菜單在 Convention 頁。' },
        { id: 'd6-4', time: '16:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：大會會場' },
        { id: 'd6-4-arr', time: '', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: 'JW Hub 行程寫到 19:59，實際到飯店時間以現場為準。', tbd: true }
      ] },
    { day: 7, date: '2026-12-12', wd: 'Sat', weekday: '週六', en: 'Convention · Day 2', zh: '國際大會——在微笑之國的亮點！', stamp: '大會二',
      itinerary: [
        { id: 'd7-1', time: '08:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'IC-12-MPK-7', place: 'hotel' },
        { id: 'd7-2', time: '', type: 'event', en: 'Convention program', zh: '大會節目', note: '', place: 'venue' },
        { id: 'd7-3', time: '', type: 'event', en: 'Lunch box', zh: '午餐便當（攤位服務到 13:00）', note: '' },
        { id: 'd7-4', time: '17:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：大會會場' },
        { id: 'd7-4-arr', time: '', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: 'JW Hub 行程寫到 19:59，實際到飯店時間以現場為準。', tbd: true },
        { id: 'd7-5', time: '', type: 'free', en: 'Chatuchak Market', zh: '洽圖洽市集（選擇性）', note: '只有週六、日 8:30–22:00。', place: 'Chatuchak Weekend Market' }
      ] },
    { day: 8, date: '2026-12-13', wd: 'Sun', weekday: '週日', en: 'Convention · Day 3', zh: '國際大會——在微笑之國的亮點！', stamp: '大會三',
      itinerary: [
        { id: 'd8-1', time: '08:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'IC-13-MPK-7', place: 'hotel' },
        { id: 'd8-2', time: '', type: 'event', en: 'Convention program', zh: '大會節目', note: '', place: 'venue' },
        { id: 'd8-3', time: '', type: 'event', en: 'Lunch box', zh: '午餐便當（攤位服務到 13:00）', note: '' },
        { id: 'd8-4', time: '17:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：大會會場' },
        { id: 'd8-4-arr', time: '', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: 'JW Hub 行程寫到 19:59，實際到飯店時間以現場為準。', tbd: true }
      ] },
    { day: 9, date: '2026-12-14', wd: 'Mon', weekday: '週一', en: 'Encouraging Gathering', zh: '與泰國家人共度的大會代表聚會', stamp: '聚會',
      itinerary: [
        { id: 'd9-1', time: '12:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'EG-14-MPK-3', place: 'hotel' },
        { id: 'd9-2', time: '', type: 'event', en: 'Gathering with Thai family', zh: '代表聚會', note: '' },
        { id: 'd9-3', time: '17:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：代表聚會' },
        { id: 'd9-3-arr', time: '19:30', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '' }
      ] },
    { day: 10, date: '2026-12-15', wd: 'Tue', weekday: '週二', en: 'Damnoen Saduak', zh: '丹嫩沙朵：泰國最熱鬧的水上市場', stamp: '水上市場',
      itinerary: [
        { id: 'd10-1', time: '07:30', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', code: 'DMS-15-MPK-1', place: 'hotel' },
        { id: 'd10-2', time: '', type: 'event', en: 'Floating market', zh: '水上市場', note: '' },
        { id: 'd10-3', time: '14:15', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：丹嫩沙朵水上市場' },
        { id: 'd10-3-arr', time: '17:00', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '晚上整理行李。' }
      ] },
    { day: 11, date: '2026-12-16', wd: 'Wed', weekday: '週三', en: 'Departure', zh: '收拾行李，回家', stamp: '回家',
      itinerary: [
        { id: 'd11-1', time: '', type: 'hotel', en: 'Check-out', zh: '退房', note: '退房時間 12:00 前；11:40 起飛，要提早出發去機場（出發時間待確認）。', tbd: true, place: 'hotel' },
        { id: 'd11-2', time: '11:40', type: 'flight', en: 'BKK → HKG · CX750', zh: '曼谷出發', note: '15:30 抵達香港。', place: 'BKK' },
        { id: 'd11-3', time: '18:35', type: 'flight', en: 'HKG → TPE · CX402', zh: '香港轉機', note: '轉機 3h 05m，20:15 抵達桃園第一航廈。' }
      ] }
  ],

  /* ---------- 大會 ---------- */
  convention: {
    lunch: [
      { std: ['Potato salad with ebiko', 'Chicken yakiniku with mushroom and leeks', 'Grilled salmon with salt and condiments', 'Japanese rice'],
        veg: ['Mixed salad with tofu and lemon vinaigrette', 'Curry-roasted cauliflower with tomato', 'Vegetable ratatouille', 'Quinoa fried rice with mixed vegetables'] },
      { std: ['Sweet potato and chickpea salad with Caesar dressing', 'Tomato caprese with smoked chicken and balsamic dressing', 'Cajun-roasted chicken with grilled zucchini and potatoes', 'Gluten-free penne with chicken, tomato, and basil sauce'],
        veg: ['Grilled tofu with tamarind sauce', 'Deep-fried chive dumplings', 'Stir-fried mixed mushrooms and carrots', 'Steamed jasmine rice'] },
      { std: ['Greek salad with feta cheese', 'Sweet corn rib with garlic mayonnaise', 'BBQ chicken thigh with grilled vegetables', 'Roasted pork neck with mashed potatoes and mustard cream sauce'],
        veg: ['Greek salad', 'Grilled tofu with salsa verde', 'Miso mushroom bowl', 'Cauliflower steak with bell pepper sauce'] }
    ],
    tips: [
      { en: 'Social media', zh: '社群分享先等一等', body: '請不要發布聚會表演的影片或照片。旅途照片、活動照片和大會片段，等一週節目結束後再公開分享，也先問過對方願不願意被貼出來。' },
      { en: 'Shopping', zh: '購買珠寶前想一想', body: '彩色珠串手環、幸運石、吉祥石、九寶戒指等，在泰國常被當作護身符。不確定時可以問當地志願人員；手工織品、藝術品、當地零食都是好選擇。' },
      { en: 'Dress code', zh: '服裝儀容', body: '導覽行程穿舒適的衣服和鞋子；部分景點（例如大城歷史公園）女性要穿長褲或裙子、不穿無袖。參觀伯特利不穿高跟鞋。天氣熱，選亞麻、棉質等透氣衣物，帶帽子或傘遮陽。' },
      { en: 'Safety', zh: '安全提醒', body: '過馬路時即使綠燈，也要先確認車輛停下來。個人藥物用原包裝、附處方箋，30 天份以內。出發前確認 DPA 卡資料是最新的。' },
      { en: 'Thai nicknames', zh: '泰國人的綽號', body: '大多數泰國人平常用綽號（ชื่อเล่น），例如 Nok（鳥）、Dao（星星）、Lek（小）。問對方的綽號是很好的開場白！' }
    ]
  },

  /* ---------- 曼谷散策（來自「曼谷散策」表） ----------
     cat：cafe / shop / culture / eat / sky
     go：怎麼去。從飯店出發，先走到（或搭免費嘟嘟車到）BTS Asoke／MRT Sukhumvit
         route：搭哪條線、幾站；tip：出站後怎麼走 */
  places: [
    { id: 'p1', cat: 'cafe', name: 'BENKOFF', zh: '臘腸狗咖啡店', desc: '店內小、座位少，主要買咖啡和臘腸狗盲盒。', hours: '7:00–16:00', price: '', map: 'https://maps.app.goo.gl/fSboW7HsW4Y1nVfL7', go: { route: 'BTS Asoke → Thong Lo · 2 站', tip: '在 Thonglor 區的巷子裡，出站後依 Google Maps 步行或搭 Grab。' } },
    { id: 'p2', cat: 'cafe', name: 'Piccolo Vicolo Cafe', zh: '巷子裡的咖啡店', desc: 'Ratchathewi 區，藏在巷子中。', hours: '9:00–17:00 · 週二休', price: '', map: 'https://maps.app.goo.gl/5dNbxCuWu24kG89u7', go: { route: 'BTS Asoke → Ratchathewi · 5 站，不用轉車', tip: '1 號出口出站，步行約 750 公尺（約 10 分）。在 GalileOasis 藝文大樓裡，可以和金湯普森博物館排同一天。' } },
    { id: 'p3', cat: 'cafe', name: 'Mother Roaster', zh: '唐人街裡的咖啡店', desc: 'Talat Noi 老街區。', hours: '10:00–17:00', price: '', map: 'https://maps.app.goo.gl/2tfSH7idmBat3f1F9', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', tip: '2 號出口出站，步行約 900 公尺到 Talat Noi，找 San Chao Rong Kueak 巷口的 Mother Roaster 壁畫。' } },
    { id: 'p4', cat: 'cafe', name: 'Wallflowers Café', zh: '復古森林系咖啡', desc: '復古懷舊的森林系裝潢，晚上是酒吧。', hours: '10:00–00:00', price: '', map: 'https://maps.app.goo.gl/zVah6Zz6b2kjcvYq5', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', tip: '步行約 400 公尺（5–7 分）。注意是唐人街的 Soi Nana，不是飯店附近 Sukhumvit 的 Soi Nana！' } },
    { id: 'p5', cat: 'shop', name: 'ICONSIAM', zh: '暹羅天地', desc: '有室內水上市場，曼谷必去。', hours: '', price: '', map: 'https://maps.app.goo.gl/S4Wcy2vzimekHv5Q7', go: { route: 'BTS Asoke → Siam 轉 Silom 線 → Krung Thon Buri 轉金線 → Charoen Nakhon', tip: 'Charoen Nakhon 站出站就是 ICONSIAM。也可以到 BTS Saphan Taksin 2 號出口，從 Sathorn 碼頭搭接駁船（免費接駁船 2023 年起改由船公司收費）。' } },
    { id: 'p6', cat: 'shop', name: 'EMPORIUM', zh: '高單價購物中心', desc: '交通方便。', hours: '', price: '', map: 'https://maps.app.goo.gl/yrdfNJVR8dWQgFkC7', go: { route: 'BTS Asoke → Phrom Phong · 1 站', tip: '出站直通 EMPORIUM。' } },
    { id: 'p7', cat: 'shop', name: 'EMSPHERE', zh: 'EMSPHERE 購物中心', desc: '離飯店不遠。', hours: '', price: '', map: 'https://maps.app.goo.gl/orv9E1hSn6FY9Kwt9', go: { route: 'BTS Asoke → Phrom Phong · 1 站', tip: '就在 EMPORIUM 對面。' } },
    { id: 'p8', cat: 'shop', name: 'centralwOrld', zh: '中央世界', desc: '離飯店不遠。', hours: '', price: '', map: 'https://maps.app.goo.gl/VNAUbA1VVbSYVtw87', go: { route: 'BTS Asoke → Chit Lom · 3 站', tip: '走空橋（Skywalk）直接到 centralwOrld。' } },
    { id: 'p9', cat: 'shop', name: 'Chatuchak Market', zh: '洽圖洽市集', desc: '聽說最好逛，也許週六大會結束後去？', hours: '週六・日 8:30–22:00', price: '', map: 'https://maps.app.goo.gl/b7X4zGb9KQqQLURs8', go: { route: 'MRT Sukhumvit → Kamphaeng Phet · 直達約 9 分', tip: '2 號出口出站就在市集裡面。也可以在前一站 Chatuchak Park 1 號出口下車，步行 3–4 分。' } },
    { id: 'p10', cat: 'culture', name: 'Jim Thompson House', zh: '金湯普森博物館', desc: '泰絲大王的私人別墅：古建築、漆器、絲綢。BTS National Stadium 1 號出口，右轉進 Soi Kasem San 2，步行約 4 分。', hours: '每日 10:00–17:00', price: '250 THB', map: 'https://maps.app.goo.gl/CDM7Wc9KtUW1Ua1p8', go: { route: 'BTS Asoke → Siam 轉 Silom 線 → National Stadium · 1 站', tip: '1 號出口出站右轉進 Soi Kasem San 2，步行約 4 分。' } },
    { id: 'p11', cat: 'culture', name: 'Museum Siam', zh: '暹羅博物館', desc: '曼谷發展史結合遊戲，輕鬆活潑。MRT Sanam Chai 1 號出口出站即到。', hours: '10:00–18:00 · 週一休', price: '100 THB', map: 'https://maps.app.goo.gl/mkBRN77fNYSGGXY5A', go: { route: 'MRT Sukhumvit → Sanam Chai · 9 站', tip: '1 號出口出站就到。' } },
    { id: 'p12', cat: 'culture', name: 'Rattanakosin Exhibition Hall', zh: '拉塔納科辛展覽館', desc: '曼谷老城區發展，4D 互動。需跟導覽，兩條路線各約 2 小時。MRT Sam Yot 步行約 15 分。', hours: '9:00–17:00 · 週一休 · 15:00 最後入場', price: '100 THB', map: 'https://maps.app.goo.gl/pTAnX1DR9saeMDDy8', go: { route: 'MRT Sukhumvit → Sam Yot · 8 站', tip: '出站步行約 15 分，或直接搭計程車。' } },
    { id: 'p13', cat: 'culture', name: 'Bangkokian Museum', zh: '曼谷人博物館', desc: '二戰前後曼谷人的真實生活樣貌。MRT Hua Lamphong 步行約 17 分，或搭計程車約 3 分。', hours: '9:00–16:00 · 週一休', price: '免費', map: 'https://maps.app.goo.gl/yNhaLwdQfWzmNfYTA', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', tip: '出站步行約 17 分，或搭計程車約 3 分。' } },
    { id: 'p14', cat: 'culture', name: 'Phaya Thai Palace', zh: '披耶泰宮', desc: '拉瑪六世皇居所，有「最美皇家咖啡廳」Café de Norasingha。週末 9:30、13:30 有內部導覽（泰文為主）。BTS Victory Monument 步行約 14 分。', hours: '週六・日 9:00–11:00 / 13:30–15:00', price: '60 THB', map: 'https://maps.app.goo.gl/tQEVNVHNaAsuLCTL7', go: { route: 'BTS Asoke → Victory Monument · 7 站，不用轉車', tip: '出站步行約 14 分。' } },
    { id: 'p15', cat: 'culture', name: 'Sirikit Museum of Textiles', zh: '詩麗吉王后泰絲博物館', desc: '展示大量絲織品；有大皇宮門票可免費參觀。MRT Sanam Chai 1 號出口步行約 17 分。', hours: '每日 9:00–16:30', price: '150 THB', map: 'https://maps.app.goo.gl/1wUiBm7HPMBVkcRdA', go: { route: 'MRT Sukhumvit → Sanam Chai · 9 站', tip: '1 號出口出站，沿 Sanam Chai 路和大皇宮圍牆走約 17 分；或在站外搭嘟嘟車、摩托計程車。' } },
    { id: 'p16', cat: 'culture', name: 'National Museum Bangkok', zh: '曼谷國立博物館', desc: '東南亞最大的博物館之一。不可穿背心、短褲或過膝以上短裙。', hours: '8:30–16:00 · 週一、二休', price: '240 THB', map: 'https://maps.app.goo.gl/uBTRDaCBY4C9thBY9', go: { route: 'MRT Sukhumvit → Sanam Chai · 9 站', tip: '出站轉搭計程車約 4 分。' } },
    { id: 'p17', cat: 'culture', name: 'Ancient Siam', zh: '暹羅古城 76 府', desc: '世界最大的露天博物館，園區很大，可租高爾夫球車。開車前往最方便。', hours: '9:00–19:00', price: '', map: 'https://maps.app.goo.gl/ySPqUrqD8TshFEwp9', go: { route: 'BTS Asoke → Kheha（終點站）', tip: '3 號出口出站，轉搭計程車約 5–10 分，或 36 號小巴。週末有從 Kheha 站出發的免費接駁車。外國人門票約 700–800 THB，建議先上網買票。' } },
    { id: 'p18', cat: 'culture', name: 'FRIEND FRIEND', zh: '選物店＋咖啡', desc: '位於購物中心內。', hours: '每日 10:00–20:00', price: '', map: 'https://maps.app.goo.gl/5AwnVtMVCgKy2Hvw7', go: { route: 'BTS Asoke → Phrom Phong · 1 站', tip: '在 EMPORIUM 停車大樓 3 樓，從 Soi Methi Niwet 那一側的入口上去最快。' } },
    { id: 'p19', cat: 'eat', name: 'Lay Lao', zh: '泰式料理', desc: '文青風裝潢的泰式料理。', hours: '10:30–22:00', price: '', map: 'https://maps.app.goo.gl/Md4AkP4ChNaG7iMK9', go: { route: 'BTS Asoke → Ari · 9 站，不用轉車', tip: '餐廳在 Soi Phahon Yothin 7，出站依 Google Maps 步行。Ari 有兩家分店，訂位時注意是哪一家。' } },
    { id: 'p20', cat: 'eat', name: 'Kampang ISAN', zh: '美式裝潢泰式料理', desc: '建議預約或避開用餐人潮。', hours: '12:00–23:00', price: '', map: 'https://maps.app.goo.gl/Qr1vjknSwqi6XYWz5', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', tip: '餐廳在 Banthat Thong 一帶（Charoen Mueang 路），離車站約 900 公尺；直接搭 Grab 比較方便。' } },
    { id: 'p21', cat: 'eat', name: 'Pela Thai Massage', zh: '泰式按摩 · Siam Square', desc: '可在客路預訂，建議預約。', hours: '10:00–00:00', price: '', map: 'https://maps.app.goo.gl/MQ7GWysv5HKUJULt7', go: { route: 'BTS Asoke → Siam · 4 站，不用轉車', tip: '出站就是 Siam Square，店在 Soi 6。' } },
    { id: 'p22', cat: 'sky', name: 'Zoom Sky Bar', zh: '平價夜景', desc: '沒有服儀規定，可帶小孩，消費算平價。', hours: '', price: '', map: 'https://maps.app.goo.gl/Haa6TGZ5aPxXFEP69', go: { route: 'BTS Asoke → Siam 轉 Silom 線 → Chong Nonsi · 3 站', tip: '出站步行約 10 分到 Anantara Sathorn 飯店，搭電梯到 40 樓。晚上回程建議搭 Grab。' } },
    { id: 'p23', cat: 'sky', name: 'Red Sky Bar', zh: '高空夜景', desc: '遊客多、有年齡限制、單價較高，離購物中心近。', hours: '16:00–19:00 飲料買一送一', price: '', map: 'https://maps.app.goo.gl/vFdEwa1H6Tpp3tyu7', go: { route: 'BTS Asoke → Chit Lom · 3 站', tip: '6 號出口走空橋到 centralwOrld，找 Centara Grand 飯店電梯：先到 23 樓大廳，再換電梯上 55 樓。' } },
    { id: 'p24', cat: 'sky', name: 'CRU Champagne', zh: '在 Red Sky 樓上', desc: '不可穿涼鞋、背心、短褲。', hours: '', price: '', map: 'https://maps.app.goo.gl/2W5ocP8CmGPDW3CN9', go: { route: 'BTS Asoke → Chit Lom · 3 站', tip: '和 Red Sky 同一棟：到 55 樓 Red Sky，再搭專用電梯上 59 樓。' } }
  ],

  /* ---------- 當地交通（來自 JW Hub「當地交通」） ---------- */
  transit: [
    { en: 'Rail', zh: '捷運', cards: [
      { title: 'BTS Skytrain', hours: '約 06:00–00:00', lines: ['Sukhumvit 線、Silom 線', '用現金買單程票，或儲值 Rabbit 卡；閘口通常不收信用卡', '單程約 17–65 THB'] },
      { title: 'MRT Subway', hours: '約 06:00–00:00', lines: ['藍線、紫線', '閘口可直接刷信用卡、Apple Pay、Google Pay（每人一張卡）', '儲值卡叫 MRT 卡'] },
      { title: 'Airport Rail Link', hours: '約 05:30–00:00', lines: ['蘇凡納布機場（BKK）↔ 市區', '轉 BTS：Phaya Thai 站；轉 MRT：Phetchaburi 站（步行到 ARL Makkasan）', '售票機有些不收外國信用卡，備好現金'] }] },
    { en: 'Taxi', zh: '計程車', cards: [
      { title: 'Grab / Bolt', hours: 'App 叫車', lines: ['先看到價格，最方便', 'Grab 最普遍，Bolt 通常較便宜', '上車前核對車牌和司機'] },
      { title: 'Metered Taxi', hours: '跳表', lines: ['上車前確認會跳表；不跳表就說「No thank you」換一台', '5 公里約 60 THB，10 公里不到 100 THB', '走高速公路時，過路費 25–50 THB 由乘客付現'] }] },
    { en: 'Tuk-tuk', zh: '嘟嘟車', cards: [
      { title: 'Tuk-tuk 嘟嘟車', hours: '先議價', lines: ['上車前一定先談好價格，短程約 100–200 THB', '說要帶你去「特別」購物店的司機，直接婉拒', '適合短程體驗，長程通常比計程車貴'] },
      { title: 'Motorbike Taxi 摩托計程車', hours: '橘色背心', lines: ['短程 1–2 公里約 20–40 THB，中程 3–5 公里約 40–80 THB', '一定要戴安全帽，抓緊後方扶手'] }] },
    { en: 'Boat', zh: '河船', cards: [
      { title: 'Chao Phraya Express', hours: '約 06:00 起', lines: ['橘旗船班次最多、最便宜，適合遊客', '主要碼頭：Sathorn（BTS Saphan Taksin）、Tha Chang（大皇宮）、Tha Tien（臥佛寺）', '票價約 15–30 THB，上船買票，準備零錢', '渡河小船約 3–5 THB'] }] }
  ],

  /* ---------- 行前清單 ---------- */
  packing: [
    { id: 'k1', t: '護照', note: '' },
    { id: 'k2', t: '電子入境卡 TDAC', note: '抵達前 72 小時內線上免費填寫，存好 QR Code' },
    { id: 'k3', t: '現金（2 萬台幣或等值）', note: '' },
    { id: 'k4', t: '旅遊／健康保險', note: '建議保額至少 15,000–30,000 美元' },
    { id: 'k5', t: '國際駕照', note: '' },
    { id: 'k6', t: '個人藥物＋處方箋', note: '原包裝，30 天份以內' },
    { id: 'k7', t: 'FM 收音機＋耳機', note: '大會英文傳譯用' },
    { id: 'k8', t: '舒適步行鞋、遮陽傘、帽子', note: '' },
    { id: 'k9', t: '小禮物', note: '' },
    { id: 'k10', t: '確認 DPA 卡資料是最新的', note: '' }
  ],

  /* ---------- 泰語小抄 ---------- */
  phrases: [
    { th: 'สวัสดีค่ะ / ครับ', rom: 'sa-wat-dee kha / khrap', zh: '你好（女生說 kha、男生說 khrap）' },
    { th: 'ขอบคุณค่ะ / ครับ', rom: 'khop-khun kha / khrap', zh: '謝謝' },
    { th: 'ไม่เป็นไร', rom: 'mai pen rai', zh: '沒關係' },
    { th: 'เท่าไหร่', rom: 'tao-rai', zh: '多少錢？' },
    { th: 'ห้องน้ำอยู่ที่ไหน', rom: 'hong-nam yoo tee-nai', zh: '廁所在哪裡？' },
    { th: 'ชื่อเล่นอะไร', rom: 'chue-len a-rai', zh: '你的綽號是什麼？' }
  ],

  /* ---------- 🔒 重要預約：只存在手機（這裡只放欄位名稱） ---------- */
  privateFields: [
    { key: 'eticket', label: '電子機票號碼 E-ticket', type: 'textarea', help: '三個人的號碼可以一行一個' },
    { key: 'ticketUrl', label: '大會票券 Ticket', type: 'url', photo: true, help: '可以填票券連結，也可以上傳票券截圖' },
    { key: 'mypass', label: 'MyPass 代表代碼', type: 'textarea', photo: true, help: '可以打字，也可以上傳三個人的 MyPass 截圖' },
    { key: 'insurance', label: '保險資料 Insurance', type: 'textarea', help: '保險公司、保單號碼、緊急聯絡電話' }
  ]
};
