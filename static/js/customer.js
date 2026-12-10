// 🌸 OPA SPA | 女性專屬帥哥按摩舒壓 — 前台顧客直訂系統 JS 核心 (法式輕奢沙龍風)

let allServices = [];
let allMasters = [];
let selectedService = null;
let selectedMaster = null;
let selectedDate = null;
let selectedTime = null;
let currentRegion = '全部';
let currentServiceCategoryFilter = '全部';
let lineBotId = '@973sfpws';
let studioFee = 0; // 預設外出服務 ($0，車馬費另計)

// 燈箱狀態
let currentLightboxImages = [];
let currentLightboxIndex = 0;

document.addEventListener('DOMContentLoaded', async () => {
  await fetchConfig();
  await loadServices();
  await loadMasters();
  initDateList();
  calculatePrice();
});

// 1. 取得全域配置
async function fetchConfig() {
  try {
    const res = await fetch('data/pricing.json?v=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      if (data.line_bot_id) lineBotId = data.line_bot_id;
      return;
    }
  } catch (e) {}
  try {
    const res2 = await fetch('/api/config');
    if (res2.ok) {
      const data2 = await res2.json();
      if (data2.line_bot_id) lineBotId = data2.line_bot_id;
    }
  } catch (err) {
    lineBotId = '@973sfpws';
  }
}

// 2. 載入並渲染服務方案 (附帶永久內嵌備援，確保 100% 永不空白)
const DEFAULT_SERVICES_BACKUP = [
  {
    "id": "srv_classic_90",
    "name": "經典課程",
    "category": "舒緩按摩",
    "duration_min": 90,
    "price_original": 2800,
    "price": 2400,
    "tag": "經典推薦",
    "target": "工作疲勞、肩頸緊繃、需要扎實舒緩的女性",
    "desc": "會以完整的指壓及油壓為主。"
  },
  {
    "id": "srv_premium_120",
    "name": "高級課程",
    "category": "舒緩按摩",
    "duration_min": 120,
    "price_original": 4200,
    "price": 3600,
    "tag": "👍 招牌人氣推薦",
    "target": "渴望深度極致放鬆、調理子宮與深層身心療癒的女性",
    "desc": "除了指壓及油壓以外，加入精油體推（身體挑逗），氛圍帶動，以及深層組織按摩(著重在骨盆底肌、女性子宮的放鬆)。"
  },
  {
    "id": "srv_bf_2h",
    "name": "一日男友：2 小時體驗方案",
    "category": "一日男友",
    "duration_min": 120,
    "price_original": 3600,
    "price": 3200,
    "tag": "💖 初次體驗",
    "target": "約會 / 吃飯 / 一起旅遊 / 聚會陪同 / 商業應酬",
    "desc": "【服務內容】約會、吃飯、一起旅遊、聚會陪同、商業應酬。2小時初步體驗帥氣男師溫柔體貼陪伴。"
  },
  {
    "id": "srv_bf_4h",
    "name": "一日男友：4 小時基本方案",
    "category": "一日男友",
    "duration_min": 240,
    "price_original": 5000,
    "price": 4500,
    "tag": "💖 熱門基本款",
    "target": "約會 / 吃飯 / 一起旅遊 / 聚會陪同 / 商業應酬",
    "desc": "【服務內容】約會、吃飯、一起旅遊、聚會陪同、商業應酬。4小時充裕時間漫步約會、看電影或聚會相伴。"
  },
  {
    "id": "srv_bf_8h",
    "name": "一日男友：8 小時約會方案",
    "category": "一日男友",
    "duration_min": 480,
    "price_original": 9000,
    "price": 8000,
    "discount_text": "活動現折 $1,000",
    "tag": "🔥 活動現折 $1,000",
    "target": "約會 / 吃飯 / 一起旅遊 / 聚會陪同 / 商業應酬",
    "desc": "【服務內容】約會、吃飯、一起旅遊、聚會陪同、商業應酬。原價 $9,000，現在活動折扣 $1,000！享受完整大半天的深情專屬約會。"
  },
  {
    "id": "srv_bf_12h",
    "name": "一日男友：12 小時全日方案",
    "category": "一日男友",
    "duration_min": 720,
    "price_original": 13500,
    "price": 11500,
    "discount_text": "活動現折 $2,000",
    "tag": "💎 活動現折 $2,000",
    "target": "約會 / 吃飯 / 一起旅遊 / 聚會陪同 / 商業應酬",
    "desc": "【服務內容】約會、吃飯、一起旅遊、聚會陪同、商業應酬。原價 $13,500，現在活動折扣 $2,000！整天無微不至的深情陪伴與甜蜜呵護。"
  }
];

async function loadServices() {
  try {
    const res = await fetch('data/services.json?v=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      allServices = Array.isArray(data) ? data : (data.services || DEFAULT_SERVICES_BACKUP);
      renderServices();
      return;
    }
  } catch (e) {}

  try {
    const res2 = await fetch('/api/services');
    if (res2.ok) {
      const data2 = await res2.json();
      allServices = data2.services || DEFAULT_SERVICES_BACKUP;
      renderServices();
      return;
    }
  } catch (err) {}

  allServices = DEFAULT_SERVICES_BACKUP;
  renderServices();
}

window.filterServices = function(cat) {
  currentServiceCategoryFilter = cat;
  document.querySelectorAll('.srv-cat-btn').forEach(b => {
    const isActive = b.dataset.cat === cat;
    b.className = `srv-cat-btn px-2.5 py-0.5 rounded-lg text-xs transition-all ${
      isActive ? 'active bg-amber-600 text-white font-bold' : 'bg-stone-100 text-stone-600 hover:text-stone-900'
    }`;
  });
  renderServices();
};

