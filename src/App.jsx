import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { TipCard } from './components/TipCard';
import { PromptToast } from './components/PromptToast';
import { RetentionDashboard } from './components/RetentionDashboard';
import { OnboardingFlow } from './components/OnboardingFlow';
import { TipPackStore } from './components/TipPackStore';
import { useAI } from './hooks/useAI';
import { useLocalStorage } from './hooks/useLocalStorage';
import { sampleTips, sampleRoutines } from './data/sampleData';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [user, setUser] = useLocalStorage('routinetips-user', null);
  const [currentTip, setCurrentTip] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [streak, setStreak] = useLocalStorage('routinetips-streak', 0);
  const [tips, setTips] = useLocalStorage('routinetips-tips', sampleTips);
  const [routines, setRoutines] = useLocalStorage('routinetips-routines', sampleRoutines);
  
  const { generateTip, isGenerating } = useAI();

  // Show onboarding if no user
  const [showOnboarding, setShowOnboarding] = useState(!user);

  // Simulate randomized tip delivery
  useEffect(() => {
    if (!user) return;
    
    const deliverRandomTip = () => {
      // Random interval between 30 seconds to 2 minutes for demo
      const randomDelay = Math.random() * (120000 - 30000) + 30000;
      
      setTimeout(() => {
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        setCurrentTip(randomTip);
        setShowPrompt(true);
      }, randomDelay);
    };

    deliverRandomTip();
    
    // Set up interval for continuous delivery
    const interval = setInterval(deliverRandomTip, 180000); // Every 3 minutes
    
    return () => clearInterval(interval);
  }, [user, tips]);

  const handleOnboardingComplete = (userData) => {
    setUser(userData);
    setShowOnboarding(false);
    setCurrentView('dashboard');
  };

  const handleGenerateCustomTip = async (context) => {
    try {
      const newTip = await generateTip(context, routines);
      if (newTip) {
        setCurrentTip(newTip);
        setShowPrompt(true);
        // Add to tips collection
        setTips(prev => [...prev, newTip]);
      }
    } catch (error) {
      console.error('Failed to generate tip:', error);
    }
  };

  const handleTipInteraction = (action) => {
    if (action === 'applied') {
      setStreak(prev => prev + 1);
    }
    setShowPrompt(false);
    setCurrentTip(null);
  };

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <AppShell 
      currentView={currentView} 
      onViewChange={setCurrentView}
      user={user}
      streak={streak}
    >
      {currentView === 'dashboard' && (
        <div className="space-y-6">
          <RetentionDashboard 
            streak={streak}
            tipsReceived={tips.length}
            routinesConfigured={routines.length}
            user={user}
          />
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tips.slice(0, 6).map((tip, index) => (
              <TipCard 
                key={tip.id || index}
                tip={tip}
                variant="default"
                onInteraction={handleTipInteraction}
              />
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => handleGenerateCustomTip('general productivity')}
              disabled={isGenerating}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isGenerating ? 'Generating...' : 'Generate Custom Tip'}
            </button>
          </div>
        </div>
      )}

      {currentView === 'store' && (
        <TipPackStore onPurchase={(pack) => console.log('Purchased:', pack)} />
      )}

      {currentView === 'routines' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">Your Routines</h2>
          <div className="grid gap-4">
            {routines.map((routine, index) => (
              <div key={routine.id || index} className="p-4 bg-white rounded-lg shadow-card">
                <h3 className="font-medium text-gray-800">{routine.name}</h3>
                <p className="text-sm text-gray-600">{routine.timeWindow}</p>
                <p className="text-sm text-gray-500">{routine.tags?.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {showPrompt && currentTip && (
        <PromptToast
          tip={currentTip}
          onInteraction={handleTipInteraction}
          variant="modal"
        />
      )}
    </AppShell>
  );
}

export default App;