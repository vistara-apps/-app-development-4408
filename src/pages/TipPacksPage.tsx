import React, { useState } from 'react';
import { Star, Lock, Check, Zap } from 'lucide-react';
import { ExperimentBadge } from '../components/ExperimentBadge';
import { useAppStore } from '../store/appStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function TipPacksPage() {
  const { tipPacks, user } = useAppStore();
  const [purchasedPacks, setPurchasedPacks] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const handlePurchase = async (pack: any) => {
    setIsProcessing(pack.id);
    
    try {
      const { createSession } = usePaymentContext(`$${pack.price}`);
      await createSession();
      
      // Simulate successful purchase
      setPurchasedPacks(prev => [...prev, pack.id]);
      
      // In a real app, you would verify the payment and update the backend
      console.log(`Successfully purchased ${pack.title}`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(null);
    }
  };

  const isPurchased = (packId: string) => purchasedPacks.includes(packId);
  const isPremiumUser = user?.subscriptionStatus === 'premium';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Premium Tip Packs</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Unlock expert-curated content and specialized tips to accelerate your personal growth.
          Each pack contains hand-picked insights from productivity experts.
        </p>
      </div>

      {/* Premium Benefits Banner */}
      {!isPremiumUser && (
        <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Upgrade to Premium</h3>
              <p className="opacity-90">Get access to all tip packs + unlimited daily tips</p>
            </div>
            <button className="px-6 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      )}

      {/* Tip Packs Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tipPacks.map((pack) => {
          const purchased = isPurchased(pack.id);
          const processing = isProcessing === pack.id;
          
          return (
            <div key={pack.id} className="bg-surface rounded-lg shadow-card p-6 relative">
              {/* Quality Badge */}
              <div className="absolute top-4 right-4">
                <ExperimentBadge 
                  label={`${pack.qualityScore}% Quality`} 
                  type="premium" 
                  variant="filled" 
                />
              </div>

              {/* Pack Header */}
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{pack.title}</h3>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < Math.floor(pack.qualityScore / 20) ? 'fill-current' : ''} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">Expert Curated</span>
                </div>
              </div>

              {/* Content Preview */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">What's Included:</h4>
                <ul className="space-y-1">
                  {pack.contentSnippets.map((snippet, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2 flex-shrink-0"></div>
                      {snippet}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing & Action */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-gray-900">
                    ${pack.price}
                    <span className="text-sm font-normal text-gray-500 ml-1">
                      {pack.currency}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">One-time purchase</div>
                </div>

                {purchased ? (
                  <button className="w-full flex items-center justify-center space-x-2 py-3 bg-green-100 text-green-700 rounded-lg font-medium">
                    <Check size={16} />
                    <span>Purchased</span>
                  </button>
                ) : isPremiumUser ? (
                  <button className="w-full flex items-center justify-center space-x-2 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors">
                    <Zap size={16} />
                    <span>Included in Premium</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handlePurchase(pack)}
                    disabled={processing}
                    className="w-full flex items-center justify-center space-x-2 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Lock size={16} />
                        <span>Purchase Pack</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Coming Soon */}
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <Zap className="mx-auto text-accent mb-4" size={48} />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">More Packs Coming Soon</h3>
          <p className="text-gray-600">
            We're constantly working with experts to bring you new, high-quality tip packs. 
            Stay tuned for updates!
          </p>
        </div>
      </div>

      {/* Payment Info */}
      <div className="bg-gray-50 rounded-lg p-6 text-center">
        <h4 className="font-semibold text-gray-900 mb-2">Secure Payments</h4>
        <p className="text-sm text-gray-600">
          All payments are processed securely through blockchain technology. 
          Connect your wallet to make instant, secure purchases.
        </p>
      </div>
    </div>
  );
}