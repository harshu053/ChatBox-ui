'use client';

import React, { useState } from 'react';
import { Plus, Mic, ArrowUp } from 'lucide-react';
import { Button } from '../ui/Button';
import { TextArea } from '../ui/TextArea';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 border-t border-border-color bg-chat-bg">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-end gap-3 bg-input-bg rounded-2xl border border-border-color">
          {/* Attachment Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 p-2"
          >
            <Plus size={16} />
          </Button>

          {/* Text Input */}
          <div className="flex-1 pl-12 pr-16">
            <TextArea
              value={message}
              onChange={setMessage}
              placeholder="Ask anything"
              onKeyDown={handleKeyDown}
              disabled={disabled}
              rows={1}
              className="min-h-[52px] max-h-32 py-3"
            />
          </div>

          {/* Voice and Send Buttons */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Mic size={16} />
            </Button>
            <Button
              onClick={handleSend}
              disabled={!message.trim() || disabled}
              size="sm"
              className="p-2 bg-white text-black hover:bg-gray-200 disabled:bg-gray-600 disabled:text-gray-400"
            >
              <ArrowUp size={16} />
            </Button>
          </div>
        </div>

        {/* Footer Text */}
        <div className="text-center text-xs text-text-secondary mt-3">
          ChatGPT can make mistakes. Check important info.{' '}
          <a href="#" className="underline hover:text-text-primary">
            Cookie Preferences
          </a>
        </div>
      </div>
    </div>
  );
};