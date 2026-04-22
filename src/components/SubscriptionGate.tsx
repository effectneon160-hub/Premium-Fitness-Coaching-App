import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LockIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
interface SubscriptionGateProps {
  children: React.ReactNode;
  isPremium?: boolean;
}
export function SubscriptionGate({
  children,
  isPremium = true
}: SubscriptionGateProps) {
  const { user } = useApp();
  const navigate = useNavigate();
  const isSubscribed = user?.subscription?.status === 'active';
  if (!isPremium || isSubscribed) {
    return <>{children}</>;
  }
  return (
    <div className="relative">
      <div className="blur-sm pointer-events-none select-none opacity-60">
        {children}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10 bg-brand-cream/40 backdrop-blur-[2px]">
        <div className="bg-white p-6 rounded-3xl shadow-soft text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-brand-rose/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <LockIcon className="w-8 h-8 text-brand-mauve" />
          </div>
          <h3 className="font-serif text-xl font-bold text-brand-charcoal mb-2">
            Premium Content
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Subscribe to unlock this workout and get full access to all premium
            coaching content.
          </p>
          <button
            onClick={() => navigate('/subscribe')}
            className="w-full py-3 bg-brand-mauve text-white rounded-full font-medium hover:bg-brand-mauve/90 transition-colors">
            
            View Plans
          </button>
        </div>
      </div>
    </div>);

}