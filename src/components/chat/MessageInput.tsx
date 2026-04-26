import React, { useState, useRef } from 'react';
import { useChatContext } from '../../context/ChatContext';
import { AI_MODELS } from '../../constants/models';
import styles from './MessageInput.module.css';

const MAX_CHARS = 4000;

function MessageInput() {
  const { sendMessage, isTyping, selectedModelId } = useChatContext();
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentModel = AI_MODELS.find((m) => m.id === selectedModelId);

  // Grow the textarea to fit its content, up to 160 px, then scroll.
  function resizeTextarea() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    if (e.target.value.length > MAX_CHARS) return;
    setValue(e.target.value);
    resizeTextarea();
  }

  function handleSubmit() {
    const trimmed = value.trim();
    if (!trimmed || isTyping) return;

    sendMessage(trimmed);
    setValue('');

    // Reset height and return focus after sending.
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.focus();
    }
  }

  // Send on Enter; allow Shift+Enter for newlines.
  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  const charCount = value.length;
  const canSend   = charCount > 0 && !isTyping;
  const nearLimit = charCount / MAX_CHARS > 0.9;

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.inputContainer} ${charCount > 0 ? styles.active : ''}`}>

        {/* Attach file button (UI only — not wired to a file picker yet) */}
        <button className={styles.iconBtn} aria-label="Attach file" title="Attach file" id="attach-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <textarea
          ref={textareaRef}
          id="message-input"
          className={styles.textarea}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={`Message ${currentModel?.name ?? 'DaivAI'}...`}
          rows={1}
          aria-label="Message input"
          disabled={isTyping}
        />

        {/* Voice input button (UI only — not wired to Web Speech API yet) */}
        <button className={styles.iconBtn} aria-label="Voice input" title="Voice input" id="voice-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" strokeLinecap="round" />
            <path d="M19 10v2a7 7 0 01-14 0v-2" strokeLinecap="round" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </button>

        {/* Send button — becomes green when there is text to send */}
        <button
          id="send-btn"
          className={`${styles.sendBtn} ${canSend ? styles.sendActive : ''}`}
          onClick={handleSubmit}
          disabled={!canSend}
          aria-label="Send message"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M22 2L11 13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 2L15 22l-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.footer}>
        <span className={styles.hint}>Press Enter to send, Shift+Enter for new line</span>
        <span className={`${styles.counter} ${nearLimit ? styles.counterWarn : ''}`}>
          {charCount} / {MAX_CHARS}
        </span>
      </div>

      <p className={styles.disclaimer}>
        AI can make mistakes. Consider checking important information.
      </p>
    </div>
  );
}

export default MessageInput;
