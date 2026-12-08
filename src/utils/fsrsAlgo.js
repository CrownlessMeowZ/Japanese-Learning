import { getTodayDateString, addDaysToDate } from './srsAlgo.js';

export { getTodayDateString, addDaysToDate };

/**
 * ============================================================================
 * FSRS-4.5 (Free Spaced Repetition Scheduler)
 * ============================================================================
 * Mô hình trí nhớ nhận thức DSR (Difficulty - Stability - Retrievability)
 * chuẩn Anki hiện đại, chạy 100% Client-side với 0ms độ trễ.
 */

export const FSRS_ALGORITHM_VERSION = 'FSRS-4.5';

export const FSRS_RATING = Object.freeze({
  AGAIN: 1,
  HARD: 2,
  GOOD: 3,
  EASY: 4,
});

export const DEFAULT_REQUEST_RETENTION = 0.9;
export const MAX_FSRS_INTERVAL = 3650;
export const MIN_STABILITY = 0.1;
export const MAX_STABILITY = 3650;
export const MIN_DIFFICULTY = 1;
export const MAX_DIFFICULTY = 10;
export const FSRS_DECAY = -0.5;
export const FSRS_FACTOR = 19 / 81;

// w[0..3]: Stability khởi tạo cho Again / Hard / Good / Easy (đơn vị: ngày)
// w[4..16]: Trọng số chuẩn FSRS-4.5 cho Difficulty, Recall & Post-Lapse Forget Stability
export const DEFAULT_FSRS_WEIGHTS = Object.freeze([
  0.4072, 1.85, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0046,
  1.5071, 0.1367, 1.0461, 1.9395, 0.11, 0.29, 2.27, 0.25, 2.9898,
]);

const MS_PER_DAY = 86400000;
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const clamp = (value, min, max) => {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
};

const round2 = (value) => Math.round(value * 100) / 100;
const round4 = (value) => Math.round(value * 10000) / 10000;

