> 注意：GitHub Pages 版本把遊戲檔案放在倉庫根目錄。要本地編譯時，先把 `index.html`、`manifest.json`、`icon-192.png`、`icon-512.png`、`icon.png` 複製到 `www/`（Capacitor 的 webDir）。

# 挑戰吧 V1.8 - 最終本地編譯版 (NO-LOOP + NO-BLANK + Icon)

這個包已經修好：
- ✅ 不白屏：選單正確插入 <head> / <body>
- ✅ 不轉圈：新遊戲用 sessionStorage tiaozhanba_skip_menu_once 跳過一次選單，防止循環
- ✅ 純本地存儲：localStorage key tiaozhanba_save_v18_pure_local，每60秒自動存，關閉App也存
- ✅ V1.8 原版界面：輕藍色 #E8F0FE 主題
- ✅ 圖標已包含：android_res + www/icon.png

## 本地編譯 APK (不用 Android Studio)

### 1. 安裝依賴
```bash
npm install
```

### 2. 添加 Android 平台 (第一次)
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

### 快速一鍵 (Linux/Mac)
```bash
npm run android
```

## 選單邏輯
- 第一次打開：顯示歡迎，繼續按鈕禁用
- 玩到一半關閉：重開顯示 第 X 關 · 普通/極限模式 → 點繼續回到 X 關
- 新遊戲：清記憶體 → set sessionStorage skip → reload → 不彈選單直接進第1關 → 存第1關為新繼續點
- 挑戰極限：同上，極限模式

## 文件
- www/index.html = 196KB V1.8 + 選單版 + 60秒保存 + 正確重置
- www/manifest.json = PWA manifest，已鏈接
- android_res/ = 圖標源

有問題再說！
