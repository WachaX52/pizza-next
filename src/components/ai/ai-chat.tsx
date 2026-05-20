'use client';

import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useAiStore } from '@/store/ai.store';
import { useCartStore } from '@/store/cart.store';
import { Message, AiResponse } from '@/types/ai.types';

export function AiChat() {
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Привіт! Я AI-асистент піцерії. Допоможу вам обрати піцу. Що вас цікавить?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { isAiOpen, closeAi } = useAiStore();
  const { items: cartItems, addItem } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isAiOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAi();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isAiOpen, closeAi]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setIsLoading(true);

    try {
      console.log('🤖 Sending AI request:', userInput);
      
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userInput,
          cart: cartItems.map((item) => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ AI API Error:', errorData);
        throw new Error(errorData.error || 'Failed to get AI response');
      }

      const data: { response: AiResponse } = await response.json();
      const aiResponse = data.response;
      
      console.log('✅ AI Response:', aiResponse);

      // Handle add_to_cart action
      if (aiResponse.action === 'add_to_cart') {
        const itemType = (aiResponse as any).type || 'pizza';
        const itemId = (aiResponse as any).itemId || (aiResponse as any).pizzaId;

        console.log('🛒 Adding to cart:', { itemType, itemId });

        if (itemType === 'pizza') {
          const pizzasResponse = await fetch('/api/pizzas');
          if (!pizzasResponse.ok) {
            throw new Error('Failed to fetch pizzas');
          }
          const pizzas = await pizzasResponse.json();
          
          // Find pizza by ID first
          let pizza = pizzas.find((p: any) => p.id === itemId);
          
          // If not found by ID, try to find by name from user message
          if (!pizza) {
            const searchTerms = userInput
              .toLowerCase()
              .replace(/додай|добав|хочу|піцу|піца/gi, '')
              .trim();
            
            console.log('🔍 Searching pizza:', searchTerms);
            
            // Try exact match first (case-insensitive)
            pizza = pizzas.find((p: any) => 
              p.name.toLowerCase() === searchTerms ||
              p.title.toLowerCase() === searchTerms
            );
            
            // If no exact match, try partial match
            if (!pizza && searchTerms) {
              const matches = pizzas.filter((p: any) =>
                p.name.toLowerCase().includes(searchTerms) ||
                p.title.toLowerCase().includes(searchTerms)
              );
              
              if (matches.length === 1) {
                pizza = matches[0];
              } else if (matches.length > 1) {
                // Multiple matches - ask for clarification
                const matchNames = matches.map((p: any) => p.name).join(', ');
                const clarificationMessage: Message = {
                  id: (Date.now() + 1).toString(),
                  role: 'assistant',
                  content: `Знайдено кілька піц: ${matchNames}. Будь ласка, уточніть назву.`,
                  timestamp: new Date(),
                };
                setMessages((prev) => [...prev, clarificationMessage]);
                setIsLoading(false);
                return;
              }
            }
          }

          if (pizza) {
            console.log('✅ Pizza found:', pizza.name);
            const discountedPrice = pizza.discount > 0 
              ? Math.round(pizza.price * (1 - pizza.discount / 100))
              : pizza.price;
            
            addItem({
              id: pizza.id,
              name: pizza.name,
              price: discountedPrice,
              image: pizza.image,
              type: 'pizza',
              discount: pizza.discount || 0,
            });
          } else {
            // Pizza not found
            console.warn('⚠️ Pizza not found');
            const notFoundMessage: Message = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: 'Вибачте, не знайшов таку піцу в меню. Спробуйте іншу назву або перегляньте доступні піци.',
              timestamp: new Date(),
            };
            setMessages((prev) => [...prev, notFoundMessage]);
            setIsLoading(false);
            return;
          }
        } else if (itemType === 'drink') {
          const drinksResponse = await fetch('/api/drinks');
          if (!drinksResponse.ok) {
            throw new Error('Failed to fetch drinks');
          }
          const drinks = await drinksResponse.json();
          const drink = drinks.find((d: any) => d.id === itemId);

          if (drink) {
            console.log('✅ Drink found:', drink.name);
            addItem({
              id: drink.id,
              name: drink.name,
              price: drink.price,
              image: drink.image,
              type: 'drink',
              discount: 0,
            });
          }
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse.text,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('❌ AI Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: error.message || 'Вибачте, сталася помилка. Спробуйте ще раз.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!mounted || !isAiOpen) return null;

  const chatContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={closeAi}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div
        className="relative bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg h-[600px] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gradient-to-r from-[#FF6B35] to-[#F7931E] text-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div>
              <h2 className="font-bold">AI Асистент</h2>
              <p className="text-xs text-white/80">Допоможу обрати піцу</p>
            </div>
          </div>
          <button
            onClick={closeAi}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Закрити чат"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-900">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#F7931E] text-white'
                    : 'bg-gray-800 text-white shadow-sm border border-gray-700'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.role === 'user' ? 'text-white/80' : 'text-gray-500'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString('uk-UA', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 rounded-2xl px-4 py-3 shadow-sm border border-gray-700">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-[#FF6B35] rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-[#FF6B35] rounded-full animate-bounce"
                    style={{ animationDelay: '0.1s' }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-[#FF6B35] rounded-full animate-bounce"
                    style={{ animationDelay: '0.2s' }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-700 bg-gray-800 rounded-b-2xl">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Напишіть повідомлення..."
              className="flex-1 px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-4 py-2 bg-gradient-to-r from-[#FF6B35] to-[#F7931E] text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(chatContent, document.body);
}
