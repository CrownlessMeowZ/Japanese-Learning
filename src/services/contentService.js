import { vocabularyData, lessonMeta } from '../data/vocabulary.js';
import { grammarData } from '../data/grammar.js';
import { kanjiData } from '../data/kanjiData.js';
import { kaiwaData } from '../data/kaiwaData.js';
import {
  toCanonicalVocabId,
  toCanonicalGrammarId,
  toCanonicalKanjiId,
  toCanonicalKaiwaId,
  toCanonicalId,
  getIdLookupCandidates,
} from '../utils/canonicalIds.js';

let normalizedCache = null;

const collectLessonIds = () => {
  const idSet = new Set();
  for (const source of [vocabularyData, grammarData, kaiwaData]) {
    if (!source || typeof source !== 'object') continue;
    for (const key of Object.keys(source)) {
      const num = parseInt(key, 10);
      if (Number.isFinite(num) && num > 0) {
        idSet.add(num);
      }
    }
  }
  const sorted = Array.from(idSet).sort((a, b) => a - b);
  return sorted.length > 0 ? sorted : [1];
};

const buildNormalizedStore = () => {
  if (normalizedCache) return normalizedCache;

  const lessonIds = collectLessonIds();
  const vocabByLesson = {};
  const grammarByLesson = {};
  const kaiwaByLesson = {};
  const allVocab = [];
  const allGrammar = [];
  const allKaiwa = [];
  const kanjiList = [];
  const kanjiCharToId = Object.create(null);
  const lookupMap = new Map();

  // 1. Chuẩn hóa Từ vựng (L01_V001...)
  for (const lessonId of lessonIds) {
    const rawList = Array.isArray(vocabularyData?.[String(lessonId)])
      ? vocabularyData[String(lessonId)]
      : [];
    const normalized = rawList.map((w, idx) => {
      const canonicalId = toCanonicalVocabId(w.id, lessonId, idx + 1);
      const itemLessonId = Number(w.lessonId || (w.lesson ? parseInt(w.lesson, 10) : lessonId)) || lessonId;
      const item = {
        ...w,
        id: canonicalId,
        legacyId: w.id || null,
        lessonId: itemLessonId,
        type: 'vocab',
      };
      for (const alias of getIdLookupCandidates(canonicalId, 'vocab')) {
        lookupMap.set(alias, item);
      }
      if (w.id) lookupMap.set(w.id, item);
      if (w.kanji && !lookupMap.has(w.kanji)) lookupMap.set(w.kanji, item);
      if (w.hiragana && !lookupMap.has(w.hiragana)) lookupMap.set(w.hiragana, item);
      return item;
    });
    vocabByLesson[String(lessonId)] = normalized;
    allVocab.push(...normalized);
  }

  // 2. Chuẩn hóa Ngữ pháp (L01_G01...)
  for (const lessonId of lessonIds) {
    const rawList =
      (Array.isArray(grammarData?.[lessonId]) && grammarData[lessonId]) ||
      (Array.isArray(grammarData?.[String(lessonId)]) && grammarData[String(lessonId)]) ||
      [];
    const normalized = rawList.map((g, idx) => {
      const rawId = g.id || g.grammar_id || `grammar_L${lessonId}_${idx + 1}`;
      const canonicalId = toCanonicalGrammarId(rawId, lessonId, idx + 1);
      const item = {
        ...g,
        id: canonicalId,
        legacyId: rawId,
        text: g.title || g.structure || '',
        kanji: g.title || '',
        hiragana: '',
        meaning: g.titleVi || g.explanation || '',
        lessonId,
        type: 'grammar',
      };
      for (const alias of getIdLookupCandidates(canonicalId, 'grammar')) {
        lookupMap.set(alias, item);
      }
      lookupMap.set(rawId, item);
      if (g.title && !lookupMap.has(g.title)) lookupMap.set(g.title, item);
      if (g.structure && !lookupMap.has(g.structure)) lookupMap.set(g.structure, item);
      return item;
    });
    grammarByLesson[String(lessonId)] = normalized;
    allGrammar.push(...normalized);
  }

  // 3. Chuẩn hóa Kanji (K001...)
  const rawKanjiList = Array.isArray(kanjiData) ? kanjiData : [];
  rawKanjiList.forEach((k, idx) => {
    const canonicalId = toCanonicalKanjiId(k.id, null, idx + 1);
    const item = {
      ...k,
      id: canonicalId,
      legacyId: k.id || k.character,
      lessonId: Number(k.lessonId) || 1,
      type: 'kanji',
    };
    if (k.character) {
      kanjiCharToId[k.character] = canonicalId;
    }
    kanjiList.push(item);

    for (const alias of getIdLookupCandidates(canonicalId, 'kanji', { kanjiChar: k.character })) {
      if (!lookupMap.has(alias)) {
        lookupMap.set(alias, item);
      }
    }
    if (k.id) lookupMap.set(k.id, item);
  });

  // 4. Chuẩn hóa Hội thoại Kaiwa (L01_K01...)
  for (const lessonId of lessonIds) {
    const rawList =
      (Array.isArray(kaiwaData?.[lessonId]) && kaiwaData[lessonId]) ||
      (Array.isArray(kaiwaData?.[String(lessonId)]) && kaiwaData[String(lessonId)]) ||
      [];
    const normalized = rawList.map((k, idx) => {
      const canonicalId = toCanonicalKaiwaId(k.id, lessonId, idx + 1);
      const item = {
        ...k,
        id: canonicalId,
        legacyId: k.id || null,
        lessonId,
        type: 'kaiwa',
      };
      for (const alias of getIdLookupCandidates(canonicalId, 'kaiwa')) {
        lookupMap.set(alias, item);
      }
      if (k.id) lookupMap.set(k.id, item);
      return item;
    });
    kaiwaByLesson[String(lessonId)] = normalized;
    allKaiwa.push(...normalized);
  }

  const lessons = lessonIds.map((lessonId) => {
    const words = vocabByLesson[String(lessonId)] || [];
    const grammars = grammarByLesson[String(lessonId)] || [];
    const kaiwas = kaiwaByLesson[String(lessonId)] || [];
    return {
      lessonId,
      vocabCount: words.length,
      grammarCount: grammars.length,
      kaiwaCount: kaiwas.length,
      meta: lessonMeta?.[String(lessonId)] || [],
    };
  });

  const curriculumMeta = {
    totalLessons: lessonIds.length,
    maxLessonId: lessonIds[lessonIds.length - 1] || 15,
    lessonIds,
    totalVocabulary: allVocab.length,
    totalGrammar: allGrammar.length,
    totalKanji: kanjiList.length,
    totalKaiwa: allKaiwa.length,
    lessons,
  };

  normalizedCache = {
    lessonIds,
    vocabByLesson,
    grammarByLesson,
    kaiwaByLesson,
    allVocab,
    allGrammar,
    allKaiwa,
    kanjiList,
    kanjiCharToId,
    lookupMap,
    curriculumMeta,
  };

  return normalizedCache;
};

