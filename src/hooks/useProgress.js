import { useCallback, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useProgressStore, healMistakeVault } from '../store/progressStore';
import { getTodayDateString } from '../utils/srsAlgo';
import { isCardDue, getCardMemorySnapshot } from '../utils/fsrsAlgo';
import {
  getIdLookupCandidates,
  toCanonicalId,
} from '../utils/canonicalIds';
import { getKanjiCharMapSync } from '../services/contentService';

// Tham chiếu đóng băng cố định cấp module để selector React 19 (useSyncExternalStore) không bao giờ tạo object mới
const EMPTY_OBJECT = Object.freeze({});
const EMPTY_ARRAY = Object.freeze([]);
const DEFAULT_KANA_PRACTICE = Object.freeze({ totalPracticed: 0, correctAnswers: 0, lastPracticedAt: null });
const DEFAULT_DAILY_STREAK = Object.freeze({ count: 0, lastActiveDate: null, bestStreak: 0 });
const DEFAULT_BONSAI_STATE = Object.freeze({ lastWateredDate: null, waterCount: 0 });

const resolveItemRecord = (learnedItems, id, type = null) => {
  if (!id || !learnedItems || typeof learnedItems !== 'object') return null;
  if (Object.prototype.hasOwnProperty.call(learnedItems, id) && learnedItems[id]) {
    return learnedItems[id];
  }
  const candidates = getIdLookupCandidates(id, type);
  for (const key of candidates) {
    if (Object.prototype.hasOwnProperty.call(learnedItems, key) && learnedItems[key]) {
      return learnedItems[key];
    }
  }
  return null;
};

/**
 * ⚡ Atomic Selectors - Chọn lọc nguyên tử cho từng thuộc tính
 * Triệt tiêu hoàn toàn re-render thừa thãi cho các component chỉ đọc 1 trường duy nhất
 */
export const useDailyStreak = () => useProgressStore((state) => state.daily_streak ?? DEFAULT_DAILY_STREAK);
export const useBonsaiState = () => useProgressStore((state) => state.bonsai_state ?? DEFAULT_BONSAI_STATE);
export const useLearnedItems = () => useProgressStore((state) => state.learned_items ?? EMPTY_OBJECT);
export const useLearnedItemRecord = (id) =>
  useProgressStore((state) => (id ? state.learned_items?.[id] ?? null : null));
export const useKanjiLearned = () => useProgressStore((state) => state.kanji_learned ?? EMPTY_OBJECT);
export const useCurrentLesson = () => useProgressStore((state) => state.current_lesson);
export const useActivityHistory = () => useProgressStore((state) => state.activity_history ?? EMPTY_OBJECT);
export const useKaiwaScores = () => useProgressStore((state) => state.kaiwa_scores ?? EMPTY_OBJECT);
export const useKanaPractice = () => useProgressStore((state) => state.kana_practice ?? DEFAULT_KANA_PRACTICE);
export const useSyncQueue = () => useProgressStore((state) => state.sync_queue ?? EMPTY_ARRAY);
export const usePendingSyncCount = () => useProgressStore((state) => state.sync_queue?.length ?? 0);

/**
 * Hook chuyên biệt chỉ lấy Sổ tay điểm yếu (đã tự động phục hồi)
 */
export const useMistakeVault = () => {
  const raw = useProgressStore((state) => state.mistake_vault);
  return useMemo(() => healMistakeVault(raw), [raw]);
};

/**
 * Hook chuyên biệt chỉ chứa các hàm hành động (Actions Only)
 * Các hàm này có tham chiếu ổn định tuyệt đối, component gọi chúng KHÔNG BAO GIỜ bị re-render
 */
export const useProgressActions = () => {
  return useProgressStore(
    useShallow((state) => ({
      setCurrentLesson: state.setCurrentLesson,
      toggleLearnedItem: state.toggleLearnedItem,
      reviewItem: state.reviewItem,
      waterBonsai: state.waterBonsai,
      recordMistake: state.recordMistake,
      recordRescueSuccess: state.recordRescueSuccess,
      clearMistake: state.clearMistake,
      clearAllMistakes: state.clearAllMistakes,
      toggleKanjiLearned: state.toggleKanjiLearned,
      logActivity: state.logActivity,
      recordKaiwaScore: state.recordKaiwaScore,
      recordKanaPractice: state.recordKanaPractice,
      syncStreakWithToday: state.syncStreakWithToday,
      enqueueSyncEvent: state.enqueueSyncEvent,
      flushPendingSync: state.flushPendingSync,
      importAllData: state.importAllData,
      resetAllProgress: state.resetAllProgress,
    }))
  );
};

/**
 * Facade Hook: useProgress (Bảo toàn 100% tương thích ngược)
 * Sử dụng useShallow để so sánh nông các thuộc tính state, ngăn chặn re-render thừa
 */
