import React from 'react';
import {
  UsersIcon,
  CreditCardIcon,
  ActivityIcon,
  TrendingUpIcon } from
'lucide-react';
import { mockUsers } from '../../data/mockData';
export function AdminDashboardScreen() {
  const stats = [
  {
    label: 'Total Users',
    value: '1,248',
    icon: UsersIcon,
    trend: '+12%'
  },
  {
    label: 'Active Subscribers',
    value: '892',
    icon: CreditCardIcon,
    trend: '+5%'
  },
  {
    label: 'Monthly Revenue',
    value: '£26,750',
    icon: TrendingUpIcon,
    trend: '+8%'
  },
  {
    label: 'Workouts Completed',
    value: '14,205',
    icon: ActivityIcon,
    trend: '+24%'
  }];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-brand-charcoal">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-1">
          Welcome back, Sophie. Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) =>
        <div
          key={idx}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-brand-rose/10 rounded-xl flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-brand-mauve" />
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {stat.trend}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-brand-charcoal mt-1">
              {stat.value}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Users */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-xl font-bold text-brand-charcoal">
              Recent Signups
            </h2>
            <button className="text-sm text-brand-mauve font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-sm text-gray-500">
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Goal</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user) =>
                <tr
                  key={user.id}
                  className="border-b border-gray-50 last:border-0">
                  
                    <td className="py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-brand-cream rounded-full flex items-center justify-center text-brand-mauve font-bold text-xs">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-brand-charcoal text-sm">
                            {user.name}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-600">{user.goal}</td>
                    <td className="py-4">
                      <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${user.subscription.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      
                        {user.subscription.status === 'active' ?
                      'Premium' :
                      'Free'}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-serif text-xl font-bold text-brand-charcoal mb-6">
            Quick Actions
          </h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-brand-mauve hover:bg-brand-rose/5 transition-colors group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-cream rounded-lg flex items-center justify-center group-hover:bg-white">
                  <ActivityIcon className="w-5 h-5 text-brand-mauve" />
                </div>
                <span className="font-medium text-brand-charcoal">
                  Assign Daily Workout
                </span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-brand-mauve hover:bg-brand-rose/5 transition-colors group">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-cream rounded-lg flex items-center justify-center group-hover:bg-white">
                  <UsersIcon className="w-5 h-5 text-brand-mauve" />
                </div>
                <span className="font-medium text-brand-charcoal">
                  Message All Clients
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>);

}