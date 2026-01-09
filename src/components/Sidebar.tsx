import React, { useState } from 'react';
import { MessageSquare, Plus, Search, LogOut, ChevronDown, Trash2, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface User {
  name: string;
  email: string;
  avatar: string;
}

interface Chat {
  id: string;
  title: string;
  messages: any[];
  timestamp: Date;
}

interface SidebarProps {
  user: User;
  chats: Chat[];
  currentChatId: string | null;
  onSelectChat: (chatId: string) => void;
  onNewChat: () => void;
  onDeleteChat: (chatId: string) => void;
  onSearchChats: (query: string) => void;
  onSignOut: () => void;
}

export function Sidebar({ 
  user, 
  chats, 
  currentChatId, 
  onSelectChat, 
  onNewChat, 
  onDeleteChat, 
  onSearchChats,
  onSignOut 
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [hoveredChatId, setHoveredChatId] = useState<string | null>(null);

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  const filteredChats = chats.filter(chat => 
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-80 border-r border-white/10 bg-gray-900 flex flex-col">
      {/* User Profile */}
      <div className="p-4 border-b border-white/10">
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl transition-colors"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="size-10 rounded-full"
            />
            <div className="flex-1 text-left">
              <div className="text-sm">{user.name}</div>
              <div className="text-xs text-gray-400 truncate">{user.email}</div>
            </div>
            <ChevronDown className={`size-4 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-white/10 rounded-xl shadow-xl overflow-hidden z-10"
              >
                <button
                  onClick={onSignOut}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                >
                  <LogOut className="size-4 text-red-400" />
                  <span className="text-sm">Sign Out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors"
        >
          <Plus className="size-5" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              onSearchChats(e.target.value);
            }}
            placeholder="Search chats..."
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="text-xs text-gray-500 mb-2">Chat History</div>
        <div className="space-y-1">
          {filteredChats.length === 0 ? (
            <div className="text-sm text-gray-500 text-center py-8">
              No chats yet
            </div>
          ) : (
            filteredChats.map((chat) => (
              <div
                key={chat.id}
                className="relative"
                onMouseEnter={() => setHoveredChatId(chat.id)}
                onMouseLeave={() => setHoveredChatId(null)}
              >
                <button
                  onClick={() => onSelectChat(chat.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl transition-colors text-left ${
                    currentChatId === chat.id
                      ? 'bg-indigo-600/20 border border-indigo-500/30'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <MessageSquare className="size-4 mt-0.5 flex-shrink-0 text-gray-400" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate pr-6">{chat.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {formatTimestamp(chat.timestamp)}
                    </div>
                  </div>
                </button>

                {hoveredChatId === chat.id && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="size-4 text-red-400" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
