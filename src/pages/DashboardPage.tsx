import React, { useEffect, useState } from 'react';
import { RefreshCw, Settings, Zap } from 'lucide-react';
import { TipCard } from '../components/TipCard';
import { RetentionDashboard } from '../components/RetentionDashboard';
import { PromptToast } from '../components/PromptToast';
import { useAppStore } from '../store/appStore';
import { generateContextualTip, generatePersonalizedTips } from '../services/aiService';

export function DashboardPage() {
  const { user, routines, dailyTip, setDailyTip, streak, incrementStreak } = useAppStore();
  const [isGeneratingTip, setIsGeneratingTip] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [personalizedTips, setPersonalizedTips] = useState<string[]>([]);
  const [isLoadingPersonalized, setIsLoadingPersonalized] = useState(false);

  useEffect(() => {
    if (!dailyTip) {
      generateDailyTip();
    }
    loadPersonalizedTips();
  }, []);

  const generateDailyTip = async () => {
    setIsGeneratingTip(true);
    try {
      const currentHour = new Date().getHours();
      let timeContext = 'any time';
      let routineContext = 'daily routine';

      if (currentHour < 12) {
        timeContext = 'morning';
        routineContext = 'morning routine';
      } else if (currentHour < 17) {
        timeContext = 'afternoon';
        routineContext = 'work routine';
      } else {
        timeContext = 'evening';
        routineContext = 'evening routine';
      }

      const tipContent = await generateContextualTip({
        routine: routineContext,
        timeOfDay: timeContext,
        category: 'productivity'
      });

      const newTip = {
        id: Date.now().toString(),
        content: tipContent,
        category: 'productivity',
        contextTags: [timeContext, 'ai-generated', 'contextual'],
        createdAt: new Date().toISOString()
      };

      setDailyTip(newTip);
    } catch (error) {
      console.error('Error generating tip:', error);
    } finally {
      setIsGeneratingTip(false);
    }
  };

  const loadPersonalizedTips = async () => {
    setIsLoadingPersonalized(true);
    try {
      const userContext = {
        routines: routines.map(r => r.name),
        subscriptionStatus: user?.subscriptionStatus,
        timeOfDay: new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'
      };

      const tips = await generatePersonalizedTips(userContext);
      setPersonalizedTips(tips);
    } catch (error) {
      console.error('Error loading personalized tips:', error);
    } finally {
      setIsLoadingPersonalized(false);
    }
  };

  const handleMarkCompleted = () => {
    incrementStreak();
    setShowPrompt(true);
  };

  // Mock data for retention dashboard
  const weeklyProgress = [0.8, 0.6, 0.9, 0.7, 0.8, 0.5, 0.9];
  const goalsCompleted = 5;
  const totalGoals = 7;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's your personalized routine optimization for today.
          </p>
        </div>
        
        <button
          onClick={generateDailyTip}
          disabled={isGeneratingTip}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={16} className={isGeneratingTip ? 'animate-spin' : ''} />
          <span>New Tip</span>
        </button>
      </div>

      {/* Today's Tip */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Featured Tip</h2>
        {isGeneratingTip ? (
          <div className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-32"></div>
          </div>
        ) : dailyTip ? (
          <TipCard
            tip={dailyTip}
            onAction={handleMarkCompleted}
            actionLabel="Mark as Applied"
          />
        ) : (
          <div className="bg-surface rounded-lg shadow-card p-6 text-center">
            <Zap className="mx-auto text-accent mb-4" size={48} />
            <p className="text-gray-600">Loading your personalized tip...</p>
          </div>
        )}
      </section>

      {/* Progress Dashboard */}
      <RetentionDashboard
        streak={streak}
        goalsCompleted={goalsCompleted}
        totalGoals={totalGoals}
        weeklyProgress={weeklyProgress}
      />

      {/* Personalized Tips */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Personalized Tips</h2>
          <button
            onClick={loadPersonalizedTips}
            disabled={isLoadingPersonalized}
            className="text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
          >
            <Settings size={20} />
          </button>
        </div>
        
        <div className="grid gap-4">
          {isLoadingPersonalized ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))
          ) : (
            personalizedTips.map((tipContent, index) => (
              <TipCard
                key={index}
                tip={{
                  id: `personalized-${index}`,
                  content: tipContent,
                  category: 'personalized',
                  contextTags: ['ai-generated', 'personalized'],
                  createdAt: new Date().toISOString()
                }}
                variant="compact"
              />
            ))
          )}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Your Routines</h3>
          {routines.length > 0 ? (
            <div className="space-y-2">
              {routines.map((routine) => (
                <div key={routine.id} className="flex items-center justify-between py-2">
                  <div>
                    <div className="font-medium">{routine.name}</div>
                    <div className="text-sm text-gray-500">{routine.timeWindow}</div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {routine.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No routines configured yet.</p>
          )}
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Subscription Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Plan</span>
              <span className="capitalize font-medium">{user?.subscriptionStatus || 'Free'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Daily Tips</span>
              <span>{user?.subscriptionStatus === 'premium' ? 'Unlimited' : '5 per day'}</span>
            </div>
            <div className="pt-3">
              <button className="w-full px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors">
                Upgrade to Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Success Prompt */}
      {showPrompt && (
        <PromptToast
          message="Great job! You've successfully applied today's tip. Keep building that streak!"
          variant="inline"
          onDismiss={() => setShowPrompt(false)}
        />
      )}
    </div>
  );
}