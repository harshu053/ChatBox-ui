export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SidebarItem {
  id: string;
  title: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  isActive?: boolean;
}