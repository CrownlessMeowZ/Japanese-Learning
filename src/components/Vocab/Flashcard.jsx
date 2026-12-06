import React, { useState, useRef, useEffect } from 'react';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useProgress, useLearnedItemRecord } from '../../hooks/useProgress';
import { previewFSRSIntervals, getCardMemorySnapshot } from '../../utils/fsrsAlgo';
import { FuriganaText } from '../FuriganaText';

/**
 * Flashcard Component
 * Thẻ học từ vựng 3D Flip (transform: rotateY(180deg) & preserve-3d)
 * Tích hợp FSRS-4.5 với 4 mức đánh giá chuẩn Anki:
 * [Quên] (q=1) • [Khó] (q=3) • [Nhớ] (q=4) • [Dễ] (q=5)
 */
export const Flashcard = ({
  item,
  onNext,
  currentIndex = 0,
  totalCount = 0,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [prevId, setPrevId] = useState(item?.id);
  const isSubmittingRef = useRef(false);
  const nextTimerRef = useRef(null);
  const { reviewItem } = useProgress();
  const cardRecord = useLearnedItemRecord(item?.id);
  const preview = previewFSRSIntervals(cardRecord || {});
  const memory = getCardMemorySnapshot(cardRecord);

  const soundTarget = item?.hiragana || item?.kanji || item?.audio_url || '';
  const { isPlaying, playAudio, stopAudio } = useAudioPlayer(soundTarget);

  useEffect(() => {
    isSubmittingRef.current = false;
    return () => {
      if (nextTimerRef.current) {
        clearTimeout(nextTimerRef.current);
        nextTimerRef.current = null;
      }
      isSubmittingRef.current = false;
    };
  }, [item?.id]);

  // Tự động lật về mặt trước khi đổi sang từ vựng mới (không dùng effect gây cascading render)
  if (item?.id !== prevId) {
    setPrevId(item?.id);
    setIsFlipped(false);
  }

  if (!item) return null;

  const handleCardClick = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleSpeakerClick = (e) => {
    e.stopPropagation();
    playAudio(soundTarget);
  };

  // Đánh giá FSRS và chuyển sang thẻ tiếp theo (chống bấm đúp trong 150ms)
  const handleReview = (e, quality) => {
    e.stopPropagation();
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    stopAudio();

    if (item?.id) {
      reviewItem(item.id, 'vocab', quality, item);
    }

    // Lật lại mặt trước rồi chuyển thẻ
    setIsFlipped(false);
    if (onNext) {
      if (nextTimerRef.current) {
        clearTimeout(nextTimerRef.current);
      }
      nextTimerRef.current = setTimeout(() => {
        nextTimerRef.current = null;
        isSubmittingRef.current = false;
        onNext();
      }, 150);
    } else {
      isSubmittingRef.current = false;
    }
  };

  const displayKanji = item.kanji || item.hiragana;
  const hasKanji = Boolean(item.kanji && item.kanji !== item.hiragana);

  return (
    <div style={styles.scene}>
      <div
        style={{
          ...styles.cardInner,
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onClick={handleCardClick}
      >
        {/* ========================================================= */}
        {/* MẶT TRƯỚC (Front Face): Kanji to rõ + Nút Loa             */}
        {/* ========================================================= */}
        <div style={styles.cardFaceFront}>
          {/* Top Bar: Counter, FSRS Memory & Speaker */}
          <div style={styles.cardHeader}>
            <div style={styles.headerLeftGroup}>
              <span style={styles.counterBadge}>
                {currentIndex + 1} / {totalCount}
              </span>
              <span
                style={{
                  ...styles.memoryBadge,
                  ...(memory.isReviewed ? styles.memoryBadgeActive : styles.memoryBadgeNew),
                }}
                title={
                  memory.isReviewed
                    ? `FSRS Stability: ${memory.stability} ngày • Difficulty: ${memory.difficulty}/10`
                    : 'Thẻ chưa được chấm điểm FSRS'
                }
              >
                {memory.isReviewed
                  ? `🧠 Nhớ ${memory.retrievabilityPercent}% • S:${Math.round(memory.stability)}d`
                  : '🆕 Thẻ mới'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSpeakerClick}
              title={isPlaying ? 'Đang phát...' : 'Nghe phát âm'}
              style={{
                ...styles.speakerBtn,
                ...(isPlaying ? styles.speakerBtnActive : {}),
              }}
            >
              {isPlaying ? '⏸' : '🔊'}
            </button>
          </div>

          {/* Center: Main Word */}
          <div lang="ja" style={styles.centerContent}>
            <div style={styles.kanjiText}>
              {displayKanji}
            </div>
            {hasKanji && (
              <div style={styles.subHiragana}>
                {item.hiragana}
              </div>
            )}
          </div>

          {/* Bottom Hint */}
          <div style={styles.cardFooterHint}>
            💡 Nhấn vào thẻ để lật xem nghĩa
          </div>
        </div>

        {/* ========================================================= */}
        {/* MẶT SAU (Back Face): Furigana, Nghĩa tiếng Việt & 4 Nút FSRS */}
        {/* ========================================================= */}
        <div style={styles.cardFaceBack}>
          {/* Top Bar */}
          <div style={styles.cardHeader}>
            <div style={styles.headerLeftGroup}>
              <span style={styles.categoryBadge}>
                {item.sectionTitle || item.category || 'Từ vựng'}
              </span>
              <span
                style={{
                  ...styles.memoryBadge,
                  ...(memory.isReviewed ? styles.memoryBadgeActive : styles.memoryBadgeNew),
                }}
              >
                {memory.isReviewed
                  ? `🧠 Nhớ ${memory.retrievabilityPercent}% • S:${Math.round(memory.stability)}d`
                  : '🆕 Thẻ mới'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSpeakerClick}
              title="Nghe lại phát âm"
              style={{
                ...styles.speakerBtn,
                ...(isPlaying ? styles.speakerBtnActive : {}),
              }}
            >
              {isPlaying ? '⏸' : '🔊'}
            </button>
          </div>

          {/* Center: Furigana + Vietnamese Meaning */}
          <div style={styles.centerContent}>
            <div style={styles.furiganaWrapper}>
              <FuriganaText kanji={item.kanji} kana={item.hiragana} />
            </div>

            <div style={styles.meaningText}>
              {item.meaning}
            </div>
          </div>

          {/* Bottom Action: 4 Nút Đánh Giá FSRS-4.5 (Quên / Khó / Nhớ / Dễ) */}
          <div style={styles.actionRow}>
            <button
              type="button"
              style={{ ...styles.ratingBtn, ...styles.btnAgain }}
              onClick={(e) => handleReview(e, preview.again.quality)}
              title="Quên hoàn toàn - Ôn lại vào ngày mai"
            >
              <span style={styles.ratingTitle}>Quên</span>
              <span style={styles.ratingInterval}>{preview.again.label}</span>
            </button>

            <button
              type="button"
              style={{ ...styles.ratingBtn, ...styles.btnHard }}
              onClick={(e) => handleReview(e, preview.hard.quality)}
              title="Nhớ nhưng hơi khó - Tăng chậm độ ổn định"
            >
              <span style={styles.ratingTitle}>Khó</span>
              <span style={styles.ratingInterval}>{preview.hard.label}</span>
            </button>

            <button
              type="button"
              style={{ ...styles.ratingBtn, ...styles.btnGood }}
              onClick={(e) => handleReview(e, preview.good.quality)}
              title="Đã nhớ tốt - Chu kỳ tối ưu 90% FSRS"
            >
              <span style={styles.ratingTitle}>Nhớ</span>
              <span style={styles.ratingInterval}>{preview.good.label}</span>
            </button>

            <button
              type="button"
              style={{ ...styles.ratingBtn, ...styles.btnEasy }}
              onClick={(e) => handleReview(e, preview.easy.quality)}
              title="Phản xạ cực nhanh - Đẩy xa lịch ôn tập"
            >
              <span style={styles.ratingTitle}>Dễ</span>
              <span style={styles.ratingInterval}>{preview.easy.label}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  scene: {
    width: '100%',
    maxWidth: '460px',
    height: '336px',
    margin: '0 auto',
    perspective: '1000px',
  },
  cardInner: {
    width: '100%',
    height: '100%',
    position: 'relative',
    transformStyle: 'preserve-3d',
    transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    userSelect: 'none',
  },
  cardFaceFront: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    padding: '24px 24px 18px',
    boxShadow: '0 12px 32px rgba(233, 30, 140, 0.12), 0 2px 8px rgba(0, 0, 0, 0.04)',
    border: '2px solid #fce7f3',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  cardFaceBack: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    transform: 'rotateY(180deg)',
    backgroundColor: '#fffbfc',
    borderRadius: '24px',
    padding: '24px 24px 18px',
    boxShadow: '0 12px 32px rgba(233, 30, 140, 0.16), 0 2px 8px rgba(0, 0, 0, 0.04)',
    border: '2px solid #f8bbd0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
  },
  headerLeftGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexWrap: 'wrap',
    minWidth: 0,
    flex: 1,
  },
  counterBadge: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#a0aec0',
    backgroundColor: '#f7fafc',
    padding: '4px 12px',
    borderRadius: '12px',
  },
  memoryBadge: {
    fontSize: '0.74rem',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '12px',
    whiteSpace: 'nowrap',
  },
  memoryBadgeActive: {
    color: '#0f766e',
    backgroundColor: '#f0fdfa',
    border: '1px solid #99f6e4',
  },
  memoryBadgeNew: {
    color: '#64748b',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
  },
  categoryBadge: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#e91e8c',
    backgroundColor: '#fff0f6',
    padding: '4px 12px',
    borderRadius: '12px',
    maxWidth: '175px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  speakerBtn: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '1.5px solid #fce7f3',
    backgroundColor: '#ffffff',
    fontSize: '1.15rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  },
  speakerBtnActive: {
    backgroundColor: '#e91e8c',
    color: '#ffffff',
    borderColor: '#e91e8c',
    boxShadow: '0 0 14px rgba(233, 30, 140, 0.5)',
  },
  centerContent: {
    textAlign: 'center',
    margin: 'auto 0',
  },
  kanjiText: {
    fontSize: '3.4rem',
    fontWeight: '800',
    color: '#2d3748',
    letterSpacing: '2px',
  },
  subHiragana: {
    fontSize: '1.2rem',
    color: '#718096',
    marginTop: '6px',
    fontWeight: '500',
  },
  furiganaWrapper: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: '8px',
  },
  meaningText: {
    fontSize: '1.35rem',
    fontWeight: '700',
    color: '#e91e8c',
    marginTop: '6px',
    lineHeight: '1.4',
  },
  cardFooterHint: {
    textAlign: 'center',
    fontSize: '0.85rem',
    color: '#a0aec0',
    fontWeight: '500',
  },
  actionRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
    marginTop: '8px',
  },
  ratingBtn: {
    padding: '8px 6px',
    borderRadius: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2px',
    textAlign: 'center',
  },
  ratingTitle: {
    fontSize: '0.86rem',
    fontWeight: '800',
    lineHeight: 1.2,
  },
  ratingInterval: {
    fontSize: '0.72rem',
    fontWeight: '600',
    opacity: 0.9,
    lineHeight: 1.2,
  },
  btnAgain: {
    backgroundColor: '#fff5f5',
    color: '#c53030',
    border: '1.5px solid #feb2b2',
  },
  btnHard: {
    backgroundColor: '#fffbeb',
    color: '#b45309',
    border: '1.5px solid #fde68a',
  },
  btnGood: {
    backgroundColor: '#f0fff4',
    color: '#2f855a',
    border: '1.5px solid #9ae6b4',
  },
  btnEasy: {
    backgroundColor: '#eff6ff',
    color: '#1d4ed8',
    border: '1.5px solid #bfdbfe',
  },
};
