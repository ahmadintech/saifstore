import React, { useState, useEffect } from 'react';
import { usePage, Link } from '@inertiajs/react';
import { Cookie, X, Check } from 'lucide-react';

export default function CookieConsent() {
  const { globalSettings } = usePage<any>().props;
  const [isVisible, setIsVisible] = useState(false);

  const isEnabled = globalSettings?.cookie_banner_enabled !== 'false';
  const title = globalSettings?.cookie_banner_title || "We value your privacy";
  const message = globalSettings?.cookie_banner_message || "We use cookies to enhance your browsing experience, deliver personalized book recommendations, and analyze site traffic.";

  useEffect(() => {
    if (!isEnabled) return;
    const consent = localStorage.getItem('alhakeem_cookie_consent');
    if (!consent) {
      // Delay slightly for smooth entrance
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, [isEnabled]);

  const handleAccept = () => {
    localStorage.setItem('alhakeem_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('alhakeem_cookie_consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible || !isEnabled) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[999] max-w-md w-full px-4 sm:px-0 animate-in slide-in-from-bottom-8 fade-in duration-300">
      <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-2xl shadow-2xl p-5 sm:p-6 text-gray-900 relative">
        <button
          onClick={handleDecline}
          className="absolute top-3 right-3 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="Close cookie banner"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0 mt-0.5">
            <Cookie className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-base text-gray-900 pr-6">{title}</h4>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              {message}{' '}
              <Link href="/cookies" className="text-primary font-semibold hover:underline">
                Read Cookie Policy
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <button
            onClick={handleDecline}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="flex items-center gap-1.5 px-5 py-2 text-xs sm:text-sm font-semibold bg-primary text-white hover:bg-primary/90 rounded-xl shadow-sm transition-all"
          >
            <Check className="w-4 h-4" /> Accept Cookies
          </button>
        </div>
      </div>
    </div>
  );
}
