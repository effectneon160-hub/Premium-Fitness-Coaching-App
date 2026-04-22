import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeftIcon,
  UserIcon,
  BellIcon,
  CreditCardIcon,
  HelpCircleIcon,
  LogOutIcon,
  ShieldIcon } from
'lucide-react';
import { useApp } from '../context/AppContext';
export function SettingsScreen() {
  const navigate = useNavigate();
  const { logout, toggleAdminMode } = useApp();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const menuItems = [
  {
    icon: UserIcon,
    label: 'Edit Profile',
    path: '#'
  },
  {
    icon: BellIcon,
    label: 'Notifications',
    path: '#'
  },
  {
    icon: CreditCardIcon,
    label: 'Subscription',
    path: '/subscribe'
  },
  {
    icon: HelpCircleIcon,
    label: 'Help & Support',
    path: '#'
  }];

  return (
    <div className="h-full w-full bg-brand-cream flex flex-col">
      <div className="px-6 pt-12 pb-4 bg-white flex items-center">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 mr-2 text-brand-charcoal">
          
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <h1 className="font-serif text-2xl font-bold text-brand-charcoal">
          Settings
        </h1>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto scrollbar-hide space-y-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
          {menuItems.map((item, idx) =>
          <div
            key={idx}
            onClick={() => item.path !== '#' && navigate(item.path)}
            className={`flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors ${idx !== menuItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
            
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-brand-cream rounded-full flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-brand-mauve" />
                </div>
                <span className="font-medium text-brand-charcoal">
                  {item.label}
                </span>
              </div>
              <ChevronLeftIcon className="w-5 h-5 text-gray-400 rotate-180" />
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
          <div
            onClick={toggleAdminMode}
            className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-100">
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <ShieldIcon className="w-5 h-5 text-gray-600" />
              </div>
              <span className="font-medium text-brand-charcoal">
                Trainer Admin Portal
              </span>
            </div>
            <ChevronLeftIcon className="w-5 h-5 text-gray-400 rotate-180" />
          </div>

          <div
            onClick={handleLogout}
            className="flex items-center justify-between p-5 cursor-pointer hover:bg-red-50 transition-colors">
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <LogOutIcon className="w-5 h-5 text-red-600" />
              </div>
              <span className="font-medium text-red-600">Log Out</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-brand-muted">Fit with Sophie v1.0.0</p>
        </div>
      </div>
    </div>);

}