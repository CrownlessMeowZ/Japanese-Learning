# 🌸 Kế Hoạch Kỹ Thuật Tổng Thể & Lộ Trình Tiến Hóa Tương Lai (Nihongo Master Roadmap)

> [!NOTE]
> **Định hướng & Quy ước Roadmap:** Dự án vận hành theo mô hình **Offline-First PWA 4 tầng** (React 19.2 + React Router 7 + Async Services `src/services/` + Cỗ máy trí nhớ **FSRS-4.5** + Zustand `persist v3` & **Offline Sync Queue**). Tài liệu này chỉ theo dõi **các cột mốc sắp triển khai (`P1.4 ➔ P3.2`)** — mỗi khi hoàn tất một mốc, mục đó sẽ được gỡ khỏi roadmap và cập nhật vào `README.md` (lịch sử chi tiết lưu trong `git log`).

---

## 🗺️ Lộ Trình Tiến Hóa Sắp Tới (P1.4 ➔ P3.2)

```mermaid
flowchart TD
    Baseline["✅ NỀN TẢNG HIỆN TẠI (Đã hoàn thành P0.1 ➔ P1.3)<br/>15 bài Dekiru Nihongo N5 (965 từ, 65 ngữ pháp, 60 Kaiwa, 60 Kanji, 237 Kana)<br/>BrowserRouter • Async Services • FSRS-4.5 • Zustand v3 • CSP/HSTS/COOP & Safe Storage • MIT LICENSE & Synced Docs"]

    subgraph Milestone_Next["🚀 CÁC GIAI ĐOẠN SẮP TRIỂN KHAI (P1.4 ➔ P3.2)"]
        P14["P1.4 (High): Design System, UI/UX Unslop, Vitest Tier 1 & Sửa Bug Tương Tác (5 đợt)<br/>• P1.4a (Nền + Test): Vitest Tier 1 (pure utils + data integrity), DESIGN.md + tokens.css (Washi/Sumi #be185d AA), chuẩn hóa CSS primitives, Favicon/PWA, lucide-react, ModalShell + Toast<br/>• P1.4b (Shell/Hub): Header 1 hàng, Furigana dịu, gỡ Splash 4.5s, Welcome/Dashboard chống tràn 320px & lessonMeta, 3 Global Modals + tách UI/CSS cuốn chiếu<br/>• P1.4c (Học bài): Vocab/Flashcard vá Quên→xanh + bỏ height cứng + Popover ⓘ, Grammar collapse, Kaiwa mic singleton + tách CSS<br/>• P1.4d (Đấu trường): Quiz Dừng/loa/Dictation/touch targets, Kana 5 cột + tô đáp án, Kanji CJK/lang + Pointer/ghostChar/vector Undo + tách UI/CSS<br/>• P1.4e (Game/Stats/Dịch): SakuraMatch mobile 20 thẻ + Esc, StatsHeatmap auto-scroll/tooltip + Bonsai tách SVG, Translator badge/disabled/history + tách service/hook"]
        P15["P1.5 (Medium-High): Vitest Tier 2–3, Tối ưu Bundle/Re-render, Gia cố PWA/Sync/Runtime, Store Refactor & CI<br/>• Vitest Tier 2–3, tách dữ liệu khỏi main bundle (433 kB) + lazy statsUtils + sửa useAsyncService, atomic hooks, gộp set() & QuotaExceededError Toast<br/>• Gia cố sw.js (App Shell precache, LRU, chống cache HTML 200, /api/, waitUntil), apiClient (RAM JWT + HttpOnly Cookie + timeout), syncService Fail-Closed, logActivity guard, gom 4 chỗ bypass useAudioPlayer<br/>• Tách progressStore (1.420 dòng), hợp nhất 4 nơi dateUtils, sửa export_grammar.py, vá logic P2, dọn dead code & thêm GitHub Actions CI"]
        P21["P2.1 (High): Backend Fullstack Java Core & Spring Boot 3<br/>• Java Core Engine, Spring Security 6 (HttpOnly Refresh Cookie + RAM Access JWT), PostgreSQL/MySQL, Redis<br/>• API /api/v1/progress/sync (FSRS-4.5), proxy Dịch/AI an toàn, Cronjob 00:00, nối apiClient + gỡ *Sync()"]
        P22["P2.2 (Medium): Đấu Trường Trí Tuệ Kotoba Wordle (言葉ワードル)<br/>• Đoán từ 2-6 ô theo ngày, Bàn phím lai IME + Popover biến âm, AI Hint bảo mật qua Backend P2.1<br/>• Kết nối Cronjob 00:00 + Redis Sorted Sets (P2.1) & bật toggle Dark/Light Mode từ tokens.css (P1.4a)"]
        P23["P2.3 (Medium): Mở rộng Giáo trình JLPT N4 (Bài 16–30)<br/>• Bổ sung 15 bài học tiếp theo (~1.000 từ vựng N4, 60 ngữ pháp phức hợp)"]
        P31["P3.1 (Normal): Phòng Hội Thoại Nhập Vai Tình Huống Gemini AI<br/>• Nhập vai quán ăn, ga tàu, konbini, ryokan qua Spring Boot Backend Proxy (P2.1, không lộ API Key ở client)"]
        P32["P3.2 (Low / R&D): Trực Quan Hóa Cao Độ Ngữ Điệu (Pitch Accent F0 Visualizer)<br/>• Trích xuất tần số cơ bản F0 qua Web Audio API AnalyserNode"]
    end

    Baseline --> P14
    P14 --> P15
    P15 --> P21
    P21 --> P22
    P22 --> P23
    P23 --> P31
    P31 --> P32
```

