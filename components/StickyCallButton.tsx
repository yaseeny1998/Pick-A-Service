import React from 'react';
import { Phone } from 'lucide-react';

export const StickyCallButton: React.FC = () => {
  return (
    <a
      href="tel:+919000493321"
      className="fixed bottom-6 right-24 z-40 flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-white/20 backdrop-blur-sm"
      aria-label="Call +91 90004 93321"
    >
      <Phone className="h-5 w-5 animate-pulse" />
      <div className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium text-green-100 uppercase tracking-wider hidden sm:block">Call Us 24/7</span>
        <span className="font-bold text-sm sm:text-base whitespace-nowrap">+91 90004 93321</span>
      </div>
    </a>
  );
};
