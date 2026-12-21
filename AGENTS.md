# Project Rules — Japanese Learning

## 1. Tech Stack & Source of Truth
- **Frontend (Offline-First PWA):** React 19, Vite 8, React Router v7, Zustand 5 (atomic selectors + `useShallow`), WanaKana 5.3, Oxlint, plain CSS stylesheets (`src/styles/`) alongside legacy inline style objects (migrating toward `DESIGN.md`, `tokens.css`, and per-screen CSS stylesheets; no `.module.css`).
- **Backend (Planned P2.1+):** Java 17/21, Spring Boot 3.x, Spring Security 6 (`HttpOnly; Secure; SameSite=Lax` Refresh Cookie + short-lived in-memory Access JWT), PostgreSQL (Spring Data JPA), Redis.
- **Roadmap & State:** Read `master_roadmap.md` before planning new milestones. Keep `master_roadmap.md` strictly forward-looking: when a milestone completes, remove its section from `master_roadmap.md` (keep only the brief baseline summary and remaining upcoming milestones), and update `README.md` only when user-facing features, architecture, or setup instructions change (skip doc updates for minor internal bugfixes).

## 2. Architecture & Data Boundaries
- **Service Layer Only:** Never re-introduce direct static imports of `src/data/*.js` inside UI components; route all content/dictionary fetches through `src/services/` (`apiClient`, `contentService`, `kanaService`, `dictionaryService`, `syncService`). Core lesson/quiz views fetch via `useAsyncService`, while multiple screens, route guards, store, and stats paths (30+ call sites across `App`, `Dashboard`, `LessonModal`, `Grammar`, `Kaiwa`, `Kana`, `Match`, `Translator`, `progressStore`, `statsUtils`) still use `*Sync()` helpers until dynamic lazy services (`P1.5`) and remote APIs (`P2.1`) replace them.
- **Large Data Files Cap:** When inspecting the 6 static data files in `src/data/` (`offlineDictionary.js`, `vocabulary.js`, `kanjiData.js`, `grammar.js`, `kaiwaData.js`, `kanaData.js`), read at most the first 30 lines for schema unless fixing a specific entry by line/ID.
- **Canonical IDs & Lossless Storage:** Preserve canonical ID formats (`src/utils/canonicalIds.js`: `L01_V001`, `L01_G01`, `K001`, `L01_K01`), offline `sync_queue`, and backward-compatible migrations across `progressStore`, `fsrsAlgo.js` (`FSRS-4.5`), and `BackupRestoreModal`.

## 3. Japanese UI, Audio & Lifecycle Standards
- **Typography & Ruby:** Keep standard `<ruby>`/`<rt>` Furigana positioning (`FuriganaText.jsx`), `Noto Sans JP` font priority, and `lang="ja"` on Japanese text containers.
- **Cleanup & React 19 Safety:** Keep Zustand selectors referentially stable (no inline `|| {}` fallback objects inside selectors), keep state updaters pure, and always clean up `Audio`, `speechSynthesis`, `SpeechRecognition`, timers, and Canvas listeners on unmount.
- **Backend Architecture (when `backend/` is added):** Follow strict layered architecture (`controller -> service -> repository`) with DTOs, Jakarta Bean Validation, and `@ControllerAdvice` global error handling.

## 4. Verification Before Completion
- After any Frontend code change, run `npm run lint` (`oxlint`) and `npm run build` (`vite build`), and fix all warnings/errors before reporting completion.
- When `backend/` exists and Java code is modified, run Maven/Gradle test/build checks as well.

## 5. Living Rules & Evolution (Not Hard-Locked)
- **Flexible by approval:** These conventions protect existing frontend stability against accidental regressions — they are NOT rigid locks. When an explicit user instruction or new milestone intentionally changes architecture, libraries, or data boundaries, explain the trade-off/impact, confirm with the user, and proceed.
- **Self-updating docs (only affected files):** Whenever an approved milestone or architectural shift lands, update ONLY whichever of `master_roadmap.md` (remove completed milestone, keep upcoming roadmap clean), `README.md` (features/architecture/setup), `AGENTS.md` (conventions/stack/architecture boundaries), and `DESIGN.md` (once created for UI tokens) are actually affected — never rewrite unaffected docs.
