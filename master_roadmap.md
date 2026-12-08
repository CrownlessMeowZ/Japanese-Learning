# 🌸 Kế Hoạch Kỹ Thuật Tổng Thể & Lộ Trình Tiến Hóa Tương Lai (Nihongo Master Roadmap)

> [!NOTE]
> **Định hướng & Quy ước Roadmap:** Dự án vận hành theo mô hình **Offline-First PWA 4 tầng** (React 19.2 + React Router 7 + Async Services `src/services/` + Cỗ máy trí nhớ **FSRS-4.5** + Zustand `persist v3` & **Offline Sync Queue**). Tài liệu này chỉ theo dõi **các cột mốc sắp triển khai (`P1.3 ➔ P3.2`)** — mỗi khi hoàn tất một mốc, mục đó sẽ được gỡ khỏi roadmap và cập nhật vào `README.md` (lịch sử chi tiết lưu trong `git log`).

---

## 🗺️ Lộ Trình Tiến Hóa Sắp Tới (P1.3 ➔ P3.2)

```mermaid
flowchart TD
    Baseline["✅ NỀN TẢNG HIỆN TẠI (Đã hoàn thành P0.1 ➔ P1.2 & Hotfix P0)<br/>15 bài Dekiru Nihongo N5 (965 từ, 65 ngữ pháp, 60 Kaiwa, 60 Kanji, 237 Kana)<br/>BrowserRouter • Async Services • FSRS-4.5 • Zustand v3 • Canonical IDs • Sync Queue • PWA Offline"]

    subgraph Milestone_Next["🚀 CÁC GIAI ĐOẠN SẮP TRIỂN KHAI (P1.3 ➔ P3.2)"]
        P13["P1.3 (Critical/High - Đang triển khai): Hotfix Bảo mật/Logic P0, Vệ sinh Git & Đồng bộ Tài liệu<br/>• P0 Bảo mật: CSP/HSTS/COOP (vercel.json), npm audit fix, chặn Prototype Hijacking/DoS Backup & Safe Storage<br/>• P0 Logic biên: FSRS snapshot/addDaysToDate, Typing to_vi/to_ja & IME toHiragana, Translator VI→JA/MyMemory<br/>• P1 Repo & Docs: Gỡ .pyc, .gitignore, dọn 14 script, tạo LICENSE (MIT) & đồng bộ README.md/AGENTS.md"]
        P14["P1.4 (High): Design System (DESIGN.md + Tokens), Nâng cấp UI/UX Unslop & Accessibility<br/>• P1.4a (Làm trước): Lập DESIGN.md + tokens.css (Light Washi/Dark Sumi, #be185d AA), kéo từ P2.2<br/>• Brand/Icons/JP: Favicon Sakura + PNG PWA, lucide-react, xử lý 129 !important, 17 lang=ja & 5 font Kanji<br/>• UX/Craft/A11y: Vá badge FSRS + Popover, gọt Splash 4.5s/Welcome 6 nút/copy slop/SMIL Bonsai, Header/Mobile & A11y"]
        P15["P1.5 (Medium-High): Vitest Unit Tests, Tối ưu Bundle/Re-render, Gia cố SW/Sync & Tách God Files<br/>• Bộ Unit Test tự động Vitest (Tier 1–3), tách dữ liệu khỏi main bundle (426 kB), atomic hooks & gộp set()<br/>• Gia cố sw.js (chống cache HTML 200, /api/, waitUntil), FuriganaText ReDoS, Speech/Audio, syncService Fail-Closed<br/>• Tách God Files (progressStore, sakura.css 82 !important, Translator...), vá edge-case P2 & xóa SM-2"]
        P21["P2.1 (High): Backend Fullstack Java Core & Spring Boot 3<br/>• Java Core Engine, Spring Security 6 (HttpOnly Refresh Cookie + RAM Access JWT), PostgreSQL/MySQL, Redis<br/>• API /api/v1/progress/sync (FSRS-4.5), proxy Dịch/AI an toàn, Cronjob 00:00, nối apiClient + gỡ *Sync()"]
        P22["P2.2 (Medium): Đấu Trường Trí Tuệ Kotoba Wordle (言葉ワードル)<br/>• Đoán từ 2-6 ô theo ngày, Bàn phím lai IME + Popover biến âm, AI Hint bảo mật qua Backend P2.1<br/>• Kết nối Cronjob 00:00 + Redis Sorted Sets (P2.1) & bật toggle Dark/Light Mode từ tokens.css (P1.4a)"]
        P23["P2.3 (Medium): Mở rộng Giáo trình JLPT N4 (Bài 16–30)<br/>• Bổ sung 15 bài học tiếp theo (~1.000 từ vựng N4, 60 ngữ pháp phức hợp)"]
        P31["P3.1 (Normal): Phòng Hội Thoại Nhập Vai Tình Huống Gemini AI<br/>• Nhập vai quán ăn, ga tàu, konbini, ryokan qua Spring Boot Backend Proxy (P2.1, không lộ API Key ở client)"]
        P32["P3.2 (Low / R&D): Trực Quan Hóa Cao Độ Ngữ Điệu (Pitch Accent F0 Visualizer)<br/>• Trích xuất tần số cơ bản F0 qua Web Audio API AnalyserNode"]
    end

    Baseline --> P13
    P13 --> P14
    P14 --> P15
    P15 --> P21
    P21 --> P22
    P22 --> P23
    P23 --> P31
    P31 --> P32
```