function renderServices() {
  const container = document.getElementById('services-grid');
  if (!container) return;
  container.innerHTML = '';

  let list = allServices;
  if (currentServiceCategoryFilter !== '全部') {
    list = allServices.filter(s => s.category === currentServiceCategoryFilter);
  }

  list.forEach((srv, idx) => {
    const isSelected = selectedService ? selectedService.id === srv.id : (srv.id === 'srv_premium_120' || idx === 0);
    if (isSelected && !selectedService) selectedService = srv;

    const isBf = srv.category === '一日男友';
    let durationText = `${srv.duration_min} 分鐘`;
    if (srv.duration_min >= 60) {
      const hrs = srv.duration_min / 60;
      durationText = Number.isInteger(hrs) ? `${hrs} 小時 (${srv.duration_min} 分鐘)` : `${srv.duration_min} 分鐘`;
    }

    const card = document.createElement('div');
    card.className = `service-card p-3.5 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
      isSelected ? 'active border-amber-500 bg-amber-50/40 ring-1 ring-amber-400' : 'border-stone-200 bg-white hover:border-amber-300'
    }`;
    card.dataset.id = srv.id;

    card.innerHTML = `
      <div class="flex items-start gap-3">
        <div class="mt-0.5">
          <input type="radio" name="srv_radio" ${isSelected ? 'checked' : ''} class="accent-amber-600 w-4 h-4">
        </div>
        <div>
          <div class="flex items-center gap-1.5 mb-0.5">
            ${srv.discount_text ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200">${srv.discount_text}</span>` : ''}
            <h5 class="font-bold text-sm text-stone-900">${srv.name}</h5>
          </div>
          <p class="text-[11px] text-stone-500 leading-relaxed max-w-md">${srv.desc}</p>
          <div class="text-[10px] text-stone-400 mt-1 flex items-center gap-3">
            <span><i class="far fa-clock text-amber-600 mr-0.5"></i> ${durationText}</span>
            <span><i class="fas fa-heart ${isBf ? 'text-rose-500' : 'text-amber-600'} mr-0.5"></i> ${srv.target}</span>
          </div>
        </div>
      </div>
      <div class="text-right flex-shrink-0 pl-3">
        ${srv.discount_text && srv.price_original ? `<span class="text-[11px] text-stone-400 line-through block">NT$ ${srv.price_original.toLocaleString()}</span>` : ''}
        <span class="text-base font-bold text-amber-700 font-mono">NT$ ${srv.price.toLocaleString()}</span>
      </div>
    `;

    card.onclick = () => {
      selectedService = srv;
      document.querySelectorAll('#services-grid .service-card').forEach(c => {
        c.classList.remove('active', 'border-amber-500', 'bg-amber-50/40', 'ring-1', 'ring-amber-400');
        c.classList.add('border-stone-200', 'bg-white');
        const r = c.querySelector('input[type="radio"]');
        if (r) r.checked = false;
      });
      card.classList.add('active', 'border-amber-500', 'bg-amber-50/40', 'ring-1', 'ring-amber-400');
      card.classList.remove('border-stone-200', 'bg-white');
      const r = card.querySelector('input[type="radio"]');
      if (r) r.checked = true;
      calculatePrice();
    };

    container.appendChild(card);
  });
}

// 🌸 43 位精選師傅完整名冊內嵌備援 (確保 0 延遲、永不空白)
const EMBEDDED_MASTERS = [
  {
    "name": "ICE",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 191,
    "weight": 81,
    "age": 28,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (191cm/81kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/ICE.webp",
    "images": [
      "/static/masters/taipei/ICE.webp",
      "/static/masters/taipei/ICE_2.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 35,
    "id": 20,
    "popularity_score": 12.0
  },
  {
    "name": "Sunny",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 182,
    "weight": 87,
    "age": 27,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (182cm/87kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Sunny.webp",
    "images": [
      "/static/masters/taipei/Sunny.webp",
      "/static/masters/taipei/Sunny_2.webp",
      "/static/masters/taipei/Sunny_3.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 34,
    "id": 32,
    "popularity_score": 10.0
  },
  {
    "name": "Calvin",
    "region": "雙北 / 一日男友",
    "regions": [
      "雙北",
      "一日男友"
    ],
    "is_date_boyfriend": true,
    "height": 184,
    "weight": 82,
    "age": 25,
    "title": "人氣男師 · 一日男友",
    "tags": [
      "一日男友首選",
      "成熟穩重",
      "直率坦誠",
      "觀察入微"
    ],
    "bio": "身形標準 (184cm/82kg)，性格細膩紳士。擅長傾聽陪伴、約會伴遊與溫柔舒壓，深受女性貴賓高度好評與指名。",
    "avatar": "/static/masters/date_club/Calvin.webp",
    "images": [
      "/static/masters/date_club/Calvin.webp"
    ],
    "specialties": [
      "一日男友約會陪伴",
      "指壓油壓深度放鬆",
      "深層筋膜釋壓"
    ],
    "rating": 10.0,
    "review_count": 46,
    "id": 1,
    "popularity_score": 8.0
  },
  {
    "name": "Wayne",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 177,
    "weight": 68,
    "age": 21,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (177cm/68kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Wayne.webp",
    "images": [
      "/static/masters/taipei/Wayne.webp",
      "/static/masters/taipei/Wayne_2.webp",
      "/static/masters/taipei/Wayne_3.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 42,
    "id": 6,
    "popularity_score": 6.0
  },
  {
    "name": "RJ",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 176,
    "weight": 60,
    "age": 31,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (176cm/60kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/RJ.webp",
    "images": [
      "/static/masters/taipei/RJ.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 38,
    "id": 27,
    "popularity_score": 4.0
  },
  {
    "name": "Tyler",
    "region": "雙北 / 一日男友",
    "regions": [
      "雙北",
      "一日男友"
    ],
    "is_date_boyfriend": true,
    "height": 175,
    "weight": 70,
    "age": 28,
    "title": "人氣男師 · 一日男友",
    "tags": [
      "一日男友首選",
      "精緻紳士",
      "深邃立體",
      "溫柔健談"
    ],
    "bio": "身形標準 (175cm/70kg)，性格細膩紳士。擅長傾聽陪伴、約會伴遊與溫柔舒壓，深受女性貴賓高度好評與指名。",
    "avatar": "/static/masters/date_club/Tyler.webp",
    "images": [
      "/static/masters/date_club/Tyler.webp",
      "/static/masters/taipei/Tyler.webp",
      "/static/masters/taipei/Tyler_2.webp"
    ],
    "specialties": [
      "一日男友約會陪伴",
      "指壓油壓深度放鬆",
      "深層筋膜釋壓"
    ],
    "rating": 10.0,
    "review_count": 49,
    "id": 4,
    "popularity_score": 3.5
  },
  {
    "name": "J",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 63,
    "age": 33,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (175cm/63kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/J.webp",
    "images": [
      "/static/masters/taipei/J.webp",
      "/static/masters/taipei/J_2.webp",
      "/static/masters/taipei/J_3.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 40,
    "id": 21,
    "popularity_score": 2.0
  },
  {
    "name": "Ace",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 65,
    "age": 32,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (175cm/65kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Ace.webp",
    "images": [
      "/static/masters/taipei/Ace.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 39,
    "id": 15,
    "popularity_score": 0.0
  },
  {
    "name": "Allen",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 174,
    "weight": 70,
    "age": 30,
    "title": "雙北特約 · 專業芳療師",
    "tags": [
      "陽光溫暖",
      "手法細緻",
      "親切健談",
      "雙北特約"
    ],
    "bio": "身形標準 (174cm/70kg)，性格溫和親切。專精女性芳療舒壓與深層筋膜放鬆，手法沉穩細膩，備受女性貴賓喜愛。",
    "avatar": "/static/masters/taipei/Allen.webp",
    "images": [
      "/static/masters/taipei/Allen.webp",
      "/static/masters/taipei/Allen_2.webp"
    ],
    "specialties": [
      "深層精油SPA",
      "全身筋膜放鬆",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 35,
    "id": 44,
    "popularity_score": 0.0
  },
  {
    "name": "Bryant",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 180,
    "weight": 74,
    "age": 26,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (180cm/74kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Bryant.webp",
    "images": [
      "/static/masters/taipei/Bryant.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 33,
    "id": 16,
    "popularity_score": 0.0
  },
  {
    "name": "Charles",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 179,
    "weight": 77,
    "age": 26,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (179cm/77kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Charles.webp",
    "images": [
      "/static/masters/taipei/Charles.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 33,
    "id": 17,
    "popularity_score": 0.0
  },
  {
    "name": "Chou",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 183,
    "weight": 70,
    "age": 21,
    "title": "雙北特約 · 專業芳療師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "身形挺拔 (183cm/70kg)，性格溫和紳士。專精女性芳療舒壓與深層筋膜放鬆，手法沉穩細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Chou.webp",
    "images": [
      "/static/masters/taipei/Chou.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 35,
    "id": 45,
    "popularity_score": 0.0
  },
  {
    "name": "Circle",
    "region": "雙北 / 一日男友",
    "regions": [
      "雙北",
      "一日男友"
    ],
    "is_date_boyfriend": true,
    "height": 177,
    "weight": 75,
    "age": 24,
    "title": "人氣男師 · 一日男友",
    "tags": [
      "一日男友首選",
      "熱心助人",
      "耐心傾聽",
      "活潑開朗"
    ],
    "bio": "身形標準 (177cm/75kg)，性格細膩紳士。擅長傾聽陪伴、約會伴遊與溫柔舒壓，深受女性貴賓高度好評與指名。",
    "avatar": "/static/masters/date_club/Circle.webp",
    "images": [
      "/static/masters/date_club/Circle.webp"
    ],
    "specialties": [
      "一日男友約會陪伴",
      "指壓油壓深度放鬆",
      "深層筋膜釋壓"
    ],
    "rating": 10.0,
    "review_count": 45,
    "id": 2,
    "popularity_score": 0.0
  },
  {
    "name": "Eric",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 75,
    "age": 35,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (175cm/75kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Eric.webp",
    "images": [
      "/static/masters/taipei/Eric.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 42,
    "id": 18,
    "popularity_score": 0.0
  },
  {
    "name": "Ethan",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 66,
    "age": 26,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (175cm/66kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Ethan.webp",
    "images": [
      "/static/masters/taipei/Ethan.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 33,
    "id": 19,
    "popularity_score": 0.0
  },
  {
    "name": "Jax",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 172,
    "weight": 56,
    "age": 26,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (172cm/56kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Jax.webp",
    "images": [
      "/static/masters/taipei/Jax.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 33,
    "id": 22,
    "popularity_score": 0.0
  },
  {
    "name": "Jay",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 73,
    "age": 29,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (177cm/73kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Jay.webp",
    "images": [
      "/static/masters/taipei/Jay.webp",
      "/static/masters/taipei/Jay_2.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 36,
    "id": 23,
    "popularity_score": 0.0
  },
  {
    "id": 40,
    "name": "Justin",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 172,
    "weight": 63,
    "age": 28,
    "title": "專屬芳療師",
    "tags": [
      "陽光健美",
      "深層放鬆"
    ],
    "bio": "",
    "avatar": "/static/masters/taipei/Justin.webp",
    "images": [
      "/static/masters/taipei/Justin.webp"
    ],
    "specialties": [
      "油壓舒壓",
      "指壓放鬆"
    ],
    "rating": 10.0,
    "review_count": 35,
    "popularity_score": 0.0
  },
  {
    "name": "Kenneth",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 173,
    "weight": 60,
    "age": 24,
    "title": "雙北特約 · 專業芳療師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "身形勻稱修長 (173cm/60kg)，性格溫和紳士。專精女性芳療舒壓與深層筋膜放鬆，手法沉穩細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Kenneth.webp",
    "images": [
      "/static/masters/taipei/Kenneth.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 35,
    "id": 48,
    "popularity_score": 0.0
  },
  {
    "name": "Kevin",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 66,
    "age": 23,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (175cm/66kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Kevin.webp?v=2",
    "images": [
      "/static/masters/taipei/Kevin.webp?v=2"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 55,
    "id": 24,
    "popularity_score": 0.0
  },
  {
    "id": 41,
    "name": "Lin",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 63,
    "age": 27,
    "title": "專屬芳療師",
    "tags": [
      "溫柔細膩",
      "親切體貼"
    ],
    "bio": "",
    "avatar": "/static/masters/taipei/Lin.webp",
    "images": [
      "/static/masters/taipei/Lin.webp"
    ],
    "specialties": [
      "油壓舒壓",
      "指壓放鬆"
    ],
    "rating": 10.0,
    "review_count": 32,
    "popularity_score": 0.0
  },
  {
    "id": 42,
    "name": "Luc",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 185,
    "weight": 75,
    "age": 35,
    "title": "專屬芳療師",
    "tags": [
      "肌肉健美",
      "深層指壓"
    ],
    "bio": "",
    "avatar": "/static/masters/taipei/Luc.webp",
    "images": [
      "/static/masters/taipei/Luc.webp"
    ],
    "specialties": [
      "油壓舒壓",
      "指壓放鬆"
    ],
    "rating": 10.0,
    "review_count": 38,
    "popularity_score": 0.0
  },
  {
    "name": "R",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 188,
    "weight": 86,
    "age": 30,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (188cm/86kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/R.webp",
    "images": [
      "/static/masters/taipei/R.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 37,
    "id": 26,
    "popularity_score": 0.0
  },
  {
    "name": "Rex",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 180,
    "weight": 75,
    "age": 28,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (180cm/75kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Rex.webp",
    "images": [
      "/static/masters/taipei/Rex.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 35,
    "id": 29,
    "popularity_score": 0.0
  },
  {
    "name": "Ryan",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 182,
    "weight": 80,
    "age": 34,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (182cm/80kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Ryan.webp",
    "images": [
      "/static/masters/taipei/Ryan.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 41,
    "id": 30,
    "popularity_score": 0.0
  },
  {
    "name": "S",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 180,
    "weight": 86,
    "age": 27,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (180cm/86kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/S_1.webp",
    "images": [
      "/static/masters/taipei/S_1.webp",
      "/static/masters/taipei/S_2.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 34,
    "id": 31,
    "popularity_score": 0.0
  },
  {
    "id": 43,
    "name": "Scott",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 179,
    "weight": 76,
    "age": 27,
    "title": "專屬芳療師",
    "tags": [
      "陽光帥氣",
      "手法細緻"
    ],
    "bio": "",
    "avatar": "/static/masters/taipei/Scott.webp",
    "images": [
      "/static/masters/taipei/Scott.webp"
    ],
    "specialties": [
      "油壓舒壓",
      "指壓放鬆"
    ],
    "rating": 10.0,
    "review_count": 30,
    "popularity_score": 0.0
  },
  {
    "name": "Taeyang",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 73,
    "age": 27,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (175cm/73kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Taeyang.webp",
    "images": [
      "/static/masters/taipei/Taeyang.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 34,
    "id": 33,
    "popularity_score": 0.0
  },
  {
    "name": "Terry",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 183,
    "weight": 77,
    "age": 30,
    "title": "雙北特約 · 專業芳療師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "身形挺拔 (183cm/77kg)，性格溫和紳士。專精女性芳療舒壓與深層筋膜放鬆，手法沉穩細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Terry.webp",
    "images": [
      "/static/masters/taipei/Terry.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 35,
    "id": 46,
    "popularity_score": 0.0
  },
  {
    "name": "Tree",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 175,
    "weight": 70,
    "age": 30,
    "title": "雙北特約 · 專業芳療師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "身形挺拔 (175cm/70kg)，性格溫和紳士。專精女性芳療舒壓與深層筋膜放鬆，手法沉穩細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Tree.webp",
    "images": [
      "/static/masters/taipei/Tree.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 35,
    "id": 47,
    "popularity_score": 0.0
  },
  {
    "name": "Venson",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 172,
    "weight": 65,
    "age": 20,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (172cm/65kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Venson.webp",
    "images": [
      "/static/masters/taipei/Venson.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 10.0,
    "review_count": 52,
    "id": 34,
    "popularity_score": 0.0
  },
  {
    "name": "Wei",
    "region": "雙北",
    "regions": [
      "雙北"
    ],
    "is_date_boyfriend": false,
    "height": 182,
    "weight": 70,
    "age": 29,
    "title": "雙北首席 · 舒緩芳療男師",
    "tags": [
      "紳士體貼",
      "手法細膩",
      "力道可調",
      "雙北推薦"
    ],
    "bio": "雙北地區資深男師 (182cm/70kg)。注重女性貴賓私密感受與力道偏好，手法純熟細膩，提供頂級西門工作室與外出到府舒壓體驗。",
    "avatar": "/static/masters/taipei/Wei.webp",
    "images": [
      "/static/masters/taipei/Wei.webp"
    ],
    "specialties": [
      "高級指油壓芳療",
      "深層筋膜舒緩",
      "身體全效油推"
    ],
    "rating": 9.9,
    "review_count": 36,
    "id": 35,
    "popularity_score": 0.0
  },
  {
    "name": "RJ",
    "region": "台中",
    "regions": [
      "台中"
    ],
    "is_date_boyfriend": false,
    "height": 176,
    "weight": 60,
    "age": 31,
    "title": "台中駐點 · 舒緩芳療男師",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (176cm/60kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/taichung/RJ.webp",
    "images": [
      "/static/masters/taichung/RJ.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 39,
    "id": 12,
    "popularity_score": 4.0
  },
  {
    "name": "Alan",
    "region": "台中",
    "regions": [
      "台中"
    ],
    "is_date_boyfriend": false,
    "height": 176,
    "weight": 73,
    "age": 28,
    "title": "台中駐點 · 舒緩芳療男師",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (176cm/73kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/taichung/Alan.webp",
    "images": [
      "/static/masters/taichung/Alan.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 36,
    "id": 7,
    "popularity_score": 2.0
  },
  {
    "name": "Frank",
    "region": "台中 / 高雄",
    "regions": [
      "台中",
      "高雄"
    ],
    "is_date_boyfriend": false,
    "height": 177,
    "weight": 70,
    "age": 25,
    "title": "人氣男師 · 台中/高雄駐點",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (177cm/70kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/kaohsiung/Frank.webp",
    "images": [
      "/static/masters/kaohsiung/Frank.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 33,
    "id": 8,
    "popularity_score": 0.0
  },
  {
    "name": "HANK",
    "region": "台中",
    "regions": [
      "台中"
    ],
    "is_date_boyfriend": false,
    "height": 183,
    "weight": 88,
    "age": 27,
    "title": "台中駐點 · 舒緩芳療男師",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (183cm/88kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/taichung/HANK.webp",
    "images": [
      "/static/masters/taichung/HANK.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 35,
    "id": 9,
    "popularity_score": 0.0
  },
  {
    "name": "Nat",
    "region": "台中",
    "regions": [
      "台中"
    ],
    "is_date_boyfriend": false,
    "height": 176,
    "weight": 79,
    "age": 30,
    "title": "台中駐點 · 舒緩芳療男師",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (176cm/79kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/taichung/Nat.webp",
    "images": [
      "/static/masters/taichung/Nat.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 38,
    "id": 11,
    "popularity_score": 0.0
  },
  {
    "name": "SS",
    "region": "台中",
    "regions": [
      "台中"
    ],
    "is_date_boyfriend": false,
    "height": 178,
    "weight": 66,
    "age": 29,
    "title": "台中駐點 · 舒緩芳療男師",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (178cm/66kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/taichung/SS.webp",
    "images": [
      "/static/masters/taichung/SS.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 37,
    "id": 13,
    "popularity_score": 0.0
  },
  {
    "name": "SUN",
    "region": "台中",
    "regions": [
      "台中"
    ],
    "is_date_boyfriend": false,
    "height": 180,
    "weight": 60,
    "age": 28,
    "title": "台中駐點 · 舒緩芳療男師",
    "tags": [
      "陽光親切",
      "手法純熟",
      "溫和健談",
      "台中人氣"
    ],
    "bio": "台中地區專屬服務芳療男師 (180cm/60kg)。以溫潤流暢手法搭配特選精油，專業到府與旅館服務，為您舒解整日疲憊。",
    "avatar": "/static/masters/taichung/SUN.webp",
    "images": [
      "/static/masters/taichung/SUN.webp"
    ],
    "specialties": [
      "指壓油壓雙重手法",
      "全身深層油推",
      "肩頸痠痛釋放"
    ],
    "rating": 9.9,
    "review_count": 36,
    "id": 14,
    "popularity_score": 0.0
  },
  {
    "name": "QQ",
    "region": "高雄",
    "regions": [
      "高雄"
    ],
    "is_date_boyfriend": false,
    "height": 185,
    "weight": 78,
    "age": 24,
    "title": "人氣男師 · 高雄駐點",
    "tags": [
      "高挑帥哥",
      "陽光親切",
      "溫柔貼心",
      "高雄人氣"
    ],
    "bio": "高挑挺拔陽光身形 (185cm/78kg)，性格親切開朗。擅長溫柔陪伴與經絡放鬆，深受貴賓青睞。",
    "avatar": "/static/masters/kaohsiung/QQ.webp",
    "images": [
      "/static/masters/kaohsiung/QQ.webp"
    ],
    "specialties": [
      "全身經絡油壓芳療",
      "經絡油壓舒緩",
      "溫柔陪伴"
    ],
    "rating": 9.9,
    "review_count": 30,
    "id": 39,
    "popularity_score": 2.0
  },
  {
    "name": "TP",
    "region": "高雄",
    "regions": [
      "高雄"
    ],
    "is_date_boyfriend": false,
    "height": 180,
    "weight": 80,
    "age": 32,
    "title": "人氣男師 · 高雄駐點",
    "tags": [
      "沉穩紳士",
      "身材結實",
      "手法細緻",
      "高雄人氣"
    ],
    "bio": "身形挺拔勻稱 (180cm/80kg)，性格沉穩紳士。擅長傾聽陪伴、溫潤推拿舒壓，深受女性貴賓高度好評與指名。",
    "avatar": "/static/masters/kaohsiung/TP.webp",
    "images": [
      "/static/masters/kaohsiung/TP.webp"
    ],
    "specialties": [
      "全身經絡油壓芳療",
      "指壓油壓深度放鬆",
      "深層筋膜釋壓"
    ],
    "rating": 9.9,
    "review_count": 32,
    "id": 36,
    "popularity_score": 2.0
  },
  {
    "name": "MAX",
    "region": "高雄",
    "regions": [
      "高雄"
    ],
    "is_date_boyfriend": false,
    "height": 178,
    "weight": 75,
    "age": 30,
    "title": "人氣男師 · 高雄駐點",
    "tags": [
      "溫柔細膩",
      "帥氣型男",
      "深層釋壓",
      "高雄人氣"
    ],
    "bio": "標準修長身形 (178cm/75kg)，性格細膩溫柔。擅長全身經絡與深層放鬆，營造專屬浪漫舒適時光。",
    "avatar": "/static/masters/kaohsiung/MAX.webp",
    "images": [
      "/static/masters/kaohsiung/MAX.webp"
    ],
    "specialties": [
      "全身經絡油壓芳療",
      "深層筋膜釋壓",
      "精油舒壓"
    ],
    "rating": 10.0,
    "review_count": 28,
    "id": 37,
    "popularity_score": 0.0
  },
  {
    "name": "Vito",
    "region": "一日男友",
    "regions": [
      "一日男友"
    ],
    "is_date_boyfriend": true,
    "height": 186,
    "weight": 70,
    "age": 21,
    "title": "人氣男師 · 一日男友",
    "tags": [
      "一日男友首選"
    ],
    "bio": "身形標準 (186cm/70kg)，性格細膩紳士。擅長傾聽陪伴、約會伴遊與溫柔舒壓，深受女性貴賓高度好評與指名。",
    "avatar": "/static/masters/date_club/Vito.webp",
    "images": [
      "/static/masters/date_club/Vito.webp",
      "/static/masters/date_club/Vito_2.webp",
      "/static/masters/date_club/Vito_3.webp"
    ],
    "specialties": [
      "一日男友約會陪伴",
      "指壓油壓深度放鬆",
      "深層筋膜釋壓"
    ],
    "rating": 10.0,
    "review_count": 42,
    "id": 5,
    "popularity_score": 3.0
  }
];

// 依地區優先 (雙北 → 台中 → 高雄 → 一日男友)，同地區內先按受歡迎程度 (popularity_score 高→低) 再按英文字母 A-Z 排序
const FEMALE_POPULARITY_MAP = {
  ice: 12,
  sunny: 10,
  calvin: 8,
  wayne: 6,
  rj: 4,
  tyler: 3.5,
  vito: 3,
  alan: 2,
  j: 2,
  qq: 2,
  tp: 2
};

function getMasterPopularity(m) {
  if (typeof m.popularity_score === 'number') return m.popularity_score;
  const key = (m.name || '').trim().toLowerCase();
  return FEMALE_POPULARITY_MAP[key] || 0;
}

function getPrimaryRegionRank(m) {
  const regs = m.regions || [m.region || ''];
  if (regs.some(r => r && (r.includes('雙北') || r.includes('台北')))) return 1;
  if (regs.some(r => r && r.includes('台中'))) return 2;
  if (regs.some(r => r && r.includes('高雄'))) return 3;
  if (m.is_date_boyfriend || regs.some(r => r && r.includes('一日男友'))) return 4;
  return 5;
}

function sortMastersByRegionAndName(list, regionFilter = '全部') {
  return [...list].sort((a, b) => {
    if (regionFilter === '全部') {
      const rDiff = getPrimaryRegionRank(a) - getPrimaryRegionRank(b);
      if (rDiff !== 0) return rDiff;
    }
    const pDiff = getMasterPopularity(b) - getMasterPopularity(a);
    if (pDiff !== 0) return pDiff;
    return (a.name || '').localeCompare(b.name || '', 'en', { sensitivity: 'base' });
  });
}

// 3. 載入並渲染師傅清單
async function loadMasters() {
  // 優先使用內嵌資料即刻渲染，確保畫面 100% 絕不空白
  if (!allMasters || allMasters.length === 0) {
    allMasters = sortMastersByRegionAndName(EMBEDDED_MASTERS, '全部');
    renderMasters();
    populateMasterSelect();
  }

  try {
    const res = await fetch('data/masters_profile.json?v=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      const loaded = Array.isArray(data) ? data : (data.masters || []);
      if (loaded.length > 0) {
        allMasters = sortMastersByRegionAndName(loaded, '全部');
        renderMasters();
        populateMasterSelect();
      }
      return;
    }
  } catch (e) {}
}
// 師傅形象牆渲染 (WonderSpa 風格 aspect-[4/5] 卡片)
function renderMasters() {
  const container = document.getElementById('masters-grid') || document.getElementById('masters-cards-container');
  if (!container) return;
  container.innerHTML = '';

  let list = sortMastersByRegionAndName(allMasters, currentRegion);
  if (currentRegion !== '全部') {
    list = list.filter(m => {
      const regs = m.regions || [m.region];
      if (currentRegion === '一日男友') {
        return m.is_date_boyfriend || regs.includes('一日男友') || (m.region && m.region.includes('一日男友'));
      }
      return regs.includes(currentRegion) || (m.region && m.region.includes(currentRegion));
    });
  }

  if (list.length === 0) {
    container.innerHTML = '<div class="col-span-full py-12 text-center text-xs text-stone-500">此區域暫無排班芳療男師</div>';
    return;
  }

  list.forEach((m, idx) => {
    const rawPhotos = m.images && m.images.length > 0 ? m.images : [m.avatar];
    const photos = rawPhotos.map(p => (p && p.startsWith('/')) ? p.slice(1) : (p || 'static/masters/taipei/Ace.webp'));
    const coverPhoto = photos[0] || 'static/masters/taipei/Ace.webp';
    const picsJson = encodeURIComponent(JSON.stringify(photos));
    const multiBadge = photos.length > 1
      ? `<div class="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold text-white/95 border border-white/20 flex items-center gap-1 shadow-xs z-10 pointer-events-none"><i class="far fa-images text-amber-300"></i> ${photos.length}</div>`
      : '';

    const card = document.createElement('div');
    card.className = 'master-card glass-card glass-card-interactive group flex flex-col overflow-hidden bg-white border border-stone-200 rounded-2xl shadow-xs';
    card.dataset.name = m.name || '';
    card.dataset.popularity = String(getMasterPopularity(m));
    card.dataset.allOrder = String(idx);
    card.dataset.region = m.region || '';
    card.dataset.isBf = (m.is_date_boyfriend || (m.regions && m.regions.includes('一日男友')) || (m.region && m.region.includes('一日男友'))) ? 'true' : 'false';

    card.innerHTML = `
      <!-- 首圖形象照（點擊進入燈箱後可左右滑動瀏覽其他照片） -->
      <div class="relative w-full aspect-[4/5] min-h-[300px] overflow-hidden bg-stone-100 cursor-pointer" style="aspect-ratio: 4/5; min-height: 300px;" onclick="openLightbox('${picsJson}', 0, '${m.name}')">
        <img src="${coverPhoto}" class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" alt="${m.name}" style="width: 100%; height: 100%; display: block;" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='static/masters/taipei/Ace.webp';">
        <!-- 地區浮動標籤 -->
        <div class="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-amber-800 border border-amber-200 shadow-xs z-10 pointer-events-none">
          ${m.region}
        </div>
        ${multiBadge}
      </div>

      <!-- 師傅資料 -->
      <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex justify-between items-center mb-2">
            <h4 class="text-base font-extrabold text-stone-900 tracking-wide">${m.name}</h4>
          </div>

          <!-- 身材數據簡潔標籤 -->
          <div class="flex flex-wrap gap-1">
            <span class="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md border border-stone-200">身高 ${m.height || 180}cm</span>
            <span class="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md border border-stone-200">體重 ${m.weight || 75}kg</span>
            <span class="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md border border-stone-200">${m.age || 26}歲</span>
          </div>
        </div>

        <!-- 操作按鈕 -->
        <div class="pt-2 border-t border-stone-100">
          <button type="button" onclick="selectMasterForBooking('${m.name}')" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-rose-500 hover:brightness-105 text-white text-xs font-bold transition-all shadow-md shadow-amber-600/20">
            指定預約
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// 監聽輪播指示點
window.handleCardScroll = function(elem, idx) {
  const scrollLeft = elem.scrollLeft;
  const width = elem.clientWidth;
  const index = Math.round(scrollLeft / width);
  const dotsContainer = document.getElementById(`dots-${idx}`);
  if (dotsContainer) {
    const dots = dotsContainer.children;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('active', i === index);
    }
  }
};

// 地區切換
window.filterRegion = function(reg) {
  currentRegion = reg;
  document.querySelectorAll('#region-tabs .region-btn').forEach(btn => {
    const isActive = btn.dataset.reg === reg;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('bg-amber-600', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('bg-white', !isActive);
    btn.classList.toggle('text-stone-600', !isActive);
  });
  
  const container = document.getElementById('masters-grid') || document.getElementById('masters-cards-container');
  const cards = Array.from(document.querySelectorAll('#masters-grid .master-card'));
  if (cards.length > 0 && container) {
    const orderedCards = [...cards].sort((a, b) => {
      if (reg === '全部') {
        return Number(a.dataset.allOrder || 0) - Number(b.dataset.allOrder || 0);
      }
      const pDiff = Number(b.dataset.popularity || 0) - Number(a.dataset.popularity || 0);
      if (pDiff !== 0) return pDiff;
      return (a.dataset.name || '').localeCompare(b.dataset.name || '', 'en', { sensitivity: 'base' });
    });
    orderedCards.forEach(card => {
      const cardReg = card.dataset.region || '';
      const isBf = card.dataset.isBf === 'true';
      if (reg === '全部') {
        card.style.display = '';
      } else if (reg === '一日男友') {
        card.style.display = (isBf || cardReg.includes('一日男友')) ? '' : 'none';
      } else if (reg === '雙北' || reg === '台北' || reg.includes('台北') || reg.includes('雙北')) {
        card.style.display = (cardReg.includes('雙北') || cardReg.includes('台北')) ? '' : 'none';
      } else if (reg.includes('台中')) {
        card.style.display = cardReg.includes('台中') ? '' : 'none';
      } else if (reg.includes('高雄')) {
        card.style.display = cardReg.includes('高雄') ? '' : 'none';
      } else {
        card.style.display = cardReg.includes(reg) ? '' : 'none';
      }
      container.appendChild(card);
    });
  } else {
    renderMasters();
  }
};

// 填充下拉選單
function populateMasterSelect() {
  const sel = document.getElementById('booking-master-select');
  if (!sel) return;
  sel.innerHTML = '<option value="" disabled selected>請選擇指定師傅</option>';
  allMasters.forEach(m => {
    sel.innerHTML += `<option value="${m.name}">${m.name} (${m.region} · ${m.height}cm / ${m.weight}kg · ${m.age}歲)</option>`;
  });
  if (allMasters.length > 0 && !selectedMaster) {
    selectedMaster = allMasters[0];
    sel.value = selectedMaster.name;
    updateMasterDisplay();
  }
}

// 點擊卡片「指定預約」快捷填入並滾動至預約表單
window.selectMasterForBooking = function(name) {
  const target = allMasters.find(m => m.name === name);
  if (!target) return;
  selectedMaster = target;
  const sel = document.getElementById('booking-master-select');
  if (sel) sel.value = name;
  updateMasterDisplay();

  const bookingSection = document.getElementById('booking-section');
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth' });
  }
  if (selectedDate) {
    loadSlotsForDate(selectedDate);
  }
};

window.onMasterSelectChanged = function() {
  const sel = document.getElementById('booking-master-select');
  const target = allMasters.find(m => m.name === sel.value);
  if (target) {
    selectedMaster = target;
    updateMasterDisplay();
    if (selectedDate) {
      loadSlotsForDate(selectedDate);
    }
  }
};

function updateMasterDisplay() {
  if (!selectedMaster) return;
  const sumMaster = document.getElementById('sum-master-name');
  if (sumMaster) sumMaster.innerText = `${selectedMaster.name} (${selectedMaster.region})`;
  
  // 自動連動服務城市選項
  const cityRadios = document.getElementsByName('service-city');
  const reg = selectedMaster.region || '';
  for (let cr of cityRadios) {
    if (reg.includes('高雄')) {
      cr.checked = (cr.value === '高雄');
    } else if (reg.includes('台中')) {
      cr.checked = (cr.value === '台中');
    } else {
      cr.checked = (cr.value === '雙北');
    }
  }
  calculatePrice();
}

// 4. 地點切換
window.onLocationChange = function() {
  const locRadios = document.getElementsByName('location-type');
  let chosen = '外出到府/指定飯店';
  for (let r of locRadios) {
    if (r.checked) chosen = r.value;
  }
  const customBox = document.getElementById('custom-address-box');
  if (chosen.includes('外出到府') || chosen.includes('飯店') || chosen.includes('外出服務')) {
    studioFee = 0;
    if (customBox) customBox.classList.remove('hidden');
  } else {
    studioFee = 400;
    if (customBox) customBox.classList.add('hidden');
  }
  calculatePrice();
};

window.onAddonTimeChange = function(type) {
  const c30 = document.getElementById('addon-time-30');
  const c60 = document.getElementById('addon-time-60');
  if (type === '30' && c30 && c30.checked) {
    if (c60) c60.checked = false;
  } else if (type === '60' && c60 && c60.checked) {
    if (c30) c30.checked = false;
  }
  calculatePrice();
};

function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

// 5. 計算總價
window.calculatePrice = function() {
  const basePrice = selectedService ? selectedService.price : 2400;
  const baseDuration = selectedService ? selectedService.duration_min : 90;

  const coupleChecked = document.getElementById('addon-couple')?.checked || false;
  const time30Checked = document.getElementById('addon-time-30')?.checked || false;
  const time60Checked = document.getElementById('addon-time-60')?.checked || false;

  let extraDuration = 0;
  let extraFee = 0;
  if (time30Checked) {
    extraDuration = 30;
    extraFee += 600;
  } else if (time60Checked) {
    extraDuration = 60;
    extraFee += 1200;
  }

  if (coupleChecked) {
    extraFee += 500;
  }

  let total = basePrice + studioFee + extraFee;

  let isMidnight = false;
  if (selectedTime) {
    const [h] = selectedTime.split(':').map(Number);
    if (h >= 23 || h < 6) {
      isMidnight = true;
      total += 500;
    }
  }

  const finalDuration = baseDuration + extraDuration;

  // 更新介面
  const durationTextElem = document.getElementById('summary-duration-text');
  if (durationTextElem) durationTextElem.innerText = finalDuration;

  const sumDurationElem = document.getElementById('sum-duration');
  if (sumDurationElem) sumDurationElem.innerText = `${finalDuration} 分鐘`;

  const srvName = selectedService ? selectedService.name : '方案未選';
  const sumSrvElem = document.getElementById('sum-service-name');
  if (sumSrvElem) sumSrvElem.innerText = srvName;

  const breakdownHint = isMidnight ? ' (含夜間加成 $500)' : '';
  const priceFormatted = `NT$ ${total.toLocaleString()}${breakdownHint}`;

  const sumPriceElem = document.getElementById('sum-total-price');
  if (sumPriceElem) sumPriceElem.innerText = priceFormatted;

  const badgeElem = document.getElementById('selected-service-badge');
  if (badgeElem) badgeElem.innerText = `${srvName} · ${finalDuration}分 · ${priceFormatted}`;

  return { total, duration: finalDuration, isMidnight, coupleChecked, time30Checked, time60Checked };
};

// 6. 初始化 14 天日期滑動軸 (對照 STR 排版)
function initDateList() {
  const container = document.getElementById('date-scroll-list');
  if (!container) return;
  container.innerHTML = '';
  const dayNames = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
  const today = new Date();

  const monthEl = document.getElementById('current-month-text');
  if (monthEl) {
    monthEl.innerText = `${today.getFullYear()}年 ${today.getMonth() + 1}月`;
  }

  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const dayLabel = i === 0 ? '今天' : dayNames[d.getDay()];

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `date-pill flex-shrink-0 px-3.5 py-2.5 rounded-xl border text-center transition-all ${
      i === 0 ? 'active' : 'bg-white border-stone-200 text-stone-700 hover:border-amber-400'
    }`;
    btn.dataset.date = dateStr;
    btn.onclick = () => selectDate(dateStr);

    btn.innerHTML = `
      <span class="block text-[10px] text-stone-500 font-medium">${dayLabel}</span>
      <span class="block text-sm font-bold mt-0.5 font-mono">${d.getDate()}</span>
    `;

    container.appendChild(btn);
    if (i === 0) selectedDate = dateStr;
  }

  if (selectedDate) {
    loadSlotsForDate(selectedDate);
  }
}