// --- Sync Snapshot Helpers (0ms cache / Store hydration / Utils) ---

export const getCurriculumMetaSync = () => buildNormalizedStore().curriculumMeta;

export const getLessonIdsSync = () => buildNormalizedStore().lessonIds;

export const getMaxLessonIdSync = () => buildNormalizedStore().curriculumMeta.maxLessonId;

export const isValidLessonIdSync = (lessonId) => {
  const numeric = Number(lessonId);
  return Number.isInteger(numeric) && buildNormalizedStore().lessonIds.includes(numeric);
};

export const getKanjiCharMapSync = () => buildNormalizedStore().kanjiCharToId;

export const getLessonVocabularySync = (lessonId) => {
  const store = buildNormalizedStore();
  if (lessonId === 'all') return store.allVocab;
  const key = String(parseInt(lessonId, 10) || lessonId);
  return store.vocabByLesson[key] || [];
};

export const getVocabularyByScopeSync = (scope, currentLessonId = 1) => {
  const store = buildNormalizedStore();
  if (!scope || scope === 'current') {
    return getLessonVocabularySync(currentLessonId);
  }
  if (scope === 'all') {
    return store.allVocab;
  }
  if (typeof scope === 'string' && /^\d+-\d+$/.test(scope)) {
    const [start, end] = scope.split('-').map((n) => parseInt(n, 10));
    return store.lessonIds
      .filter((id) => id >= start && id <= end)
      .flatMap((id) => store.vocabByLesson[String(id)] || []);
  }
  return getLessonVocabularySync(scope);
};

