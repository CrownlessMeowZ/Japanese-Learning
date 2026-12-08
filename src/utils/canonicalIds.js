/**
 * ============================================================================
 * Canonical IDs Normalization Layer (Chuẩn hóa Khóa Chính SQL - P1.1)
 * ============================================================================
 * Định dạng chuẩn toàn hệ thống:
 * - Vocab:   L01_V001  (từ L1_1, L01_1, L01_V1)
 * - Grammar: L01_G01   (từ L01_G1, L01_G01, grammar_L1_1)
 * - Kanji:   K001      (từ k_1, K1, K001 hoặc ký tự Kanji)
 * - Kaiwa:   L01_K01   (từ k1-1, L1_K1, L01_K01)
 */

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export const isForbiddenKey = (key) => typeof key === 'string' && FORBIDDEN_KEYS.has(key);

const hasOwnKey = (obj, key) =>
  Boolean(obj) && typeof obj === 'object' && !isForbiddenKey(key) && Object.prototype.hasOwnProperty.call(obj, key);

const pad2 = (n) => String(Math.max(0, parseInt(n, 10) || 0)).padStart(2, '0');
const pad3 = (n) => String(Math.max(0, parseInt(n, 10) || 0)).padStart(3, '0');

export const toCanonicalVocabId = (rawId, fallbackLesson = null, fallbackIndex = null) => {
  if (rawId !== undefined && rawId !== null && rawId !== '') {
    const str = String(rawId).trim();
    const m = str.match(/^L(\d+)_V?(\d+)$/i);
    if (m) {
      return `L${pad2(m[1])}_V${pad3(m[2])}`;
    }
    if (fallbackLesson === null || fallbackIndex === null) {
      return str;
    }
  }
  if (fallbackLesson !== null && fallbackIndex !== null) {
    return `L${pad2(fallbackLesson)}_V${pad3(fallbackIndex)}`;
  }
  return rawId ? String(rawId) : '';
};

export const toCanonicalGrammarId = (rawId, fallbackLesson = null, fallbackIndex = null) => {
  if (rawId !== undefined && rawId !== null && rawId !== '') {
    const str = String(rawId).trim();
    const gm = str.match(/^L(\d+)_G(\d+)$/i) || str.match(/^grammar_L(\d+)_(\d+)$/i);
    if (gm) {
      return `L${pad2(gm[1])}_G${pad2(gm[2])}`;
    }
    if (fallbackLesson === null || fallbackIndex === null) {
      return str;
    }
  }
  if (fallbackLesson !== null && fallbackIndex !== null) {
    return `L${pad2(fallbackLesson)}_G${pad2(fallbackIndex)}`;
  }
  return rawId ? String(rawId) : '';
};

export const toCanonicalKanjiId = (rawId, charToIdMap = null, fallbackIndex = null) => {
  if (rawId !== undefined && rawId !== null && rawId !== '') {
    const str = String(rawId).trim();
    if (hasOwnKey(charToIdMap, str) && charToIdMap[str]) {
      return charToIdMap[str];
    }
    const km = str.match(/^K_?(\d+)$/i);
    if (km) {
      return `K${pad3(km[1])}`;
    }
    if (fallbackIndex === null) {
      return str;
    }
  }
  if (fallbackIndex !== null) {
    return `K${pad3(fallbackIndex)}`;
  }
  return rawId ? String(rawId) : '';
};

export const toCanonicalKaiwaId = (rawId, fallbackLesson = null, fallbackIndex = null) => {
  if (rawId !== undefined && rawId !== null && rawId !== '') {
    const str = String(rawId).trim();
    const m = str.match(/^k(\d+)-(\d+)$/i) || str.match(/^L(\d+)_K(\d+)$/i);
    if (m) {
      return `L${pad2(m[1])}_K${pad2(m[2])}`;
    }
    if (fallbackLesson === null || fallbackIndex === null) {
      return str;
    }
  }
  if (fallbackLesson !== null && fallbackIndex !== null) {
    return `L${pad2(fallbackLesson)}_K${pad2(fallbackIndex)}`;
  }
  return rawId ? String(rawId) : '';
};

