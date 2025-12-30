# MyPortfolio - 個人作品集網站

一個完整的響應式個人作品集網站模板，包含深色模式支持、多個頁面和豐富的功能。

## 📁 項目結構

```
webapp/
├── index.html        # 首頁 - 展示簡介和最新專案
├── about.html        # 關於頁面 - 詳細介紹、技能和教育背景
├── projects.html     # 專案頁面 - 完整的專案列表和詳細信息
├── style.css         # 全局樣式表 - 包含深色模式變量和響應式設計
├── script.js         # JavaScript 功能 - 深色模式、過濾、動畫等
└── README.md         # 本文件
```

## ✨ 功能特性

### 1. **深色模式切換**
- 點擊 Header 右側的按鈕（🌙/☀️）可切換深色/淺色模式
- 使用 localStorage 保存用戶偏好設置
- 支持系統深色模式檢測

### 2. **響應式設計**
- 適配桌面、平板和手機設備
- 使用 CSS Grid 和 Flexbox 靈活佈局
- 媒體查詢斷點：768px 和 480px

### 3. **多頁面結構**
- **index.html** - 首頁，包含 Hero 區塊、About 預覽、Projects 預覽
- **about.html** - 關於頁面，詳細的職業背景、技能和教育信息
- **projects.html** - 專案頁面，6個範例專案，支持按類別過濾

### 4. **動畫和交互**
- 平滑滾動到頁面錨點
- 項目卡片懸停效果
- 淡入淡出動畫（Intersection Observer）
- 頁面滾動時 Header 陰影變化

### 5. **導航管理**
- 粘性 Header，始終可見
- 活動導航鏈接高亮
- 自動根據當前頁面更新活動狀態

### 6. **專案過濾**
- 支持按類別篩選：全部、網站、應用、工具
- 平滑的過濾動畫

## 🎨 顏色和主題

### 淺色主題（Light Mode）
- 主色：#3b82f6（藍色）
- 次色：#10b981（綠色）
- 背景：#ffffff（白色）
- 文字：#1f2937（深灰色）

### 深色主題（Dark Mode）
- 主色：#60a5fa（淺藍色）
- 次色：#34d399（淺綠色）
- 背景：#111827（深灰色）
- 文字：#f3f4f6（淺色）

## 📱 響應式斷點

- **桌面**：> 1200px
- **平板**：768px - 1200px
- **手機**：< 480px

## 🚀 使用方法

### 1. 直接在瀏覽器中打開

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### 2. 使用本地服務器（推薦）

```bash
# 使用 Python 3
python -m http.server 8000

# 使用 Python 2
python -m SimpleHTTPServer 8000

# 使用 Node.js (http-server)
npx http-server

# 使用 Live Server (VS Code)
# 在 VS Code 中安裝 Live Server 擴展，右鍵點擊 index.html，選擇 "Open with Live Server"
```

然後在瀏覽器中訪問 `http://localhost:8000`

## 📝 自定義內容

### 修改網站標題和標語
編輯各 HTML 文件中的 `<title>` 標籤和頁面內容

### 修改顏色
在 `style.css` 中修改 `:root` 和 `html.dark-mode` 中的 CSS 變量

### 添加新項目
在 `projects.html` 中複製 `.project-card-large` 的結構，並添加適當的 `data-category`

### 添加新技能
在 `about.html` 中修改 `.skill-bar` 的 `width` 百分比

## 🔧 技術棧

- **HTML5** - 語義化標記
- **CSS3** - 變量、Grid、Flexbox、媒體查詢、過渡和動畫
- **Vanilla JavaScript** - 無框架依賴
  - DOM 操作
  - localStorage 存儲
  - Intersection Observer API
  - matchMedia API

## 💡 JavaScript 功能詳解

### 深色模式切換
```javascript
// 保存主題偏好到 localStorage
localStorage.setItem('theme', 'dark');
```

### 過濾功能
```javascript
// 按類別過濾專案
const filterValue = button.getAttribute('data-filter');
```

### 通知提示
```javascript
// 顯示成功/失敗提示
showNotification('複製成功！');
```

### 表單驗證
```javascript
// 驗證郵箱格式
validateEmail(email);
```

## 🎯 擴展建議

1. **添加聯絡表單**
   - 創建 contact.html 頁面
   - 集成郵件服務（如 EmailJS）

2. **動態內容加載**
   - 使用 Fetch API 從 JSON 文件加載數據
   - 實現項目動態列表

3. **SEO 優化**
   - 添加 meta 標籤
   - 實現結構化數據 (Schema.org)

4. **性能優化**
   - 圖片壓縮和延遲加載
   - CSS 和 JavaScript 最小化
   - 使用 CDN 加速資源加載

5. **字體優化**
   - 使用 Web Font（Google Fonts）
   - 優化字體加載策略

## 📄 文件大小

- `index.html` - ~8 KB
- `about.html` - ~12 KB
- `projects.html` - ~20 KB
- `style.css` - ~15 KB
- `script.js` - ~12 KB
- **總計** - ~67 KB（未壓縮）

## 🌐 瀏覽器兼容性

- Chrome/Edge 最新版本 ✅
- Firefox 最新版本 ✅
- Safari 最新版本 ✅
- IE 11 ⚠️（部分功能不支持）

## 📄 許可證

此項目為自由開源項目，可自由使用和修改。

## 💬 說明

這是一個完整的專業級個人作品集模板，包含：
- 3 個完整的 HTML 頁面（首頁、關於、專案）
- 1 個全面的 CSS 樣式表（包含深色模式）
- 1 個功能豐富的 JavaScript 文件

所有資源都在同一目錄中，無需複雜的構建流程，直接在瀏覽器中打開即可使用。

---

**祝您建站愉快！** ✨