---

## 📌 CHI TIẾT 8 GIAI ĐOẠN SẮP TRIỂN KHAI (P1.3 ➔ P3.2)

### 🛡️ P1.3 (Critical / High - Đang triển khai): Hotfix Bảo Mật & Logic Biên P0, Vệ Sinh Git & Đồng Bộ Tài Liệu
* **Mục tiêu:** Khóa triệt để các lỗ hổng bảo mật & lỗi nghiệp vụ mức `P0` đã kiểm chứng, hoàn tất vệ sinh Git/đường dẫn cá nhân và đồng bộ chính xác tài liệu kho mã nguồn trước khi chuyển sang `P1.4a` (`DESIGN.md` & Tokens).
* **Nhóm P0 — Bảo mật, Supply Chain & An toàn Dữ liệu (ưu tiên triển khai trước):**
  - **Security Headers & Supply Chain:** Bổ sung `Content-Security-Policy` (CSP), `Strict-Transport-Security` (HSTS) và `Cross-Origin-Opener-Policy` (COOP) vào `vercel.json`; chạy `npm audit fix` xử lý 2 CVE mức `HIGH` (`vite`, `source-map-js`).
  - **Chặn Prototype Hijacking & Backup/Storage DoS:** Chặn khóa cấm (`__proto__`, `constructor`, `prototype`) trong `progressStore.js` (`healMistakeVault`, `sanitizeSakuraHighscores`, `migrateStateToCanonicalIds`) và `canonicalIds.js` (`Object.hasOwn` / `Object.create(null)`). Trong `BackupRestoreModal.jsx` & `progressStore.js` / `settingsStore.js`: giới hạn dung lượng file upload (`<= 2 MB`), giới hạn số lượng key mỗi map, whitelist từng trường thay vì spread `...entry`, kiểm tra ngày lịch hợp lệ (`isValidCalendarDate`), clamp trần số học (`interval`, `reps`, `wrongCount`, `activity`, `correctAnswers <= totalPracticed`), bọc `try/catch` xử lý `QuotaExceededError`/`SecurityError` không báo thành công giả, đồng bộ trạng thái `sakura_match_highscores` khi khôi phục backup cũ, giữ nguyên streak khi lệch múi giờ lùi 1 ngày (`diffDays === -1`) và trì hoãn `URL.revokeObjectURL`.
* **Nhóm P0 — Vá Lỗi Logic Biên Cốt Lõi (FSRS, Typing/IME & Translator):**
  - **FSRS & Date Safety (`fsrsAlgo.js`, `srsAlgo.js`):** Sửa `getCardMemorySnapshot` bảo toàn `retrievability` đã nội suy cho thẻ SM-2 quá hạn thiếu `lastReviewedAt`; chặn `addDaysToDate` sinh `"NaN-NaN-NaN"` hoặc rollover ngày sai (`2026-02-31`); chuẩn hóa ngày trong `isCardDue` tránh ISO timestamp/chuỗi hỏng làm thẻ mất khỏi hàng ôn.
  - **Typing Validator & Japanese IME (`typingValidator.js`, `romajiConverter.js`, `QuizTypingInput.jsx`):** Sửa `matchesVietnameseMeaning` chặn câu phủ định ngược nghĩa (`"không khỏe mạnh"`) ăn điểm + bỏ dấu câu thừa (`"tôi."`); siết fuzzy Levenshtein `to_ja` tránh chấm đúng nhầm từ khác nghĩa/chia thể (`はじめました` ≠ `はじめまして`, `おとうさん` ≠ `おとうとさん`); loại entry sai trường âm khỏi `COMMON_KATAKANA_MAP`, hỗ trợ macron (`tēburu`/`sētā`), chữ số full-width (`NFKC`), tách biến thể `/` và chặn input chỉ dấu câu; sửa `QuizTypingInput.jsx` dùng `wanakana.toHiragana` (tránh Caps Lock ra Katakana, xử lý `tch` & giữ vị trí con trỏ).
  - **Translator (`Translator.jsx`, `TranslatorInput.jsx`):** Sửa lỗi `wanakana.isRomaji()` cướp chiều dịch `VI ➔ JA` khi gõ tiếng Việt không dấu (`"xin chao"`); kiểm tra `mmData.responseStatus === 200` của MyMemory tránh hiển thị thông báo hết quota làm bản dịch; sửa thứ tự unescape HTML entity (`&amp;` sau cùng); bỏ ghi đè `setIsOfflineResult(false)` xóa cờ offline sau Transliteration Guard; thêm giới hạn `maxLength` trên ô nhập.
