import React from 'react';
import { useChatContext } from '../../context/ChatContext';
import ModelSelector from './ModelSelector';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const { toggleSidebar, sidebarOpen } = useChatContext();

  return (
    <header className={styles.header} id="main-header">
      <button
        className={styles.hamburger}
        onClick={toggleSidebar}
        aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        id="hamburger-btn"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
        </svg>
      </button>

      <ModelSelector />

      <div className={styles.spacer} />
    </header>
  );
};

export default Header;
