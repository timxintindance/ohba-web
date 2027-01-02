# 專案進度與架構日誌 (PROGRESS.md)

本文件為專案的統一進度追蹤看板，所有 Agent（電腦端 Antigravity / 手機端 T3 Code）完成任何任務後，皆須在最上方新增進度紀錄。

---

## 🏗️ 專案現有架構與核心盤點

### 1. 專案核心定位
- **專案名稱**：OPA SPA | 女性專屬帥哥按摩舒壓 官方線上預約系統
- **根目錄路徑**：`c:\Users\timxi\.gemini\antigravity\scratch\opa+str\opa\Opa-line-ai-bot-web`
- **架構性質**：獨立純客人端導流預約網站（無師傅排班端、無主管審核端、無外部雲端資料庫）。
- **預約出單模式**：前端選擇師傅、方案、地點與 24H 48 格開放時段後，點選預約直接透過 LINE 官方 `oaMessage` 語法跳轉喚醒 LINE App，組裝 7 行標準格式文字傳送給真人客服確認（不需電話欄位）。

### 2. 核心檔案與目錄結構
```text
Opa-line-ai-bot-web/
├── AGENTS.md               # 跨環境 AI Agent 協作規範指南 (必讀)
├── PROGRESS.md             # 本檔案：專案架構盤點與接力進度日誌
├── app.py                  # 輕量 FastAPI 後端 (提供客人端頁面與靜態資源 API)
├── run_web.bat / run_web.ps1 # 本機一鍵啟動腳本 (預設 port: 8090)
├── requirements.txt        # Python 依賴套件清單 (fastapi, uvicorn 等)
├── templates/
│   └── index.html          # 客人端單頁核心 HTML (法式輕奢沙龍風、師傅形象牆、3 步驟預訂、LINE 喚醒)
├── static/
│   ├── css/style.css       # 高奢視覺樣式 (香檳金/玫瑰粉)
│   ├── js/customer.js      # 客人端互動邏輯 (時段計算、價格動態試算、oaMessage 組裝)
│   ├── studio/             # 雙北西門私密工作室 4 張實景環境照片 (studio_1 ~ studio_4)
│   └── masters/            # 42 位精選男師相簿 (雙北 / 台中 / 高雄 / 一日男友)
└── data/
    ├── services.json       # 芳療服務療程項目與價格
    ├── pricing.json        # 計價配置 (西門工作室清潔費 $400、加時費、深夜加成、LINE ID: @thestrspa_female)
    ├── masters_profile.json# 42 位師傅身材數據與照片路徑名冊
    ├── reviews.json        # 客戶真實好評資料
    └── bookings.json       # 送單備查紀錄
```

### 3. 業務邏輯重要設定
- **師傅卡片顯示規範**：僅保留「多圖輪播相簿 + 名字 + 身高/體重/年齡 + 滿版指定預約按鈕」，無自介、無稱號、無星星評分標籤。
- **工作室照片呈現**：首頁設有「雙北西門私密工作室環境」專區，並在預約地點「雙北西門工作室」選項旁設有「查看實景照片」按鈕，支援 Lightbox 大圖全螢幕輪播。
- **送單標準格式**（7 行，不含電話）：
  ```text
  師傅：{name}
  日期：{date}
  時間：{time}
  服務城市：{city}
  服務地點：{location}
  費用：NT$ {price}
  備註：{notes}
  ```

---

## 📝 工作進度日誌 (Changelog)

> **填寫規範**：請每次完成任務後，將最新的一筆日誌加在**本區塊的最上方**。

### [2027-01-02 17:30] - 官網下架雙北師傅 Venson (v=8.24)
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 依指示將雙北師傅 `Venson` 從女客官網完全下架（移除 `data/masters_profile.json`、`static/js/customer.js` 內嵌名冊、`data/reviews.json` 評價，以及 `static/masters/taipei/Venson.jpg`、`Venson.webp` 照片）。
  2. 更新 `index.html` 腳本快取版本號至 `customer.js?v=8.24`（目前全站共 42 位師傅：雙北 31 位、台中 7 位、高雄 4 位、一日男友 4 位）。
- **異動檔案**：`static/masters/taipei/Venson.jpg`（刪除）、`static/masters/taipei/Venson.webp`（刪除）、`data/masters_profile.json`、`static/js/customer.js`、`data/reviews.json`、`index.html`、`PROGRESS.md`

### [2027-01-01 18:12] - 官網下架雙北師傅 Charles (v=8.23)
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 依指示將雙北師傅 `Charles` 從女客官網完全下架（移除 `data/masters_profile.json`、`static/js/customer.js` 內嵌名冊、`data/reviews.json` 評價，以及 `static/masters/taipei/Charles.jpg`、`Charles.webp` 照片）。
  2. 更新 `index.html` 腳本快取版本號至 `customer.js?v=8.23`（目前全站共 43 位師傅：雙北 32 位、台中 7 位、高雄 4 位、一日男友 4 位）。
- **異動檔案**：`static/masters/taipei/Charles.jpg`（刪除）、`static/masters/taipei/Charles.webp`（刪除）、`data/masters_profile.json`、`static/js/customer.js`、`data/reviews.json`、`index.html`、`PROGRESS.md`

### [2026-12-30 17:56] - 雙北師傅 Sunny 新增首圖形象照並置於第一張（共 4 張） (v=8.22)
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 依指示為雙北師傅 `Sunny` 新增形象照 `static/masters/taipei/Sunny_4.jpg` / `Sunny_4.webp`，並設為首圖（`avatar` 與 `images[0]`），原 3 張相簿照片接續排列於後（共 4 張）。
  2. 同步更新 `data/masters_profile.json`、`static/js/customer.js`（`EMBEDDED_MASTERS`）與 `index.html` 快取版本號至 `customer.js?v=8.22`。
- **異動檔案**：`static/masters/taipei/Sunny_4.jpg`、`static/masters/taipei/Sunny_4.webp`、`data/masters_profile.json`、`static/js/customer.js`、`index.html`、`PROGRESS.md`

