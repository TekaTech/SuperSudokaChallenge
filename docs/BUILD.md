> 注意：GitHub Pages 版本把遊戲檔案放在倉庫根目錄。要本地編譯時，先把 `index.html`、`manifest.json`、`icon-192.png`、`icon-512.png`、`icon.png` 複製到 `www/`（Capacitor 的 webDir）。

# 挑戰吧 1.8 — 最終本地編譯版（不循環、不白屏、含圖示）

這個版本已經修好：
- ✅ 不白屏：選單正確插入 <head> / <body>
- ✅ 不轉圈：新遊戲用 sessionStorage tiaozhanba_skip_menu_once 跳過一次選單，防止循環
- ✅ 純本地儲存：localStorage key tiaozhanba_save_v18_pure_local，每 60 秒自動存，關閉 App 也會存
- ✅ 1.8 原版介面：輕藍色 #E8F0FE 主題
- ✅ 圖示已包含：android_res 與 icon.png

## 本地編譯 APK（不用 Android Studio）

### 1. 安裝依賴
```bash
npm install
```

### 2. 加入 Android 平台（第一次）
```bash
npx cap add android
```

### 3. 同步 www 到 Android
```bash
npx cap copy
node setup-icon.js
```

### 4. 編譯 APK
```bash
cd android
./gradlew assembleDebug
# Windows: gradlew.bat assembleDebug
```

APK 位置：
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### 快速一鍵（Linux / macOS）
```bash
npm run android
```

## 選單邏輯
- 第一次打開：顯示歡迎，繼續按鈕禁用
- 玩到一半關閉：重開顯示 第 X 關 · 普通/極限模式 → 點繼續回到 X 關
- 新遊戲：清記憶體 → set sessionStorage skip → reload → 不彈選單直接進第1關 → 存第1關為新繼續點
- 挑戰極限：同上，極限模式

## 文件
- index.html = 196KB，1.8 版 + 選單 + 60 秒存檔 + 正確重置
- manifest.json = 加至主畫面的設定檔，已連結
- android_res/ = 圖示來源

有問題再說！
