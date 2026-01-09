import React from 'react';
import { User } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  if (message.type === 'user') {
    return (
      <div className="flex items-start gap-3 justify-end">
        <div className="bg-indigo-600 px-4 py-3 rounded-2xl rounded-tr-sm max-w-2xl">
          {message.content}
        </div>
        <div className="size-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center flex-shrink-0">
          <User className="size-5" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="size-10 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
        </svg>
      </div>
      <div className="bg-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm max-w-2xl">
        {message.content}
      </div>
    </div>
  );
}