* **Nhóm P1 — Vệ sinh Git, Bảo mật Đường dẫn & Đồng bộ Tài liệu:**
  - **Vệ sinh Git & Path:** Gỡ file nhị phân `scripts/__pycache__/export_grammar.cpython-311.pyc` khỏi Git (`git rm --cached`), bổ sung rule chặn Python (`__pycache__/`, `*.py[cod]`, `.venv/`), Windows (`Thumbs.db`, `Desktop.ini`) và deploy/test cache (`.vercel/`, `coverage/`, `*.tsbuildinfo`) vào `.gitignore`; dọn dẹp 14/15 script one-off trong `scripts/*.py` đang hardcode đường dẫn máy cá nhân (`C:\Users\...`, `D:\VS Code\...`).
  - **Hoàn thiện hồ sơ Repo & Đồng bộ `README.md` / `AGENTS.md`:** Tạo file `LICENSE` (MIT) sửa lỗi 404 từ badge License *(ghi chú: `AGENTS.md` đã được commit từ `8f01b85`)*. Cập nhật `README.md` khớp thực tế code: số lượng Kana (`107 Hiragana + 130 Katakana = 237 âm` & đối chiếu `total: 92` ở `statsUtils.js`), từ điển offline (`965 từ vựng + 200 mục offlineDictionary.js`, chưa lập chỉ mục 60 Hán tự), cây thư mục đầy đủ, routes thiếu `/` và `/match/:lessonId`, `<BrowserRouter>` tại `src/main.jsx`, `LessonModal` (**5 kỹ năng**), mô tả đúng `apiClient.js`/`dictionaryService.js`, bỏ mô tả sai nền tối *Sumi* / `favicon.svg` / `translate3d` / nhãn "AI" phóng đại, bổ sung `P1.3–P1.5` vào bảng Roadmap và hướng dẫn ETL. Cập nhật `AGENTS.md` phản ánh đúng hiện trạng inline styles, phạm vi `useAsyncService` và quy ước `DESIGN.md`.

---

### 🎨 P1.4 (High): Design System (`DESIGN.md` + Tokens), Nâng Cấp UI/UX Chuẩn `unslop`, Vector Icons & Accessibility
* **Mục tiêu:** Chốt nguồn sự thật thiết kế (`DESIGN.md` + CSS Custom Properties) trước khi chạm giao diện để loại bỏ rework 3 lần, xóa cảm giác "vibecoded / mùi AI" trên lớp Chrome, chuẩn hóa nhận diện thương hiệu Sakura và nâng chuẩn Accessibility (A11y) cho Portfolio trình diễn Nhà tuyển dụng.
* **Các hạng mục triển khai:**
  - **`P1.4a` (Bắt buộc trước khi sửa màn hình) — Khởi tạo `DESIGN.md` & `src/styles/tokens.css` (kéo từ `P2.2`):**
    + Viết `DESIGN.md` ở gốc dự án theo chuẩn `design-spec` (YAML front-matter `colors`, `typography`, `spacing`, `rounded`, `components` + 8 mục chuẩn) và hướng `unslop` **Washi & Sumi**.
    + Tạo `src/styles/tokens.css` khai báo `:root` (Light *Washi*) và `[data-theme="dark"]` (Dark *Sumi*) sẵn sàng cho `P2.2`; **hạ màu thương hiệu chính `#e91e8c` (4.18:1 — fail WCAG AA) sang `#be185d` (`5.84:1` trên nền Washi `#fdfbf7`)**; dọn 4/6 biến CSS chết trong `src/App.css` và chuẩn hóa dần 1.275 hex inline sang `var(--*)`.
  - **Brand & PWA Icons:** Thay `public/favicon.svg` (đang là tia sét tím mặc định của Vite) bằng **1 SVG Hoa Sakura 5 cánh phẳng tối giản** (dùng chung cho Logo Header); bổ sung bộ icon PNG chuẩn cài đặt PWA (`192x192`, `512x512`, `apple-touch-icon`), cập nhật `public/manifest.json` và **cập nhật regex loại trừ trong `vercel.json`** để Vercel không rewrite ảnh PNG về `/index.html`.
  - **Hệ thống Vector Icon đồng nhất:** Thay ~120 Emoji hệ điều hành (`🌸`, `📚`, `🔤`, `🈸`, `🔍`, `📊`, `💾`, `✨`, `🚀`, `🧠`, `🔥`...) sang 1 bộ line-icon đồng nhất (`lucide-react`, `16–18px`, `strokeWidth 1.75` theo `currentColor`) kết hợp glyph chữ Nhật `Noto Sans JP` (`あ` cho Bảng chữ cái, `漢` cho Hán tự); lược bỏ ~30–40% icon trang trí thừa.
  - **Làm rõ ngữ nghĩa FSRS & Floating Popover `[ ⓘ ]`:**
    + Vá lỗi hiển thị trên `Flashcard.jsx` (thẻ mới bấm *Quên* có `stability = 0.41` bị làm tròn thành `Nhớ 100% • S:0d`) và `VocabScreen.jsx` (thẻ vừa bấm *Quên* hiện chip xanh `✓ Đã thuộc • 100%` do `interval = 1` nên `isDueReview = false`) ➔ đổi sang nhãn tự giải thích (`Học lại • <1 ngày ⓘ` / `Nhớ 49% • 6 ngày ⓘ`).
    + Rút gọn `categoryBadge` dài (`1.1 私の名前…` ➔ `Mục 1.1 ⓘ`), gắn nút `ⓘ` mở Floating Popover không tràn viền trên cả Mobile & Desktop, hiển thị rõ phạm vi từ ở Quiz và khóa `white-space: nowrap` cho cụm `Nhớ TB XX%` ở `StatsScreen.jsx`.
  - **Bố cục Chrome, Craft Các Màn Hình & Responsive Mobile:**
    + Thu gọn Sticky Header `App.jsx` (hiện nhồi 11–12 nút gây gãy 2–3 dòng trên laptop và 4–5 dòng trên mobile) bằng cách gom nhóm nút phụ + menu mobile; loại bỏ điều hướng lặp 3 lần ở banner `Dashboard.jsx`.
    + Tinh gọn/gỡ màn hình chờ giả `SplashScreen.jsx` 4,5 giây (tránh khóa thao tác & chồng 25 cánh hoa); tái cấu trúc Hero `WelcomeScreen.jsx` (từ 6 nút còn 1 CTA chính + 1 phụ + product preview thực); dọn 27+ dấu `!`, hype copy, từ lóng (`"Cày Cuốc"`), copy sai sự thật trên UI (`"Minna no Nihongo"` ở `Dashboard.jsx`, `"104 âm"` ở `KanaScreen.jsx`, `"965 từ"` ở `Translator.jsx`, nhãn `"lời khuyên AI"` ở `StatsScreen.jsx`).
    + Sửa lỗi layout & biểu đồ: lưới đáp án 1 cột trên mobile + tách nút loa không đè chữ ở `QuizChoiceView.jsx`, thêm `flexWrap` cho thanh chọn bộ gõ ở `QuizTypingInput.jsx`, chuyển `KanaMatrixView.jsx` sang lưới **5 cột cố định** chuẩn Ngũ thập âm `a-i-u-e-o`, tối ưu bàn cờ 20 thẻ trên mobile ở `SakuraMatchScreen.jsx`, cân bằng 4 thẻ Hero ở `StatsScreen.jsx` (`901–1060px`), bỏ thanh tiến độ 5 màu cầu vồng, bỏ bóng đổ kép & emoji trong SVG `StatsRadarChart.jsx` và nâng cỡ chữ nhãn `StatsHeatmap.jsx` lên `>= 11px`.
  - **Typography, Chuẩn Tiếng Nhật, Motion & A11y:**
    + Bỏ tải dư weight `800/900` ở `index.html`, thêm `font-variant-numeric: tabular-nums` cho đồng hồ/điểm số/bộ đếm, nâng độ tương phản chữ phụ (`#a0aec0`, `#94a3b8`, `#888`) đạt chuẩn WCAG AA (`>= 4.5:1`), giảm lạm dụng `fontWeight: 800–900`, nhãn in hoa giãn chữ và `italic`.
    + Sửa **5 khai báo `fontFamily` Kanji** thiếu `Noto Sans JP` hoặc fallback nhầm `, serif` (`KanjiCanvasPad`, `KanjiStrokeAnimator`, `KanjiGrid`, `KanjiDetailModal`, `kanjiQuizStyles`) và bổ sung **`lang="ja"` cho 17 container tiếng Nhật** còn thiếu.
    + Thêm `@media (prefers-reduced-motion: reduce)`, tắt 13 cánh hoa rơi khi đang thi Quiz / Sakura Match / luyện viết Kanji, thay 4 vòng lặp SMIL `<animate>` vô hạn trong `SakuraGarden.jsx`, bỏ `transition: all` và animation lặp vô tận không cần thiết (`streakPulse`, sóng âm animate `height`).
    + Gắn phím tắt bàn phím trên Flashcard (`Space`/`Enter` lật thẻ, `1–4` chấm FSRS, `←/→` chuyển thẻ, `R` phát âm); sửa 11 nhóm `<div onClick>` thiếu `role="button"`/`tabIndex`/`onKeyDown`; xử lý triệt để **129 `!important`** (gỡ các `outline: none !important` đang phá `:focus-visible`), bổ sung focus trap & khóa cuộn nền cho toàn bộ 6 Modal; thay 4 lệnh `window.alert()` bằng thông báo toast.

