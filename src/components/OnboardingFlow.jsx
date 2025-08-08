import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Clock, MapPin, Target } from 'lucide-react';

export function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState({
    name: '',
    preferences: {
      frequency: 'moderate',
      categories: [],
      notifications: true,
    },
    routines: [],
  });

  const steps = [
    {
      title: 'Welcome to RoutineTips AI',
      subtitle: 'Get personalized micro-tips for your daily routines',
      content: (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <Target className="w-12 h-12 text-white" />
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter your name"
              value={userData.name}
              onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full max-w-sm mx-auto px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Choose Your Tip Frequency',
      subtitle: 'How often would you like to receive tips?',
      content: (
        <div className="space-y-4">
          {[
            { id: 'light', label: 'Light', desc: '2-3 tips per day', icon: '🌱' },
            { id: 'moderate', label: 'Moderate', desc: '4-6 tips per day', icon: '⚡' },
            { id: 'intensive', label: 'Intensive', desc: '8+ tips per day', icon: '🚀' },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setUserData(prev => ({
                ...prev,
                preferences: { ...prev.preferences, frequency: option.id }
              }))}
              className={`w-full p-4 text-left border rounded-lg transition-all ${
                userData.preferences.frequency === option.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{option.icon}</span>
                <div>
                  <h3 className="font-medium text-gray-800">{option.label}</h3>
                  <p className="text-sm text-gray-600">{option.desc}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      ),
    },
    {
      title: 'Select Your Interests',
      subtitle: 'What areas would you like tips about?',
      content: (
        <div className="grid grid-cols-2 gap-3">
          {[
            'Productivity', 'Health & Fitness', 'Mindfulness', 'Work-Life Balance',
            'Time Management', 'Nutrition', 'Exercise', 'Sleep Quality',
            'Communication', 'Learning', 'Creativity', 'Financial Wellness'
          ].map((category) => (
            <button
              key={category}
              onClick={() => {
                const categories = userData.preferences.categories;
                const isSelected = categories.includes(category);
                setUserData(prev => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    categories: isSelected
                      ? categories.filter(c => c !== category)
                      : [...categories, category]
                  }
                }));
              }}
              className={`p-3 text-sm border rounded-lg transition-all ${
                userData.preferences.categories.includes(category)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      ),
    },
    {
      title: 'Set Up Your First Routine',
      subtitle: 'Tell us about one of your daily routines',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'morning', label: 'Morning Routine', icon: '🌅', time: '6:00 - 9:00 AM' },
              { id: 'commute', label: 'Commute', icon: '🚗', time: '8:00 - 9:00 AM' },
              { id: 'lunch', label: 'Lunch Break', icon: '🍽️', time: '12:00 - 1:00 PM' },
              { id: 'evening', label: 'Evening Wind-down', icon: '🌙', time: '7:00 - 9:00 PM' },
            ].map((routine) => (
              <button
                key={routine.id}
                onClick={() => setUserData(prev => ({
                  ...prev,
                  routines: [{ ...routine, id: routine.id, name: routine.label, timeWindow: routine.time }]
                }))}
                className={`p-4 text-center border rounded-lg transition-all ${
                  userData.routines.some(r => r.id === routine.id)
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-2">{routine.icon}</div>
                <h3 className="font-medium text-gray-800">{routine.label}</h3>
                <p className="text-xs text-gray-600">{routine.time}</p>
              </button>
            ))}
          </div>
        </div>
      ),
    },
  ];

  const currentStep = steps[step];
  const isLastStep = step === steps.length - 1;
  const canContinue = step === 0 ? userData.name.trim() : true;

  const handleNext = () => {
    if (isLastStep) {
      onComplete({
        ...userData,
        createdAt: new Date().toISOString(),
        subscriptionStatus: 'free',
      });
    } else {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    setStep(Math.max(0, step - 1));
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Step {step + 1} of {steps.length}</span>
            <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-card p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentStep.title}</h2>
            <p className="text-gray-600">{currentStep.subtitle}</p>
          </div>

          <div className="mb-8">
            {currentStep.content}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handlePrev}
              disabled={step === 0}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!canContinue}
              className="flex items-center space-x-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{isLastStep ? 'Get Started' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}