### [2026-12-30 17:48] - 新增雙北師傅 RL (185/87/35) (v=8.21)
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 依指示新增雙北師傅 `RL`（185cm / 87kg / 35歲，id: 50），轉換並上架形象照 `static/masters/taipei/RL.jpg` 與 `static/masters/taipei/RL.webp`。
  2. 依 A–Z 順序插入 `Rex` 與 `Ryan` 之間，同步更新 `data/masters_profile.json`、`static/js/customer.js`（`EMBEDDED_MASTERS`，全站共 44 位師傅：雙北 33 位、台中 7 位、高雄 4 位、一日男友 4 位）與 `data/reviews.json`。
  3. 更新 `index.html` 腳本快取版本號至 `customer.js?v=8.21`。
- **異動檔案**：`static/masters/taipei/RL.jpg`、`static/masters/taipei/RL.webp`、`data/masters_profile.json`、`static/js/customer.js`、`data/reviews.json`、`index.html`、`PROGRESS.md`

### [2026-12-30 17:30] - 新增雙北師傅 Ray (174/66/33) (v=8.20)
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 依指示新增雙北師傅 `Ray`（174cm / 66kg / 33歲，id: 49），轉換並上架形象照 `static/masters/taipei/Ray.jpg` 與 `static/masters/taipei/Ray.webp`。
  2. 依 A–Z 順序插入 `R` 與 `Rex` 之間，同步更新 `data/masters_profile.json`、`static/js/customer.js`（`EMBEDDED_MASTERS`，全站共 43 位師傅：雙北 32 位、台中 7 位、高雄 4 位、一日男友 4 位）與 `data/reviews.json`。
  3. 更新 `index.html` 腳本快取版本號至 `customer.js?v=8.20`。
- **異動檔案**：`static/masters/taipei/Ray.jpg`、`static/masters/taipei/Ray.webp`、`data/masters_profile.json`、`static/js/customer.js`、`data/reviews.json`、`index.html`、`PROGRESS.md`

### [2026-12-30 15:49] - 移除網站「雙北西門工作室」區段與相關選項 (v=8.19)
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 依業務調整（日後不再提供工作室服務），完整移除 `index.html` 的「雙北西門工作室環境」區段（`#studio-section`）、Hero 徽章「雙北西門工作室（查看實景環境）」連結，以及預約表單內的「雙北西門工作室（+$400）」地點選項。
  2. 同步移除跑馬燈公告、頁尾、`meta description`、`og:description` 與 JSON-LD 中的西門工作室字樣，僅保留雙北／台中／高雄外出到府旅館服務說明；並更新快取版本號至 `customer.js?v=8.19`。
  3. 同步更新 `static/js/customer.js`（移除工作室清潔費 $400 計算與 `雙北西門工作室` 預設地點邏輯、清理內嵌師傅自介文字）與 `data/pricing.json`（移除 `studio_vip_ximen`、`studio_notice`）。
- **異動檔案**：`index.html`、`static/js/customer.js`、`data/pricing.json`、`data/masters_profile.json`、`PROGRESS.md`

### [2026-12-24 13:37] - 更新網站 `meta description` 與 `og:description` 第一句說明文字
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 將 `index.html` 的 `<meta name="description">` 與 `<meta property="og:description">` 第一句「OHBA SPA 女性專屬帥哥按摩舒壓」改為「OHBA SPA 女性按摩｜帥哥按摩｜仕女按摩」，其餘句子保持原樣。
  2. 檢查確認無 `twitter:description` 標籤，並維持 `<title>`、`og:title`、JSON-LD、頁面文字、版面、功能與 `viewport` 完全不變。
- **異動檔案**：`index.html`、`PROGRESS.md`

### [2026-12-24 10:25] - 更新網站 `<title>` 與 `og:title` SEO 標題
- **操作者**：Antigravity (T3 Code)
- **本次改動內容**：
  1. 將 `index.html` 的 `<title>` 與 `<meta property="og:title">` 同步更新為 `OHBA SPA | 女性按摩｜帥哥按摩｜仕女按摩`。
  2. 檢查確認無 `twitter:title` 標籤，JSON-LD 僅含品牌名稱 `"name": "OHBA SPA"`（無舊標題），並維持 `meta description`、`og:description`、頁面文字、版面、功能與 `viewport` 完全不變。
- **異動檔案**：`index.html`、`PROGRESS.md`

### [2026-12-16 10:10] - 雙北師傅 Scott 新增 2 張相簿照片（共 3 張） (v=8.18)
- **操作者**：Antigravity (電腦端)
- **圖片權威來源**：`I:\我的雲端硬碟\師傅圖片名單 網站用已挑選\女客\歐爸-台北舒緩按摩師傅\Scott`
- **本次改動內容**：
  1. 同步雙北師傅 `Scott` 新增的 2 張照片（`Scott_2.jpg` / `Scott_2.webp` 身材照、`Scott_3.jpg` / `Scott_3.webp` 生活照），首圖維持官方形象照 `Scott.webp`，卡片右上角自動顯示多圖徽章 `3`，點擊進入燈箱即可左右滑動瀏覽 3 張完整相簿。
  2. 更新 `data/masters_profile.json`、`static/js/customer.js` (`EMBEDDED_MASTERS`) 與 `index.html` 快取版本號至 `customer.js?v=8.18`。

### [2026-12-10 12:38] - 官網下架雙北師傅 Chou (v=8.17)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依指示將雙北師傅 `Chou` 從女客官網完全下架（移除 `data/masters_profile.json`、`static/js/customer.js` 內嵌名冊、`data/reviews.json` 評價及 `static/masters/taipei/Chou.jpg`、`Chou.webp` 照片）。
  2. 更新快取版本號至 `customer.js?v=8.17`（目前全站共 42 位師傅：雙北 31 位、台中 7 位、高雄 4 位、一日男友 4 位）。

### [2026-12-10 12:28] - 移除燈箱底部「左右滑動切換其他照片」提示字樣 (v=8.16)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依指示移除全螢幕燈箱底部的 `左右滑動切換其他照片` 文字，僅保留簡潔圓點指示器，並更新快取版本至 `customer.js?v=8.16`。

