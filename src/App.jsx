import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation, useParams } from 'react-router-dom';
import { SplashScreen } from './components/Splash/SplashScreen';
import { WelcomeScreen } from './components/Welcome/WelcomeScreen';
import { Dashboard } from './components/Dashboard';
import { FuriganaSwitch } from './components/FuriganaSwitch';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useDailyStreak } from './hooks/useProgress';
import { useProgressStore } from './store/progressStore';
import { getCurriculumMetaSync, isValidLessonIdSync } from './services/contentService';
import './styles/furigana.css';
import './styles/sakura.css';
import './App.css';

// Code Splitting (React.lazy): Tách các tab thành bundle riêng, tải theo nhu cầu (On-demand) để app khởi động tức thì
const QuizScreen = lazy(() => import('./components/Quiz/QuizScreen').then((m) => ({ default: m.QuizScreen })));
const GrammarScreen = lazy(() => import('./components/Grammar/GrammarScreen').then((m) => ({ default: m.GrammarScreen })));
const KaiwaScreen = lazy(() => import('./components/Kaiwa/KaiwaScreen').then((m) => ({ default: m.KaiwaScreen })));
const VocabScreen = lazy(() => import('./components/Vocab/VocabScreen').then((m) => ({ default: m.VocabScreen })));
const Translator = lazy(() => import('./components/Dictionary/Translator').then((m) => ({ default: m.Translator })));
const KanaScreen = lazy(() => import('./components/Kana/KanaScreen').then((m) => ({ default: m.KanaScreen })));
const KanjiScreen = lazy(() => import('./components/Kanji/KanjiScreen').then((m) => ({ default: m.KanjiScreen })));
const SakuraMatchScreen = lazy(() => import('./components/Match/SakuraMatchScreen').then((m) => ({ default: m.SakuraMatchScreen })));
const StatsScreen = lazy(() => import('./components/Stats/StatsScreen').then((m) => ({ default: m.StatsScreen })));
const BackupRestoreModal = lazy(() => import('./components/Backup/BackupRestoreModal').then((m) => ({ default: m.BackupRestoreModal })));

const LessonRouteGuard = ({ render }) => {
  const { lessonId } = useParams();
  const parsedLessonId = Number(lessonId);
  const isValid = isValidLessonIdSync(parsedLessonId);

  useEffect(() => {
    if (isValid) {
      useProgressStore.getState().setCurrentLesson(parsedLessonId);
    }
  }, [isValid, parsedLessonId]);

  if (!isValid) {
    return <Navigate to="/dashboard" replace />;
  }
  return render(parsedLessonId);
};

const MatchLessonRoute = ({ onBack }) => {
  const { lessonId } = useParams();
  const isAll = lessonId === 'all';
  const parsedLessonId = Number(lessonId);
  const isValid = isAll || isValidLessonIdSync(parsedLessonId);

  if (!isValid) {
    return <Navigate to="/match" replace />;
  }

  return (
    <SakuraMatchScreen
      key={`match-lesson-${lessonId}`}
      initialLessonId={isAll ? 'all' : parsedLessonId}
      onBack={onBack}
    />
  );
};

/**
 * App Root Component - Sakura EdTech App
 * Quản lý Layout, Sakura Petals Animation, Glassmorphism Header,
 * Trạng thái mạng Online/Offline (PWA) và URL Routing (BrowserRouter)
 */
