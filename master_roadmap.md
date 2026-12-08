# 🌸 Kế Hoạch Kỹ Thuật Tổng Thể & Lộ Trình Tiến Hóa Tương Lai (Nihongo Master Roadmap)

> [!NOTE]
> **Định hướng & Quy ước Roadmap:** Dự án vận hành theo mô hình **Offline-First PWA 4 tầng** (React 19.2 + React Router 7 + Async Services `src/services/` + Cỗ máy trí nhớ **FSRS-4.5** + Zustand `persist v3` & **Offline Sync Queue**). Tài liệu này chỉ theo dõi **các cột mốc sắp triển khai (`P1.3 ➔ P3.2`)** — mỗi khi hoàn tất một mốc, mục đó sẽ được gỡ khỏi roadmap và cập nhật vào `README.md` (lịch sử chi tiết lưu trong `git log`).

---

## 🗺️ Lộ Trình Tiến Hóa Sắp Tới (P1.3 ➔ P3.2)

```mermaid
flowchart TD
    Baseline["✅ NỀN TẢNG HIỆN TẠI (Đã hoàn thành P0.1 ➔ P1.2 & Hotfix P0)<br/>15 bài Dekiru Nihongo N5 (965 từ, 65 ngữ pháp, 60 Kaiwa, 60 Kanji, 237 Kana)<br/>BrowserRouter • Async Services • FSRS-4.5 • Zustand v3 • Canonical IDs • Sync Queue • PWA Offline"]

    subgraph Milestone_Next["🚀 CÁC GIAI ĐOẠN SẮP TRIỂN KHAI (P1.3 ➔ P3.2)"]
        P13["P1.3 (High - Đang hoàn tất): Vệ sinh Git, Bảo mật Path & Đồng bộ Tài liệu<br/>• Gỡ .pyc, bổ sung .gitignore (Python/Windows/cache), dọn 14 script lộ path cá nhân<br/>• Tạo LICENSE (MIT), commit AGENTS.md & đồng bộ số liệu README.md"]
        P14["P1.4 (High): Nâng cấp UI/UX chuẩn Unslop, Vector Icons, Brand & Accessibility<br/>• Đổi Favicon Sakura + PNG PWA + regex vercel.json, thay ~120 Emoji sang line-icon đồng nhất<br/>• Vá badge FSRS thẻ Quên (S:0d) + Popover info, thu gọn Header/Mobile, A11y & phím tắt Flashcard"]
        P15["P1.5 (Medium-High): Tối ưu Bundle/Re-render, Tách God Files, Gia cố PWA & Dọn Dead Code<br/>• Dynamic import dữ liệu khỏi main bundle (426 kB), chuyển atomic hooks, gộp set() store<br/>• SW bỏ cache /api/ & bỏ auto-reload cưỡng bức, tách progressStore/sakura.css/Translator, xóa SM-2"]
        P21["P2.1 (High): Backend Fullstack Java Core & Spring Boot 3<br/>• Java Core Engine, Spring Security 6 JWT, PostgreSQL/MySQL, Caching Redis<br/>• API /api/v1/progress/sync, Cronjob 00:00, nối dây apiClient + flushPendingSync & gỡ *Sync()"]
        P22["P2.2 (Medium): Đấu Trường Trí Tuệ Kotoba Wordle (言葉ワードル)<br/>• Đoán từ 2-6 ô theo ngày, Bàn phím lai IME + Popover biến âm, AI Hint bảo mật<br/>• Kết nối Backend + Cronjob 00:00 + Redis Sorted Sets từ P2.1 & hệ Design Tokens Dark/Light Mode"]
        P23["P2.3 (Medium): Mở rộng Giáo trình JLPT N4 (Bài 16–30)<br/>• Bổ sung 15 bài học tiếp theo (~1.000 từ vựng N4, 60 ngữ pháp phức hợp)"]
        P31["P3.1 (Normal): Phòng Hội Thoại Nhập Vai Tình Huống Gemini AI<br/>• Nhập vai quán ăn, ga tàu, konbini, ryokan; nhận xét tự nhiên & phát âm Tokyo"]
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

### 🧹 P1.3 (High - Đang hoàn tất): Vệ Sinh Git, Bảo Mật Path & Đồng Bộ Tài Liệu
* **Mục tiêu:** Dọn dẹp triệt để vệ sinh Git/bảo mật đường dẫn cá nhân và đồng bộ chính xác tài liệu kho mã nguồn trước khi bước sang nâng cấp UI/UX (`P1.4`).
* **Các hạng mục cần hoàn tất:**
  - **Vệ sinh Git & Bảo mật đường dẫn cá nhân:** Gỡ file nhị phân `scripts/__pycache__/export_grammar.cpython-311.pyc` khỏi Git (`git rm --cached`), bổ sung rule chặn Python (`__pycache__/`, `*.py[cod]`, `.venv/`), Windows (`Thumbs.db`, `Desktop.ini`) và deploy/test cache (`.vercel/`, `coverage/`, `*.tsbuildinfo`) vào `.gitignore`; dọn dẹp 14/15 script one-off trong `scripts/*.py` đang hardcode đường dẫn máy cá nhân (`C:\Users\...`, `D:\VS Code\...`).
  - **Hoàn thiện hồ sơ Repo & Đồng bộ `README.md`:** Tạo file `LICENSE` (MIT) sửa lỗi 404 từ badge License; commit `AGENTS.md`; cập nhật lại `README.md` khớp thực tế code (Kana thực tế `107 Hiragana + 130 Katakana = 237 âm` & đối chiếu `total: 92` ở `statsUtils.js`, từ điển offline `965 từ vựng + 200 mục offlineDictionary.js`, cây thư mục đầy đủ, danh sách routes thiếu `/` và `/match/:lessonId`, vị trí `<BrowserRouter>` tại `src/main.jsx`, mô tả `apiClient.js` và hướng dẫn ETL).

---

### 🎨 P1.4 (High): Nâng Cấp UI/UX Chuẩn `unslop`, Vector Icons, Brand & Accessibility
* **Mục tiêu:** Loại bỏ hoàn toàn cảm giác "vibecoded / mùi AI" trên lớp Chrome, chuẩn hóa nhận diện thương hiệu Sakura, xử lý dứt điểm các điểm UX dễ gây hiểu nhầm và nâng chuẩn Accessibility (A11y) cho Portfolio trình diễn Nhà tuyển dụng.
* **Các hạng mục triển khai:**
  - **Brand & PWA Icons:** Thay `public/favicon.svg` (đang là tia sét tím mặc định của Vite) bằng **1 SVG Hoa Sakura 5 cánh phẳng tối giản** (dùng chung cho Logo Header); bổ sung bộ icon PNG chuẩn cài đặt PWA (`192x192`, `512x512`, `apple-touch-icon`), cập nhật `public/manifest.json` và **cập nhật regex loại trừ trong `vercel.json`** để Vercel không rewrite ảnh PNG về `/index.html`.
  - **Hệ thống Vector Icon đồng nhất:** Thay ~120 Emoji hệ điều hành (`🌸`, `📚`, `🔤`, `🈸`, `🔍`, `📊`, `💾`, `✨`, `🚀`, `🧠`, `🔥`...) sang 1 bộ line-icon đồng nhất (`lucide-react`, `16–18px`, `strokeWidth 1.75` theo `currentColor`) kết hợp glyph chữ Nhật `Noto Sans JP` (`あ` cho Bảng chữ cái, `漢` cho Hán tự); lược bỏ ~30–40% icon trang trí thừa.
  - **Làm rõ ngữ nghĩa FSRS & Floating Popover `[ ⓘ ]`:**
    + Vá lỗi hiển thị trên `Flashcard.jsx` (thẻ mới bấm *Quên* có `stability = 0.41` bị làm tròn thành `Nhớ 100% • S:0d`) và `VocabScreen.jsx` (thẻ vừa bấm *Quên* hiện chip xanh `✓ Đã thuộc • 100%` do `interval = 1` nên `isDueReview = false`) ➔ đổi sang nhãn tự giải thích (`Học lại • <1 ngày ⓘ` / `Nhớ 49% • 6 ngày ⓘ`).
    + Rút gọn `categoryBadge` dài (`1.1 私の名前…` ➔ `Mục 1.1 ⓘ`), gắn nút `ⓘ` mở Floating Popover không tràn viền trên cả Mobile & Desktop, hiển thị rõ phạm vi từ ở Quiz và khóa `white-space: nowrap` cho cụm `Nhớ TB XX%` ở `StatsScreen.jsx`.
  - **Bố cục Chrome & Responsive Mobile:**
    + Thu gọn Sticky Header `App.jsx` (hiện nhồi 11–12 nút gây gãy 2–3 dòng trên laptop và 4–5 dòng trên mobile) bằng cách gom nhóm nút phụ + menu mobile; loại bỏ điều hướng lặp 3 lần ở banner `Dashboard.jsx`.
    + Sửa lỗi layout các màn hình: lưới đáp án 1 cột trên mobile + tách nút loa không đè chữ ở `QuizChoiceView.jsx`, thêm `flexWrap` cho thanh chọn bộ gõ ở `QuizTypingInput.jsx`, chuyển `KanaMatrixView.jsx` sang lưới **5 cột cố định** chuẩn Ngũ thập âm `a-i-u-e-o`, tối ưu bàn cờ 20 thẻ trên mobile ở `SakuraMatchScreen.jsx`, cân bằng 4 thẻ Hero ở `StatsScreen.jsx` (`901–1060px`) và bỏ thanh tiến độ 5 màu cầu vồng.
  - **Typography, Contrast, Motion & A11y:**
    + Thêm `font-variant-numeric: tabular-nums` cho toàn bộ đồng hồ, điểm số, bộ đếm; nâng độ tương phản chữ phụ (`#a0aec0`, `#94a3b8`, `#888`) đạt chuẩn WCAG AA (`>= 4.5:1`); giảm lạm dụng `fontWeight: 800–900`, nhãn in hoa giãn chữ và `italic`.
    + Thêm `@media (prefers-reduced-motion: reduce)`, tắt 13 cánh hoa rơi khi đang thi Quiz / Sakura Match / luyện viết Kanji, bỏ `transition: all` và animation lặp vô tận không cần thiết (`streakPulse`, sóng âm animate `height`).
    + Gắn phím tắt bàn phím trên Flashcard (`Space`/`Enter` lật thẻ, `1–4` chấm FSRS, `←/→` chuyển thẻ, `R` phát âm); sửa 11 nhóm `<div onClick>` thiếu `role="button"`/`tabIndex`/`onKeyDown`; bổ sung `:focus-visible`, focus trap & khóa cuộn nền cho toàn bộ 6 Modal; thay 4 lệnh `window.alert()` bằng thông báo toast.

---

### ⚡ P1.5 (Medium-High): Tối Ưu Hiệu Năng React 19 / Bundle, Tách God Files, Gia Cố PWA & Dọn Dead Code
* **Mục tiêu:** Đưa kiến trúc Frontend lên chuẩn hiệu năng sản xuất (production-grade) và gọn sạch trước khi tạm dừng Frontend để tập trung học & triển khai Backend Java Spring Boot ở `P2.1`.
* **Các hạng mục triển khai:**
  - **Tối ưu Bundle Size (giảm mạnh entry chunk `index-*.js` đang nặng `426.7 kB`):**
    + Tách `src/services/contentService.js` thành `curriculumMetaService.js` nhẹ (~2 KB cho App Shell/Router/Store) và 4 domain services tải động bằng `import()` theo từng route (`vocabService`, `grammarService`, `kanjiService`, `kaiwaService`) để `React.lazy` tách được cả dữ liệu lẫn UI.
    + Tách `manualChunks` trong `vite.config.js` thành `vendor-core` (`react`, `react-dom`, `react-router-dom`, `zustand`) và `vendor-ime` (`wanakana`); bổ sung preload chunk khi hover/focus điều hướng.
  - **Triệt tiêu Re-render diện rộng & Bão ghi `localStorage`:**
    + Chuyển các component từ God Facade Hook `useProgress()` (đang kéo `sync_queue` gây re-render toàn cục và vô hiệu hóa `React.memo` của `GrammarCard`) sang các atomic hooks có sẵn (`useLearnedItemRecord`, `useProgressActions`...).
    + Gộp 6–10 lệnh `set()` rời rạc trong `reviewItem`, `recordKaiwaScore`, `recordKanaPractice` thành **1 lần `set()` nguyên tử** (giảm số lần `JSON.stringify` đồng bộ xuống `localStorage`); đưa `sakura_match_highscores` vào Zustand store (bỏ custom DOM event thủ công).
    + Chuyển `useAudioPlayer` sang `useSyncExternalStore` trả boolean dẫn xuất (tránh re-render O(N) khi bấm loa); gom `useSpeechRecognition` lên cấp `KaiwaScreen`; giữ ổn định `handleCardClick` cho `React.memo` của `MatchCard`; tách tooltip khỏi lưới 371 ô `StatsHeatmap`; gắn timeout (`AbortSignal.timeout`) cho pipeline dịch đa tầng ở `Translator`.
  - **Gia cố PWA & Sync Queue sẵn sàng cho Backend `P2.1`:**
    + Loại trừ `/api/` khỏi chiến lược Cache-First trong `public/sw.js`.
    + Đổi cơ chế `self.skipWaiting()` + `window.location.reload()` cưỡng bức ở `registerServiceWorker.js` thành banner *"Đã có bản cập nhật mới — Bấm để tải lại"* để không làm mất phiên Quiz/Match đang dở.
    + Chốt chiến lược bảo toàn dữ liệu khi `sync_queue` vượt trần `500` mục và thu gọn queue khi phát sinh hành động `RESET`.
  - **Tách God Files & Dọn Dead Code:**
    + Tách các file quá tải trách nhiệm: `src/store/progressStore.js` (1.190 dòng ➔ `migrations/canonicalMigration.js`, `utils/backupValidator.js`, `utils/streakUtils.js`), `src/styles/sakura.css` (1.310 dòng, 78 `!important` ➔ `sakura-core.css` + CSS riêng từng lazy screen), `Translator.jsx` (873 dòng ➔ `translationService.js` + `useTranslator.js`), `MistakeVaultModal.jsx` (766 dòng), `KanaScreen.jsx` & `SakuraMatchScreen.jsx` (tách engine hook + play view), `VocabScreen.jsx`, `BackupRestoreModal.jsx`, `App.jsx`.
    + Xóa dead code đã kiểm chứng: `calculateSM2` trong `src/utils/srsAlgo.js` (chỉ giữ hàm ngày hoặc đổi thành `dateUtils.js`), ~20 `export` thừa nội bộ, các CSS selector/keyframe chết (`.kaiwa-category-chip`, `.jp-text` trùng, `@keyframes fadeIn`, lời gọi `@keyframes pulse` không tồn tại), cập nhật `"version"` trong `package.json` và dọn `ignorePatterns` cũ trong `.oxlintrc.json`.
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
      - `POST /api/v1/progress/sync`: Đồng bộ cây Bonsai, chuỗi Streak, lịch sử SM-2/FSRS và Sync Queue từ P1.1 lên đám mây.
      - `POST /api/v1/wordle/guess`: Nhận từ đoán, kiểm tra từ điển và trả về mảng trạng thái màu.
      - `GET /api/v1/wordle/hint`: Gọi an toàn sang Gemini API lấy gợi ý bí mật.
      - `GET /api/v1/wordle/leaderboard`: Lấy bảng vàng thành tích theo thời gian.
    + Bảo mật xác thực người dùng bằng **Spring Security 6 + Stateless JWT Authentication**.
    + **Nối dây tầng Frontend Async đã chuẩn bị từ `P1.1`:** Kích hoạt `apiClient.js` (bổ sung cơ chế timeout thực tế), gắn trigger cho `flushPendingSync` (`sync_queue`), và chuyển dần các điểm gọi đồng bộ `*Sync()` còn lại (Route Guards ở `App.jsx`, `Kana`, `SakuraMatch`, `statsUtils`) sang tải động từ API PostgreSQL.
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
  - Hỗ trợ chế độ nền **Sáng / Tối (Dark/Light mode)** theo hệ thống hoặc thủ công, kết hợp quy hoạch hệ thống **Design Tokens CSS Variables** (`[data-theme="dark"]`) thay thế các mã màu hex inline để đồng bộ giao diện toàn ứng dụng.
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
  - Sử dụng Google Gemini API (`gemini-1.5-flash` hoặc `gemini-2.0-flash` trên Google AI Studio) phản hồi siêu tốc dưới 1 giây.
  - Người dùng dán Google AI Studio API Key cá nhân miễn phí vào mục cài đặt (lưu cục bộ trong trình duyệt, bảo mật 100%).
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
