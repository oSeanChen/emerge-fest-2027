# 開發與維護說明

> 給維護這個網站的人看的。使用者介紹在 [README.md](README.md)。

純靜態網站＋Firebase。不用登入就能建立團體、即時同步大家的想看清單、演出當天回報「我在哪」。

## 檔案說明

| 檔案 | 用途 |
|---|---|
| `index.html` | 頁面與程式 |
| `data.js` | 陣容、Spotify 聽眾、樂風、官方 IG 帳號、官方時程表、舞台座標（**每週更新只改這個檔案**） |
| `sw.js` | 離線支援（Service Worker）。網頁、`data.js`、`config.js` 都先抓網路版本，更新資料不用改這個檔；只有新增需要離線使用的檔案，或要強制清掉舊快取時，才改 `CORE` 清單和 `CACHE` 版本號 |
| `config.js` | Firebase 網頁設定（部署前要填） |
| `firebase.js` | 打包好的 Firebase SDK（不用動） |
| `firestore.rules` | 資料庫安全規則（貼到 Firebase 主控台） |
| `firebase.json` | 本機模擬器設定（只有本機測試會用到） |

## 部署步驟（約 15 分鐘，全部免費）

### 一、建立 Firebase 專案
1. 用 Google 帳號登入 <https://console.firebase.google.com/>，按「建立專案」，名稱隨意（例如 `emerge-fest-2027`）。Google Analytics 可以關掉。方案維持預設的免費 Spark 方案，不需要綁信用卡。
2. **開啟匿名登入**：左側「建構 → Authentication」→「開始使用」→「登入方式」分頁 →「匿名」→ 啟用 → 儲存。
3. **建立資料庫**：左側「建構 → Firestore Database」→「建立資料庫」→ 選 Standard edition、位置選 `asia-east1 (台灣)` →「以正式版模式啟動」。
4. **貼上安全規則**：Firestore 的「規則」分頁，把 `firestore.rules` 的全部內容貼上，按「發布」。
5. **取得網頁設定**：左上齒輪「專案設定」→「一般」→ 往下到「你的應用程式」→ 按 `</>`（網頁）圖示 → 暱稱隨意 → **不用**勾選 Firebase Hosting → 註冊。畫面會出現一段 `const firebaseConfig = { ... }`，把整段複製下來。

### 二、填入設定
打開 `config.js`，把 `null` 換成剛剛複製的物件，例如：

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "emerge-fest-2027.firebaseapp.com",
  projectId: "emerge-fest-2027",
  storageBucket: "emerge-fest-2027.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
```

這段設定本來就是設計成放在前端公開的，不是密碼；資料安全由 `firestore.rules` 控制。

### 三、放上 GitHub Pages
1. 在 GitHub 建立一個新的 **Public** repo（例如 `emerge-fest-2027`）。
2. 把這個資料夾的所有檔案推上去（或在 GitHub 網頁上「Add file → Upload files」拖進去）。
3. repo 的「Settings → Pages」→ Source 選「Deploy from a branch」→ Branch 選 `main`、資料夾 `/ (root)` → Save。
4. 一兩分鐘後網址會出現在同一頁，格式是 `https://你的帳號.github.io/emerge-fest-2027/`。
5. （建議）回到 Firebase「Authentication → 設定 → 授權網域」，新增 `你的帳號.github.io`。

完成！打開網址，在「我的團體與行程」建立團體，把邀請連結傳到群組就能用了。

## 之後的維護
- **每週更新陣容與聽眾數**：只改 `data.js`，推上 GitHub 後 GitHub Pages 會自動更新。
- **官方時程表公布**：在 `data.js` 填入 `TT`（舞台、步行分鐘、每組演出時間）。
- **官方場地圖公布**：在 `data.js` 填入 `STAGE_GEO`（各舞台中心座標和半徑），定位功能就會啟用。
- **海報上的「・」是分隔不同演出者**：例如「hue・紙鳶 Seizer」「OHAN・luvis」是各自獨立的兩組，國籍標記只屬於緊接在前的那一組；只有「feat.」「×」「with」才是合作演出。以官方活動頁的卡片為準。如果拆開已上線的條目，要在 `index.html` 的 `SPLIT` 加上對應，使用者的勾選才不會不見。
- **不要改藝人名稱**：使用者的清單和團體資料是用名稱算出的代碼辨識藝人。

## 免費額度
Firestore 免費方案每天 50,000 次讀取、20,000 次寫入，一般朋友團體用一整天遠遠用不完。可以在 Firebase 主控台的「Firestore → 用量」查看。

## 本機測試（選用）
```bash
npm i -g firebase-tools
firebase emulators:start --only auth,firestore --project demo-emerge
python3 -m http.server 5173
```
本機測試時，在 `config.js` 加上 `window.FIREBASE_EMULATOR = true;` 就會連到模擬器。

## 團體管理（建立者）

建立團體的人在團體區塊會看到「管理團體」：

- **移除成員**：按成員旁的「移除」再按一次確認。被移除的人同時被封鎖，不能再用邀請連結加入；可在管理區「解除封鎖」。
- **改團體名稱**
- **刪除整個團體**：所有成員資料一併刪除，其他成員頁面會顯示團體已被刪除。

建立者身分綁在建立時那支手機／瀏覽器的匿名帳號上；清除瀏覽器資料或換裝置就會失去管理權。

> 更新 `firestore.rules` 後，記得到 Firebase 主控台 Firestore「規則」分頁重新貼上並「發布」，GitHub 推送不會自動更新規則。