export const parseCanonicalId = (id) => {
  if (typeof id !== 'string') return null;
  const trimmed = id.trim();

  let m = trimmed.match(/^L(\d+)_V(\d+)$/i);
  if (m) {
    return { domain: 'vocab', lessonId: parseInt(m[1], 10), index: parseInt(m[2], 10) };
  }

  m = trimmed.match(/^L(\d+)_G(\d+)$/i);
  if (m) {
    return { domain: 'grammar', lessonId: parseInt(m[1], 10), index: parseInt(m[2], 10) };
  }

  m = trimmed.match(/^L(\d+)_K(\d+)$/i);
  if (m) {
    return { domain: 'kaiwa', lessonId: parseInt(m[1], 10), index: parseInt(m[2], 10) };
  }

  m = trimmed.match(/^K(\d+)$/i);
  if (m) {
    return { domain: 'kanji', lessonId: null, index: parseInt(m[1], 10) };
  }

  return null;
};

export const toCanonicalId = (rawId, type = null, options = {}) => {
  if (rawId === undefined || rawId === null || rawId === '') return '';
  const str = String(rawId).trim();
  const { charToIdMap = null, lessonId = null, index = null } = options;

  if (type === 'vocab') return toCanonicalVocabId(str, lessonId, index);
  if (type === 'grammar') return toCanonicalGrammarId(str, lessonId, index);
  if (type === 'kanji') return toCanonicalKanjiId(str, charToIdMap, index);
  if (type === 'kaiwa') return toCanonicalKaiwaId(str, lessonId, index);

  if (hasOwnKey(charToIdMap, str) && charToIdMap[str]) return charToIdMap[str];
  if (/^(?:L\d+_G\d+|grammar_L\d+_\d+)$/i.test(str)) return toCanonicalGrammarId(str);
  if (/^(?:k\d+-\d+|L\d+_K\d+)$/i.test(str)) return toCanonicalKaiwaId(str);
  if (/^L\d+_V?\d+$/i.test(str)) return toCanonicalVocabId(str);
  if (/^K_?\d+$/i.test(str)) return toCanonicalKanjiId(str, charToIdMap);

  return str;
};

export const getIdLookupCandidates = (rawId, type = null, options = {}) => {
  if (rawId === undefined || rawId === null || rawId === '') return [];
  const str = String(rawId).trim();
  const canonical = toCanonicalId(str, type, options);
  const candidates = new Set([canonical, str]);
  const parsed = parseCanonicalId(canonical);

  if (parsed?.domain === 'vocab') {
    candidates.add(`L${parsed.lessonId}_${parsed.index}`);
    candidates.add(`L${pad2(parsed.lessonId)}_${parsed.index}`);
    candidates.add(`L${pad2(parsed.lessonId)}_V${parsed.index}`);
  } else if (parsed?.domain === 'grammar') {
    candidates.add(`L${pad2(parsed.lessonId)}_G${parsed.index}`);
    candidates.add(`grammar_L${parsed.lessonId}_${parsed.index}`);
  } else if (parsed?.domain === 'kaiwa') {
    candidates.add(`k${parsed.lessonId}-${parsed.index}`);
    candidates.add(`L${parsed.lessonId}_K${parsed.index}`);
  } else if (parsed?.domain === 'kanji') {
    candidates.add(`k_${parsed.index}`);
    candidates.add(`K${parsed.index}`);
    if (options.kanjiChar) {
      candidates.add(options.kanjiChar);
    }
  }

  return Array.from(candidates).filter(Boolean);
};

export const isCanonicalOrLegacyId = (str) => {
  if (typeof str !== 'string' || !str.trim()) return false;
  return /^(?:L\d+_(?:V|G|K)?\d+|grammar_L\d+(?:_\d+|_.+)|k_?\d+|K\d+|k\d+-\d+)$/i.test(
    str.trim()
  );
};