### [2026-12-10 12:25] - 師傅卡片首圖改為完整原比例呈現（不裁切左右邊框） (v=8.15)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 移除師傅卡片首圖原本直式 `aspect-[4/5]` + `object-cover` 裁切設定，改為依形象圖原生 `10:9` 比例 `w-full h-auto object-contain` 完整呈現整張首圖（金色邊框、左上品牌 Logo、師傅全名、基本資料與人物照片皆 100% 完整不裁切）。
  2. 將原本遮住首圖左上角品牌 Logo 的「地區標籤」移至卡片下方師傅名稱右側對齊，並更新快取版本至 `customer.js?v=8.15`。

### [2026-12-10 12:18] - 同步精選相簿多圖與「首圖形象照＋點擊燈箱左右滑動瀏覽」體驗升級 (v=8.14)
- **操作者**：Antigravity (電腦端)
- **圖片權威來源**：`I:\我的雲端硬碟\師傅圖片名單 網站用已挑選\女客`
- **本次改動內容**：
  1. 依精選女客資料夾完整同步 9 位多圖師傅相簿（`ICE` 2 張、`Sunny` 3 張、`Wayne` 3 張、`Tyler` 3 張、`J` 3 張、`Allen` 2 張、`Jay` 2 張、`S` 2 張、`Vito` 3 張），轉檔 `.jpg` / `.webp` 並更新 `data/masters_profile.json` 與 `static/js/customer.js` (`EMBEDDED_MASTERS`)；同時將跨區重複同張形象照的 `Calvin`、`Circle`、`Frank` 去重為單張。
  2. 師傅形象牆卡片統一僅呈現首圖形象照（右上角顯示多圖張數徽章 `<i class="far fa-images"></i> N`），點擊首圖開啟全螢幕燈箱（`#lightbox-track`）即可透過手指左右滑動、滑鼠拖曳、左右箭頭按鈕或鍵盤方向鍵瀏覽其他照片。
  3. 新增 `#lightbox-track img` `object-fit: contain` 樣式覆寫並更新快取版本至 `style.css?v=5.1`、`customer.js?v=8.14`。

### [2026-12-09 23:16] - 師傅列表改為「地區優先、同區依受歡迎程度排序」 (v=8.13)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依女客受歡迎程度排行（`ICE` 12、`Sunny` 10、`Calvin` 8、`Wayne` 6、`RJ` 4、`Tyler` 3.5、`Vito` 3、`Alan/J/QQ/TP` 各 2），將 `data/masters_profile.json` 與 `static/js/customer.js` 改為「地區優先（雙北 → 台中 → 高雄 → 一日男友）→ 同區人氣分數由高至低 → 同分依字母 A–Z」排序。
  2. 更新快取版本號至 `customer.js?v=8.13`。

### [2026-12-09 23:11] - 雙北名冊新增師傅 Kenneth (v=8.12)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 新增雙北師傅 `Kenneth` (`173cm / 60kg / 24歲`)，同步轉檔 `static/masters/taipei/Kenneth.jpg` 與 `Kenneth.webp`。
  2. 依「地區優先、同區字母 A–Z」排序更新 `data/masters_profile.json`、`static/js/customer.js` (`EMBEDDED_MASTERS` 共 43 筆)、`data/reviews.json` 與 `index.html` (`customer.js?v=8.12`)；目前雙北 32 位、台中 7 位、高雄 4 位、一日男友 4 位。

### [2026-12-09 23:05] - 更新雙北師傅 Kevin 形象照 (v=8.11)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依新提供圖片替換 `static/masters/taipei/Kevin.jpg` 並重新編碼 `Kevin.webp`（加上 `?v=2` 破除瀏覽器圖片快取，身材數據維持 175cm / 66kg / 23歲）。
  2. 同步更新 `data/masters_profile.json`、`static/js/customer.js` (`EMBEDDED_MASTERS`) 與 `index.html` (`customer.js?v=8.11`)。

### [2026-12-09 22:42] - 官網下架高雄師傅 TOP (v=8.10)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依指示將高雄師傅 `TOP` 從官網完全下架（移除 `masters_profile.json`、`customer.js` 內嵌名冊、`reviews.json` 評論及 `kaohsiung/TOP.*` 圖片）。
  2. 更新快取版本號至 `customer.js?v=8.10`（目前雙北 31 位、台中 7 位、高雄 4 位：`Frank, MAX, QQ, TP`、一日男友 4 位）。

### [2026-12-09 21:56] - 更新高雄師傅 TOP 形象照 (v=8.9)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依新提供圖片替換 `static/masters/kaohsiung/TOP.jpg` 並重新編碼 `TOP.webp`（加上 `?v=2` 破除瀏覽器圖片快取）。
  2. 同步更新 `data/masters_profile.json`、`static/js/customer.js` (`EMBEDDED_MASTERS`) 與 `index.html` (`customer.js?v=8.9`)。

### [2026-12-09 20:47] - 師傅列表與下拉選單改為「地區優先、同區字母 A-Z」排序 (v=8.8)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 將 `data/masters_profile.json` 與 `static/js/customer.js` (`EMBEDDED_MASTERS`) 全面改為依地區優先（`雙北` → `台中` → `高雄` → `一日男友`），同地區內依英文字母 A–Z（不分大小寫）排序。
  2. 在 `static/js/customer.js` 加入動態排序機制（`sortMastersByRegionAndName`），確保「全部師傅」、各分區頁籤與預約下拉選單皆嚴格維持字母排序，並更新快取版本至 `customer.js?v=8.8`。

### [2026-12-09 20:42] - 雙北名冊新增三位師傅 Chou、Terry、Tree (v=8.7)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依雲端 `I:\我的雲端硬碟\客戶端\女客\歐爸-台北舒緩按摩師傅` 新增三位雙北師傅：`Chou` (183/70/21)、`Terry` (183/77/30)、`Tree` (175/70/30)，同步轉檔 `.jpg` / `.webp` 圖片至 `static/masters/taipei/`。
  2. 同步更新 `data/masters_profile.json`、`static/js/customer.js` (`EMBEDDED_MASTERS` 共 43 筆)、`data/reviews.json` 與 `index.html` (`customer.js?v=8.7`)；目前雙北 31 位、台中 7 位、高雄 5 位、一日男友 4 位。

