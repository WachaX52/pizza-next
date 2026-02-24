'use client';

import { useState, useEffect } from 'react';

export function CookieBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleClose = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
      <div className="bg-white border-t shadow-xl">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm text-[#191919]">
                Ми використовуємо cookies для покращення роботи сайту. Продовжуючи користуватися сайтом, ви погоджуєтесь з{' '}
                <a href="#" className="text-[#FF6900] hover:underline">
                  політикою конфіденційності
                </a>
                .
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleClose}
                className="text-[#6B6B6B] hover:text-[#191919] text-sm font-medium transition-colors"
              >
                Відхилити
              </button>
              <button
                onClick={handleAccept}
                className="btn-primary text-sm"
              >
                Прийняти
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
