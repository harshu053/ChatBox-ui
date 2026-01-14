'use client';

import React from 'react';
import { MessageSquare, Plus, Search, Settings, User, MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';
import { Chat } from '@/types';

interface SidebarProps {
  chats: Chat[];
  activeChat: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  chats,
  activeChat,
  onChatSelect,
  onNewChat,
}) => {
  const sampleChats = [
    'useMemo useCallback Explanation',
    'Frontend System Design Steps',
    'Referral Request Template',
    'Polish interview request',
    'Prototype in JavaScript',
    'Code review improvements',
    'Dependency polyfill explanation',
  ];

  return (
    <div className="w-64 md:w-64 sm:w-full bg-sidebar-bg h-full flex flex-col border-r border-border-color">
      {/* Header */}
      <div className="p-3">
        <Button
          onClick={onNewChat}
          variant="ghost"
          className="w-full justify-start gap-3 p-3 border border-border-color hover:bg-hover-bg"
        >
          <Plus size={16} />
          New chat
        </Button>
      </div>

      {/* Search */}
      <div className="px-3 pb-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search chats"
            className="w-full pl-10 pr-4 py-2 bg-hover-bg border border-border-color rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Navigation Items */}
      <div className="px-3 pb-3 space-y-1">
        <div className="flex items-center gap-3 p-2 text-text-secondary hover:bg-hover-bg rounded-md cursor-pointer">
          <MessageSquare size={16} />
          <span className="text-sm">Images</span>
        </div>
        <div className="flex items-center gap-3 p-2 text-text-secondary hover:bg-hover-bg rounded-md cursor-pointer">
          <MessageSquare size={16} />
          <span className="text-sm">Apps</span>
        </div>
        <div className="flex items-center gap-3 p-2 text-text-secondary hover:bg-hover-bg rounded-md cursor-pointer">
          <MessageSquare size={16} />
          <span className="text-sm">Projects</span>
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-3">
          <div className="text-xs text-text-secondary mb-2 font-medium">Your chats</div>
          <div className="space-y-1">
            {sampleChats.map((chat, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-2 rounded-md cursor-pointer group ${
                  activeChat === chat ? 'bg-hover-bg' : 'hover:bg-hover-bg'
                }`}
                onClick={() => onChatSelect(chat)}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <MessageSquare size={16} className="text-text-secondary flex-shrink-0" />
                  <span className="text-sm text-text-primary truncate">{chat}</span>
                </div>
                <MoreHorizontal size={14} className="text-text-secondary opacity-0 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-border-color">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              HP
            </div>
            <div>
              <div className="text-sm text-text-primary">Harish Parihar</div>
              <div className="text-xs text-text-secondary">Free</div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-blue-400">
            Upgrade
          </Button>
        </div>
      </div>
    </div>
  );
};