### [2026-12-04 09:59] - 官網下架師傅 Finn (v=8.6)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依指示將 `Finn` 從雙北與一日男友名冊完全下架（移除 `masters_profile.json`、`customer.js` 內嵌名冊、`reviews.json` 評論及 `taipei/Finn.*`、`date_club/Finn.*` 圖片）。
  2. 更新快取版本號至 `customer.js?v=8.6`（目前雙北 28 位、台中 7 位、高雄 5 位、一日男友 4 位）。

### [2026-12-04 09:56] - 100% 嚴格對齊雲端硬碟女客師傅名冊與分區照片 (v=8.5)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **嚴格同步雲端名冊**：依 `I:\我的雲端硬碟\客戶端\女客` 最新資料夾結構 100% 對齊，移除雲端已下架師傅 `P`（台北）、`LG`（台中）及殘留評論與圖片檔。
  2. **精準校正分區與一日男友資格**：
     - **雙北 (29 位)**：補回 `Finn` 雙北分區與照片；移除 `Vito` 雙北分區（僅保留一日男友）；清理 `S_2`、`Jay 2` 非雲端舊圖。
     - **台中 (7 位)**：`Alan, Frank, HANK, Nat, RJ, SS, SUN`。
     - **高雄 (5 位)**：`Frank, MAX, QQ, TOP, TP`（同步移除舊有一日男友標籤與分區）。
     - **一日男友 (5 位)**：`Calvin, Circle, Finn, Tyler, Vito`（移除 `Wayne` 一日男友分區並更新 `Vito` 最新照片）。
  3. **前端快取更新**：同步更新 `data/masters_profile.json`、`static/js/customer.js` (`EMBEDDED_MASTERS` 共 41 筆) 與 `index.html` (`customer.js?v=8.5`)。

### [2026-12-04 09:30] - 同步雲端女客師傅名冊 & 官網頂部導覽列新增「LINE 諮詢」按鈕
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **下架移除**：依雲端「客戶端／後台端」最新名冊，將雙北 **RY** 完整下架（自 `data/masters_profile.json`、`static/js/customer.js` 內嵌名冊、`data/reviews.json` 與 `static/masters/taipei/` 移除）。
  2. **分類調整**：**Finn** 依雲端名冊調整為「一日男友」專屬（移除雙北舒緩按摩分類及 `static/masters/taipei/Finn.*`）。
  3. **師傅正名**：高雄駐點原 **ZEUS** 對齊雲端最新檔名 `TOP_179_78_32.jpg` 正名為 **TOP**（相簿圖檔同步改名為 `TOP.webp` / `TOP.jpg`）。
  4. **跨區保留確認**：經使用者確認，後台仍保留的台中 **LG** 與台中/高雄 **Frank** 維持現有上架狀態。
  5. **右上角新增 LINE 諮詢按鈕**：於頂部導覽列「線上預約」左側新增翠綠色「LINE 諮詢」按鈕（直連 `https://line.me/R/ti/p/@973sfpws`）。
  6. **相簿同步與快取更新**：同步更新 `Circle`、`Wayne` 最新一日男友雲端照片並清理 `S` 重複輪播圖項；`index.html` 腳本版本號升級為 `v=8.4` 並推送至 GitHub Pages。

### [2026-11-24 22:15] - SEO 優化全面落地：robots.txt、sitemap.xml、Canonical、Open Graph、Favicon 與 JSON-LD 結構化資料
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **robots.txt 修正**：將 Sitemap 路徑修正為 `https://www.ohbaspa.com.tw/sitemap.xml`，移除舊子網域指向。
  2. **sitemap.xml 更新**：更新站點唯一主網址為 `https://www.ohbaspa.com.tw/`，lastmod 標記為今日 `2026-11-24`。
  3. **Head SEO 標籤補齊**：
     - 加入繁體中文 Meta Description（精簡精準 77 字，涵蓋「女性專屬」「帥哥按摩」「西門」「雙北、台中、高雄到府」「LINE 預約」）。
     - 加入標準 `<link rel="canonical" href="https://www.ohbaspa.com.tw/">`。
     - 加入完整 Open Graph 社交分享標籤（`og:title`、`og:description`、`og:url`、`og:type=website`、`og:image` 指向現有工作室實景照、`og:locale=zh_TW`）。
     - 補齊根目錄 `/favicon.ico`（自官方高畫質品牌 Logo 轉換 multi-size 16/32/48/64 ico）、`apple-touch-icon.png` 與 `<link rel="icon">`，解決 404 問題。
  4. **HealthAndBeautyBusiness JSON-LD 結構化資料**：加入符合 Schema.org 規範之結構化數據（商家名稱、網址、說明、服務區域、西門捷運站地址、營業時間 09:00–02:00、LINE 預約聯繫窗口、工作室實景圖），經 Schema.org Validator 檢驗 0 錯誤通過。
  5. **外觀零變動嚴格把關**：所有修改皆位於 `<head>`、`robots.txt`、`sitemap.xml` 與根目錄圖示，頁面視覺、排版與使用者操作體驗完全不變。

### [2026-11-20 11:11] - 效能與細節優化：全面 WebP 化瘦身 78.8%、統一營業時間 09:00 - 02:00、外出地址必填驗證
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **圖片全面 WebP 化（秒開加速）**：將師傅照片、工作室照片、顧客評價截圖共 69 張圖片全面轉為現代 WebP 高壓縮格式，總體積由 31.19MB 驟降至 6.62MB（大幅瘦身 78.8%，體積小 5 倍），顯著提升行動端載入速度。
  2. **營業時間標示統一**：將時段選擇器頂部標示與頁尾一致統一為「營業時間 09:00 - 02:00」，消弭前後不一致。
  3. **外出地址欄必填驗證**：在第 2 步點選「下一步」時加入防呆檢查——若選取外出服務且地址未填寫，跳出提示並聚焦紅框提醒，避免客服無法獲知服務地址。
  4. **訂單格式維持 7 行標準**：依指示維持現行 7 行標準送單格式，不更動 LINE Bot 解析結構。
  5. **版本號升級與發布**：腳本版本更新為 `v=8.3`，同步部署推送至 GitHub Pages。

