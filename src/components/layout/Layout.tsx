import React from 'react';
import Sidebar from '../sidebar/Sidebar';
import Header from '../header/Header';
import WelcomeScreen from '../chat/WelcomeScreen';
import MessageList from '../chat/MessageList';
import MessageInput from '../chat/MessageInput';
import { useChatContext } from '../../context/ChatContext';
import styles from './Layout.module.css';

const Layout: React.FC = () => {
  const { activeChat } = useChatContext();

  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.main}>
        <Header />

        <div className={styles.chatArea}>
          {activeChat ? <MessageList /> : <WelcomeScreen />}
          <MessageInput />
        </div>
      </div>
    </div>
  );
};

export default Layout;
