import React, { useState } from 'react';
import { useChatContext } from '../../context/ChatContext';
import type { Message } from '../../types';
import { AI_MODELS } from '../../constants/models';
import ConfirmPopup from '../ui/ConfirmPopup';
import EditMessageModal from './EditMessageModal';
import styles from './MessageBubble.module.css';

interface Props {
  message: Message;
  chatId: string;
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function MessageBubble({ message, chatId }: Props) {
  const { editMessage, deleteMessage, selectedModelId } = useChatContext();

  const isUser = message.role === 'user';
  const [showEditModal, setShowEditModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const currentModel = AI_MODELS.find((m) => m.id === selectedModelId);
  const senderName = isUser ? 'You' : (currentModel?.name ?? 'DaivAI');

  const handleSaveEdit = (newContent: string) => {
    editMessage(chatId, message.id, newContent);
  };

  return (
    <>
      <div
        id={`msg-${message.id}`}
        className={`${styles.row} ${isUser ? styles.userRow : styles.aiRow}`}
      >
        <div className={`${styles.avatar} ${isUser ? styles.userAvatar : styles.aiAvatar}`}>
          {isUser ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" strokeLinecap="round" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          ) : (
            <img src={currentModel?.icon} alt="" width="16" height="16" />
          )}
        </div>

        <div className={styles.content}>
          <div className={styles.meta}>
            <span className={styles.sender}>{senderName}</span>
            <span className={styles.time}>{formatTime(message.timestamp)}</span>
          </div>

          <p className={styles.text}>{message.content}</p>
        </div>

        {isUser && (
          <div className={styles.msgActions}>
            <button
              className={styles.actionBtn}
              aria-label="Edit message"
              title="Edit"
              onClick={() => setShowEditModal(true)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" strokeLinecap="round" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" />
              </svg>
            </button>

            <button
              className={`${styles.actionBtn} ${styles.deleteBtn}`}
              aria-label="Delete message"
              title="Delete"
              onClick={() => setShowConfirm(true)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" strokeLinecap="round" />
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" strokeLinecap="round" />
                <path d="M10 11v6M14 11v6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <EditMessageModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleSaveEdit}
        initialContent={message.content}
      />

      <ConfirmPopup
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => deleteMessage(chatId, message.id)}
        message="Are you sure you want to delete this message? This action cannot be undone."
      />
    </>
  );
}

export default MessageBubble;
