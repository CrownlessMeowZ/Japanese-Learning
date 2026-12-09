import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  romajiToHiragana,
  romajiToJapanese,
  kanaToRomaji,
  COMMON_KATAKANA_MAP,
  isProbablyRomaji,
} from '../../utils/romajiConverter';
import {
  searchLocalDictionary,
  getExactWordByRomaji,
  getFuzzySuggestions,
} from '../../utils/localDictionary';
import { levenshteinDistance } from '../../utils/stringUtils';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { TranslatorInput } from './TranslatorInput';
import { TranslatorOutput } from './TranslatorOutput';
import { OfflineLexiconCard } from './OfflineLexiconCard';
import { SpellSuggestionChip } from './SpellSuggestionChip';
import { TranslationHistory } from './TranslationHistory';
import '../../styles/sakura.css';

const MAX_TRANSLATOR_INPUT_LENGTH = 1000;

/**
 * Translator Component - Smart Container Quản lý Từ Điển & Dịch Thuật Đa Năng
 * Điều phối gọi Google Translate API, Fallback Offline, Nhận diện giọng nói STT và Web Speech TTS
 */
export const Translator = ({ onBack }) => {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('ja'); // 'ja' | 'vi'
  const [targetLang, setTargetLang] = useState('vi'); // 'vi' | 'ja'
  const [sourcePhonetic, setSourcePhonetic] = useState('');
  const [targetPhonetic, setTargetPhonetic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isOfflineResult, setIsOfflineResult] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [swapCount, setSwapCount] = useState(0);
  const [spellSuggestion, setSpellSuggestion] = useState(null);
  const [history, setHistory] = useState([]);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));

  const abortControllerRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const lastImmediateQueryRef = useRef(null);
  const langRef = useRef({ sourceLang, targetLang });

  useEffect(() => {
    langRef.current = { sourceLang, targetLang };
  }, [sourceLang, targetLang]);

  // Theo dõi trạng thái mạng & hủy request dịch / debounce timer còn dở khi unmount
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Mẫu câu gợi ý nhanh cho người học
  const samplePhrases = useMemo(
    () => [
      { text: 'michishirube', from: 'ja', to: 'vi', label: 'michishirube (Kim chỉ nam / Biển chỉ đường)' },
      { text: 'mannaka', from: 'ja', to: 'vi', label: 'mannaka (Ở giữa / Chính giữa)' },
      { text: 'biiru', from: 'ja', to: 'vi', label: 'biiru (Bia - Katakana)' },
      { text: 'biru', from: 'ja', to: 'vi', label: 'biru (Tòa nhà - Katakana)' },
      { text: 'watashi', from: 'ja', to: 'vi', label: 'watashi (Tôi - Romaji)' },
      { text: 'arigatou gozaimasu', from: 'ja', to: 'vi', label: 'arigatou gozaimasu (Cảm ơn)' },
      { text: 'Xin chào, bạn khỏe không?', from: 'vi', to: 'ja', label: 'Xin chào (VI ➔ JA)' },
    ],
    []
  );

  // Tra cứu tức thì từ điển 965 từ vựng nội bộ (hoạt động 100% Offline)
  const localDictResults = useMemo(() => {
    const trimmed = sourceText.trim();
    if (!trimmed || trimmed.length < 1) return [];
    return searchLocalDictionary(trimmed, 4);
  }, [sourceText]);

  // Chỉ gợi ý chuyển sang JA -> VI khi chuỗi khớp từ Romaji tiếng Nhật thực sự trong từ điển nội bộ
  const isRomajiMisplaced = useMemo(() => {
    if (sourceLang !== 'vi') return false;
    const trimmed = sourceText.trim();
    if (!trimmed) return false;
    return (
      Boolean(getExactWordByRomaji(trimmed)) ||
      Object.prototype.hasOwnProperty.call(COMMON_KATAKANA_MAP, trimmed.toLowerCase())
    );
  }, [sourceText, sourceLang]);

  /**
   * Tra cứu Offline từ cơ sở dữ liệu từ vựng nội bộ (>965 từ Dekiru Nihongo & Nhật dụng)
   */
  const handleOfflineLookup = useCallback((query, overrideSourceLang = null, overrideTargetLang = null) => {
    const trimmed = (query || '').trim();
    if (!trimmed) return;

    const activeSourceLang = overrideSourceLang || langRef.current.sourceLang;
    const activeTargetLang = overrideTargetLang || langRef.current.targetLang;

    const convertedJp = romajiToJapanese(trimmed);
    const hiraJp = romajiToHiragana(trimmed);

    // Tìm kiếm trong kho từ điển nội bộ theo nhiều biến thể (từ gốc, romaji chuyển đổi, hiragana)
    const directResults = searchLocalDictionary(trimmed, 1);
    const convertedResults = directResults.length > 0 ? [] : searchLocalDictionary(convertedJp, 1);
    const hiraResults = (directResults.length > 0 || convertedResults.length > 0) ? [] : searchLocalDictionary(hiraJp, 1);
    const results = directResults.concat(convertedResults, hiraResults);

    if (results.length > 0) {
      const best = results[0];
      const resultText = activeSourceLang === 'ja' ? best.meaning : `${best.kanji} (${best.hiragana})`;

      if (activeSourceLang === 'ja') {
        setTranslatedText(best.meaning);
        setSourcePhonetic(best.hiragana ? `${trimmed} (${best.hiragana})` : best.hiragana);
        setTargetPhonetic('');
      } else {
        setTranslatedText(resultText);
        setTargetPhonetic(best.hiragana);
        setSourcePhonetic('');
      }
      setIsOfflineResult(true);
      setErrorMessage(null);
      setSpellSuggestion(null);

      // Lưu vào lịch sử tra cứu với đúng cặp ngôn ngữ thực tế tại thời điểm dịch
      setHistory((prev) => {
        const filtered = prev.filter((item) => item.sourceText.toLowerCase() !== trimmed.toLowerCase());
        return [
          {
            sourceText: trimmed,
            translatedText: resultText,
            sourceLang: activeSourceLang,
            targetLang: activeTargetLang,
            time: Date.now(),
          },
          ...filtered,
        ].slice(0, 10);
      });
    } else {
      setIsOfflineResult(false);
      // Khi không tìm thấy kết quả chính xác, tìm từ viết gần đúng nhất
      const fuzzy = getFuzzySuggestions(trimmed, 1);
      if (fuzzy.length > 0 && fuzzy[0].dist <= 2) {
        const best = fuzzy[0];
        setSpellSuggestion({
          text: best.text,
          display:
            best.romaji && best.romaji !== best.hiragana
              ? `${best.romaji} (${best.kanji || best.hiragana}: ${best.meaning})`
              : `${best.kanji || best.hiragana} (${best.meaning})`,
          source: 'local',
        });
      }
      if (!navigator.onLine) {
        setErrorMessage(
          '📴 Bạn đang ngoại tuyến. Từ này chưa có trong bộ từ vựng có sẵn. Vui lòng kết nối internet để dịch văn bản dài.'
        );
      } else {
        setErrorMessage('⚠️ Không tìm thấy bản dịch phù hợp. Vui lòng kiểm tra lại từ khóa.');
      }
    }
  }, []);

  /**
   * Gọi Dịch Thuật Đa Tầng (Google AI + MyMemory API + Offline Dictionary)
   * Có AbortController hủy request cũ chống race condition và nhận ngôn ngữ tường minh tránh stale closure
   */
  const handleTranslate = useCallback(async (overrideText = null, overrideSourceLang = null, overrideTargetLang = null) => {
    const textToProcess = typeof overrideText === 'string' ? overrideText : sourceText;
    const trimmed = textToProcess.trim().slice(0, MAX_TRANSLATOR_INPUT_LENGTH);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    // Hủy mọi request dịch trước đó đang chạy ngầm để tránh ghi đè kết quả mới bằng kết quả trễ
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    if (!trimmed) {
      setIsLoading(false);
      setTranslatedText('');
      setSourcePhonetic('');
      setTargetPhonetic('');
      setSpellSuggestion(null);
      setErrorMessage(null);
      setIsOfflineResult(false);
      return;
    }

    if (typeof overrideText === 'string') {
      setSourceText(overrideText);
    }

    const reqSourceLang = overrideSourceLang || langRef.current.sourceLang;
    const reqTargetLang = overrideTargetLang || langRef.current.targetLang;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const { signal } = controller;

    setIsLoading(true);
    setErrorMessage(null);
    setIsOfflineResult(false);
    setSpellSuggestion(null);

    // Xử lý thông minh cho Romaji dựa trên Dynamic Romaji Index từ kho từ vựng
    let queryToSend = trimmed;
    let actualSourceLang = reqSourceLang;
    let actualTargetLang = reqTargetLang;
    const isRomaji = isProbablyRomaji(trimmed);

    const exactLocalWord = isRomaji ? getExactWordByRomaji(trimmed) : null;

    if (reqSourceLang === 'ja' && isRomaji) {
      if (exactLocalWord) {
        queryToSend = exactLocalWord.kanji || exactLocalWord.hiragana;
      } else if (Object.prototype.hasOwnProperty.call(COMMON_KATAKANA_MAP, trimmed.toLowerCase())) {
        queryToSend = COMMON_KATAKANA_MAP[trimmed.toLowerCase()];
      } else {
        queryToSend = trimmed;
      }
      setSourcePhonetic(`${trimmed} (${exactLocalWord?.hiragana || romajiToJapanese(trimmed)})`);
    }

    // 1. Nếu thiết bị đang Offline: Tra cứu trực tiếp từ điển nội bộ
    if (!navigator.onLine) {
      handleOfflineLookup(trimmed, actualSourceLang, actualTargetLang);
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
      return;
    }

    // 2. Nếu Online: Thử Engine 1: Google Translate
    let fullTranslatedText = '';
    let srcTranslit = '';
    let tgtTranslit = '';
    let detectedSuggestion = null;

    const googleClients = ['gtx', 'dict-chrome-ex', 'at'];

    for (const client of googleClients) {
      if (signal.aborted || abortControllerRef.current !== controller) return;
      try {
        const endpoint = `https://translate.googleapis.com/translate_a/single?client=${client}&sl=${actualSourceLang}&tl=${actualTargetLang}&dt=t&dt=rm&dt=qc&dt=qca&q=${encodeURIComponent(
          queryToSend
        )}`;
        const response = await fetch(endpoint, { signal });
        if (signal.aborted || abortControllerRef.current !== controller) return;
        if (response.ok) {
          const data = await response.json();
          if (signal.aborted || abortControllerRef.current !== controller) return;
          if (Array.isArray(data) && Array.isArray(data[0])) {
            for (const item of data[0]) {
              if (!Array.isArray(item)) continue;
              if (typeof item[0] === 'string') fullTranslatedText += item[0];
              if (typeof item[2] === 'string' && item[2].trim()) tgtTranslit = item[2].trim();
              if (typeof item[3] === 'string' && item[3].trim()) srcTranslit = item[3].trim();
            }
          }
          if (Array.isArray(data) && Array.isArray(data[7]) && data[7].length >= 2) {
            const gText = typeof data[7][1] === 'string' ? data[7][1].trim() : '';
            if (
              gText &&
              gText.toLowerCase() !== trimmed.toLowerCase() &&
              gText.toLowerCase() !== queryToSend.toLowerCase()
            ) {
              detectedSuggestion = {
                text: gText,
                display: gText,
                source: 'google',
              };
            }
          }
          if (fullTranslatedText) {
            break;
          }
        }
      } catch (err) {
        if (signal.aborted || err?.name === 'AbortError') return;
        // Tiếp tục thử client khác hoặc engine tiếp theo
      }
    }

    if (signal.aborted || abortControllerRef.current !== controller) return;

    // 3. Engine 2 Fallback: MyMemory Translate API (miễn phí, dịch câu 2 chiều chuẩn xác khi Google 429)
    if (!fullTranslatedText) {
      try {
        const myMemoryEndpoint = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          queryToSend
        )}&langpair=${actualSourceLang}|${actualTargetLang}`;
        const mmRes = await fetch(myMemoryEndpoint, { signal });
        if (signal.aborted || abortControllerRef.current !== controller) return;
        if (mmRes.ok) {
          const mmData = await mmRes.json();
          if (signal.aborted || abortControllerRef.current !== controller) return;
          const mmStatus = Number(mmData?.responseStatus);
          const rawTranslated = mmData?.responseData?.translatedText;
          if (
            mmStatus === 200 &&
            typeof rawTranslated === 'string' &&
            rawTranslated.trim() &&
            !/^MYMEMORY WARNING/i.test(rawTranslated.trim())
          ) {
            const cleanText = rawTranslated
              .replace(/&quot;/g, '"')
              .replace(/&#39;/g, "'")
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&amp;/g, '&');
            fullTranslatedText = cleanText;
          }
        }
      } catch (err) {
        if (signal.aborted || err?.name === 'AbortError') return;
        console.warn('[Translator] MyMemory fallback error:', err);
      }
    }

    if (signal.aborted || abortControllerRef.current !== controller) return;

    // 4. Engine 3 Fallback: Từ điển nội bộ Dekiru Nihongo
    if (!fullTranslatedText) {
      handleOfflineLookup(trimmed, actualSourceLang, actualTargetLang);
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
      return;
    }

    // 5. Nhận diện lỗi Google Transliteration (dịch JA sang VI mà ra phiên âm không nghĩa như "Michishibe" cho "michishirube")
    const isTranslitFailure =
      actualSourceLang === 'ja' &&
      actualTargetLang === 'vi' &&
      fullTranslatedText &&
      (
        fullTranslatedText.toLowerCase().trim() === trimmed.toLowerCase().trim() ||
        (isRomaji && levenshteinDistance(fullTranslatedText.toLowerCase().replace(/[^a-z]/g, ''), trimmed.toLowerCase().replace(/[^a-z]/g, '')) <= 3) ||
        (!isRomaji && levenshteinDistance(fullTranslatedText.toLowerCase().replace(/[^a-z]/g, ''), kanaToRomaji(trimmed).toLowerCase().replace(/[^a-z]/g, '')) <= 3)
      );

    let usedOfflineFallback = false;
    if (isTranslitFailure) {
      const localMatches = searchLocalDictionary(trimmed, 1);
      if (localMatches.length > 0) {
        fullTranslatedText = localMatches[0].meaning;
        usedOfflineFallback = true;
      }
    }

    try {
      setTranslatedText(fullTranslatedText);

      if (actualSourceLang === 'ja' && isRomaji) {
        const kanaReading = exactLocalWord?.hiragana || romajiToJapanese(trimmed);
        setSourcePhonetic(`${trimmed} (${kanaReading})`);
      } else {
        setSourcePhonetic(srcTranslit);
      }

      setTargetPhonetic(tgtTranslit);
      setIsOfflineResult(usedOfflineFallback);
      setErrorMessage(null);

      // Lưu vào lịch sử tra cứu
      if (fullTranslatedText) {
        setHistory((prev) => {
          const filtered = prev.filter(
            (item) => item.sourceText.toLowerCase() !== trimmed.toLowerCase()
          );
          return [
            {
              sourceText: trimmed,
              translatedText: fullTranslatedText,
              sourceLang: actualSourceLang,
              targetLang: actualTargetLang,
              time: Date.now(),
            },
            ...filtered,
          ].slice(0, 10);
        });
      }

      // Gợi ý sửa chính tả
      if (!detectedSuggestion && (isRomaji || actualSourceLang === 'ja')) {
        const fuzzy = getFuzzySuggestions(trimmed, 1);
        if (fuzzy.length > 0 && fuzzy[0].dist <= 2) {
          const best = fuzzy[0];
          const suggestionText = best.text;
          if (suggestionText.toLowerCase() !== trimmed.toLowerCase()) {
            detectedSuggestion = {
              text: suggestionText,
              display:
                best.romaji && best.romaji !== best.hiragana
                  ? `${best.romaji} (${best.kanji || best.hiragana}: ${best.meaning})`
                  : `${best.kanji || best.hiragana} (${best.meaning})`,
              source: 'local',
            };
          }
        }
      }

      setSpellSuggestion(detectedSuggestion);
    } catch (err) {
      if (signal.aborted || err?.name === 'AbortError') return;
      console.warn('[Translator] Output update error:', err);
      handleOfflineLookup(trimmed, actualSourceLang, actualTargetLang);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  }, [sourceText, handleOfflineLookup]);

  // Tự động dịch theo thời gian thực (Real-time Debounced Auto-Translate) khi người dùng gõ phím
  useEffect(() => {
    const trimmed = sourceText.trim();
    const immediateSnap = lastImmediateQueryRef.current;
    lastImmediateQueryRef.current = null;
    if (
      immediateSnap &&
      immediateSnap.text === trimmed &&
      immediateSnap.from === sourceLang &&
      immediateSnap.to === targetLang
    ) {
      return;
    }

    debounceTimerRef.current = setTimeout(() => {
      debounceTimerRef.current = null;
      if (!trimmed) {
        if (abortControllerRef.current) {
          abortControllerRef.current.abort();
          abortControllerRef.current = null;
        }
        setIsLoading(false);
        setTranslatedText('');
        setSourcePhonetic('');
        setTargetPhonetic('');
        setSpellSuggestion(null);
        setErrorMessage(null);
        setIsOfflineResult(false);
      } else {
        handleTranslate(trimmed, sourceLang, targetLang);
      }
    }, 400);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [sourceText, sourceLang, targetLang, handleTranslate]);

  // Hook nhận diện giọng nói Web Speech STT
  const { isListening, startListening, stopListening, isSupported: isSpeechSupported } =
    useSpeechRecognition({
      lang: sourceLang === 'ja' ? 'ja-JP' : 'vi-VN',
      onResult: (text) => {
        if (text) {
          const { sourceLang: curFrom, targetLang: curTo } = langRef.current;
          lastImmediateQueryRef.current = { text: text.trim(), from: curFrom, to: curTo };
          setSourceText(text);
          handleTranslate(text, curFrom, curTo);
        }
      },
    });

  const handleToggleListening = useCallback(() => {
    if (!isSpeechSupported) {
      alert('Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói Web Speech Recognition.');
      return;
    }
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, isSpeechSupported, startListening, stopListening]);

  /**
   * Bấm áp dụng từ gợi ý sửa lỗi chính tả
   */
  const handleApplySuggestion = useCallback((suggestedText) => {
    const { sourceLang: curFrom, targetLang: curTo } = langRef.current;
    lastImmediateQueryRef.current = { text: suggestedText.trim(), from: curFrom, to: curTo };
    setSourceText(suggestedText);
    setSpellSuggestion(null);
    handleTranslate(suggestedText, curFrom, curTo);
  }, [handleTranslate]);

  /**
   * Đảo chiều ngôn ngữ dịch (JA ↔ VI)
   */
  const handleSwapLanguages = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
    setSwapCount((prev) => prev + 1);

    const nextSourceLang = targetLang;
    const nextTargetLang = sourceLang;
    langRef.current = { sourceLang: nextSourceLang, targetLang: nextTargetLang };

    setSourceLang(nextSourceLang);
    setTargetLang(nextTargetLang);

    const prevSourceText = sourceText;
    const prevTargetText = translatedText;
    const prevSourcePhonetic = sourcePhonetic;
    const prevTargetPhonetic = targetPhonetic;

    lastImmediateQueryRef.current = {
      text: prevTargetText.trim(),
      from: nextSourceLang,
      to: nextTargetLang,
    };
    setSourceText(prevTargetText);
    setTranslatedText(prevSourceText);
    setSourcePhonetic(prevTargetPhonetic);
    setTargetPhonetic(prevSourcePhonetic);
    setSpellSuggestion(null);
    setErrorMessage(null);
    setIsOfflineResult(false);
  }, [sourceLang, targetLang, sourceText, translatedText, sourcePhonetic, targetPhonetic]);

  /**
   * Phát âm văn bản bằng Web Speech API
   */
  const handleSpeak = useCallback((textToSpeak, langCode) => {
    if (!textToSpeak || !textToSpeak.trim()) return;

    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt của bạn không hỗ trợ phát âm Web Speech API.');
      return;
    }

    window.speechSynthesis.cancel();

    let spokenText = textToSpeak;
    if (langCode === 'ja' && isProbablyRomaji(textToSpeak)) {
      spokenText = romajiToHiragana(textToSpeak);
    }

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = langCode === 'ja' ? 'ja-JP' : 'vi-VN';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
  }, []);

  /**
   * Sao chép kết quả vào clipboard
   */
  const handleCopy = useCallback(async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('[Translator] Copy error:', err);
    }
  }, []);

  const handleClear = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    lastImmediateQueryRef.current = { text: '', from: langRef.current.sourceLang, to: langRef.current.targetLang };
    setIsLoading(false);
    setSourceText('');
    setTranslatedText('');
    setSourcePhonetic('');
    setTargetPhonetic('');
    setSpellSuggestion(null);
    setErrorMessage(null);
    setIsOfflineResult(false);
  }, []);

  const handleSwitchToJaVi = useCallback(() => {
    langRef.current = { sourceLang: 'ja', targetLang: 'vi' };
    setSourceLang('ja');
    setTargetLang('vi');
    if (sourceText.trim()) {
      lastImmediateQueryRef.current = { text: sourceText.trim(), from: 'ja', to: 'vi' };
      handleTranslate(sourceText, 'ja', 'vi');
    }
  }, [sourceText, handleTranslate]);

  const handleSelectHistory = useCallback((item) => {
    langRef.current = { sourceLang: item.sourceLang, targetLang: item.targetLang };
    lastImmediateQueryRef.current = { text: item.sourceText.trim(), from: item.sourceLang, to: item.targetLang };
    setSourceLang(item.sourceLang);
    setTargetLang(item.targetLang);
    setSourceText(item.sourceText);
    handleTranslate(item.sourceText, item.sourceLang, item.targetLang);
  }, [handleTranslate]);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const handleSelectSample = useCallback((phrase) => {
    langRef.current = { sourceLang: phrase.from, targetLang: phrase.to };
    lastImmediateQueryRef.current = { text: phrase.text.trim(), from: phrase.from, to: phrase.to };
    setSourceLang(phrase.from);
    setTargetLang(phrase.to);
    setSourceText(phrase.text);
    setSpellSuggestion(null);
    setErrorMessage(null);
    handleTranslate(phrase.text, phrase.from, phrase.to);
  }, [handleTranslate]);

  return (
    <div style={styles.container}>
      {/* Top Bar Header */}
      <div style={styles.topBar}>
        {onBack && (
          <button type="button" style={styles.backBtn} onClick={onBack}>
            ⬅ Quay lại Dashboard
          </button>
        )}
        <div style={styles.headerTitleWrap}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h1 style={styles.pageTitle}>🔍 Từ Điển & Dịch Thuật Thông Minh</h1>
            <span style={styles.badgeOnlineOffline}>
              {isOnline ? '🌐 Online' : '📴 Offline Mode'}
            </span>
          </div>
          <span style={styles.pageSubTitle}>
            Dịch song ngữ Nhật - Việt • Tự động hiểu Romaji • Hiển thị Cách Đọc & Tra cứu Offline 965 từ
          </span>
        </div>
      </div>

      {/* Main Card Container */}
      <div style={styles.mainCard}>
        {/* Thanh ngôn ngữ kiểu Google Translate: giữ Tiếng Nhật / Tiếng Việt hai bên, nút đảo chiều xoay ở giữa */}
        <div className="translator-lang-bar">
          <div className="translator-lang-side-left">
            <span style={styles.langBarSourceBadge}>
              {sourceLang === 'ja' ? '🇯🇵 Tiếng Nhật' : '🇻🇳 Tiếng Việt'}
            </span>
          </div>

          <button
            type="button"
            className="translator-swap-btn"
            onClick={handleSwapLanguages}
            title={`Đảo chiều ngôn ngữ (${sourceLang.toUpperCase()} ↔ ${targetLang.toUpperCase()})`}
            aria-label="Đảo chiều ngôn ngữ"
          >
            <span
              className="translator-swap-icon"
              style={{ transform: `rotate(${swapCount * 180}deg)` }}
              aria-hidden="true"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 3l4 4-4 4" />
                <path d="M21 7H3" />
                <path d="M7 21l-4-4 4-4" />
                <path d="M3 17h18" />
              </svg>
            </span>
          </button>

          <div className="translator-lang-side-right">
            <span style={styles.langBarTargetBadge}>
              {targetLang === 'ja' ? '🇯🇵 Tiếng Nhật' : '🇻🇳 Tiếng Việt'}
            </span>
          </div>
        </div>

        {/* Dual Input/Output Grid */}
        <div style={styles.grid}>
          {/* 1. Component Nhập Liệu */}
          <TranslatorInput
            sourceText={sourceText}
            onSourceTextChange={(val) => {
              setSourceText(val);
              if (spellSuggestion) setSpellSuggestion(null);
            }}
            sourceLang={sourceLang}
            sourcePhonetic={sourcePhonetic}
            maxLength={MAX_TRANSLATOR_INPUT_LENGTH}
            isRomajiMisplaced={isRomajiMisplaced}
            isListening={isListening}
            onSwitchToJaVi={handleSwitchToJaVi}
            onTranslate={() => handleTranslate()}
            onClear={handleClear}
            onSpeak={handleSpeak}
            onToggleListening={handleToggleListening}
          >
            {/* Gợi ý sửa lỗi chính tả phong cách Google Dịch ("Did you mean...?") */}
            <SpellSuggestionChip
              suggestion={spellSuggestion}
              onApply={handleApplySuggestion}
            />
          </TranslatorInput>

          {/* 2. Component Kết Quả */}
          <TranslatorOutput
            translatedText={translatedText}
            targetLang={targetLang}
            targetPhonetic={targetPhonetic}
            isLoading={isLoading}
            isOfflineResult={isOfflineResult}
            copySuccess={copySuccess}
            onSpeak={handleSpeak}
            onCopy={handleCopy}
          />
        </div>

        {/* Thông báo lỗi nếu có */}
        {errorMessage && (
          <div style={styles.errorAlert}>
            <span>{errorMessage}</span>
            <button
              type="button"
              style={styles.retryBtn}
              onClick={() => handleTranslate()}
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Nút Kích Hoạt Dịch Chính */}
        <div style={styles.actionRow}>
          <button
            type="button"
            style={styles.translateMainBtn}
            onClick={() => handleTranslate()}
            disabled={isLoading || !sourceText.trim()}
          >
            {isLoading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={styles.spinner} /> Đang dịch...
              </span>
            ) : (
              <span>✨ Dịch ngay (Enter)</span>
            )}
          </button>
        </div>

        {/* 3. Thẻ Từ Điển Nội Bộ Dekiru Nihongo Offline */}
        <OfflineLexiconCard
          results={localDictResults}
          onSpeak={handleSpeak}
        />

        {/* 4. Lịch Sử Tra Cứu & Mẫu Câu Thử Nghiệm */}
        <TranslationHistory
          history={history}
          samplePhrases={samplePhrases}
          onSelectHistory={handleSelectHistory}
          onClearHistory={handleClearHistory}
          onSelectSample={handleSelectSample}
        />
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '16px 16px 80px',
    position: 'relative',
    zIndex: 1,
  },
  topBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '20px',
  },
  backBtn: {
    alignSelf: 'flex-start',
    padding: '8px 18px',
    backgroundColor: '#ffffff',
    color: '#4a5568',
    border: '1.5px solid #cbd5e0',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '0.88rem',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
  },
  headerTitleWrap: {
    marginTop: '4px',
  },
  pageTitle: {
    fontSize: '1.85rem',
    fontWeight: '800',
    color: '#2d3748',
    margin: '0',
    letterSpacing: '-0.3px',
  },
  badgeOnlineOffline: {
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '12px',
    backgroundColor: '#ecfdf5',
    color: '#059669',
    border: '1px solid #a7f3d0',
  },
  pageSubTitle: {
    fontSize: '0.95rem',
    color: '#718096',
    display: 'block',
    marginTop: '4px',
  },
  mainCard: {
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    padding: 'clamp(14px, 4vw, 24px)',
    boxShadow: '0 12px 36px rgba(233, 30, 140, 0.08), 0 2px 8px rgba(0, 0, 0, 0.02)',
    border: '1.5px solid #fce7f3',
  },
  langBarSourceBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#fff0f6',
    color: '#be185d',
    padding: '6px 14px',
    borderRadius: '10px',
    fontSize: '0.86rem',
    fontWeight: '700',
    border: '1px solid #fbcfe8',
  },
  langBarTargetBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    color: '#334155',
    padding: '6px 14px',
    borderRadius: '10px',
    fontSize: '0.86rem',
    fontWeight: '700',
    border: '1px solid #e2e8f0',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  errorAlert: {
    backgroundColor: '#fff5f5',
    border: '1px solid #feb2b2',
    color: '#c53030',
    padding: '12px 18px',
    borderRadius: '16px',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  retryBtn: {
    backgroundColor: '#c53030',
    color: '#ffffff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '12px',
    fontSize: '0.82rem',
    fontWeight: '700',
    cursor: 'pointer',
  },
  actionRow: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '24px',
  },
  translateMainBtn: {
    padding: '14px 42px',
    background: 'linear-gradient(135deg, #e91e8c 0%, #ff4b8b 50%, #f43f5e 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '9999px',
    fontSize: '1.02rem',
    fontWeight: '800',
    cursor: 'pointer',
    boxShadow: '0 6px 20px rgba(233, 30, 140, 0.35)',
    transition: 'all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255, 255, 255, 0.4)',
    borderTopColor: '#ffffff',
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'spin 0.8s linear infinite',
  },
};