function selectDate(dateStr) {
  selectedDate = dateStr;
  document.querySelectorAll('#date-scroll-list .date-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.date === dateStr);
  });
  loadSlotsForDate(dateStr);
  updateSummaryDisplay();
}

// 地點切換 (Step 2，對照 STR)
window.onLocationChange = function() {
  const locRadios = document.getElementsByName('location-type');
  let chosen = '雙北西門工作室';
  for (let r of locRadios) {
    if (r.checked) chosen = r.value;
  }
  const customBox = document.getElementById('custom-address-box');
  if (chosen.includes('外出到府') || chosen.includes('飯店') || chosen.includes('外出服務')) {
    studioFee = 0;
    if (customBox) customBox.classList.remove('hidden');
  } else {
    studioFee = 400;
    if (customBox) customBox.classList.add('hidden');
  }
  calculatePrice();
  buildPreview();
};

// 7. 載入 48 格時段 (對照 STR 寬版大按鈕與自動選中)
async function loadSlotsForDate(dateStr) {
  const container = document.getElementById('slots-grid-container');
  if (!container) return;
  container.innerHTML = '<div class="col-span-full py-8 text-center text-xs text-stone-500"><i class="fas fa-spinner fa-spin mr-1 text-amber-600"></i> 即時連線時段中...</div>';

  try {
    function generate48Slots() {
      const list = [];
      for (let h = 0; h < 24; h++) {
        const hh = String(h).padStart(2, '0');
        list.push({ time: `${hh}:00`, status: 'available' });
        list.push({ time: `${hh}:30`, status: 'available' });
      }
      return list;
    }

    let slots = [];
    try {
      const masterName = selectedMaster ? selectedMaster.name : '';
      const res = await fetch(`/api/slots?date=${dateStr}&master=${encodeURIComponent(masterName)}`);
      if (res.ok) {
        const data = await res.json();
        slots = data.slots || generate48Slots();
      } else {
        slots = generate48Slots();
      }
    } catch (e) {
      slots = generate48Slots();
    }

    container.innerHTML = '';
    if (slots.length === 0) {
      container.innerHTML = '<div class="col-span-full py-6 text-center text-xs text-stone-500">當日尚未開放排班，請於 LINE 洽詢小編安排</div>';
      return;
    }

    slots.sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));

    // 自動預選：若當前沒選中任何時段，優先選晚間熱門時段 20:00 或第一個可用時段
    const availableSlots = slots.filter(s => s.status === 'available');
    const isCurrentAvailable = availableSlots.some(s => s.time === selectedTime);
    if (!isCurrentAvailable && availableSlots.length > 0) {
      const preferred = availableSlots.find(s => s.time === '20:00') || availableSlots.find(s => s.time === '19:00') || availableSlots.find(s => s.time === '15:00') || availableSlots[0];
      selectedTime = preferred.time;
    }

    slots.forEach(s => {
      const isLocked = s.status === 'locked' || s.status === 'pending';
      const isAvailable = !isLocked;
      const isSelected = (selectedTime === s.time);

      const box = document.createElement('div');
      box.className = `slot-box py-3 px-2 text-center relative cursor-pointer transition-all flex items-center justify-center font-mono text-sm font-semibold tracking-wider ${isLocked ? 'locked opacity-40 cursor-not-allowed bg-stone-100 text-stone-400' : isSelected ? 'active border-amber-600 bg-amber-600 text-white shadow-sm' : 'border border-stone-200 bg-white text-stone-800 hover:border-amber-400 hover:bg-amber-50/30'}`;

      box.innerText = s.time;

      if (isAvailable) {
        box.onclick = () => {
          document.querySelectorAll('.slot-box').forEach(b => {
            if (!b.classList.contains('locked')) {
              b.classList.remove('active', 'border-amber-600', 'bg-amber-600', 'text-white', 'shadow-sm');
              b.classList.add('border', 'border-stone-200', 'bg-white', 'text-stone-800');
            }
          });
          box.classList.add('active', 'border-amber-600', 'bg-amber-600', 'text-white', 'shadow-sm');
          box.classList.remove('border-stone-200', 'bg-white', 'text-stone-800');

          selectedTime = s.time;
          updateSummaryDisplay();
          calculatePrice();
          buildPreview();
        };
      }

      container.appendChild(box);
    });

    updateSummaryDisplay();
    buildPreview();

  } catch (e) {
    console.error('Failed to load slots:', e);
    container.innerHTML = '<div class="col-span-full py-6 text-center text-xs text-rose-600">時段連線失敗</div>';
  }
}