---

## 📌 CHI TIẾT 7 GIAI ĐOẠN SẮP TRIỂN KHAI (P1.4 ➔ P3.2)

### 🎨 P1.4 (High): Design System (`DESIGN.md` + Tokens), Nâng Cấp UI/UX Chuẩn `unslop`, Vitest Tier 1 & Sửa Bug Tương Tác
* **Mục tiêu:** Dứt điểm toàn bộ cải tạo UI/UX, xóa "mùi AI" (`unslop`), tách cuốn chiếu các God File UI/CSS ngay trong từng đợt để chống double-churn, dựng lưới test Vitest Tier 1 sớm và sửa triệt để mọi lỗi tương tác/A11y/mobile trên 14 màn hình & 6 modal trước khi sang `P1.5` (Engineering) và `P2.1` (Backend).
* **Thứ tự triển khai bắt buộc (5 đợt từ gốc đến ngọn `P1.4a ➔ P1.4e`):**
  - **Đợt 1 — `P1.4a`: Nền tảng Design System, Chốt chặn Vitest Tier 1, Brand, Vector Icons & `ModalShell` *(làm trước làm chuẩn toàn app)***
    + **Chốt chặn Vitest Tier 1 sớm (`< 1s`, chạy song song/đầu `P1.4a`):** Cài `vitest` (v4.x) kèm `vitest.config.js` riêng (không chạy `pwaPrecachePlugin`, mặc định `node` env); phủ **Tier 1 (Pure Logic & Data Integrity):** `fsrsAlgo`, `srsAlgo`/`dateUtils`, `typingValidator`, `stringUtils`, `backupValidator`, `canonicalIds` và **test toàn vẹn 6 file `src/data/*.js`** (trùng Canonical ID, `lessonMeta` lệch `vocabularyData`, field bắt buộc) để bảo vệ khi sửa logic tương tác ở `P1.4c–e`. *(Tier 2–3 hooks/UI chạy ở `P1.5` sau khi UI ổn định.)*
    + **Design Spec, Tokens & Chiến lược thống nhất Styling (`DESIGN.md` + `src/styles/tokens.css`, kéo từ `P2.2`):** Lập `DESIGN.md` ở gốc dự án theo chuẩn `design-spec` và hướng `unslop` **Washi & Sumi**; tạo `src/styles/tokens.css` khai báo `:root` (Light *Washi*) và `[data-theme="dark"]` (Dark *Sumi* cho `P2.2`); **hạ màu accent `#e91e8c` (4.18:1 — fail AA) sang `#be185d` (`5.84:1` trên nền `#fdfbf7`)**; chốt 3 cấp chữ neutral, lưới `4px`, nested radius, 1 easing curve `cubic-bezier(0.22, 1, 0.36, 1)`. **Thống nhất 5 mô hình styling hiện tại** (29 `const styles = {}`, 2 `*Styles.js`, 5 CSS, inline JSX, mượn class chéo) cùng 5 kiểu nút Back / 4 kiểu Primary CTA về **bộ CSS primitives dùng `tokens.css`**; áp dụng nguyên tắc **tách cuốn chiếu CSS riêng từng màn hình** xuyên suốt `P1.4b–e` (không nhồi thêm vào `sakura.css` 1.351 dòng; chỉ cân nhắc gỡ `style-src 'unsafe-inline'` ở `vercel.json` sau khi migrate sạch 100% inline styles).
    + **Typography, Contrast, A11y & CSS Hygiene:** Dọn 4/6 biến chết & `.jp-text` trùng ở `src/App.css`, bỏ tải dư weight `800/900` ở `index.html`, bật `font-variant-numeric: tabular-nums` cho toàn bộ đồng hồ/điểm/bộ đếm, thêm `@media (prefers-reduced-motion: reduce)`, nâng tương phản chữ phụ (`#a0aec0`, `#94a3b8`, `#888` ➔ `>= 4.5:1`), hạ lạm dụng `weight 800–900` / uppercase tracked / italic chữ Nhật, xử lý triệt để **129 `!important`** (gỡ `outline: none !important` phá `:focus-visible`) và bỏ `transition: all`. **Quy chuẩn A11y toàn app:** bổ sung global `:focus-visible` cho cả `<button>`, `<input>`, `<textarea>`, `aria-live="polite"` cho Toast/feedback, và áp dụng checklist bắt buộc `lang="ja"`, `aria-label` (icon-only buttons/`<textarea>`/SVG/Canvas), `type="button"` xuyên suốt `P1.4b–e`.
    + **Brand & PWA Icons:** Thay `public/favicon.svg` (tia sét tím mặc định của Vite) bằng **1 SVG Hoa Sakura 5 cánh phẳng tối giản** (dùng chung Logo Header); bỏ emoji `<title>`; bổ sung PNG PWA (`192x192`, `512x512`, `apple-touch-icon`), cập nhật `public/manifest.json` **(kéo từ `P1.5`: bỏ luôn khóa `"orientation": "portrait"`)** và **regex loại trừ PNG trong `vercel.json`**.
    + **Vector Icon System:** Cài `lucide-react` (`16–18px`, `strokeWidth 1.5–1.75`, màu `currentColor`) kết hợp glyph `Noto Sans JP` (`あ` cho Kana, `漢` cho Kanji) thay thế ~150+ emoji và lược bỏ 30–40% icon trang trí thừa.
    + **`ModalShell` & Toast Dùng Chung:** Dựng `ModalShell` chuẩn (`createPortal`, `Esc`, khóa cuộn nền, **focus trap + trả focus về nút mở khi đóng**, sửa lỗi `sakuraFadeOnly` trượt backdrop 6px, nút đóng `>= 36×36px` có `aria-label`, bóng đổ trung tính) để áp dụng cho toàn bộ 6 Modal; thay 4 lệnh `alert()` (`KanaScreen`, `Translator`) bằng toast/inline feedback.
  - **Đợt 2 — `P1.4b`: App Shell, Điều hướng, Onboarding, Dashboard & Global Modals *(tách gọn `App.jsx`, `BackupRestoreModal.jsx`, `MistakeVaultModal.jsx` & `sakura-core.css` ngay khi chạm)***
    + **Sticky Header (`App.jsx`) & `FuriganaSwitch` / `FuriganaText`:** Thu gọn Header 11 pill thành 1 hàng gọn + menu mobile (bỏ nút `Trang Chủ` thừa logo & `✨ Intro`, đổi Brand logo sang `<button>`/`<Link>`, dừng `streakPulse`, tắt 13 cánh hoa rơi khi đang học/thi); **bỏ `key={location.pathname}` trên wrapper `<Routes>`** (dùng cơ chế reset nội bộ ở `ErrorBoundary` để tránh remount toàn cây route khi chuyển `:lessonId`); tách shell/navigation gọn khỏi `App.jsx` & trích `sakura-core.css` khỏi `sakura.css`. Nâng nút `ⓘ` trên `FuriganaSwitch` lên `>= 32px`, chuyển nút gạt từ `left` sang `transform: translateX()`, chống tràn mép trái popover, bổ sung `aria-expanded`/`aria-controls`/`Escape`; dịu hóa `<rt>` trong `FuriganaText.jsx` từ hồng gắt `#e91e8c` `700` sang màu neutral secondary `500`.
    + **Onboarding (`SplashScreen`, `WelcomeScreen`) & `Dashboard`:** Gỡ màn hình chờ giả 4,5 giây (`SplashScreen` + 25 cánh hoa), chuyển Kotowaza thành 1 thẻ nhỏ không chặn thao tác; tái cấu trúc Hero `WelcomeScreen` (bỏ badge all-caps, 4 shortcut lặp Header và các claim chưa kiểm chứng `"giảm 25%"` / `"trên 90%"`, giữ 1 CTA chính + 1 CTA phụ có `:hover` thật + product preview, **sửa lỗi hardcode sai chủ đề Bài 5** bằng `lessonMeta`, đổi `lessonChip` sang `<button>`); xóa 5 nút lặp ở banner `Dashboard`, **sửa chữ `"Minna no Nihongo"`**, hiển thị tiêu đề chủ đề thật từ `lessonMeta`, làm nổi bật duy nhất 1 bài đang học thay vì 15 nút `🚀 Vào Bài Học` gradient phát sáng giống nhau, đổi `<div onClick>` sang `<button>`, **bọc `ErrorBoundary` riêng quanh lazy `MistakeVaultModal`**; **vá lỗi tràn ngang trên màn hình 320–359px** (`minmax(min(100%, 280px), 1fr)` cho `WelcomeScreen` & `Dashboard`).
    + **Global Modals & Error (`LessonModal`, `BackupRestoreModal`, `MistakeVaultModal`, `ErrorBoundary`):** Bỏ 5 màu cầu vồng & hover nảy ở `LessonModal` (đồng thời chỉ bind `keydown` khi `lessonId` đang mở); thêm nút **`Hủy`** cho xác nhận xóa 2 bước, ẩn dòng kỹ thuật `syncQueue`, **bỏ gọi trùng `validateAndSanitizeBackup` 2 lần** & tách gọn sub-view/CSS ở `BackupRestoreModal`; tăng contrast nút xóa `#cbd5e0` tàng hình, đổi thẻ cứu hộ sang `<button>`, phím tắt `Space`/`1`/`2`, rõ `disabled`/`:hover`, **bỏ re-heal trùng `healMistakeVault`** & tách `MistakeListView`/`MistakePracticeView` + CSS ở `MistakeVaultModal`; bỏ emoji `🌸` & copy `"Ôi!"`, thêm `:hover` và **(kéo từ `P1.5`) ẩn `error.message` ở production** tại `ErrorBoundary`.
  - **Đợt 3 — `P1.4c`: Luồng học trong bài (`Vocab/Flashcard`, `Grammar`, `Kaiwa`) *(tách gọn `VocabScreen.jsx` & CSS riêng từng màn hình)***
    + **`VocabScreen` & `Flashcard`:** Vá bug bấm *Quên* vẫn hiện chip xanh `✓ Đã thuộc • 100%` và `Nhớ 100% • S:0d` ➔ đổi sang nhãn tiếng Việt tự giải thích (`Học lại • <1 ngày ⓘ` / `Nhớ 49% • 6 ngày ⓘ`); rút gọn `categoryBadge` (`Mục 1.1 ⓘ`); gắn Floating Popover `[ ⓘ ]` (không tràn viền mobile/desktop) giải thích gộp cả **chủ đề mục, độ nhớ FSRS và cách tính 4 nút dự báo ngày**; sửa mặt trước `Flashcard` tôn trọng nút tắt Furigana, **bỏ `height: 336px` cố định** (chuyển `minHeight` chống cắt chữ nghĩa dài trên mobile), đổi `<div onClick>` sang keyboard/button, hết chớp chữ do swap ở `150ms` giữa animation `550ms`, bỏ lặp bộ đếm 3 lần, gắn phím tắt (`Space`/`Enter` lật, `1–4` chấm FSRS, `←/→` chuyển thẻ, `R` nghe lại) kèm keycaps; nâng nút loa list lên `>= 36px` có state `isPlaying`, thêm `:disabled` rõ cho `navBtn`, đủ `type="button"` & `aria-label`, click thẻ mở đúng Flashcard, thêm nút xóa search và tách gọn sub-view/CSS của `VocabScreen`.
    + **`GrammarScreen` & `GrammarCard`:** Bỏ 4 tín hiệu xanh lá chồng nhau (thống nhất chữ `Đã hiểu`), đưa `<h1>` & nghĩa Việt về neutral để `Công thức` (sentence case) làm 1 điểm nhấn; thêm bộ đếm tiến độ + thu gọn/lọc mẫu đã hiểu; thêm `flexShrink: 0`, `type="button"` & `aria-label` cho nút loa và tùy chọn nghe chậm `0.5x`.
    + **`KaiwaScreen` & `KaiwaCard`:** Đồng bộ bảng màu chung toàn app (xóa `.kaiwa-category-chip` chết) và tách `kaiwa.css` thay thế 39 khối inline style; gom `useSpeechRecognition` lên cấp `KaiwaScreen` (bật mic thẻ B tự ngắt thẻ A); thay lời gọi `@keyframes pulse` không tồn tại bằng live status indicator thực; hiển thị điểm cao nhất đã lưu từ `kaiwa_scores`; bỏ `userSelect: 'none'`; đặt `alignItems: 'start'` và **vá tràn ngang 320px** (`minmax(min(100%, 280px), 1fr)`) cho grid; gom cảnh báo Brave thành 1 banner đóng được + đồng bộ tìm kiếm không dấu & nút reset bộ lọc.
  - **Đợt 4 — `P1.4d`: Đấu trường Luyện tập (`Quiz`, `Kana`, `Kanji & Shodō`) *(tách gọn `KanaScreen.jsx` + CSS riêng cho Kana/Kanji/Quiz)***
    + **`Quiz` (`QuizScreen`, `QuizConfigView`, `QuizChoiceView`, `QuizDictationView`, `QuizTypingInput`):** Gọn hóa `QuizConfigView` & sửa copy nút `Ôn tập tự do` đúng số câu thực chạy; thêm nút **Dừng/Quay lại** lúc đang làm bài (`QuizScreen`); đổi lưới `QuizChoiceView` sang 1 cột mobile + tách nút loa thành flex trailing slot không đè chữ + thêm phím tắt `1–4`/`Enter`; gỡ `quiz-pulse-anim` & 7 sóng âm giả animate `height`, xóa khối đáp án bị lặp 2 lần sau khi nộp Dictation; ở `QuizTypingInput`, cho phép đóng lại nút `Gợi ý`, nâng touch target nút `ー` & `✕` lên `>= 36px` và chuyển inline styles sang `quiz.css`; bổ sung `lang="ja"` trên cả 4 views của Quiz.
    + **`Kana` (`KanaScreen`, `KanaMatrixView`, `KanaQuizSetup`, `KanaQuizMultipleChoice`, `KanaSpeedTyping`, `KanaResultsModal`):** Chuyển `KanaMatrixView` sang lưới **5 cột cố định** chuẩn Ngũ thập âm (`a-i-u-e-o`), đổi 130 ô thành `<button>` có hover/trạng thái đang phát & bỏ 130 emoji `🔊` lặp; đổi `<div onClick>` ở `KanaQuizSetup`/`KanaResultsModal` sang `<button>`, **truyền state đáp án vào `KanaQuizMultipleChoice` để tô màu đúng/sai ngay trên nút**; sửa copy `"104 âm"` & bug chế độ `both` sinh dư 23 hiragana ngoại lai (`ゔぁ`...); ẩn nút nghe lộ đáp án khi đang thi nhận diện mặt chữ; bỏ nested scroll Setup, giữ focus ring & **tránh `autoFocus` tự bật bàn phím ảo che đề trên mobile** ở `KanaSpeedTyping`; bổ sung `lang="ja"`, bỏ index `key` trên danh sách động, làm rõ tên `KanaResultsModal` (render inline) và tách `useKanaQuiz` + `kana.css` khỏi `KanaScreen.jsx`.
    + **`Kanji` & `Shodō` (`KanjiScreen`, `KanjiGrid`, `KanjiDetailModal`, `KanjiCanvasPad`, `KanjiStrokeAnimator`, `KanjiQuiz*`):** Sửa **5 khai báo `fontFamily` Kanji** thiếu `Noto Sans JP` hoặc fallback `, serif` / `weight 900` (`KanjiCanvasPad`, `KanjiStrokeAnimator`, `KanjiGrid`, `KanjiDetailModal`, `kanjiQuizStyles`) và bổ sung **`lang="ja"` toàn bộ container tiếng Nhật**; đưa `KanjiCanvasPad` về giấy Washi + Pointer Events (`setPointerCapture`, `ctx.setTransform` DPR) hỗ trợ **nét chấm ngắn** & đếm nét, **nâng tương phản `ghostChar` (từ `#fbcfe8` ~1.4:1 sang neutral đủ rõ)**, **chuyển Undo sang lưu vector strokes** (thay 16 ảnh PNG base64 `toDataURL()`) và thêm `role="img"`/`aria-label`; nâng `KanjiStrokeAnimator` có `stroke-dashoffset` + đánh số điểm bắt đầu `1,2,3...` + bước từng nét; thêm nút **`Chữ trước / Chữ sau`**, **vá tràn ngang 320px** (`minmax(min(100%, 280px), 1fr)`) & nâng touch target `✕`/`miniSpeaker` trong `KanjiDetailModal`; **sửa mất viền 4 nút đáp án `KanjiQuizPlayView`** (tách khỏi `.kana-choice-btn`), thêm disabled style nút Start, phát âm cả khi sai, phím tắt `1–4`/`Enter`, sửa index `key` và bỏ tự đánh dấu "Đã thuộc" chỉ sau 1 lần đoán trắc nghiệm đúng; đổi `<div onClick>` ở `KanjiGrid`/`KanjiQuizSetupView` sang `<button>`, bỏ lặp 60 chữ `Tập viết ✍️` trên lưới, thêm nút xóa/đếm kết quả tìm kiếm & tách `kanji.css`.
  - **Đợt 5 — `P1.4e`: Minigame, Thống kê, Bonsai & Dịch thuật (`SakuraMatch`, `Stats`, `SakuraGarden`, `Translator`) *(tách gọn `SakuraMatchScreen.jsx`, `BonsaiTreeSvg`, `Translator.jsx` ngay khi chạm)***
    + **`SakuraMatch`:** Tối ưu bàn cờ 20 thẻ trên mobile (giảm chiều cao thẻ + HUD dính `sticky` có `tabular-nums`), bỏ 20 nhãn cờ dài đè chữ, hạ thẻ `.matched` xuống trạng thái ghost tĩnh, điều chỉnh `.match-card-jp` (`font-weight`/`line-height` cho Kanji & Furigana không dính nét, `lang="ja"`, cỡ chữ `>= 11px`); **sửa bug chồng Modal & phím `Esc` văng về Lobby** khi mở `MatchHighscoreModal` từ `MatchVictoryModal`; đổi card bài học ở `MatchLobbyView` sang `<button>` có `:hover` thật (**bỏ lồng `<div onClick>` bọc `<button>`**), dùng chung `DIFFICULTY_CONFIG` từ `matchUtils.js`, đồng nhất định dạng điểm và tách engine hook + play view của `SakuraMatchScreen.jsx`.
    + **`StatsScreen`, `StatsRadarChart`, `StatsHeatmap` & `SakuraGarden`:** Cân bằng 4 Hero cards (`901–1060px`, khóa `white-space: nowrap` cho `Nhớ TB XX%`) và bỏ false hover lift trên card tĩnh; để Radar 5 chiều làm chart chính (bỏ double `drop-shadow` & emoji trong SVG, nâng chữ `>= 12px`, thêm `role="img"`/`aria-label` & tooltip) + thay 5 thanh cầu vồng bằng danh sách gọn 1 accent; ở **`StatsHeatmap`**: nâng nhãn lên `>= 11px`, tách class tĩnh cho 5 ô Legend (hết bug `scale(1.35)`), **(kéo từ `P1.5`) tách tooltip khỏi lưới 371 ô** + hỗ trợ keyboard/tap-outside tooltip, **tự cuộn sang mép phải (hôm nay) trên mobile** & sửa `day.isToday` thêm `box-sizing: border-box` chống xô lưới 3px; sửa copy `"Cày Cuốc"` & `"lời khuyên AI"`; gỡ 4 vòng lặp SMIL vô hạn trong `SakuraGarden` (chỉ chạy 1 nhịp ngắn khi bấm tưới + phản hồi xác nhận rõ), đồng bộ nút tưới theo bảng màu Sakura (bỏ gradient xanh dương lạc tông), thêm `lang="ja"`, đổi thẻ danh ngôn sang `<button>` và **tách `BonsaiTreeSvg` khỏi `SakuraGarden.jsx` (718 dòng)**.
    + **`Translator`:** Giữ thanh đổi ngôn ngữ 3 cột + nút swap SVG làm chuẩn; **sửa `badgeOnlineOffline` đổi sang màu amber/neutral khi Offline**; xử lý xung đột CSS-vs-inline ở `SpellSuggestionChip`; ẩn lặp `【kana】` khi trùng `kanji` ở `OfflineLexiconCard` + tăng nút loa `>= 36px`; hạ nhiệt nút `✨ Dịch ngay` (bỏ 3-stop gradient/glow/sparkle, dùng `<kbd>Enter</kbd>`), bổ sung `:disabled`/`:hover`/`:focus-within`, `lang` động (`ja`/`vi`), `aria-label` cho `<textarea>`, cỡ chữ `>= 11px` ở `TranslationHistory`, bỏ index `key` (`TranslationHistory`, `OfflineLexiconCard`), hiển thị thông báo lỗi dịch rõ ràng (không nuốt im lặng) + tùy chọn/ghi chú chỉ dịch Offline, sửa copy `"965 từ"` (tính động `1.038` từ offline) & `"Thông Minh"`, lưu lịch sử dịch vào `localStorage`; tách `translationService.js` + `useTranslator.js` + CSS riêng khỏi `Translator.jsx` (944 dòng).

