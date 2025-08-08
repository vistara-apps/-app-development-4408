import React from 'react';
import { TrendingUp, Calendar, Target, Award, Zap } from 'lucide-react';

export function RetentionDashboard({ streak, tipsReceived, routinesConfigured, user, variant = 'full' }) {
  const stats = [
    {
      label: 'Current Streak',
      value: `${streak} days`,
      icon: TrendingUp,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      label: 'Tips Received',
      value: tipsReceived,
      icon: Zap,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Routines Active',
      value: routinesConfigured,
      icon: Target,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      label: 'This Week',
      value: `${Math.min(streak, 7)} days`,
      icon: Calendar,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
  ];

  const achievements = [
    { title: 'First Week', desc: 'Complete 7 days', unlocked: streak >= 7 },
    { title: 'Routine Master', desc: 'Set up 3 routines', unlocked: routinesConfigured >= 3 },
    { title: 'Tip Explorer', desc: 'Receive 50 tips', unlocked: tipsReceived >= 50 },
  ];

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="grid grid-cols-2 gap-4">
          {stats.slice(0, 2).map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className={`w-8 h-8 mx-auto mb-2 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <p className="text-lg font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name || 'there'}! 👋</h2>
        <p className="text-blue-100">You're on a {streak}-day streak. Keep building those productive habits!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-card p-4 text-center">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2 text-accent" />
          Achievements
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 transition-all ${
                achievement.unlocked
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-gray-200 bg-gray-50 text-gray-400'
              }`}
            >
              <h4 className="font-medium mb-1">{achievement.title}</h4>
              <p className="text-sm">{achievement.desc}</p>
              {achievement.unlocked && (
                <div className="mt-2">
                  <span className="inline-flex items-center px-2 py-1 text-xs bg-accent text-white rounded">
                    ✓ Unlocked
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}