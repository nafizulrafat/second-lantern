// Asset manifest: every image the game loads, and how its sheets are cut.
// Images live in /assets and are never edited by code.
const SHEETS = {
  // characters: 32x32 frames in horizontal strips
  moon_idle: [32, 32], moon_walk_down: [32, 32], moon_walk_up: [32, 32], moon_walk_right: [32, 32],
  moon_lantern: [32, 32], moon_actions: [32, 32],
  npc_nani: [32, 32], npc_clerk: [32, 32], npc_sweetmaker: [32, 32], npc_boatman: [32, 32],
  npc_rickshawwala: [32, 32], npc_grandson: [32, 32], npc_anu: [32, 32], npc_boatboy: [32, 32],
  npc_tapan: [32, 32], npc_clothseller: [32, 32], npc_weaver: [32, 32], npc_elder: [32, 32],
  npc_villagewoman: [32, 32], npc_villagegirl: [32, 32], npc_lakeboatman: [32, 32], npc_postman: [32, 32],
  // portraits
  portrait_moon: [64, 64], portrait_nani: [64, 64], portrait_clerk: [64, 64], portrait_sweetmaker: [64, 64],
  portrait_boatman: [64, 64], portrait_rickshawwala: [64, 64], portrait_grandson: [64, 64], portrait_anu: [64, 64],
  portrait_boatboy: [64, 64], portrait_tapan: [64, 64], portrait_clothseller: [64, 64], portrait_weaver: [64, 64],
  portrait_elder: [64, 64], portrait_villagewoman: [64, 64], portrait_villagegirl: [64, 64], portrait_lakeboatman: [64, 64],
  // icons / fx / ui
  items_ch1: [16, 16], items_ch2: [16, 16], items_ch34: [16, 16], ui_travel_icons: [16, 16],
  fx_lights: [16, 16], fx_travel: [16, 16], ui_tickets: [96, 48], ui_dialog: [48, 48], ui_notebook: [240, 160],
  ui_map: [320, 200], ui_bdmap: [320, 180], ui_dial: [32, 32],
  // props (4 per strip)
  props_ch1_a: [32, 32], props_ch1_b: [32, 32], props_ch1_c: [32, 32], props_ch1_office: [32, 32],
  props_ch2_a: [32, 32], props_ch2_b: [32, 32], props_ch2_room: [32, 32], props_ch2_office: [32, 32],
  props_ch3_a: [32, 32], props_ch3_b: [32, 32], props_ch3_room: [32, 32],
  props_ch4_a: [32, 32], props_ch4_b: [32, 32],
  // single props
  prop_ch1_boat: [64, 32], prop_ch1_teastall: [48, 48], prop_ch1_office: [96, 80], prop_ch1_sweetshop: [64, 64],
  prop_ch1_shop: [64, 64], prop_ch1_rickshaw: [48, 32], prop_ch1_deadtree: [48, 64], prop_ch1_oldghat: [48, 48],
  prop_ch1_wreck: [128, 64], prop_ch1_jetty: [96, 48],
  prop_ch2_house: [96, 80], prop_ch2_records: [96, 80], prop_ch2_banyan: [80, 80], prop_ch2_ghat: [48, 48],
  prop_ch2_dinghy: [48, 32],
  prop_ch3_house: [80, 80], prop_ch3_stall: [64, 48], prop_ch3_tree: [48, 80], prop_ch3_shop: [64, 64], prop_ch3_boat: [64, 32],
  prop_ch4_boat: [80, 32], prop_ch4_canoe: [48, 32], prop_ch4_house: [80, 80], prop_ch4_jetty: [64, 48], prop_ch4_tower: [32, 64],
  // vehicles (all face right; code flips for left)
  veh_ch1_rickshaw: [48, 48], veh_ch1_rickshaw_moon: [48, 48], veh_ch2_boatride: [48, 48], veh_ch2_van: [48, 48],
  veh_ch2_postman: [48, 48], veh_ch3_jeep: [64, 48], veh_ch3_boatride: [64, 48], veh_ch4_canoe_right: [48, 48],
  veh_ch4_canoe_updown: [48, 48], veh_ch4_bus: [64, 48], veh_steamer: [96, 48], veh_launch: [64, 48],
  // tiles 16x16
  tiles_ch1_ground: [16, 16], tiles_ch1_road: [16, 16], tiles_ch1_water: [16, 16], tiles_ch1_bank: [16, 16],
  tiles_ch1_office: [16, 16], tiles_ch1_dock: [16, 16],
  tiles_ch2_ground: [16, 16], tiles_ch2_path: [16, 16], tiles_ch2_water: [16, 16], tiles_ch2_wall: [16, 16],
  tiles_ch2_room: [16, 16], tiles_ch2_office: [16, 16],
  tiles_ch3_ground: [16, 16], tiles_ch3_forest: [16, 16], tiles_ch3_water: [16, 16], tiles_ch3_cliff: [16, 16], tiles_ch3_room: [16, 16],
  tiles_ch4_ground: [16, 16], tiles_ch4_deck: [16, 16], tiles_ch4_water: [16, 16], tiles_ch4_water_night: [16, 16],
  tiles_ch4_rock: [16, 16], tiles_ch4_bridge: [16, 16],
  // full pictures
  title: [480, 270], cut_ch1_arrive: [480, 270], cut_ch1_page: [480, 270], cut_ch1_light: [480, 270], cut_ch1_steamer: [480, 270],
  cut_ch2_beel: [480, 270], cut_ch2_door: [480, 270], cut_ch2_letters: [480, 270], cut_travel_launch: [480, 270],
  cut_ch3_tapan: [480, 270], cut_ch3_hills: [480, 270], cut_travel_jeep: [480, 270],
  cut_ch4_lamps: [480, 270], cut_ch4_light: [480, 270], cut_ch4_valley: [480, 270], cut_ch4_dawn: [480, 270], cut_ch4_answer: [480, 270], cut_ch3_chalk: [480, 270], cut_travel_lake: [480, 270],
  bg_village_dawn: [0, 0], bg_night_country: [0, 0], bg_hills: [0, 0], bg_market: [0, 0],
};

