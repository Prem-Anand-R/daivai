import React, { useState, useRef, useEffect } from 'react';
import { useChatContext } from '../../context/ChatContext';
import type { Chat } from '../../types';
import ConfirmPopup from '../ui/ConfirmPopup';
import styles from './ChatListItem.module.css';

interface Props {
  chat: Chat;
}

function ChatListItem({ chat }: Props) {
  const { activeChatId, selectChat, deleteChat, renameChat } = useChatContext();
  const isActive = activeChatId === chat.id;

  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(chat.title);
  const [showMenu, setShowMenu] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    if (!showMenu) return;

    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showMenu]);

  function saveRename() {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== chat.title) {
      renameChat(chat.id, trimmed);
    }
    setIsEditing(false);
  }

  function handleRenameKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      saveRename();
    }
    if (e.key === 'Escape') {
      setEditValue(chat.title);
      setIsEditing(false);
    }
  }

  function startRename() {
    setIsEditing(true);
    setShowMenu(false);
  }

  function openDeleteConfirm() {
    setShowConfirm(true);
    setShowMenu(false);
  }

  return (
    <>
      <div
        id={`chat-item-${chat.id}`}
        className={`${styles.item} ${isActive ? styles.active : ''}`}
        onClick={() => !isEditing && selectChat(chat.id)}
      >
        <svg className={styles.chatIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {isEditing ? (
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={saveRename}
            onKeyDown={handleRenameKeyDown}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className={styles.title}>{chat.title}</span>
        )}

        <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
          <div className={styles.menuWrapper} ref={menuRef}>
            <button
              id={`chat-menu-${chat.id}`}
              className={styles.menuBtn}
              aria-label="Chat options"
              onClick={() => setShowMenu((prev) => !prev)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </button>

            {showMenu && (
              <div className={styles.menu}>
                <button className={styles.menuItem} onClick={startRename}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" strokeLinecap="round" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" />
                  </svg>
                  Rename
                </button>

                <button className={`${styles.menuItem} ${styles.danger}`} onClick={openDeleteConfirm}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" strokeLinecap="round" />
                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" strokeLinecap="round" />
                    <path d="M10 11v6M14 11v6" strokeLinecap="round" />
                  </svg>
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmPopup
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => deleteChat(chat.id)}
        title="Delete Chat?"
        message={
          <>
            Are you sure you want to delete <span style={{ color: 'var(--primary)', fontWeight: 600 }}>"{chat.title}"</span>? This action cannot be undone.
          </>
        }
        confirmLabel="Delete"
      />
    </>
  );
}

export default ChatListItem;
