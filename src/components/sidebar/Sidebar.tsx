import React from 'react';
import { useChatContext } from '../../context/ChatContext';
import ChatList from './ChatList';
import UserProfile from './UserProfile';
import styles from './Sidebar.module.css';
import logo from '../../assets/Vector.png';

const Sidebar: React.FC = () => {
  const { sidebarOpen, toggleSidebar, createNewChat } = useChatContext();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className={styles.overlay} onClick={toggleSidebar} />
      )}

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : styles.closed}`} id="sidebar">
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.brand}>
            <div className={styles.logoIcon}>
              <img src={logo} alt="DaivAI Logo" width="18" height="18" />
            </div>
            <span className={styles.brandText}>
              Daiv<strong>AI</strong>
            </span>
          </div>
          <button
            className={styles.closeBtn}
            onClick={toggleSidebar}
            aria-label="Close sidebar"
            id="sidebar-close-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* New Chat button */}
        <div className={styles.newChatWrapper}>
          <button
            className={styles.newChatBtn}
            onClick={createNewChat}
            id="new-chat-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            New Chat
          </button>
        </div>

        {/* Chat list */}
        <div className={styles.chatListWrapper}>
          <ChatList />
        </div>

        {/* User profile */}
        <div className={styles.footer}>
          <UserProfile name="User" email="user@daivai.com" />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
