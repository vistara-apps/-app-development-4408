import React from 'react';
import { Clock, Tag } from 'lucide-react';
import type { Tip } from '../store/appStore';

interface TipCardProps {
  tip: Tip;
  variant?: 'default' | 'compact';
  onAction?: () => void;
  actionLabel?: string;
}

export function TipCard({ tip, variant = 'default', onAction, actionLabel }: TipCardProps) {
  const isCompact = variant === 'compact';
  
  return (
    <div className={`bg-surface rounded-lg shadow-card p-6 animate-fade-in ${
      isCompact ? 'p-4' : 'p-6'
    }`}>
      <div className="flex flex-col space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className={`text-gray-800 ${isCompact ? 'text-sm' : 'text-base'} leading-relaxed`}>
              {tip.content}
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Tag size={14} />
              <span className="capitalize">{tip.category}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{new Date(tip.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          {onAction && actionLabel && (
            <button
              onClick={onAction}
              className="px-3 py-1 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors"
            >
              {actionLabel}
            </button>
          )}
        </div>
        
        {tip.contextTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tip.contextTags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}