---

### ⚡ P1.5 (Medium-High): Bộ Test Vitest, Tối Ưu Hiệu Năng React 19 / Bundle, Gia Cố PWA/Sync, Tách God Files & Vá Edge-Case
* **Mục tiêu:** Xây chốt chặn kiểm thử tự động (Vitest), đưa kiến trúc Frontend lên chuẩn hiệu năng & bảo mật sản xuất (production-grade) và gọn sạch trước khi tạm dừng Frontend để tập trung học & triển khai Backend Java Spring Boot ở `P2.1`.
* **Các hạng mục triển khai:**
  - **Thiết lập Bộ Kiểm Thử Tự Động Vitest (`Tier 1–3`):**
    + Cài `vitest` (v4.x), `@testing-library/react`, `@testing-library/user-event`, `happy-dom` kèm `vitest.config.js` riêng (không chạy `pwaPrecachePlugin`, mặc định `node` env chạy `< 1s` cho logic thuần).
    + Phủ tối thiểu **Tier 1 (Critical):** `fsrsAlgo`, `srsAlgo`, `typingValidator`, `stringUtils`, `backupValidator`, `canonicalIds`; **Tier 2 (High):** `apiClient`, `syncService`, `statsUtils`, `FuriganaText` chống ReDoS; **Tier 3 (Integration):** `useQuizEngine`, `useAudioPlayer`, `useSpeechRecognition`, `Translator`, `BackupRestoreModal`.
  - **Tối ưu Bundle Size (giảm mạnh entry chunk `index-*.js` đang nặng `426.7 kB`):**
    + Tách `src/services/contentService.js` thành `curriculumMetaService.js` nhẹ (~2 KB cho App Shell/Router/Store) và 4 domain services tải động bằng `import()` theo từng route (`vocabService`, `grammarService`, `kanjiService`, `kaiwaService`) để `React.lazy` tách được cả dữ liệu lẫn UI.
    + Tách `manualChunks` trong `vite.config.js` thành `vendor-core` (`react`, `react-dom`, `react-router-dom`, `zustand`) và `vendor-ime` (`wanakana`); bổ sung preload chunk khi hover/focus điều hướng.
  - **Triệt tiêu Re-render diện rộng & Bão ghi `localStorage`:**
    + Chuyển các component từ God Facade Hook `useProgress()` (đang kéo `sync_queue` gây re-render toàn cục và vô hiệu hóa `React.memo` của `GrammarCard`) sang các atomic hooks có sẵn (`useLearnedItemRecord`, `useProgressActions`...).
    + Gộp 6–10 lệnh `set()` rời rạc trong `reviewItem`, `recordKaiwaScore`, `recordKanaPractice` thành **1 lần `set()` nguyên tử** (giảm số lần `JSON.stringify` đồng bộ xuống `localStorage`); đưa `sakura_match_highscores` vào Zustand store (bỏ custom DOM event thủ công và bỏ side-effect ghi `localStorage` trong `loadHighscoresFromStorage`).
    + Chuyển `useAudioPlayer` sang `useSyncExternalStore` trả boolean dẫn xuất (tránh re-render O(N) khi bấm loa); gom `useSpeechRecognition` lên cấp `KaiwaScreen`; giữ ổn định `handleCardClick` cho `React.memo` của `MatchCard`; tách tooltip khỏi lưới 371 ô `StatsHeatmap`; gắn timeout (`AbortSignal.timeout`) cho pipeline dịch đa tầng ở `Translator`.
  - **Gia cố Bảo mật & Độ tin cậy PWA / Sync / Runtime (sẵn sàng cho Backend `P2.1`):**
    + **`public/sw.js` & `vite.config.js`:** Loại trừ `/api/` khỏi Cache-First; đổi kiểm tra host dịch sang `===`; kiểm tra `Content-Type` để **không cache `text/html` vào URL non-navigation** (chống Cache Poisoning với rewrite `vercel.json`); bọc background revalidate trong `event.waitUntil()`; bỏ `ignoreVary: true` cho tài nguyên động; đổi `buildHash` băm theo nội dung tài nguyên root (`index.html`, `manifest.json`, `favicon.svg`). Đổi cơ chế `self.skipWaiting()` + `window.location.reload()` cưỡng bức ở `registerServiceWorker.js` thành banner *"Đã có bản cập nhật mới — Bấm để tải lại"*.
    + **`apiClient.js` & `syncService.js`:** Validate `new URL(baseUrl)` bắt buộc `https:` ở production, chặn `endpoint.startsWith('//')`, dùng `new Headers()` và kiểm tra `Content-Type` trước `.json()`. Đổi `flushSyncQueue` sang **Fail-Closed** (không xóa queue khi thiếu mảng `ackedEventIds` hợp lệ), thêm mutex chống gửi trùng, phân loại lỗi `401/4xx/5xx`, chốt chiến lược vượt trần `500` mục, thu gọn queue khi `RESET` và đồng bộ `SYNC_SCHEMA_VERSION = 3`.
    + **Bảo vệ Runtime (`FuriganaText`, `Speech`, `Audio`):** Chặn Exponential ReDoS $O(2^p)$ trong `FuriganaText.jsx` (`alignKanjiWithKana`); sửa `useSpeechRecognition.js` gọi `clearAllTimers()` đầu `onstart`, dọn `isListeningRef` + null handler trước `abort()` và giới hạn auto-restart; sửa `useAudioPlayer.js` chặn `//evil.com/x.mp3` (`^\/(?!\/)`) và thêm `ー` vào `cleanJapaneseText`.
  - **Vá các Edge-Case Phụ (`P2`):**
    + `statsUtils.js`: dùng hàm Kana đơn điệu (hết tụt 26 điểm ở mốc 30 từ và không thưởng khi `correctKana === 0`), thay `typeof val === 'number'` bằng `Number.isFinite` cho `kaiwaScores`.
    + `SakuraMatchScreen.jsx` & `MatchHighscoreModal.jsx`: so điều kiện thắng với `cards.length / 2` (tránh bất khả thắng với bài `< 10` từ), chống gian lận đồng hồ khi chuyển tab và dùng chung `DIFFICULTY_CONFIG` từ `matchUtils.js`.
    + `QuizScreen.jsx` & `useQuizEngine.js`: giữ bộ lọc `onlyDue` khi còn 1–3 từ đến hạn, clamp `quizLength >= 1`, đồng bộ `isAnswerCorrect` với `customIsCorrect`.
    + `KanjiCanvasPad.jsx`: chuyển sang Pointer Events (tránh bắn đúp `onFinishStroke` trên mobile) và `ctx.setTransform` theo DPR.
    + `fsrsAlgo.js`, `stringUtils.js`, `soundEffects.js`, `ErrorBoundary.jsx`, `manifest.json`: giữ `Hard < Good` khi `elapsedDays === 0` sau `Again`, validate `weights.every(Number.isFinite)`, không tăng `lapses` thẻ `new`, sửa `formatIntervalVi(364)`; thêm `～` (U+FF5E) và tránh đổi `母です` ➔ `はわです` trong `stringUtils.js`; thêm `.catch()` cho `ctx.resume()` trong `soundEffects.js`; ẩn `error.message` ở production trong `ErrorBoundary.jsx`; bỏ khóa `"orientation": "portrait"` trong `public/manifest.json`.
  - **Tách God Files & Dọn Dead Code:**
    + Tách các file quá tải trách nhiệm: `src/store/progressStore.js` (1.190 dòng ➔ `migrations/canonicalMigration.js`, `utils/backupValidator.js`, `utils/streakUtils.js`), `src/styles/sakura.css` (1.310 dòng, **82 `!important`** ➔ `sakura-core.css` + CSS riêng từng lazy screen), `Translator.jsx` (873 dòng ➔ `translationService.js` + `useTranslator.js`), `MistakeVaultModal.jsx` (766 dòng), `KanaScreen.jsx` & `SakuraMatchScreen.jsx` (tách engine hook + play view), `VocabScreen.jsx`, `BackupRestoreModal.jsx`, `App.jsx`.
    + Xóa dead code đã kiểm chứng: `calculateSM2` trong `src/utils/srsAlgo.js` (chỉ giữ hàm ngày hoặc đổi thành `dateUtils.js`), ~20 `export` thừa nội bộ (gồm 4 hàm async chưa gọi trong `src/services/`), các CSS selector/keyframe chết (`.kaiwa-category-chip`, `.jp-text` trùng, `@keyframes fadeIn`, lời gọi `@keyframes pulse` không tồn tại), cập nhật `"version"` trong `package.json` và dọn `ignorePatterns` cũ trong `.oxlintrc.json`.
  - **Cột mốc Git chốt nền tảng Frontend:** *Hoàn thành `P1.3 ➔ P1.5` ➔ Merge `project-update-temp` về `main` trước khi chuyển sang giai đoạn Backend `P2.1`.*