// Which tiles block walking. 'all' = whole tileset blocked; array = blocked tile indices.
// Water tilesets are animated: 4 frames in a row, the map refers to frame 0.
const TILE_RULES = {
  tiles_ch1_water: { block: 'all', anim: 4, water: true },
  tiles_ch2_water: { block: 'all', anim: 4, water: true },
  tiles_ch3_water: { block: 'all', anim: 4, water: true },
  tiles_ch4_water: { block: 'all', anim: 4, water: true },
  tiles_ch4_water_night: { block: 'all', anim: 4, water: true },
  tiles_ch1_bank: { block: [6, 7, 8] },
  tiles_ch2_wall: { block: [6, 7, 8] },
  tiles_ch3_cliff: { block: [6, 7, 8] },
  tiles_ch4_rock: { block: [6, 7, 8] },
  tiles_ch1_office: { block: [2, 3, 4, 5, 7] },
  tiles_ch2_room: { block: [2, 3, 4, 5, 7] },
  tiles_ch2_office: { block: [2, 3, 4, 5, 7] },
  tiles_ch3_room: { block: [2, 3, 4, 5, 7] },
  tiles_ch1_dock: { block: [3, 7, 11, 14] },
  tiles_ch4_deck: { block: [3, 7, 11, 14] },
};

