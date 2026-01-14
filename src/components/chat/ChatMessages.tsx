'use client';

import React, { useEffect, useRef } from 'react';
import { Message } from '@/types';
import { MessageBubble } from './MessageBubble';

interface ChatMessagesProps {
  messages: Message[];
}

export const ChatMessages: React.FC<ChatMessagesProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="h-full flex items-center justify-center overflow-y-auto p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">👋</div>
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Hello! How can I help you today?
          </h2>
          <p className="text-lg text-text-secondary mb-6">
            What's on your agenda today? I'm here to assist you with anything you need.
          </p>
          <div className="grid grid-cols-1 gap-3 text-left">
            <div className="bg-message-bg p-4 rounded-lg hover:bg-hover-bg cursor-pointer transition-colors">
              <div className="text-text-primary font-medium mb-1">💡 Get creative ideas</div>
              <div className="text-text-secondary text-sm">Brainstorm solutions for your projects</div>
            </div>
            <div className="bg-message-bg p-4 rounded-lg hover:bg-hover-bg cursor-pointer transition-colors">
              <div className="text-text-primary font-medium mb-1">📝 Help with writing</div>
              <div className="text-text-secondary text-sm">Draft emails, documents, or content</div>
            </div>
            <div className="bg-message-bg p-4 rounded-lg hover:bg-hover-bg cursor-pointer transition-colors">
              <div className="text-text-primary font-medium mb-1">🤔 Answer questions</div>
              <div className="text-text-secondary text-sm">Get explanations on any topic</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};