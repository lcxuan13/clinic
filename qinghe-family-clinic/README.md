# 青禾家庭醫學科診所

> Your health, our shared journey.  
> 照顧健康，從認識自己開始。

青禾家庭醫學科診所 是一個虛構的家庭醫學科診所品牌網站，作為前端開發、UI/UX 與網站架構作品集展示。所有醫師、地址、電話、門診時間與文章均為示範資料，並非真實醫療服務。

## 專案特色

- 8 個完整頁面：首頁、門診服務、醫療團隊、健康衛教、文章內頁、關於診所、線上預約、聯絡我們
- 共用品牌導覽列、桌機下拉選單、鍵盤操作與行動版點擊展開選單
- 服務分類、文章分類與關鍵字搜尋，衛教專區採用「文章主欄＋資源側欄」雙欄編排
- 文章專區提供官方健康資訊外部入口、分類網址狀態同步與空結果提示
- 單欄文章閱讀、雙欄資訊區、三欄服務卡片，並依螢幕尺寸自動調整
- FAQ 手風琴、預約表單驗證、成功狀態回饋
- JSON 資料管理、語意化 HTML、鍵盤可操作的互動元件
- CSS Variables、Grid、Flexbox 與響應式版型
- 無框架、無 API Key、無登入與付費服務需求

## 快速開始

1. 使用 VS Code 開啟 `qinghe-family-clinic` 資料夾。
2. 安裝 **Live Server** 擴充套件。
3. 在根目錄的 `index.html` 按右鍵，選擇 **Open with Live Server**。
4. 網站會在本機瀏覽器開啟。請透過本機伺服器執行，因為頁面會使用 `fetch()` 讀取 `data/*.json`。

也可以使用任何靜態網站伺服器提供根目錄內容。

## 專案結構

```text
qinghe-family-clinic/
├── index.html
├── pages/    其餘 7 個頁面
├── css/      style.css 為基礎，responsive.css、portfolio-refinements.css 依序覆蓋
├── js/       navigation、main 共用；其他依頁面載入
├── data/     services、doctors、articles 的 JSON
└── images/
```

## 技術與設計決策

- **HTML/CSS/Vanilla JavaScript**：避免不必要依賴，方便閱讀與延伸。
- **JSON 資料層**：醫師、服務與衛教文章以 JSON 管理；未來可替換成 REST API。
- **共用導覽與頁尾**：各頁 HTML 直接寫入，修改時需同步 8 頁；`js/navigation.js` 負責選單互動。
- **文章路由**：`article.html?slug=...` 以 query string 識別文章，適合靜態託管。
- **表單狀態**：預約頁目前僅在前端驗證並顯示示範成功訊息，不會傳送或保存個資。

## 圖片與字體

醫師照片目前使用剪影預留圖；首頁與衛教圖片放在 `images/` 目錄，以相對路徑載入。字體使用 Google Fonts 的 Noto Sans TC、Noto Serif TC 與 Cormorant Garamond；無法連線時會回退至系統字體。

## GitHub Pages 部署

1. 將專案推送到 GitHub repository。
2. 進入 **Settings → Pages**。
3. Source 選擇部署分支（例如 `main`）與 `/ (root)`。
4. 儲存後等待 GitHub Pages 建置完成。

本專案所有頁面使用相對路徑，可部署在 GitHub Pages 專案子路徑。若自行修改資源路徑，請再次檢查。

## 未來全端擴充

目前尚未實作後端、資料庫、管理員登入或真正預約流程。可依序擴充：

1. Node.js + Express 建立 RESTful API。
2. MySQL / PostgreSQL 儲存預約、醫師、門診時段與文章。
3. 管理後台加入身分驗證、權限控管與 CRUD。
4. 加入伺服器端驗證、個資告知同意、日誌與安全防護。

## 作品集展示提醒

這是前端作品集示範，不提供醫療服務。請勿將示範醫師、地址、電話、營業時間或衛教文章誤認為真實資訊。衛教文章為一般性內容，不構成診斷或醫療建議。

## 視覺系統

本專案採用暖米白、深炭灰、香檳金與暖灰褐作為品牌色，避免使用綠色系。導覽列包含可用滑鼠、鍵盤及觸控操作的下拉選單；窄螢幕時改為點擊展開。
