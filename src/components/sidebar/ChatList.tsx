// import React from 'react';
import { useChatContext } from '../../context/ChatContext';
import ChatListItem from './ChatListItem';
import type { Chat } from '../../types';
import styles from './ChatList.module.css';

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

type Group = { label: string; items: Chat[] };

function groupByDate(chats: Chat[]): Group[] {
  const today = startOfDay(new Date());
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(today.getDate() - 7);

  const groups: Group[] = [
    { label: 'Today', items: [] },
    { label: 'Yesterday', items: [] },
    { label: 'Last 7 days', items: [] },
    { label: 'Older', items: [] },
  ];

  for (const chat of chats) {
    const chatDay = startOfDay(new Date(chat.updatedAt));

    if (chatDay >= today) {
      groups[0].items.push(chat);
    } else if (chatDay >= yesterday) {
      groups[1].items.push(chat);
    } else if (chatDay >= weekAgo) {
      groups[2].items.push(chat);
    } else {
      groups[3].items.push(chat);
    }
  }

  return groups.filter((g) => g.items.length > 0);
}

function ChatList() {
  const { chats } = useChatContext();

  if (chats.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No conversations yet</p>
        <span>Start a new chat to get going</span>
      </div>
    );
  }

  const groups = groupByDate(chats);

  return (
    <div className={styles.list}>
      {groups.map((group) => (
        <div key={group.label} className={styles.group}>
          <p className={styles.groupLabel}>{group.label}</p>
          {group.items.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default ChatList;
