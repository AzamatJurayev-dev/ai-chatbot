import React from 'react';
import { MessageCircle, Zap, TrendingUp, ShoppingBag, Search, DollarSign, Filter, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onStartChatting: () => void;
}

export function LandingPage({ onStartChatting }: LandingPageProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(167,139,250,0.08),transparent_50%)]" />
        
        <div className="relative max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-8">
              <Zap className="size-4 text-indigo-400" />
              <span className="text-sm text-indigo-300">AI-Powered Shopping Assistant</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Find the Best Products<br />Across Marketplaces<br />— Just by Chatting
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Skip the endless scrolling. Describe what you want in natural language, and our AI finds the best matches across all major marketplaces — with prices, reviews, and personalized recommendations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={onStartChatting}
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="size-5 group-hover:scale-110 transition-transform" />
                Start Chatting
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
              >
                See How It Works
              </button>
            </div>
          </motion.div>

          {/* Chat UI Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="bg-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="size-10 rounded-full bg-indigo-600 flex items-center justify-center">
                  <ShoppingBag className="size-5" />
                </div>
                <div>
                  <div className="text-sm">Shopping Assistant</div>
                  <div className="text-xs text-green-400 flex items-center gap-1">
                    <span className="size-2 rounded-full bg-green-400" />
                    Online
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-indigo-600 px-4 py-3 rounded-2xl rounded-tr-sm max-w-md">
                    Looking for a phone with a good camera under $500
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <div className="bg-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm max-w-md">
                    I found 12 great options for you! Here are the top matches:
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { name: 'Google Pixel 7a', price: 449, store: 'Amazon', rating: 4.5 },
                    { name: 'Samsung Galaxy A54', price: 449, store: 'Best Buy', rating: 4.3 }
                  ].map((product, i) => (
                    <div key={i} className="bg-gray-850 border border-white/5 rounded-xl p-4 hover:border-indigo-500/30 transition-colors cursor-pointer">
                      <div className="aspect-square bg-gray-800 rounded-lg mb-3 flex items-center justify-center">
                        <ShoppingBag className="size-12 text-gray-600" />
                      </div>
                      <h4 className="text-sm mb-2">{product.name}</h4>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-green-400">${product.price}</span>
                        <span className="text-gray-500">{product.store}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="px-6 py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-4">Shopping Across Marketplaces Is Time-Consuming</h2>
            <p className="text-gray-400 text-lg">Traditional online shopping has too many friction points</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Search, title: 'Too Many Stores', desc: 'Searching across Amazon, eBay, Best Buy, and more takes hours' },
              { icon: DollarSign, title: 'Hard to Compare', desc: 'Price comparison tools are clunky and miss key details' },
              { icon: Filter, title: 'Poor Filters', desc: 'Standard filters don\'t match how people actually think' },
              { icon: Clock, title: 'Decision Fatigue', desc: 'Overwhelmed by options and endless scrolling' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 border border-white/5 rounded-xl p-6 hover:border-indigo-500/30 transition-colors"
              >
                <div className="size-12 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                  <item.icon className="size-6 text-red-400" />
                </div>
                <h3 className="mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="px-6 py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-4">One AI Chatbot. All Marketplaces.</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our AI understands your needs in plain English and searches across every major marketplace to find your perfect match
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { 
                step: '01', 
                title: 'Describe What You Want', 
                desc: 'Just type naturally: "affordable running shoes for wide feet" or "gaming laptop under $1200"',
                color: 'indigo'
              },
              { 
                step: '02', 
                title: 'AI Understands Intent', 
                desc: 'Our model extracts preferences, budget, and priorities from your message',
                color: 'purple'
              },
              { 
                step: '03', 
                title: 'Search All Marketplaces', 
                desc: 'We query Amazon, eBay, Best Buy, Walmart, and more in real-time',
                color: 'pink'
              },
              { 
                step: '04', 
                title: 'Click and Buy', 
                desc: 'Product cards link directly to the seller — complete your purchase in one click',
                color: 'violet'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex gap-4">
                  <div className="text-5xl font-mono text-gray-800">{item.step}</div>
                  <div>
                    <h3 className="text-xl mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-4">See It In Action</h2>
            <p className="text-gray-400 text-lg">Real examples of how our chatbot helps you shop smarter</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { query: 'Best laptop for programming', products: 8, avgPrice: 1250 },
              { query: 'Affordable wireless earbuds for sports', products: 15, avgPrice: 89 },
              { query: 'Standing desk under $400', products: 12, avgPrice: 325 }
            ].map((example, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 border border-white/5 rounded-xl p-6 hover:border-indigo-500/30 transition-all hover:scale-105 cursor-pointer"
              >
                <div className="text-sm text-indigo-400 mb-3">Sample Query</div>
                <div className="mb-4 text-lg">"{example.query}"</div>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>{example.products} products found</span>
                  <span>Avg ${example.avgPrice}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-32 border-t border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-5xl mb-6">Ready to Shop Smarter?</h2>
          <p className="text-xl text-gray-400 mb-10">
            Join thousands of shoppers saving time and money with AI-powered product discovery
          </p>
          <button 
            onClick={onStartChatting}
            className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors text-lg"
          >
            Start Chatting — It's Free
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-500">
          <p>© 2025 E-commerce Chatbot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