// Inventory items: icon sheet + cell, Bangla name and note.
const ITEMS = {
  lantern:     { icon: ['items_ch1', 0], name: 'পিতলের লণ্ঠন', note: 'নানুর দেওয়া লণ্ঠন। আমার সাথেই থাকে, আলো জ্বলে।' },
  lantern2:    { icon: ['items_ch1', 1], name: 'দ্বিতীয় লণ্ঠন', note: 'হুবহু একই রকম, কিন্তু নেভানো আর মলিন। হাতলে লাল-কালো বোনা কাপড়ের ফালি।' },
  ticket1960:  { icon: ['items_ch1', 2], name: '১৯৬০ সালের স্টিমার টিকিট', note: 'গোয়ালন্দ ঘাট, মালপত্রের টিকিট, ফুটো করা। নানু ষাট বছর রেখে দিয়েছেন।' },
  photoL:      { icon: ['items_ch1', 3], name: 'ছেঁড়া ছবির বাম অর্ধেক', note: 'নদীর ধারে একটা ছোট মেয়ে, কিশোরী নানু।' },
  photoR:      { icon: ['items_ch1', 4], name: 'ছেঁড়া ছবির ডান অর্ধেক', note: 'লণ্ঠন হাতে একটা ছেলে। অনু।' },
  notebook:    { icon: ['items_ch1', 5], name: 'চামড়ার খাতা', note: 'আমার গোয়েন্দা খাতা। সব সূত্র এখানে লিখি।' },
  chalk:       { icon: ['items_ch1', 6], name: 'এক টুকরো চক', note: 'বুকিং অফিসের টেবিলে পড়ে ছিল। কেউ এটা দিয়ে নকশা এঁকেছে।' },
  ledgerpage:  { icon: ['items_ch1', 7], name: 'খাতার ছেঁড়া পাতা', note: '১৯৬০ সালের যাত্রীর তালিকা। "অনিরুদ্ধ (অনু), গোয়ালন্দ থেকে মধুমতী, গোপালগঞ্জ।"' },
  tinbox:      { icon: ['items_ch2', 0], name: 'জং ধরা টিনের বাক্স', note: 'মেঝের তক্তার নিচে লুকানো ছিল।' },
  letters:     { icon: ['items_ch2', 1], name: 'পুরোনো চিঠির বান্ডিল', note: 'অনু লিখেছিল নানুকে, কোনোদিন পাঠায়নি। ১৯৬০ থেকে ১৯৬২।' },
  letter1:     { icon: ['items_ch2', 2], name: 'হলদে একটা চিঠি', note: '"যদি কোনোদিন ফিরি, বিলের নীল শাপলা নিয়ে আসব তোমার জন্য।"' },
  envelope:    { icon: ['items_ch2', 3], name: 'সাদা নতুন খাম', note: 'নতুন খাম, চকের হীরা আঁকা। ভেতরে তপন নামের একজনের চিঠি।' },
  landmap:     { icon: ['items_ch2', 4], name: 'জমির নকশা', note: 'লাল সুতোয় বাঁধা, ১৯৫৮ সালের নকশা।' },
  key:         { icon: ['items_ch2', 5], name: 'পুরোনো লোহার চাবি', note: 'ট্যাগে লেখা: "অনুর ঘর"।' },
  padlock:     { icon: ['items_ch2', 6], name: 'তালা', note: 'অনুর ঘরের তালা, এখন খোলা।' },
  bluelily:    { icon: ['items_ch2', 7], name: 'নীল শাপলা', note: 'বিল থেকে তোলা। নানুর জন্য।' },
  cloth:       { icon: ['items_ch34', 0], name: 'বোনা কাপড়', note: 'লাল, কালো, সাদা আর হলুদ হীরার নকশা। লণ্ঠনের ফালির মতোই।' },
  yarn:        { icon: ['items_ch34', 1], name: 'লাল সুতোর গোলা', note: 'তাঁতি দিদিমা দিলেন। "ছেঁড়া জিনিস জোড়া লাগাতে।"' },
  chalkstone:  { icon: ['items_ch34', 2], name: 'চকের হীরা আঁকা পাথর', note: 'পথের পাশের চ্যাপ্টা পাথর, তাজা চকের দাগ।' },
  photoFull:   { icon: ['items_ch34', 3], name: 'জোড়া লাগানো ছবি', note: 'নদীর ধারে নানু আর অনু, ষাট বছর পর আবার এক ছবিতে।' },
  claylamp:    { icon: ['items_ch34', 4], name: 'মাটির প্রদীপ', note: 'হ্রদের গ্রামের প্রদীপ। ছোট্ট শিখা।' },
  paddle:      { icon: ['items_ch34', 5], name: 'ডিঙির বৈঠা', note: 'হ্রদের মাঝির কাছ থেকে ধার নেওয়া।' },
  lantern2lit: { icon: ['items_ch34', 6], name: 'দ্বিতীয় লণ্ঠন (জ্বলছে)', note: 'ষাট বছর পর আবার আলো জ্বলল।' },
  keyring:     { icon: ['items_ch34', 7], name: 'লণ্ঠনের চাবির রিং', note: 'তপনের উপহার। বোনা ট্যাগে হীরার নকশা।' },
};

// Travel tickets (drawn on ui_tickets cells; text filled in by code).
const TICKETS = {
  t1: { cell: 1, from: 'গোয়ালন্দ ঘাট', to: 'মধুমতী, গোপালগঞ্জ', by: 'লঞ্চ', date: 'অগ্রহায়ণ' },
  t2: { cell: 0, from: 'গোপালগঞ্জ', to: 'বান্দরবান', by: 'বাস আর চান্দের গাড়ি', date: 'পৌষ' },
  t3: { cell: 2, from: 'বান্দরবান', to: 'রাঙ্গামাটি', by: 'পাহাড়ি পথ আর হ্রদের নৌকা', date: 'পৌষ পূর্ণিমা' },
};

// Speakers: Bangla name + portrait sheet.
const SPEAKERS = {
  moon: ['মুন', 'portrait_moon'], nani: ['নানু', 'portrait_nani'], clerk: ['কেরানি সাহেব', 'portrait_clerk'],
  sweet: ['মিষ্টিওয়ালি খালা', 'portrait_sweetmaker'], boatman: ['মাঝি', 'portrait_boatman'],
  rick: ['রিকশাওয়ালা বাবলু', 'portrait_rickshawwala'], grandson: ['শফিক সাহেব', 'portrait_grandson'],
  anu: ['অনু', 'portrait_anu'], boatboy: ['টুনু', 'portrait_boatboy'], tapan: ['তপন', 'portrait_tapan'],
  cloth: ['কাপড়ওয়ালা', 'portrait_clothseller'], weaver: ['তাঁতি দিদিমা', 'portrait_weaver'],
  elder: ['গ্রামের বৃদ্ধ', 'portrait_elder'], vwoman: ['গ্রামের মহিলা', 'portrait_villagewoman'],
  vgirl: ['মিলি', 'portrait_villagegirl'], lakeman: ['হ্রদের মাঝি', 'portrait_lakeboatman'],
  note: ['খাতা', null], '': ['', null],
};