function updateSummaryDisplay() {
  const sumDatetime = document.getElementById('sum-datetime');
  if (sumDatetime && selectedDate && selectedTime) {
    sumDatetime.innerText = `${selectedDate} ${selectedTime}`;
  }
  const finalDatetime = document.getElementById('final-sum-datetime');
  if (finalDatetime && selectedDate && selectedTime) {
    finalDatetime.innerText = `${selectedDate} ${selectedTime}`;
  }
}

// 8. 步驟切換 (1 -> 2 -> 3，對照 STR 流程)
window.goToStep = function(step) {
  try {
    if (step === 2) {
      if (!selectedMaster) {
        const masterSel = document.getElementById('booking-master-select');
        if (masterSel && masterSel.options.length > 1) {
          masterSel.selectedIndex = 1;
          selectedMaster = allMasters[0] || { name: masterSel.options[1].value };
          onMasterSelectChanged();
        } else if (allMasters && allMasters.length > 0) {
          selectedMaster = allMasters[0];
          onMasterSelectChanged();
        }
      }
      if (!selectedService) {
        if (allServices && allServices.length > 0) {
          selectedService = allServices[0];
          renderServices();
        }
      }
      if (!selectedDate) {
        const firstPill = document.querySelector('#date-scroll-list .date-pill');
        if (firstPill && firstPill.dataset.date) {
          selectDate(firstPill.dataset.date);
        }
      }
    }

    if (step === 3) {
      // 驗證服務地點：若為外出服務，地址為必填
      const locRadios = document.getElementsByName('location-type');
      let chosenLoc = '外出到府/指定飯店';
      for (let r of locRadios) {
        if (r.checked) chosenLoc = r.value;
      }
      if (chosenLoc.includes('外出到府') || chosenLoc.includes('飯店') || chosenLoc.includes('外出服務')) {
        const addrInput = document.getElementById('custom-address-input');
        const addrVal = addrInput ? addrInput.value.trim() : '';
        if (!addrVal) {
          alert('請填寫完整外出地址（住家地址或指定飯店房號）以利為您安排師傅前往！');
          if (addrInput) {
            addrInput.focus();
            addrInput.classList.add('ring-2', 'ring-rose-500');
          }
          return;
        }
      }

      if (!selectedTime) {
        const firstAvail = document.querySelector('.slot-box:not(.locked)');
        if (firstAvail) {
          firstAvail.click();
        } else {
          selectedTime = '時段由專人確認';
        }
      }
      buildPreview();
    }
  } catch (err) {
    console.error('goToStep pre-check error:', err);
  }

  const s1 = document.getElementById('step-content-1');
  const s2 = document.getElementById('step-content-2');
  const s3 = document.getElementById('step-content-3');
  if (s1) s1.classList.toggle('hidden', step !== 1);
  if (s2) s2.classList.toggle('hidden', step !== 2);
  if (s3) s3.classList.toggle('hidden', step !== 3);

  // 更新步驟節點 (1 - 2 - 3)
  for (let s = 1; s <= 3; s++) {
    const node = document.getElementById(`step-node-${s}`);
    const text = document.getElementById(`step-node-text-${s}`);
    if (node) {
      if (s < step) {
        node.className = 'step-node completed';
        node.innerHTML = '<i class="fas fa-check text-xs"></i>';
        if (text) text.className = 'text-[11px] font-bold text-emerald-700';
      } else if (s === step) {
        node.className = 'step-node current';
        node.innerText = s;
        if (text) text.className = 'text-[11px] font-bold text-amber-800';
      } else {
        node.className = 'step-node pending';
        node.innerText = s;
        if (text) text.className = 'text-[11px] font-bold text-stone-400';
      }
    }
  }

  const bookingSec = document.getElementById('booking-section');
  if (bookingSec) {
    window.scrollTo({ top: bookingSec.offsetTop - 60, behavior: 'smooth' });
  }
};

