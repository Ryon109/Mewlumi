# 星糰喵：星願奇蹟｜素材索引
2027-01-01 · 初願星

**新對話先讀本頁，只開本次需要的檔案。** 路徑以 Mewlumi-Assets.zip 解開後為準。Library 的「毛貓星願奇蹟」目錄下可單獨讀取 assets 與主要文件，art 內的整理包收錄完整目錄。不要將整理包當成網站上傳。

現行基準採 Mewlumi-v0.6.4-Web.zip（包含 v0.6.3 與蓄能槽）。資產沿用 v0.6.1 完整圖集與原始 3D 模型。v0.6.2 已透過 v0.6.3 整合。版本欄表示隨包版本。使用狀態依入口、game.js、樣式、小屋及動態音效鍵判定，不保證每次遊玩都會觸發。

## v0.6.4 素材使用更新

- 未新增或重新生成素材，所有音效、圖集與模型維持原始版本。下方蓄能槽重新使用 fiber.webp 內透明星梭、木質閘道與底圖；舊推板拆件保留，主遊戲不再顯示。
- 新版六格分鏡 Mewlumi-Charge-Storyboard.pdf 與玩法動畫 Mewlumi-Charge-Animation.mp4 已另存素材庫供對照，遊戲網站無需內嵌。

## 按需查找

- 規格與交接見 docs/GAME_DESIGN_CURRENT.md、docs/README.md。任務提案見 docs/NPC_MISSION_PLAN.md。
- 拆件與舊檔逐項查 [CATALOG.md](CATALOG.md)。art/storyboards 放分鏡，references 放概念及參考圖，masters 放 Blender 母檔，voice 放旁白候選。art/cascade、creek、p1 保留原拆件結構。舊網頁、影片及版本包留原處。
- 對照 [DUPLICATES.md](DUPLICATES.md) 查看 SHA-256 與原路徑。Mochi.glb 與 cat.glb、九格分鏡與 board.png、三份 v0.2.2 Web 封裝皆完全相同。全部保留。
- 盤點含專案原目錄及庫外層可辨識的相關檔案共 148 份。未逐一解包舊版本，也未納入獨立 Sites 專案。

## 待補與授權

- 依 docs/credits/初願星.md，列車仍用低解析裁件，待補獨立高解析車頭、輪組、車廂、乾淨地形與完整投影。現版引用檔均在。
- 待補美術、模型、配樂及五段貓聲的公開發行授權證明。旁白候選亦未確認。15 個 Kenney 音效與字型的授權文件在 docs/credits，音效用途參照音效對照表及現行程式。
- first-wish.webp 保留供建置檢查。village.webp 未見直接引用。兩者皆不隨本次網站包出貨。

## 部署

從原 Web 包的空白輸出目錄依 [DEPLOY.txt](DEPLOY.txt) 的相對路徑逐檔複製。共 30 個素材、10 個網站執行及設定檔、3 份授權。禁止整個資料夾同步。art、preview、docs、測試、試玩版及建置工具均排除。換版先核對引用再更新清單。

## 遊戲素材

|路徑|用途|版本|授權|本版使用|
|---|---|---|---|---|
|assets/audio/bgm.mp3|配樂《窗台上的暖陽》|0.6.1|待確認|是|
|assets/audio/bong_001.mp3|紅屋|0.6.1|Kenney CC0|是|
|assets/audio/bookClose.mp3|封箱|0.6.1|Kenney CC0|是|
|assets/audio/bookFlip1.mp3|繪本奇數頁|0.6.1|Kenney CC0|是|
|assets/audio/bookFlip2.mp3|繪本偶數頁|0.6.1|Kenney CC0|是|
|assets/audio/click_003.mp3|點選按鈕|0.6.1|Kenney CC0|是|
|assets/audio/cloth2.mp3|搓毛球|0.6.1|Kenney CC0|是|
|assets/audio/confirmation_002.mp3|孵化、收禮、搓球完成|0.6.1|Kenney CC0|是|
|assets/audio/drop_002.mp3|蘑菇、餵食、毛球入箱|0.6.1|Kenney CC0|是|
|assets/audio/glass_001.mp3|中央星星|0.6.1|Kenney CC0|是|
|assets/audio/handleCoins.mp3|派送回禮|0.6.1|Kenney CC0|是|
|assets/audio/kitten.mp3|觸摸與誕生|0.6.1|待確認|是|
|assets/audio/maximize_005.mp3|發射|0.6.1|Kenney CC0|是|
|assets/audio/meow3.mp3|抱起、伸展|0.6.1|待確認|是|
|assets/audio/meow7.mp3|招呼、碰耳尾|0.6.1|待確認|是|
|assets/audio/open_002.mp3|星願之風|0.6.1|Kenney CC0|是|
|assets/audio/pluck_001.mp3|撞彈釘、藍屋|0.6.1|Kenney CC0|是|
|assets/audio/purr.mp3|呼嚕|0.6.1|Kenney CC0|是|
|assets/audio/roar1.mp3|生氣|0.6.1|待確認|是|
|assets/audio/select_003.mp3|月亮|0.6.1|Kenney CC0|是|
|assets/audio/switch_002.mp3|撥動擋板|0.6.1|Kenney CC0|是|
|assets/fonts/MewlumiRound.woff2|介面字型・粉圓 2.1 轉製|0.6.1|OFL 1.1|是|
|assets/images/creek.webp|溪谷場景圖集|0.6.1|待確認|是|
|assets/images/felt.webp|村莊、推紗盤底圖|0.6.1|待確認|是|
|assets/images/fiber.webp|推紗與編織圖集|0.6.1|待確認|是|
|assets/images/first-wish.webp|草地取樣與建置檢查|0.6.1|待確認|僅建置|
|assets/images/mascot.webp|角色圖示|0.6.1|待確認|是|
|assets/images/room-background.webp|小屋背景|0.6.1|待確認|是|
|assets/images/shuttle-p1.webp|星梭機構圖集|0.6.1|待確認|是|
|assets/images/storybook.webp|紙紋、夥伴肖像|0.6.1|待確認|是|
|assets/images/village.webp|舊村莊底圖|0.6.1|待確認|未見引用|
|assets/models/cat.glb|小屋貓咪模型，與 Mochi.glb 相同|0.6.1|待確認|是|

