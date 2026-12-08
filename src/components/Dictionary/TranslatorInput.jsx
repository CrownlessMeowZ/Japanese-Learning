import React from 'react';

/**
 * TranslatorInput - Khung textarea nhập liệu, nút Xóa, nút Micro (STT) & gợi ý trường âm
 * Hỗ trợ nhận diện Romaji thông minh, phát âm gốc và gõ phím tắt Enter
 */
export const TranslatorInput = ({
  sourceText,
  onSourceTextChange,
  sourceLang,
  sourcePhonetic,
  isRomajiMisplaced,
  isListening,
  onSwitchToJaVi,
  onTranslate,
  onClear,
  onSpeak,
  onToggleListening,
  maxLength = 1000,
  children,
}) => {
  return (
    <div style={styles.boxWrapper}>
      {/* Box Header giữ chiều cao đồng bộ với khung kết quả */}
      <div style={styles.boxHeader}>
        <span style={styles.boxCaption}>Văn bản gốc</span>
        {sourceText && (
          <button
            type="button"
            style={styles.clearBtn}
            onClick={onClear}
            title="Xóa nội dung"
          >
            ✕ Xóa
          </button>
        )}
      </div>

      {/* Gợi ý thông minh khi gõ Romaji trong khi đang ở chế độ VI */}
      {isRomajiMisplaced && (
        <div style={styles.romajiNotice}>
          <span>
            💡 Phát hiện Romaji tiếng Nhật (<strong>{sourceText}</strong>).
          </span>
          <button
            type="button"
            style={styles.romajiNoticeBtn}
            onClick={onSwitchToJaVi}
          >
            Chuyển sang JA ➔ VI
          </button>
        </div>
      )}

      {/* Textarea nhập liệu chính */}
      <textarea
        style={styles.textarea}
        placeholder={
          sourceLang === 'ja'
            ? 'Nhập tiếng Nhật: Kanji, Hiragana, Katakana hoặc Romaji (trường âm dùng "-", vd: "ko-hi-", "te-buru", "watashi")...'
            : 'Nhập tiếng Việt hoặc từ khóa cần dịch...'
        }
        value={sourceText}
        maxLength={maxLength}
        onChange={(e) => onSourceTextChange(e.target.value.slice(0, maxLength))}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onTranslate();
          }
        }}
        rows={6}
      />

      {/* Hiển thị Cách Đọc (Romaji / Hiragana) của ô nguồn */}
      {sourcePhonetic && (
        <div className="phonetic-text" style={styles.phoneticText}>
          <span style={styles.phoneticLabel}>Cách đọc: </span>
          {sourcePhonetic}
        </div>
      )}

      {sourceLang === 'ja' && (
        <div style={styles.katakanaTip}>
          Mẹo: Trường âm Katakana (ー) hãy gõ dấu <code>-</code> (vd: <code>ko-hi-</code> ➔ コーヒー, <code>te-buru</code> ➔ テーブル).
        </div>
      )}

      {/* Chèn banner gợi ý sửa lỗi chính tả nếu có */}
      {children}

      {/* Box Footer: Nút Nghe, Nút Micro (STT) và Đếm ký tự */}
      <div style={styles.boxFooter}>
        <div style={styles.footerActionsGroup}>
          <button
            type="button"
            style={styles.iconActionBtn}
            onClick={() => onSpeak(sourceText, sourceLang)}
            disabled={!sourceText.trim()}
            title="Phát âm văn bản gốc (TTS)"
          >
            🔊 Nghe phát âm
          </button>

          {onToggleListening && (
            <button
              type="button"
              style={{
                ...styles.iconActionBtn,
                ...(isListening ? styles.listeningBtnActive : {}),
              }}
              onClick={onToggleListening}
              title="Nhập bằng giọng nói (Micro Web Speech API)"
            >
              {isListening ? '🔴 Đang lắng nghe...' : '🎙️ Giọng nói'}
            </button>
          )}
        </div>

        <span style={styles.charCount}>{sourceText.length}/{maxLength} ký tự</span>
      </div>
    </div>
  );
};

const styles = {
  boxWrapper: {
    border: '1.5px solid #edf2f7',
    borderRadius: '20px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  },
  boxHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: '26px',
    marginBottom: '8px',
    gap: '8px',
  },
  boxCaption: {
    fontSize: '0.78rem',
    fontWeight: '600',
    color: '#64748b',
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontWeight: '700',
  },
  katakanaTip: {
    fontSize: '0.78rem',
    color: '#64748b',
    paddingTop: '6px',
    paddingBottom: '8px',
    lineHeight: '1.45',
  },
  romajiNotice: {
    backgroundColor: '#eff6ff',
    border: '1px solid #bfdbfe',
    color: '#1d4ed8',
    padding: '8px 12px',
    borderRadius: '12px',
    fontSize: '0.82rem',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
  },
  romajiNoticeBtn: {
    backgroundColor: '#1d4ed8',
    color: '#ffffff',
    border: 'none',
    padding: '4px 10px',
    borderRadius: '8px',
    fontSize: '0.78rem',
    fontWeight: '700',
    cursor: 'pointer',
  },
  textarea: {
    width: '100%',
    border: 'none',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit',
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#2d3748',
    minHeight: '150px',
    boxSizing: 'border-box',
    backgroundColor: 'transparent',
  },
  phoneticText: {
    fontStyle: 'italic',
    color: '#718096',
    fontSize: '0.94rem',
    padding: '8px 0 10px',
    lineHeight: '1.5',
    borderTop: '1px dashed #f0e2e7',
    marginTop: '6px',
    wordBreak: 'break-word',
  },
  phoneticLabel: {
    fontWeight: '600',
    color: '#a0aec0',
    fontStyle: 'normal',
    fontSize: '0.82rem',
  },
  boxFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #edf2f7',
    marginTop: 'auto',
    flexWrap: 'wrap',
    gap: '8px',
  },
  footerActionsGroup: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  iconActionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '0.82rem',
    fontWeight: '700',
    color: '#4a5568',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  listeningBtnActive: {
    backgroundColor: '#fff1f2',
    borderColor: '#f43f5e',
    color: '#e11d48',
    animation: 'pulse 1.5s infinite',
  },
  charCount: {
    fontSize: '0.78rem',
    color: '#a0aec0',
  },
};
