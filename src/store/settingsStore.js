import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Đồng bộ thuộc tính data-furigana lên thẻ <html> để CSS ẩn/hiện phiên âm tức thì mà không gây re-render component React
const syncDomAttribute = (show) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-furigana', show ? 'visible' : 'hidden');
  }
};

const createSafeSettingsStorage = () => {
  if (typeof localStorage !== 'undefined') {
    return {
      getItem: (name) => {
        try {
          return localStorage.getItem(name);
        } catch {
          return null;
        }
      },
      setItem: (name, value) => {
        try {
          localStorage.setItem(name, value);
        } catch {
          // Bỏ qua nếu trình duyệt đầy quota hoặc chặn storage
        }
      },
      removeItem: (name) => {
        try {
          localStorage.removeItem(name);
        } catch {
          // Bỏ qua nếu trình duyệt chặn storage
        }
      },
    };
  }
  const memory = new Map();
  return {
    getItem: (name) => (memory.has(name) ? memory.get(name) : null),
    setItem: (name, value) => {
      memory.set(name, String(value));
    },
    removeItem: (name) => {
      memory.delete(name);
    },
  };
};

export const useSettingsStore = create(
  persist(
    (set, get) => ({
      showFurigana: true,

      toggleFurigana: () => {
        const nextState = !get().showFurigana;
        syncDomAttribute(nextState);
        set({ showFurigana: nextState });
      },

      setFurigana: (show) => {
        syncDomAttribute(show);
        set({ showFurigana: Boolean(show) });
      },
    }),
    {
      name: 'nihongo_app_settings_v1',
      storage: createJSONStorage(createSafeSettingsStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          syncDomAttribute(state.showFurigana);
        }
      },
    }
  )
);
