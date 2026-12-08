![挑戰吧](assets/banner.jpg)

# 挑戰吧 · Tiaozhanba

**1000 關超難數獨。每一關只有一個解，每一關都不打算讓你輕鬆過。**

*A 1,000-level hard Sudoku game, in Traditional Chinese. Play in the browser or install the APK.*

[**▶ 線上試玩**](https://tekatech.github.io/SuperSudokuChallenge/) · [**⬇ 下載 APK**](../../releases/latest) · [**讀故事**](STORY.md)

> **個人學習專案，非商業用途。** 可以玩、可以讀程式、可以拿去研究，但不可以轉售、打包進付費產品、或加廣告收費。條款見 [LICENSE](LICENSE)。

---

## 一通宵的洗衣店，一本沒有結尾的數獨簿

凌晨兩點，洗衣店只剩脫水機在轉。櫃檯上放著一本被翻到起角的數獨簿，封面用箱頭筆寫著兩個字：**挑戰**。

第一頁很客氣。第二頁開始不耐煩。到第十頁，題目只剩下 17 個數字，其餘八十一格全部空白，像一張故意留白的考卷。

簿子沒有最後一頁——或者說，你每填完一頁，後面就會多出一頁。有人數過，一共 1000 頁。

> 完整故事在 [STORY.md](STORY.md)：關於這本簿子、通宵的洗衣店，還有第 1000 頁上那行字。

---

## 玩法

1. **選格**：點一下棋盤上想填的格子。
2. **輸入**：按下方 1–9。點錯就按「擦除」，或「撤銷」退回上一步。
3. **卡住**：`💡 求助` 給你下一步提示；`🔄 重新開始` 清空這一關重來；`🏳️ 放棄` 直接跳到下一關。
4. **完成**：填滿且不衝突即通關，計時器記下你用了多久。

四種輔助模式，同一副棋盤四種看法：

- `# 正常` — 直接填答案
- `✎ 筆記` — 一格裡寫多個候選數字
- `◎ 中心標記` — 候選數字排在格子中央
- `◍ 顏色標記` — 用顏色標出關聯格

| 選單 | 棋盤 | 筆記模式 |
|---|---|---|
| ![menu](assets/menu.png) | ![grid](assets/grid.png) | ![notes](assets/notes.png) |

---

## 這一版有什麼

- **1000 關**，每關唯一解，線索 17–26 格，難度由淺入深
- **自動存檔**：每 60 秒寫一次，關掉 App 也留著；重開可以「繼續遊戲」
- **兩種開局**：`🎮 新遊戲`（清空進度，由第 1 關開始）、`🔥 挑戰極限`（清空進度，極限模式重來）
- **計時器 + 深色模式**：右上角時鐘與月亮鍵，晚上玩不刺眼
- **完全離線**：沒有連網需求，沒有廣告，沒有帳號
- **繁體中文介面**，直式手機版面

---

## 安裝 APK

到 [最新 Release](../../releases/latest) 下載 `Tiaozhanba-1.8.apk`（4.3 MB）。

1. 把 APK 傳到手機。
2. 點開，依提示允許「安裝未知來源應用程式」。
3. 開啟 **挑戰吧**，進度會存在手機本機。

- 套件名稱 `com.challenge.sudoku` · versionCode 18 · versionName 1.8.0
- Android 5.1+（minSdk 22，targetSdk 33），直式版面
- 簽名：Android debug key（**側載測試用**，不是商店上架版本；換簽名會導致無法覆蓋安裝）
- 權限：只有 `INTERNET`（WebView 本身），沒有其他

---

## 專案結構

```
index.html            遊戲本體（單檔，約 200 KB，GitHub Pages 入口）
manifest.json         PWA manifest（可加至主畫面）
icon*.png             圖示（192 / 512 / 通用）
assets/               README 用的截圖
docs/BUILD.md        以 Capacitor + Gradle 自行編譯 APK 的步驟（不用 Android Studio）
android_res/         Android 各密度圖示來源
setup-icon.js        把圖示複製進 Android 專案
dist/                本機輸出的 APK（不進版控，改用 Release 附件）
```

重新編譯 APK 的指令在 [docs/BUILD.md](docs/BUILD.md)。

---

## 授權

**個人與學習用途，非商業使用。** 可以玩、閱讀、複製、修改作學習或教學用途；不可以販售、放進付費產品、或用廣告／訂閱等方式變現。完整條款見 [LICENSE](LICENSE)；商業用途請先開 issue 詢問。

*寫給那些仍然相信「一格只能有一個答案」的人。*