export const useProgress = () => {
  const stateData = useProgressStore(
    useShallow((state) => ({
      currentLesson: state.current_lesson,
      dailyStreak: state.daily_streak ?? DEFAULT_DAILY_STREAK,
      learnedItems: state.learned_items ?? EMPTY_OBJECT,
      bonsaiState: state.bonsai_state ?? DEFAULT_BONSAI_STATE,
      rawMistakeVault: state.mistake_vault ?? EMPTY_OBJECT,
      kanjiLearned: state.kanji_learned ?? EMPTY_OBJECT,
      activityHistory: state.activity_history ?? EMPTY_OBJECT,
      kaiwaScores: state.kaiwa_scores ?? EMPTY_OBJECT,
      kanaPractice: state.kana_practice ?? DEFAULT_KANA_PRACTICE,
      syncQueue: state.sync_queue ?? EMPTY_ARRAY,
      lastSyncedAt: state.last_synced_at ?? null,
      setCurrentLesson: state.setCurrentLesson,
      toggleLearnedItem: state.toggleLearnedItem,
      reviewItem: state.reviewItem,
      waterBonsai: state.waterBonsai,
      recordMistake: state.recordMistake,
      recordRescueSuccess: state.recordRescueSuccess,
      clearMistake: state.clearMistake,
      clearAllMistakes: state.clearAllMistakes,
      toggleKanjiLearned: state.toggleKanjiLearned,
      logActivity: state.logActivity,
      recordKaiwaScore: state.recordKaiwaScore,
      recordKanaPractice: state.recordKanaPractice,
      syncStreakWithToday: state.syncStreakWithToday,
      enqueueSyncEvent: state.enqueueSyncEvent,
      flushPendingSync: state.flushPendingSync,
      importAllData: state.importAllData,
      resetAllProgress: state.resetAllProgress,
    }))
  );

  const {
    currentLesson,
    dailyStreak,
    learnedItems,
    bonsaiState,
    rawMistakeVault,
    kanjiLearned,
    activityHistory,
    kaiwaScores,
    kanaPractice,
    syncQueue,
    lastSyncedAt,
    setCurrentLesson,
    toggleLearnedItem,
    reviewItem,
    waterBonsai,
    recordMistake,
    recordRescueSuccess,
    clearMistake,
    clearAllMistakes,
    toggleKanjiLearned,
    logActivity,
    recordKaiwaScore,
    recordKanaPractice,
    syncStreakWithToday,
    enqueueSyncEvent,
    flushPendingSync,
    importAllData,
    resetAllProgress,
  } = stateData;

  const mistakeVault = useMemo(
    () => healMistakeVault(rawMistakeVault),
    [rawMistakeVault]
  );

  const markAsLearned = useCallback(
    (id, type = 'vocab') => {
      if (type === 'grammar') {
        const variants = getIdLookupCandidates(id, 'grammar');
        const existingKeys = variants.filter(
          (k) => Object.prototype.hasOwnProperty.call(learnedItems, k) && Boolean(learnedItems[k])
        );
        if (existingKeys.length > 0) {
          existingKeys.forEach((key) => toggleLearnedItem(key, type));
          return;
        }
        toggleLearnedItem(variants[0], type);
        return;
      }
      toggleLearnedItem(toCanonicalId(id, type), type);
    },
    [toggleLearnedItem, learnedItems]
  );

  const checkIsLearned = useCallback(
    (id, type = null) => Boolean(resolveItemRecord(learnedItems, id, type)),
    [learnedItems]
  );

  // Lọc các từ cần ôn tập hôm nay theo thuật toán FSRS (chưa học hoặc nextReviewDate <= hôm nay)
  const getDueItems = useCallback(
    (lessonId, lessonItemIds = []) => {
      const today = getTodayDateString();
      if (!Array.isArray(lessonItemIds) || lessonItemIds.length === 0) {
        return [];
      }

      return lessonItemIds
        .map((item) =>
          typeof item === 'object' && item !== null
            ? item.id || item.kanji || item.grammar_id
            : item
        )
        .filter((id) => {
          if (!id) return false;
          const record = resolveItemRecord(learnedItems, id);
          // Chưa từng học hoặc đến hạn ôn tập FSRS -> đưa vào danh sách cần ôn
          return isCardDue(record, today);
        });
    },
    [learnedItems]
  );

  const getItemMemory = useCallback(
    (id, type = null) => getCardMemorySnapshot(resolveItemRecord(learnedItems, id, type)),
    [learnedItems]
  );

  // Tính tỷ lệ % hoàn thành và số từ đã thuộc trong bài học
  const getCompletionRate = useCallback(
    (lessonId, items = []) => {
      if (!items || items.length === 0) {
        return { percentage: 0, learnedCount: 0, totalCount: 0 };
      }

      const totalCount = items.length;
      let learnedCount = 0;

      for (let i = 0; i < totalCount; i++) {
        const item = items[i];
        const key = item.id || item.kanji || item.grammar_id || item.hiragana || `${lessonId}_${i}`;
        if (resolveItemRecord(learnedItems, key, item.type || null)) {
          learnedCount++;
        }
      }

      const percentage = Math.round((learnedCount / totalCount) * 100);
      return { percentage, learnedCount, totalCount };
    },
    [learnedItems]
  );

  const checkIsKanjiLearned = useCallback(
    (id) => {
      if (!id) return false;
      const charMap = getKanjiCharMapSync();
      const candidates = getIdLookupCandidates(id, 'kanji', { charToIdMap: charMap });
      return candidates.some(
        (k) => Object.prototype.hasOwnProperty.call(kanjiLearned, k) && Boolean(kanjiLearned[k])
      );
    },
    [kanjiLearned]
  );

  return {
    currentLesson,
    dailyStreak,
    learnedItems,
    bonsaiState,
    mistakeVault,
    kanjiLearned,
    activityHistory,
    kaiwaScores,
    kanaPractice,
    syncQueue,
    lastSyncedAt,
    setCurrentLesson,
    markAsLearned,
    checkIsLearned,
    checkIsKanjiLearned,
    toggleKanjiLearned,
    reviewItem,
    getDueItems,
    getItemMemory,
    getCompletionRate,
    waterBonsai,
    recordMistake,
    recordRescueSuccess,
    clearMistake,
    clearAllMistakes,
    logActivity,
    recordKaiwaScore,
    recordKanaPractice,
    syncStreakWithToday,
    enqueueSyncEvent,
    flushPendingSync,
    importAllData,
    resetAllProgress,
  };
};