export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalLessons } = getCurriculumMetaSync();

  // Trạng thái Intro Mở Đầu (SplashScreen): chỉ xuất hiện 1 lần đầu khi mở app (sessionStorage)
  // Khi reload (F5) hoặc ấn lại link sẽ không hiện lại; người dùng có thể bấm nút "✨ Intro" trên Header để xem lại bất cứ lúc nào
  const [showSplash, setShowSplash] = useState(() => {
    try {
      const hasSeen = sessionStorage.getItem('nihongo_intro_shown');
      if (!hasSeen) {
        sessionStorage.setItem('nihongo_intro_shown', 'true');
        return true;
      }
      return false;
    } catch {
      return false;
    }
  });

  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const dailyStreak = useDailyStreak();

  // Cuộn lên đầu trang khi chuyển route
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname]);

  // Tự động kiểm tra & reset Streak khi mở lại app hoặc chuyển sang ngày mới
  useEffect(() => {
    const syncStreak = () => {
      useProgressStore.getState().syncStreakWithToday();
    };
    syncStreak();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncStreak();
      }
    };

    window.addEventListener('focus', syncStreak);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const intervalId = window.setInterval(syncStreak, 60000);

    return () => {
      window.removeEventListener('focus', syncStreak);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.clearInterval(intervalId);
    };
  }, []);

  // Lắng nghe trạng thái kết nối mạng Online / Offline
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Navigation handlers (URL BrowserRouter)
  const handleOpenWelcome = () => navigate('/');
  const handleOpenDashboard = () => navigate('/dashboard');
  const handleOpenQuiz = (lessonId) => navigate(`/lessons/${lessonId}/quiz`);
  const handleOpenVocab = (lessonId) => navigate(`/lessons/${lessonId}/vocab`);
  const handleOpenGrammar = (lessonId) => navigate(`/lessons/${lessonId}/grammar`);
  const handleOpenKaiwa = (lessonId) => navigate(`/lessons/${lessonId}/kaiwa`);
  const handleOpenTranslator = () => navigate('/translator');
  const handleOpenKana = () => navigate('/kana');
  const handleOpenKanji = () => navigate('/kanji');
  const handleOpenMatch = (lessonId = null) =>
    navigate(lessonId !== null && lessonId !== undefined ? `/match/${lessonId}` : '/match');
  const handleOpenStats = () => navigate('/stats');

  const path = location.pathname;
  const isWelcomeActive = path === '/';
  const isDashboardActive = path === '/dashboard' || path.startsWith('/lessons/');
  const isKanaActive = path.startsWith('/kana');
  const isKanjiActive = path.startsWith('/kanji');
  const isTranslatorActive = path.startsWith('/translator');
  const isMatchActive = path === '/match' || path.startsWith('/match/');
  const isStatsActive = path.startsWith('/stats');

  return (
    <div className="app-container" style={{ minHeight: '100vh', backgroundColor: '#fff8fa', position: 'relative' }}>
      {/* 🌸 Intro Splash Screen (Mở đầu tự động chuyển vào màn hình chính sau ~2.2s) */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* 🌸 Falling Sakura Petals Animation (Pure CSS, GPU-Accelerated) */}
      <div className="sakura-bg" aria-hidden="true">
        {Array.from({ length: 13 }).map((_, i) => (
          <span key={i} className="petal" />
        ))}
      </div>

      {/* 🌸 Sticky Glassmorphism Header */}
      <header className="sakura-header-glass">
        <div style={styles.headerContent}>
          {/* Brand Logo & Title (Bấm vào để về màn hình mở đầu Welcome) */}
          <div style={styles.brand} onClick={handleOpenWelcome} title="Về trang giới thiệu mở đầu">
            <span style={{ fontSize: '1.9rem', filter: 'drop-shadow(0 2px 6px rgba(233, 30, 140, 0.25))' }}>
              🌸
            </span>
            <div>
              <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#e91e8c', letterSpacing: '-0.3px' }}>
                Nihongo Master
              </div>
              <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: '500' }}>
                Dekiru Nihongo Sơ Cấp
              </div>
            </div>
          </div>

          {/* Header Action Controls - Thứ tự: Khóa Học -> Bảng Chữ Cái -> Từ Điển -> Phiên Âm -> Số Lửa -> Intro */}
          <div style={styles.headerActions}>
            {/* Network Status Badge (Online / Offline PWA indicator) */}
            {!isOnline ? (
              <div style={styles.offlinePill} title={`Đang ở chế độ Ngoại tuyến (Offline PWA). Bạn vẫn học được đầy đủ ${totalLessons} bài học!`}>
                📴 Offline Mode
              </div>
            ) : null}

            {/* 0. Nút Trang Chủ (Welcome Screen) */}
            <button
              type="button"
              onClick={handleOpenWelcome}
              className={`sakura-nav-btn ${isWelcomeActive ? 'active' : ''}`}
              title="Về màn hình mở đầu giới thiệu & tính năng nổi bật"
            >
              🌸 Trang Chủ
            </button>

            {/* 1. Nút Khóa Học (Dashboard) */}
            <button
              type="button"
              onClick={handleOpenDashboard}
              className={`sakura-nav-btn ${isDashboardActive ? 'active' : ''}`}
              title={`Vào lộ trình ${totalLessons} bài học`}
            >
              📚 Khóa Học
            </button>

            {/* 2. Nút Bảng Chữ Cái (Kana Chart & Quiz Tofugu Style) */}
            <button
              type="button"
              onClick={handleOpenKana}
              className={`sakura-nav-btn ${isKanaActive ? 'active' : ''}`}
              title="Học Bảng Chữ Cái Hiragana & Katakana, Luyện phản xạ"
            >
              🔤 Bảng Chữ Cái
            </button>

            {/* 3. Nút Hán Tự (Kanji N5 Canvas) */}
            <button
              type="button"
              onClick={handleOpenKanji}
              className={`sakura-nav-btn ${isKanjiActive ? 'active' : ''}`}
              title="Học chữ Hán N5, Âm Hán Việt & Luyện viết trên Canvas"
            >
              🈸 Hán Tự
            </button>

            {/* 4. Nút Mở Từ Điển & Dịch Thuật */}
            <button
              type="button"
              onClick={handleOpenTranslator}
              className={`sakura-nav-btn ${isTranslatorActive ? 'active' : ''}`}
              title="Mở Từ Điển & Dịch Thuật AI (TTS)"
            >
              🔍 Từ Điển
            </button>

            {/* 4b. Nút Đấu Phản Xạ Sakura Match */}
            <button
              type="button"
              onClick={() => handleOpenMatch(null)}
              className={`sakura-nav-btn ${isMatchActive ? 'active' : ''}`}
              title="Minigame Đấu Phản Xạ Nối Từ Vựng 60 Giây"
            >
              🌸 Sakura Match
            </button>

            {/* 4c. Nút Trung Tâm Thống Kê & Radar Năng Lực (Bước 6) */}
            <button
              type="button"
              onClick={handleOpenStats}
              className={`sakura-nav-btn ${isStatsActive ? 'active' : ''}`}
              title="Trung tâm thống kê 5 kỹ năng & lịch cày cuốc 365 ngày"
            >
              📊 Thống Kê
            </button>

            {/* 5. Global Furigana Switch (Phiên Âm) */}
            <FuriganaSwitch />

            {/* 6. Gamified Streak Badge (Số lửa học mỗi ngày) */}
            <div className="sakura-streak-pill" title={`Chuỗi học tập liên tiếp: ${dailyStreak.count} ngày!`}>
              🔥 {dailyStreak.count} ngày
            </div>

            {/* 7. Nút Xem Intro Mở Đầu */}
            <button
              type="button"
              onClick={() => setShowSplash(true)}
              className="sakura-nav-btn"
              title="Bấm để xem lại màn hình Intro chào mừng & danh ngôn"
            >
              ✨ Intro
            </button>

            {/* 8. Nút Sao Lưu & Khôi Phục JSON */}
            <button
              type="button"
              onClick={() => setIsBackupModalOpen(true)}
              className="sakura-nav-btn"
              title="Sao lưu & Khôi phục dữ liệu học tập (JSON)"
            >
              💾 Sao Lưu
            </button>
          </div>
        </div>
      </header>

      {/* Main Content (URL Route Dispatcher kèm hiệu ứng chuyển tab sakura-tab-view & ErrorBoundary) */}
      <main style={{ position: 'relative', zIndex: 1, padding: '16px 0 40px' }}>
        <ErrorBoundary
          key={`eb-${location.pathname}`}
          level="route"
          onResetRoute={handleOpenWelcome}
        >
          <Suspense fallback={
            <div style={{ textAlign: 'center', padding: '80px 20px', color: '#e91e8c', fontWeight: '700' }}>
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px', animation: 'streakPulse 1.5s ease-in-out infinite' }}>🌸</span>
              Đang tải dữ liệu học tập...
            </div>
          }>
            <div key={location.pathname} className="sakura-tab-view">
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <WelcomeScreen
                      onStartLearning={handleOpenDashboard}
                      onOpenTranslator={handleOpenTranslator}
                      onOpenKana={handleOpenKana}
                      onOpenKanji={handleOpenKanji}
                      onOpenMatch={handleOpenMatch}
                      onOpenStats={handleOpenStats}
                      onSelectLesson={handleOpenVocab}
                    />
                  }
                />

                <Route
                  path="/dashboard"
                  element={
                    <Dashboard
                      onSelectQuiz={handleOpenQuiz}
                      onSelectVocab={handleOpenVocab}
                      onSelectGrammar={handleOpenGrammar}
                      onSelectKaiwa={handleOpenKaiwa}
                      onSelectMatch={handleOpenMatch}
                      onOpenMatch={handleOpenMatch}
                      onOpenStats={handleOpenStats}
                      onOpenTranslator={handleOpenTranslator}
                      onOpenKana={handleOpenKana}
                      onOpenKanji={handleOpenKanji}
                    />
                  }
                />

                <Route
                  path="/lessons/:lessonId/vocab"
                  element={
                    <LessonRouteGuard
                      render={(id) => <VocabScreen lessonId={id} onBack={handleOpenDashboard} />}
                    />
                  }
                />

                <Route
                  path="/lessons/:lessonId/grammar"
                  element={
                    <LessonRouteGuard
                      render={(id) => <GrammarScreen lessonId={id} onBack={handleOpenDashboard} />}
                    />
                  }
                />

                <Route
                  path="/lessons/:lessonId/kaiwa"
                  element={
                    <LessonRouteGuard
                      render={(id) => <KaiwaScreen lessonId={id} onBack={handleOpenDashboard} />}
                    />
                  }
                />

                <Route
                  path="/lessons/:lessonId/quiz"
                  element={
                    <LessonRouteGuard
                      render={(id) => <QuizScreen lessonId={id} onBack={handleOpenDashboard} />}
                    />
                  }
                />

                <Route
                  path="/match"
                  element={
                    <SakuraMatchScreen
                      key="match-lobby"
                      initialLessonId={null}
                      onBack={handleOpenDashboard}
                    />
                  }
                />

                <Route
                  path="/match/:lessonId"
                  element={<MatchLessonRoute onBack={handleOpenDashboard} />}
                />

                <Route path="/kana" element={<KanaScreen onBack={handleOpenDashboard} />} />
                <Route path="/kanji" element={<KanjiScreen onBack={handleOpenDashboard} />} />
                <Route path="/translator" element={<Translator onBack={handleOpenDashboard} />} />
                <Route
                  path="/stats"
                  element={
                    <StatsScreen
                      onBack={handleOpenDashboard}
                      onSelectLesson={handleOpenVocab}
                    />
                  }
                />

                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </div>
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* 💾 Modal Sao Lưu & Khôi Phục Dữ Liệu */}
      {isBackupModalOpen && (
        <ErrorBoundary
          key="eb-backup-modal"
          level="route"
          onResetRoute={() => setIsBackupModalOpen(false)}
          resetLabel="✕ Đóng cửa sổ"
        >
          <Suspense fallback={null}>
            <BackupRestoreModal
              isOpen={isBackupModalOpen}
              onClose={() => setIsBackupModalOpen(false)}
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}

const styles = {
  headerContent: {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  offlinePill: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
    border: '1px solid #fde68a',
    padding: '4px 10px',
    borderRadius: '16px',
    fontSize: '0.78rem',
    fontWeight: '700',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  },
};
