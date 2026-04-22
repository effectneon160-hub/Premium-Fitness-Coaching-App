import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeftIcon,
  PauseIcon,
  PlayIcon,
  SkipForwardIcon,
  SkipBackIcon,
  MaximizeIcon } from
'lucide-react';
import { mockExercises } from '../data/mockData';
export function ExerciseVideoScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const exerciseIndex = mockExercises.findIndex((e) => e.id === id);
  const exercise = mockExercises[exerciseIndex] || mockExercises[0];
  return (
    <div className="h-full w-full bg-black flex flex-col text-white">
      {/* Video Area (Simulated) */}
      <div className="relative flex-1 bg-gray-900 flex flex-col justify-between">
        <img
          src={exercise.thumbnailUrl}
          alt={exercise.name}
          className="absolute inset-0 w-full h-full object-cover opacity-60" />
        

        {/* Top Bar */}
        <div className="relative z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white/10 rounded-full backdrop-blur-md">
            
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <div className="text-center">
            <p className="text-xs text-white/70 font-medium uppercase tracking-wider mb-1">
              Exercise {exerciseIndex + 1} of {mockExercises.length}
            </p>
            <h2 className="font-serif font-bold text-lg">{exercise.name}</h2>
          </div>
          <button className="p-2 bg-white/10 rounded-full backdrop-blur-md">
            <MaximizeIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Center Controls */}
        <div className="relative z-10 flex items-center justify-center space-x-8">
          <button className="p-3 text-white/80 hover:text-white transition-colors">
            <SkipBackIcon className="w-8 h-8" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 bg-brand-mauve rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            
            {isPlaying ?
            <PauseIcon className="w-8 h-8 fill-white" /> :

            <PlayIcon className="w-8 h-8 fill-white ml-1" />
            }
          </button>
          <button className="p-3 text-white/80 hover:text-white transition-colors">
            <SkipForwardIcon className="w-8 h-8" />
          </button>
        </div>

        {/* Bottom Progress */}
        <div className="relative z-10 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-xs font-medium">0:45</span>
            <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-brand-mauve w-1/3 rounded-full"></div>
            </div>
            <span className="text-xs font-medium">2:30</span>
          </div>
        </div>
      </div>

      {/* Details Area */}
      <div className="h-1/3 bg-white text-brand-charcoal p-6 rounded-t-[32px] -mt-6 relative z-20 overflow-y-auto">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-1">
              {exercise.name}
            </h3>
            <p className="text-brand-muted text-sm">
              {exercise.sets} Sets • {exercise.reps}
            </p>
          </div>
          <div className="bg-brand-rose/10 px-4 py-2 rounded-xl text-center">
            <p className="text-[10px] text-brand-mauve font-bold uppercase tracking-wider mb-0.5">
              Rest
            </p>
            <p className="font-bold text-brand-charcoal">{exercise.restTime}</p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400">
            Instructions
          </h4>
          <p className="text-sm leading-relaxed text-gray-600">
            {exercise.instructions}
          </p>
        </div>
      </div>
    </div>);

}