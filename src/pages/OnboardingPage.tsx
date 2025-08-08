import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Tag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export function OnboardingPage() {
  const navigate = useNavigate();
  const { addRoutine, setUser } = useAppStore();
  const [step, setStep] = useState(1);
  const [routines, setRoutines] = useState<any[]>([]);
  const [currentRoutine, setCurrentRoutine] = useState({
    name: '',
    timeWindow: '',
    locationContext: '',
    tags: [] as string[]
  });

  const predefinedRoutines = [
    { name: 'Morning Routine', timeWindow: '7:00 AM - 9:00 AM', tags: ['morning', 'energy', 'planning'] },
    { name: 'Commute', timeWindow: '8:00 AM - 9:00 AM', tags: ['travel', 'productivity', 'learning'] },
    { name: 'Lunch Break', timeWindow: '12:00 PM - 1:00 PM', tags: ['break', 'nutrition', 'reset'] },
    { name: 'Afternoon Work', timeWindow: '1:00 PM - 5:00 PM', tags: ['focus', 'productivity', 'energy'] },
    { name: 'Evening Wind-down', timeWindow: '7:00 PM - 9:00 PM', tags: ['relaxation', 'reflection', 'planning'] },
  ];

  const availableTags = [
    'morning', 'evening', 'work', 'exercise', 'commute', 'break',
    'focus', 'energy', 'planning', 'learning', 'relaxation', 'nutrition'
  ];

  const handleAddRoutine = () => {
    if (currentRoutine.name && currentRoutine.timeWindow) {
      const newRoutine = {
        ...currentRoutine,
        id: Date.now().toString(),
        userId: '1'
      };
      setRoutines([...routines, newRoutine]);
      setCurrentRoutine({ name: '', timeWindow: '', locationContext: '', tags: [] });
    }
  };

  const handlePredefinedRoutine = (routine: any) => {
    const newRoutine = {
      ...routine,
      id: Date.now().toString(),
      userId: '1',
      locationContext: ''
    };
    setRoutines([...routines, newRoutine]);
  };

  const handleFinishOnboarding = () => {
    routines.forEach(routine => addRoutine(routine));
    
    setUser({
      id: '1',
      email: 'user@example.com',
      createdAt: new Date().toISOString(),
      preferences: { onboardingCompleted: true },
      subscriptionStatus: 'free',
      locale: 'en'
    });
    
    navigate('/dashboard');
  };

  const toggleTag = (tag: string) => {
    setCurrentRoutine(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  if (step === 1) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to RoutineTips AI</h1>
          <p className="text-gray-600">
            Let's set up your daily routines so we can deliver perfectly timed micro-tips.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Setup: Choose Common Routines</h2>
            <div className="grid gap-3">
              {predefinedRoutines.map((routine, index) => (
                <button
                  key={index}
                  onClick={() => handlePredefinedRoutine(routine)}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-left"
                >
                  <div>
                    <div className="font-medium">{routine.name}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Clock size={14} className="mr-1" />
                      {routine.timeWindow}
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {routine.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight size={20} className="text-gray-400" />
                </button>
              ))}
            </div>
            
            {routines.length > 0 && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-green-700">
                  ✓ {routines.length} routine{routines.length !== 1 ? 's' : ''} added
                </div>
              </div>
            )}
          </div>

          <div className="text-center">
            <button
              onClick={() => setStep(2)}
              className="mr-4 px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Add Custom Routine
            </button>
            
            {routines.length > 0 && (
              <button
                onClick={handleFinishOnboarding}
                className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Continue to Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Add Custom Routine</h1>
        <p className="text-gray-600">
          Create a routine that fits your unique schedule and context.
        </p>
      </div>

      <div className="bg-surface rounded-lg p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Routine Name
          </label>
          <input
            type="text"
            value={currentRoutine.name}
            onChange={(e) => setCurrentRoutine(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., Morning Workout"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Clock size={16} className="mr-2" />
            Time Window
          </label>
          <input
            type="text"
            value={currentRoutine.timeWindow}
            onChange={(e) => setCurrentRoutine(prev => ({ ...prev, timeWindow: e.target.value }))}
            placeholder="e.g., 6:00 AM - 7:00 AM"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <MapPin size={16} className="mr-2" />
            Location Context (Optional)
          </label>
          <input
            type="text"
            value={currentRoutine.locationContext}
            onChange={(e) => setCurrentRoutine(prev => ({ ...prev, locationContext: e.target.value }))}
            placeholder="e.g., Home gym, Office, Car"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Tag size={16} className="mr-2" />
            Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {availableTags.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  currentRoutine.tags.includes(tag)
                    ? 'bg-accent text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between pt-4">
          <button
            onClick={() => setStep(1)}
            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back
          </button>
          
          <div className="space-x-3">
            <button
              onClick={handleAddRoutine}
              disabled={!currentRoutine.name || !currentRoutine.timeWindow}
              className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Routine
            </button>
            
            <button
              onClick={handleFinishOnboarding}
              className="px-8 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Finish Setup
            </button>
          </div>
        </div>
      </div>

      {routines.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <div className="text-sm text-green-700">
            ✓ {routines.length} routine{routines.length !== 1 ? 's' : ''} configured
          </div>
        </div>
      )}
    </div>
  );
}