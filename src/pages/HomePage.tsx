import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Brain, Target, Star } from 'lucide-react';
import { TipCard } from '../components/TipCard';
import { PromptToast } from '../components/PromptToast';
import { ExperimentBadge } from '../components/ExperimentBadge';
import { generateContextualTip } from '../services/aiService';
import { useAppStore } from '../store/appStore';

export function HomePage() {
  const { user, setUser } = useAppStore();
  const [showPrompt, setShowPrompt] = useState(false);
  const [sampleTip, setSampleTip] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Generate a sample tip for demonstration
    generateSampleTip();
    
    // Show prompt toast after a delay for demo
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  const generateSampleTip = async () => {
    setIsGenerating(true);
    try {
      const tip = await generateContextualTip({
        routine: 'morning routine',
        timeOfDay: 'morning',
        category: 'productivity'
      });
      setSampleTip(tip);
    } catch (error) {
      setSampleTip('Start your day by setting three clear priorities. This helps focus your energy on what matters most.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGetStarted = () => {
    // Simulate user creation for demo
    setUser({
      id: '1',
      email: 'demo@example.com',
      createdAt: new Date().toISOString(),
      preferences: {},
      subscriptionStatus: 'free',
      locale: 'en'
    });
  };

  const features = [
    {
      icon: Brain,
      title: 'Smart Context Awareness',
      description: 'Tips that adapt to your routines, time of day, and current activity for maximum relevance.'
    },
    {
      icon: Zap,
      title: 'Non-Intrusive Delivery',
      description: 'Randomized timing prevents notification fatigue while keeping you engaged.'
    },
    {
      icon: Target,
      title: 'Streak & Goal Tracking',
      description: 'Gamified progress tracking to maintain motivation and build lasting habits.'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-4">
            <ExperimentBadge label="AI-Powered" type="premium" variant="filled" />
          </div>
          
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Timely micro-tips for your
            <span className="text-primary"> daily routines</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Get relevant, bite-sized insights delivered at just the right moment. 
            No overwhelming notifications, just smart tips that fit seamlessly into your day.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Go to Dashboard
                <ArrowRight className="ml-2" size={20} />
              </Link>
            ) : (
              <div className="space-y-4">
                <Link
                  to="/onboarding"
                  onClick={handleGetStarted}
                  className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Get Started Free
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                
                <div className="text-sm text-gray-500">
                  No credit card required • Start with 5 free tips daily
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sample Tip */}
      <section className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">See RoutineTips in Action</h2>
          <p className="text-gray-600">Here's an AI-generated tip tailored for your morning routine:</p>
        </div>
        
        {isGenerating ? (
          <div className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        ) : (
          <TipCard
            tip={{
              id: 'sample',
              content: sampleTip,
              category: 'productivity',
              contextTags: ['morning', 'focus', 'planning'],
              createdAt: new Date().toISOString()
            }}
            onAction={generateSampleTip}
            actionLabel="Generate New Tip"
          />
        )}
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why RoutineTips Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our AI understands your routines and delivers insights when they're most valuable, 
            not when they're most intrusive.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <feature.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-surface rounded-lg p-8 text-center">
        <div className="flex justify-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="text-yellow-400 fill-current" size={24} />
          ))}
        </div>
        <blockquote className="text-lg text-gray-700 italic mb-4">
          "Finally, productivity tips that actually fit into my busy schedule. The timing is perfect!"
        </blockquote>
        <cite className="text-gray-500">— Early Beta User</cite>
      </section>

      {/* Demo Prompt Toast */}
      {showPrompt && (
        <PromptToast
          message="Time for a quick productivity boost! Try organizing your workspace before starting your next task."
          variant="modal"
          onDismiss={() => setShowPrompt(false)}
          onPause={() => console.log('Paused tips')}
        />
      )}
    </div>
  );
}