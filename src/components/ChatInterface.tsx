import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './Sidebar';
import { ChatMessage } from './ChatMessage';
import { ProductCard } from './ProductCard';
import { Send, Settings, Loader2, SlidersHorizontal } from 'lucide-react';

interface User {
  name: string;
  email: string;
  avatar: string;
}

interface ChatInterfaceProps {
  user: User;
  onSignOut: () => void;
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  products?: Product[];
  timestamp: Date;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  marketplace: string;
  rating: number;
  url: string;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  timestamp: Date;
}

export function ChatInterface({ user, onSignOut }: ChatInterfaceProps) {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentChat = chats.find(c => c.id === currentChatId);

  useEffect(() => {
    const storedChats = localStorage.getItem('chatHistory');
    if (storedChats) {
      const parsed = JSON.parse(storedChats);
      const chatsWithDates = parsed.map((chat: any) => ({
        ...chat,
        timestamp: new Date(chat.timestamp),
        messages: chat.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }))
      }));
      setChats(chatsWithDates);
      if (chatsWithDates.length > 0) {
        setCurrentChatId(chatsWithDates[0].id);
      }
    }
  }, []);

  useEffect(() => {
    if (chats.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(chats));
    }
  }, [chats]);

  useEffect(() => {
    scrollToBottom();
  }, [currentChat?.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const createNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      timestamp: new Date()
    };
    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
  };

  const generateBotResponse = (userMessage: string): { content: string; products?: Product[] } => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Mock product recommendations based on keywords
    let products: Product[] = [];
    
    if (lowerMessage.includes('phone') || lowerMessage.includes('smartphone')) {
      products = [
        {
          id: '1',
          name: 'Google Pixel 7a',
          price: 449,
          image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop',
          marketplace: 'Amazon',
          rating: 4.5,
          url: 'https://amazon.com'
        },
        {
          id: '2',
          name: 'Samsung Galaxy A54 5G',
          price: 449,
          image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
          marketplace: 'Best Buy',
          rating: 4.3,
          url: 'https://bestbuy.com'
        },
        {
          id: '3',
          name: 'OnePlus Nord N30 5G',
          price: 299,
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
          marketplace: 'Amazon',
          rating: 4.2,
          url: 'https://amazon.com'
        }
      ];
    } else if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) {
      products = [
        {
          id: '4',
          name: 'MacBook Air M2',
          price: 1099,
          image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
          marketplace: 'Apple Store',
          rating: 4.8,
          url: 'https://apple.com'
        },
        {
          id: '5',
          name: 'Dell XPS 13',
          price: 999,
          image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop',
          marketplace: 'Dell',
          rating: 4.6,
          url: 'https://dell.com'
        },
        {
          id: '6',
          name: 'Lenovo ThinkPad X1',
          price: 1249,
          image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop',
          marketplace: 'Lenovo',
          rating: 4.5,
          url: 'https://lenovo.com'
        }
      ];
    } else if (lowerMessage.includes('earbuds') || lowerMessage.includes('headphones')) {
      products = [
        {
          id: '7',
          name: 'Apple AirPods Pro 2',
          price: 249,
          image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=400&fit=crop',
          marketplace: 'Apple Store',
          rating: 4.7,
          url: 'https://apple.com'
        },
        {
          id: '8',
          name: 'Sony WF-1000XM5',
          price: 299,
          image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
          marketplace: 'Best Buy',
          rating: 4.6,
          url: 'https://bestbuy.com'
        },
        {
          id: '9',
          name: 'Jabra Elite 85t',
          price: 199,
          image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=400&h=400&fit=crop',
          marketplace: 'Amazon',
          rating: 4.4,
          url: 'https://amazon.com'
        }
      ];
    }

    if (products.length > 0) {
      return {
        content: `I found ${products.length} great options for you! Here are the top matches based on your criteria:`,
        products
      };
    }

    return {
      content: "I'd be happy to help you find products! Try asking me about phones, laptops, earbuds, or other electronics. Be specific about your budget and preferences for the best results!"
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    let chatToUpdate = currentChat;
    
    // If no chat exists, create one
    if (!chatToUpdate) {
      const newChat: Chat = {
        id: Date.now().toString(),
        title: inputValue.slice(0, 50),
        messages: [],
        timestamp: new Date()
      };
      setChats(prev => [newChat, ...prev]);
      setCurrentChatId(newChat.id);
      chatToUpdate = newChat;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    // Add user message
    setChats(prev => prev.map(chat => 
      chat.id === chatToUpdate!.id 
        ? { 
            ...chat, 
            messages: [...chat.messages, userMessage],
            title: chat.messages.length === 0 ? inputValue.slice(0, 50) : chat.title
          }
        : chat
    ));

    setInputValue('');
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const { content, products } = generateBotResponse(userMessage.content);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content,
        products,
        timestamp: new Date()
      };

      setChats(prev => prev.map(chat => 
        chat.id === chatToUpdate!.id 
          ? { ...chat, messages: [...chat.messages, botMessage] }
          : chat
      ));

      setIsTyping(false);
    }, 1500);
  };

  const handleDeleteChat = (chatId: string) => {
    setChats(prev => prev.filter(c => c.id !== chatId));
    if (currentChatId === chatId) {
      const remainingChats = chats.filter(c => c.id !== chatId);
      setCurrentChatId(remainingChats.length > 0 ? remainingChats[0].id : null);
    }
  };

  const handleSearchChats = (query: string) => {
    // In a real app, this would filter chats
    console.log('Searching chats for:', query);
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar
        user={user}
        chats={chats}
        currentChatId={currentChatId}
        onSelectChat={setCurrentChatId}
        onNewChat={createNewChat}
        onDeleteChat={handleDeleteChat}
        onSearchChats={handleSearchChats}
        onSignOut={onSignOut}
      />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-indigo-600 flex items-center justify-center">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
              </svg>
            </div>
            <div>
              <div>Shopping Assistant</div>
              <div className="text-xs text-green-400 flex items-center gap-1">
                <span className="size-2 rounded-full bg-green-400" />
                Online
              </div>
            </div>
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <Settings className="size-5 text-gray-400" />
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          {!currentChat || currentChat.messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center max-w-md">
                <div className="size-20 rounded-2xl bg-indigo-600/10 flex items-center justify-center mx-auto mb-6">
                  <svg className="size-10 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
                <h2 className="text-2xl mb-3">Start a Conversation</h2>
                <p className="text-gray-400 mb-6">
                  Describe what you're looking for and I'll find the best products across all marketplaces
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {[
                    'Phone with good camera under $500',
                    'Best laptop for programming',
                    'Wireless earbuds for sports'
                  ].map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => setInputValue(suggestion)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {currentChat.messages.map((message) => (
                <div key={message.id}>
                  <ChatMessage message={message} />
                  {message.products && message.products.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ml-14">
                      {message.products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
                    </svg>
                  </div>
                  <div className="bg-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm">
                    <Loader2 className="size-5 animate-spin text-indigo-400" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`p-3 rounded-xl border transition-colors ${
                  showFilters 
                    ? 'bg-indigo-600 border-indigo-600' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <SlidersHorizontal className="size-5" />
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Describe what you want to buy..."
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 disabled:text-gray-600 rounded-xl transition-colors flex items-center gap-2"
              >
                <Send className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
