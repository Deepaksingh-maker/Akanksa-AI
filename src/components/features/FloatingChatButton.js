import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import AIChat from './AIChat';

const FloatingChatButton = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40
          flex items-center justify-center transition-all duration-300 ease-out
          ${isChatOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-accent to-purple-500 hover:from-purple-500 hover:to-accent'
          }
          hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300
        `}
        aria-label={isChatOpen ? 'Close AI Chat' : 'Open AI Chat'}
      >
        {isChatOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Tooltip */}
      {isHovered && !isChatOpen && (
        <div className="fixed bottom-20 right-6 z-40 animate-fade-in">
          <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg">
            Ask AI Career Assistant
            <div className="absolute top-full right-4 w-2 h-2 bg-gray-900 rotate-45 -translate-y-1" />
          </div>
        </div>
      )}

      {/* AI Chat Modal */}
      <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
};

export default FloatingChatButton;