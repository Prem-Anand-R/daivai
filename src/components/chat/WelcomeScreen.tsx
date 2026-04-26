import React from 'react';
import { useChatContext } from '../../context/ChatContext';
import { SUGGESTION_PROMPTS } from '../../constants/models';
import styles from './WelcomeScreen.module.css';
import logo from '../../assets/Vector.png';

const WelcomeScreen: React.FC = () => {
  const { sendMessage } = useChatContext();

  return (
    <div className={styles.container} id="welcome-screen">
      <div className={styles.logoWrapper}>
        <div className={styles.logo}>
          <img src={logo} alt="DaivAI Logo" width="32" height="32" />
        </div>
      </div>

      <h1 className={styles.brand}>
        Daiv<span className={styles.brandAccent}>AI</span>
      </h1>
      <p className={styles.tagline}>Ask me anything. I'm here to help.</p>

      <div className={styles.suggestions}>
        {SUGGESTION_PROMPTS.map((p) => (
          <button
            key={p.title}
            className={styles.chip}
            onClick={() => sendMessage(p.title)}
            id={`suggestion-${p.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <span className={styles.chipTitle}>{p.title}</span>
            <span className={styles.chipSub}>{p.subtitle}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WelcomeScreen;
