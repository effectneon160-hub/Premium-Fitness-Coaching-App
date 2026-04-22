import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboardIcon,
  DumbbellIcon,
  UsersIcon,
  FileTextIcon,
  LogOutIcon } from
'lucide-react';
import { useApp } from '../context/AppContext';
export function AdminSidebar() {
  const { toggleAdminMode } = useApp();
  const navItems = [
  {
    path: '/admin',
    icon: LayoutDashboardIcon,
    label: 'Dashboard',
    exact: true
  },
  {
    path: '/admin/workouts',
    icon: DumbbellIcon,
    label: 'Workouts'
  },
  {
    path: '/admin/users',
    icon: UsersIcon,
    label: 'Users'
  },
  {
    path: '/admin/content',
    icon: FileTextIcon,
    label: 'Content'
  }];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6">
        <h1 className="font-serif text-2xl font-bold text-brand-charcoal">
          Fit with Sophie
        </h1>
        <p className="text-xs text-brand-muted mt-1 uppercase tracking-wider font-semibold">
          Admin Portal
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-6">
        {navItems.map((item) =>
        <NavLink
          key={item.path}
          to={item.path}
          end={item.exact}
          className={({ isActive }) =>
          `flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-brand-rose/10 text-brand-mauve font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-brand-charcoal'}`
          }>
          
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        )}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={toggleAdminMode}
          className="flex items-center space-x-3 px-4 py-3 w-full text-left text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
          
          <LogOutIcon className="w-5 h-5" />
          <span>Exit Admin</span>
        </button>
      </div>
    </div>);

}