---

### ☕ P2.1 (High): Chuyển Đổi Kiến Trúc Fullstack Với Backend Java Core & Spring Boot 3
* **Mục tiêu:** Chuyển đổi từ mô hình Standalone Frontend sang hệ thống **Fullstack Client-Server Doanh nghiệp (Enterprise Architecture)**, lấy Java làm nền tảng xử lý logic và cơ sở dữ liệu quan hệ lưu trữ đám mây.
* **Kiến trúc Phân tầng & Công nghệ:**
  - **Tầng Java Core Engine:**
    + Ứng dụng triệt để OOP, Design Patterns (Strategy Pattern cho AI Hints, State Pattern cho phiên chơi Wordle).
    + Sử dụng **Java Collections (`HashMap`, `ArrayList`, `HashSet`)** và Stream API để thuật toán xác thực từ điển và so khớp màu Wordle đạt độ phức tạp $O(1)$ siêu tốc.
  - **Tầng RESTful Controller & Spring Security:**
    + Xây dựng RESTful API chuẩn mực:
      - `POST /api/v1/progress/sync`: Đồng bộ cây Bonsai, chuỗi Streak, lịch sử **FSRS-4.5** và Sync Queue (`SYNC_SCHEMA_VERSION = 3`) lên đám mây.
      - `POST /api/v1/wordle/guess`: Nhận từ đoán, kiểm tra từ điển và trả về mảng trạng thái màu.
      - `GET /api/v1/wordle/hint`: Gọi an toàn sang Gemini API lấy gợi ý bí mật.
      - `GET /api/v1/wordle/leaderboard`: Lấy bảng vàng thành tích theo thời gian.
      - `POST /api/v1/translate` *(tùy chọn proxy)*: Thay thế gọi trực tiếp Google/MyMemory qua GET query string từ trình duyệt để bảo vệ quyền riêng tư và chống chặn 429.
    + Bảo mật xác thực người dùng bằng **Spring Security 6 + Refresh Token trong Cookie (`HttpOnly; Secure; SameSite=Lax`) kết hợp Access Token JWT ngắn hạn giữ trong RAM** (không lưu JWT dài hạn trong `localStorage`).
    + **Nối dây tầng Frontend Async đã chuẩn bị từ `P1.1`:** Kích hoạt `apiClient.js` (kèm timeout & cập nhật CSP `connect-src`), gắn trigger cho `flushPendingSync` (`sync_queue`), và chuyển dần các điểm gọi đồng bộ `*Sync()` còn lại (Route Guards ở `App.jsx`, `Kana`, `SakuraMatch`, `statsUtils`) sang tải động từ API PostgreSQL.
  - **Tầng Lập lịch Tự động (Cronjob Task Scheduler):**
    + Sử dụng `@Scheduled(cron = "0 0 0 * * ?")` để đúng 00:00 hằng ngày tự động bốc từ bí mật mới cho Wordle, xác thực qua Blacklist và đẩy vào CSDL.
  - **Tầng Cơ sở Dữ liệu & Caching (Persistence Layer):**
    + Chuyển đổi toàn bộ dữ liệu tĩnh (`src/data/*.js`) thành CSDL quan hệ **PostgreSQL / MySQL** qua **Spring Data JPA / Hibernate**.
    + Tích hợp **Redis Caching** để lưu trữ bảng xếp hạng thời gian thực (Redis Sorted Sets) và phiên đấu phòng bạn bè với độ trễ cực thấp.