### [2026-11-20 10:51] - 顧客真實回饋同步：「她們的真實感受」12 張 LINE 好評截圖展示專區
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **同步原站好評截圖**：自 `ohbaspa.com.tw` 下載 12 張原始高清 LINE 客戶真實好評對話截圖，存放至 `static/reviews/`。
  2. **在師傅牆與工作室環境之間建立展示專區**：新增 Section 1.3「她們的真實感受」，包含 12 張排版整齊的對話卡片與好評小標。
  3. **支援高清 Lightbox 燈箱預覽**：點擊任一張截圖皆可全螢幕高清放大瀏覽、切換上一張/下一張。
  4. **版本號升級與發布**：腳本版本更新為 `v=8.2`，同步部署推送至 GitHub Pages。

### [2026-11-18 14:56] - 師傅篩選按鈕文案優化：「💖 一日男友」改為「💖 一日男友推薦名單」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **優化地區切換 Tab 文案**：將首頁 Master Gallery 地區篩選列中的「💖 一日男友」按鈕文案改為「💖 一日男友推薦名單」，更加直觀清楚。
  2. **版本號升級與發布**：腳本版本更新為 `v=8.1`，已同步推送至 GitHub Pages。

### [2026-11-18 14:50] - 規格徽章文案修正：服務範圍去除「一日男友」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **修正服務範圍標籤**：首頁 Hero 規格標籤「服務範圍：雙北 · 台中 · 高雄 · 一日男友」去除「 · 一日男友」，正名為「服務範圍：雙北 · 台中 · 高雄」，避免將服務項目與地理區域混淆。
  2. **版本號升級與發布**：腳本版本更新為 `v=8.0`，已同步推送至 GitHub Pages。

### [2026-11-18 11:21] - 方案特惠標示精確化：一日男友 8h 與 12h 保留原價劃線對比
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **保留 8h / 12h 原價劃線**：依客戶明確指示，一日男友 8 小時約會方案（~~NT$ 9,000~~ NT$ 8,000，活動現折 $1,000）與 12 小時全日方案（~~NT$ 13,500~~ NT$ 11,500，活動現折 $2,000）重新保留原價劃線對比，突顯活動折扣力度。
  2. **其餘一般方案維持直標新價**：經典課程 ($2,400)、高級課程 ($3,600)、一日男友 2h ($3,200)、4h ($4,500) 依然維持直接標示新價格，不放原價劃線。
  3. **版本號升級與發布**：腳本版本更新為 `v=7.9`，已同步推送至 GitHub Pages。

### [2026-11-18 11:19] - 方案價格顯示簡化：直接標示新價格，移除劃掉的原價
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **移除劃線原價**：依客戶指示，各方案卡片右側全面移除劃掉的原價標籤（如 `NT$ 2,800`、`NT$ 4,200` 等），直接純粹顯示實際新價格（`NT$ 2,400`、`NT$ 3,600`、`NT$ 3,200`、`NT$ 4,500`、`NT$ 8,000`、`NT$ 11,500`）。
  2. **同步動態渲染邏輯**：同步修改 `customer.js` 中的方案卡片生成邏輯，確保不再輸出 `price_original` 劃線標籤。
  3. **版本號升級與發布**：腳本版本更新為 `v=7.8`，已同步推送至 GitHub Pages。

### [2026-11-18 11:15] - 正名調整：將「指定芳療師」全面改為「指定師傅」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **預約欄位正名**：將第一步預約下拉選單標籤由「指定芳療師 MASTER」正名為「指定師傅 MASTER」。
  2. **預設選項對齊**：下拉選單預設選項文字改為「請選擇指定師傅」。
  3. **版本號升級與發布**：腳本版本更新為 `v=7.7`，已推送至 GitHub Pages (`dbde613`)。

### [2026-11-18 11:13] - 預約地點預設調整：預設為「外出服務 (車馬費另計)」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **預設改為外出服務**：將地點選擇的第一選項及預設選中項改為「外出服務 (住家 / 飯店)」，清潔費預設為 `$0`（車馬費另計）。
  2. **解決方案金額誤解**：避免一日男友或其他方案在點進去時，因預設被加上西門工作室清潔費 $400 而顯示為原價（例如 $3,200 + $400 = $3,600）。現在點進去一律精準顯示方案折扣價格（如 $3,200）。
  3. **地址輸入框預設展開**：外出地址填寫框於第二步直接自然展示，供客人填寫住家或飯店房號。
  4. **版本號升級與發布**：腳本版本更新為 `v=7.6`，已推送至 GitHub Pages (`21c3d4e`)。

### [2026-11-18 11:06] - 時段樣式優化：對齊參考圖改為純時間膠囊（移除「可預約」標籤）
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **移除「可預約」標籤**：依據使用者提供的參考畫面，時段按鈕去除「可預約 / 已選中」下方文字，純粹保留時間字樣（如 `00:00`、`00:30`）。
  2. **版面排版對齊 3 欄式設計**：將時段網格全面設定為 3 欄（`grid-cols-3`）的整齊膠囊按鈕，點選時切換為質感深色/琥珀金高亮選中狀態。
  3. **版本號升級與發布**：腳本版本更新為 `v=7.5`，已推送至 GitHub Pages (`19693a4`)。

### [2026-11-18 11:04] - 方案標示微調與時段配置維持：一日男友 8h/12h 保留折價標示，預約時段維持 24H 全開
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **一日男友特價標籤保留**：依指示在「一日男友：8 小時約會方案」保留 `活動現折 $1,000`、在「一日男友：12 小時全日方案」保留 `活動現折 $2,000` 特價徽章，其餘方案維持乾淨無多餘標籤。
  2. **預約時段與深夜加成維持**：依指示不限制預約時段，維持全天候 24H 48 格開放預約自由選，深夜加成維持 23:00 至 06:00。
  3. **頁尾營業時間呈現**：頁尾維持乾淨清楚的 `營業時間 09:00 - 02:00 預約制`。
  4. **版本號升級與發布**：腳本版本更新為 `v=7.4`，已推送至 GitHub Pages (`e050565`)。

