import React from 'react';
import { ClockIcon, FlameIcon, LockIcon } from 'lucide-react';
import { Workout } from '../types';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
interface WorkoutCardProps {
  workout: Workout;
  featured?: boolean;
}
export function WorkoutCard({ workout, featured = false }: WorkoutCardProps) {
  const navigate = useNavigate();
  const { user } = useApp();
  const isSubscribed = user?.subscription?.status === 'active';
  const isLocked = workout.isPremium && !isSubscribed;
  return (
    <div
      onClick={() => navigate(`/workouts/${workout.id}`)}
      className={`relative bg-white rounded-3xl overflow-hidden shadow-soft cursor-pointer transform transition-transform hover:scale-[1.02] ${featured ? 'h-64' : 'h-48'}`}>
      
      <img
        src={workout.imageUrl}
        alt={workout.title}
        className="absolute inset-0 w-full h-full object-cover" />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {isLocked &&
      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full">
          <LockIcon className="w-4 h-4 text-white" />
        </div>
      }

      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-medium rounded-full">
          {workout.category}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3
          className={`font-serif font-bold text-white mb-2 ${featured ? 'text-2xl' : 'text-lg'}`}>
          
          {workout.title}
        </h3>
        <div className="flex items-center space-x-4 text-white/90 text-xs font-medium">
          <div className="flex items-center">
            <ClockIcon className="w-3.5 h-3.5 mr-1.5" />
            {workout.duration} min
          </div>
          <div className="flex items-center">
            <FlameIcon className="w-3.5 h-3.5 mr-1.5" />
            {workout.difficulty}
          </div>
        </div>
      </div>
    </div>);

}