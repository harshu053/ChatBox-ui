'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { Chat, Message } from '@/types';

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChat, setActiveChat] = useState<string | null>(null);

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setChats(prev => [newChat, ...prev]);
    setActiveChat(newChat.id);
  };

  const handleChatSelect = (chatId: string) => {
    setActiveChat(chatId);
  };

  const handleSendMessage = (content: string) => {
    if (!activeChat) {
      handleNewChat();
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    };

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: `I understand you're asking about: "${content}". This is a demo response. In a real application, this would be connected to an AI service like OpenAI's GPT API.`,
      role: 'assistant',
      timestamp: new Date(),
    };

    setChats(prev => prev.map(chat => {
      if (chat.id === activeChat) {
        const updatedMessages = [...chat.messages, userMessage, assistantMessage];
        return {
          ...chat,
          messages: updatedMessages,
          title: chat.messages.length === 0 ? content.slice(0, 30) + '...' : chat.title,
          updatedAt: new Date(),
        };
      }
      return chat;
    }));
  };

  const currentChat = chats.find(chat => chat.id === activeChat) || null;

  return (
    <div className="flex h-screen bg-chat-bg">
      <Sidebar
        chats={chats}
        activeChat={activeChat}
        onChatSelect={handleChatSelect}
        onNewChat={handleNewChat}
      />
      <ChatInterface
        activeChat={currentChat}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}