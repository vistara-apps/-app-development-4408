import React, { useState, useEffect } from 'react';
import { X, Lightbulb, Pause, Play } from 'lucide-react';

interface PromptToastProps {
  message: string;
  variant?: 'inline' | 'modal';
  onDismiss: () => void;
  onPause?: () => void;
  isPaused?: boolean;
}

export function PromptToast({ 
  message, 
  variant = 'inline', 
  onDismiss, 
  onPause, 
  isPaused = false 
}: PromptToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (variant === 'inline') {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onDismiss, 250);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [variant, onDismiss]);

  if (!isVisible && variant === 'inline') {
    return null;
  }

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
        <div className="bg-surface rounded-lg shadow-card max-w-md mx-4 p-6 animate-slide-up">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <Lightbulb className="text-accent" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">Daily Tip</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{message}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center space-x-2">
              {onPause && (
                <button
                  onClick={onPause}
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                >
                  {isPaused ? <Play size={16} /> : <Pause size={16} />}
                  <span>{isPaused ? 'Resume' : 'Pause'} tips</span>
                </button>
              )}
            </div>
            
            <button
              onClick={onDismiss}
              className="px-4 py-2 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors"
            >
              Got it!
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-up">
      <div className="bg-surface rounded-lg shadow-card p-4 max-w-sm border-l-4 border-accent">
        <div className="flex items-start space-x-3">
          <Lightbulb className="text-accent flex-shrink-0" size={20} />
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">{message}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              setTimeout(onDismiss, 250);
            }}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}