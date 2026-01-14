'use client';

import React, { useState } from 'react';
import { Message, Chat } from '@/types';
import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';

interface ChatInterfaceProps {
  activeChat: Chat | null;
  onSendMessage: (message: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  activeChat,
  onSendMessage,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (message: string) => {
    setIsLoading(true);
    onSendMessage(message);
    
    // Simulate AI response delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <ChatHeader title={activeChat?.title || 'ChatGPT'} />
      <div className="flex-1 overflow-hidden">
        <ChatMessages messages={activeChat?.messages || []} />
      </div>
      <div className="flex-shrink-0">
        <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
      </div>
    </div>
  );
};