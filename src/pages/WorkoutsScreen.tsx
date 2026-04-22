import React, { useState } from 'react';
import { SearchIcon, FilterIcon } from 'lucide-react';
import { mockWorkouts } from '../data/mockData';
import { WorkoutCard } from '../components/WorkoutCard';
const categories = [
'All',
'Full Body',
'Lower Body',
'Upper Body',
'Core & Abs',
'Yoga & Stretch'];

export function WorkoutsScreen() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredWorkouts =
  activeCategory === 'All' ?
  mockWorkouts :
  mockWorkouts.filter((w) => w.category === activeCategory);
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col">
      <div className="px-6 pt-12 pb-4 bg-white">
        <h1 className="font-serif text-3xl font-bold text-brand-charcoal mb-6">
          Workouts
        </h1>

        <div className="flex space-x-3 mb-6">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-brand-muted" />
            <input
              type="text"
              placeholder="Search workouts..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-rose" />
            
          </div>
          <button className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
            <FilterIcon className="w-5 h-5 text-brand-charcoal" />
          </button>
        </div>

        {/* Categories Horizontal Scroll */}
        <div className="flex overflow-x-auto scrollbar-hide space-x-3 pb-2 -mx-6 px-6">
          {categories.map((category) =>
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${activeCategory === category ? 'bg-brand-charcoal text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
            
              {category}
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto scrollbar-hide">
        <div className="grid grid-cols-1 gap-5 pb-6">
          {filteredWorkouts.map((workout) =>
          <WorkoutCard key={workout.id} workout={workout} />
          )}
        </div>
      </div>
    </div>);

}