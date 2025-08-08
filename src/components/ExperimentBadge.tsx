import React from 'react';
import { Beaker, Sparkles } from 'lucide-react';

interface ExperimentBadgeProps {
  label: string;
  variant?: 'outlined' | 'filled';
  type?: 'experiment' | 'premium';
}

export function ExperimentBadge({ 
  label, 
  variant = 'outlined', 
  type = 'experiment' 
}: ExperimentBadgeProps) {
  const Icon = type === 'experiment' ? Beaker : Sparkles;
  
  const baseClasses = "inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium";
  
  const variantClasses = {
    outlined: type === 'experiment' 
      ? "border border-purple-200 text-purple-700 bg-purple-50"
      : "border border-accent/30 text-accent bg-accent/10",
    filled: type === 'experiment'
      ? "bg-purple-500 text-white"
      : "bg-accent text-white"
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]}`}>
      <Icon size={12} />
      <span>{label}</span>
    </span>
  );
}