// src/hooks/useAudioPlayer.js
import { useState, useEffect, useCallback } from 'react';

/**
 * Global Audio Manager (Singleton instance ngoài React lifecycle)
 * Đảm bảo chỉ có duy nhất 1 nguồn phát âm thanh (HTML5 Audio hoặc SpeechSynthesis)
 * trên toàn bộ ứng dụng tại bất kỳ thời điểm nào.
 */
class AudioManager {
  constructor() {
    if (AudioManager.instance) {
      return AudioManager.instance;
    }
    this.currentAudio = null;
    this.currentUtterance = null;
    this.currentPlayingTarget = null;
    this.currentPlayingSpeed = null;
    this.subscribers = new Set();
    AudioManager.instance = this;
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify(isPlaying, target = null) {
    this.currentPlayingTarget = isPlaying ? target : null;
    if (!isPlaying) {
      this.currentPlayingSpeed = null;
    }
    this.subscribers.forEach((cb) => cb(isPlaying, this.currentPlayingTarget));
  }

  stopAll() {
    // 1. Dừng HTML5 Audio và hủy sạch event listeners
    if (this.currentAudio) {
      this.currentAudio.onended = null;
      this.currentAudio.onerror = null;
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }

    // 2. Dừng Web Speech API nếu đang phát
    this.currentUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    this.currentPlayingSpeed = null;
    this.notify(false, null);
  }

  /**
   * Kiểm tra chuỗi truyền vào là URL file âm thanh hay văn bản tiếng Nhật
   * @param {string} input 
   * @returns {boolean}
   */
  isAudioUrl(input) {
    if (typeof input !== 'string') return false;
    const urlPattern = /^(https?:\/\/|\/|blob:|\.\.?\/).*\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i;
    return urlPattern.test(input.trim());
  }

  /**
   * Làm sạch chuỗi Furigana dạng "漢字[かんじ]" thành văn bản chuẩn để đọc
   * @param {string} text 
   * @returns {string}
   */
  cleanJapaneseText(text) {
    if (!text) return '';
    // Chuyển "私[わたし]は学生[がくせい]です" thành "わたしはがくせいです" để SpeechSynthesis đọc chuẩn âm kana, không bị đọc kép cả Hán tự lẫn Hiragana
    return text
      .replace(/([一-龠々〆ヶA-Za-z0-9]+)\[([ぁ-んァ-ヶ]+)\]/g, '$2')
      .replace(/\[(.*?)\]/g, '$1')
      .trim();
  }

  play(textOrUrl, speed = 1.0, fallbackText = null) {
    if (!textOrUrl || typeof textOrUrl !== 'string') return;
    const input = textOrUrl.trim();
    const playbackSpeed = typeof speed === 'number' && speed > 0 ? speed : 1.0;

    // Nếu click lại chính mục đang phát ở cùng tốc độ -> Toggle Pause/Stop
    if (this.currentPlayingTarget === input && this.currentPlayingSpeed === playbackSpeed) {
      this.stopAll();
      return;
    }

    // Dừng âm thanh trước đó ngay lập tức (Chống đè âm)
    this.stopAll();
    this.currentPlayingSpeed = playbackSpeed;

    // Mode 1: HTML5 Audio (File MP3/WAV tĩnh)
    if (this.isAudioUrl(input)) {
      const audio = new Audio(input);
      audio.playbackRate = playbackSpeed;
      this.currentAudio = audio;
      this.notify(true, input);

      const safeFallbackText =
        typeof fallbackText === 'string' && fallbackText.trim() && !this.isAudioUrl(fallbackText)
          ? fallbackText.trim()
          : null;

      audio.onended = () => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
          this.notify(false, null);
        }
      };

      audio.onerror = () => {
        // Chỉ xử lý fallback nếu audio lỗi vẫn là audio đang active (chống race condition)
        if (this.currentAudio !== audio) return;
        console.warn(`[AudioManager] Không thể load file: ${input}, fallback sang TTS.`);
        this.currentAudio = null;
        if (safeFallbackText) {
          this.playSpeech(safeFallbackText, playbackSpeed, input);
        } else {
          this.notify(false, null);
        }
      };

      audio.play().catch((err) => {
        if (err.name !== 'AbortError') {
          console.warn('[AudioManager] Play error:', err);
          if (this.currentAudio === audio) {
            this.currentAudio = null;
            if (safeFallbackText) {
              this.playSpeech(safeFallbackText, playbackSpeed, input);
            } else {
              this.notify(false, null);
            }
          }
        }
      });
      return;
    }

    // Mode 2: Web Speech Synthesis Fallback (Nhật ngữ)
    this.playSpeech(input, playbackSpeed);
  }

  playSpeech(text, speed = 1.0, targetKey = text) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('[AudioManager] Web Speech API không được hỗ trợ trên trình duyệt này.');
      this.notify(false, null);
      return;
    }

    const cleanText = this.cleanJapaneseText(text);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    const rateMultiplier = typeof speed === 'number' && speed > 0 ? speed : 1.0;
    utterance.rate = Math.max(0.5, Math.min(2.0, rateMultiplier)); // Hỗ trợ dải tốc độ thực tế (0.5x - 2.0x)

    this.currentUtterance = utterance;

    utterance.onstart = () => {
      if (this.currentUtterance === utterance) {
        this.notify(true, targetKey);
      }
    };

    utterance.onend = () => {
      if (this.currentUtterance === utterance) {
        this.currentUtterance = null;
        this.notify(false, null);
      }
    };

    utterance.onerror = (e) => {
      // Bỏ qua lỗi 'interrupted' hoặc 'canceled' do stopAll chủ động hủy để không đè state của utterance mới
      if (e.error === 'interrupted' || e.error === 'canceled') return;

      if (this.currentUtterance === utterance) {
        this.currentUtterance = null;
        this.notify(false, null);
      }
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
}

const audioManager = new AudioManager();

/**
 * Custom Hook: useAudioPlayer
 * Cung cấp state `isPlaying` (boolean hoặc kiểm tra theo target) và action `playAudio`
 */
export const useAudioPlayer = (specificTarget = null) => {
  const [currentlyPlayingTarget, setCurrentlyPlayingTarget] = useState(audioManager.currentPlayingTarget);
  const [isPlayingGlobally, setIsPlayingGlobally] = useState(Boolean(audioManager.currentPlayingTarget));

  useEffect(() => {
    // Đăng ký nhận notify từ Audio Manager Singleton
    const unsubscribe = audioManager.subscribe((playing, target) => {
      setIsPlayingGlobally(playing);
      setCurrentlyPlayingTarget(target);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  /**
   * Phát âm thanh (HTML5 Audio hoặc Web Speech API) với tùy chọn tốc độ phát
   * @param {string} textOrUrl 
   * @param {number} [speed=1.0] Tốc độ phát (0.5 - 2.0)
   */
  const playAudio = useCallback((textOrUrl, speed = 1.0, fallbackText = null) => {
    audioManager.play(textOrUrl, speed, fallbackText);
  }, []);

  /**
   * Dừng âm thanh đang phát
   */
  const stopAudio = useCallback(() => {
    audioManager.stopAll();
  }, []);

  // Nếu truyền specificTarget vào hook, isPlaying sẽ đại diện chính xác cho item đó
  const isPlaying = specificTarget
    ? isPlayingGlobally && currentlyPlayingTarget === specificTarget
    : isPlayingGlobally;

  return {
    isPlaying,
    currentlyPlayingTarget,
    playAudio,
    stopAudio,
  };
};