---

### ⚡ P1.5 (Medium-High): Vitest Tier 2–3, Tối Ưu Hiệu Năng React 19 / Bundle, Gia Cố PWA/Sync/Runtime, Store Refactor & CI
* **Mục tiêu:** Mở rộng chốt chặn kiểm thử tích hợp (Vitest Tier 2–3), đưa kiến trúc Frontend lên chuẩn hiệu năng & bảo mật sản xuất (production-grade), hoàn tất tách store/dọn dead code và thiết lập CI trước khi tạm dừng Frontend để triển khai Backend Java Spring Boot ở `P2.1`. *(Các phần UI/UX/Icon/A11y và tách cuốn chiếu God File UI/CSS đã hoàn tất trong `P1.4`.)*
* **Các hạng mục triển khai:**
  - **Mở rộng Bộ Kiểm Thử Tự Động Vitest (`Tier 2–3`):**
    + Cài bổ sung `@testing-library/react`, `@testing-library/user-event`, `happy-dom` (kế thừa `vitest.config.js` & Tier 1 đã chạy từ `P1.4a`).
    + Phủ **Tier 2 (High):** `apiClient`, `syncService`, `statsUtils`, `FuriganaText` chống ReDoS; **Tier 3 (Integration):** `useQuizEngine`, `useAudioPlayer`, `useSpeechRecognition`, `Translator`, `BackupRestoreModal`.
  - **Tối ưu Bundle Size (giảm mạnh entry chunk `index-*.js` đang nặng `433 kB`) & Sửa `useAsyncService`:**
    + Tách `src/services/contentService.js` thành `curriculumMetaService.js` nhẹ (~2 KB cho App Shell/Router/Store) và 4 domain services tải động bằng `import()` theo từng route (`vocabService`, `grammarService`, `kanjiService`, `kaiwaService`) để `React.lazy` tách được cả dữ liệu lẫn UI; **bỏ lời gọi `getCurriculumMetaSync()` ở top-level `src/utils/statsUtils.js`** (chuyển lazy init để không chạy `buildNormalizedStore()` chặn First Paint).
    + Nâng cấp `src/hooks/useAsyncService.js`: gắn `AbortController`, reset `loading` đúng khi `deps` thay đổi (hết lỗi stale-data hiện nhầm bài cũ) và xử lý trạng thái `loading`/`error` ở các màn hình gọi hook.
    + Tách `manualChunks` trong `vite.config.js` thành `vendor-core` (`react`, `react-dom`, `react-router-dom`, `zustand`) và `vendor-ime` (`wanakana`); bổ sung preload chunk khi hover/focus điều hướng.
  - **Triệt tiêu Re-render diện rộng & Bão ghi `localStorage`:**
    + Chuyển các component từ God Facade Hook `useProgress()` (đang kéo cả 11 slices gây re-render toàn cục và vô hiệu hóa `React.memo` của `GrammarCard`) sang các atomic hooks có sẵn (`useLearnedItemRecord`, `useKanjiLearned`, `useProgressActions`...) tại `Flashcard`, `GrammarCard`, `QuizScreen`, `VocabScreen`, `Dashboard`, `KanjiScreen`, `BackupRestoreModal`.
    + Gộp 6–10 lệnh `set()` rời rạc trong `reviewItem`, `recordKaiwaScore`, `recordKanaPractice`, `waterBonsai`, `toggleLearnedItem`, `toggleKanjiLearned` thành **1 lần `set()` nguyên tử** (giảm số lần `JSON.stringify` đồng bộ xuống `localStorage`); đưa `sakura_match_highscores` vào Zustand store (bỏ custom DOM event thủ công & bỏ side-effect ghi `localStorage` trong `loadHighscoresFromStorage`); **`partialize` hoặc tách key riêng cho `sync_queue`** (tránh phình & serialize 500 full payloads vô ích khi chưa bật Backend) và **nối cảnh báo `QuotaExceededError` từ `safeStorage.js` ra Toast toàn app**.
    + Xử lý các hotspot re-render cụ thể: chuyển `useAudioPlayer` sang `useSyncExternalStore` trả boolean dẫn xuất; giữ ổn định `handleCardClick` & tách `MatchTimer` khỏi bàn cờ `SakuraMatchScreen`; `QuizScreen` bỏ tính lại `dueQuestions` trên 965 từ trong lúc `PLAYING`; `Translator` dùng `useDeferredValue` cho `searchLocalDictionary`, bỏ `sourceText` khỏi deps `handleTranslate` và gắn `AbortSignal.timeout`; memoize `previewFSRSIntervals`/`getCardMemorySnapshot` (`Flashcard`), `generateHint` (`QuizTypingInput`), `countLearnedByType` (`BackupRestoreModal`), bọc `React.memo` cho `KanjiGrid`, giữ ổn định `onClose` cho `LessonModal` (`Dashboard`).
  - **Gia cố Bảo mật & Độ tin cậy PWA / Sync / Runtime (sẵn sàng cho Backend `P2.1`):**
    + **`public/sw.js`, `vite.config.js` & `registerServiceWorker.js`:** **Chỉ precache App Shell** (cache lazy chunks on-demand thay vì tải sẵn cả 28 file >1 MB lúc install); không `skipWaiting()` nếu precache lỗi một phần; thêm **LRU max-entries cap** cho runtime cache; bỏ hardcode cổng dev `5173`; loại trừ `/api/` khỏi Cache-First; đổi kiểm tra host dịch sang `===`; kiểm tra `Content-Type` để **không cache `text/html` vào URL non-navigation** (chống Cache Poisoning với rewrite `vercel.json`); bọc background revalidate trong `event.waitUntil()`; bỏ `ignoreVary: true` cho tài nguyên động; đổi `buildHash` băm theo nội dung tài nguyên root (`index.html`, `manifest.json`, `favicon.svg`). Đổi cơ chế `self.skipWaiting()` + `window.location.reload()` cưỡng bức ở `registerServiceWorker.js` thành banner *"Đã có bản cập nhật mới — Bấm để tải lại"*.
    + **`apiClient.js`, `syncService.js` & `progressStore.js`:** **Chuyển `apiClient.js` từ `localStorage` JWT (`nihongo_auth_jwt_v1`) sang in-memory RAM Access JWT + `credentials: 'include'`** (khớp `P2.1` HttpOnly Refresh Cookie), gắn `AbortSignal.timeout`, validate `new URL(baseUrl)` bắt buộc `https:` ở production, chặn `endpoint.startsWith('//')`, dùng `new Headers()` và kiểm tra `Content-Type` trước `.json()`. Đổi `flushSyncQueue` sang **Fail-Closed** (không xóa queue khi thiếu mảng `ackedEventIds` hợp lệ), thêm mutex chống gửi trùng, phân loại lỗi `401/4xx/5xx`, chốt chiến lược vượt trần `500` mục, thu gọn queue khi `RESET`, đồng bộ `SYNC_SCHEMA_VERSION = 3`; **thêm guard `isValidCalendarDate`/`isSafeMapKey` cho `logActivity(count, dateStr)`**.
    + **Bảo vệ Runtime (`FuriganaText`, `Audio`, `Speech`, Listeners):** Chặn Exponential ReDoS $O(2^p)$ trong `FuriganaText.jsx` (`alignKanjiWithKana`); **gom 4 màn hình bypass `useAudioPlayer` (`MistakeVaultModal`, `KanaScreen`, `Translator`, `KanjiDetailModal`) về singleton chung**, vá race `speechSynthesis.cancel()`+`speak()` cùng tick trên Safari/Chrome & chọn explicit `ja-JP` voice, chặn `//evil.com/x.mp3` (`^\/(?!\/)`), thêm `ー` vào `cleanJapaneseText`, bổ sung `stopAudio()` khi unmount ở `KanjiQuiz`; sửa `useSpeechRecognition.js` gọi `clearAllTimers()` đầu `onstart`, dọn `isListeningRef` + null handler trước `abort()`, xử lý nhánh `no-speech` sau khi đã nói và giới hạn auto-restart; dọn `setTimeout` ở `Translator` và gộp 2 listener `online`/`offline` trùng (`App` & `Translator`).
  - **Vá Logic Edge-Case (`P2`) & Script ETL:**
    + `statsUtils.js`: dùng hàm Kana đơn điệu (hết tụt 26 điểm ở mốc 30 từ và không thưởng khi `correctKana === 0`), thay `typeof val === 'number'` bằng `Number.isFinite` cho `kaiwaScores`.
    + `SakuraMatchScreen.jsx`: so điều kiện thắng với `cards.length / 2` (tránh bất khả thắng với bài `< 10` từ) và chống gian lận đồng hồ khi chuyển tab.
    + `QuizScreen.jsx` & `useQuizEngine.js`: giữ bộ lọc `onlyDue` khi còn 1–3 từ đến hạn, clamp `quizLength >= 1`, đồng bộ `isAnswerCorrect` với `customIsCorrect`.
    + `fsrsAlgo.js`, `stringUtils.js`, `soundEffects.js`: giữ `Hard < Good` khi `elapsedDays === 0` sau `Again`, validate `weights.every(Number.isFinite)`, không tăng `lapses` thẻ `new`, sửa `formatIntervalVi(364)`; thêm `～` (U+FF5E) và tránh đổi `母です` ➔ `はわです` trong `stringUtils.js`; thêm `.catch()` cho `ctx.resume()` trong `soundEffects.js`.
    + `scripts/export_grammar.py`: đồng bộ schema xuất (`grammar_id` + string lesson key ➔ `id: 'L01_G01'` + numeric key khớp `grammar.js`) trước khi mở rộng N4 ở `P2.3`.
  - **Tách Store/Date Utils & Dọn Dead Code *(các God File UI & `sakura.css` 1.351 dòng đã tách cuốn chiếu ngay trong `P1.4a–e`)*:**
    + Tách `src/store/progressStore.js` (**1.420 dòng** ➔ `src/utils/safeStorage.js` dùng chung với `settingsStore.js`, `src/store/progressSanitizers.js` gồm migration + backup validator + highscore sanitizer, `src/store/mistakeVaultHelpers.js`, giữ store thuần gọn sạch).
    + **Hợp nhất toàn bộ 4 nơi trùng lặp hàm xử lý ngày (`srsAlgo.js`, `fsrsAlgo.js`, `statsUtils.js`, `progressStore.js`) về duy nhất `src/utils/dateUtils.js`** *(giữ nguyên cấu trúc lõi `fsrsAlgo.js` và `typingValidator.js` theo YAGNI; chỉ tách bảng `NEAR_SYNONYM_RULES` khỏi `typingValidator.js` nếu giúp file gọn hơn rõ rệt)*.
    + Xóa dead code đã kiểm chứng: `calculateSM2` (`src/utils/srsAlgo.js`), `hiraganaToKatakana` (`romajiConverter.js`), `TOTAL_KAIWA`/`toLocalDateKey`/`get15LessonsBreakdown` (`statsUtils.js`), ~20 `export` thừa nội bộ (gồm 4 hàm async chưa gọi trong `src/services/`), import `sakura.css` lặp ở 10 component, các CSS selector/keyframe chết, cập nhật `"version"` trong `package.json` và dọn `ignorePatterns` cũ trong `.oxlintrc.json` *(giữ nguyên `public/_redirects` và `@types/react*`)*.
  - **CI Quality Gate & Cột mốc Git chốt nền tảng Frontend:** Thiết lập 1 GitHub Actions CI workflow gọn chạy `npm run lint` (`oxlint`) + `npm test` (`vitest`) + `npm run build` cho PR/push ➔ *Hoàn thành `P1.4 ➔ P1.5` ➔ Squash and merge `project-update-temp` về `main` trước khi chuyển sang giai đoạn Backend `P2.1`.*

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
- **Framework:** React 19.2 + React Router 7 + Vite 8.4.2 (Rolldown Rust Bundler).
- **Linter:** Oxlint đạt **0 warnings, 0 errors** trên toàn bộ 86 files.
- **Build:** 119 modules biên dịch dưới 1 giây (đã tách riêng `vendor.js`, `index.js` và code-splitting theo màn hình).
- **Bảo mật & Supply Chain:** `npm audit` 0 lỗ hổng, HTTP Security Headers (CSP/HSTS/COOP trên `vercel.json`), chặn Prototype Hijacking & Backup/Storage DoS.
- **State Management:** Zustand 5.0 với Atomic Selectors + `useShallow` + Persist `v3` & Offline Sync Queue.
- **Memory Engine:** FSRS-4.5 (`Stability`, `Difficulty`, `Retrievability`) tương thích ngược 100% dữ liệu SM-2 cũ.
- **IME:** WanaKana 5.3 chuẩn hóa 100% quốc tế.
