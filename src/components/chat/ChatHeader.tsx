'use client';

import React from 'react';
import { ChevronDown, Share, UserPlus, MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';

interface ChatHeaderProps {
  title: string;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ title }) => {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border-color bg-chat-bg flex-wrap gap-2">
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-medium text-text-primary flex items-center gap-2">
          {title}
          <ChevronDown size={16} className="text-text-secondary" />
        </h1>
      </div>
      
      <div className="flex items-center gap-2 flex-wrap">
        <Button variant="ghost" size="sm" className="gap-2 hidden sm:flex">
          <Share size={16} />
          Share
        </Button>
        <Button variant="ghost" size="sm" className="gap-2 hidden sm:flex">
          <UserPlus size={16} />
          Add people
        </Button>
        <Button variant="ghost" size="sm">
          <MoreHorizontal size={16} />
        </Button>
      </div>
    </div>
  );
};