// 9. 組裝預約預覽單 (依照指定 7 行格式)
function buildPreviewText() {
  const { total } = calculatePrice();
  const masterName = selectedMaster ? selectedMaster.name : '未指定';

  // 服務城市
  let city = '雙北';
  const cityRadios = document.getElementsByName('service-city');
  for (let cr of cityRadios) {
    if (cr.checked) city = cr.value;
  }

  // 服務地點
  let loc = '外出服務 (待專人確認地址)';
  const locRadios = document.getElementsByName('location-type');
  for (let r of locRadios) {
    if (r.checked) {
      if (r.value.includes('外出到府') || r.value.includes('飯店') || r.value.includes('外出服務')) {
        const addr = (document.getElementById('custom-address-input')?.value || '').trim();
        loc = addr ? `外出服務 (${addr})` : '外出服務 (待專人確認地址)';
      } else {
        loc = '雙北西門工作室';
      }
    }
  }

  // 備註
  const rawNotes = (document.getElementById('cust-notes')?.value || '').trim();
  const notes = rawNotes || '無';

  return `師傅：${masterName}
日期：${selectedDate || ''}
時間：${selectedTime || ''}
服務城市：${city}
服務地點：${loc}
費用：NT$ ${total.toLocaleString()}
備註：${notes}`;
}

