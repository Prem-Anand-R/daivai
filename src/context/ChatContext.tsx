import React, { createContext, useContext, useState, useRef } from 'react';
import type { Chat, Message } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_MODEL_ID, MOCK_RESPONSES } from '../constants/models';

interface ChatContextValue {
  chats: Chat[];
  activeChatId: string | null;
  selectedModelId: string;
  sidebarOpen: boolean;
  isTyping: boolean;
  activeChat: Chat | null;

  setSelectedModelId: (id: string) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  createNewChat: () => void;
  selectChat: (id: string) => void;
  deleteChat: (id: string) => void;
  renameChat: (id: string, title: string) => void;
  sendMessage: (content: string) => void;
  editMessage: (chatId: string, messageId: string, content: string) => void;
  deleteMessage: (chatId: string, messageId: string) => void;
}

function makeId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function titleFromMessage(content: string): string {
  if (content.length <= 45) return content;
  return content.slice(0, 42) + '...';
}

function randomResponse(): string {
  const index = Math.floor(Math.random() * MOCK_RESPONSES.length);
  return MOCK_RESPONSES[index];
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [chats, setChats] = useLocalStorage('daivai-chats', []);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [selectedModelId, setSelectedModelId] = useState(DEFAULT_MODEL_ID);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null;

  function toggleSidebar() {
    setSidebarOpen((prev) => !prev);
  }

  function createNewChat() {
    setActiveChatId(null);
  }

  function selectChat(id: string) {
    setActiveChatId(id);
  }

  function deleteChat(id: string) {
    setChats((prev) => prev.filter((c) => c.id !== id));
    setActiveChatId((prev) => (prev === id ? null : prev));
  }

  function renameChat(id: string, title: string) {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title } : c))
    );
  }

  function sendMessage(content: string) {
    const userMessage: Message = {
      id: makeId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    let chatId = activeChatId;

    if (chatId === null) {
      chatId = makeId();
      const newChat: Chat = {
        id: chatId,
        title: titleFromMessage(content),
        messages: [userMessage],
        createdAt: new Date(),
        updatedAt: new Date(),
        modelId: selectedModelId,
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(chatId);
    } else {
      setChats((prev) =>
        prev.map((c) => {
          if (c.id !== chatId) return c;
          return {
            ...c,
            messages: [...c.messages, userMessage],
            updatedAt: new Date(),
          };
        })
      );
    }

    setIsTyping(true);
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);

    const targetId = chatId;
    replyTimerRef.current = setTimeout(() => {
      const aiMessage: Message = {
        id: makeId(),
        role: 'assistant',
        content: randomResponse(),
        timestamp: new Date(),
      };
      setChats((prev) =>
        prev.map((c) => {
          if (c.id !== targetId) return c;
          return {
            ...c,
            messages: [...c.messages, aiMessage],
            updatedAt: new Date(),
          };
        })
      );
      setIsTyping(false);
    }, 1500);
  }

  function editMessage(chatId: string, messageId: string, content: string) {
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          messages: c.messages.map((m) =>
            m.id === messageId ? { ...m, content } : m
          ),
        };
      })
    );
  }

  function deleteMessage(chatId: string, messageId: string) {
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          messages: c.messages.filter((m) => m.id !== messageId),
        };
      })
    );
  }

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeChatId,
        selectedModelId,
        sidebarOpen,
        isTyping,
        activeChat,
        setSelectedModelId,
        setSidebarOpen,
        toggleSidebar,
        createNewChat,
        selectChat,
        deleteChat,
        renameChat,
        sendMessage,
        editMessage,
        deleteMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChatContext must be used inside <ChatProvider>');
  }
  return ctx;
}
