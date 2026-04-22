import React from 'react';
import { DropletsIcon } from 'lucide-react';
import { mockNutritionPlan } from '../data/mockData';
import { NutritionCard } from '../components/NutritionCard';
import { SubscriptionGate } from '../components/SubscriptionGate';
export function NutritionScreen() {
  const totalCalories = mockNutritionPlan.meals.reduce(
    (sum, meal) => sum + meal.calories,
    0
  );
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col">
      <div className="px-6 pt-12 pb-6 bg-white rounded-b-[40px] shadow-sm relative z-10">
        <h1 className="font-serif text-3xl font-bold text-brand-charcoal mb-2">
          Nutrition
        </h1>
        <p className="text-sm text-brand-muted mb-6">Your daily fuel plan</p>

        <div className="flex space-x-4">
          <div className="flex-1 bg-brand-charcoal text-white p-4 rounded-3xl">
            <p className="text-xs text-white/70 font-medium mb-1">
              Daily Target
            </p>
            <div className="flex items-end space-x-1">
              <span className="font-serif text-2xl font-bold">
                {totalCalories}
              </span>
              <span className="text-xs text-white/70 mb-1">kcal</span>
            </div>
          </div>
          <div className="flex-1 bg-blue-50 p-4 rounded-3xl border border-blue-100">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-blue-600/70 font-medium">Hydration</p>
              <DropletsIcon className="w-4 h-4 text-blue-500" />
            </div>
            <div className="flex items-end space-x-1">
              <span className="font-serif text-2xl font-bold text-blue-900">
                {mockNutritionPlan.hydrationGoal}
              </span>
              <span className="text-xs text-blue-800/70 mb-1">Liters</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto scrollbar-hide">
        <SubscriptionGate>
          <div className="space-y-6 pb-6">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-xl font-bold text-brand-charcoal">
                Today's Meals
              </h2>
            </div>

            <div className="space-y-5">
              {mockNutritionPlan.meals.map((meal) =>
              <NutritionCard key={meal.id} meal={meal} />
              )}
            </div>
          </div>
        </SubscriptionGate>
      </div>
    </div>);

}