---

### 🌸 P2.2 (Medium): Đấu Trường Trí Tuệ Kotoba Wordle (言葉ワードル - Kết Nối Backend P2.1)
* **Mục tiêu:** Tạo minigame giải đố từ vựng mỗi ngày gây nghiện cao, rèn luyện tư duy suy luận từ vựng và mặt chữ Kana/Kanji kết hợp bảo mật chống gian lận tuyệt đối dựa trên hạ tầng **Backend + Cronjob 00:00 + Redis từ P2.1**.
* **Độ dài Ký tự & Quy tắc Đoán (Chốt dải từ 2 đến 5–6 ký tự):**
  - **Bỏ hẳn từ 1 ký tự:** Triệt tiêu hoàn toàn vì không thể áp dụng luật màu Wordle (không có màu vàng suy luận vị trí).
  - **Từ 2 ký tự (`ねこ`, `いぬ`, `やま`...):** Chế độ Khởi động / Tân thủ (Warm-up Mode), giới hạn số lượt đoán xuống còn **3 – 4 lượt** để tăng độ kịch tính.
  - **Từ 3 – 5 ký tự (`さくら`, `せんせい`, `あさごはん`...):** Dải vàng chuẩn mực cho Thử thách Ngày (Daily Challenge), tối ưu hoàn hảo cho màn hình điện thoại, chuẩn **6 lượt đoán**, đổi đề vào 00:00 hằng ngày nhờ Cronjob P2.1.
  - **Từ 6 ký tự (Tối đa):** Dành cho từ mượn Katakana hoặc động từ chia thể lịch sự.
