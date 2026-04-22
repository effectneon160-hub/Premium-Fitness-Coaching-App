import React from 'react';
import { motion } from 'framer-motion';
import { BellIcon, FlameIcon, TrophyIcon, ActivityIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockWorkouts } from '../data/mockData';
import { WorkoutCard } from '../components/WorkoutCard';
import { ProgressRing } from '../components/ProgressRing';
export function HomeScreen() {
  const { user } = useApp();
  const workoutOfTheDay = mockWorkouts[0];
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 bg-white rounded-b-[40px] shadow-sm relative z-10">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <img
              src={user?.avatarUrl}
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover border-2 border-brand-rose/30" />
            
            <div>
              <p className="text-xs text-brand-muted font-medium uppercase tracking-wider">
                {getGreeting()}
              </p>
              <h1 className="font-serif text-xl font-bold text-brand-charcoal">
                {user?.name?.split(' ')[0]}
              </h1>
            </div>
          </div>
          <button className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center relative">
            <BellIcon className="w-5 h-5 text-brand-charcoal" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-mauve rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* Progress Summary */}
        <div className="flex justify-between items-center bg-brand-rose/5 p-4 rounded-3xl border border-brand-rose/10">
          <div className="flex items-center space-x-4">
            <ProgressRing radius={28} stroke={4} progress={65}>
              <span className="text-xs font-bold text-brand-charcoal">65%</span>
            </ProgressRing>
            <div>
              <p className="text-sm font-bold text-brand-charcoal">
                Weekly Goal
              </p>
              <p className="text-xs text-brand-muted">3 of 5 workouts</p>
            </div>
          </div>
          <div className="h-10 w-px bg-brand-rose/20 mx-2"></div>
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <FlameIcon className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm font-bold text-brand-charcoal">
                {user?.currentStreak}
              </p>
              <p className="text-xs text-brand-muted">Day Streak</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto scrollbar-hide space-y-8">
        {/* Workout of the Day */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
                Workout of the Day
              </h2>
              <p className="text-sm text-brand-muted mt-1">
                Specially selected for you
              </p>
            </div>
          </div>
          <WorkoutCard workout={workoutOfTheDay} featured />
        </section>

        {/* Motivational Quote */}
        <section className="bg-brand-mauve text-white p-6 rounded-3xl relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <TrophyIcon className="w-8 h-8 text-brand-rose mb-3 opacity-80" />
          <p className="font-serif text-lg leading-relaxed italic mb-2">
            "Strength doesn't come from what you can do. It comes from
            overcoming the things you once thought you couldn't."
          </p>
          <p className="text-xs font-medium text-brand-rose uppercase tracking-wider">
            — Sophie
          </p>
        </section>

        {/* Upcoming Workouts */}
        <section className="pb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-serif text-xl font-bold text-brand-charcoal">
              Up Next
            </h2>
            <button className="text-sm text-brand-mauve font-medium">
              See all
            </button>
          </div>
          <div className="space-y-4">
            {mockWorkouts.slice(1, 3).map((workout) =>
            <div
              key={workout.id}
              className="bg-white p-3 rounded-2xl flex items-center space-x-4 shadow-sm">
              
                <img
                src={workout.imageUrl}
                alt={workout.title}
                className="w-20 h-20 rounded-xl object-cover" />
              
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-brand-mauve uppercase tracking-wider">
                    {workout.category}
                  </span>
                  <h3 className="font-bold text-brand-charcoal text-sm mt-0.5 mb-1">
                    {workout.title}
                  </h3>
                  <div className="flex items-center text-xs text-brand-muted">
                    <ActivityIcon className="w-3 h-3 mr-1" />
                    {workout.duration} min • {workout.difficulty}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>);

}