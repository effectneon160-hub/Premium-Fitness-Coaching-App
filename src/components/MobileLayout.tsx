import React from 'react';
import { useLocation } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { useApp } from '../context/AppContext';
interface MobileLayoutProps {
  children: React.ReactNode;
}
export function MobileLayout({ children }: MobileLayoutProps) {
  const location = useLocation();
  const { isAdminMode } = useApp();
  // Hide bottom nav on certain screens
  const hideNavRoutes = [
  '/splash',
  '/onboarding',
  '/login',
  '/signup',
  '/forgot-password',
  '/subscribe'];

  const isExerciseVideo = location.pathname.includes('/exercise/');
  const shouldHideNav =
  hideNavRoutes.includes(location.pathname) || isExerciseVideo || isAdminMode;
  if (isAdminMode) {
    return <div className="min-h-screen bg-gray-50 flex w-full">{children}</div>;
  }
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center sm:py-8">
      <div className="w-full max-w-[430px] bg-brand-cream sm:shadow-device sm:rounded-[40px] overflow-hidden relative flex flex-col h-[100dvh] sm:h-[850px]">
        {/* Status bar simulation for desktop view of mobile app */}
        <div className="hidden sm:flex justify-between items-center px-6 py-3 text-xs font-medium text-brand-charcoal z-50 bg-transparent absolute top-0 w-full">
          <span>9:41</span>
          <div className="flex space-x-2">
            <div className="w-4 h-3 bg-brand-charcoal rounded-sm"></div>
            <div className="w-3 h-3 bg-brand-charcoal rounded-full"></div>
            <div className="w-5 h-3 bg-brand-charcoal rounded-sm"></div>
          </div>
        </div>

        {/* Dynamic content area */}
        <div
          className={`flex-1 overflow-y-auto scrollbar-hide relative ${!shouldHideNav ? 'pb-20' : ''}`}>
          
          {children}
        </div>

        {/* Bottom Navigation */}
        {!shouldHideNav && <BottomNav />}
      </div>
    </div>);

}