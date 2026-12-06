# 🌸 Nihongo Master (日本語マスター)

> **Hệ sinh thái học tiếng Nhật chuẩn Takumi (匠) – Tinh tế theo triết lý Wabi-sabi (侘寂), bền bỉ cùng tinh thần Kaizen (改善), tích hợp Cỗ máy Trí nhớ Nhận thức (FSRS-4.5), Định tuyến URL thực (React Router 7 + Async Services), Trí tuệ Âm thanh (Web Speech AI), Bộ gõ WanaKana IME, Minigame Sakura Match và Radar Năng Lực 5 Chiều.**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.18-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Zustand](https://img.shields.io/badge/State-Zustand_5-orange?style=for-the-badge)](https://zustand-demo.pmnd.rs/)
[![FSRS](https://img.shields.io/badge/Memory-FSRS--4.5-10B981?style=for-the-badge)](src/utils/fsrsAlgo.js)
[![WanaKana](https://img.shields.io/badge/IME-WanaKana_5.3-E10098?style=for-the-badge)](https://wanakana.com/)
[![Oxlint](https://img.shields.io/badge/Linter-Oxlint_1.81-00D8FF?style=for-the-badge)](https://oxc.rs/)
[![PWA](https://img.shields.io/badge/PWA-Offline_First-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

> 🌸 *「千里の道も一歩から」— Hành trình vạn dặm khởi đầu từ một bước chân.*  
> 🍃 *「継続は力なり」— Kiên trì chính là cội nguồn của sức mạnh bền bỉ.*  
> 🍵 *「一期一会」— Trân quý từng khoảnh khắc chạm vào vẻ đẹp của tri thức Phù Tang.*

---

## 📖 Giới Thiệu (Overview)

**Nihongo Master (日本語マスター)** là một ứng dụng Web học tiếng Nhật thế hệ mới theo mô hình **Client-Side Native / Offline-First Progressive Web App (PWA)**, được thiết kế chuyên sâu dành cho giáo trình **Dekiru Nihongo Sơ cấp (15 Bài học trọn bộ)**, hệ thống bảng chữ cái **Hiragana & Katakana mở rộng** và kho tàng **60 Hán tự N5 cơ bản**.

Vượt lên trên những ứng dụng hiển thị tĩnh thông thường, **Nihongo Master** kết hợp hài hòa giữa **Khoa học Máy tính (Computer Science)**, **Khoa học Nhận thức (Cognitive Science)** và **Nghệ thuật Thẩm mỹ Nhật Bản**:

* 🧠 **Cỗ Máy Trí Nhớ Nhận Thức FSRS-4.5 (Free Spaced Repetition Scheduler):** Nâng cấp từ SM-2 (1987) lên chuẩn lõi Anki hiện đại, mô hình hóa trí nhớ qua 3 biến số **$S$ (Stability — Độ ổn định)**, **$D$ (Difficulty — Độ khó 1–10)** và **$R$ (Retrievability — Xác suất còn nhớ)**. Tự động di cư không mất dữ liệu từ lịch sử SM-2 cũ, giúp đưa 965 từ vựng và 65 mẫu ngữ pháp vào trí nhớ dài hạn mà cắt giảm ~25% số lượt ôn thừa.
* 🔗 **Định Tuyến URL Thực & Kiến Trúc Services Bất Đồng Bộ (`P1.1`):** Gắn `BrowserRouter` (`react-router-dom`) với các đường dẫn chuẩn (`/dashboard`, `/lessons/:lessonId/vocab|grammar|kaiwa|quiz`, `/match`, `/kana`, `/kanji`, `/translator`, `/stats`); tách toàn bộ truy cập dữ liệu tĩnh sang tầng `src/services/` (`async/await`), chuẩn hóa **Canonical IDs** (`L01_V001`, `L01_G01`, `K001`, `L01_K01`) và hàng đợi **Offline Sync Queue** sẵn sàng đồng bộ Backend Java Spring Boot (`P2.1`).
* 🎙️ **Phòng Luyện Nói AI (Speech Shadowing & Smart Mic):** Luyện phản xạ hội thoại thực tế (60 bài đàm thoại đời sống) và chấm điểm phát âm tiếng Nhật thời gian thực (`ja-JP`) bằng thuật toán **Quy hoạch động (Dynamic Programming - Levenshtein Distance đa tầng)**. Khắc phục lỗi tự ngắt mic với cơ chế **3 tầng bảo vệ thông minh (Initial Grace Period 5s, Trailing Silence 1.8s, Safety Timeout 10s)**, luồng văn bản thời gian thực (Interim results) và nhận diện tương thích trình duyệt (khuyến nghị Google Chrome & Microsoft Edge).
* ⌨️ **Đấu Trường Đa Dạng & Bộ Gõ WanaKana IME:** Tích hợp 3 hình thức kiểm tra: **Trắc nghiệm 4 đáp án**, **Tự luận gõ từ vựng (Typing Mode)** và **Phòng thu chép chính tả (Audio Dictation Lab)**. Bàn phím rớt âm tự động (`watashi` ➔ `わたし`, `ko-hi-` ➔ `コーヒー`), hỗ trợ Kanji, Kana, Romaji, tiếng Việt có/không dấu, bộ gợi ý 2 cấp độ chống lộ đáp án và siết chặt dung sai Levenshtein + khớp chữ số tuyệt đối.
* 🎧 **Phòng Thu Chép Chính Tả (Dictation Lab) & Sóng Âm Trực Quan:** Rèn luyện đôi tai phân tích trường âm, âm ngắt, âm đục với thanh visualizer 7 cột sóng âm nhảy theo nhịp, bộ tùy chỉnh tốc độ nghe (`0.75x`, `1.0x`, `1.25x`) và bảng đối chiếu từ đã chép.
* 📝 **Đấu Trường Quiz Tổng Hợp 15 Bài:** Hỗ trợ luyện từng bài hoặc gộp liên bài (**Bài 1–3, 1–5, 1–10, toàn bộ 15 bài**), lọc thông minh các từ đến hạn ôn tập FSRS, **Đảo chiều đề thi linh hoạt** (Từ ➔ Nghĩa / Nghĩa ➔ Từ) và **Thử thách lại từ làm sai (Targeted Retry)**.
* 🈸 **Đấu Trường Kanji & Nghệ Thuật Thư Pháp (Shodō Canvas):** Luyện nét 60 chữ Hán N5 trên bảng vẽ Canvas tương tác với lưới chữ điền chuẩn truyền thống (hỗ trợ cảm ứng đa điểm mượt và Undo chống race-condition), đi kèm **Đấu trường Kanji Quiz (Orchestrator Pattern)** với 3 dạng đề thi chuyên sâu.
* ⚡ **Bảng Chữ Cái Kana Master & Katakana Đột Phá:** Toàn bộ bảng Hiragana & Katakana (104 âm), bổ sung âm Katakana Dakuten `ヴ (vu)` và **8 hàng Katakana mở rộng** chuẩn Tofugu; hỗ trợ trắc nghiệm độc lập và **Speed Typing** thần tốc.
* 🌸 **Minigame Đấu Phản Xạ Sakura Match (60 Giây):** Trò chơi lật thẻ nối từ vựng tiếng Nhật – tiếng Việt chuẩn Orchestrator Pattern với 3 kích thước bàn cờ (`4x3`, `4x4`, `5x4`), tính điểm combo streak, thưởng thời gian và lưu bảng vàng kỷ lục cá nhân.
* 📊 **Trung Tâm Thống Kê & Radar Năng Lực 5 Chiều:** Đồ thị mạng nhện SVG thuần 60fps trực quan hóa 5 kỹ năng, hiển thị **số từ dài hạn (`≥14d`)** & **tỷ lệ nhớ trung bình (`Nhớ TB %`)**, xếp hạng danh hiệu, lời khuyên AI cá nhân hóa, Ma trận nhiệt 365 ngày (53 tuần theo giờ địa phương) và tiến độ chi tiết từng bài học.
* ⚠️ **Sổ Tay Điểm Yếu & Hộp Cứu Hộ (Mistake Vault):** Tự động ghi nhận các từ làm sai trong Quiz & Flashcard; từ sai chỉ được **Tốt Nghiệp** khỏi hộp khi học viên trả lời đúng liên tiếp bằng đúng số lần đã làm sai (`consecutiveCorrect >= wrongCount`).
* 📖 **Bộ Dịch & Từ Điển Đa Tầng:** Tra cứu tức thì $0\text{ms}$ kho từ điển nội bộ 965 từ vựng & 60 Hán tự khi offline; dịch tự động có `AbortController` hủy yêu cầu cũ khi gõ nhanh, fallback 3 tầng (**Google Translate API ➔ MyMemory API ➔ Offline Lexicon**) tích hợp **Transliteration Fallback Guard**.
* 💾 **Sao Lưu & Khôi Phục Ký Ức (JSON Backup v3):** Xuất/nhập toàn bộ tiến trình học tập (tách bạch Từ vựng, Mẫu ngữ pháp, Chữ Hán, Hộp cứu hộ, Streak, Sakura Match, Cài đặt Furigana & `sync_queue`) kèm **Schema Guard** xác thực dữ liệu và tự nâng cấp dữ liệu SM-2/ID cũ sang chuẩn Canonical + FSRS.
* 🎨 **Thẩm Mỹ Đậm Phong Vị Nhật Bản:** Hiệu ứng cánh hoa anh đào rơi bồng bềnh (**GPU Sakura Compositor**) chạy bằng `translate3d`, thanh lịch, không gây xao nhãng (*Zen Flow State*).

---

## 🌸 Triết Lý Thiết Kế & Nghệ Thuật Phù Tang (Design Philosophy)

Mỗi dòng mã và thành phần giao diện của **Nihongo Master** đều thấm nhuần 3 trụ cột văn hóa cốt lõi của xứ sở Mặt trời mọc:

```
                  ┌─────────────────────────────────────┐
                  │      NIHONGO MASTER PHILOSOPHY      │
                  └──────────────────┬──────────────────┘
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         ▼                           ▼                           ▼
  【 改善 - KAIZEN 】          【 侘寂 - WABI-SABI 】       【 匠 - TAKUMI 】
Tối ưu hóa liên tục,        Giao diện tối giản,         Tỉ mỉ đến từng chi tiết,
URL Routing + Lazy Split,   thanh tịnh, tập trung       âm thanh không đè lấn,
PWA Offline phản hồi 0ms    tuyệt đối vào việc học      hiệu ứng 60fps mượt mà
```

1. **Kaizen (改善 - Không ngừng cải tiến):**  
   Kết hợp định tuyến URL chuẩn SPA với **`BrowserRouter` (`react-router-dom` v7)**, **Dynamic Code Splitting (`React.lazy` + `<Suspense>`)** theo từng màn hình và **PWA App Shell Offline Fallback** trong Service Worker, giúp chia nhỏ bundle tối ưu, deep-link trực tiếp từng bài học mà vẫn phản hồi tức thì ngay cả khi mất mạng.
2. **Wabi-sabi (侘寂 - Vẻ đẹp của sự giản dị và thuần khiết):**  
   Giao diện dựa trên bảng màu truyền thống Nhật Bản: sắc hồng dịu của hoa anh đào (*Sakura-iro* 🌸), sắc xanh trầm ấm (*Aoi* 🍵), cùng nền tối dịu mắt (*Sumi* 🌑). Không quảng cáo, không banner gây rối, giữ trọn không gian tĩnh lặng cho người học.
3. **Takumi (匠 - Tay nghề nghệ nhân tỉ mỉ):**  
   * **GPU Sakura Animation:** Cánh hoa anh đào rơi mượt mà trên GPU Compositing Layer (`translate3d`, `will-change: transform`), tiêu tốn xấp xỉ 0% CPU ở 60fps.
   * **Zero-Collision Audio Engine:** Thiết kế theo Singleton Pattern kèm `fallbackText` an toàn và tự động dọn `speechSynthesis.cancel()` khi rời màn hình, triệt tiêu hoàn toàn hiện tượng đọc đè âm thanh.
   * **Pure SVG Visualizations:** Radar năng lực và Activity Heatmap dựng hoàn toàn bằng SVG thuần và CSS Grid, không phụ thuộc thư viện biểu đồ ngoài nặng nề.
   * **Instant Furigana Switch:** Kỹ thuật CSS Data-attribute Selector `[data-furigana="hidden"]` bật/tắt phiên âm Kana trên chữ Hán trong `0ms` mà **không gây re-render bất kỳ component React nào**.

---

## 🏛️ Kiến Trúc & Công Nghệ (Tech Stack & Architecture)

Ứng dụng tuân thủ mô hình **4-Layer Modular Architecture** (tách UI ➔ Hooks ➔ Async Services ➔ Store & Engine), sẵn sàng kết nối Backend Fullstack ở `P2.1`:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                      1. PRESENTATION & ROUTING LAYER (REACT 19 + RR7)                  │
│   BrowserRouter (App.jsx)      │ ErrorBoundary (Route/App) │ SplashScreen (Zen Splash) │
│   WelcomeScreen (Hero Hub)     │ Dashboard (15 Lessons)    │ LessonModal (4 Skills)    │
│   VocabScreen & Flashcard (4-btn FSRS) │ GrammarScreen     │ KaiwaScreen (Voice AI)    │
│   QuizScreen (Orchestrator + 4 Views)  │ KanjiScreen & Canvas Pad │ KanaScreen (Matrix)│
│   SakuraMatchScreen (60s Game) │ StatsScreen (5D Radar)    │ Translator (Multi-Tier)   │
│   MistakeVaultModal (Rescue)   │ BackupRestoreModal (v3)   │ FuriganaSwitch (0ms CSS)  │
└────────────────────────▲──────────────────────────────────────▲────────────────────────┘
                         │                                      │
┌────────────────────────┴──────────────────────────────────────┴────────────────────────┐
│                       2. APPLICATION LOGIC & CUSTOM HOOKS LAYER                        │
│   useProgress (Facade + Atomic Selectors) │ useLearnedItemRecord (O(1) FSRS Card Hook) │
│   useAsyncService (Async UI State)        │ useQuizEngine (State Machine + Shuffle)    │
│   useAudioPlayer (Audio + TTS Fallback)   │ useSpeechRecognition (Smart 3-Tier Mic)    │
└────────────────────────▲──────────────────────────────────────▲────────────────────────┘
                         │                                      │
┌────────────────────────┴──────────────────────────────────────┴────────────────────────┐
│                    3. ASYNC SERVICES & OFFLINE SYNC LAYER (src/services/)              │
│   contentService.js (Lessons/Vocab/Grammar/Kanji/Kaiwa) │ kanaService.js (Kana Chart)  │
│   dictionaryService.js (Offline Search + Online APIs)   │ syncService.js (Sync Queue)  │
│   apiClient.js (HTTP Fetch Client + Timeout/Offline Ready for Java Spring Boot P2.1)   │
└────────────────────────▲──────────────────────────────────────▲────────────────────────┘
                         │                                      │
┌────────────────────────┴──────────────────────────────────────┴────────────────────────┐
│                  4. STATE PERSISTENCE, FSRS-4.5 ENGINE & DATA LAYER                    │
│   progressStore.js (Zustand Persist v3 + Schema Guard + Canonical Migration + Queue)   │
│   settingsStore.js (Furigana Pref)  │ fsrsAlgo.js (FSRS-4.5) & srsAlgo.js (Date Util)  │
│   canonicalIds.js (L01_V001..K001)  │ statsUtils.js (Radar 5D & 365d Local Heatmap)    │
│   typingValidator.js & stringUtils.js & romajiConverter.js & localDictionary.js        │
│   src/data/*.js (vocabulary 965, grammar 65, kaiwaData 60, kanjiData 60, kana 104)     │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### Bảng Phân Bổ Công Nghệ

| Phân hệ | Công nghệ / Tiêu chuẩn | Vai trò kỹ thuật & Giá trị mang lại |
| :--- | :--- | :--- |
| **Core Framework** | **React 19.2 + Vite 8.3** | Render UI siêu tốc với Rolldown bundler (`manualChunks` tách `vendor.js` & `index.js`) |
| **URL Routing** | **React Router 7.18 (`BrowserRouter`)** | URL sạch theo từng màn hình & bài học (`/lessons/:lessonId/vocab`...), hỗ trợ Back/Forward & deep-link |
| **Memory Engine** | **FSRS-4.5 (`src/utils/fsrsAlgo.js`)** | Mô hình trí nhớ nhận thức **DSR** (Độ ổn định, Độ khó, Khả năng truy hồi), giảm ~25% lần ôn thừa |
| **State & Offline Sync** | **Zustand 5.0 (Persist `v3`)** | Atomic Selectors ổn định trên React 19 + `useShallow`, tự di cư SM-2 cũ & hàng đợi `sync_queue` |
| **Async Services** | **`src/services/` + `useAsyncService`** | Trừu tượng hóa dữ liệu `async/await`, tách UI khỏi `src/data/` để sẵn sàng cắm API Java (`P2.1`) |
| **Japanese IME Engine** | **WanaKana 5.3** | Xử lý rớt âm Romaji sang Hiragana/Katakana thời gian thực, quản lý âm ngắt & âm mũi lơ lửng |
| **Code Splitting & PWA**| **`React.lazy()` + `sw.js` App Shell** | Chia chunk độc lập, App Shell fallback khi mất mạng + `vercel.json` & `_redirects` cho deploy SPA |
| **Code Quality** | **Oxlint 1.81 (Rust-based)** | Kiểm tra tĩnh siêu nhanh bằng Rust, đạt **0 warnings, 0 errors** trên toàn bộ 86 file mã nguồn |
| **Voice & Audio** | **Web Speech API + HTML5 Audio** | Chấm phát âm `ja-JP` 3 tầng chống ngắt mic + Singleton Audio kèm `fallbackText` TTS |
| **Vector Graphics** | **Pure SVG 60fps & Canvas 2D** | Radar 5 trục, cây Bonsai, nét vẽ Kanji SVG và bảng vẽ thư pháp cảm ứng đa điểm |
| **Data Engineering** | **Python (Pandas, OpenPyXL)** | Pipeline kiểm tra, đối chiếu PDF & trích xuất dữ liệu giáo trình chuẩn hóa sang ES6 |

---

## 🧠 Thuật Toán Cốt Lõi & Khoa Học Máy Tính (Core Algorithms)

### 1. Cỗ Máy Trí Nhớ Não Bộ FSRS-4.5 (`src/utils/fsrsAlgo.js`)
Thay cho SM-2 (chỉ nhân hệ số cố định `EF`), **FSRS-4.5** mô phỏng đường cong quên lãng tự nhiên của não người bằng **3 biến số DSR**:

* **$S$ (Stability — Độ ổn định, đơn vị ngày):** Khoảng thời gian để xác suất nhớ một từ giảm từ `100%` xuống mốc mục tiêu **`90%`**.
* **$D$ (Difficulty — Độ khó cố hữu, `1.0` đến `10.0`):** Phản ánh mức độ khó riêng của từng từ; tự điều chỉnh và có cơ chế kéo nhẹ về trung bình (*mean reversion*).
* **$R$ (Retrievability — Khả năng truy hồi):** Xác suất bạn còn nhớ từ tại thời điểm sau $t$ ngày kể từ lần ôn cuối:
  $$R(t, S) = \left(1 + \frac{19}{81} \cdot \frac{t}{S}\right)^{-0.5}$$
  *(Khi $t = S$ ngày, $R$ chính xác bằng `0.90` — tức hệ thống hẹn ôn lại đúng lúc khả năng nhớ chạm ngưỡng 90%).*

**Các cơ chế thông minh được cài đặt sẵn:**
1. **4 mức đánh giá chuẩn Anki trên Flashcard (`Quên / Khó / Nhớ / Dễ`):** Mỗi nút tính trước khoảng thời gian hẹn ôn tiếp theo để người học chủ động lượng sức.
2. **Hiệu ứng thưởng quá hạn (*Overdue Spacing Bonus*):** Nếu một từ có `S = 6` ngày nhưng bạn bỏ qua 2–3 tháng chưa ôn ($R$ tụt xuống `~49%`) mà hôm nay vẫn nhớ đúng, FSRS hiểu từ đó đã ăn sâu hơn dự kiến và đẩy lịch ôn tiếp theo ra xa hơn (`1.5 tháng` / `5.5 tháng`), cắt bỏ các lượt ôn dư thừa.
3. **Bảo toàn dấu vết trí nhớ hậu quên (*Post-Lapse Stability*):** Từ đã học vững (`S = 60`) nếu lỡ bấm `Quên` sẽ được đặt lại lịch ngày mai (`interval = 1 ngày`) nhưng giữ một phần $S$ nền (`> 3 ngày`) thay vì xóa sạch về `0.41` như thuật toán cũ, giúp hôm sau nhớ lại là bật lại nhịp nhanh (`>= 6 ngày`).
4. **Chống cày nhồi cùng ngày (`elapsedDays === 0`):** Ôn đi ôn lại liên tiếp nhiều lần trong cùng một ngày sẽ bị chặn tăng vọt `S`, tránh tình trạng ảo giác thành thạo.
5. **Di cư không mất dữ liệu (`migrateSM2ToFSRS`):** Tự động chuyển toàn bộ bản ghi SM-2 cũ (`interval`, `repetition`, `easinessFactor`, `nextReviewDate`) sang chuẩn FSRS khi mở ứng dụng (`persist version: 3`) hoặc khi nạp file sao lưu JSON cũ.

---

### 2. Thuật Toán Chấm Điểm Phát Âm Đa Tầng & Sửa Lỗi Mic Thông Minh
Màn hình luyện hội thoại **Kaiwa** phân tích phát âm trực tiếp của người học so với câu mẫu:

1. **Khắc phục triệt để lỗi tự ngắt Micro sau 0.5s – 1s:**
   * **Initial Grace Period 5.0s:** Cho phép học viên chuẩn bị và lấy hơi; hệ thống bỏ qua lỗi giả `no-speech` và tự kết nối lại nếu trình duyệt kích hoạt `onend` sớm.
   * **Trailing Silence 1.8s:** Tự động phát hiện khi dứt câu (im lặng 1.8s) để chốt kết quả và đóng mic.
   * **Safety Timeout 10.0s:** Khống chế thời gian tối đa mỗi lượt thu âm để bảo vệ micro và pin.
2. **Quy hoạch động Levenshtein tiết kiệm bộ nhớ $O(\min(M, N))$:** Duy trì 2 hàng luân phiên (`previousRow` và `currentRow`) thay vì dựng toàn bộ ma trận $O(M \times N)$.
3. **So khớp ngữ âm đa tầng (Phonetic Normalization):**
   * Tự động chuẩn hóa phát âm trợ từ theo ngữ cảnh câu tiếng Nhật: `は` ➔ `わ`, `を` ➔ `お` (không làm sai các từ chứa `は` gốc như `おはよう`), đồng thời lọc ký tự mũi tên `➔`.
   * Chấm điểm song song trên 3 tầng: **Kanji gốc**, **Kana ngữ âm** và **Romaji**, bù trừ dung sai trường âm / âm ngắt ($\ge 75\%$ tính đạt).
4. **Hiển thị luồng văn bản thời gian thực & Nhận diện Trình duyệt:** Hiển thị văn bản đang nói (*interim results*) và hướng dẫn người dùng Brave chuyển sang Chrome/Edge để dùng Web Speech API ổn định.

---

### 3. Bộ Gõ WanaKana IME, Typing Validator & Phòng Thu Dictation Lab
* **Real-Time IME State Machine:** Chuyển đổi âm tiết theo thời gian thực (`wa` ➔ `わ`, `ko-hi-` ➔ `コーヒー`) và tự xử lý ký tự `n` lơ lửng cuối chuỗi thành `ん` khi nhấn Enter.
* **Flexible Multi-Match & Siết Chống Ăn Gian (`typingValidator.js`):**
  - Nhánh `to_ja`: Chấp nhận Kanji, Hiragana, Katakana, Romaji chuẩn Hepburn/Kunrei và từ điển Katakana trường âm macron; **dung sai Levenshtein `<= 1` chỉ áp dụng với từ dài $\ge 6$ kana và không chứa chữ số** (tránh nhận nhầm `いちじ` thành `にじ` hay từ ngắn).
  - Nhánh `to_vi`: Chấp nhận có/không dấu, tự sửa lỗi khoảng trắng OCR tiếng Việt, đối chiếu cụm nghĩa theo ranh giới từ (chặn gõ 1–2 chữ cái ăn điểm); Levenshtein `<= 1` chỉ bật cho nghĩa dài $\ge 6$ ký tự và **khớp tuyệt đối phần số học** (`extractDigits`).
* **Hệ thống gợi ý 2 cấp độ chống lộ đáp án (`generateHint`):**
  - Cấp 1 (`to_ja`): Hiển thị ký tự mở đầu + dấu gạch dưới + tổng số ký tự.
  - Cấp 2 (`to_ja`): Chỉ hiển thị 2 ký tự Kana đầu + phiên âm Romaji của 2 ký tự đầu (`...`) thay vì lộ cả từ.
* **Phòng thu chép chính tả (Dictation Lab):** Ẩn toàn bộ chữ viết và nghĩa; tự phát âm khi sang câu, visualizer 7 cột sóng âm, bộ chỉnh tốc độ `0.75x / 1.0x / 1.25x` và bảng đối chiếu đáp án ngay khi nộp bài.

---

### 4. Thuật Toán Xáo Trộn Fisher-Yates $O(N)$ & Đấu Phản Xạ Sakura Match
Quiz Engine và Sakura Match sử dụng **Fisher-Yates (Knuth) Shuffle** ($O(N)$ tại chỗ):
1. Chọn ngẫu nhiên $K$ cặp từ không trùng nghĩa tiếng Việt (6 cặp cho `4x3`, 8 cặp cho `4x4`, 10 cặp cho `5x4`).
2. Tách mỗi từ thành 1 thẻ tiếng Nhật và 1 thẻ nghĩa tiếng Việt có cùng `pairId`, xáo trộn toàn lưới trước khi hiển thị.
3. **Công thức điểm Gamification:**
   $$\text{Score} = \sum (\text{Base} \times (1 + \text{Combo} \times 0.2)) + \max(0, \text{SecondsLeft}) \times 30$$

---

### 5. Thuật Toán Năng Lực 5 Chiều & Ma Trận Nhiệt 365 Ngày (`statsUtils.js`)
* **Radar 5 trục (SVG thuần 60fps):**
  - **Từ vựng:** Tỉ lệ từ đã học trên `965` từ (tối đa 80 điểm) + tỉ lệ từ đạt trí nhớ dài hạn (`stability >= 14` hoặc `interval >= 14` hoặc `repetition >= 3`, thưởng tối đa 20 điểm), đồng thời tính **`avgRetrievability` (Nhớ TB %)** và `dueCount`.
  - **Hán tự:** Tỉ lệ trên `60` chữ Hán N5.
  - **Bảng chữ cái:** Dựa trên độ chính xác Quiz Kana và lượng từ vựng đã đọc được.
  - **Ngữ pháp:** Tỉ lệ trên `65` mẫu ngữ pháp (chuẩn hóa ID `L01_G01`).
  - **Nghe & Nói:** Số bài Kaiwa đã luyện và điểm phát âm trung bình.
* **Xếp hạng 5 bậc:** *👑 Nihongo Master* ($\ge 90$), *🏯 Cao Thủ N5* ($\ge 70$), *⚔️ Chiến Binh Tiếng Nhật* ($\ge 45$), *🌿 Người Học Chăm Chỉ* ($\ge 20$), *🌸 Tân Binh Nhập Môn* ($< 20$).
* **Activity Heatmap 365 ngày (53 tuần $\times$ 7 ngày):**
  - Truy hồi timestamp quá khứ (`learnedAt`, `lastReviewedAt`, `kanji_learned`, `mistake_vault`, `bonsai_state.lastWateredDate`) chuẩn hóa theo **giờ địa phương** (tránh lệch ngày UTC+7).
  - Phân cấp 5 mức độ màu Sakura: Level 0 (`0`), Level 1 (`1–2`), Level 2 (`3–5`), Level 3 (`6–9`), Level 4 (`>= 10` hoạt động/ngày).

---

## 📖 Cẩm Nang Đọc Hiểu Các Chỉ Số & Cơ Chế Trong Ứng Dụng

Mục này giúp bạn (và người dùng xem app lần đầu) đọc hiểu ngay ý nghĩa thực tế của từng con số đang hiện trên màn hình:

| Màn hình | Ký hiệu / Thông số | Ý nghĩa & Nguồn số liệu thực tế |
| :--- | :--- | :--- |
| **Flashcard 3D** | Ô hồng góc trái mặt sau (vd: `1.1 私の名前…`) | Tên chủ đề giao tiếp (*Can-do*) của bài học lấy từ `sectionTitle` (rút gọn bằng `…` để vừa khung thẻ). |
| **Flashcard 3D** | `🆕 Thẻ mới` | Từ vựng chưa từng qua lượt chấm điểm FSRS nào trong bộ nhớ trình duyệt. |
| **Flashcard 3D** | `🧠 Nhớ XX% • S:Yd` | **`Nhớ XX%`:** Xác suất não còn nhớ từ tại **hôm nay** (*Retrievability $R$*). Vừa xem đáp án xong là `100%`, để lâu không ôn sẽ giảm dần (vd: `49%`).<br>**`S:Yd`:** *Stability* (Độ ổn định, tính bằng ngày) — sau `Y` ngày không ôn thì độ nhớ chạm `90%`. *(Lưu ý: vừa bấm **Quên** trên thẻ mới sẽ gán `S = 0.41` ngày $\approx 10$ tiếng, giao diện làm tròn nguyên hiện `S:0d`, rê chuột vào huy hiệu sẽ thấy số lẻ `0.41 ngày`)*. |
| **Flashcard 3D** | 4 nút `Quên / Khó / Nhớ / Dễ` + thời gian bên dưới | Số ngày/tháng ghi ở dưới là **lịch dự báo ngày ôn tiếp theo** nếu bạn chọn mức đó (nút **Nhớ** là mức chuẩn; từ từng học lâu ngày ôn lại đúng sẽ được thưởng nhảy lịch xa để giảm ôn thừa). |
| **Thống kê (`/stats`)** | `144 / 965` | Tổng số **Từ vựng** bạn đã học/từng làm trên tổng `965` từ chuẩn giáo trình (tách riêng với 65 mẫu Ngữ pháp và 60 Hán tự). |
| **Thống kê (`/stats`)** | `🌟 2 từ dài hạn (≥14d)` | Bộ đếm tự động tăng (tối đa `965`), đếm số từ có `stability >= 14` ngày, `interval >= 14` ngày hoặc trả lời đúng liên tiếp `>= 3` lần. |
| **Thống kê (`/stats`)** | `🧠 Nhớ TB: 31%` | Trung bình cộng tỷ lệ nhớ ($R\%$) hiện tại của các từ vựng đã từng ôn. Làm vài lượt ôn lại các từ cũ đến hạn là chỉ số này sẽ tăng nhanh về `85%–95%`. |
| **Quiz Setup** | `Tổng kho: 50 từ vựng` | Tổng số từ thuộc **phạm vi bài đang chọn** (vd: Bài 1 có `50` từ). Chọn **🌟 Tất cả 15 bài** ở bên dưới sẽ mở toàn kho **`965` từ**. |
| **Hộp Cứu Hộ 🚨** | Tốt nghiệp từ làm sai | Mỗi lần trả lời sai hoặc bấm `Quên`, từ được ghi nhận tăng `wrongCount`. Bạn cần trả lời đúng liên tiếp đủ số lần sai (`consecutiveCorrect >= wrongCount`) để từ đó "tốt nghiệp" khỏi hộp. |
| **Sao Lưu JSON (`v3`)** | `Từ vựng`, `mẫu ngữ pháp`, `chờ đồng bộ` | File `.json` lưu toàn bộ trạng thái FSRS, Kanji, Ngữ pháp, Sakura Match, cài đặt Furigana và hàng đợi `sync_queue` (chờ đồng bộ khi nối Backend `P2.1`). Import lại file cũ hơn tự động di cư lên Canonical ID & FSRS mà không mất dữ liệu. |

---

## 🚀 Các Tính Năng Cốt Lõi (Core Features)

| Biểu tượng | Tính năng | Mô tả chi tiết |
| :---: | :--- | :--- |
| 🌸 | **Đại Sảnh Đón Tiếp (Welcome Hub)** | Màn hình Hero chuẩn EdTech (15 bài học, 965 từ vựng, cỗ máy trí nhớ **FSRS**, 100% PWA Offline), phím tắt học cấp tốc và nút Trang Chủ trên thanh điều hướng. |
| 🎴 | **Thẻ Ghi Nhớ Flashcard 3D (FSRS)** | Lật thẻ không gian 3D mượt mà, phát âm bản ngữ, phiên âm Furigana, huy hiệu độ nhớ `R% / S` và **4 nút đánh giá chuẩn Anki (`Quên / Khó / Nhớ / Dễ`)** kèm dự báo ngày ôn. |
| 🈸 | **Hán Tự N5 & Bảng Vẽ Canvas** | 60 Hán tự căn bản N5 kèm âm Hán-Việt, Onyomi, Kunyomi và số nét chính xác; bảng vẽ Canvas lưới chữ điền $2 \times 2$ (hỗ trợ cảm ứng đa điểm mượt, token Undo), tìm kiếm không dấu & hoạt họa thứ tự nét bút SVG. |
| ⚔️ | **Đấu Trường Kanji Quiz** | Chuẩn Orchestrator Pattern (`KanjiQuizSetupView`, `KanjiQuizPlayView`, `KanjiQuizResultView`); 3 chế độ thi: Hán tự ➔ Nghĩa/Hán Việt, Nghĩa ➔ Hán tự, Đọc Furigana; hỗ trợ pool `< 4` chữ khi lọc chữ chưa thuộc & thử thách lại chữ sai. |
| ⛩️ | **Bảng Chữ Cái Kana Master (Tofugu)** | Bảng Hiragana & Katakana (104 âm), bổ sung Katakana Dakuten `ヴ` và **8 hàng Katakana mở rộng**; chế độ **Speed Typing** phản xạ Romaji và trắc nghiệm độc lập chống bấm đúp. |
| 🎙️ | **Phòng Luyện Nói Kaiwa AI** | Luyện phát âm qua Micro cho 60 câu đối thoại đời sống; Grace Period 5s, tự chốt điểm 1.8s sau khi dứt câu, luồng chữ thời gian thực, chuẩn hóa trợ từ `は ➔ わ` & Levenshtein đa tầng (tối ưu nhất trên Chrome & Edge). |
| ⌨️ | **Luyện Gõ Từ Vựng (Typing Mode)** | Bộ gõ WanaKana rớt âm tự động, thanh IME `[あ] [ア] [ABC] [VI]`, nhận diện đồng thời Kanji/Kana/Romaji/Việt, gợi ý 2 nấc chống lộ đáp án, siết Levenshtein & khớp chữ số, điều khiển Enter 2 lần. |
| 🎧 | **Phòng Thu Chép Chính Tả (Dictation Lab)** | Ẩn chữ viết và nghĩa, visualizer 7 cột sóng âm, điều chỉnh tốc độ `0.75x / 1.0x / 1.25x`, nghe và gõ lại chính xác từ vựng kèm đối chiếu đáp án. |
| 📝 | **Đấu Trường Quiz Tổng Hợp 15 Bài** | Luyện theo từng bài hoặc gộp liên bài (`1–3`, `1–5`, `1–10`, toàn bộ 15 bài), lọc thông minh từ đến hạn **FSRS**, đảo chiều đề thi, cứu hộ từ sai và tự động cập nhật FSRS + Streak. |
| 🌸 | **Minigame Đấu Phản Xạ Sakura Match** | Lật thẻ nối từ 60 giây (`4x3`, `4x4`, `5x4`), khử trùng nghĩa trên bàn cờ, hiệu ứng âm thanh Web Audio và bảng vàng kỷ lục Highscores gắn kết Backup/Restore. |
| 📊 | **Trung Tâm Thống Kê & Radar 5 Chiều** | Biểu đồ mạng nhện SVG 5 kỹ năng, 4 thẻ chỉ số (**Từ Vựng FSRS + Nhớ TB %**, Hán Tự & Ngữ Pháp, Chuỗi & Bonsai, Sakura Match & Sổ Lỗi), danh hiệu, lời khuyên AI, Heatmap 365 ngày & tiến độ chi tiết 15 bài. |
| 🌿 | **Vườn Bonsai Tăng Trưởng (Sakura Garden)** | Cây Bonsai hoa anh đào SVG tiến hóa qua 5 cấp độ theo chuỗi Streak, tưới nước mỗi ngày và trích dẫn Zen Nhật Bản. |
| ⚠️ | **Sổ Tay Điểm Yếu & Hộp Cứu Hộ (Mistake Vault)** | Tự gom từ sai theo Canonical ID (hỗ trợ cả Từ vựng, Ngữ pháp `L01_G01`, Kanji), ôn luyện trực tiếp và tốt nghiệp khi trả lời đúng liên tiếp bằng số lần đã sai. |
| 📖 | **Từ Điển & Dịch Thuật Đa Tầng** | Tra cứu tức thì 965 từ vựng & 60 Hán tự N5 khi offline không cần mạng (hỗ trợ không dấu, Romaji, Kana); dịch tự động an toàn mạng với `AbortController`, fallback 3 tầng & Transliteration Guard. |
| 💾 | **Sao Lưu & Khôi Phục Ký Ức (Backup v3)** | Xuất/nhập file JSON (tách rõ Từ vựng, Mẫu ngữ pháp, Chữ Hán, Hộp cứu hộ, Streak, Bonsai, Sakura Match, Furigana & `sync_queue`) kèm Schema Guard & tự nâng cấp dữ liệu cũ. |
| 🌸 | **GPU Sakura Falling Effect** | Cánh hoa anh đào rơi nhẹ nhàng trên GPU compositor layer ở 60fps, tôn trọng khả năng tiếp cận (A11y modal `role="dialog"`, phím `Escape`). |

---

## 📂 Cấu Trúc Thư Mục Dự Án (Project Structure)

```text
Japanese Learning/
├── public/                         # Tài nguyên tĩnh & cấu hình PWA / Hosting
│   ├── _redirects                  # Quy tắc rewrite SPA cho Cloudflare Pages / Netlify
│   ├── favicon.svg                 # Biểu tượng hoa anh đào Sakura
│   ├── manifest.json               # Khai báo Web App Manifest (PWA)
│   └── sw.js                       # Service Worker (Pre-cache, App Shell fallback & Dev bypass)
├── scripts/                        # Công cụ Python ETL & kiểm tra dữ liệu giáo trình
│   ├── export_grammar.py           # Pipeline trích xuất ngữ pháp từ Excel sang src/data/grammar.js
│   ├── extract_vocabulary.py       # Công cụ trích xuất & chuẩn hóa từ vựng PDF sách hồng
│   └── ...                         # Các script audit đối chiếu từ vựng, bài học & cấu trúc
├── src/
│   ├── components/                 # Các khối giao diện React 19 (UI Components)
│   │   ├── Backup/                 # BackupRestoreModal.jsx (Export/Import JSON v3 & tách Từ vựng/Ngữ pháp)
│   │   ├── Dictionary/             # Translator.jsx (AbortController), Input/Output, History, LexiconCard, SpellChip
│   │   ├── Garden/                 # SakuraGarden.jsx (Vườn Bonsai SVG 5 cấp độ)
│   │   ├── Grammar/                # GrammarCard.jsx, GrammarScreen.jsx (65 mẫu ngữ pháp Canonical ID)
│   │   ├── Kaiwa/                  # KaiwaCard.jsx, KaiwaScreen.jsx (Voice AI & Shadowing)
│   │   ├── Kana/                   # KanaMatrixView, KanaQuizMultipleChoice, KanaQuizSetup, KanaResultsModal, KanaScreen, KanaSpeedTyping
│   │   ├── Kanji/                  # KanjiCanvasPad, KanjiDetailModal, KanjiGrid, KanjiQuiz, KanjiScreen, KanjiStrokeAnimator + views/
│   │   ├── Match/                  # MatchCard, MatchHighscoreModal, MatchLobbyView, MatchVictoryModal, SakuraMatchScreen, matchUtils
│   │   ├── Quiz/                   # QuizScreen (Orchestrator), QuizTypingInput + views/ (Config, Choice, Dictation, Result)
│   │   ├── Rescue/                 # MistakeVaultModal.jsx (Hộp Cứu Hộ & ôn tập điểm yếu)
│   │   ├── Splash/                 # SplashScreen.jsx (Màn hình mở đầu danh ngôn Zen)
│   │   ├── Stats/                  # StatsScreen.jsx, StatsRadarChart.jsx, StatsHeatmap.jsx
│   │   ├── Vocab/                  # Flashcard.jsx (3D Flip + 4 nút FSRS), VocabScreen.jsx (Chip độ nhớ R% / Cần ôn)
│   │   ├── Welcome/                # WelcomeScreen.jsx (Hero Onboarding Landing Hub)
│   │   ├── Dashboard.jsx           # Bảng tiến độ bài học động & lộ trình Dekiru Nihongo
│   │   ├── ErrorBoundary.jsx       # Vùng cách ly lỗi Runtime & lỗi tải chunk
│   │   ├── FuriganaSwitch.jsx      # Công tắc bật/tắt Furigana 0ms toàn ứng dụng
│   │   ├── FuriganaText.jsx        # Component hiển thị thẻ <ruby> chuẩn Nhật Bản
│   │   └── LessonModal.jsx         # Modal chọn kỹ năng của từng bài học (A11y Esc/Portal)
│   ├── data/                       # Dữ liệu gốc (chỉ truy xuất thông qua tầng src/services/)
│   │   ├── grammar.js              # 65 mẫu ngữ pháp (15 bài Dekiru N5)
│   │   ├── kaiwaData.js            # 60 đoạn hội thoại thực tế
│   │   ├── kanaData.js             # 104 âm Hiragana & Katakana mở rộng
│   │   ├── kanjiData.js            # 60 chữ Hán N5 kèm nét vẽ SVG
│   │   ├── offlineDictionary.js    # Từ điển offline bổ trợ tra cứu 0ms
│   │   └── vocabulary.js           # 965 từ vựng đối chiếu sách hồng
│   ├── hooks/                      # Custom Hooks nghiệp vụ
│   │   ├── useAsyncService.js      # Hook đồng bộ state bất đồng bộ với Async Services
│   │   ├── useAudioPlayer.js       # Singleton Audio Manager + Fallback TTS
│   │   ├── useProgress.js          # Facade Hook & Atomic Selectors (useLearnedItemRecord, useSyncQueue...)
│   │   ├── useQuizEngine.js        # State Machine trắc nghiệm/tự luận & Fisher-Yates shuffle
│   │   └── useSpeechRecognition.js # Web Speech API wrapper với Smart 3-Tier Auto-Stop
│   ├── services/                   # Tầng dịch vụ bất đồng bộ (Tiền đề nối Backend Java P2.1)
│   │   ├── apiClient.js            # HTTP Fetch client chuẩn bị sẵn cho REST API
│   │   ├── contentService.js       # Truy xuất động danh sách bài, từ vựng, ngữ pháp, Kanji, Kaiwa
│   │   ├── dictionaryService.js    # Dịch đa tầng Google Translate / MyMemory & từ điển nội bộ
│   │   ├── kanaService.js          # Truy xuất dữ liệu bảng chữ cái Kana
│   │   └── syncService.js          # Đóng gói & đẩy hàng đợi Offline Sync Queue
│   ├── store/                      # Quản lý trạng thái tập trung (Zustand 5)
│   │   ├── progressStore.js        # Persist v3, di cư Canonical ID + FSRS, Sync Queue, Schema Guard
│   │   └── settingsStore.js        # Tùy chọn giao diện (hiển thị Furigana)
│   ├── styles/                     # Stylesheet phân tách theo phân hệ
│   │   ├── furigana.css            # Ẩn/hiện Furigana 0ms không re-render
│   │   ├── match.css               # Hiệu ứng thẻ bài & lưới Sakura Match
│   │   ├── quiz.css                # Giao diện Quiz, WanaKana IME & sóng âm Dictation
│   │   ├── sakura.css              # Bảng màu Sakura & GPU Falling Effect
│   │   └── stats.css               # Radar 5D & Activity Heatmap 365 ngày
│   ├── utils/                      # Thư viện thuật toán thuần túy
│   │   ├── canonicalIds.js         # Chuẩn hóa & tương thích ngược ID SQL-safe (L01_V001, L01_G01, K001, L01_K01)
│   │   ├── fsrsAlgo.js             # Cỗ máy trí nhớ não bộ FSRS-4.5 (DSR, dự báo 4 nút, di cư SM-2)
│   │   ├── localDictionary.js      # Tra cứu từ điển nội bộ 0ms không dấu & precomputed index
│   │   ├── romajiConverter.js      # Chuyển đổi Romaji <-> Kana chuẩn hóa qua WanaKana
│   │   ├── soundEffects.js         # Web Audio API Synthesizer (SFX game & thẻ)
│   │   ├── srsAlgo.js              # Tiện ích ngày lịch địa phương & hàm SM-2 tương thích ngược
│   │   ├── statsUtils.js           # Radar 5D, Nhớ TB % FSRS, Heatmap 365d & tiến độ bài học động
│   │   ├── stringUtils.js          # Chuẩn hóa WanaKana, Levenshtein O(min(M,N)) & trợ từ は➔わ
│   │   └── typingValidator.js      # Kiểm duyệt đáp án tự luận đa tầng & Hint thông minh
│   ├── App.css                     # Stylesheet toàn cục (font Noto Sans JP ưu tiên)
│   ├── App.jsx                     # Root layout, BrowserRouter & Lazy routes
│   ├── index.css                   # CSS nền & font chữ
│   ├── main.jsx                    # Điểm khởi chạy bọc <BrowserRouter>
│   └── registerServiceWorker.js    # Đăng ký SW ở PROD & async unregister sạch ở DEV
├── .oxlintrc.json                  # Cấu hình quy tắc Linter Rust (Oxlint)
├── index.html                      # HTML gốc (PWA manifest + viewport chuẩn A11y)
├── master_roadmap.md               # Lộ trình kỹ thuật tổng thể P0.1 ➔ P3.2
├── package.json                    # Phụ thuộc & scripts npm
├── start.bat                       # Khởi chạy 1-click trên Windows
├── vercel.json                     # SPA rewrites + HTTP Security Headers cho Vercel
└── vite.config.js                  # Cấu hình Vite 8.3 (manualChunks, loại trừ _redirects khỏi precache)
```

---

## 🛠️ Hướng Dẫn Cài Đặt & Khởi Chạy (Getting Started)

### 1. Yêu Cầu Môi Trường & Trình Duyệt Khuyến Nghị
* **Node.js**: Phiên bản `18.0.0` trở lên (khuyến nghị bản LTS).
* **Python**: Phiên bản `3.9+` *(chỉ cần khi chạy lại script ETL dữ liệu trong `scripts/`)*.
* **Khuyến nghị Trình duyệt:**
  * 🌟 **Google Chrome** hoặc **Microsoft Edge (Khuyến nghị cao nhất):** Hỗ trợ đầy đủ 100% tính năng, bao gồm **Phòng Luyện Nói AI & Chấm điểm Micro** (Web Speech API).
  * 🦁 **Brave Browser / Firefox / Cốc Cốc:** Hoạt động tốt 99% tính năng (FSRS Flashcard, Ngữ pháp, Kanji Canvas, Quiz, Dictation Lab, Sakura Match, Thống kê Radar, Từ điển...). *Lưu ý:* Brave chặn dịch vụ nhận diện giọng nói đám mây của Google nên tính năng Mic Kaiwa cần chuyển sang Chrome hoặc Edge.

---

### 2. Cài Đặt & Chạy Ứng Dụng
```bash
# 1. Clone mã nguồn về máy
git clone https://github.com/CrownlessMeowZ/Japanese-Learning.git
cd Japanese-Learning

# 2. Cài đặt dependencies
npm install

# 3. Chạy môi trường phát triển (http://localhost:5173)
npm run dev
```

> 💡 **Mẹo dành cho Windows:** Click đúp file **`start.bat`** ở thư mục gốc để tự động khởi chạy dev server và mở trình duyệt.

---

### 3. Kiểm Tra Mã Nguồn & Đóng Gói Production
```bash
# Kiểm tra Linter bằng Oxlint (kỳ vọng: 0 warnings, 0 errors trên 86 files)
npm run lint

# Đóng gói bản Production tối ưu vào dist/ (kèm Service Worker & _redirects / vercel.json)
npm run build

# Xem trước bản build thực tế trên máy
npm run preview
```

---

### 4. Cập Nhật Dữ Liệu Ngữ Pháp (ETL Pipeline — Tùy Chọn)
```bash
pip install pandas openpyxl
python scripts/export_grammar.py
```

---

## 🗺️ Lộ Trình Phát Triển (Roadmap P0.1 ➔ P3.2)

| Giai đoạn | Trạng thái / Ưu tiên | Tính năng & Hạng mục định hướng | Công nghệ & Giá trị cốt lõi mang lại |
| :---: | :---: | :--- | :--- |
| **P0.1** | **Critical** *(Đã hoàn thành)* | 🛠️ **Hotfix Nghiệp Vụ, Dữ Liệu Gốc & Hiển Thị Chữ Nhật** | Chuẩn hóa dữ liệu gốc (`しょうゆ`, `なんじ`, `chizu`, `strokeCount` 10 Hán tự), siết chấm điểm `to_vi` & Hint cấp 2, Canonical ID ngữ pháp `L01_G01`, `<ruby>` nằm chuẩn trên Kanji, phím `Enter` lần 2, chống lộ đáp án, khóa double-click `KanaScreen`, khử trùng nghĩa `SakuraMatch`, font `Noto Sans JP` + mở zoom mobile. |
| **P0.2** | **High** *(Đã hoàn thành)* | 🛡️ **Ổn Định Store, Mạng, ErrorBoundary & PWA Offline** | Vá `Mistake Vault` key collision, bỏ `\|\|` tạo object mới trong selector React 19, tự reset Streak qua ngày, Heatmap theo giờ địa phương, gộp `SakuraMatch` + `settings` vào Backup/Restore kèm Schema Guard, thêm `AbortController` cho `Translator`, bọc `ErrorBoundary` & pre-cache PWA Offline. |
| **P0.3** | **High/Medium** *(Đã hoàn thành)* | 🔧 **Vá Dứt Điểm Runtime, Audio/Speech, Validator & UI/Modal** | Tách side-effect khỏi timer `SakuraMatch`, dọn timer & `speechSynthesis.cancel()` khi unmount, `fallbackText` audio lỗi, `await` gỡ SW DEV + bắt `controllerchange` PROD, siết Levenshtein `>= 6` kana + khớp số, sửa regex trợ từ `は➔わ` Kaiwa, vá Undo Canvas cảm ứng, modal A11y (`role="dialog"`, `Escape`) & fix Heatmap/Vocab/Quiz edge cases. |
| **P1.1** | **High** *(Đã hoàn thành)* | 🔗 **Routing URL Thực, Tầng Services Async & Sync Queue** | Gắn `BrowserRouter` (`react-router-dom`), cấu hình deploy SPA (`vercel.json`, `public/_redirects`, App Shell fallback `sw.js`), tách toàn bộ 23 chỗ import cứng `src/data/` sang `src/services/` (`async/await`), gỡ giới hạn cứng 15 bài, chuẩn hóa Canonical IDs (`L01_V001`, `L01_G01`, `K001`, `L01_K01`) & hàng đợi Offline Sync Queue. |
| **P1.2** | **Medium-High** *(Đã hoàn thành)* | 🧠 **Cỗ Máy Trí Nhớ Não Bộ FSRS (`src/utils/fsrsAlgo.js`)** | Nâng cấp từ SM-2 lên **FSRS-4.5** theo mô hình $S, D, R$; chống cày nhồi cùng ngày, bảo toàn dấu vết *post-lapse*, tự động di cư 100% dữ liệu SM-2 cũ (`persist v3`), nâng cấp `Flashcard.jsx` lên 4 nút (`Quên / Khó / Nhớ / Dễ`) kèm dự báo ngày, thống kê `Nhớ TB %` & tách bạch số đếm Từ vựng/Ngữ pháp khi Sao lưu/Khôi phục. |
| **P2.1** | **High** *(Kế tiếp)* | ☕ **Backend Fullstack Java Core & Spring Boot 3** | Kiến trúc tách FE CDN (Vercel/Cloudflare Pages) + BE Java VPS sau Cloudflare Proxy; **Spring Boot 3**, bảo mật **Spring Security 6 + Stateless JWT**, CSDL **PostgreSQL/MySQL** (JPA/Hibernate), **Redis Caching**, Cronjob `@Scheduled` 00:00 & REST API đồng bộ `/api/v1/progress/sync` nhận Sync Queue từ `P1.1`. |
| **P2.2** | **Medium** | 🌸 **Đấu Trường Trí Tuệ Kotoba Wordle (言葉ワードル)** | Minigame giải đố từ vựng mỗi ngày (2–6 ô) kết nối trực tiếp Backend + Cronjob 00:00 + Redis Sorted Sets từ **P2.1**; bàn phím lai IME + Popover biến âm; AI Hint bảo mật khi $\le 3$ lượt; chống gian lận Page Visibility $> 2\text{s}$, khóa paste; bảng vàng phòng đấu bạn bè. |
| **P2.3** | **Medium** | 📚 **Mở Rộng Giáo Trình Lên JLPT N4 (Bài 16–30)** | Bổ sung 15 bài học tiếp theo (**Bài 16 – 30**) của giáo trình Dekiru Nihongo Sơ Trung cấp (~1.000 từ vựng N4, 60 mẫu ngữ pháp phức hợp), nạp qua tầng `src/services/` mà không phải viết lại giao diện. |
| **P3.1** | **Normal** | 🎙️ **Phòng Hội Thoại Nhập Vai Tình Huống Gemini AI** | Thực hành giao tiếp tự do không theo kịch bản (quán ramen, ga tàu, konbini, ryokan); phản hồi $< 1\text{s}$ qua **Google Gemini API**, nhận xét ngữ pháp tự nhiên & phát âm chuẩn Tokyo. |
| **P3.2** | **Low / R&D** | 🎵 **Trực Quan Hóa Cao Độ Ngữ Điệu (Pitch Accent F0)** | Trích xuất đường cong tần số cơ bản **F0** qua **Web Audio API `AnalyserNode`**, đối chiếu trực quan cao độ trầm bổng chuẩn Tokyo (*Atamadaka, Nakadaka, Odaka, Heiban*) ngay khi thu âm. |

> 📘 **Tài liệu Đặc tả Kỹ thuật & Kiến trúc Toàn diện:**  
> Chi tiết từng giai đoạn `P0.1 ➔ P3.2` và kiến trúc phân tầng được lưu tại **[master_roadmap.md](master_roadmap.md)**.

---

## 🤝 Đóng Góp & Phát Triển (Contributing)

Mọi ý tưởng cải tiến, báo cáo lỗi (Issue) hoặc yêu cầu kéo (Pull Request) nhằm nâng tầm dự án đều được chào đón theo tinh thần cộng đồng mã nguồn mở:

1. **Fork** repository này (`https://github.com/CrownlessMeowZ/Japanese-Learning`).
2. Tạo nhánh tính năng mới (`git checkout -b feature/Shin-Kinou`).
3. Cam kết thay đổi (`git commit -m 'feat: them tinh nang moi'`).
4. Đẩy nhánh lên GitHub (`git push origin feature/Shin-Kinou`) và mở **Pull Request**.

---

## 📜 Giấy Phép (License)

Dự án được phân phối dưới giấy phép mã nguồn mở **MIT License**. Bạn hoàn toàn có quyền sử dụng, sửa đổi và phân phối phục vụ mục đích học tập và nghiên cứu.

---

<div align="center">

🌸 **日本語の勉強を楽しんでください！** 🌸  
*(Chúc bạn có những giờ phút học tiếng Nhật tràn đầy niềm vui và sớm chinh phục được đỉnh cao ngôn ngữ!)*

</div>