* **Huy Hiệu Nhận Diện Thể Loại Chữ & Tự Đồng Bộ Bàn Phím (Script Type Indicator):**
  - Trước khi chơi, hệ thống ghim huy hiệu rõ ràng trên đầu bảng: `🌸 Hiragana (Từ thuần Nhật)`, `🔷 Katakana (Từ mượn / Ngoại lai)`, hoặc `🈸 Kanji (Hán tự N5)`.
  - **Tự động chuyển đổi bàn phím ảo:** Khi đề bài là Katakana, bàn phím tự đổi toàn bộ mặt chữ sang Katakana để người chơi định hình ngay và không bị gõ nhầm bảng chữ cái.
* **Bàn phím Lai & Gợi ý Biến âm kiểu Nhắn tin (Hybrid IME Input):**
  - *Gõ phím vật lý:* Gõ Romaji tự chuyển Kana (WanaKana), kèm **Thanh gợi ý nổi (Candidate Bar)** ngay dưới ô nhập để chọn nhanh trường âm (`ああ`, `ー`), âm ngắt (`っ`), hoặc biến âm.
  - *Bàn phím ảo trên màn hình:* Các phím đổi màu theo kết quả (Xanh lá = Đúng chữ & đúng vị trí, Vàng = Đúng chữ nhưng sai vị trí, Xám = Không có trong từ). Chạm hoặc giữ vào phím (như `あ`) sẽ bung popover bong bóng chọn `[あ] [ああ] [ぁ]`, phím `か` bung `[か] [が]`, phím `は` bung `[は] [ば] [ぱ]`.
* **Hệ thống Lọc Nội dung (Content Moderation):**
  - *Tách biệt hoàn toàn:* Bộ từ điển tra cứu của web giữ nguyên 100% (cho phép tra cứu cả từ lóng, tiếng chửi thề để phục vụ học tập/phim ảnh).
  - *Blacklist độc quyền Wordle:* Bộ lọc chặn toàn bộ từ bậy/tục tĩu không bao giờ được chọn làm từ bí mật.
  - *Chống lặp:* Thuật toán đảm bảo từ của ngày không lặp lại trong vòng 30 – 60 ngày.
* **Trợ lý AI Gợi ý Thông minh (Secure AI Hint):**
  - Khi còn $\le 3$ lượt đoán, người chơi có thể kích hoạt gợi ý AI.
  - Backend P2.1 giấu kín từ bí mật, gọi Gemini API sinh gợi ý ngữ cảnh (Từ loại, Chủ đề, Ý nghĩa tóm tắt bằng tiếng Việt/Anh) mà **không lộ chữ cái**.
* **Cơ chế Chống Gian Lận & Đua Top (Anti-Cheat & Fair Play):**
  - *Bảo mật Server-Side:* Frontend không biết từ bí mật; Backend chịu trách nhiệm so màu và trả kết quả.
  - *Phạt chuyển tab (Page Visibility API):* Out tab quá 2s để tra từ điển sẽ tiếp tục tính giờ phạt với hệ số cao hoặc xử thua để bảo đảm tính công bằng.
  - *Chặn sao chép:* Khóa sự kiện `Ctrl + V` trên ô nhập.
  - *Bảng vàng & Phòng đấu bạn bè:* Lưu trên **Redis Sorted Sets (P2.1)**, tính điểm kết hợp lượt đoán và thời gian hoàn thành (giây), hỗ trợ tạo mã phòng cùng thi đấu real-time.
