import React, { useEffect, useState } from 'react';
import { X, Clock, Pause } from 'lucide-react';

export function PromptToast({ tip, onInteraction, variant = 'inline' }) {
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds auto-dismiss
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onInteraction?.('dismissed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, onInteraction]);

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleDismiss = () => {
    onInteraction?.('dismissed');
  };

  const handleApply = () => {
    onInteraction?.('applied');
  };

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-card max-w-md w-full p-6 animate-bounce-gentle">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">💡 Quick Tip</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePause}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <Pause className="w-4 h-4" />
              </button>
              <button
                onClick={handleDismiss}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">{tip.content}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{timeLeft}s</span>
              {isPaused && <span className="text-orange-500">(Paused)</span>}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleDismiss}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Maybe Later
              </button>
              <button
                onClick={handleApply}
                className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition-colors"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Inline variant
  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-card p-4 max-w-sm border border-gray-200 z-40">
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm font-medium text-accent">New Tip!</span>
        <button
          onClick={handleDismiss}
          className="p-1 text-gray-400 hover:text-gray-600 rounded"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      <p className="text-sm text-gray-700 mb-3">{tip.content}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{timeLeft}s</span>
        <button
          onClick={handleApply}
          className="px-3 py-1 bg-primary text-white text-sm rounded hover:bg-primary/90 transition-colors"
        >
          Apply
        </button>
      </div>
    </div>
  );
}