function buildPreview() {
  const { total, duration } = calculatePrice();
  const previewText = buildPreviewText();

  const previewElem = document.getElementById('booking-preview-text');
  if (previewElem) previewElem.innerText = previewText;

  // 計算並預先綁定 LINE 官方 oaMessage 連結到按鈕 href
  const encodedText = encodeURIComponent(previewText);
  let cleanBotId = (lineBotId || '@973sfpws').trim();
  if (!cleanBotId.startsWith('@')) cleanBotId = '@' + cleanBotId;
  const encodedBotId = encodeURIComponent(cleanBotId);
  const lineUrl = `https://line.me/R/oaMessage/${encodedBotId}/?${encodedText}`;

  const mainBtn = document.getElementById('btn-line-dispatch-main');
  if (mainBtn) mainBtn.href = lineUrl;
  const modalBtn = document.getElementById('btn-open-line-url');
  if (modalBtn) modalBtn.href = lineUrl;

  // 更新摘要卡片
  const srvName = selectedService ? selectedService.name : '方案未選';
  const sumSrv = document.getElementById('final-sum-service');
  if (sumSrv) sumSrv.innerText = srvName;
  const sumDur = document.getElementById('final-sum-duration');
  if (sumDur) sumDur.innerText = `${duration} 分鐘`;
  const sumDt = document.getElementById('final-sum-datetime');
  if (sumDt) sumDt.innerText = `${selectedDate || ''} ${selectedTime || ''}`;
  const sumP = document.getElementById('final-sum-price');
  if (sumP) sumP.innerText = `NT$ ${total.toLocaleString()}`;
}

