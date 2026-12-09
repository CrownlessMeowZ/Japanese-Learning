import { apiRequest, isRemoteBackendEnabled } from './apiClient.js';
import { isForbiddenKey } from '../utils/canonicalIds.js';

export const SYNC_SCHEMA_VERSION = 2;
export const MAX_SYNC_QUEUE_SIZE = 500;
const MAX_PAYLOAD_DEPTH = 4;
const MAX_PAYLOAD_KEYS = 50;

const sanitizePayloadValue = (value, depth = 0) => {
  if (depth > MAX_PAYLOAD_DEPTH || value === null || value === undefined) {
    return null;
  }
  if (typeof value === 'string') {
    return value.length > 500 ? value.slice(0, 500) : value;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  if (typeof value === 'boolean') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.slice(0, MAX_PAYLOAD_KEYS).map((v) => sanitizePayloadValue(v, depth + 1));
  }
  if (typeof value === 'object') {
    const clean = {};
    let count = 0;
    for (const [k, v] of Object.entries(value)) {
      if (isForbiddenKey(k)) continue;
      if (count >= MAX_PAYLOAD_KEYS) break;
      clean[k] = sanitizePayloadValue(v, depth + 1);
      count++;
    }
    return clean;
  }
  return null;
};

const generateEventId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
};

/**
 * Tạo một bản ghi thao tác cho hàng đợi Offline Sync Queue
 * @param {Object} params
 * @param {string} params.entityType 'learned_item' | 'kanji_learned' | 'kaiwa_score' | 'kana_practice' | 'mistake_vault' | 'bonsai_state' | 'daily_streak' | 'match_highscore' | 'settings' | 'system'
 * @param {string|null} [params.entityId] Canonical ID hoặc khóa thực thể
 * @param {'UPSERT'|'DELETE'|'RESET'} [params.action='UPSERT']
 * @param {Object} [params.payload={}]
 */
export const createSyncOperation = ({
  entityType,
  entityId = null,
  action = 'UPSERT',
  payload = {},
}) => ({
  eventId: generateEventId(),
  entityType: String(entityType || 'unknown'),
  entityId: entityId !== undefined && entityId !== null ? String(entityId) : null,
  action,
  payload: payload && typeof payload === 'object' ? payload : {},
  updatedAt: new Date().toISOString(),
  schemaVersion: SYNC_SCHEMA_VERSION,
});

/**
 * Đưa operation mới vào hàng đợi, tự động gộp (coalesce) các thao tác trùng (entityType, entityId)
 * để tránh phình queue khi người dùng ôn tập lặp lại trên cùng 1 mục khi Offline.
 */
export const enqueueSyncOperation = (queue = [], op) => {
  if (!op || !op.entityType) return Array.isArray(queue) ? queue : [];
  const baseQueue = Array.isArray(queue) ? queue : [];

  let nextQueue;
  if (op.entityId !== null && op.entityId !== undefined) {
    nextQueue = [
      ...baseQueue.filter(
        (existing) =>
          !(existing && existing.entityType === op.entityType && existing.entityId === op.entityId)
      ),
      op,
    ];
  } else {
    nextQueue = [...baseQueue, op];
  }

  if (nextQueue.length > MAX_SYNC_QUEUE_SIZE) {
    return nextQueue.slice(nextQueue.length - MAX_SYNC_QUEUE_SIZE);
  }
  return nextQueue;
};

/**
 * Schema Guard cho mảng sync_queue khi hydrate hoặc import backup
 */
export const sanitizeSyncQueue = (rawQueue) => {
  if (!Array.isArray(rawQueue)) return [];
  const cleaned = [];

  for (const item of rawQueue) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    if (typeof item.entityType !== 'string' || !item.entityType) continue;
    cleaned.push({
      eventId: typeof item.eventId === 'string' && item.eventId ? item.eventId : generateEventId(),
      entityType: item.entityType,
      entityId:
        item.entityId !== undefined && item.entityId !== null ? String(item.entityId) : null,
      action: ['UPSERT', 'DELETE', 'RESET'].includes(item.action) ? item.action : 'UPSERT',
      payload:
        item.payload && typeof item.payload === 'object' && !Array.isArray(item.payload)
          ? sanitizePayloadValue(item.payload, 0) || {}
          : {},
      updatedAt:
        typeof item.updatedAt === 'string' && item.updatedAt
          ? item.updatedAt
          : new Date().toISOString(),
      schemaVersion: SYNC_SCHEMA_VERSION,
    });
  }

  if (cleaned.length > MAX_SYNC_QUEUE_SIZE) {
    return cleaned.slice(cleaned.length - MAX_SYNC_QUEUE_SIZE);
  }
  return cleaned;
};

/**
 * Đóng gói payload chuẩn khớp endpoint POST /api/v1/progress/sync (Backend P2.1)
 */
export const buildProgressSyncPayload = ({ state, highscores = {}, settings = {} }) => ({
  schemaVersion: SYNC_SCHEMA_VERSION,
  clientSyncedAt: new Date().toISOString(),
  operations: sanitizeSyncQueue(state?.sync_queue),
  snapshot: {
    current_lesson: state?.current_lesson ?? 1,
    daily_streak: state?.daily_streak ?? { count: 0, lastActiveDate: null, bestStreak: 0 },
    bonsai_state: state?.bonsai_state ?? { lastWateredDate: null, waterCount: 0 },
    learned_items: state?.learned_items ?? {},
    kanji_learned: state?.kanji_learned ?? {},
    mistake_vault: state?.mistake_vault ?? {},
    activity_history: state?.activity_history ?? {},
    kaiwa_scores: state?.kaiwa_scores ?? {},
    kana_practice: state?.kana_practice ?? {
      totalPracticed: 0,
      correctAnswers: 0,
      lastPracticedAt: null,
    },
    sakura_match_highscores: highscores,
    settings,
  },
});

/**
 * Đẩy hàng đợi Sync Queue lên Backend nếu đang online và đã nối server.
 * Ở chế độ Offline-First (chưa nối P2.1), giữ nguyên queue an toàn cục bộ.
 */
export async function flushSyncQueue({
  getState,
  getHighscores = () => ({}),
  getSettings = () => ({}),
  onSynced = () => {},
} = {}) {
  const state = typeof getState === 'function' ? getState() : {};
  const operations = sanitizeSyncQueue(state?.sync_queue);

  if (
    !isRemoteBackendEnabled() ||
    (typeof navigator !== 'undefined' && navigator.onLine === false)
  ) {
    return {
      status: 'deferred',
      pendingCount: operations.length,
    };
  }

  if (operations.length === 0) {
    return {
      status: 'up_to_date',
      pendingCount: 0,
    };
  }

  const payload = buildProgressSyncPayload({
    state,
    highscores: getHighscores(),
    settings: getSettings(),
  });

  const response = await apiRequest('/api/v1/progress/sync', {
    method: 'POST',
    body: payload,
  });

  const ackedIds = Array.isArray(response?.ackedEventIds)
    ? response.ackedEventIds
    : operations.map((op) => op.eventId);
  const syncedAt = response?.syncedAt || new Date().toISOString();

  onSynced(ackedIds, syncedAt);

  return {
    status: 'synced',
    syncedCount: ackedIds.length,
    syncedAt,
  };
}