### [2026-11-18 11:02] - 營業時間調整：全面更新為 09:00 - 02:00 (含預約時段開放與頁尾宣告)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **頁尾營業時間**：將頁尾宣告由原本的 `營業時間 24H 預約制` 更新為 `營業時間 09:00 - 02:00 預約制`。
  2. **預約時段調整**：前端時段選擇產生邏輯更新為 `09:00` 至次日凌晨 `02:00`（包含 09:00~23:30 及次日 00:00~02:00 共 35 格），並依序正確排列展示。
  3. **深夜加成與後端配置**：同步調整 `calculatePrice` 與 `pricing.json` / `app.py` 中的深夜時段為 23:00 至 02:00。
  4. **版本號升級與發布**：腳本版本升級至 `v=7.2`，已成功推送至 GitHub Pages (`c5bb60f`)，線上網站 `https://ohba.ohbaspa.com.tw/` 同步生效。

### [2026-11-17 16:22] - 介面簡化：移除服務卡片內的各項宣傳標籤徽章
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **移除方案標籤徽章**：依使用者指示，將圈選的所有標籤（如「經典推薦」、「👍 招牌人氣推薦」、「💖 初次體驗」、「💖 熱門基本款」等）全數刪除，使服務卡片排版更為乾淨純粹。
  2. **靜態與動態同步清理**：同步清理 HTML 預渲染區塊與 `customer.js` 的 `renderServices` 邏輯，並將版本號更新至 `v=7.1` 強制清除快取。
  3. **推送發布**：已推送至 GitHub Pages 倉庫 (`d31ba38`)，線上站點已生效。

### [2026-11-17 16:20] - 根本原因修復：解決 customer.js 語法錯誤並升級快取版本至 v=7.0
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **排查出根本原因**：透過無頭 Edge 模擬日誌抓出 `customer.js` 第 2086 行存在 `Uncaught SyntaxError: Unexpected token 'catch'`（`loadSlotsForDate` 缺少對應的 `try` 區塊），導致整份腳本中斷編譯，進而造成 `loadMasters()` 與整個頁面 JS 渲染完全停擺。
  2. **修復語法錯誤**：補齊 `try { ... } catch (e) { ... }` 完整閉合結構，確保所有 JS 函式正常執行。
  3. **師傅照片路徑標準化**：將師傅照片路徑去除開頭絕對斜線，統一為安全的相對路徑 `static/masters/...`，並設定預設 fallback 照片。
  4. **強制清除瀏覽器快取**：將 `index.html` 的腳本引入升級為 `customer.js?v=7.0`，使手機端 Safari 與 Chrome 能立刻抓取最新修正版。
  5. **推送發布**：已成功推送到 GitHub Pages (`7713c2d`)。

### [2026-11-17 16:15] - 地區篩選標籤文字修飾：移除標籤上的人數標註
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **移除標籤人數括號**：依據使用者指示，將地區篩選按鈕上的「(44位)」、「(33位)」等數字移除，保留乾淨簡潔的名稱（「全部師傅」、「台北舒緩按摩」、「台中舒緩按摩」、「高雄舒緩按摩」、「💖 一日男友」）。
  2. **同步部署至 GitHub Pages**：修改已同步覆蓋至 `Opa-github-pages/index.html` 並成功 push 至 GitHub 倉庫 (`b86178e`)，線上網站 `https://ohba.ohbaspa.com.tw/` 同步更新。

