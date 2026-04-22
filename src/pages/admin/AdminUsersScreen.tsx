import React from 'react';
import { SearchIcon, MailIcon, MoreVerticalIcon } from 'lucide-react';
import { mockUsers } from '../../data/mockData';
export function AdminUsersScreen() {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-brand-charcoal">
          Client Management
        </h1>
        <p className="text-gray-500 mt-1">
          View and manage your app subscribers.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="relative w-64">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients by name or email..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-rose" />
            
          </div>
          <div className="flex space-x-2">
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-rose">
              <option>All Status</option>
              <option>Active Premium</option>
              <option>Free Users</option>
              <option>Expired</option>
            </select>
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-sm text-gray-500 bg-white">
              <th className="px-6 py-4 font-medium">Client</th>
              <th className="px-6 py-4 font-medium">Subscription</th>
              <th className="px-6 py-4 font-medium">Engagement</th>
              <th className="px-6 py-4 font-medium">Joined</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) =>
            <tr
              key={user.id}
              className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-brand-cream rounded-full flex items-center justify-center text-brand-mauve font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-brand-charcoal text-sm">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center mt-0.5">
                        <MailIcon className="w-3 h-3 mr-1" />
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span
                    className={`inline-flex items-center w-fit px-2.5 py-1 rounded-full text-xs font-medium mb-1 ${user.subscription.status === 'active' ? 'bg-green-100 text-green-700' : user.subscription.status === 'expired' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                    
                      {user.subscription.status.charAt(0).toUpperCase() +
                    user.subscription.status.slice(1)}
                    </span>
                    {user.subscription.renewsAt &&
                  <span className="text-[10px] text-gray-400">
                        Renews:{' '}
                        {new Date(
                      user.subscription.renewsAt
                    ).toLocaleDateString()}
                      </span>
                  }
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    <p className="text-brand-charcoal font-medium">
                      {user.workoutsCompleted} workouts
                    </p>
                    <p className="text-xs text-gray-500">
                      {user.currentStreak} day streak
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(user.joinDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-gray-400 hover:text-brand-charcoal transition-colors">
                    <MoreVerticalIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}