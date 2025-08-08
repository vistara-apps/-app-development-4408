import React from 'react';
import { Sparkles } from 'lucide-react';

export function ExperimentBadge({ variant = 'outlined', text = 'Beta' }) {
  const baseClasses = 'inline-flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded';
  
  const variantClasses = {
    outlined: 'border border-accent text-accent bg-transparent',
    filled: 'bg-accent text-white border border-accent',
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]}`}>
      <Sparkles className="w-3 h-3" />
      <span>{text}</span>
    </span>
  );
}