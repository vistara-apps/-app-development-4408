import React, { useState } from 'react';
import { Clock, Tag, ThumbsUp, BookmarkPlus, Share2 } from 'lucide-react';
import { ExperimentBadge } from './ExperimentBadge';

export function TipCard({ tip, variant = 'default', onInteraction }) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const handleApply = () => {
    setHasApplied(true);
    onInteraction?.('applied');
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    onInteraction?.('bookmarked');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'RoutineTips AI Tip',
        text: tip.content,
        url: window.location.href,
      });
    }
    onInteraction?.('shared');
  };

  const cardClasses = variant === 'compact'
    ? 'p-4 bg-white rounded-md shadow-sm border border-gray-100'
    : 'p-6 bg-white rounded-lg shadow-card border border-gray-100 hover:shadow-lg transition-shadow duration-base';

  return (
    <div className={cardClasses}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          {tip.category && (
            <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-sm">
              <Tag className="w-3 h-3 mr-1" />
              {tip.category}
            </span>
          )}
          {tip.isPremium && (
            <ExperimentBadge variant="filled" text="Premium" />
          )}
        </div>
        
        <div className="flex items-center space-x-1">
          <button
            onClick={handleBookmark}
            className={`p-1 rounded transition-colors ${
              isBookmarked ? 'text-accent' : 'text-gray-400 hover:text-accent'
            }`}
          >
            <BookmarkPlus className="w-4 h-4" />
          </button>
          <button
            onClick={handleShare}
            className="p-1 text-gray-400 hover:text-primary rounded transition-colors"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-800 leading-7">{tip.content}</p>
      </div>

      {tip.contextTags && tip.contextTags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {tip.contextTags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>2 min read</span>
          </div>
        </div>

        <button
          onClick={handleApply}
          disabled={hasApplied}
          className={`inline-flex items-center space-x-1 px-3 py-1 text-sm font-medium rounded transition-colors ${
            hasApplied
              ? 'bg-green-100 text-green-700'
              : 'bg-primary text-white hover:bg-primary/90'
          }`}
        >
          <ThumbsUp className="w-3 h-3" />
          <span>{hasApplied ? 'Applied!' : 'Apply Tip'}</span>
        </button>
      </div>
    </div>
  );
}