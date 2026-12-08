/* =========================================================
   Bangkok 2026 · 泰國國際大會 —— 所有行程資料都在這個檔案
   ---------------------------------------------------------
   ✏️ 怎麼改：
   - 文字直接改引號裡面的字。中文和英文是成對的：zh／en、note／noteEn、desc／descEn……
     改中文時，記得也改旁邊的英文（媽媽看英文）。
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

  /* ---------- 電子入境卡 TDAC ---------- */
  tdac: {
    url: 'https://tdac.immigration.go.th/arrival-card/#/home',
    when: { zh: '抵達前 3 天內（72 小時內）線上填寫，免費。12/6 抵達 → 12/3 起可以填。', en: 'Fill it in online within 3 days (72 hours) before arrival. It is free. We land on 12/6, so you can fill it in from 12/3.' },
    prepare: [
      { zh: '護照與個人基本資料（姓名、護照號碼、國籍、出生日期等）', en: 'Passport and personal details (name, passport number, nationality, date of birth, etc.)' },
      { zh: '航班／交通資訊與抵達、離境日期', en: 'Flight details and your arrival and departure dates' },
      { zh: '在泰住宿飯店名稱與地址', en: 'Name and address of your hotel in Thailand' },
      { zh: '健康申報與近期旅遊史', en: 'Health declaration and recent travel history' },
      { zh: '可收信的電子郵件信箱（用於接收確認信與 QR Code）', en: 'An email address you can check (for the confirmation email and QR code)' }
    ],
    tips: [
      { zh: '送出後請務必將 QR Code 截圖存入手機或列印紙本，並保留確認郵件備查。', en: 'After you submit, save a screenshot of the QR code on your phone or print it, and keep the confirmation email.' },
      { zh: '部分欄位送出後無法修改，送出前請逐字核對。', en: 'Some fields cannot be changed after you submit, so check every word carefully first.' },
      { zh: '電子入境卡不等同於簽證；台灣護照持有人免簽入境停留期限為最長 30 天。', en: 'The arrival card is not a visa. With a Taiwan passport, you can stay visa-free for up to 30 days.' }
    ],
    // 填表時會用到的公開資料（飯店、航班）
    copy: [
      { label: 'Flight 航班', value: 'CX701 (HKG → BKK) · 2026/12/06' },
      { label: 'Departure 離境', value: 'CX750 (BKK → HKG) · 2026/12/16' },
      { label: 'Hotel 飯店', value: 'Mövenpick Hotel Sukhumvit 15 Bangkok' },
      { label: 'Address 地址', value: '47 Sukhumvit Rd, Khwaeng Khlong Toei Nuea, Watthana, Bangkok 10110' }
    ]
  },

  /* ---------- 航班 ---------- */
  flights: {
    baggage: '託運行李 每人 1 件 × 23 kg，香港轉機行李直掛',
    baggageEn: 'Checked bags: 1 × 23 kg per person, checked through to the destination (no pickup in Hong Kong)',
    outbound: {
      date: '2026-12-06', label: 'Depart 去程', duration: '約 6h 20m',
      legs: [
        { no: 'CX489', airline: 'Cathay Pacific', from: { code: 'TPE', name: '桃園機場 第一航廈', en: 'Taoyuan T1', time: '12:40' }, to: { code: 'HKG', name: '香港機場 T1', en: 'Hong Kong T1', time: '約 14:55' } },
        { no: 'CX701', airline: 'Cathay Pacific', from: { code: 'HKG', name: '香港機場 T1', en: 'Hong Kong T1', time: '16:00' }, to: { code: 'BKK', name: '蘇凡納布機場', en: 'Suvarnabhumi', time: '約 18:00' } }
      ],
      transfer: '班機延後｜香港轉機約 1 小時，15:25 登機', transferEn: 'Delayed | ~1 hr to connect in Hong Kong, board 3:25 PM'
    },
    'return': {
      date: '2026-12-16', label: 'Return 回程', duration: '7h 35m',
      legs: [
        { no: 'CX750', airline: 'Cathay Pacific', from: { code: 'BKK', name: '蘇凡納布機場', en: 'Suvarnabhumi', time: '11:40' }, to: { code: 'HKG', name: '香港機場 T1', en: 'Hong Kong T1', time: '15:30' } },
        { no: 'CX402', airline: 'Cathay Pacific', from: { code: 'HKG', name: '香港機場 T1', en: 'Hong Kong T1', time: '18:35' }, to: { code: 'TPE', name: '桃園機場 第一航廈', en: 'Taoyuan T1', time: '20:15' } }
      ],
      transfer: '香港轉機 3h 05m（15:30 抵達 → 18:35 起飛）', transferEn: 'Connect in Hong Kong · 3h 05m (land 3:30 PM → depart 6:35 PM)'
    },
    /* 香港轉機步驟（同一張機票、行李直掛、不入境） */
    hkTransfer: {
      steps: [
        { zh: '出發報到時：盡量拿到兩段登機證，並確認行李條上的目的地是最後一站（去程 BKK／回程 TPE）。', en: 'At check-in: try to get both boarding passes, and check that your bag tag shows your final stop (BKK going, TPE coming home).' },
        { zh: '在香港下飛機後，跟著「轉機 Transfer」的指標走，不要走「入境 Arrival」。', en: 'After landing in Hong Kong, follow the “Transfer” signs. Do not follow “Arrival”.' },
        { zh: '還沒有第二段登機證：到 5 樓的 E2 或 W1 轉機櫃檯，找國泰航空辦理。', en: 'No second boarding pass yet? Go to Transfer Desk E2 or W1 on Level 5 and ask Cathay Pacific.' },
        { zh: '過轉機安檢：液體每瓶 100 ml 以內，行動電源放隨身行李。', en: 'Go through transfer security. Liquids: 100 ml max per bottle. Power banks stay in your carry-on.' },
        { zh: '上 6 樓出境層，看螢幕確認登機門（登機門可能會改）。', en: 'Go up to Departures, Level 6, and check the screens for your gate (gates can change).' },
        { zh: '有些登機門很遠，要搭機場內的小火車，預留 15–20 分鐘；登機門在起飛前約 20 分鐘關閉。', en: 'Some gates are far and need the airport train, so allow 15–20 minutes. The gate closes about 20 minutes before departure.' }
      ],
      dont: { zh: '不用過香港海關、不用領行李，行李會直接送到下一站。', en: 'No Hong Kong immigration and no baggage pickup. Your bags go straight to your next stop.' }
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
    breakfast: '含早餐（Lelawadee Restaurant 自助早餐）', breakfastEn: 'Breakfast included (buffet at Lelawadee Restaurant)',
    toVenue: '到會場開車約 20 分鐘（3.2 公里）', toVenueEn: 'About 20 minutes by car to the convention (3.2 km)',
    checkInTime: '14:00', checkOutTime: '12:00',
    nights: 10,
    room: 'Superior Room × 1 · 3 人一房', roomEn: '1 Superior Room · 3 people',
    rate: 'THB 4,000／房／晚（含稅，大會團體價）', rateEn: 'THB 4,000 per room per night (tax included, convention group rate)',
    extraBed: '加床 THB 1,000／晚', extraBedEn: 'Extra bed: THB 1,000 per night',
    deposit: '訂房時先付一晚訂金；房費和其他費用自付', depositEn: 'One night’s deposit paid at booking; we pay the room and other charges ourselves',
    cancel: '入住前 2 天以前可取消；之後取消或未入住，收一晚房費', cancelEn: 'Free cancellation up to 2 days before check-in; after that, or if we don’t show up, one night is charged',
    luggage: '提早到或晚走：可以寄放行李，照常使用飯店設施', luggageEn: 'Arriving early or leaving late: you can leave your bags and still use the hotel facilities',
    perks: [
      { t: '免費嘟嘟車（飯店 ↔ 捷運站）', tEn: 'Free tuk-tuk (hotel ↔ train stations)', d: '到 BTS Asoke、MRT Sukhumvit、Terminal 21。不含機場接送（機場接送要另外付費、向飯店預約）', dEn: 'To BTS Asoke, MRT Sukhumvit and Terminal 21. Not to the airport (airport transfers cost extra; book with the hotel).' },
      { t: 'Chocolate Hour', tEn: 'Chocolate Hour', d: '每天 16:00–17:00 · Lelawadee Restaurant', dEn: 'Every day 4–5 PM · Lelawadee Restaurant' },
      { t: '每天 4 瓶礦泉水', tEn: '4 bottles of water a day', d: '放在房間', dEn: 'Left in the room' },
      { t: '泳池、健身房', tEn: 'Pool & gym', d: '免費使用；頂樓有 Rainforest Bar', dEn: 'Free to use; Rainforest Bar on the rooftop' },
      { t: '餐飲 8 折', tEn: '20% off food & drinks', d: '飯店所有餐廳', dEn: 'At all hotel restaurants' },
      { t: '洗衣 8 折', tEn: '20% off laundry', d: '乾洗除外，當下結帳', dEn: 'Not dry cleaning; pay at the time' },
      { t: 'Wi-Fi、迎賓飲料', tEn: 'Wi-Fi & welcome drink', d: '全館免費', dEn: 'Free throughout the hotel' }
    ],
    /* 飯店照片：cover 是外觀（放在「今晚住宿」上方），photos 在下方左右滑動 */
    cover: { src: 'images/hotel/exterior.jpg', en: 'Mövenpick Sukhumvit 15 at dusk', zh: '飯店外觀' },
    photos: [
      { src: 'images/hotel/room.jpg', en: 'Superior Room', zh: '我們的房型：高級客房', dEn: '3 people in one room; extra bed available.', d: '3 人一房，可以加床。' },
      { src: 'images/hotel/bathroom.jpg', en: 'Bathroom', zh: '浴室', dEn: 'Walk-in shower, bright marble finish.', d: '淋浴間，大理石風格。' },
      { src: 'images/hotel/amenities.jpg', en: 'Amenities', zh: '盥洗用品', dEn: 'Dental kit and more — but bring your own toothbrush to be eco-friendly.', d: '有牙刷組等備品；想環保可以自備。' },
      { src: 'images/hotel/breakfast.jpg', en: 'Breakfast buffet', zh: '自助早餐', dEn: 'Included every morning at Lelawadee Restaurant.', d: '每天早上在 Lelawadee Restaurant，已含在房價。' },
      { src: 'images/hotel/tuktuk.jpg', en: 'Free tuk-tuk', zh: '免費嘟嘟車', dEn: 'To BTS Asoke, MRT Sukhumvit and Terminal 21. Not to the airport.', d: '到 BTS Asoke、MRT Sukhumvit、Terminal 21，不到機場。' },
      { src: 'images/hotel/chocolate.jpg', en: 'Chocolate Hour', zh: '巧克力時光', dEn: 'Every day 4–5 PM at Lelawadee. Free for guests.', d: '每天 16:00–17:00，在 Lelawadee，住客免費。' },
      { src: 'images/hotel/fountain.jpg', en: 'Chocolate fountain', zh: '巧克力噴泉', dEn: 'Part of Chocolate Hour — a sweet break after a long day.', d: 'Chocolate Hour 的一部分，忙完一天來吃點甜的。' },
      { src: 'images/hotel/pool.jpg', en: 'Swimming pool', zh: '泳池', dEn: 'Free for guests.', d: '住客免費使用。' },
      { src: 'images/hotel/gym.jpg', en: 'Fitness center', zh: '健身房', dEn: 'Free for guests.', d: '住客免費使用。' },
      { src: 'images/hotel/garden.jpg', en: 'Rooftop garden', zh: '頂樓花園', dEn: 'Cabanas over a lily pond — a quiet spot to relax.', d: '睡蓮池上的涼亭，安靜放鬆的好地方。' },
      { src: 'images/hotel/lounge.jpg', en: 'Rooftop lounge', zh: '頂樓休息區', dEn: 'Open-air seating with city views.', d: '露天座位，看得到市景。' },
      { src: 'images/hotel/bar.jpg', en: 'Rainforest Bar', zh: '頂樓酒吧', dEn: 'On the rooftop; 20% off food & drinks for guests.', d: '在頂樓；住客餐飲 8 折。' },
      { src: 'images/hotel/welcome.jpg', en: 'Welcome drink', zh: '迎賓飲料', dEn: 'Served when you check in.', d: '辦理入住時招待。' }
    ],
    mapQuery: 'Mövenpick Hotel Sukhumvit 15 Bangkok',
    stations: [
      { line: 'MRT', name: 'Sukhumvit', exit: '3 號出口', exitEn: 'Exit 3' },
      { line: 'BTS', name: 'Nana', exit: '3 號出口', exitEn: 'Exit 3' },
      { line: 'BTS', name: 'Asoke', exit: '5 號出口', exitEn: 'Exit 5' }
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
    dmCallCenter: '+66 2 821 6634',         // 大會客服中心（Convention Call Center），24 小時
    dmCallCenterHours: { zh: '24 小時服務：12/4 早上 6:00 – 12/20 午夜', en: '24 hours a day: Dec 4, 6:00 AM – Dec 20, midnight' }
  },

  /* ---------- 每日行程 ----------
     time：'HH:MM'（下一站會參考）；type：airport / flight / bus / event / free / hotel
     en／zh：標題；note／noteEn：說明（中文／英文）
     official：JW Hub「My Trip」上的英文活動名稱
     code：活動小組代碼（MyPass、JW Hub 上的代碼，可公開）
     suggest：true = 時間是建議的，不是官方安排
     link：{ href, en, zh } 卡片上的按鈕
     place：'hotel' / 'venue' / 'BKK' / 'TPE'，或直接寫 Google Maps 搜尋字 */
  days: [
    { day: 1, date: '2026-12-06', wd: 'Sun', weekday: '週日', en: 'Arrival Day', zh: '抵達曼谷', stamp: '抵達', stampEn: 'Arrival',
      itinerary: [
        { id: 'd1-0', time: '10:10', type: 'airport', suggest: true, en: 'Arrive at Taoyuan Airport T1', zh: '抵達桃園機場 第一航廈',
          note: '建議起飛前 2.5 小時到：報到、託運行李、安檢、出境都要時間。到國泰航空櫃台報到，行李直掛到曼谷。',
          noteEn: 'Please arrive about 2.5 hours before the flight. Check-in, bag drop, security and passport control all take time. Check in at the Cathay Pacific counter; bags go straight through to Bangkok.', place: 'TPE' },
        { id: 'd1-1', time: '12:40', type: 'flight', en: 'TPE → HKG · CX489', zh: '桃園出發（班機延後）', note: '第一航廈，登機門 B7，12:10 開始登機。行李直掛到曼谷。', noteEn: 'Delayed. Terminal 1, Gate B7. Boarding starts at 12:10 PM. Bags are checked through to Bangkok.' },
        { id: 'd1-2', time: '16:00', type: 'flight', en: 'HKG → BKK · CX701', zh: '香港轉機（改搭 CX701）', note: '約 14:55 抵達香港，15:25 開始登機，轉機時間較趕。跟著「轉機 Transfer」指標走，不用入境、不用領行李；看螢幕確認登機門。', noteEn: 'Changed to CX701. Land in Hong Kong around 2:55 PM; boarding starts at 3:25 PM, so the connection is tight. Follow the “Transfer” signs; no immigration, no baggage pickup. Check the screens for your gate.',
          link: { href: '#/transit/flights/transfer', en: 'How to transfer', zh: '怎麼轉機' } },
        { id: 'd1-3', time: '18:00', type: 'flight', en: 'Arrive in Bangkok (approx.)', zh: '抵達蘇凡納布機場（預計）',
          note: '電子入境卡 TDAC 要在抵達前 3 天內填好，入境時出示 QR Code。', noteEn: 'Fill in the TDAC arrival card within 3 days before arrival, and show the QR code at immigration.',
          link: { href: '#/tools/tdac', en: 'Arrival Card', zh: '入境卡怎麼填' }, place: 'BKK' },
        { id: 'd1-4', time: '', type: 'hotel', en: 'Airport → Hotel', zh: '機場前往飯店',
          note: '交通方式待確認：Airport Rail Link 到 Makkasan，步行到 MRT Phetchaburi 再搭到 Sukhumvit；或搭 Grab／計程車。',
          noteEn: 'To be confirmed: Airport Rail Link to Makkasan, walk to MRT Phetchaburi, then ride to Sukhumvit. Or take a Grab / taxi.', tbd: true, place: 'hotel' },
        { id: 'd1-5', time: '', type: 'hotel', en: 'Check-in', zh: '入住 Mövenpick', note: '14:00 起可入住，含早餐。每天 16:00–17:00 有 Chocolate Hour。', noteEn: 'Check-in from 2:00 PM, breakfast included. Chocolate Hour every day 4–5 PM.', place: 'hotel' }
      ] },
    { day: 2, date: '2026-12-07', wd: 'Mon', weekday: '週一', en: 'Bethel Tour', official: 'Thailand Bethel: A Small Branch with a Big Heart', zh: '泰國伯特利：小小分部，大大愛心', stamp: '伯特利', stampEn: 'Bethel',
      itinerary: [
        { id: 'd2-1', time: '11:30', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'BET-7-MPK-3-G', place: 'hotel' },
        { id: 'd2-2', time: '', type: 'event', en: 'Bethel Tour', zh: '參觀泰國分部',
          note: '會走很多路（室內、戶外、草地、碎石路），穿舒適步行鞋，不穿高跟鞋。服裝端莊得體。',
          noteEn: 'Lots of walking, indoors and outdoors, on grass and gravel. Wear comfortable walking shoes, no high heels. Dress modestly.', place: 'https://maps.app.goo.gl/idxaxYioMmWx235j8' },
        { id: 'd2-3', time: '17:00', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：泰國伯特利', noteEn: 'From: Thailand Bethel' },
        { id: 'd2-3-arr', time: '18:00', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '', noteEn: '' },
        { id: 'd2-4', time: '18:30', type: 'free', walk: { zh: '從飯店走路約 3 分鐘', en: 'About a 3-min walk from the hotel' }, en: 'Dinner · Mariga', zh: '晚餐（Mariga）', note: '想吃：蟹肉炒飯、歐姆蛋。點 Map 看地點和路線。', noteEn: 'To try: crab fried rice and omelette. Tap Map for the location and directions.', place: 'https://maps.app.goo.gl/XNWrMuBQAy2XsDhb8' }
      ] },
    { day: 3, date: '2026-12-08', wd: 'Tue', weekday: '週二', en: 'Free Day · Shopping & Souvenirs', zh: '自由活動日：逛中央世界、買伴手禮', stamp: '自由日', stampEn: 'Free Day',
      itinerary: [
        { id: 'd3-b1', time: '', type: 'hotel', en: 'Breakfast at the hotel', zh: '飯店早餐（吃到 10:30）', note: '在 Lelawadee Restaurant，已含在房價。吃完回房間休息、整理一下，11:30 出發。', noteEn: 'At Lelawadee Restaurant, included in the room rate. After breakfast, rest in the room and get ready; leave at 11:30.', place: 'hotel' },
        { id: 'd3-b2', time: '11:30', type: 'bus', en: 'Hotel → centralwOrld', zh: '前往中央世界', note: '飯店免費嘟嘟車到 BTS Asoke → 搭 BTS 3 站到 Chit Lom → 走空橋（Skywalk）直接到 centralwOrld。全程約 25–30 分鐘。', noteEn: 'Free hotel tuk-tuk to BTS Asoke → BTS 3 stops to Chit Lom → walk the Skywalk straight into centralwOrld. About 25–30 minutes in total.',
          guide: [
            { zh: '推薦：嘟嘟車＋BTS', en: 'Best: tuk-tuk + BTS', items: [
              ['① 在飯店大廳搭免費嘟嘟車到 BTS Asoke（班次問門口人員）。', '① Take the free hotel tuk-tuk from the lobby to BTS Asoke. Ask the door staff for times.'],
              ['② 在 Asoke 站用售票機買單程票，或用感應式信用卡進站。', '② At Asoke, buy a single-journey ticket from the machine, or tap in with a contactless credit card.'],
              ['③ 搭往 Siam 方向（月台寫 Khu Khot）的車，坐 3 站：Nana → Phloen Chit → Chit Lom。', '③ Take the train toward Siam (the platform sign says Khu Khot). Ride 3 stops: Nana → Phloen Chit → Chit Lom.'],
              ['④ Chit Lom 出站後跟著 centralwOrld 指標走空橋，不用過馬路，約 5 分鐘。', '④ At Chit Lom, follow the centralwOrld signs along the Skywalk. No road crossing, about 5 minutes.']
            ] },
            { zh: '也可以', en: 'Other options', items: [
              ['走路到 BTS Nana（3 號出口），搭 2 站到 Chit Lom。', 'Walk to BTS Nana (Exit 3) and ride 2 stops to Chit Lom.'],
              ['Grab／計程車：在飯店門口上車，約 15–30 分鐘，看塞車情況。目的地輸入 centralwOrld。', 'Grab / taxi from the hotel entrance: about 15–30 minutes depending on traffic. Set the destination to centralwOrld.']
            ] }
          ] },
        { id: 'd3-b3', time: '12:00', type: 'free', en: 'Shopping at centralwOrld', zh: '逛中央世界購物商場', note: '10:00 開門，裡面很涼快，可以待一整個下午。買完伴手禮再回飯店。', noteEn: 'Opens at 10 AM and it is nice and cool inside, so you can stay all afternoon. After buying souvenirs, head back to the hotel.', place: 'https://maps.app.goo.gl/VNAUbA1VVbSYVtw87' },
        { id: 'd3-b3c', time: '14:00', type: 'free', en: 'Coffee Break · Blue Coffee (5F)', zh: '下午茶（centralwOrld 5 樓 Blue Coffee）', note: '點了 Soft Matcha、Soft Cocoa，還吃了泰式起司蛋糕和杏仁巧克力餅乾。', noteEn: 'Had a Soft Matcha and a Soft Cocoa, plus Thai-style cheesecake and almond chocolate cookies.' },
        { id: 'd3-b4', time: '', type: 'free', en: 'Souvenirs · Big C Rajdamri', zh: '買伴手禮（Big C 大超市）', note: '就在 centralwOrld 對面，走天橋過去。泰國零食、果乾、泰式奶茶粉都在這裡一次買齊，價格也比商場便宜。建議逛完 centralwOrld 最後再買，才不用一路提著走。', noteEn: 'Right across from centralwOrld; cross on the footbridge. Thai snacks, dried fruit and Thai tea mix all in one place, and cheaper than the mall. Shop here last so you don’t have to carry bags all day.',
          guide: [
            { zh: '伴手禮清單', en: 'Souvenir ideas', items: [
              ['芒果乾等果乾、泰式奶茶粉（手標牌）、海苔零食、蝦餅、咖哩醬包。', 'Dried mango and other dried fruit, Thai tea mix (ChaTraMue), seaweed snacks, prawn crackers, curry paste packs.'],
              ['泰式香草鼻通棒（Ya Dom）、香氛小物：輕巧好送。', 'Thai herbal inhalers (Ya Dom) and small scented gifts: light and easy to give.'],
              ['想買包包、布製小物，centralwOrld 裡有 NaRaYa。', 'For fabric bags and accessories, there is a NaRaYa store in centralwOrld.']
            ] },
            { zh: '小提醒', en: 'Tips', items: [
              ['醬料、液體超過 100 ml 要放託運行李，不能帶上飛機。', 'Sauces and liquids over 100 ml must go in checked bags, not your carry-on.'],
              ['回程搭 Grab，就不用提著大包小包擠 BTS。', 'Take a Grab back so you don’t have to carry heavy bags on the BTS.']
            ] }
          ], place: 'Big C Supercenter Rajdamri' },
        { id: 'd3-b5', time: '', type: 'hotel', en: 'BTS + tuk-tuk back to the hotel', zh: '搭 BTS＋嘟嘟車回飯店', note: '傍晚太塞車，改搭 BTS：Chit Lom 坐 3 站到 Asoke，從 1 號出口搭飯店免費嘟嘟車回飯店（約半小時一班）。', noteEn: 'Traffic was too heavy, so we took the BTS: 3 stops from Chit Lom to Asoke, then the free hotel tuk-tuk from Exit 1 (about every 30 minutes).',
          guide: [
            { zh: '回程路線', en: 'Route back', items: [
              ['① 從 centralwOrld（或 Big C）走空橋到 BTS Chit Lom 站。', '① Walk the Skywalk from centralwOrld (or Big C) to BTS Chit Lom.'],
              ['② 搭往 Kheha 方向的車，坐 3 站：Phloen Chit → Nana → Asoke。', '② Take the train toward Kheha. Ride 3 stops: Phloen Chit → Nana → Asoke.'],
              ['③ Asoke 從 1 號出口出站，搭飯店免費嘟嘟車回飯店，約半小時一班。', '③ Leave Asoke by Exit 1 and take the free hotel tuk-tuk back. It runs about every 30 minutes.']
            ] },
            { zh: '小提醒', en: 'Tips', items: [
              ['傍晚下班時間路上很塞，搭 BTS 比 Grab 快。', 'Roads are jammed at evening rush hour, so the BTS is faster than a Grab.'],
              ['剛錯過嘟嘟車也可以直接走回飯店，或在 Nana 下車從 3 號出口走回去。', 'If you just missed the tuk-tuk, you can walk back, or get off at Nana and walk from Exit 3.']
            ] }
          ], place: 'hotel' },
      ] },
    { day: 4, date: '2026-12-09', wd: 'Wed', weekday: '週三', en: 'Kanchanaburi', official: 'Kanchanaburi: Let’s Go to Mallika!', zh: '北碧府——茉莉之城！', stamp: '北碧', stampEn: 'Kanchana\u00ADburi',
      itinerary: [
        { id: 'd4-1', time: '07:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'KAN-9-MPK-1', place: 'hotel' },
        { id: 'd4-2', time: '', type: 'event', en: 'Day trip', zh: '北碧府一日行程',
          maps: [{ zh: '桂河大橋', en: 'River Kwai Bridge', q: 'Bridge on the River Kwai, Kanchanaburi' }, { zh: 'Mallika City', en: 'Mallika City', q: 'Mallika City R.E.124, Kanchanaburi' }],
          note: '桂河大橋 → Mallika City（午餐泰式自助餐）→ 泰服體驗（自由參加）。整天沒有冷氣，做好防曬。',
          noteEn: 'River Kwai Bridge → Mallika City (Thai buffet lunch) → Thai costume (optional). No air-conditioning all day, so protect yourself from the sun.',
          guide: [
            { zh: '行程重點', en: 'Highlights', items: [
              ['① 桂河大橋：參觀有歷史的鐵橋。戶外露天，走路量中等。', '① Bridge on the River Kwai: visit the historic bridge. Open-air, moderate walking.'],
              ['② Mallika City R.E. 124：傳統暹羅小鎮，有古老房屋、商店和文化活動。走滿多路，有木頭地板、地面不平；很多地方有屋頂和樹蔭。', '② Mallika City R.E. 124: a traditional Siamese town with old houses, shops and cultural activities. A fair amount of walking on wooden floors and uneven ground; many areas have roofs and trees for shade.'],
              ['③ 泰國傳統服飾體驗（自由參加）：自己選衣服和顏色，換裝約 30 分鐘，人多時會分組。換好後置物櫃鑰匙要收好。', '③ Thai traditional costume (optional): choose your outfit and color; changing takes about 30 minutes. Groups may be split if busy. Keep your locker key safe.'],
              ['④ 午餐：Mallika City 泰式自助餐。', '④ Lunch: Thai buffet at Mallika City.']
            ] },
            { zh: '安全注意', en: 'Safety', warn: true, items: [
              ['整趟行程沒有任何冷氣區域，做好防曬、多喝水。', 'There is no air-conditioned area on this trip. Protect yourself from the sun and drink water.'],
              ['桂河大橋是還在使用的鐵路：小心枕木間的空隙和螺栓。聽到火車警示聲，立刻走到安全平台、站在紅線後面。', 'The bridge is an active railway. Watch your step between the wooden ties and bolts. If you hear a train warning, move to a safety platform right away and stand behind the red line.'],
              ['東西掉進河裡就找不回來了，手機和隨身物品要拿好。', 'Anything dropped into the river is lost, so hold on to your phone and belongings.'],
              ['Mallika City 的觀景塔不可以爬：樓梯又陡又窄。', 'Do not climb the observation tower at Mallika City. The stairs are steep and narrow.']
            ] },
            { zh: '集合與購物', en: 'Meeting points & shopping', items: [
              ['記住車號、車子顏色和座位；集合時間前 5 分鐘回到集合點，上車前會點名。', 'Remember your bus number, bus color and seat. Be back at the meeting point 5 minutes early; heads are counted before boarding.'],
              ['有些紀念品和宗教或暴力主題（武器、軍事）有關，不確定就先問小組協助員（Group Helper）。', 'Some souvenirs relate to religion or violent themes (weapons, military). If unsure, ask your Group Helper first.']
            ] },
            { zh: '穿著與攜帶', en: 'Wear & bring', items: [
              ['好走的鞋、輕薄透氣的衣服、帽子、太陽眼鏡、雨傘、飲用水。服裝端莊；要換泰服的人穿好穿脫的衣服。', 'Comfortable walking shoes, light breathable clothes, a hat, sunglasses, an umbrella and water. Dress modestly; wear easy-to-change clothes if you join the costume activity.']
            ] }
          ] },
        { id: 'd4-3', time: '16:00', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：北碧府', noteEn: 'From: Kanchanaburi' },
        { id: 'd4-3-arr', time: '18:59', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '', noteEn: '' }
      ] },
    { day: 5, date: '2026-12-10', wd: 'Thu', weekday: '週四', en: 'Friendship Sharing', official: 'Friendship Sharing', zh: '友誼交流', stamp: '友誼', stampEn: 'Friendship',
      itinerary: [
        { id: 'd5-1', time: '07:30', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）。搭接駁車或 BTS 到指定的王國聚會所。', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd). Go by shuttle or BTS to the assigned Kingdom Hall.', code: 'FS-10-MPK-K6-3', place: 'hotel' },
        { id: 'd5-2', time: '', type: 'event', en: 'Field service', zh: '和泰國會眾一起傳道', note: '傳道後回王國聚會所吃簡單午餐、交流。帶傘遮陽，穿透氣的棉麻衣物。', noteEn: 'After the ministry, a simple lunch and fellowship at the Kingdom Hall. Bring an umbrella for the sun and wear light cotton or linen.' },
        { id: 'd5-3', time: '14:00', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：王國聚會所', noteEn: 'From: the Kingdom Hall' },
        { id: 'd5-3-arr', time: '15:15', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '', noteEn: '' },
        { id: 'd5-4', time: '16:30', type: 'free', walk: { zh: '從飯店走路約 7 分鐘', en: 'About a 7-min walk from the hotel' }, en: 'Thai massage · Health Land Asoke', zh: '泰式按摩（Health Land 阿索克店）', note: 'เฮลท์แลนด์ อโศก。點 Map 看地點和路線。', noteEn: 'เฮลท์แลนด์ อโศก. Tap Map for the location and directions.', place: 'https://maps.app.goo.gl/tE5cKXEjtRkTmS5s8' }
      ] },
    { day: 6, date: '2026-12-11', wd: 'Fri', weekday: '週五', en: 'Convention · Day 1', official: 'International Convention—Your Spiritual Highlight in the Land of Smiles!', zh: '國際大會——在微笑之國的亮點！', stamp: '大會一', stampEn: 'Conv. 1',
      itinerary: [
        { id: 'd6-1', time: '08:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'IC-11-MPK-7', place: 'hotel' },
        { id: 'd6-2', time: '', type: 'event', en: 'Convention program', zh: '大會節目', note: '英文即時傳譯用 FM（88–107 MHz），記得帶收音機和耳機。', noteEn: 'English interpretation on FM (88–107 MHz). Bring your radio and earphones.', place: 'venue' },
        { id: 'd6-3', time: '', type: 'event', en: 'Lunch box', zh: '午餐便當（攤位服務到 13:00）', note: '用歡迎包裡的餐券領取，菜單在 Convention 頁。', noteEn: 'Use the meal ticket in your welcome pack; served until 1:00 PM. Menu on the Convention page.' },
        { id: 'd6-4', time: '16:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：大會會場', noteEn: 'From: the convention venue' },
        { id: 'd6-4-arr', time: '', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: 'JW Hub 行程寫到 19:59，實際到飯店時間以現場為準。', noteEn: 'JW Hub lists the day until 7:59 PM; the actual arrival time depends on the day.', tbd: true }
      ] },
    { day: 7, date: '2026-12-12', wd: 'Sat', weekday: '週六', en: 'Convention · Day 2', official: 'International Convention—Your Spiritual Highlight in the Land of Smiles!', zh: '國際大會——在微笑之國的亮點！', stamp: '大會二', stampEn: 'Conv. 2',
      itinerary: [
        { id: 'd7-1', time: '08:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'IC-12-MPK-7', place: 'hotel' },
        { id: 'd7-2', time: '', type: 'event', en: 'Convention program', zh: '大會節目', note: '', noteEn: '', place: 'venue' },
        { id: 'd7-3', time: '', type: 'event', en: 'Lunch box', zh: '午餐便當（攤位服務到 13:00）', note: '', noteEn: '' },
        { id: 'd7-4', time: '17:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：大會會場', noteEn: 'From: the convention venue' },
        { id: 'd7-4-arr', time: '', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: 'JW Hub 行程寫到 19:59，實際到飯店時間以現場為準。', noteEn: 'JW Hub lists the day until 7:59 PM; the actual arrival time depends on the day.', tbd: true },
        { id: 'd7-5', time: '', type: 'free', en: 'Chatuchak Market', zh: '洽圖洽市集（選擇性）', note: '只有週六、日 8:30–22:00。', noteEn: 'Optional. Open Saturdays and Sundays only, 8:30 AM–10:00 PM.', place: 'Chatuchak Weekend Market' }
      ] },
    { day: 8, date: '2026-12-13', wd: 'Sun', weekday: '週日', en: 'Convention · Day 3', official: 'International Convention—Your Spiritual Highlight in the Land of Smiles!', zh: '國際大會——在微笑之國的亮點！', stamp: '大會三', stampEn: 'Conv. 3',
      itinerary: [
        { id: 'd8-1', time: '08:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'IC-13-MPK-7', place: 'hotel' },
        { id: 'd8-2', time: '', type: 'event', en: 'Convention program', zh: '大會節目', note: '', noteEn: '', place: 'venue' },
        { id: 'd8-3', time: '', type: 'event', en: 'Lunch box', zh: '午餐便當（攤位服務到 13:00）', note: '', noteEn: '' },
        { id: 'd8-4', time: '17:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：大會會場', noteEn: 'From: the convention venue' },
        { id: 'd8-4-arr', time: '', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: 'JW Hub 行程寫到 19:59，實際到飯店時間以現場為準。', noteEn: 'JW Hub lists the day until 7:59 PM; the actual arrival time depends on the day.', tbd: true }
      ] },
    { day: 9, date: '2026-12-14', wd: 'Mon', weekday: '週一', en: 'Encouraging Gathering', official: 'An Encouraging Gathering with Your Thailand Family', zh: '與泰國家人共度的大會代表聚會', stamp: '聚會', stampEn: 'Gathering',
      itinerary: [
        { id: 'd9-1', time: '12:00', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'EG-14-MPK-3', place: 'hotel' },
        { id: 'd9-2', time: '', type: 'event', en: 'Gathering with Thai family', zh: '代表聚會', note: '請不要發布聚會表演的影片或照片。', noteEn: 'Please do not post performance videos or photos of the gathering.' },
        { id: 'd9-3', time: '17:30', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：代表聚會', noteEn: 'From: the gathering' },
        { id: 'd9-3-arr', time: '19:30', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '', noteEn: '' }
      ] },
    { day: 10, date: '2026-12-15', wd: 'Tue', weekday: '週二', en: 'Damnoen Saduak', official: 'Damnoen Saduak: Thailand’s Vibrant Floating Markets', zh: '丹嫩沙朵：泰國最熱鬧的水上市場', stamp: '水上市場', stampEn: 'Floating Market',
      itinerary: [
        { id: 'd10-1', time: '07:30', type: 'bus', en: 'Pick-up at Mövenpick', zh: '飯店上車', note: '上車地點：Mövenpick 大廳（47 Sukhumvit Rd）', noteEn: 'Pick-up: Mövenpick lobby (47 Sukhumvit Rd)', code: 'DMS-15-MPK-1', place: 'hotel' },
        { id: 'd10-1b', time: '08:30', type: 'bus', en: 'Rest stop · Mae Klong', zh: '休息站（美功 Mae Klong）', note: '大約時間。可以上廁所、買點東西。', noteEn: 'Approximate time. Restroom and snacks.', place: 'Mae Klong, Samut Songkhram' },
        { id: 'd10-2', time: '', type: 'event', en: 'Floating market', zh: '水上市場', place: 'Damnoen Saduak Floating Market',
          note: '水上市場（步行組或乘船組）→ 購物自由時間 → Kwan Damnoen 午餐（泰式自助餐，有冷氣）。',
          noteEn: 'Floating market (walking or boat group) → shopping & free time → lunch at Kwan Damnoen (Thai buffet, air-conditioned).',
          guide: [
            { zh: '行程重點', en: 'Highlights', items: [
              ['① 水上市場分兩組，看你的車號：6、7 號車是步行組（A 組），在市場周圍走走、拍照，走路量中等；8、9、10 號車是乘船組（B 組），搭手划船從水上逛市場，船上有遮陽傘。', '① The floating market has two groups; check your bus number. Buses 6 & 7 (Group A) walk around the market — moderate walking. Buses 8, 9 & 10 (Group B) see the market from a rowing boat with a sun umbrella.'],
              ['② 購物與自由時間：自己逛、拍照、買東西，記得集合地點和回程時間。', '② Shopping & free time: explore, take photos and shop at your own pace. Remember the meeting point and return time.'],
              ['③ 午餐：Kwan Damnoen 泰式自助餐（有冷氣）。', '③ Lunch: Thai buffet at Kwan Damnoen (air-conditioned).']
            ] },
            { zh: '安全注意', en: 'Safety', warn: true, items: [
              ['步行組：步道可能不平，有台階和高低差；人多的地方要小心。', 'Walking group: paths can be uneven, with steps and different levels. Be careful in crowds.'],
              ['乘船組：船移動或靠岸時小心手指被夾到，不要把手放在船身外緣。上下船聽從指示。', 'Boat group: watch your fingers when the boat moves or docks, and keep your hands off the outside edge of the boat. Follow the boarding instructions.'],
              ['在船上或水邊，手機和貴重物品要拿好。', 'Hold on to your phone and valuables on the boat or near the water.'],
              ['有些紀念品和宗教或暴力主題（武器、軍事）有關，不確定就先問小組協助員（Group Helper）。', 'Some souvenirs relate to religion or violent themes (weapons, military). If unsure, ask your Group Helper first.']
            ] },
            { zh: '穿著與攜帶', en: 'Wear & bring', items: [
              ['好走的鞋、輕薄透氣的衣服、帽子、太陽眼鏡、雨傘、飲用水。大多在戶外，部分有遮蔭。', 'Comfortable walking shoes, light breathable clothes, a hat, sunglasses, an umbrella and water. Mostly outdoors, with some shade.']
            ] }
          ] },
        { id: 'd10-3', time: '14:15', type: 'bus', en: 'Depart for hotel', zh: '回程上車', note: '出發地點：丹嫩沙朵水上市場', noteEn: 'From: Damnoen Saduak Floating Market' },
        { id: 'd10-3b', time: '15:00', type: 'bus', en: 'Rest stop · gas station', zh: '休息站（加油站）', note: '大約時間。可以上廁所、買點東西。', noteEn: 'Approximate time. Restroom and snacks.' },
        { id: 'd10-3-arr', time: '17:00', type: 'hotel', en: 'Arrive at Mövenpick', zh: '抵達飯店', note: '晚上整理行李。明天 07:30 出發去機場。', noteEn: 'Pack your bags tonight. We leave for the airport at 7:30 AM tomorrow.' }
      ] },
    { day: 11, date: '2026-12-16', wd: 'Wed', weekday: '週三', en: 'Departure', zh: '收拾行李，回家', stamp: '回家', stampEn: 'Home',
      itinerary: [
        { id: 'd11-1', time: '07:15', type: 'hotel', suggest: true, en: 'Check-out', zh: '退房', note: '早點吃早餐、退房，行李帶齊。', noteEn: 'Have an early breakfast, check out, and make sure you have all your bags.', place: 'hotel' },
        { id: 'd11-1b', time: '07:30', type: 'hotel', suggest: true, en: 'Leave for the airport', zh: '出發去機場',
          note: '早上 7–9 點是尖峰，開車到機場約 45–75 分鐘。搭 Grab／計程車，或 Airport Rail Link。',
          noteEn: '7–9 AM is rush hour; the drive takes about 45–75 minutes. Take a Grab / taxi, or the Airport Rail Link.', place: 'BKK' },
        { id: 'd11-1c', time: '08:40', type: 'airport', suggest: true, en: 'Arrive at Suvarnabhumi Airport', zh: '抵達蘇凡納布機場',
          note: '建議起飛前 3 小時到：曼谷機場報到、安檢、出境排隊常常很久。到國泰航空櫃台報到，行李直掛回桃園。',
          noteEn: 'Please arrive about 3 hours before the flight. Lines for check-in, security and passport control in Bangkok are often long. Check in at the Cathay Pacific counter; bags go straight through to Taoyuan.', place: 'BKK' },
        { id: 'd11-2', time: '11:40', type: 'flight', en: 'BKK → HKG · CX750', zh: '曼谷出發', note: '15:30 抵達香港。', noteEn: 'Land in Hong Kong at 3:30 PM.' },
        { id: 'd11-3', time: '18:35', type: 'flight', en: 'HKG → TPE · CX402', zh: '香港轉機', note: '15:30 抵達香港，轉機 3h 05m。跟著「轉機 Transfer」指標走，不用入境、不用領行李。20:15 抵達桃園第一航廈。', noteEn: 'Land in Hong Kong at 3:30 PM. 3h 05m to change planes. Follow the “Transfer” signs; no immigration, no baggage pickup. Land at Taoyuan Terminal 1 at 8:15 PM.',
          link: { href: '#/transit/flights/transfer', en: 'How to transfer', zh: '怎麼轉機' } }
      ] }
  ],

  /* ---------- 大會 ---------- */
  convention: {
    lunch: [
      { std: ['Potato salad with ebiko', 'Chicken yakiniku with mushroom and leeks', 'Grilled salmon with salt and condiments', 'Japanese rice'],
        stdZh: ['蝦卵馬鈴薯沙拉', '香菇青蔥雞肉燒肉', '鹽烤鮭魚佐調味料', '日式白飯'],
        veg: ['Mixed salad with tofu and lemon vinaigrette', 'Curry-roasted cauliflower with tomato', 'Vegetable ratatouille', 'Quinoa fried rice with mixed vegetables'],
        vegZh: ['豆腐綜合沙拉佐檸檬油醋', '咖哩烤白花椰菜佐番茄', '普羅旺斯燉蔬菜', '什錦蔬菜藜麥炒飯'] },
      { std: ['Sweet potato and chickpea salad with Caesar dressing', 'Tomato caprese with smoked chicken and balsamic dressing', 'Cajun-roasted chicken with grilled zucchini and potatoes', 'Gluten-free penne with chicken, tomato, and basil sauce'],
        stdZh: ['地瓜鷹嘴豆沙拉佐凱薩醬', '番茄卡布里沙拉佐煙燻雞肉與巴薩米克醋', '卡津烤雞佐烤櫛瓜與馬鈴薯', '無麩質筆管麵佐雞肉番茄羅勒醬'],
        veg: ['Grilled tofu with tamarind sauce', 'Deep-fried chive dumplings', 'Stir-fried mixed mushrooms and carrots', 'Steamed jasmine rice'],
        vegZh: ['烤豆腐佐羅望子醬', '炸韭菜餃', '炒什錦菇與紅蘿蔔', '茉莉香米飯'] },
      { std: ['Greek salad with feta cheese', 'Sweet corn rib with garlic mayonnaise', 'BBQ chicken thigh with grilled vegetables', 'Roasted pork neck with mashed potatoes and mustard cream sauce'],
        stdZh: ['希臘沙拉佐菲達起司', '玉米排佐蒜味美乃滋', 'BBQ 雞腿佐烤蔬菜', '烤豬頸肉佐馬鈴薯泥與芥末奶油醬'],
        veg: ['Greek salad', 'Grilled tofu with salsa verde', 'Miso mushroom bowl', 'Cauliflower steak with bell pepper sauce'],
        vegZh: ['希臘沙拉', '烤豆腐佐青醬莎莎', '味噌菇菇碗', '白花椰菜排佐甜椒醬'] }
    ],
    tips: [
      { en: 'Social media', zh: '社群分享先等一等',
        body: '請不要發布聚會表演的影片或照片。旅途照片、活動照片和大會片段，等一週節目結束後再公開分享，也先問過對方願不願意被貼出來。',
        bodyEn: 'Please do not post performance videos or photos of the Encouraging Gathering. For travel moments, activities, or glimpses of the convention, wait until the week-long program is complete before sharing publicly. Not everyone wants their photo posted, so ask first.' },
      { en: 'Shopping', zh: '購買珠寶前想一想',
        body: '彩色珠串手環、幸運石、吉祥石、九寶戒指等，在泰國常被當作護身符。不確定時可以問當地志願人員；手工織品、藝術品、當地零食都是好選擇。',
        bodyEn: 'Colorful bead bracelets, lucky stones, auspicious stones and nine-gem (noppakau) rings are often worn as charms in Thailand. If you are not sure, ask the local volunteers. Handmade textiles, artwork and local snacks are great choices.' },
      { en: 'Tipping', zh: '小費怎麼給',
        body: '在泰國給小費不是必要的，但對方會很感謝。餐廳帳單已含服務費就不用另外給；路邊攤一般不用給。搭計程車可以把車資湊整數（例如 92 泰銖付 100），說「ทิปให้คุณค่ะ／ครับ」（tip hai khun kha／khrap，這是給你的小費）。參加大城、北碧、丹嫩沙朵等團體行程，可以給導遊一點小費，他們很多收入靠小費；也可以謝謝幫忙的司機。飯店房務、行李員，或幫忙拍照、划船的人，給不給都自己決定。發自內心的一點心意，就能讓人感到溫暖。',
        bodyEn: 'Tipping is optional in Thailand, but it is appreciated. If the bill already includes a service charge, no extra tip is needed. Street food vendors usually do not expect tips. In a taxi, you can round up the fare (for example, pay 100 baht for a 92-baht ride) and say “ทิปให้คุณค่ะ／ครับ” (tip hai khun kha／khrap, “this is for you”). On tours like Ayutthaya, Kanchanaburi or Damnoen Saduak, consider a small tip for your guide, since many guides rely on tips; you can thank the bus driver too. For hotel housekeeping, porters, or someone who takes your photo or paddles your boat, it is up to you. A small, sincere gesture can mean a lot.' },
      { en: 'Dress code', zh: '服裝儀容',
        body: '導覽行程穿舒適的衣服和鞋子；部分景點（例如大城歷史公園）女性要穿長褲或裙子、不穿無袖。參觀伯特利不穿高跟鞋。天氣熱，選亞麻、棉質等透氣衣物，帶帽子或傘遮陽。',
        bodyEn: 'Wear comfortable clothes and shoes on tours. At some places, like Ayutthaya Historical Park, women should wear long pants or skirts, and no sleeveless tops. No high heels at Bethel. It is hot and humid, so choose light, breathable cotton or linen, and bring a hat or umbrella.' },
      { en: 'Safety', zh: '安全提醒',
        body: '過馬路時即使綠燈，也要先確認車輛停下來。個人藥物用原包裝、附處方箋，30 天份以內。出發前確認 DPA 卡資料是最新的。',
        bodyEn: 'Even on a green light, make sure cars have stopped before you cross. Keep personal medicine in its original box with the prescription, no more than 30 days’ supply. Check that your DPA card is up to date before the trip.' },
      { en: 'Thai nicknames', zh: '泰國人的綽號',
        body: '大多數泰國人平常用綽號（ชื่อเล่น），例如 Nok（鳥）、Dao（星星）、Lek（小）。問對方的綽號是很好的開場白！',
        bodyEn: 'Most Thai people go by a nickname (ชื่อเล่น, “play name”), like Nok (bird), Dao (star) or Lek (small). Asking someone’s nickname is a great way to start a conversation!' }
    ]
  },

  /* ---------- 曼谷散策（來自「曼谷散策」表） ----------
     cat：cafe / shop / culture / eat / sky
     photo：Wikimedia Commons 檔名（自由授權，用來標示出處）；照片本身存在 images/places/地點id.jpg；換照片時直接換那個檔案；photoType：area＝周邊街景、illus＝示意照，不寫＝就是這個地點
     go：怎麼去。從飯店出發，先走到（或搭免費嘟嘟車到）BTS Asoke／MRT Sukhumvit
         route：搭哪條線、幾站；tip／tipEn：出站後怎麼走 */
  places: [
    { id: 'p1', photo: 'Soi_Thong_Lor_26_Sep_2012.JPG', photoType: 'area', cat: 'cafe', name: 'BENKOFF', zh: '臘腸狗咖啡店', desc: '店內小、座位少，主要買咖啡和臘腸狗盲盒。', descEn: 'A small shop with few seats. Mostly for take-away coffee and dachshund blind boxes.', hours: '7:00–16:00', hoursEn: '7 AM–4 PM', price: '', map: 'https://maps.app.goo.gl/fSboW7HsW4Y1nVfL7', go: { route: 'BTS Asoke → Thong Lo · 2 站', routeEn: '2 stops', tip: '在 Thonglor 區的巷子裡，出站後依 Google Maps 步行或搭 Grab。', tipEn: 'In a side street in Thonglor. Walk with Google Maps or take a Grab from the station.' } },
    { id: 'p2', photo: 'Drip_Coffee_Bangkok.jpg', photoType: 'illus', cat: 'cafe', name: 'Piccolo Vicolo Cafe', zh: '巷子裡的咖啡店', desc: 'Ratchathewi 區，藏在巷子中。', descEn: 'Hidden in a lane in Ratchathewi.', hours: '9:00–17:00 · 週二休', hoursEn: '9 AM–5 PM · Closed Tue', price: '', map: 'https://maps.app.goo.gl/5dNbxCuWu24kG89u7', go: { route: 'BTS Asoke → Ratchathewi · 5 站，不用轉車', routeEn: '5 stops, no change', tip: '1 號出口出站，步行約 750 公尺（約 10 分）。在 GalileOasis 藝文大樓裡，可以和金湯普森博物館排同一天。', tipEn: 'Exit 1, then walk about 750 m (10 min). Inside the GalileOasis building — easy to pair with Jim Thompson House.' } },
    { id: 'p3', photo: 'Talat_Noi_Street_Art.jpg', photoType: 'area', cat: 'cafe', name: 'Mother Roaster', zh: '唐人街裡的咖啡店', desc: 'Talat Noi 老街區。', descEn: 'In the old Talat Noi neighborhood.', hours: '10:00–17:00', hoursEn: '10 AM–5 PM', price: '', map: 'https://maps.app.goo.gl/2tfSH7idmBat3f1F9', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', routeEn: '6 stops', tip: '2 號出口出站，步行約 900 公尺到 Talat Noi，找 San Chao Rong Kueak 巷口的 Mother Roaster 壁畫。', tipEn: 'Exit 2, walk about 900 m to Talat Noi. Look for the Mother Roaster mural at the San Chao Rong Kueak lane.' } },
    { id: 'p4', photo: 'Yaowarat_at_night_(32455695783).jpg', photoType: 'area', cat: 'cafe', name: 'Wallflowers Café', zh: '復古森林系咖啡', desc: '復古懷舊的森林系裝潢，晚上是酒吧。', descEn: 'Vintage, plant-filled café; a bar in the evening.', hours: '10:00–00:00', hoursEn: '10 AM–midnight', price: '', map: 'https://maps.app.goo.gl/zVah6Zz6b2kjcvYq5', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', routeEn: '6 stops', tip: '步行約 400 公尺（5–7 分）。注意是唐人街的 Soi Nana，不是飯店附近 Sukhumvit 的 Soi Nana！', tipEn: 'Walk about 400 m (5–7 min). Note: this is Soi Nana in Chinatown, not the Soi Nana near our hotel!' } },
    { id: 'p5', photo: 'Iconsiam_shopping_mall.jpg', cat: 'shop', name: 'ICONSIAM', zh: '暹羅天地', desc: '有室內水上市場，曼谷必去。', descEn: 'Has an indoor floating market. A Bangkok must-see.', hours: '', price: '', map: 'https://maps.app.goo.gl/S4Wcy2vzimekHv5Q7', go: { route: 'BTS Asoke → Siam 轉 Silom 線 → Krung Thon Buri 轉金線 → Charoen Nakhon', routeEn: 'Change at Siam (Silom Line), then at Krung Thon Buri (Gold Line)', tip: 'Charoen Nakhon 站出站就是 ICONSIAM。也可以到 BTS Saphan Taksin 2 號出口，從 Sathorn 碼頭搭接駁船（免費接駁船 2023 年起改由船公司收費）。', tipEn: 'ICONSIAM is right outside Charoen Nakhon station. Or go to BTS Saphan Taksin Exit 2 and take the shuttle boat from Sathorn Pier (now a paid boat).' } },
    { id: 'p6', photo: 'Emporium_mall_entrance_from_BTS_Phrom_Phong_elevated_skywalk.jpg', cat: 'shop', name: 'EMPORIUM', zh: '高單價購物中心', desc: '交通方便。', descEn: 'Upscale mall, easy to reach.', hours: '', price: '', map: 'https://maps.app.goo.gl/yrdfNJVR8dWQgFkC7', go: { route: 'BTS Asoke → Phrom Phong · 1 站', routeEn: '1 stop', tip: '出站直通 EMPORIUM。', tipEn: 'The station connects directly to EMPORIUM.' } },
    { id: 'p7', photo: 'Emsphere,_Bangkok,_June_2024.jpg', cat: 'shop', name: 'EMSPHERE', zh: 'EMSPHERE 購物中心', desc: '離飯店不遠。', descEn: 'Not far from the hotel.', hours: '', price: '', map: 'https://maps.app.goo.gl/orv9E1hSn6FY9Kwt9', go: { route: 'BTS Asoke → Phrom Phong · 1 站', routeEn: '1 stop', tip: '就在 EMPORIUM 對面。', tipEn: 'Right across from EMPORIUM.' } },
    { id: 'p8', photo: 'CentralWorld_Bangkok_Thailand.jpg', cat: 'shop', name: 'centralwOrld', zh: '中央世界', desc: '離飯店不遠。', descEn: 'Not far from the hotel.', hours: '', price: '', map: 'https://maps.app.goo.gl/VNAUbA1VVbSYVtw87', go: { route: 'BTS Asoke → Chit Lom · 3 站', routeEn: '3 stops', tip: '走空橋（Skywalk）直接到 centralwOrld。', tipEn: 'Take the Skywalk straight to centralwOrld.' } },
    { id: 'p9', photo: 'Chatuchak_Weekend_Market_2.jpg', cat: 'shop', name: 'Chatuchak Market', zh: '洽圖洽市集', desc: '聽說最好逛，也許週六大會結束後去？', descEn: 'Said to be the best market to browse. Maybe after the convention on Saturday?', hours: '週六・日 8:30–22:00', hoursEn: 'Sat & Sun 8:30 AM–10 PM', price: '', map: 'https://maps.app.goo.gl/b7X4zGb9KQqQLURs8', go: { route: 'MRT Sukhumvit → Kamphaeng Phet · 直達約 9 分', routeEn: 'Direct, about 9 min', tip: '2 號出口出站就在市集裡面。也可以在前一站 Chatuchak Park 1 號出口下車，步行 3–4 分。', tipEn: 'Exit 2 opens right into the market. Or get off one stop earlier at Chatuchak Park (Exit 1) and walk 3–4 min.' } },
    { id: 'p10', photo: 'Jim_Thompson_House_courtyard_3.JPG', cat: 'culture', name: 'Jim Thompson House', zh: '金湯普森博物館', desc: '泰絲大王的私人別墅：古建築、漆器、絲綢。', descEn: 'The home of the “Thai silk king”: old Thai houses, lacquerware and silk.', hours: '每日 10:00–17:00', hoursEn: 'Daily 10 AM–5 PM', price: '250 THB', map: 'https://maps.app.goo.gl/CDM7Wc9KtUW1Ua1p8', go: { route: 'BTS Asoke → Siam 轉 Silom 線 → National Stadium · 1 站', routeEn: 'Change at Siam (Silom Line), 1 stop', tip: '1 號出口出站右轉進 Soi Kasem San 2，步行約 4 分。', tipEn: 'Exit 1, turn right into Soi Kasem San 2, walk about 4 min.' } },
    { id: 'p11', photo: 'Museum_Siam_(I).jpg', cat: 'culture', name: 'Museum Siam', zh: '暹羅博物館', desc: '曼谷發展史結合遊戲，輕鬆活潑。', descEn: 'Bangkok’s history told through games — fun and relaxed.', hours: '10:00–18:00 · 週一休', hoursEn: '10 AM–6 PM · Closed Mon', price: '100 THB', map: 'https://maps.app.goo.gl/mkBRN77fNYSGGXY5A', go: { route: 'MRT Sukhumvit → Sanam Chai · 9 站', routeEn: '9 stops', tip: '1 號出口出站就到。', tipEn: 'Right outside Exit 1.' } },
    { id: 'p12', photo: 'Nitas_Rattanakosin.jpg', cat: 'culture', name: 'Rattanakosin Exhibition Hall', zh: '拉塔納科辛展覽館', desc: '曼谷老城區發展，4D 互動。需跟導覽，兩條路線各約 2 小時。', descEn: 'Old Bangkok in interactive 4D. Guided tours only; two routes, about 2 hours each.', hours: '9:00–17:00 · 週一休 · 15:00 最後入場', hoursEn: '9 AM–5 PM · Closed Mon · Last entry 3 PM', price: '100 THB', map: 'https://maps.app.goo.gl/pTAnX1DR9saeMDDy8', go: { route: 'MRT Sukhumvit → Sam Yot · 8 站', routeEn: '8 stops', tip: '出站步行約 15 分，或直接搭計程車。', tipEn: 'About a 15-minute walk from the station, or take a taxi.' } },
    { id: 'p13', photo: 'Bangkokian_museum.JPG', cat: 'culture', name: 'Bangkokian Museum', zh: '曼谷人博物館', desc: '二戰前後曼谷人的真實生活樣貌。', descEn: 'Everyday Bangkok life around World War II.', hours: '9:00–16:00 · 週一休', hoursEn: '9 AM–4 PM · Closed Mon', price: '免費', priceEn: 'Free', map: 'https://maps.app.goo.gl/yNhaLwdQfWzmNfYTA', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', routeEn: '6 stops', tip: '出站步行約 17 分，或搭計程車約 3 分。', tipEn: 'About a 17-minute walk, or 3 minutes by taxi.' } },
    { id: 'p14', photo: 'Phaya_Thai_Palace_(I).jpg', cat: 'culture', name: 'Phaya Thai Palace', zh: '披耶泰宮', desc: '拉瑪六世皇居所，有「最美皇家咖啡廳」Café de Norasingha。週末 9:30、13:30 有內部導覽（泰文為主）。', descEn: 'King Rama VI’s palace, with the beautiful Café de Norasingha. Weekend tours inside at 9:30 AM and 1:30 PM (mostly in Thai).', hours: '週六・日 9:00–11:00 / 13:30–15:00', hoursEn: 'Sat & Sun 9–11 AM / 1:30–3 PM', price: '60 THB', map: 'https://maps.app.goo.gl/tQEVNVHNaAsuLCTL7', go: { route: 'BTS Asoke → Victory Monument · 7 站，不用轉車', routeEn: '7 stops, no change', tip: '出站步行約 14 分。', tipEn: 'About a 14-minute walk from the station.' } },
    { id: 'p15', photo: 'Queen_Sirikit_Museum_of_Textiles_in_Grand_Palace.jpg', cat: 'culture', name: 'Sirikit Museum of Textiles', zh: '詩麗吉王后泰絲博物館', desc: '展示大量絲織品；有大皇宮門票可免費參觀。', descEn: 'A large collection of Thai textiles. Free with a Grand Palace ticket.', hours: '每日 9:00–16:30', hoursEn: 'Daily 9 AM–4:30 PM', price: '150 THB', map: 'https://maps.app.goo.gl/1wUiBm7HPMBVkcRdA', go: { route: 'MRT Sukhumvit → Sanam Chai · 9 站', routeEn: '9 stops', tip: '1 號出口出站，沿 Sanam Chai 路和大皇宮圍牆走約 17 分；或在站外搭嘟嘟車、摩托計程車。', tipEn: 'Exit 1, walk about 17 min along Sanam Chai Rd and the Grand Palace wall, or take a tuk-tuk / motorbike taxi.' } },
    { id: 'p16', photo: 'Bangkok_National_Museum.jpg', cat: 'culture', name: 'National Museum Bangkok', zh: '曼谷國立博物館', desc: '東南亞最大的博物館之一。不可穿背心、短褲或過膝以上短裙。', descEn: 'One of the largest museums in Southeast Asia. No tank tops, shorts or skirts above the knee.', hours: '8:30–16:00 · 週一、二休', hoursEn: '8:30 AM–4 PM · Closed Mon & Tue', price: '240 THB', map: 'https://maps.app.goo.gl/uBTRDaCBY4C9thBY9', go: { route: 'MRT Sukhumvit → Sanam Chai · 9 站', routeEn: '9 stops', tip: '出站轉搭計程車約 4 分。', tipEn: 'Then about 4 minutes by taxi.' } },
    { id: 'p17', photo: 'Ancient_City_Ruen_Thai.jpg', cat: 'culture', name: 'Ancient Siam', zh: '暹羅古城 76 府', desc: '世界最大的露天博物館，園區很大，可租高爾夫球車。開車前往最方便。', descEn: 'The world’s largest open-air museum. The park is huge — you can rent a golf cart. Easiest by car.', hours: '9:00–19:00', hoursEn: '9 AM–7 PM', price: '', map: 'https://maps.app.goo.gl/ySPqUrqD8TshFEwp9', go: { route: 'BTS Asoke → Kheha（終點站）', routeEn: 'To the last stop, Kheha', tip: '3 號出口出站，轉搭計程車約 5–10 分，或 36 號小巴。週末有從 Kheha 站出發的免費接駁車。外國人門票約 700–800 THB，建議先上網買票。', tipEn: 'Exit 3, then 5–10 min by taxi or minibus no. 36. Free weekend shuttle from Kheha. Foreigner tickets about 700–800 THB; buy online first.' } },
    { id: 'p18', photo: 'Emporium_bangkok.jpg', photoType: 'area', cat: 'culture', name: 'FRIEND FRIEND', zh: '選物店＋咖啡', desc: '位於購物中心內。', descEn: 'Concept store and café inside a mall.', hours: '每日 10:00–20:00', hoursEn: 'Daily 10 AM–8 PM', price: '', map: 'https://maps.app.goo.gl/5AwnVtMVCgKy2Hvw7', go: { route: 'BTS Asoke → Phrom Phong · 1 站', routeEn: '1 stop', tip: '在 EMPORIUM 停車大樓 3 樓，從 Soi Methi Niwet 那一側的入口上去最快。', tipEn: '3rd floor of the EMPORIUM parking building. The entrance on the Soi Methi Niwet side is quickest.' } },
    { id: 'p19', photo: 'Tom_Yam_P1130051.JPG', photoType: 'illus', cat: 'eat', name: 'Lay Lao', zh: '泰式料理', desc: '文青風裝潢的泰式料理。', descEn: 'Thai food in a stylish setting.', hours: '10:30–22:00', hoursEn: '10:30 AM–10 PM', price: '', map: 'https://maps.app.goo.gl/Md4AkP4ChNaG7iMK9', go: { route: 'BTS Asoke → Ari · 9 站，不用轉車', routeEn: '9 stops, no change', tip: '餐廳在 Soi Phahon Yothin 7，出站依 Google Maps 步行。Ari 有兩家分店，訂位時注意是哪一家。', tipEn: 'On Soi Phahon Yothin 7; walk with Google Maps. There are two branches in Ari — check which one you booked.' } },
    { id: 'p20', photo: 'Tom_Yam_P1130052.JPG', photoType: 'illus', cat: 'eat', name: 'Kampang ISAN', zh: '美式裝潢泰式料理', desc: '建議預約或避開用餐人潮。', descEn: 'Thai food with American-style décor. Book ahead or avoid peak meal times.', hours: '12:00–23:00', hoursEn: '12 PM–11 PM', price: '', map: 'https://maps.app.goo.gl/Qr1vjknSwqi6XYWz5', go: { route: 'MRT Sukhumvit → Hua Lamphong · 6 站', routeEn: '6 stops', tip: '餐廳在 Banthat Thong 一帶（Charoen Mueang 路），離車站約 900 公尺；直接搭 Grab 比較方便。', tipEn: 'Near Banthat Thong (Charoen Mueang Rd), about 900 m from the station. A Grab is easier.' } },
    { id: 'p21', photo: 'Traditional_Thai_massage.jpg', photoType: 'illus', cat: 'eat', name: 'Pela Thai Massage', zh: '泰式按摩 · Siam Square', desc: '可在客路預訂，建議預約。', descEn: 'Thai massage. Bookable on Klook; booking recommended.', hours: '10:00–00:00', hoursEn: '10 AM–midnight', price: '', map: 'https://maps.app.goo.gl/MQ7GWysv5HKUJULt7', go: { route: 'BTS Asoke → Siam · 4 站，不用轉車', routeEn: '4 stops, no change', tip: '出站就是 Siam Square，店在 Soi 6。', tipEn: 'Siam Square is right outside; the shop is on Soi 6.' } },
    { id: 'p25', photo: 'Traditional_Thai_massage.jpg', photoType: 'illus', cat: 'eat', name: 'Health Land Asoke', zh: '泰式按摩 · Asoke（เฮลท์แลนด์ อโศก）', desc: '泰國老牌連鎖按摩，Asoke 店是整棟 8 層樓。像飯店一樣乾淨，價格卻跟一般按摩店差不多。泰式按摩、腳底按摩、精油按摩都有，員工會說英文。很熱門，建議先預約。', descEn: 'A long-running Thai massage chain; the Asoke branch fills an 8-storey building. Hotel-level clean, at regular massage-shop prices. Thai, foot and oil massages; staff speak English. Very popular, so book ahead.', hours: '每日約 9:00–23:00', hoursEn: 'Daily, about 9 AM–11 PM', price: '', map: 'https://maps.app.goo.gl/tE5cKXEjtRkTmS5s8', go: { route: '從飯店走路約 7 分鐘，不用搭車', routeEn: 'About a 7-min walk from the hotel, no train needed', tip: '點 Map 跟著 Google 地圖走。', tipEn: 'Tap Map and follow Google Maps.' } },
    { id: 'p22', photo: 'Bangkok_at_Night_-_from_the_Anatara_Sathorn.jpg', photoType: 'area', cat: 'sky', name: 'Zoom Sky Bar', zh: '平價夜景', desc: '沒有服儀規定，可帶小孩，消費算平價。', descEn: 'Affordable rooftop view. No dress code; children welcome.', hours: '', price: '', map: 'https://maps.app.goo.gl/Haa6TGZ5aPxXFEP69', go: { route: 'BTS Asoke → Siam 轉 Silom 線 → Chong Nonsi · 3 站', routeEn: 'Change at Siam (Silom Line), 3 stops', tip: '出站步行約 10 分到 Anantara Sathorn 飯店，搭電梯到 40 樓。晚上回程建議搭 Grab。', tipEn: 'Walk about 10 min to Anantara Sathorn hotel and take the lift to the 40th floor. Take a Grab back at night.' } },
    { id: 'p23', photo: 'Centara_Grand_Hotel.jpg', photoType: 'area', cat: 'sky', name: 'Red Sky Bar', zh: '高空夜景', desc: '遊客多、有年齡限制、單價較高，離購物中心近。', descEn: 'Busy with tourists, age limit, pricier. Close to the malls.', hours: '16:00–19:00 飲料買一送一', hoursEn: '4–7 PM: buy one drink, get one free', price: '', map: 'https://maps.app.goo.gl/vFdEwa1H6Tpp3tyu7', go: { route: 'BTS Asoke → Chit Lom · 3 站', routeEn: '3 stops', tip: '6 號出口走空橋到 centralwOrld，找 Centara Grand 飯店電梯：先到 23 樓大廳，再換電梯上 55 樓。', tipEn: 'Exit 6, Skywalk to centralwOrld, then the Centara Grand lifts: go to the 23rd-floor lobby, then change lifts to the 55th floor.' } },
    { id: 'p24', photo: 'Centara_Grand_at_CentralWorld_Facade.jpg', photoType: 'area', cat: 'sky', name: 'CRU Champagne', zh: '在 Red Sky 樓上', desc: '不可穿涼鞋、背心、短褲。', descEn: 'Above Red Sky. No sandals, tank tops or shorts.', hours: '', price: '', map: 'https://maps.app.goo.gl/2W5ocP8CmGPDW3CN9', go: { route: 'BTS Asoke → Chit Lom · 3 站', routeEn: '3 stops', tip: '和 Red Sky 同一棟：到 55 樓 Red Sky，再搭專用電梯上 59 樓。', tipEn: 'Same building as Red Sky: go to Red Sky on the 55th floor, then take the private lift to the 59th.' } }
  ],

  /* ---------- 當地交通（來自 JW Hub「當地交通」）
     lines：每一行 [中文, English] ---------- */
  transit: [
    { en: 'Rail', zh: '捷運', cards: [
      { title: 'BTS Skytrain', hours: '約 06:00–00:00', hoursEn: 'About 6 AM–midnight', lines: [
        ['Sukhumvit 線、Silom 線', 'Sukhumvit Line and Silom Line'],
        ['用現金買單程票，或儲值 Rabbit 卡；閘口通常不收信用卡', 'Buy single tickets with cash, or top up a Rabbit card. Gates usually don’t take credit cards.'],
        ['單程約 17–65 THB', 'About 17–65 THB per trip']] },
      { title: 'MRT Subway', hours: '約 06:00–00:00', hoursEn: 'About 6 AM–midnight', lines: [
        ['藍線、紫線', 'Blue Line and Purple Line'],
        ['閘口可直接刷信用卡、Apple Pay、Google Pay（每人一張卡）', 'Tap a credit card, Apple Pay or Google Pay at the gate (one card per person).'],
        ['儲值卡叫 MRT 卡', 'The stored-value card is called the MRT card.']] },
      { title: 'Airport Rail Link', hours: '約 05:30–00:00', hoursEn: 'About 5:30 AM–midnight', lines: [
        ['蘇凡納布機場（BKK）↔ 市區', 'Suvarnabhumi Airport (BKK) ↔ city'],
        ['轉 BTS：Phaya Thai 站；轉 MRT：Phetchaburi 站（步行到 ARL Makkasan）', 'Change to BTS at Phaya Thai; to MRT at Phetchaburi (walk from ARL Makkasan).'],
        ['售票機有些不收外國信用卡，備好現金', 'Some ticket machines don’t take foreign cards — have cash ready.']] }] },
    { en: 'Taxi', zh: '計程車', cards: [
      { title: 'Grab / Bolt', hours: 'App 叫車', hoursEn: 'Book in the app', lines: [
        ['先看到價格，最方便', 'You see the price first — the easiest option.'],
        ['Grab 最普遍，Bolt 通常較便宜', 'Grab is the most common; Bolt is usually cheaper.'],
        ['上車前核對車牌和司機', 'Check the license plate and driver before you get in.']] },
      { title: 'Metered Taxi', hours: '跳表', hoursEn: 'Meter', lines: [
        ['上車前確認會跳表；不跳表就說「No thank you」換一台', 'Make sure the driver uses the meter. If not, say “No, thank you” and take another.'],
        ['5 公里約 60 THB，10 公里不到 100 THB', 'About 60 THB for 5 km; under 100 THB for 10 km.'],
        ['走高速公路時，過路費 25–50 THB 由乘客付現', 'On the expressway, passengers pay the 25–50 THB toll in cash.']] }] },
    { en: 'Tuk-tuk', zh: '嘟嘟車', cards: [
      { title: 'Tuk-tuk 嘟嘟車', hours: '先議價', hoursEn: 'Agree on a price first', lines: [
        ['上車前一定先談好價格，短程約 100–200 THB', 'Always agree on the price before you get in. Short trips about 100–200 THB.'],
        ['說要帶你去「特別」購物店的司機，直接婉拒', 'If a driver offers to take you to a “special” shop, politely say no.'],
        ['適合短程體驗，長程通常比計程車貴', 'Fun for short rides; longer rides usually cost more than a taxi.']] },
      { title: 'Motorbike Taxi 摩托計程車', hours: '橘色背心', hoursEn: 'Orange vests', lines: [
        ['短程 1–2 公里約 20–40 THB，中程 3–5 公里約 40–80 THB', '1–2 km about 20–40 THB; 3–5 km about 40–80 THB.'],
        ['一定要戴安全帽，抓緊後方扶手', 'Always wear a helmet and hold the rear handle.']] }] },
    { en: 'Boat', zh: '河船', cards: [
      { title: 'Chao Phraya Express', hours: '約 06:00 起', hoursEn: 'From about 6 AM', lines: [
        ['橘旗船班次最多、最便宜，適合遊客', 'Orange-flag boats run most often and cost the least — good for visitors.'],
        ['主要碼頭：Sathorn（BTS Saphan Taksin）、Tha Chang（大皇宮）、Tha Tien（臥佛寺）', 'Main piers: Sathorn (BTS Saphan Taksin), Tha Chang (Grand Palace), Tha Tien (Wat Pho).'],
        ['票價約 15–30 THB，上船買票，準備零錢', 'About 15–30 THB; buy on board, so carry small change.'],
        ['渡河小船約 3–5 THB', 'Cross-river ferries about 3–5 THB.']] }] }
  ],

  /* ---------- 行前清單 ---------- */
  packing: [
    { id: 'k1', t: '護照', en: 'Passport', note: '效期 6 個月以上', noteEn: 'Valid for at least 6 more months' },
    { id: 'k2', t: '電子入境卡 TDAC', en: 'TDAC arrival card', note: '抵達前 3 天內線上免費填寫，存好 QR Code', noteEn: 'Fill in free online within 3 days before arrival; save the QR code', link: '#/tools/tdac' },
    { id: 'k3', t: '現金（2 萬台幣或等值）', en: 'Cash (NT$20,000 or the same value)', note: '', noteEn: '' },
    { id: 'k4', t: '旅遊／健康保險', en: 'Travel / health insurance', note: '建議保額至少 15,000–30,000 美元', noteEn: 'Cover of at least US$15,000–30,000 recommended' },
    { id: 'k5', t: '國際駕照', en: 'International driving permit', note: '', noteEn: '' },
    { id: 'k6', t: '個人藥物＋處方箋', en: 'Personal medicine + prescription', note: '原包裝，30 天份以內', noteEn: 'In the original box, no more than 30 days’ supply' },
    { id: 'k7', t: 'FM 收音機＋耳機', en: 'FM radio + earphones', note: '大會英文傳譯用', noteEn: 'For the English interpretation at the convention' },
    { id: 'k8', t: '舒適步行鞋、遮陽傘、帽子', en: 'Walking shoes, umbrella, hat', note: '', noteEn: '' },
    { id: 'k9', t: '小禮物', en: 'Small gifts', note: '', noteEn: '' },
    { id: 'k10', t: '確認 DPA 卡資料是最新的', en: 'Check your DPA card is up to date', note: '', noteEn: '' }
  ],

  /* ---------- 泰語小抄 ---------- */
  phrases: [
    { th: 'สวัสดีค่ะ / ครับ', rom: 'sa-wat-dee kha / khrap', zh: '你好（女生說 kha、男生說 khrap）', en: 'Hello (women say kha, men say khrap)' },
    { th: 'ขอบคุณค่ะ / ครับ', rom: 'khop-khun kha / khrap', zh: '謝謝', en: 'Thank you' },
    { th: 'ไม่เป็นไร', rom: 'mai pen rai', zh: '沒關係', en: 'No problem / Never mind' },
    { th: 'ทิปให้คุณค่ะ / ครับ', rom: 'tip hai khun kha / khrap', zh: '這是給你的小費', en: 'This tip is for you' },
    { th: 'เท่าไหร่', rom: 'tao-rai', zh: '多少錢？', en: 'How much?' },
    { th: 'ห้องน้ำอยู่ที่ไหน', rom: 'hong-nam yoo tee-nai', zh: '廁所在哪裡？', en: 'Where is the restroom?' },
    { th: 'ชื่อเล่นอะไร', rom: 'chue-len a-rai', zh: '你的綽號是什麼？', en: 'What’s your nickname?' }
  ],

  /* ---------- 🔒 重要預約：只存在手機（這裡只放欄位名稱） ---------- */
  privateFields: [
    { key: 'eticket', label: 'E-ticket 電子機票號碼', type: 'textarea', help: '三個人的號碼可以一行一個 · One number per line' },
    { key: 'ticketUrl', label: 'Convention Ticket 大會票券', type: 'url', photo: true, help: '可以填票券連結，也可以上傳票券截圖 · Paste a link or upload a screenshot' },
    { key: 'mypass', label: 'MyPass Code 代表代碼', type: 'textarea', photo: true, help: '可以打字，也可以上傳三個人的 MyPass 截圖 · Type it, or upload MyPass screenshots' },
    { key: 'tdacqr', label: 'TDAC QR Code 入境卡 QR Code', type: 'textarea', photo: true, help: '上傳 QR Code 截圖，入境時打開給海關看 · Upload the QR code screenshot to show at immigration' },
    { key: 'insurance', label: 'Insurance 保險資料', type: 'textarea', help: '保險公司、保單號碼、緊急聯絡電話 · Insurer, policy number, emergency phone' }
  ]
};