const formatLocalDate = (dateObj) => {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Dịch ngày theo cả chiều dương lẫn âm để suy ngược ngày ôn từ nextReviewDate - interval
const shiftDateByDays = (baseDateStr, deltaDays) => {
  const normalizedBase = toLocalDateString(baseDateStr);
  if (!normalizedBase) return null;
  const parsed = new Date(`${normalizedBase}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  parsed.setDate(parsed.getDate() + Math.trunc(Number(deltaDays) || 0));
  return formatLocalDate(parsed);
};

/**
 * Chuẩn hóa chuỗi ngày / ISO timestamp / Date sang YYYY-MM-DD theo giờ địa phương.
 * @param {string|Date|number|null|undefined} dateInput
 * @returns {string|null}
 */
export const toLocalDateString = (dateInput) => {
  if (dateInput === null || dateInput === undefined || dateInput === '') {
    return null;
  }

  if (dateInput instanceof Date) {
    return Number.isNaN(dateInput.getTime()) ? null : formatLocalDate(dateInput);
  }

  if (typeof dateInput === 'number') {
    if (!Number.isFinite(dateInput)) return null;
    const d = new Date(dateInput);
    return Number.isNaN(d.getTime()) ? null : formatLocalDate(d);
  }

  if (typeof dateInput === 'string') {
    const trimmed = dateInput.trim();
    if (!trimmed) return null;
    if (DATE_ONLY_PATTERN.test(trimmed)) {
      const [yStr, mStr, dStr] = trimmed.split('-');
      const year = Number(yStr);
      const month = Number(mStr);
      const day = Number(dStr);
      if (year < 1970 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
        return null;
      }
      const parsed = new Date(year, month - 1, day);
      if (
        parsed.getFullYear() !== year ||
        parsed.getMonth() !== month - 1 ||
        parsed.getDate() !== day
      ) {
        return null;
      }
      return formatLocalDate(parsed);
    }
    const parsed = new Date(trimmed);
    return Number.isNaN(parsed.getTime()) ? null : formatLocalDate(parsed);
  }

  return null;
};

/**
 * Tính số ngày lịch chênh lệch (>= 0) từ lần ôn trước đến ngày hiện tại theo giờ địa phương.
 * @param {string|Date|number|null|undefined} lastReviewInput
 * @param {string} [currentDateStr]
 * @returns {number}
 */
export const getElapsedDays = (lastReviewInput, currentDateStr = getTodayDateString()) => {
  const lastDateStr = toLocalDateString(lastReviewInput);
  const currentNormStr = toLocalDateString(currentDateStr) || getTodayDateString();
  if (!lastDateStr || !currentNormStr) return 0;

  const lastMs = new Date(`${lastDateStr}T00:00:00`).getTime();
  const currentMs = new Date(`${currentNormStr}T00:00:00`).getTime();
  if (!Number.isFinite(lastMs) || !Number.isFinite(currentMs)) return 0;

  return Math.max(0, Math.round((currentMs - lastMs) / MS_PER_DAY));
};

const resolveCardElapsedDays = (entry, referenceDateStr) => {
  if (entry?.lastReviewedAt) {
    return getElapsedDays(entry.lastReviewedAt, referenceDateStr);
  }
  const interval = Math.max(0, Math.round(Number(entry?.interval) || 0));
  if (entry?.nextReviewDate && interval > 0) {
    const inferredLastReview = shiftDateByDays(entry.nextReviewDate, -interval);
    if (inferredLastReview) {
      return getElapsedDays(inferredLastReview, referenceDateStr);
    }
  }
  return 0;
};

/**
 * Ánh xạ thang điểm quality cũ (0..5) sang thang đánh giá 4 mức FSRS (1..4).
 * @param {number} quality
 * @returns {1|2|3|4}
 */
export const mapQualityToRating = (quality) => {
  const q = clamp(Math.round(Number(quality) || 0), 0, 5);
  if (q <= 2) return FSRS_RATING.AGAIN;
  if (q === 3) return FSRS_RATING.HARD;
  if (q === 4) return FSRS_RATING.GOOD;
  return FSRS_RATING.EASY;
};

/**
 * Chuyển Easiness Factor (SM-2: 1.3 .. 2.5+) sang Difficulty FSRS (1 .. 10).
 * @param {number} [ef=2.5]
 * @returns {number}
 */
export const deriveDifficultyFromEasinessFactor = (ef = 2.5) => {
  const parsed = Number(ef);
  const safeEF = Number.isFinite(parsed) ? Math.max(1.3, parsed) : 2.5;
  const w4 = DEFAULT_FSRS_WEIGHTS[4];
  const rawD =
    safeEF < 2.5
      ? w4 + (2.5 - safeEF) * ((MAX_DIFFICULTY - w4) / 1.2)
      : w4 - (safeEF - 2.5) * 4.0;
  return round2(clamp(rawD, MIN_DIFFICULTY, MAX_DIFFICULTY));
};

/**
 * Chuyển Difficulty FSRS (1 .. 10) ngược sang Easiness Factor tương thích SM-2 (1.3 .. 3.0).
 * @param {number} [difficulty]
 * @returns {number}
 */
export const deriveEasinessFactorFromDifficulty = (
  difficulty = DEFAULT_FSRS_WEIGHTS[4]
) => {
  const parsed = Number(difficulty);
  const safeD = Number.isFinite(parsed)
    ? clamp(parsed, MIN_DIFFICULTY, MAX_DIFFICULTY)
    : DEFAULT_FSRS_WEIGHTS[4];
  return clamp(round2(2.5 + (DEFAULT_FSRS_WEIGHTS[4] - safeD) * 0.25), 1.3, 3.0);
};

/**
 * Tính xác suất nhớ lại (Retrievability R trong [0, 1]) theo đường cong quên lãng lũy thừa.
 * Tại elapsedDays === stability, R chính xác bằng 0.9 (90%).
 * @param {number} stability
 * @param {number} [elapsedDays=0]
 * @returns {number}
 */
export const calculateRetrievability = (stability, elapsedDays = 0) => {
  const s = Number(stability);
  if (!Number.isFinite(s) || s <= 0) return 0;
  const t = Math.max(0, Number.isFinite(Number(elapsedDays)) ? Number(elapsedDays) : 0);
  const r = Math.pow(1 + (FSRS_FACTOR * t) / s, FSRS_DECAY);
  return round4(clamp(r, 0, 1));
};

/**
 * Tính khoảng cách ngày ôn kế tiếp đạt tỷ lệ nhớ mục tiêu (mặc định 90%).
 * @param {number} stability
 * @param {number} [requestRetention=0.9]
 * @returns {number}
 */
export const calculateNextInterval = (
  stability,
  requestRetention = DEFAULT_REQUEST_RETENTION
) => {
  const s = Number(stability);
  if (!Number.isFinite(s) || s <= 0) return 1;
  const rawR = Number(requestRetention);
  const r = Number.isFinite(rawR) ? clamp(rawR, 0.7, 0.99) : DEFAULT_REQUEST_RETENTION;
  const rawInterval = (s / FSRS_FACTOR) * (Math.pow(r, 1 / FSRS_DECAY) - 1);
  return Math.round(clamp(rawInterval, 1, MAX_FSRS_INTERVAL));
};

/**
 * Chuyển đổi không mất dữ liệu (lossless migration) bản ghi SM-2 cũ sang định dạng FSRS-4.5,
 * giữ nguyên lịch sử ôn tập, repetition, interval và nextReviewDate.
 * @param {Object} [entry={}]
 * @param {string} [referenceDateStr]
 * @returns {Object}
 */
export const migrateSM2ToFSRS = (entry = {}, referenceDateStr = getTodayDateString()) => {
  const safeEntry =
    entry && typeof entry === 'object' && !Array.isArray(entry) ? entry : {};

  const repetition = Math.max(0, Math.round(Number(safeEntry.repetition) || 0));
  const interval = Math.max(0, Math.round(Number(safeEntry.interval) || 0));
  const rawEF = Number(safeEntry.easinessFactor);
  const easinessFactor = Number.isFinite(rawEF) && rawEF >= 1.3 ? rawEF : 2.5;
  const rawStab = Number(safeEntry.stability);
  const rawDiff = Number(safeEntry.difficulty);

  // 1. Bản ghi đã có bộ tham số FSRS hợp lệ
  if (
    Number.isFinite(rawStab) &&
    rawStab > 0 &&
    Number.isFinite(rawDiff) &&
    rawDiff >= MIN_DIFFICULTY
  ) {
    const stability = round2(clamp(rawStab, MIN_STABILITY, MAX_STABILITY));
    const difficulty = round2(clamp(rawDiff, MIN_DIFFICULTY, MAX_DIFFICULTY));
    const elapsed = resolveCardElapsedDays(safeEntry, referenceDateStr);
    const retrievability = calculateRetrievability(stability, elapsed);
    const state =
      typeof safeEntry.state === 'string' && safeEntry.state ? safeEntry.state : 'review';

    return {
      ...safeEntry,
      repetition,
      interval,
      easinessFactor,
      srsAlgorithm: FSRS_ALGORITHM_VERSION,
      stability,
      difficulty,
      retrievability,
      reps: Math.max(0, Math.round(Number(safeEntry.reps) || repetition || 0)),
      lapses: Math.max(0, Math.round(Number(safeEntry.lapses) || 0)),
      state,
    };
  }

  // 2. Thẻ mới chỉ đánh dấu đã học thủ công (chưa từng làm bài ôn)
  if (interval === 0 && repetition === 0 && !safeEntry.lastReviewedAt) {
    return {
      ...safeEntry,
      repetition,
      interval,
      easinessFactor,
      srsAlgorithm: FSRS_ALGORITHM_VERSION,
      stability: 0,
      difficulty: 0,
      retrievability: 0,
      reps: Math.max(0, Math.round(Number(safeEntry.reps) || 0)),
      lapses: Math.max(0, Math.round(Number(safeEntry.lapses) || 0)),
      state: 'new',
      nextReviewDate: safeEntry.nextReviewDate || referenceDateStr,
    };
  }

  // 3. Thẻ SM-2 cũ đã có lịch sử ôn tập -> suy ra D, S, R tương đương
  const difficulty = deriveDifficultyFromEasinessFactor(easinessFactor);
  const isLastFailed = repetition === 0 && interval <= 1;
  const stability = isLastFailed
    ? round2(DEFAULT_FSRS_WEIGHTS[0])
    : round2(clamp(Math.max(1.5, interval || 1.5), MIN_STABILITY, MAX_STABILITY));
  const state = isLastFailed ? 'relearning' : 'review';
  const lapses = isLastFailed
    ? Math.max(1, Math.round(Number(safeEntry.lapses) || 1))
    : Math.max(0, Math.round(Number(safeEntry.lapses) || 0));
  const reps = isLastFailed
    ? Math.max(1, Math.round(Number(safeEntry.reps) || 1))
    : Math.max(1, Math.round(Number(safeEntry.reps) || repetition));

  const elapsed = resolveCardElapsedDays(safeEntry, referenceDateStr);

  const retrievability = calculateRetrievability(stability, elapsed);

  return {
    ...safeEntry,
    repetition,
    interval,
    easinessFactor,
    srsAlgorithm: FSRS_ALGORITHM_VERSION,
    stability,
    difficulty,
    retrievability,
    reps,
    lapses,
    state,
    nextReviewDate: safeEntry.nextReviewDate || referenceDateStr,
  };
};

/**
 * Tính toán trạng thái FSRS-4.5 tiếp theo sau một lượt đánh giá.
 *
 * @param {Object} [card={}] Trạng thái thẻ hiện tại (SM-2 hoặc FSRS)
 * @param {1|2|3|4} [rating=3] 1: Again (Quên), 2: Hard (Khó), 3: Good (Nhớ), 4: Easy (Dễ)
 * @param {Object} [options={}]
 * @param {string} [options.nowDateStr]
 * @param {number} [options.requestRetention=0.9]
 * @param {readonly number[]} [options.weights]
 * @returns {Object}
 */
export const calculateFSRS = (
  card = {},
  rating = FSRS_RATING.GOOD,
  options = {}
) => {
  const {
    nowDateStr = getTodayDateString(),
    requestRetention = DEFAULT_REQUEST_RETENTION,
    weights = DEFAULT_FSRS_WEIGHTS,
  } = options || {};

  const w =
    Array.isArray(weights) && weights.length >= 17 ? weights : DEFAULT_FSRS_WEIGHTS;
  const parsedRating = Math.round(Number(rating));
  const grade = Number.isFinite(parsedRating)
    ? clamp(parsedRating, FSRS_RATING.AGAIN, FSRS_RATING.EASY)
    : FSRS_RATING.GOOD;

  const normalized = migrateSM2ToFSRS(card, nowDateStr);
  const currentReps = Math.max(0, Math.round(Number(normalized.reps) || 0));
  const currentLapses = Math.max(0, Math.round(Number(normalized.lapses) || 0));

  const computeRecallStability = (sVal, dVal, rVal, targetGrade, elapsedDays) => {
    if (elapsedDays === 0) {
      if (sVal < w[2]) {
        if (targetGrade === FSRS_RATING.HARD) {
          return clamp(Math.max(sVal, w[1]), MIN_STABILITY, MAX_STABILITY);
        }
        if (targetGrade === FSRS_RATING.GOOD) {
          return clamp(Math.max(sVal * 1.45, 1.85), MIN_STABILITY, MAX_STABILITY);
        }
        return clamp(Math.max(sVal * 2.2, w[2]), MIN_STABILITY, MAX_STABILITY);
      }

      if (targetGrade === FSRS_RATING.HARD) {
        return clamp(Math.max(w[1], sVal * 0.85), MIN_STABILITY, MAX_STABILITY);
      }
      if (targetGrade === FSRS_RATING.GOOD) {
        return clamp(sVal, MIN_STABILITY, MAX_STABILITY);
      }
      return clamp(Math.max(sVal * 1.35, sVal + 1), MIN_STABILITY, MAX_STABILITY);
    }

    const hardPenalty = targetGrade === FSRS_RATING.HARD ? w[15] : 1;
    const easyBonus = targetGrade === FSRS_RATING.EASY ? w[16] : 1;
    const inc =
      Math.exp(w[8]) *
      (11 - dVal) *
      Math.pow(sVal, -w[9]) *
      (Math.exp(w[10] * (1 - rVal)) - 1) *
      hardPenalty *
      easyBonus;
    return clamp(sVal * (1 + inc), MIN_STABILITY, MAX_STABILITY);
  };

  let nextStability = w[0];
  let nextDifficulty = w[4];
  let nextInterval = 1;
  let nextRepetition = 0;
  let nextLapses = currentLapses;
  let nextState = 'review';
  let elapsedDays = 0;
  let retrievabilityBefore = 0;

  // Nhánh 1: Thẻ mới (chưa từng qua đánh giá FSRS/SM-2)
  if (
    !normalized.stability ||
    normalized.stability <= 0 ||
    normalized.state === 'new'
  ) {
    nextStability = clamp(w[grade - 1], MIN_STABILITY, MAX_STABILITY);
    nextDifficulty = clamp(w[4] - (grade - 3) * w[5], MIN_DIFFICULTY, MAX_DIFFICULTY);

    if (grade === FSRS_RATING.AGAIN) {
      nextInterval = 1;
      nextRepetition = 0;
      nextLapses = currentLapses + 1;
      nextState = 'learning';
    } else {
      nextInterval = calculateNextInterval(nextStability, requestRetention);
      nextRepetition = 1;
      nextLapses = currentLapses;
      nextState = 'review';
    }
  } else {
    // Nhánh 2: Thẻ đã có lịch sử ôn tập
    elapsedDays = normalized.lastReviewedAt
      ? getElapsedDays(normalized.lastReviewedAt, nowDateStr)
      : Math.max(1, normalized.interval || 1);
    retrievabilityBefore = calculateRetrievability(normalized.stability, elapsedDays);

    const updateDifficulty = (targetGrade) => {
      const linearNextD = normalized.difficulty - w[6] * (targetGrade - 3);
      return clamp(
        w[7] * w[4] + (1 - w[7]) * linearNextD,
        MIN_DIFFICULTY,
        MAX_DIFFICULTY
      );
    };

    nextDifficulty = updateDifficulty(grade);

    if (grade === FSRS_RATING.AGAIN) {
      // Bảo toàn một phần dấu vết trí nhớ hậu quên (post-lapse stability)
      const sForget =
        w[11] *
        Math.pow(nextDifficulty, -w[12]) *
        (Math.pow(normalized.stability + 1, w[13]) - 1) *
        Math.exp(w[14] * (1 - retrievabilityBefore));
      nextStability = clamp(
        Math.min(normalized.stability, sForget),
        MIN_STABILITY,
        MAX_STABILITY
      );
      nextInterval = 1;
      nextRepetition = 0;
      nextLapses = currentLapses + 1;
      nextState = 'relearning';
    } else {
      nextStability = computeRecallStability(
        normalized.stability,
        nextDifficulty,
        retrievabilityBefore,
        grade,
        elapsedDays
      );
      const rawInterval = calculateNextInterval(nextStability, requestRetention);

      // Bảo đảm tính đơn điệu chuẩn Anki: Hard < Good < Easy trên cùng trạng thái thẻ
      const goodDifficulty = updateDifficulty(FSRS_RATING.GOOD);
      const goodStability = computeRecallStability(
        normalized.stability,
        goodDifficulty,
        retrievabilityBefore,
        FSRS_RATING.GOOD,
        elapsedDays
      );
      const goodInterval = calculateNextInterval(goodStability, requestRetention);

      if (grade === FSRS_RATING.HARD) {
        nextInterval =
          goodInterval >= 3
            ? Math.max(1, Math.min(rawInterval, goodInterval - 1))
            : Math.max(1, Math.min(rawInterval, goodInterval));
      } else if (grade === FSRS_RATING.GOOD) {
        nextInterval = rawInterval;
      } else {
        nextInterval = Math.min(
          MAX_FSRS_INTERVAL,
          Math.max(rawInterval, goodInterval + 1)
        );
      }

      nextRepetition = (normalized.repetition || 0) + 1;
      nextLapses = currentLapses;
      nextState = 'review';
    }
  }

  const roundedDifficulty = round2(nextDifficulty);

  return {
    srsAlgorithm: FSRS_ALGORITHM_VERSION,
    stability: round2(nextStability),
    difficulty: roundedDifficulty,
    retrievability: 1,
    retrievabilityBefore: round4(retrievabilityBefore),
    elapsedDays,
    reps: currentReps + 1,
    lapses: nextLapses,
    state: nextState,
    lastRating: grade,
    interval: nextInterval,
    repetition: nextRepetition,
    easinessFactor: deriveEasinessFactorFromDifficulty(roundedDifficulty),
  };
};

/**
 * Tính toán FSRS dựa trên thang quality cũ (0..5) để giữ API store đồng nhất.
 * @param {number} quality
 * @param {Object} [card={}]
 * @param {Object} [options={}]
 * @returns {Object}
 */
export const calculateFSRSFromQuality = (quality, card = {}, options = {}) => {
  return calculateFSRS(card, mapQualityToRating(quality), options);
};

/**
 * Định dạng gọn khoảng cách ngày ôn tập bằng tiếng Việt cho nút Flashcard.
 * @param {number} days
 * @returns {string}
 */
export const formatIntervalVi = (days) => {
  const d = Math.max(1, Math.round(Number(days) || 1));
  if (d < 30) {
    return `${d} ngày`;
  }
  if (d < 365) {
    return `${Math.round((d / 30) * 10) / 10} tháng`;
  }
  return `${Math.round((d / 365) * 10) / 10} năm`;
};

/**
 * Dự báo trước khoảng cách ôn tập cho cả 4 nút đánh giá trên Flashcard (Quên / Khó / Nhớ / Dễ).
 * @param {Object} [card={}]
 * @param {string} [nowDateStr]
 */
export const previewFSRSIntervals = (card = {}, nowDateStr = getTodayDateString()) => {
  const safeCard = card && typeof card === 'object' ? card : {};
  const makeBranch = (rating, quality) => {
    const res = calculateFSRS(safeCard, rating, { nowDateStr });
    return {
      rating,
      quality,
      interval: res.interval,
      label: formatIntervalVi(res.interval),
      stability: res.stability,
      difficulty: res.difficulty,
    };
  };

  return {
    again: makeBranch(FSRS_RATING.AGAIN, 1),
    hard: makeBranch(FSRS_RATING.HARD, 3),
    good: makeBranch(FSRS_RATING.GOOD, 4),
    easy: makeBranch(FSRS_RATING.EASY, 5),
  };
};

/**
 * Kiểm tra thẻ đã đến hạn ôn tập FSRS tính tới todayStr hay chưa.
 * @param {Object|null|undefined} card
 * @param {string} [todayStr]
 * @returns {boolean}
 */
export const isCardDue = (card, todayStr = getTodayDateString()) => {
  if (!card || !card.nextReviewDate) return true;
  const dueDate = toLocalDateString(card.nextReviewDate);
  if (!dueDate) return true;
  const normToday = toLocalDateString(todayStr) || getTodayDateString();
  return dueDate <= normToday;
};

/**
 * Trích xuất ảnh chụp trạng thái trí nhớ hiện tại (R%, Stability, Difficulty, Due) của 1 thẻ.
 * @param {Object|null|undefined} card
 * @param {string} [nowDateStr]
 */
export const getCardMemorySnapshot = (card, nowDateStr = getTodayDateString()) => {
  if (!card) {
    return {
      isLearned: false,
      isReviewed: false,
      stability: 0,
      difficulty: 0,
      retrievability: 0,
      retrievabilityPercent: 0,
      elapsedDays: 0,
      isDue: true,
      state: 'new',
    };
  }

  const migrated = migrateSM2ToFSRS(card, nowDateStr);
  if (!migrated.stability || migrated.state === 'new') {
    return {
      isLearned: true,
      isReviewed: false,
      stability: 0,
      difficulty: 0,
      retrievability: 0,
      retrievabilityPercent: 0,
      elapsedDays: 0,
      isDue: isCardDue(migrated, nowDateStr),
      state: 'new',
    };
  }

  const elapsedDays = resolveCardElapsedDays(migrated, nowDateStr);
  const r = calculateRetrievability(migrated.stability, elapsedDays);

  return {
    isLearned: true,
    isReviewed: true,
    stability: migrated.stability,
    difficulty: migrated.difficulty,
    retrievability: r,
    retrievabilityPercent: Math.round(r * 100),
    elapsedDays,
    isDue: isCardDue(migrated, nowDateStr),
    state: migrated.state,
  };
};