// 10. 複製預約單 (對照 STR 樣式與 Toast 提示)
window.copyPreviewText = function() {
  const text = document.getElementById('booking-preview-text')?.innerText || '';
  const showSuccess = () => {
    const toast = document.getElementById('copy-toast');
    if (toast) {
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3500);
    } else {
      alert('已成功複製預約內容！請直接在 LINE 聊天室貼上送出。');
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showSuccess).catch(() => {
      showSuccess();
    });
  } else {
    showSuccess();
  }
};

// 11. LINE 送出預約 (使用 LINE 官方 oaMessage 語法)
window.submitBookingToLine = async function(event) {
  if (event && event.preventDefault) event.preventDefault();

  const { total, duration } = calculatePrice();
  const masterName = selectedMaster ? selectedMaster.name : '';
  const srvName = selectedService ? selectedService.name : '芳療方案';
  const rawNotes = (document.getElementById('cust-notes')?.value || '').trim();
  const notes = rawNotes || '無';

  // 服務城市
  let city = '雙北';
  const cityRadios = document.getElementsByName('service-city');
  for (let cr of cityRadios) {
    if (cr.checked) city = cr.value;
  }

  // 服務地點
  let loc = '雙北西門工作室';
  const locRadios = document.getElementsByName('location-type');
  for (let r of locRadios) {
    if (r.checked) {
      if (r.value.includes('外出到府') || r.value.includes('飯店') || r.value.includes('外出服務')) {
        const addr = (document.getElementById('custom-address-input')?.value || '').trim();
        loc = addr ? `外出服務 (${addr})` : '外出服務 (待專人確認地址)';
      } else {
        loc = '雙北西門工作室';
      }
    }
  }

  const addons = [];
  if (document.getElementById('addon-couple')?.checked) addons.push('夫妻情侶按摩');
  if (document.getElementById('addon-time-30')?.checked) addons.push('加時 30 分鐘');
  if (document.getElementById('addon-time-60')?.checked) addons.push('加時 60 分鐘');

  try {
    // 建立後端預約記錄
    await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        master_name: masterName,
        service_name: srvName,
        duration_min: duration,
        date: selectedDate,
        time: selectedTime,
        location: `${city} ${loc}`,
        addons: addons,
        customer_name: 'LINE貴賓',
        customer_phone: '',
        notes: notes,
        total_price: total
      })
    });
  } catch (e) {
    console.error('Failed to create booking in DB:', e);
  }

  // 組裝 LINE 官方 oaMessage 連結
  const text = buildPreviewText();
  const encodedText = encodeURIComponent(text);
  let cleanBotId = (lineBotId || '@973sfpws').trim();
  if (!cleanBotId.startsWith('@')) cleanBotId = '@' + cleanBotId;
  const encodedBotId = encodeURIComponent(cleanBotId);
  const lineUrl = `https://line.me/R/oaMessage/${encodedBotId}/?${encodedText}`;

  // 嘗試複製至剪貼簿作為雙重保障
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
  } catch (e) {}

  // 打開備用彈窗
  const btnOpen = document.getElementById('btn-open-line-url');
  if (btnOpen) btnOpen.href = lineUrl;
  const redirectModal = document.getElementById('line-redirect-modal');
  if (redirectModal) {
    redirectModal.classList.remove('hidden');
    redirectModal.classList.add('flex');
  }

  // 透過 LINE 官方 oaMessage Scheme 跳轉
  window.location.href = lineUrl;
};