* **Giao diện & Đa ngôn ngữ:**
  - Kích hoạt công tắc chuyển chế độ **Sáng / Tối (`Dark/Light mode`)** theo hệ thống (`prefers-color-scheme`) hoặc thủ công trong `settingsStore.js`, tận dụng trực tiếp hệ Design Tokens `[data-theme="dark"]` đã dựng sẵn từ **`P1.4a`** (`DESIGN.md` + `src/styles/tokens.css`).
  - Song ngữ giao diện **Việt – Anh (VI / EN)**.

---

### 📚 P2.3 (Medium): Mở Rộng Giáo Trình Lên Dekiru Nihongo Sơ Trung Cấp (JLPT N4)
* **Mục tiêu:** Đưa người học tiến thẳng từ N5 lên N4 sau khi hoàn thành 15 bài đầu.
* **Nội dung mở rộng:**
  - 15 bài học tiếp theo (**Bài 16 đến Bài 30**) của giáo trình Dekiru Nihongo Sơ Trung cấp.
  - Bổ sung thêm ~1.000 từ vựng N4, 60 mẫu ngữ pháp phức hợp (thể bị động, sai khiến, tôn kính ngữ, khiêm nhường ngữ).
  - Tận dụng 100% cấu trúc giao diện và các phân hệ hiện có (Dashboard, Canvas, Quiz Orchestrator, Sakura Match) thông qua tầng `src/services/` (từ P1.1) mà không phải viết lại code giao diện.

---

### 🎙️ P3.1 (Normal): Phòng Hội Thoại Nhập Vai Tình Huống Gemini AI (Roleplay Scenarios)
* **Mục tiêu:** Tạo môi trường giao tiếp mở không theo kịch bản có sẵn, giúp học viên rèn luyện phản xạ sinh tồn tại Nhật Bản.
* **Các bối cảnh nhập vai thực tế (Scenarios):**
  1. *Quán ăn Shinjuku:* Bác chủ quán ramen chào hỏi, hỏi đi mấy người, hỏi khẩu vị (đậm/nhạt), topping.
  2. *Ga tàu Tokyo:* Nhân viên nhà ga hướng dẫn cách mua vé Suica, đổi tuyến Yamanote line.
  3. *Cửa hàng tiện lợi (Konbini):* Nhân viên hỏi có cần hâm nóng cơm hộp, lấy túi nilong hay đũa không.
  4. *Khách sạn truyền thống Ryokan:* Lễ tân hướng dẫn giờ tắm onsen và giờ ăn tối Kaiseki.
* **Cơ chế kỹ thuật:**
  - Gọi **Google Gemini API** (model hiện hành cấu hình qua biến môi trường phía server, vd `gemini-2.5-flash`) **thông qua Spring Boot Backend Proxy từ `P2.1`** (`POST /api/v1/roleplay/chat`) kèm rate limiting theo tài khoản — **tuyệt đối không lưu API Key trong trình duyệt (`localStorage`)**.
  - Hộp phản hồi thông minh:
    + Câu đối đáp tiếng Nhật của nhân vật ảo kèm nút loa 🔊 nghe phát âm chuẩn.
    + Nhận xét cách nói của học viên: phân tích ngữ pháp nhẹ nhàng và gợi ý cách dùng từ chuẩn người Tokyo.

---

### 🎵 P3.2 (Low / R&D): Trực Quan Hóa Cao Độ Ngữ Điệu Tiếng Nhật (Pitch Accent F0 Visualizer)
* **Mục tiêu:** Khắc phục triệt để điểm yếu "nói tiếng Nhật bằng phẳng như tiếng Việt", giúp học viên phát âm đúng cao độ trầm bổng chuẩn Tokyo (*Atamadaka, Nakadaka, Odaka, Heiban*).
* **Cơ chế kỹ thuật:**
  - Tích hợp Web Audio API `AudioContext` và `AnalyserNode` trực tiếp trên trình duyệt.
  - Trích xuất đường cong tần số cơ bản (**F0 Fundamental Pitch Contour**).
  - Vẽ biểu đồ đường lượn sóng so khớp trực tiếp giữa giọng học viên và giọng mẫu của người Nhật:
    + Màu xanh lá: Trầm bổng đúng nhịp điệu.
    + Màu cam: Nhấn lệch âm tiết (ví dụ: nhấn nhầm từ `Ame` mưa sang kẹo).

---

## 🛡️ Tiêu Chuẩn Kỹ Thuật Đã Đạt Được Đến Hiện Tại
- **Framework:** React 19.2 + React Router 7 + Vite 8.3 (Rolldown Rust Bundler).
- **Linter:** Oxlint đạt **0 warnings, 0 errors** trên toàn bộ 86 files.
- **Build:** 119 modules biên dịch dưới 1 giây (đã tách riêng `vendor.js`, `index.js` và code-splitting theo màn hình).
- **State Management:** Zustand 5.0 với Atomic Selectors + `useShallow` + Persist `v3` & Offline Sync Queue.
- **Memory Engine:** FSRS-4.5 (`Stability`, `Difficulty`, `Retrievability`) tương thích ngược 100% dữ liệu SM-2 cũ.
- **IME:** WanaKana 5.3 chuẩn hóa 100% quốc tế.
