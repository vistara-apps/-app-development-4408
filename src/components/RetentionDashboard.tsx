import React from 'react';
import { Flame, Target, TrendingUp, Calendar } from 'lucide-react';

interface RetentionDashboardProps {
  variant?: 'compact' | 'full';
  streak: number;
  goalsCompleted: number;
  totalGoals: number;
  weeklyProgress: number[];
}

export function RetentionDashboard({ 
  variant = 'full', 
  streak, 
  goalsCompleted, 
  totalGoals, 
  weeklyProgress 
}: RetentionDashboardProps) {
  const isCompact = variant === 'compact';
  
  const completionRate = totalGoals > 0 ? (goalsCompleted / totalGoals) * 100 : 0;
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  if (isCompact) {
    return (
      <div className="bg-surface rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 text-orange-500">
              <Flame size={20} />
              <span className="font-semibold">{streak}</span>
            </div>
            <div className="text-sm text-gray-600">day streak</div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-primary">{Math.round(completionRate)}%</div>
            <div className="text-xs text-gray-500">completion</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Your Progress</h3>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg">
          <Flame className="text-orange-500" size={24} />
          <div>
            <div className="text-2xl font-bold text-orange-600">{streak}</div>
            <div className="text-sm text-orange-600">Day Streak</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
          <Target className="text-blue-500" size={24} />
          <div>
            <div className="text-2xl font-bold text-blue-600">{goalsCompleted}/{totalGoals}</div>
            <div className="text-sm text-blue-600">Goals This Week</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
          <TrendingUp className="text-green-500" size={24} />
          <div>
            <div className="text-2xl font-bold text-green-600">{Math.round(completionRate)}%</div>
            <div className="text-sm text-green-600">Completion Rate</div>
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
          <Calendar size={16} className="mr-2" />
          This Week's Activity
        </h4>
        <div className="flex items-end space-x-2 h-20">
          {weeklyProgress.map((progress, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-primary rounded-t transition-all duration-300"
                style={{ height: `${Math.max(progress * 100, 4)}%` }}
              />
              <div className="text-xs text-gray-500 mt-2">{weekDays[index]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}