'use client';

import { useAiStore } from '@/store/ai.store';

export function AiButton() {
  const openAi = useAiStore((state: { openAi: () => void }) => state.openAi);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* AI Label - Always visible */}
      <div className="bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 transition-colors">
        <p className="text-sm font-bold text-[#FF6B00] dark:text-[#FF8533] whitespace-nowrap">
          AI
        </p>
      </div>

      {/* Button */}
      <button
        onClick={openAi}
        className="group w-16 h-16 bg-gradient-to-br from-[#FF6B00] to-[#e56000] dark:from-[#FF8533] dark:to-[#FF6B00] text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center relative"
        aria-label="Відкрити AI асистента"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-[#FF6B00] dark:bg-[#FF8533] opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
        
        {/* Icon */}
        <svg
          className="w-7 h-7 relative z-10 group-hover:scale-110 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
        
        {/* Pulse animation */}
        <span className="absolute inset-0 rounded-full bg-[#FF6B00] dark:bg-[#FF8533] animate-ping opacity-20"></span>
        
        {/* Badge */}
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 dark:bg-green-400 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center transition-colors">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
        </span>
      </button>
    </div>
  );
}
