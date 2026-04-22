import React from 'react';
import { PlusIcon, Edit2Icon, Trash2Icon, SearchIcon } from 'lucide-react';
import { mockWorkouts } from '../../data/mockData';
export function AdminWorkoutsScreen() {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold text-brand-charcoal">
            Manage Workouts
          </h1>
          <p className="text-gray-500 mt-1">
            Create and edit your workout library.
          </p>
        </div>
        <button className="bg-brand-mauve text-white px-5 py-2.5 rounded-xl font-medium flex items-center space-x-2 hover:bg-brand-mauve/90 transition-colors">
          <PlusIcon className="w-5 h-5" />
          <span>New Workout</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="relative w-64">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search workouts..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-rose" />
            
          </div>
          <div className="flex space-x-2">
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-rose">
              <option>All Categories</option>
              <option>Lower Body</option>
              <option>Upper Body</option>
            </select>
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-sm text-gray-500 bg-white">
              <th className="px-6 py-4 font-medium">Workout</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Duration</th>
              <th className="px-6 py-4 font-medium">Access</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockWorkouts.map((workout) =>
            <tr
              key={workout.id}
              className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-4">
                    <img
                    src={workout.imageUrl}
                    alt={workout.title}
                    className="w-12 h-12 rounded-lg object-cover" />
                  
                    <div>
                      <p className="font-bold text-brand-charcoal text-sm">
                        {workout.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {workout.exercises.length} exercises
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  <span className="bg-gray-100 px-2.5 py-1 rounded-md text-xs font-medium">
                    {workout.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {workout.duration} min
                </td>
                <td className="px-6 py-4">
                  {workout.isPremium ?
                <span className="text-xs font-medium text-brand-mauve bg-brand-rose/10 px-2.5 py-1 rounded-full">
                      Premium
                    </span> :

                <span className="text-xs font-medium text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
                      Free
                    </span>
                }
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    <button className="p-2 text-gray-400 hover:text-brand-mauve transition-colors">
                      <Edit2Icon className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2Icon className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}