import React, { useEffect, useRef } from 'react';
import { useChatContext } from '../../context/ChatContext';
import MessageBubble from './MessageBubble';
import styles from './MessageList.module.css';

const TypingIndicator: React.FC = () => (
  <div className={styles.typingRow}>
    <div className={styles.typingAvatar}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white" />
      </svg>
    </div>
    <div className={styles.typingBubble}>
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
    </div>
  </div>
);

const MessageList: React.FC = () => {
  const { activeChat, isTyping } = useChatContext();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages.length, isTyping]);

  if (!activeChat) return null;

  return (
    <div className={styles.list} id="message-list">
      {activeChat.messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} chatId={activeChat.id} />
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;
