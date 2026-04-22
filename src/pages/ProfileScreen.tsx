import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  SettingsIcon,
  ChevronRightIcon,
  AwardIcon,
  TargetIcon } from
'lucide-react';
import { useApp } from '../context/AppContext';
export function ProfileScreen() {
  const { user } = useApp();
  const navigate = useNavigate();
  if (!user) return null;
  const isSubscribed = user.subscription.status === 'active';
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col">
      <div className="px-6 pt-12 pb-8 bg-white rounded-b-[40px] shadow-sm relative z-10 text-center">
        <button
          onClick={() => navigate('/settings')}
          className="absolute top-12 right-6 p-2 text-brand-charcoal hover:bg-gray-50 rounded-full">
          
          <SettingsIcon className="w-6 h-6" />
        </button>

        <div className="relative inline-block mb-4 mt-4">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-brand-cream shadow-md" />
          
          {isSubscribed &&
          <div className="absolute bottom-0 right-0 bg-brand-mauve text-white p-1.5 rounded-full border-2 border-white">
              <AwardIcon className="w-4 h-4" />
            </div>
          }
        </div>

        <h1 className="font-serif text-2xl font-bold text-brand-charcoal">
          {user.name}
        </h1>
        <p className="text-sm text-brand-muted mt-1">{user.email}</p>

        <div className="mt-6 inline-flex items-center space-x-2 bg-brand-rose/10 px-4 py-2 rounded-full">
          <div
            className={`w-2 h-2 rounded-full ${isSubscribed ? 'bg-green-500' : 'bg-gray-400'}`}>
          </div>
          <span className="text-xs font-bold text-brand-charcoal uppercase tracking-wider">
            {isSubscribed ? `Premium Member` : 'Free Account'}
          </span>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto scrollbar-hide space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl shadow-sm">
            <div className="w-10 h-10 bg-brand-cream rounded-full flex items-center justify-center mb-3">
              <TargetIcon className="w-5 h-5 text-brand-mauve" />
            </div>
            <p className="text-xs text-brand-muted font-medium mb-1">
              Current Goal
            </p>
            <p className="font-bold text-brand-charcoal">{user.goal}</p>
          </div>
          <div className="bg-white p-5 rounded-3xl shadow-sm">
            <div className="w-10 h-10 bg-brand-cream rounded-full flex items-center justify-center mb-3">
              <AwardIcon className="w-5 h-5 text-brand-mauve" />
            </div>
            <p className="text-xs text-brand-muted font-medium mb-1">
              Workouts Done
            </p>
            <p className="font-bold text-brand-charcoal">
              {user.workoutsCompleted}
            </p>
          </div>
        </div>

        {/* Body Stats */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-brand-charcoal mb-4">
            Body Stats
          </h3>
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <span className="text-sm text-gray-600">Weight</span>
            <div className="flex items-center">
              <span className="font-bold text-brand-charcoal mr-2">
                {user.weight} kg
              </span>
              <ChevronRightIcon className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-sm text-gray-600">Height</span>
            <div className="flex items-center">
              <span className="font-bold text-brand-charcoal mr-2">
                {user.height} cm
              </span>
              <ChevronRightIcon className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Subscription Banner */}
        {!isSubscribed &&
        <div
          onClick={() => navigate('/subscribe')}
          className="bg-brand-charcoal text-white rounded-3xl p-6 relative overflow-hidden cursor-pointer">
          
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-brand-mauve/30 rounded-full blur-2xl"></div>
            <h3 className="font-serif text-lg font-bold mb-2 relative z-10">
              Upgrade to Premium
            </h3>
            <p className="text-sm text-white/80 mb-4 relative z-10">
              Unlock all workouts and nutrition plans.
            </p>
            <span className="inline-block bg-white text-brand-charcoal text-xs font-bold px-4 py-2 rounded-full relative z-10">
              View Plans
            </span>
          </div>
        }
      </div>
    </div>);

}