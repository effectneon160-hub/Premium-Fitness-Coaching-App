import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, DumbbellIcon, UtensilsIcon, UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
export function BottomNav() {
  const navItems = [
  {
    path: '/home',
    icon: HomeIcon,
    label: 'Home'
  },
  {
    path: '/workouts',
    icon: DumbbellIcon,
    label: 'Workouts'
  },
  {
    path: '/nutrition',
    icon: UtensilsIcon,
    label: 'Nutrition'
  },
  {
    path: '/profile',
    icon: UserIcon,
    label: 'Profile'
  }];

  return (
    <div className="absolute bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-brand-rose/20 pb-safe pt-2 px-6 z-50 rounded-b-[40px]">
      <div className="flex justify-between items-center h-16">
        {navItems.map((item) =>
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
          `flex flex-col items-center justify-center w-16 h-full relative ${isActive ? 'text-brand-mauve' : 'text-brand-muted hover:text-brand-rose'}`
          }>
          
            {({ isActive }) =>
          <>
                <item.icon
              className={`w-6 h-6 mb-1 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}
              strokeWidth={isActive ? 2.5 : 2} />
            
                <span className="text-[10px] font-medium">{item.label}</span>
                {isActive &&
            <motion.div
              layoutId="bottomNavIndicator"
              className="absolute -top-2 w-8 h-1 bg-brand-mauve rounded-b-full"
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }} />

            }
              </>
          }
          </NavLink>
        )}
      </div>
    </div>);

}