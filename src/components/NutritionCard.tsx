import React from 'react';
import { ClockIcon, InfoIcon } from 'lucide-react';
import { NutritionMeal } from '../types';
interface NutritionCardProps {
  meal: NutritionMeal;
}
export function NutritionCard({ meal }: NutritionCardProps) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-soft flex flex-col">
      <div className="h-32 relative">
        <img
          src={meal.imageUrl}
          alt={meal.title}
          className="w-full h-full object-cover" />
        
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-charcoal text-xs font-bold rounded-full shadow-sm">
            {meal.type}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h4 className="font-serif font-bold text-brand-charcoal text-lg mb-1">
          {meal.title}
        </h4>

        <div className="flex items-center text-xs text-brand-muted mb-3">
          <ClockIcon className="w-3.5 h-3.5 mr-1" />
          <span>{meal.prepTime} min prep</span>
        </div>

        <div className="flex justify-between items-center mb-4 bg-brand-cream p-3 rounded-2xl">
          <div className="text-center">
            <div className="text-xs text-brand-muted">Cals</div>
            <div className="font-bold text-brand-charcoal">{meal.calories}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-brand-muted">Pro</div>
            <div className="font-bold text-brand-charcoal">{meal.protein}g</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-brand-muted">Carbs</div>
            <div className="font-bold text-brand-charcoal">{meal.carbs}g</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-brand-muted">Fat</div>
            <div className="font-bold text-brand-charcoal">{meal.fat}g</div>
          </div>
        </div>

        <div className="flex items-start bg-brand-rose/10 p-3 rounded-2xl">
          <InfoIcon className="w-4 h-4 text-brand-mauve mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-xs text-brand-mauve leading-relaxed">
            <span className="font-semibold">Trainer Note:</span>{' '}
            {meal.trainerNote}
          </p>
        </div>
      </div>
    </div>);

}