## v0.6.5
未新增素材。原始 cat.glb 和 room.html 重用於誕生互動；列車以現有 bong_001 音效調音提示，星塵、閘門及字卡沿用圖集與程式動畫。

## v0.6.6
- assets/images/birth-stone.webp：直接複用 Mewlumi-Birth-v0.2-Web.zip 的 assets/art/stone.webp。
- assets/images/birth-stroke.webp：直接複用同版 assets/art/stroke.webp。兩者原始位元組不變。
- 其他圖集、模型、音效不變；GO 使用現成粉圓字型與 bookwool 紋理，星霧／翻頁使用程式動畫。

## v0.6.7
未新增或修改素材檔。誕生直接重用 cat.glb、原毛髮渲染、編織圖集、貓咪動畫及音效。

## v0.7.7 正式素材
- assets/video/Mewlumi-Qi-Opening.mp4：替換為使用者核准的 Mewlumi-Qi-Storybook-Voice-CC0-v3.mp4，畫面 25 秒、1080×1920、AAC 混音。音訊來源見 credits/Qi-Opening-Music-Credits.txt。
- assets/images/sendoff/adoption.gif：由已核准的六格委託繪本裁成五個鏡頭再做成 320×240 GIF。adoption-still.webp 為減少動畫末格；shot-1..5.webp 為單格設計存檔，只有 GIF 和末格供正式遊戲使用。
- assets/images/qi-guide/qi.webp、step-1..9.webp：裁自既有已核准的新手教學九格分鏡，沒有新增生成圖；教學介面與練習程式使用。

### v0.7.8
新增旅程、星霧、魔法轉場使用既有 port-train.webp、紙片祈素材與 CSS；小屋沿用 MewlumiRound.woff2 字體，未新增生成圖片或音訊。

## v0.8.0 素材
- assets/images/starwish-mailbox.webp：星願箱背景，使用者同意的一張原創圖片生成，已投入正式頁面。
- credits/Noto-Serif-Subtitle-OFL.txt：繁體明朝字幕字型授權；子集資料嵌入 src/boot.css。

## v0.8.1 星球與港口資產
- `assets/images/sweet-dream.webp`：原創 AI 生成 9:16 羊毛氈蜜糖丘陵背景，裁成遊戲 WebP，甜夢星按需讀取；無角色、UI 或外部素材。
- `assets/images/mission-travel-basket.webp`：原創 AI 生成透明旅籃，委託籃前後層及港口自由出遊入口共用。
- `assets/images/port-notice.svg`、`assets/images/port-mailbox.svg`：原創程序 SVG 剪紙公告板、郵箱，星願港路線入口。
- 幽光星：`src/creek-art.js` 程序描繪，沿用既有羊毛氈圖集；無新增圖檔與外部授權。
- `assets/images/sendoff/adoption.gif` 及 `adoption-still.webp`：沿用 v0.8.0 原送養動畫/靜態備援，擴大至出遊與日常拜訪。

## v0.8.1b
- assets/images/outings/*.webp：6 張 960×720 衍生場景，使用既有 sweet-dream.webp、postal-lulu.webp、postal-noah.webp、village.webp 裁切和合成，無新生圖。依場景/seed 按需載入，使用真實貓個體照片渲染器與光影採樣。
- port-notice-felt.webp、port-travel-basket-felt.webp、port-mailbox-felt.webp：本次使用者授權的單張透明原創羊毛場景物件圖集，三件拆圖。原 mission-travel-basket.webp 委託籃保持不變。
- port-garden.webp：只用專案既有氈草地材質覆蓋烘焙粉色方墊，不更改座標/互動。

## v0.8.1c
- assets/images/mouse-idle.webp、mouse-run.webp、mouse-carry.webp、mouse-flee.webp：使用者本次獲准的一張透明羊毛氈黑鼠角色圖集，分切四種動作。按關卡圖集載入，圖檔總計約 164KB，只有一隻實際黑鼠生效。可在無圖時使用程式繪製透明鼠備援。
