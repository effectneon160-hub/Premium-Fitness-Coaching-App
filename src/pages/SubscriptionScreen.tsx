import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, XIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
export function SubscriptionScreen() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>(
    'annual'
  );
  const navigate = useNavigate();
  const { updateSubscription } = useApp();
  const handleSubscribe = () => {
    updateSubscription({
      status: 'active',
      plan: selectedPlan,
      renewsAt: new Date(
        Date.now() +
        (selectedPlan === 'annual' ? 365 : 30) * 24 * 60 * 60 * 1000
      ).toISOString()
    });
    navigate('/home');
  };
  const features = [
  'Full access to all workout programs',
  'Daily video-guided exercises',
  'Personalized nutrition guidance',
  'Progress tracking & analytics',
  'Direct messaging with Sophie',
  'Cancel anytime'];

  return (
    <div className="h-full w-full bg-brand-cream flex flex-col relative overflow-y-auto scrollbar-hide">
      <div className="absolute top-6 right-6 z-10">
        <button
          onClick={() => navigate('/home')}
          className="p-2 bg-white/50 rounded-full backdrop-blur-sm">
          
          <XIcon className="w-5 h-5 text-brand-charcoal" />
        </button>
      </div>

      <div className="h-64 relative">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
          alt="Premium Coaching"
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-brand-cream/50 to-transparent" />
      </div>

      <div className="px-6 -mt-10 relative z-10 pb-10">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-brand-charcoal mb-2">
            Unlock Premium
          </h1>
          <p className="text-brand-muted text-sm">
            Get the full coaching experience
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {/* Annual Plan */}
          <div
            onClick={() => setSelectedPlan('annual')}
            className={`relative p-5 rounded-3xl border-2 cursor-pointer transition-all ${selectedPlan === 'annual' ? 'border-brand-mauve bg-brand-rose/5 shadow-soft' : 'border-transparent bg-white'}`}>
            
            {selectedPlan === 'annual' &&
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-brand-mauve text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                Best Value
              </div>
            }
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-brand-charcoal text-lg">
                  Annual Plan
                </h3>
                <p className="text-brand-muted text-xs mt-1">
                  Save 30% compared to monthly
                </p>
              </div>
              <div className="text-right">
                <div className="font-serif font-bold text-2xl text-brand-charcoal">
                  £249.99
                </div>
                <div className="text-brand-muted text-xs">/ year</div>
              </div>
            </div>
          </div>

          {/* Monthly Plan */}
          <div
            onClick={() => setSelectedPlan('monthly')}
            className={`p-5 rounded-3xl border-2 cursor-pointer transition-all ${selectedPlan === 'monthly' ? 'border-brand-mauve bg-brand-rose/5 shadow-soft' : 'border-transparent bg-white'}`}>
            
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-brand-charcoal text-lg">
                  Monthly Plan
                </h3>
                <p className="text-brand-muted text-xs mt-1">
                  Flexible, cancel anytime
                </p>
              </div>
              <div className="text-right">
                <div className="font-serif font-bold text-2xl text-brand-charcoal">
                  £29.99
                </div>
                <div className="text-brand-muted text-xs">/ month</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 mb-8">
          <h4 className="font-bold text-brand-charcoal mb-4 text-sm uppercase tracking-wider">
            What's included
          </h4>
          <ul className="space-y-3">
            {features.map((feature, idx) =>
            <li key={idx} className="flex items-start">
                <CheckCircle2Icon className="w-5 h-5 text-brand-mauve mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-600">{feature}</span>
              </li>
            )}
          </ul>
        </div>

        <button
          onClick={handleSubscribe}
          className="w-full py-4 bg-brand-mauve text-white rounded-full font-bold text-lg hover:bg-brand-mauve/90 transition-colors shadow-soft">
          
          Start My Journey
        </button>
        <p className="text-center text-xs text-brand-muted mt-4">
          Recurring billing. Cancel anytime in settings.
        </p>
      </div>
    </div>);

}