export const getLessonGrammarSync = (lessonId) => {
  const store = buildNormalizedStore();
  if (lessonId === 'all') return store.allGrammar;
  const key = String(parseInt(lessonId, 10) || lessonId);
  return store.grammarByLesson[key] || [];
};

export const getLessonKaiwaSync = (lessonId) => {
  const store = buildNormalizedStore();
  if (lessonId === 'all') return store.allKaiwa;
  const key = String(parseInt(lessonId, 10) || lessonId);
  return store.kaiwaByLesson[key] || [];
};

export const getKanjiListSync = (lessonId = 'all') => {
  const { kanjiList } = buildNormalizedStore();
  if (!lessonId || lessonId === 'all') return kanjiList;
  const targetLesson = Number(lessonId);
  return kanjiList.filter((item) => item.lessonId === targetLesson);
};

export const getAllLessonsOverviewSync = () => {
  const store = buildNormalizedStore();
  return store.lessonIds.map((lessonId) => {
    const words = store.vocabByLesson[String(lessonId)] || [];
    const grammars = store.grammarByLesson[String(lessonId)] || [];
    const kaiwas = store.kaiwaByLesson[String(lessonId)] || [];
    return {
      lessonId,
      words,
      grammars,
      vocabCount: words.length,
      grammarCount: grammars.length,
      kaiwaCount: kaiwas.length,
      meta: lessonMeta?.[String(lessonId)] || [],
    };
  });
};

export const getLessonSummarySync = (lessonId) => {
  const words = getLessonVocabularySync(lessonId);
  const grammars = getLessonGrammarSync(lessonId);
  const kaiwas = getLessonKaiwaSync(lessonId);
  return {
    lessonId: Number(lessonId) || lessonId,
    words,
    grammars,
    vocabCount: words.length,
    grammarCount: grammars.length,
    kaiwaCount: kaiwas.length,
    meta: lessonMeta?.[String(lessonId)] || [],
  };
};

export const findContentItemSync = (query) => {
  if (!query) return null;
  const { lookupMap, kanjiCharToId } = buildNormalizedStore();

  if (typeof query === 'string') {
    if (lookupMap.has(query)) return lookupMap.get(query);
    const canonical = toCanonicalId(query, null, { charToIdMap: kanjiCharToId });
    return lookupMap.get(canonical) || null;
  }

  if (typeof query === 'object') {
    const fields = [query.id, query.legacyId, query.kanji, query.character, query.hiragana, query.text];
    for (const val of fields) {
      if (!val) continue;
      if (lookupMap.has(val)) return lookupMap.get(val);
      const canonical = toCanonicalId(val, query.type || null, { charToIdMap: kanjiCharToId });
      if (lookupMap.has(canonical)) return lookupMap.get(canonical);
    }
  }
  return null;
};

// --- Async Service API (Hợp đồng Promise chuẩn cho UI & ghép Backend P2.1) ---

export async function getCurriculumMeta() {
  return getCurriculumMetaSync();
}

export async function getAllLessonsOverview() {
  return getAllLessonsOverviewSync();
}

export async function getLessonSummary(lessonId) {
  return getLessonSummarySync(lessonId);
}

export async function getLessonVocabulary(lessonId) {
  return getLessonVocabularySync(lessonId);
}

export async function getVocabularyByScope(scope, currentLessonId = 1) {
  return getVocabularyByScopeSync(scope, currentLessonId);
}

export async function getLessonGrammar(lessonId) {
  return getLessonGrammarSync(lessonId);
}

export async function getLessonKaiwa(lessonId) {
  return getLessonKaiwaSync(lessonId);
}

export async function getKanjiList(lessonId = 'all') {
  return getKanjiListSync(lessonId);
}
