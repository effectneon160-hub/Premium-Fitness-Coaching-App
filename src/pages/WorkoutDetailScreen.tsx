import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeftIcon, ClockIcon, FlameIcon, PlayIcon } from 'lucide-react';
import { mockWorkouts } from '../data/mockData';
import { SubscriptionGate } from '../components/SubscriptionGate';
export function WorkoutDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const workout = mockWorkouts.find((w) => w.id === id) || mockWorkouts[0];
  return (
    <div className="h-full w-full bg-brand-cream flex flex-col relative">
      {/* Header Image & Back Button */}
      <div className="h-72 relative flex-shrink-0">
        <img
          src={workout.imageUrl}
          alt={workout.title}
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-transparent to-black/30" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
          
          <ChevronLeftIcon className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 -mt-10 relative z-10 overflow-y-auto scrollbar-hide pb-28">
        <div className="bg-white rounded-[32px] p-6 shadow-soft mb-6">
          <span className="text-[10px] font-bold text-brand-mauve uppercase tracking-wider bg-brand-rose/10 px-3 py-1 rounded-full">
            {workout.category}
          </span>
          <h1 className="font-serif text-2xl font-bold text-brand-charcoal mt-3 mb-4">
            {workout.title}
          </h1>

          <div className="flex space-x-6">
            <div className="flex items-center text-sm text-gray-600">
              <ClockIcon className="w-4 h-4 mr-2 text-brand-muted" />
              <span className="font-medium">{workout.duration} min</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <FlameIcon className="w-4 h-4 mr-2 text-brand-muted" />
              <span className="font-medium">{workout.difficulty}</span>
            </div>
          </div>
        </div>

        <SubscriptionGate isPremium={workout.isPremium}>
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-brand-charcoal mb-4">
              Exercises ({workout.exercises.length})
            </h3>

            {workout.exercises.map((exercise, idx) =>
            <div
              key={exercise.id}
              className="bg-white p-4 rounded-2xl flex items-center space-x-4 shadow-sm">
              
                <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                  src={exercise.thumbnailUrl}
                  alt={exercise.name}
                  className="w-full h-full object-cover" />
                
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <PlayIcon className="w-6 h-6 text-white fill-white opacity-80" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-brand-charcoal text-sm mb-1">
                    {exercise.name}
                  </h4>
                  <p className="text-xs text-brand-muted mb-2">
                    {exercise.sets} sets • {exercise.reps}
                  </p>
                  <p className="text-[10px] text-gray-500 line-clamp-2">
                    {exercise.instructions}
                  </p>
                </div>
              </div>
            )}
          </div>
        </SubscriptionGate>
      </div>

      {/* Start Button Fixed Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brand-cream via-brand-cream to-transparent pt-12">
        <button
          onClick={() => navigate(`/exercise/${workout.exercises[0].id}`)}
          className="w-full py-4 bg-brand-charcoal text-white rounded-full font-bold text-lg hover:bg-black transition-colors shadow-device flex items-center justify-center space-x-2">
          
          <PlayIcon className="w-5 h-5 fill-white" />
          <span>Start Workout</span>
        </button>
      </div>
    </div>);

}