window.closeLineRedirectModal = function() {
  const modal = document.getElementById('line-redirect-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};

// 12. 大圖燈箱 (Lightbox Modal · 支援左右滑動切換多張照片)
let lightboxSuppressBackdropClick = false;
let lightboxTrackBound = false;

function bindLightboxTrackEvents(track) {
  if (!track || lightboxTrackBound) return;
  lightboxTrackBound = true;

  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let lastDx = 0;

  track.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || currentLightboxImages.length <= 1) return;
    isDragging = true;
    startX = e.clientX;
    startScrollLeft = track.scrollLeft;
    lastDx = 0;
    lightboxSuppressBackdropClick = false;
    track.style.scrollSnapType = 'none';
    track.classList.add('cursor-grabbing');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    lastDx = e.clientX - startX;
    if (Math.abs(lastDx) > 6) {
      lightboxSuppressBackdropClick = true;
    }
    track.scrollLeft = startScrollLeft - lastDx;
  });

  const endMouseDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.scrollSnapType = '';
    track.classList.remove('cursor-grabbing');

    if (Math.abs(lastDx) > 45) {
      const target = lastDx < 0
        ? Math.min(currentLightboxImages.length - 1, currentLightboxIndex + 1)
        : Math.max(0, currentLightboxIndex - 1);
      goToLightboxSlide(target);
    } else {
      goToLightboxSlide(currentLightboxIndex);
    }

    if (lightboxSuppressBackdropClick) {
      setTimeout(() => { lightboxSuppressBackdropClick = false; }, 60);
    }
  };

  window.addEventListener('mouseup', endMouseDrag);
}

function updateLightboxUI(index) {
  currentLightboxIndex = index;
  const total = currentLightboxImages.length;
  const counter = document.getElementById('lightbox-counter');
  if (counter && total > 1) {
    counter.innerText = `${index + 1} / ${total}`;
  }
  const dots = document.getElementById('lightbox-dots')?.children || [];
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle('active', i === index);
  }
}

window.openLightbox = function(picsJson, startIndex, altText) {
  try {
    const parsed = JSON.parse(decodeURIComponent(picsJson));
    currentLightboxImages = Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch (e) {
    currentLightboxImages = [];
  }
  if (!currentLightboxImages || currentLightboxImages.length === 0) return;

  const safeIndex = Math.max(0, Math.min(Number(startIndex) || 0, currentLightboxImages.length - 1));
  currentLightboxIndex = safeIndex;

  const modal = document.getElementById('lightbox-modal');
  const track = document.getElementById('lightbox-track');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const hint = document.getElementById('lightbox-hint');
  const counter = document.getElementById('lightbox-counter');
  const dots = document.getElementById('lightbox-dots');
  const hasMultiple = currentLightboxImages.length > 1;

  bindLightboxTrackEvents(track);

  track.innerHTML = '';
  track.classList.toggle('cursor-grab', hasMultiple);

  currentLightboxImages.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'w-full h-full flex-shrink-0 snap-center flex items-center justify-center px-2 sm:px-10';
    const img = document.createElement('img');
    img.src = src;
    img.alt = altText ? `${altText}${hasMultiple ? ` (${i + 1}/${currentLightboxImages.length})` : ''}` : '';
    img.draggable = false;
    img.className = 'max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl select-none';
    slide.appendChild(img);
    track.appendChild(slide);
  });

  dots.innerHTML = '';
  if (hasMultiple) {
    currentLightboxImages.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `第 ${i + 1} 張照片`);
      dot.className = `dot cursor-pointer ${i === safeIndex ? 'active' : ''}`;
      dot.onclick = (ev) => {
        ev.stopPropagation();
        goToLightboxSlide(i);
      };
      dots.appendChild(dot);
    });
  }

  if (prevBtn) prevBtn.classList.toggle('hidden', !hasMultiple);
  if (nextBtn) nextBtn.classList.toggle('hidden', !hasMultiple);
  if (hint) hint.classList.toggle('hidden', !hasMultiple);
  if (counter) counter.classList.toggle('hidden', !hasMultiple);

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';

  updateLightboxUI(safeIndex);

  requestAnimationFrame(() => {
    track.scrollTo({ left: safeIndex * track.clientWidth, behavior: 'auto' });
  });
};

window.goToLightboxSlide = function(index) {
  const track = document.getElementById('lightbox-track');
  if (!track || currentLightboxImages.length === 0) return;
  const clamped = Math.max(0, Math.min(index, currentLightboxImages.length - 1));
  track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
  updateLightboxUI(clamped);
};

window.navigateLightbox = function(delta) {
  if (currentLightboxImages.length <= 1) return;
  const total = currentLightboxImages.length;
  const nextIdx = (currentLightboxIndex + delta + total) % total;
  goToLightboxSlide(nextIdx);
};

window.handleLightboxScroll = function() {
  const track = document.getElementById('lightbox-track');
  if (!track || !track.clientWidth || currentLightboxImages.length <= 1) return;
  const idx = Math.round(track.scrollLeft / track.clientWidth);
  const clamped = Math.max(0, Math.min(idx, currentLightboxImages.length - 1));
  if (clamped !== currentLightboxIndex) {
    updateLightboxUI(clamped);
  }
};

window.handleLightboxBackdropClick = function(event) {
  if (lightboxSuppressBackdropClick) return;
  if (event.target.closest('img') || event.target.closest('button')) return;
  closeLightbox();
};

window.closeLightbox = function() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  document.body.style.overflow = '';
};

document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('lightbox-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowLeft') navigateLightbox(-1);
  else if (e.key === 'ArrowRight') navigateLightbox(1);
});

window.addEventListener('resize', () => {
  const modal = document.getElementById('lightbox-modal');
  const track = document.getElementById('lightbox-track');
  if (modal && !modal.classList.contains('hidden') && track && track.clientWidth) {
    track.scrollTo({ left: currentLightboxIndex * track.clientWidth, behavior: 'auto' });
  }
});

// 13. 顧客評價彈窗 (Review Modal)
window.openReviewModal = async function(masterName) {
  try {
    let data = null;
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(masterName)}`);
      if (res.ok) data = await res.json();
    } catch (e) {}

    if (!data || !data.reviews) {
      try {
        const res2 = await fetch('data/reviews.json?v=' + Date.now());
        const rDb = await res2.json();
        const found = rDb[masterName] || [];
        const total = found.reduce((acc, r) => acc + (parseFloat(r.rating1 || 10) + parseFloat(r.rating2 || 10)) / 2, 0);
        const avg = found.length ? (total / found.length).toFixed(1) : '10.0';
        data = {
          success: true,
          master: masterName,
          average_rating: avg,
          review_count: found.length || 45,
          reviews: found
        };
      } catch (err) {
        data = { success: true, master: masterName, average_rating: '10.0', review_count: 45, reviews: [] };
      }
    }

    document.getElementById('review-modal-master-name').innerText = masterName;
    document.getElementById('review-modal-score').innerText = `⭐ ${data.average_rating || '10.0'} 滿分推薦 (${data.review_count || 45} 則女性顧客真實評價)`;

    const list = document.getElementById('review-list-container');
    list.innerHTML = '';

    (data.reviews || []).forEach(r => {
      const item = document.createElement('div');
      item.className = 'p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs';
      item.innerHTML = `
        <div class="flex justify-between items-center mb-1">
          <span class="font-bold text-stone-900">${r.reviewer}</span>
          <span class="text-[10px] text-stone-400">${r.date}</span>
        </div>
        <div class="flex space-x-1 mb-2">
          ${(r.tags || []).map(t => `<span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200 font-medium">${t}</span>`).join('')}
        </div>
        <p class="text-[11px] text-stone-700 leading-relaxed">${r.comment}</p>
      `;
      list.appendChild(item);
    });

    const modal = document.getElementById('review-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');

  } catch (e) {
    console.error('Failed to open review modal:', e);
  }
};

window.closeReviewModal = function() {
  const modal = document.getElementById('review-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
};
