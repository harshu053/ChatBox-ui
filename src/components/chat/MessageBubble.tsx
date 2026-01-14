'use client';

import React from 'react';
import { Message } from '@/types';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-3xl ${isUser ? 'ml-12' : 'mr-12'}`}>
        <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Avatar */}
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
            isUser 
              ? 'bg-orange-500 text-white' 
              : 'bg-green-600 text-white'
          }`}>
            {isUser ? 'HP' : 'AI'}
          </div>
          
          {/* Message Content */}
          <div className="flex-1">
            <div className={`p-4 rounded-lg ${
              isUser 
                ? 'bg-blue-600 text-white' 
                : 'bg-message-bg text-text-primary'
            }`}>
              <div className="whitespace-pre-wrap">{message.content}</div>
            </div>
            <div className="text-xs text-text-secondary mt-1">
              {message.timestamp.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};