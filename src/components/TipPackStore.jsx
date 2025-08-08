import React, { useState } from 'react';
import { ShoppingCart, Star, Lock, Unlock } from 'lucide-react';
import { ExperimentBadge } from './ExperimentBadge';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function TipPackStore({ onPurchase }) {
  const [purchasedPacks, setPurchasedPacks] = useState(new Set());
  const { createSession } = usePaymentContext();

  const tipPacks = [
    {
      id: 'productivity-master',
      title: 'Productivity Master',
      price: '$4.99',
      currency: 'USD',
      rating: 4.8,
      reviews: 127,
      preview: '50+ advanced productivity tips from top performers',
      description: 'Master your workflow with battle-tested strategies from productivity experts.',
      features: ['50+ expert tips', 'Daily challenges', 'Progress tracking', 'Exclusive content'],
      isPremium: true,
    },
    {
      id: 'morning-routine',
      title: 'Perfect Morning Routine',
      price: '$2.99',
      currency: 'USD',
      rating: 4.9,
      reviews: 89,
      preview: 'Transform your mornings with scientifically-backed tips',
      description: 'Start every day with energy and purpose using proven morning routine strategies.',
      features: ['25+ morning tips', 'Habit tracker', 'Energy boosters', 'Sleep optimization'],
      isPremium: false,
    },
    {
      id: 'mindful-living',
      title: 'Mindful Living Pack',
      price: '$3.49',
      currency: 'USD',
      rating: 4.7,
      reviews: 156,
      preview: 'Reduce stress and increase awareness in daily life',
      description: 'Integrate mindfulness into your routine for better mental health and clarity.',
      features: ['40+ mindfulness tips', 'Meditation guides', 'Stress relief', 'Daily practices'],
      isPremium: true,
    },
    {
      id: 'health-wellness',
      title: 'Health & Wellness',
      price: '$3.99',
      currency: 'USD',
      rating: 4.6,
      reviews: 203,
      preview: 'Simple health tips for busy lifestyles',
      description: 'Stay healthy and energized with practical wellness tips that fit your schedule.',
      features: ['60+ health tips', 'Nutrition guides', 'Exercise routines', 'Mental wellness'],
      isPremium: false,
    },
  ];

  const handlePurchase = async (pack) => {
    try {
      await createSession(); // This will handle the payment flow
      setPurchasedPacks(prev => new Set([...prev, pack.id]));
      onPurchase?.(pack);
    } catch (error) {
      console.error('Payment failed:', error);
      // Handle payment error
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Premium Tip Packs</h2>
        <p className="text-gray-600">Curated collections of expert tips for specific areas of your life</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {tipPacks.map((pack) => {
          const isPurchased = purchasedPacks.has(pack.id);
          
          return (
            <div key={pack.id} className="bg-white rounded-lg shadow-card border border-gray-100 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">{pack.title}</h3>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{pack.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({pack.reviews} reviews)</span>
                      {pack.isPremium && (
                        <ExperimentBadge variant="outlined" text="Premium" />
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{pack.price}</p>
                    <p className="text-sm text-gray-500">{pack.currency}</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{pack.description}</p>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-800 mb-2">What's included:</h4>
                  <ul className="space-y-1">
                    {pack.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handlePurchase(pack)}
                  disabled={isPurchased}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                    isPurchased
                      ? 'bg-green-100 text-green-700 cursor-default'
                      : 'bg-primary text-white hover:bg-primary/90'
                  }`}
                >
                  {isPurchased ? (
                    <>
                      <Unlock className="w-4 h-4" />
                      <span>Purchased</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>Purchase Pack</span>
                    </>
                  )}
                </button>
              </div>

              {/* Preview Strip */}
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                <p className="text-sm text-gray-600 italic">"{pack.preview}"</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Custom Tip Packs</h3>
        <p className="text-gray-600 mb-4">
          Need tips for a specific goal or routine? We can create a custom pack just for you.
        </p>
        <button className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
          Request Custom Pack
        </button>
      </div>
    </div>
  );
}