### [2026-11-17 16:13] - 徹底根絕載入延遲：44 位師傅與 6 項服務直入客戶端內嵌與 HTML 預渲染
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. **師傅名冊 100% 秒開**：將 44 位精選男師資料直接內嵌於 [`static/js/customer.js`](./static/js/customer.js) 的 `EMBEDDED_MASTERS`，初始化時以 0 延遲同步渲染師傅形象牆與指定預約下拉選單，徹底根絕網路等待導致空白的問題。
  2. **服務項目永久可見**：在 [`templates/index.html`](./templates/index.html) 的 `#services-grid` 內直接預先渲染 2 項舒緩按摩與 4 項一日男友方案，即使未連網亦完整展示。
  3. **形象牆標籤對齊名冊**：標籤顯示為「全部 (44位)」、「台北舒緩按摩 (33位)」、「台中舒緩按摩 (8位)」、「高雄舒緩按摩 (5位)」、「💖 一日男友 (6位)」，並支援複合分類過濾。
  4. 升級腳本版本至 `v=6.0`，已推送到 GitHub 遠端 [`timxintindance/ohba-web`](https://github.com/timxintindance/ohba-web)。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`static/js/customer.js`](./static/js/customer.js)
  - 更新：[`Opa-github-pages/index.html`](../Opa-github-pages/index.html)
  - 更新：[`Opa-github-pages/static/js/customer.js`](../Opa-github-pages/static/js/customer.js)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 請使用者重新整理瀏覽器驗證 44 位師傅與服務項目秒開效果。

### [2026-11-17 16:00] - 品牌名稱校正：全面由 OPA 更正為 OHBA SPA
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依使用者指示，將全站品牌名稱全面正名為 **`OHBA SPA`**（歐爸）：
     - 網頁標題 Title、頂部奢雅導覽列 LOGO H1 與頁尾版權宣告均更新為 **`OHBA SPA`**。
     - 系統預設計價配置 [`data/pricing.json`](./data/pricing.json) 與後端 API 配置 [`app.py`](./app.py) 品牌名稱正名。
  2. 已同步推送更新至 GitHub 儲存庫 [`timxintindance/ohba-web`](https://github.com/timxintindance/ohba-web)，GitHub Pages 自動重新建置生效。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`data/pricing.json`](./data/pricing.json)
  - 更新：[`app.py`](./app.py)
  - 更新：[`Opa-github-pages/index.html`](../Opa-github-pages/index.html)
  - 更新：[`Opa-github-pages/data/pricing.json`](../Opa-github-pages/data/pricing.json)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 協助使用者確認瀏覽器端快取清除與正式網站造訪體驗。

### [2026-11-17 15:48] - 正式網站上線：完成 GitHub Pages 靜態架構建立與部署 (ohba.ohbaspa.com.tw)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 成功建立與男客站 `str-web`（`Str-github-pages`）完全對稱的靜態專案目錄 [`Opa-github-pages`](../Opa-github-pages)。
  2. 強化 [`static/js/customer.js`](./static/js/customer.js)：新增本機 API 與線上靜態 JSON 檔案自動無縫切換機制（`pricing.json`、`services.json`、`masters_profile.json`、48 格全時段自動產生與 `reviews.json`）。
  3. 配置 `CNAME` 為 `ohba.ohbaspa.com.tw`、SEO `robots.txt` 與 `sitemap.xml`。
  4. 成功將 70 個完整網站檔案推送到 GitHub 倉庫 [`timxintindance/ohba-web`](https://github.com/timxintindance/ohba-web) 的 `main` 分支。
  5. 透過 GitHub Pages API 正式啟動託管服務，綁定自訂子網域 `ohba.ohbaspa.com.tw`。
- **異動檔案**：
  - 新增：[`CNAME`](../Opa-github-pages/CNAME) (`ohba.ohbaspa.com.tw`)
  - 新增：[`robots.txt`](../Opa-github-pages/robots.txt)、[`sitemap.xml`](../Opa-github-pages/sitemap.xml)
  - 更新：[`static/js/customer.js`](./static/js/customer.js) (靜態/API 雙模自適應)
  - 更新：[`templates/index.html`](./templates/index.html) (相對路徑化，升級 v=5.0)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 引導使用者於 Wix DNS 管理後台新增 CNAME 紀錄指向 `timxintindance.github.io`。

### [2026-11-17 15:35] - 同步 Google 雲端硬碟師傅名冊 (I:\我的雲端硬碟\客戶端\女客)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 完整比對 `I:\我的雲端硬碟\客戶端\女客` 下 4 個分類資料夾（一日男友 6 人、台中 8 人、台北 33 人、高雄 5 人）：
     - **新增師傅**：新增台北師傅 **Allen**（174cm / 70kg / 30歲），照片已同步拷貝至 `static/masters/taipei/Allen.jpg`。
     - **數據更正**：更新一日男友/台北 **Wayne** 身高為 177cm（原 180cm，對齊雲端 `Wayne_177_68_21.jpg`）。
     - **相簿補齊**：為 **Circle** 補上台北工作室相簿照片 `static/masters/taipei/Circle.jpg`（支援多圖輪播）。
  2. 師傅資料庫由原本 43 位擴充至 **44 位**（台北 33 位、台中 8 位、高雄 5 位、一日男友 6 位跨區），與 Google Drive 女客名單 100% 精準對齊無遺漏。
  3. 前端 JS 版本更新為 `v=4.7`，最新 API 與頁面已即時生效。
  4. 最新公網測試網址：`https://orange-shine-appointed-expanded.trycloudflare.com`。
- **異動檔案**：
  - 新增：[`static/masters/taipei/Allen.jpg`](./static/masters/taipei/Allen.jpg)
  - 新增：[`static/masters/taipei/Circle.jpg`](./static/masters/taipei/Circle.jpg)
  - 更新：[`data/masters_profile.json`](./data/masters_profile.json)
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
  - 更新：[`tunnel_url.txt`](./tunnel_url.txt)
- **下一步待辦 / 待討論事項**：
  - 請使用者確認 Allen 新上架卡片與師傅名冊。

### [2026-11-17 15:23] - 文案調整：刪除「卸下防備，給自己一場奢寵之約」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依使用者需求，刪除首頁 Hero 特色區塊的大標題 `<h2>卸下防備，給自己一場奢寵之約</h2>`。
  2. 頁面視覺由英文字徽標直接銜接簡潔的師傅專業手法介紹與地點規格徽章，版面更為俐落清爽。
  3. 實測驗證：首頁 HTML 已無該標題文字，載入正常。
  4. 最新公網測試網址：`https://agreements-topic-enters-letting.trycloudflare.com`。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
  - 更新：[`tunnel_url.txt`](./tunnel_url.txt)
- **下一步待辦 / 待討論事項**：
  - 請使用者確認首頁視覺排版。

### [2026-11-17 15:20] - 文案調整：全面移除「法式輕奢沙龍」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依使用者需求，全面去除「法式輕奢沙龍」相關文字：
     - 頂部導覽列標題下方副標：改為純粹簡潔的「女性專屬帥哥按摩舒壓」。
     - Hero 英文標籤：由 `FRENCH LUXURY SALON · PRIVATE & RELAX` 改為 `EXCLUSIVE FOR WOMEN · PRIVATE & RELAX`。
     - 系統預設配置：[`data/pricing.json`](./data/pricing.json) 與 [`app.py`](./app.py) 中的 `brand_subtitle` 更新為「女性客群專屬 · 精選帥哥芳療舒壓」。
     - 首頁 JS 引入版本升級為 `v=4.6` 防止快取。
  2. 驗證首頁與 API 回傳內容均已乾淨去除「法式輕奢沙龍」與「FRENCH LUXURY」。
  3. 最新公網測試網址：`https://unsigned-presence-advocate-feel.trycloudflare.com`。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`data/pricing.json`](./data/pricing.json)
  - 更新：[`app.py`](./app.py)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
  - 更新：[`tunnel_url.txt`](./tunnel_url.txt)
- **下一步待辦 / 待討論事項**：
  - 請使用者確認頂部與 Hero 區塊精簡後的視覺效果。

### [2026-11-17 15:10] - 文案調整：全面移除「私密工作室」，統一改為「工作室」
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 依使用者需求，全面去除「私密」贅字，改為乾淨俐落的「工作室」：
     - 跑馬燈：「西門工作室（清潔費 $400，無乾濕分離）」
     - Hero 規格標籤：「雙北西門工作室（查看實景環境）」
     - 實景展示區標題：「雙北西門工作室環境」與「獨立包廂」
     - 預約地點選項：「雙北西門工作室」
     - 底部宣告：「雙北西門工作室」
     - LINE 送單預約文字：「服務地點：雙北西門工作室」
  2. 同步更新檔案：[`templates/index.html`](./templates/index.html)、[`static/js/customer.js`](./static/js/customer.js)（版本升級為 `v=4.5`）、[`data/pricing.json`](./data/pricing.json)。
  3. 驗證首頁與 LINE 送單格式均無殘留「私密工作室」字眼。
  4. 最新公網測試網址：`https://raises-heater-decision-changes.trycloudflare.com`。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`static/js/customer.js`](./static/js/customer.js)
  - 更新：[`data/pricing.json`](./data/pricing.json)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
  - 更新：[`tunnel_url.txt`](./tunnel_url.txt)
- **下一步待辦 / 待討論事項**：
  - 請使用者確認新版文案與預約出單文字呈現。

### [2026-11-17 15:05] - 更新官方 LINE 帳號 ID 為 @973sfpws
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 更新官方 LINE ID：原 `@thestrspa_female` 全面切換為正確官方帳號 **`@973sfpws`**。
  2. 同步更新檔案：[`data/pricing.json`](./data/pricing.json)、[`app.py`](./app.py)、[`static/js/customer.js`](./static/js/customer.js) 及首頁 JS 版本號（`v=4.4` 防快取）。
  3. 驗證連線：`https://line.me/R/oaMessage/@973sfpws/?...` 可順暢喚醒 LINE App 並自動帶入 7 行預約單。
  4. 最新公網測試網址：`https://hardwood-appendix-sponsors-boys.trycloudflare.com`。
- **異動檔案**：
  - 更新：[`data/pricing.json`](./data/pricing.json)
  - 更新：[`app.py`](./app.py)
  - 更新：[`static/js/customer.js`](./static/js/customer.js)
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
  - 更新：[`tunnel_url.txt`](./tunnel_url.txt)
- **下一步待辦 / 待討論事項**：
  - 請使用者以手機點擊「送出預約、待專人確認」按鈕測試 LINE 跳轉。

### [2026-11-17 14:15] - 排除載入失敗問題並重啟 TryCloudflare 持續通道
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 根因診斷：先前對話輪次切換時穿透隧道中斷，導致外部連線回報 530 / 連線逾時無法完整載入。
  2. 建立常駐背景穿透任務 (`task-448`)，穩定穿透本機 8090 FastAPI 服務。
  3. 實測驗證：首頁 HTML (39KB)、43 位師傅 API、服務方案、CSS/JS 與工作室實景圖片均順暢秒開 (HTTP 200)。
  4. 工作室環境已確認位於「師傅形象牆」下方、「線上預約系統」上方。
  5. 最新公網測試網址：`https://habits-friendly-organizer-redeem.trycloudflare.com`。
- **異動檔案**：
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
  - 更新：[`tunnel_url.txt`](./tunnel_url.txt)
- **下一步待辦 / 待討論事項**：
  - 請使用者以手機或瀏覽器開啟新網址測試工作室排版位置與預約出單流程。

### [2026-11-17 14:10] - 將工作室實景環境由頂端移至形象牆下方 (對齊 STR)
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 將「雙北西門私密工作室環境」（4 張實景照片與燈箱預覽）自頂端 Hero 下方移除，改移至「師傅形象牆 (Master Gallery)」與「線上預約系統 (Booking Section)」之間。
  2. 頁面瀏覽順序優化：客人進站先看高顏值男師陣容 -> 接續查看西門工作室隱私實景環境 -> 進行線上預約，體驗更加自然。
  3. 重新啟動 TryCloudflare 外部穿透隧道提供即時線上測試。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 請使用者確認移動後的工作室區塊排版位置。

### [2026-11-17 14:05] - 啟用 TryCloudflare 公網安全穿透測試
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 調用本機 Cloudflared 服務建立 Quick Tunnel，穿透本地 8090 連接埠。
  2. 產出外部公網測試網址，支援手機端與外部網路隨點即測（已驗證 43 位師傅、服務清單、時段連線與 Lightbox 燈箱均正常連線）。
- **異動檔案**：
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 待使用者線上確認排版效果，測試完畢可隨時關閉隧道或轉移部署。

### [2026-11-17 14:00] - 預約排程區塊排版對齊 STR（維持香檳金配色）
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 對照 `https://str.ohbaspa.com.tw/#booking-section` 調整 3-STEP 預約卡片排版架構：
     - **第一步**：保留「指定師傅下拉」+「服務方案卡片」+「加時加成 ADD-ON」，將服務地點獨立移至第二步，點擊按鈕為「下一步 · 選擇時間與地點」。
     - **第二步**：頂部整合「選擇時間」標題與時長金額徽章；日期橫向捲軸整合年月與「每日全時段開放預約」；時段網格寬版大按鈕化 (2~3列) 支援自動選中熱門檔期；整合「雙北西門工作室/外出服務」地點單選與外出詳細地址輸入框；備註與即時摘要小卡。
     - **第三步**：頂部設置綠色 LINE 送出大按鈕 (`送出預約、待專人確認`)；下方設置「若沒有跳轉請直接複製以下」代碼卡片、一鍵複製綠色按鈕與複製成功 Toast 提示；返回修改資料按鈕與摘要小卡。
  2. 保持 OPA 高奢法式沙龍香檳金與玫瑰暖色系不變。
  3. 同步重構 `customer.js` 的地點聯動、時段自動選中與複製 Toast 提示。
- **異動檔案**：
  - 更新：[`templates/index.html`](./templates/index.html)
  - 更新：[`static/js/customer.js`](./static/js/customer.js)
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 待使用者確認新排版視覺與操作流暢度。

### [2026-11-17 13:50] - 本地測試站運行與功能點選驗證完成
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 啟動本機 Uvicorn 服務驗證客人端預約介面、43 位師傅相簿切換、工作室實景圖與 24H 48 個開放時段。
  2. 使用者實際點選測試完成，測試伺服器已正常關閉，本機無殘留臨時檔案。
- **異動檔案**：
  - 更新：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 依使用者後續指令進行：推送到 GitHub 倉庫、轉為純靜態 GitHub Pages 部署，或進行版面細節微調。

### [2026-11-13 10:35] - 初始化跨環境 Agent 協作機制
- **操作者**：Antigravity (電腦端)
- **本次改動內容**：
  1. 建立 `AGENTS.md`：明訂跨環境（Antigravity 與 T3 Code）開工前檢查、收工後記錄及防呆安全邊界守則。
  2. 建立 `PROGRESS.md`：盤點目前專案 43 位師傅名冊、純客人端架構、LINE oaMessage 導流出單規範與核心檔案。
- **異動檔案**：
  - 新增：[`AGENTS.md`](./AGENTS.md)
  - 新增：[`PROGRESS.md`](./PROGRESS.md)
- **下一步待辦 / 待討論事項**：
  - 專案待命開發中。後續可依需求推進：推送到 GitHub 倉庫、轉為純靜態 GitHub Pages 部署，或串接至 Wix 官網。
